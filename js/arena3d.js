/* Bad Chemistry's 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js 0.187.0 (MIT, notice at the end). Don't edit: rebuild. */
(()=>{var l0=0,Af=1,c0=2;var Tf=0,Lr=1,u0=2,Ua=3,Bn=0,Jt=1,Ot=2,Ss=0,ka=1,As=2,Ef=3,Rf=4,vn=5;var Qt=100,h0=101,f0=102,d0=103,p0=104,Dr=200,zt=201,m0=202,g0=203,Cf=204,gn=205,b0=206,x0=207,v0=208,y0=209,_0=210,w0=211,M0=212,S0=213,A0=214,Cc=0,ba=1,Pc=2,xa=3,Ic=4,Lc=5,Dc=6,Fc=7,ru=0,T0=1,E0=2,ri=0,Pf=1,If=2,Lf=3,Df=4,Ff=5,Nf=6,Hi=7,ff="attached",R0="detached",Of=300,Fr=301,Ba=302,au=303,ou=304,An=1e3,hn=1001,va=1002,an=1003,lu=1004;var Nr=1005;var bt=1006,za=1007;var cn=1008;var zn=1009,Uf=1010,kf=1011,Ga=1012,cu=1013,Qn=1014,ai=1015,Ln=1016,uu=1017,hu=1018,Or=1020,Bf=35902,zf=35899,Gf=1021,Vf=1022,ei=1023,Ti=1026,Ts=1027,Va=1028,fu=1029,Js=1030,du=1031;var pu=1033,gl=33776,bl=33777,xl=33778,vl=33779,mu=35840,gu=35841,bu=35842,xu=35843,vu=36196,yu=37492,_u=37496,wu=37488,Mu=37489,yl=37490,Su=37491,Au=37808,Tu=37809,Eu=37810,Ru=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Du=37816,Fu=37817,Nu=37818,Ou=37819,Uu=37820,ku=37821,Bu=36492,zu=36494,Gu=36495,Vu=36283,Hu=36284,_l=36285,Wu=36286,qu=2200,Xu=2201,C0=2202,_r=2300,wr=2301,Ec=2302,df=2303,br=2400,xr=2401,ko=2402,ju=2500,P0=2501,Hf=0,wl=1,Ha=2,I0=3200,Wf=3201;var Ml=0,L0=1,en="",Ge="srgb",qn="srgb-linear",Bo="linear",Bt="srgb";var Rc=7680;var D0=519,F0=512,N0=513,O0=514,Sl=515,U0=516,k0=517,qf=518,Xf=519,jf=35044,Es=35048;var Kf="300 es",pi=2e3,ya=2001;function Cx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){let i=_a("canvas");return i.style.display="block",i}var pm={},wa=null;function zo(...i){let e="THREE."+i.shift();wa?wa("log",e,...i):console.log(e,...i)}function z0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=z0(i);let e="THREE."+i.shift();if(wa)wa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=z0(i);let e="THREE."+i.shift();if(wa)wa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in pm||(pm[e]=!0,at(...i))}function G0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var V0={[Cc]:Cc,[Pc]:Dc,[Ic]:Ic,[xa]:Lc,[ba]:ba,[Dc]:Pc,[Fc]:Fc,[Lc]:xa},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mm=1234567,Fo=Math.PI/180,Mr=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Yf(i,e){return(i%e+e)%e}function Ix(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lx(i,e,t){return i!==e?(t-i)/(e-i):0}function No(i,e,t){return(1-t)*i+t*e}function Dx(i,e,t,n){return No(i,e,1-Math.exp(-t*n))}function Fx(i,e=1){return e-Math.abs(Yf(i,e*2)-e)}function Nx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ox(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ux(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kx(i,e){return i+Math.random()*(e-i)}function Bx(i){return i*(.5-Math.random())}function zx(i){i!==void 0&&(mm=i);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gx(i){return i*Fo}function Vx(i){return i*Mr}function Hx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ku(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array)return i;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $f(i,e){if(e.constructor===Float32Array)return i;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yu={DEG2RAD:Fo,RAD2DEG:Mr,generateUUID:Ci,clamp:St,euclideanModulo:Yf,mapLinear:Ix,inverseLerp:Lx,lerp:No,damp:Dx,pingpong:Fx,smoothstep:Nx,smootherstep:Ox,randInt:Ux,randFloat:kx,randFloatSpread:Bx,seededRandom:zx,degToRad:Gx,radToDeg:Vx,isPowerOfTwo:Hx,ceilPowerOfTwo:Wx,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:qx,normalize:$f,denormalize:Zf},sd=class sd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sd.prototype.isVector2=!0;var Fe=sd,Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(h!==b||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*b;p<0&&(f=-f,d=-d,g=-g,b=-b,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+b*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+b*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rd=class rd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rd.prototype.isVector3=!0;var C=rd,Uh=new C,gm=new Lt,ad=class ad{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=s[0],p=s[3],m=s[6],v=s[1],_=s[4],x=s[7],M=s[2],S=s[5],y=s[8];return r[0]=a*b+o*v+l*M,r[3]=a*p+o*_+l*S,r[6]=a*m+o*x+l*y,r[1]=c*b+u*v+h*M,r[4]=c*p+u*_+h*S,r[7]=c*m+u*x+h*y,r[2]=f*b+d*v+g*M,r[5]=f*p+d*_+g*S,r[8]=f*m+d*x+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ad.prototype.isMatrix3=!0;var xt=ad,kh=new xt,bm=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xm=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xx(){let i={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qn]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:bm,fromXYZ:xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:bm,fromXYZ:xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var Tt=Xx();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,Nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=_a("canvas")),$r.width=e.width,$r.height=e.height;let s=$r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jx=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bh(s[a].image)):r.push(Bh(s[a]))}else r=Bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Kx=0,zh=new C,jt=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hn,s=hn,r=bt,a=cn,o=ei,l=zn,c=i.DEFAULT_ANISOTROPY,u=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Ci(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Of;jt.DEFAULT_ANISOTROPY=1;var od=class od{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,M=(m+1)/2,S=(u+f)/4,y=(h+b)/4,w=(g+p)/4;return _>x&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=y/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-b)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var lt=od,Oc=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var su=class su{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,b,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new su().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),a=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yx,e,Jx)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Bs.crossVectors(n,ni),Bs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Bs.crossVectors(n,ni)),Bs.normalize(),Zl.crossVectors(ni,Bs),s[0]=Bs.x,s[4]=Zl.x,s[8]=ni.x,s[1]=Bs.y,s[5]=Zl.y,s[9]=ni.y,s[2]=Bs.z,s[6]=Zl.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],p=n[10],m=n[14],v=n[3],_=n[7],x=n[11],M=n[15],S=s[0],y=s[4],w=s[8],I=s[12],T=s[1],D=s[5],O=s[9],F=s[13],E=s[2],U=s[6],W=s[10],k=s[14],q=s[3],B=s[7],V=s[11],ne=s[15];return r[0]=a*S+o*T+l*E+c*q,r[4]=a*y+o*D+l*U+c*B,r[8]=a*w+o*O+l*W+c*V,r[12]=a*I+o*F+l*k+c*ne,r[1]=u*S+h*T+f*E+d*q,r[5]=u*y+h*D+f*U+d*B,r[9]=u*w+h*O+f*W+d*V,r[13]=u*I+h*F+f*k+d*ne,r[2]=g*S+b*T+p*E+m*q,r[6]=g*y+b*D+p*U+m*B,r[10]=g*w+b*O+p*W+m*V,r[14]=g*I+b*F+p*k+m*ne,r[3]=v*S+_*T+x*E+M*q,r[7]=v*y+_*D+x*U+M*B,r[11]=v*w+_*O+x*W+M*V,r[15]=v*I+_*F+x*k+M*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],p=e[11],m=e[15],v=l*d-c*f,_=o*d-c*h,x=o*f-l*h,M=a*d-c*u,S=a*f-l*u,y=a*h-o*u;return t*(b*v-p*_+m*x)-n*(g*v-p*M+m*S)+s*(g*_-b*M+m*y)-r*(g*x-b*S+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],p=e[14],m=e[15],v=t*o-n*a,_=t*l-s*a,x=t*c-r*a,M=n*l-s*o,S=n*c-r*o,y=s*c-r*l,w=u*b-h*g,I=u*p-f*g,T=u*m-d*g,D=h*p-f*b,O=h*m-d*b,F=f*m-d*p,E=v*F-_*O+x*D+M*T-S*I+y*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/E;return e[0]=(o*F-l*O+c*D)*U,e[1]=(s*O-n*F-r*D)*U,e[2]=(b*y-p*S+m*M)*U,e[3]=(f*S-h*y-d*M)*U,e[4]=(l*T-a*F-c*I)*U,e[5]=(t*F-s*T+r*I)*U,e[6]=(p*x-g*y-m*_)*U,e[7]=(u*y-f*x+d*_)*U,e[8]=(a*O-o*T+c*w)*U,e[9]=(n*T-t*O-r*w)*U,e[10]=(g*S-b*x+m*v)*U,e[11]=(h*x-u*S-d*v)*U,e[12]=(o*I-a*D-l*w)*U,e[13]=(t*D-n*I+s*w)*U,e[14]=(b*_-g*M-p*v)*U,e[15]=(u*M-h*_+f*v)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,b=a*u,p=a*h,m=o*h,v=l*c,_=l*u,x=l*h,M=n.x,S=n.y,y=n.z;return s[0]=(1-(b+m))*M,s[1]=(d+x)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+_)*y,s[9]=(p-v)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qr.set(s[0],s[1],s[2]).length(),o=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,u=1/o,h=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===pi)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ya)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===pi)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===ya)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};su.prototype.isMatrix4=!0;var Ze=su,Qr=new C,wi=new Ze,Yx=new C(0,0,0),Jx=new C(1,1,1),Bs=new C,Zl=new C,ni=new C,vm=new Ze,ym=new Lt,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ym.setFromEuler(this),this.setFromQuaternion(ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zx=0,_m=new C,ea=new Lt,as=new Ze,$l=new C,_o=new C,$x=new C,Qx=new Lt,wm=new C(1,0,0),Mm=new C(0,1,0),Sm=new C(0,0,1),Am={type:"added"},ev={type:"removed"},ta={type:"childadded",child:null},Gh={type:"childremoved",child:null},Pt=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new mn,n=new Lt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new xt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(wm,e)}rotateY(e){return this.rotateOnAxis(Mm,e)}rotateZ(e){return this.rotateOnAxis(Sm,e)}translateOnAxis(e,t){return _m.copy(e).applyQuaternion(this.quaternion),this.position.add(_m.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wm,e)}translateY(e){return this.translateOnAxis(Mm,e)}translateZ(e){return this.translateOnAxis(Sm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$l.copy(e):$l.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(_o,$l,this.up):as.lookAt($l,_o,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),ea.setFromRotationMatrix(as),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Am),ta.child=e,this.dispatchEvent(ta),ta.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ev),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Am),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,$x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pt.DEFAULT_UP=new C(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var st=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function Vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=Yf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vh(a,r,e+1/3),this.g=Vh(a,r,e),this.b=Vh(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ge){let n=H0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ge){return Tt.workingToColorSpace(Un.copy(this),e),Math.round(St(Un.r*255,0,255))*65536+Math.round(St(Un.g*255,0,255))*256+Math.round(St(Un.b*255,0,255))}getHexString(e=Ge){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Ge){Tt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Ge?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(Ql);let n=No(zs.h,Ql.h,t),s=No(zs.s,Ql.s,t),r=No(zs.l,Ql.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ue;Ue.NAMES=H0;var ln=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new C,os=new C,Hh=new C,ls=new C,na=new C,ia=new C,Tm=new C,Wh=new C,qh=new C,Xh=new C,jh=new lt,Kh=new lt,Yh=new lt,fs=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),os.subVectors(n,t),Hh.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(os),l=Mi.dot(Hh),c=os.dot(os),u=os.dot(Hh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return jh.setScalar(0),Kh.setScalar(0),Yh.setScalar(0),jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),Yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Kh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),os.subVectors(e,t),Mi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Mi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;na.subVectors(s,n),ia.subVectors(r,n),Wh.subVectors(e,n);let l=na.dot(Wh),c=ia.dot(Wh);if(l<=0&&c<=0)return t.copy(n);qh.subVectors(e,s);let u=na.dot(qh),h=ia.dot(qh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(na,a);Xh.subVectors(e,r);let d=na.dot(Xh),g=ia.dot(Xh);if(g>=0&&d<=g)return t.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ia,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Tm.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Tm,o);let m=1/(p+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector(na,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),tc.subVectors(this.max,wo),sa.subVectors(e.a,wo),ra.subVectors(e.b,wo),aa.subVectors(e.c,wo),Gs.subVectors(ra,sa),Vs.subVectors(aa,ra),dr.subVectors(sa,aa);let t=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-dr.z,dr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,dr.z,0,-dr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-dr.y,dr.x,0];return!Jh(t,sa,ra,aa,tc)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,sa,ra,aa,tc))?!1:(nc.crossVectors(Gs,Vs),t=[nc.x,nc.y,nc.z],Jh(t,sa,ra,aa,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new C,new C,new C,new C,new C,new C,new C,new C],Si=new C,ec=new bn,sa=new C,ra=new C,aa=new C,Gs=new C,Vs=new C,dr=new C,wo=new C,tc=new C,nc=new C,pr=new C;function Jh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pr.fromArray(i,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),u=n.dot(pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ds=nv();function nv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function iv(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=St(i,-65504,65504),ds.floatView[0]=i;let e=ds.uint32View[0],t=e>>23&511;return ds.baseTable[t]+((e&8388607)>>ds.shiftTable[t])}function sv(i){let e=i>>10;return ds.uint32View[0]=ds.mantissaTable[ds.offsetTable[e]+(i&1023)]+ds.exponentTable[e],ds.floatView[0]}var Sa=class{static toHalfFloat(e){return iv(e)}static fromHalfFloat(e){return sv(e)}},dn=new C,ic=new Fe,rv=0,Xe=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jf,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.array)}};var Ho=class extends Xe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends Xe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Xe{constructor(e,t,n){super(new Float32Array(e),t,n)}},av=new bn,Mo=new C,Zh=new C,Jn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):av.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(Zh)),this.expandByPoint(Mo.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ov=0,di=new Ze,$h=new Pt,oa=new C,ii=new bn,So=new bn,Sn=new C,pt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?Wo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];So.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(ii.min,So.min),ii.expandByPoint(Sn),Sn.addVectors(ii.max,So.max),ii.expandByPoint(Sn)):(ii.expandByPoint(So.min),ii.expandByPoint(So.max))}ii.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Sn.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(e,c),Sn.add(oa)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new C,l[I]=new C;let u=new C,h=new C,f=new C,d=new Fe,g=new Fe,b=new Fe,p=new C,m=new C;function v(I,T,D){c[I]=c[T]=c[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,T),b.fromBufferAttribute(r,D),h.sub(u),f.sub(u),g.sub(d),b.sub(d);let O=1/(g.x*b.y-b.x*g.y);isFinite(O)&&(p.copy(h).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(O),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(O),o[I].add(p),o[T].add(p),o[D].add(p),l[I].add(m),l[T].add(m),l[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,T=_.length;I<T;++I){let D=_[I],O=D.start,F=D.count;for(let E=O,U=O+F;E<U;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let x=new C,M=new C,S=new C,y=new C;function w(I){S.fromBufferAttribute(s,I),y.copy(S);let T=o[I];x.copy(T),x.sub(S.multiplyScalar(S.dot(T))).normalize(),M.crossVectors(y,T);let O=M.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,O)}for(let I=0,T=n.count;I<T;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Xe(f,u,h)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jf,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Em(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Em(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Em(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new C,qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.data.array)}},Qh=new C,lv=new C,cv=new xt,Ai=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qh.subVectors(n,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cv.getNormalMatrix(e),s=this.coplanarPoint(Qh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uv=0,Pn=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=ka,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=gn,this.blendEquation=Qt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Aa=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},la,Ao=new C,ca=new C,ua=new C,ha=new Fe,To=new Fe,W0=new Ze,sc=new C,Eo=new C,rc=new C,Rm=new Fe,ef=new Fe,Cm=new Fe,qo=class extends Pt{constructor(e=new Aa){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ar(t,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new qs(n,3,0,!1)),la.setAttribute("uv",new qs(n,2,3,!1))}this.geometry=la,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),W0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ua.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-ua.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ac(sc.set(-.5,-.5,0),ua,a,ca,s,r),ac(Eo.set(.5,-.5,0),ua,a,ca,s,r),ac(rc.set(.5,.5,0),ua,a,ca,s,r),Rm.set(0,0),ef.set(1,0),Cm.set(1,1);let o=e.ray.intersectTriangle(sc,Eo,rc,!1,Ao);if(o===null&&(ac(Eo.set(-.5,.5,0),ua,a,ca,s,r),ef.set(0,1),o=e.ray.intersectTriangle(sc,rc,Eo,!1,Ao),o===null))return;let l=e.ray.origin.distanceTo(Ao);l<e.near||l>e.far||t.push({distance:l,point:Ao.clone(),uv:fs.getInterpolation(Ao,sc,Eo,rc,Rm,ef,Cm,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ac(i,e,t,n,s,r){ha.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(To.x=r*ha.x-s*ha.y,To.y=s*ha.x+r*ha.y):To.copy(ha),i.copy(e),i.x+=To.x,i.y+=To.y,i.applyMatrix4(W0)}var us=new C,tf=new C,oc=new C,lc=new C,Tr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tf.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(tf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=lc.dot(this.direction),l=-lc.dot(oc),c=lc.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tf).addScaledVector(oc,f),d}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,_=n.z-a.z,x=Math.abs(l),M=Math.abs(c),S=Math.abs(u),y,w,I,T,D,O,F,E,U,W,k,q;if(x>=M&&x>=S?(I=l,O=h,U=g,q=m,l>=0?(y=c,w=u,T=f,D=d,F=b,E=p,W=v,k=_):(y=u,w=c,T=d,D=f,F=p,E=b,W=_,k=v)):M>=S?(I=c,O=f,U=b,q=v,c>=0?(y=u,w=l,T=d,D=h,F=p,E=g,W=_,k=m):(y=l,w=u,T=h,D=d,F=g,E=p,W=m,k=_)):(I=u,O=d,U=p,q=_,u>=0?(y=l,w=c,T=h,D=f,F=g,E=b,W=m,k=v):(y=c,w=l,T=f,D=h,F=b,E=g,W=v,k=m)),I===0)return null;let B=y/I,V=w/I,ne=1/I,z=T-B*O,j=D-V*O,H=F-B*U,Z=E-V*U,ee=W-B*q,ye=k-V*q,Q=ee*Z-ye*H,X=z*ye-j*ee,ve=H*j-Z*z;if(s){if(Q<0||X<0||ve<0)return null}else if((Q<0||X<0||ve<0)&&(Q>0||X>0||ve>0))return null;let Ae=Q+X+ve;if(Ae===0)return null;let Ie=ne*(Q*O+X*U+ve*q);return(Ae>0?Ie<0:Ie>0)?null:this.at(Ie/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pm=new Ze,mr=new Tr,cc=new Jn,Im=new C,uc=new C,hc=new C,fc=new C,nf=new C,dc=new C,Lm=new C,pc=new C,pe=class extends Pt{constructor(e=new pt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(nf.fromBufferAttribute(h,e),a?dc.addScaledVector(nf,u):dc.addScaledVector(nf.sub(t),u))}t.add(dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(cc.containsPoint(mr.origin)===!1&&(mr.intersectSphere(cc,Im)===null||mr.origin.distanceToSquared(Im)>(e.far-e.near)**2))&&(Pm.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Pm),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let S=o.getX(x),y=o.getX(x+1),w=o.getX(x+2);s=mc(this,m,e,n,c,u,h,S,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let v=o.getX(p),_=o.getX(p+1),x=o.getX(p+2);s=mc(this,a,e,n,c,u,h,v,_,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let S=x,y=x+1,w=x+2;s=mc(this,m,e,n,c,u,h,S,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let v=p,_=p+1,x=p+2;s=mc(this,a,e,n,c,u,h,v,_,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function hv(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bn,o),l===null)return null;pc.copy(o),pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pc);return c<t.near||c>t.far?null:{distance:c,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,uc),i.getVertexPosition(l,hc),i.getVertexPosition(c,fc);let u=hv(i,e,t,n,uc,hc,fc,Lm);if(u){let h=new C;fs.getBarycoord(Lm,uc,hc,fc,h),s&&(u.uv=fs.getInterpolatedAttribute(s,o,l,c,h,new Fe)),r&&(u.uv1=fs.getInterpolatedAttribute(r,o,l,c,h,new Fe)),a&&(u.normal=fs.getInterpolatedAttribute(a,o,l,c,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new C,materialIndex:0};fs.getNormal(uc,hc,fc,f.normal),u.face=f,u.barycoord=h}return u}var Ro=new lt,Dm=new lt,Fm=new lt,fv=new lt,Nm=new Ze,gc=new C,sf=new Jn,Om=new Ze,rf=new Tr,Xo=class extends pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ff,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(s),e.ray.intersectsSphere(sf)!==!1&&(Om.copy(s).invert(),rf.copy(e.ray).applyMatrix4(Om),!(this.boundingBox!==null&&rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R0?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Dm.fromBufferAttribute(s.attributes.skinIndex,e),Fm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ro.copy(t),t.set(0,0,0,0)):(Ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Fm.getComponent(r);if(a!==0){let o=Dm.getComponent(r);Nm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(fv.copy(Ro).applyMatrix4(Nm),a)}}return t.isVector4&&(t.w=Ro.w),t.applyMatrix4(this.bindMatrixInverse)}},Ta=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=an,u=an,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Um=new Ze,dv=new Ze,jo=class i{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:dv;Um.multiplyMatrices(o,t[r]),Um.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mi(t,e,e,ei,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(at("Skeleton: No bone found with UUID:",r),a=new Ta),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Xn=class extends Xe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new Ze,km=new Ze,bc=[],Bm=new bn,pv=new Ze,Co=new pe,Po=new Jn,ms=class extends pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),Bm.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(Bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fa),Po.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),km.multiplyMatrices(n,fa),Co.matrixWorld=km,Co.raycast(e,bc);for(let a=0,o=bc.length;a<o;a++){let l=bc[a];l.instanceId=r,l.object=this,t.push(l)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(s*this.count),s,this.count,Va,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gr=new Jn,mv=new Fe(.5,.5),xc=new C,Xs=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],p=r[10],m=r[11],v=r[12],_=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-a,d-u,m-g,M-v).normalize(),s[1].setComponents(c+a,d+u,m+g,M+v).normalize(),s[2].setComponents(c+o,d+h,m+b,M+_).normalize(),s[3].setComponents(c-o,d-h,m-b,M-_).normalize(),n)s[4].setComponents(l,f,p,x).normalize(),s[5].setComponents(c-l,d-f,m-p,M-x).normalize();else if(s[4].setComponents(c-l,d-f,m-p,M-x).normalize(),t===pi)s[5].setComponents(c+l,d+f,m+p,M+x).normalize();else if(t===ya)s[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=mv.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xc.x=s.normal.x>0?e.max.x:e.min.x,xc.y=s.normal.y>0?e.max.y:e.min.y,xc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zm=new Ze,kc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xs),n[s].setFromProjectionMatrix(zm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ea=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new C,zc=new C,Gm=new Ze,Io=new Tr,vc=new Jn,af=new C,Vm=new C,Er=class extends Pt{constructor(e=new pt,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bc.fromBufferAttribute(t,s-1),zc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(zc);e.setAttribute("lineDistance",new Ft(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Gm.copy(s).invert(),Io.copy(e.ray).applyMatrix4(Gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=c){let m=u.getX(b),v=u.getX(b+1),_=yc(this,e,Io,l,m,v,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(g-1),p=u.getX(d),m=yc(this,e,Io,l,b,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=c){let m=yc(this,e,Io,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=yc(this,e,Io,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Bc.fromBufferAttribute(o,s),zc.fromBufferAttribute(o,r),t.distanceSqToSegment(Bc,zc,af,Vm)>n)return;af.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(af);if(!(c<e.near||c>e.far))return{distance:c,point:Vm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Hm=new C,Wm=new C,Ko=class extends Er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hm.fromBufferAttribute(t,s),Wm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hm.distanceTo(Wm);e.setAttribute("lineDistance",new Ft(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ra=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qm=new Ze,pf=new Tr,_c=new Jn,wc=new C,gs=class extends Pt{constructor(e=new pt,t=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;qm.copy(s).invert(),pf.copy(e.ray).applyMatrix4(qm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let p=c.getX(g);wc.fromBufferAttribute(h,p),Xm(wc,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,b=d;g<b;g++)wc.fromBufferAttribute(h,g),Xm(wc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xm(i,e,t,n,s,r,a){let o=pf.distanceSqToPoint(i);if(o<t){let l=new C;pf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jo=class extends jt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=an,this.minFilter=an,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this}};var Zo=class extends jt{constructor(e=[],t=Fr,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$t=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends jt{constructor(e,t,n=Qn,s,r,a,o=an,l=an,c,u=Ti,h=1){if(u!==Ti&&u!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends gi{constructor(e,t=Qn,n=Fr,s,r,a=an,o=an,l,c=Ti){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qo=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function g(b,p,m,v,_,x,M,S,y,w,I){let T=x/y,D=M/w,O=x/2,F=M/2,E=S/2,U=y+1,W=w+1,k=0,q=0,B=new C;for(let V=0;V<W;V++){let ne=V*D-F;for(let z=0;z<U;z++){let j=z*T-O;B[b]=j*v,B[p]=ne*_,B[m]=E,c.push(B.x,B.y,B.z),B[b]=0,B[p]=0,B[m]=S>0?1:-1,u.push(B.x,B.y,B.z),h.push(z/y),h.push(1-V/w),k+=1}}for(let V=0;V<w;V++)for(let ne=0;ne<y;ne++){let z=f+ne+U*V,j=f+ne+U*(V+1),H=f+(ne+1)+U*(V+1),Z=f+(ne+1)+U*V;l.push(z,j,Z),l.push(j,H,Z),q+=6}o.addGroup(d,q,I),d+=q,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},el=class i extends pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,b=s+1,p=new C,m=new C;for(let v=0;v<=g;v++){let _=0,x=0,M=0,S=0;if(v<=n){let I=v/n,T=I*Math.PI/2;x=-u-e*Math.cos(T),M=e*Math.sin(T),S=-e*Math.cos(T),_=I*h}else if(v<=n+r){let I=(v-n)/r;x=-u+I*t,M=e,S=0,_=h+I*f}else{let I=(v-n-r)/n,T=I*Math.PI/2;x=u+e*Math.sin(T),M=e*Math.cos(T),S=e*Math.sin(T),_=h+f+I*h}let y=Math.max(0,Math.min(1,_/d)),w=0;v===0?w=.5/s:v===g&&(w=-.5/s);for(let I=0;I<=s;I++){let T=I/s,D=T*Math.PI*2,O=Math.sin(D),F=Math.cos(D);m.x=-M*F,m.y=x,m.z=M*O,o.push(m.x,m.y,m.z),p.set(-M*F,S,M*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+w,y)}if(v>0){let I=(v-1)*b;for(let T=0;T<s;T++){let D=I+T,O=I+T+1,F=v*b+T,E=v*b+T+1;a.push(D,O,F),a.push(O,E,F)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var It=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,b=[],p=n/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function v(){let x=new C,M=new C,S=0,y=(t-e)/n;for(let w=0;w<=r;w++){let I=[],T=w/r,D=T*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,E=F*l+o,U=Math.sin(E),W=Math.cos(E);M.x=D*U,M.y=-T*n+p,M.z=D*W,h.push(M.x,M.y,M.z),x.set(U,y,W).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-T),I.push(g++)}b.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let T=b[I][w],D=b[I+1][w],O=b[I+1][w+1],F=b[I][w+1];(e>0||I!==0)&&(u.push(T,D,F),S+=3),(t>0||I!==r-1)&&(u.push(D,O,F),S+=3)}c.addGroup(m,S,0),m+=S}function _(x){let M=g,S=new Fe,y=new C,w=0,I=x===!0?e:t,T=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let E=O/s*l+o,U=Math.cos(E),W=Math.sin(E);y.x=I*W,y.y=p*T,y.z=I*U,h.push(y.x,y.y,y.z),f.push(0,T,0),S.x=U*.5+.5,S.y=W*.5*T+.5,d.push(S.x,S.y),g++}for(let O=0;O<s;O++){let F=M+O,E=D+O;x===!0?u.push(E,E+1,F):u.push(E+1,E,F),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Fe:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new Ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(St(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(St(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pa=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends Pa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jm=new C,Km=new C,of=new Qf,lf=new Qf,cf=new Qf,Vc=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Km.subVectors(s[0],s[1]).add(s[0]),c=Km);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(jm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),g<1e-4&&(g=b),p<1e-4&&(p=b),of.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,b,p),lf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,b,p),cf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,b,p)}else this.curveType==="catmullrom"&&(of.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),lf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),cf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(of.calc(l),lf.calc(l),cf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ym(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function gv(i,e){let t=1-i;return t*t*e}function bv(i,e){return 2*(1-i)*i*e}function xv(i,e){return i*i*e}function Oo(i,e,t,n){return gv(i,e)+bv(i,t)+xv(i,n)}function vv(i,e){let t=1-i;return t*t*t*e}function yv(i,e){let t=1-i;return 3*t*t*i*e}function _v(i,e){return 3*(1-i)*i*i*e}function wv(i,e){return i*i*i*e}function Uo(i,e,t,n,s){return vv(i,e)+yv(i,t)+_v(i,n)+wv(i,s)}var tl=class extends si{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Uo(e,s.x,r.x,a.x,o.x),Uo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends si{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Uo(e,s.x,r.x,a.x,o.x),Uo(e,s.y,r.y,a.y,o.y),Uo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends si{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends si{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends si{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Oo(e,s.x,r.x,a.x),Oo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends si{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Oo(e,s.x,r.x,a.x),Oo(e,s.y,r.y,a.y),Oo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Ym(o,l.x,c.x,u.x,h.x),Ym(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},mf=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Vc,CubicBezierCurve:tl,CubicBezierCurve3:Hc,EllipseCurve:Pa,LineCurve:nl,LineCurve3:Wc,QuadraticBezierCurve:il,QuadraticBezierCurve3:qc,SplineCurve:sl}),Xc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rl=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new il(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new tl(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Pa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ia=class extends rl{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rl().fromJSON(s))}return this}};function Mv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=q0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return al(r,a,t,o,l,c,0),a}function q0(i,e,t,n,s){let r;if(s===Bv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Jm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Jm(a/n|0,i[a],i[a+1],r);return r&&La(r,r.next)&&(ll(r),r=r.next),r}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(La(t,t.next)||rn(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function al(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Dv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Av(i,n,s,r):Sv(i)){e.push(l.i,i.i,c.i),ll(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tv(Rr(i),e),al(i,e,t,n,s,r,2)):a===2&&Ev(i,e,t,n,s,r):al(Rr(i),e,t,n,s,r,1);break}}}function Sv(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Lo(s,o,r,l,a,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Av(i,e,t,n){let s=i.prev,r=i,a=i.next;if(rn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(u,h,f),b=Math.max(o,l,c),p=Math.max(u,h,f),m=gf(d,g,e,t,n),v=gf(b,p,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=v;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Lo(o,u,l,h,c,f,_.x,_.y)&&rn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=b&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Lo(o,u,l,h,c,f,x.x,x.y)&&rn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Lo(o,u,l,h,c,f,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Lo(o,u,l,h,c,f,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!La(n,s)&&j0(n,t,t.next,s)&&ol(n,s)&&ol(s,n)&&(e.push(n.i,t.i,s.i),ll(t),ll(t.next),t=i=s),t=t.next}while(t!==i);return Rr(t)}function Ev(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ov(a,o)){let l=K0(a,o);a=Rr(a,a.next),l=Rr(l,l.next),al(a,e,t,n,s,r,0),al(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=q0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Cv);for(let r=0;r<s.length;r++)t=Pv(s[r],t);return t}function Cv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pv(i,e){let t=Iv(i,e);if(!t)return e;let n=K0(t,i);return Rr(n,n.next),Rr(t,t.next)}function Iv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(La(i,t))return t;do{if(La(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&X0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ol(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Lv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Lv(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function Dv(i,e,t,n){let s=i;do s.z===0&&(s.z=gf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function X0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&X0(i,e,t,n,s,r,a,o)}function Ov(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Uv(i,e)&&(ol(i,e)&&ol(e,i)&&kv(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||La(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function j0(i,e,t,n){let s=Sc(rn(i,e,t)),r=Sc(rn(i,e,n)),a=Sc(rn(t,n,i)),o=Sc(rn(t,n,e));return!!(s!==r&&a!==o||s===0&&Mc(i,t,e)||r===0&&Mc(i,n,e)||a===0&&Mc(t,i,n)||o===0&&Mc(t,e,n))}function Mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function Uv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&j0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ol(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function kv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function K0(i,e){let t=bf(i.i,i.x,i.y),n=bf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jm(i,e,t,n){let s=bf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ll(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xf=class{static triangulate(e,t,n=2){return Mv(e,t,n)}},vr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zm(e),$m(n,e);let a=e.length;t.forEach(Zm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$m(n,t[l]);let o=xf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $m(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cl=class i extends pt{constructor(e=new Ia([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:zv,_,x=!1,M,S,y,w;if(m){_=m.getSpacedPoints(u),x=!0,f=!1;let re=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(u,re),S=new C,y=new C,w=new C}f||(p=0,d=0,g=0,b=0);let I=o.extractPoints(c),T=I.shape,D=I.holes;if(!vr.isClockWise(T)){T=T.reverse();for(let re=0,Se=D.length;re<Se;re++){let ge=D[re];vr.isClockWise(ge)&&(D[re]=ge.reverse())}}function F(re){let ge=10000000000000001e-36,_e=re[0];for(let fe=1;fe<=re.length;fe++){let qe=fe%re.length,ke=re[qe],je=ke.x-_e.x,Ye=ke.y-_e.y,ct=je*je+Ye*Ye,$=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(_e.x),Math.abs(_e.y)),L=ge*$*$;if(ct<=L){re.splice(qe,1),fe--;continue}_e=ke}}F(T),D.forEach(F);let E=D.length,U=T;for(let re=0;re<E;re++){let Se=D[re];T=T.concat(Se)}function W(re,Se,ge){return Se||mt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Se,ge)}let k=T.length;function q(re,Se,ge){let _e,fe,qe,ke=re.x-Se.x,je=re.y-Se.y,Ye=ge.x-re.x,ct=ge.y-re.y,$=ke*ke+je*je,L=ke*ct-je*Ye;if(Math.abs(L)>Number.EPSILON){let G=Math.sqrt($),le=Math.sqrt(Ye*Ye+ct*ct),ie=Se.x-je/G,xe=Se.y+ke/G,oe=ge.x-ct/le,Re=ge.y+Ye/le,R=((oe-ie)*ct-(Re-xe)*Ye)/(ke*ct-je*Ye);_e=ie+ke*R-re.x,fe=xe+je*R-re.y;let A=_e*_e+fe*fe;if(A<=2)return new Fe(_e,fe);qe=Math.sqrt(A/2)}else{let G=!1;ke>Number.EPSILON?Ye>Number.EPSILON&&(G=!0):ke<-Number.EPSILON?Ye<-Number.EPSILON&&(G=!0):Math.sign(je)===Math.sign(ct)&&(G=!0),G?(_e=-je,fe=ke,qe=Math.sqrt($)):(_e=ke,fe=je,qe=Math.sqrt($/2))}return new Fe(_e/qe,fe/qe)}let B=[];for(let re=0,Se=U.length,ge=Se-1,_e=re+1;re<Se;re++,ge++,_e++)ge===Se&&(ge=0),_e===Se&&(_e=0),B[re]=q(U[re],U[ge],U[_e]);let V=[],ne,z=B.concat();for(let re=0,Se=E;re<Se;re++){let ge=D[re];ne=[];for(let _e=0,fe=ge.length,qe=fe-1,ke=_e+1;_e<fe;_e++,qe++,ke++)qe===fe&&(qe=0),ke===fe&&(ke=0),ne[_e]=q(ge[_e],ge[qe],ge[ke]);V.push(ne),z=z.concat(ne)}let j;if(p===0)j=vr.triangulateShape(U,D);else{let re=[],Se=[];for(let ge=0;ge<p;ge++){let _e=ge/p,fe=d*Math.cos(_e*Math.PI/2),qe=g*Math.sin(_e*Math.PI/2)+b;for(let ke=0,je=U.length;ke<je;ke++){let Ye=W(U[ke],B[ke],qe);X(Ye.x,Ye.y,-fe),_e===0&&re.push(Ye)}for(let ke=0,je=E;ke<je;ke++){let Ye=D[ke];ne=V[ke];let ct=[];for(let $=0,L=Ye.length;$<L;$++){let G=W(Ye[$],ne[$],qe);X(G.x,G.y,-fe),_e===0&&ct.push(G)}_e===0&&Se.push(ct)}}j=vr.triangulateShape(re,Se)}let H=j.length,Z=g+b;for(let re=0;re<k;re++){let Se=f?W(T[re],z[re],Z):T[re];x?(y.copy(M.normals[0]).multiplyScalar(Se.x),S.copy(M.binormals[0]).multiplyScalar(Se.y),w.copy(_[0]).add(y).add(S),X(w.x,w.y,w.z)):X(Se.x,Se.y,0)}for(let re=1;re<=u;re++)for(let Se=0;Se<k;Se++){let ge=f?W(T[Se],z[Se],Z):T[Se];x?(y.copy(M.normals[re]).multiplyScalar(ge.x),S.copy(M.binormals[re]).multiplyScalar(ge.y),w.copy(_[re]).add(y).add(S),X(w.x,w.y,w.z)):X(ge.x,ge.y,h/u*re)}for(let re=p-1;re>=0;re--){let Se=re/p,ge=d*Math.cos(Se*Math.PI/2),_e=g*Math.sin(Se*Math.PI/2)+b;for(let fe=0,qe=U.length;fe<qe;fe++){let ke=W(U[fe],B[fe],_e);X(ke.x,ke.y,h+ge)}for(let fe=0,qe=D.length;fe<qe;fe++){let ke=D[fe];ne=V[fe];for(let je=0,Ye=ke.length;je<Ye;je++){let ct=W(ke[je],ne[je],_e);x?X(ct.x,ct.y+_[u-1].y,_[u-1].x+ge):X(ct.x,ct.y,h+ge)}}}ee(),ye();function ee(){let re=s.length/3;if(f){let Se=0,ge=k*Se;for(let _e=0;_e<H;_e++){let fe=j[_e];ve(fe[2]+ge,fe[1]+ge,fe[0]+ge)}Se=u+p*2,ge=k*Se;for(let _e=0;_e<H;_e++){let fe=j[_e];ve(fe[0]+ge,fe[1]+ge,fe[2]+ge)}}else{for(let Se=0;Se<H;Se++){let ge=j[Se];ve(ge[2],ge[1],ge[0])}for(let Se=0;Se<H;Se++){let ge=j[Se];ve(ge[0]+k*u,ge[1]+k*u,ge[2]+k*u)}}n.addGroup(re,s.length/3-re,0)}function ye(){let re=s.length/3,Se=0;Q(U,Se),Se+=U.length;for(let ge=0,_e=D.length;ge<_e;ge++){let fe=D[ge];Q(fe,Se),Se+=fe.length}n.addGroup(re,s.length/3-re,1)}function Q(re,Se){let ge=re.length;for(;--ge>=0;){let _e=ge,fe=ge-1;fe<0&&(fe=re.length-1);for(let qe=0,ke=u+p*2;qe<ke;qe++){let je=k*qe,Ye=k*(qe+1),ct=Se+_e+je,$=Se+fe+je,L=Se+fe+Ye,G=Se+_e+Ye;Ae(ct,$,L,G)}}}function X(re,Se,ge){l.push(re),l.push(Se),l.push(ge)}function ve(re,Se,ge){Ie(re),Ie(Se),Ie(ge);let _e=s.length/3,fe=v.generateTopUV(n,s,_e-3,_e-2,_e-1);Ee(fe[0]),Ee(fe[1]),Ee(fe[2])}function Ae(re,Se,ge,_e){Ie(re),Ie(Se),Ie(_e),Ie(Se),Ie(ge),Ie(_e);let fe=s.length/3,qe=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Ee(qe[0]),Ee(qe[1]),Ee(qe[3]),Ee(qe[1]),Ee(qe[2]),Ee(qe[3])}function Ie(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function Ee(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mf[s.type]().fromJSON(s)),new i(n,e.options)}},zv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Fe(r,a),new Fe(o,l),new Fe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Fe(a,1-l),new Fe(c,1-h),new Fe(f,1-g),new Fe(b,1-m)]:[new Fe(o,1-l),new Fe(u,1-h),new Fe(d,1-g),new Fe(p,1-m)]}};function Gv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Da=class i extends pt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new C,f=new Fe,d=new C,g=new C,b=new C,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(g)}for(let v=0;v<=t;v++){let _=n+v*u*s,x=Math.sin(_),M=Math.cos(_);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*M,a.push(h.x,h.y,h.z),f.x=v/t,f.y=S/(e.length-1),o.push(f.x,f.y);let y=l[3*S+0]*x,w=l[3*S+1],I=l[3*S+0]*M;c.push(y,w,I)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,M=x,S=x+e.length,y=x+e.length+1,w=x+1;r.push(M,S,w),r.push(y,w,S)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var At=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],b=[],p=[];for(let m=0;m<u;m++){let v=m*f-a;for(let _=0;_<c;_++){let x=_*h-r;g.push(x,-v,0),b.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,x=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;d.push(_,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(b,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var In=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new C,f=new C,d=[],g=[],b=[],p=[];for(let m=0;m<=n;m++){let v=[],_=m/n,x=a+_*o,M=e*Math.cos(x),S=Math.sqrt(e*e-M*M),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let I=w/t,T=s+I*r;h.x=-S*Math.cos(T),h.y=M,h.z=S*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),p.push(I+y,1-_),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=u[m][v+1],x=u[m][v],M=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&d.push(_,x,S),(m!==n-1||l<Math.PI)&&d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(b,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new C,d=new C,g=new C;for(let b=0;b<=n;b++){let p=a+b/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,v=(s+1)*(b-1)+p-1,_=(s+1)*(b-1)+p,x=(s+1)*b+p;l.push(m,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Cr=class extends Pn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qm(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Qm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var Y0={clone:Ur,merge:Gn},Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jc=class extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yt=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ul=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ru,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},js=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function qv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function e0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Xv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:br,endingEnd:br}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xr:r=e,o=2*t-n;break;case ko:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xr:a=e,l=2*n-t;break;case ko:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,p=b*g,m=-f*p+2*f*b-f*g,v=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*b+.5*g,x=d*p-d*b;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+v*a[c+M]+_*a[l+M]+x*a[h+M];return r}},hl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Jc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zc=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),b=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[c+g],p=a[l+g],m=d*f+g*2,v=h[m],_=h[m+1],x=e*f+g*2,M=u[x],S=u[x+1],y=Kv(n,t,v,M,s);r[g]=J0(y,b,_,S,p)}return r}};function J0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=J0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Do(e.settings)&&(n.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break;case df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Do(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Do(this.settings)&&(n0(this.settings.inTangents,e),n0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){mt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Px(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function n0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=wr;var bs=class extends Zn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=_r;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="color";var xs=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};xs.prototype.ValueTypeName="number";var $c=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Lt.slerpFlat(r,0,a,c-o,a,c,l);return r}},vs=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Zn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=_r;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Ks.prototype.ValueTypeName="vector";var Pr=class{constructor(e="",t=-1,n=[],s=ju){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=qv(l);l=e0(l,1,u),c=e0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return Ks;case"color":return fl;case"quaternion":return vs;case"bool":case"boolean":return bs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yv(i.type);if(i.times===void 0){let n=[],s=[];Xv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Do(i.settings)&&(t.settings={inTangents:Ws(i.settings.inTangents,Float32Array),outTangents:Ws(i.settings.outTangents,Float32Array)}),t}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(i0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!i0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function i0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z0=new Qc,Gi=class{constructor(e){this.manager=e!==void 0?e:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs={},vf=class extends Error{constructor(e,t){super(e),this.response=t}},Fa=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:n,onError:s});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&at("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=hs[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,p=new ReadableStream({start(m){v();function v(){h.read().then(({done:_,value:x})=>{if(_)m.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let S=0,y=u.length;S<y;S++){let w=u[S];w.onProgress&&w.onProgress(M)}m.enqueue(x),v()}},_=>{m.error(_)})}}});return new Response(p)}else throw new vf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Bi.add(`file:${e}`,c);let u=hs[e];delete hs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=hs[e];if(u===void 0)throw this.manager.itemError(e),c;delete hs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var da=new WeakMap,eu=class extends Gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=da.get(a);h===void 0&&(h=[],da.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=_a("img");function l(){u(),t&&t(this);let h=da.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}da.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Bi.remove(`image:${e}`);let f=da.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}da.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var dl=class extends Gi{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new eu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ys=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uf=new Ze,s0=new C,r0=new C,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),r0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=new C,Tc=new Lt,ki=new C,_s=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Tc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Tc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ac,Tc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Tc,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hs=new C,a0=new Fe,o0=new Fe,un=class extends _s{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,a0,o0),t.subVectors(o0,a0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends Na{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ri=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_f=class extends Na{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},$n=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kn=class extends _s{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wf=class extends Na{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ws=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ms=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hf=new WeakMap,pl=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&at("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&at("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{hf.has(a)===!0?(s&&s(hf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hf.set(l,c),Bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pa=-90,ma=1,Oa=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(pa,ma,e,t);s.layers=this.layers,this.add(s);let r=new un(pa,ma,e,t);r.layers=this.layers,this.add(r);let a=new un(pa,ma,e,t);a.layers=this.layers,this.add(a);let o=new un(pa,ma,e,t);o.layers=this.layers,this.add(o);let l=new un(pa,ma,e,t);l.layers=this.layers,this.add(l);let c=new un(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tu=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Lt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Lt.multiplyQuaternionsFlat(e,a,e,t,e,n),Lt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},td="\\[\\]\\.:\\/",Zv=new RegExp("["+td+"]","g"),nd="[^"+td+"]",$v="[^"+td.replace("\\.","")+"]",Qv=/((?:WC+[\/:])*)/.source.replace("WC",nd),ey=/(WCOD+)?/.source.replace("WCOD",$v),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),iy=new RegExp("^"+Qv+ey+ty+ny+"$"),sy=["material","materials","bones","map"],Mf=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Mf;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:br,endingEnd:br};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Xu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case P0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case ju:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===C0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===qu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=xr,s.endingEnd=xr):(e?s.endingStart=this.zeroSlopeAtStart?xr:br:s.endingStart=ko,t?s.endingEnd=this.zeroSlopeAtEnd?xr:br:s.endingEnd=ko)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},ry=new Float32Array(1),ml=class extends Ei{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new nu(Vt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new hl(new Float32Array(2),new Float32Array(2),1,ry),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Pr.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ju),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new iu(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Pr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ld=class ld{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ld.prototype.isMatrix2=!0;var Sf=ld;function id(i,e,t,n){let s=ay(n);switch(t){case Gf:return i*e;case Va:return i*e/s.components*s.byteLength;case fu:return i*e/s.components*s.byteLength;case Js:return i*e*2/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Vf:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case pu:return i*e*4/s.components*s.byteLength;case gl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gu:case xu:return Math.max(i,16)*Math.max(e,8)/4;case mu:case bu:return Math.max(i,8)*Math.max(e,8)/2;case vu:case yu:case wu:case Mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _u:case yl:case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ku:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bu:case zu:case Gu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vu:case Hu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _l:case Wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(i){switch(i){case zn:case Uf:return{byteLength:1,components:1};case Ga:case kf:case Ln:return{byteLength:2,components:1};case uu:case hu:return{byteLength:2,components:4};case Qn:case cu:case ai:return{byteLength:4,components:1};case Bf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ly(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uy=`#ifdef USE_ALPHAHASH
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
#endif`,hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,my=`#ifdef USE_AOMAP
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
#endif`,gy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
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
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_y=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wy=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ly=`#define PI 3.141592653589793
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
} // validated`,Dy=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",By=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yy=`#ifdef USE_GRADIENTMAP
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
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,a1=`uniform sampler2D dfgLUT;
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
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
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,N_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,U_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,z_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:cy,alphahash_pars_fragment:uy,alphamap_fragment:hy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:my,aomap_pars_fragment:gy,batching_pars_vertex:by,batching_vertex:xy,begin_vertex:vy,beginnormal_vertex:yy,bsdfs:_y,iridescence_fragment:wy,bumpmap_pars_fragment:My,clipping_planes_fragment:Sy,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ey,color_fragment:Ry,color_pars_fragment:Cy,color_pars_vertex:Py,color_vertex:Iy,common:Ly,defaultnormal_vertex:Dy,displacementmap_pars_vertex:Fy,displacementmap_vertex:Ny,emissivemap_fragment:Oy,emissivemap_pars_fragment:Uy,colorspace_fragment:ky,colorspace_pars_fragment:By,envmap_fragment:zy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Vy,envmap_pars_vertex:Hy,envmap_physical_pars_fragment:e1,envmap_vertex:Wy,fog_vertex:qy,fog_pars_vertex:Xy,fog_fragment:jy,fog_pars_fragment:Ky,gradientmap_pars_fragment:Yy,lightmap_pars_fragment:Jy,lights_lambert_fragment:Zy,lights_lambert_pars_fragment:$y,lights_pars_begin:Qy,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:a1,lights_fragment_begin:o1,lights_fragment_maps:l1,lights_fragment_end:c1,lightprobes_pars_fragment:u1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:b1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:y1,morphinstance_vertex:_1,morphcolor_vertex:w1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:A1,normal_fragment_begin:T1,normal_fragment_maps:E1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:N1,opaque_fragment:O1,packing:U1,premultiplied_alpha_fragment:k1,project_vertex:B1,dithering_fragment:z1,dithering_pars_fragment:G1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:q1,shadowmap_vertex:X1,shadowmask_pars_fragment:j1,skinbase_vertex:K1,skinning_pars_vertex:Y1,skinning_vertex:J1,skinnormal_vertex:Z1,specularmap_fragment:$1,specularmap_pars_fragment:Q1,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:a_,worldpos_vertex:o_,background_vert:l_,background_frag:c_,backgroundCube_vert:u_,backgroundCube_frag:h_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:b_,equirect_vert:x_,equirect_frag:v_,linedashed_vert:y_,linedashed_frag:__,meshbasic_vert:w_,meshbasic_frag:M_,meshlambert_vert:S_,meshlambert_frag:A_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:P_,meshphong_frag:I_,meshphysical_vert:L_,meshphysical_frag:D_,meshtoon_vert:F_,meshtoon_frag:N_,points_vert:O_,points_frag:U_,shadow_vert:k_,shadow_frag:B_,sprite_vert:z_,sprite_frag:G_},Ke={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},qi={basic:{uniforms:Gn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Gn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Gn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Gn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Gn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Ue(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Gn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Gn([Ke.points,Ke.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Gn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Gn([Ke.common,Ke.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Gn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Gn([Ke.sprite,Ke.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Gn([Ke.common,Ke.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Gn([Ke.lights,Ke.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};qi.physical={uniforms:Gn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Ju={r:0,b:0,g:0},V_=new Ze,yg=new xt;yg.set(-1,0,0,0,1,0,0,0,1);function H_(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let x=v.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(v){let _=!1,x=d(v);x===null?p(a,o):x&&x.isColor&&(p(x,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,_){let x=d(_);x&&x.isCubeTexture?(c===void 0&&(c=new pe(new wt(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ur(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yg),c.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Bt,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pe(new At(2,2),new vt({name:"BackgroundMaterial",uniforms:Ur(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Ju,ed(i)),t.buffers.color.setClear(Ju.r,Ju.g,Ju.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:b,dispose:m}}function W_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,O,F,E,U){let W=!1,k=h(D,E,F,O);r!==k&&(r=k,c(r.object)),W=d(D,E,F,U),W&&g(D,E,F,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(D,O,F,E),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,O,F,E){let U=E.wireframe===!0,W=n[O.id];W===void 0&&(W={},n[O.id]=W);let k=D.isInstancedMesh===!0?D.id:0,q=W[k];q===void 0&&(q={},W[k]=q);let B=q[F.id];B===void 0&&(B={},q[F.id]=B);let V=B[U];return V===void 0&&(V=f(l()),B[U]=V),V}function f(D){let O=[],F=[],E=[];for(let U=0;U<t;U++)O[U]=0,F[U]=0,E[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:E,object:D,attributes:{},index:null}}function d(D,O,F,E){let U=r.attributes,W=O.attributes,k=0,q=F.getAttributes();for(let B in q)if(q[B].location>=0){let ne=U[B],z=W[B];if(z===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),ne===void 0||ne.attribute!==z||z&&ne.data!==z.data)return!0;k++}return r.attributesNum!==k||r.index!==E}function g(D,O,F,E){let U={},W=O.attributes,k=0,q=F.getAttributes();for(let B in q)if(q[B].location>=0){let ne=W[B];ne===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));let z={};z.attribute=ne,ne&&ne.data&&(z.data=ne.data),U[B]=z,k++}r.attributes=U,r.attributesNum=k,r.index=E}function b(){let D=r.newAttributes;for(let O=0,F=D.length;O<F;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let F=r.newAttributes,E=r.enabledAttributes,U=r.attributeDivisors;F[D]=1,E[D]===0&&(i.enableVertexAttribArray(D),E[D]=1),U[D]!==O&&(i.vertexAttribDivisor(D,O),U[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let F=0,E=O.length;F<E;F++)O[F]!==D[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function _(D,O,F,E,U,W,k){k===!0?i.vertexAttribIPointer(D,O,F,U,W):i.vertexAttribPointer(D,O,F,E,U,W)}function x(D,O,F,E){b();let U=E.attributes,W=F.getAttributes(),k=O.defaultAttributeValues;for(let q in W){let B=W[q];if(B.location>=0){let V=U[q];if(V===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let ne=V.normalized,z=V.itemSize,j=e.get(V);if(j===void 0)continue;let H=j.buffer,Z=j.type,ee=j.bytesPerElement,ye=Z===i.INT||Z===i.UNSIGNED_INT||V.gpuType===cu;if(V.isInterleavedBufferAttribute){let Q=V.data,X=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,ve=V.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Ae=0;Ae<B.locationSize;Ae++)m(B.location+Ae,Q.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)p(B.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Ae=0;Ae<B.locationSize;Ae++)_(B.location+Ae,z/B.locationSize,Z,ne,X*ee,(ve+z/B.locationSize*Ae)*ee,ye)}else{if(V.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q,V.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Q=0;Q<B.locationSize;Q++)_(B.location+Q,z/B.locationSize,Z,ne,z*ee,z/B.locationSize*Q*ee,ye)}}else if(k!==void 0){let ne=k[q];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(B.location,ne);break;case 3:i.vertexAttrib3fv(B.location,ne);break;case 4:i.vertexAttrib4fv(B.location,ne);break;default:i.vertexAttrib1fv(B.location,ne)}}}}v()}function M(){I();for(let D in n){let O=n[D];for(let F in O){let E=O[F];for(let U in E){let W=E[U];for(let k in W)u(W[k].object),delete W[k];delete E[U]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let F in O){let E=O[F];for(let U in E){let W=E[U];for(let k in W)u(W[k].object),delete W[k];delete E[U]}}delete n[D.id]}function y(D){for(let O in n){let F=n[O];for(let E in F){let U=F[E];if(U[D.id]===void 0)continue;let W=U[D.id];for(let k in W)u(W[k].object),delete W[k];delete U[D.id]}}}function w(D){for(let O in n){let F=n[O],E=D.isInstancedMesh===!0?D.id:0,U=F[E];if(U!==void 0){for(let W in U){let k=U[W];for(let q in k)u(k[q].object),delete k[q];delete U[W]}delete F[E],Object.keys(F).length===0&&delete n[O]}}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function q_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ei&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==zn&&y!==ai&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(at("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,maxSamples:M,samples:S}}function j_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ai,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,_=v*4,x=m.clippingState||null;l.value=x,x=u(g,f,_,d);for(let M=0;M!==_;++M)x[M]=t[M];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=l.value,g!==!0||p===null){let m=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,x=d;_!==b;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var El=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Ss});r.uniforms.tEquirect.value=t;let a=new pe(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=bt),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$0=256,K_=3,Y_=20,_g=256,wg=16,J_=3,Z_=new C,$_=new Ue,Xi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new pe(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor($_));let p=new Oa(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($0,Jf(e))}_fromTexture(e,t){e.mapping===Fr||e.mapping===Ba?this._setSize(e.image.length===0?$0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Q0(e,!1,!1),n=Math.log2(e)-K_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Q0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fr||e.mapping===Ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=ew());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-J_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_g*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Q0(i,e,t){return new El(i,{minFilter:cn,generateMipmaps:e,type:Ln,colorSpace:qn,depthBuffer:t})}function Rl(i,e,t){return new vt({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Jt,blending:Ss,depthTest:!1,depthWrite:!1})}function Q_(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_g}u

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
	`)}function ew(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wg}},`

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
	`)}function tw(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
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
	`)}function eg(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tg(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===au||d===ou)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new El(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===au||d===ou,b=d===Fr||d===Ba;if(g||b){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Xi(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Xi(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===au?f.mapping=Fr:d===ou&&(f.mapping=Ba),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function iw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("WebGLRenderer: "+n+" extension not supported."),s}}}function sw(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){let b=g.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function h(g){let b=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=b!==null?b.array.length:p.array.length/3-1,_=p.count>=65535?Wo:Ho,x=new _(Math.ceil(v/3)*6,1),M=x.array;if(b!==null){let y=b.array;m=b.version;for(let w=0,I=0;w<v;w+=3){let T=y[w+0],D=y[w+1],O=y[w+2];M[I++]=T,M[I++]=D,M[I++]=D,M[I++]=O,M[I++]=O,M[I++]=T}}else{m=p.version;for(let y=0,w=0;y<v;y+=3){let I=y+0,T=y+1,D=y+2;M[w++]=I,M[w++]=T,M[w++]=T,M[w++]=D,M[w++]=D,M[w++]=I}}x.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,x)}function f(g){let b=r.get(g);if(b){let p=g.index;p!==null&&b.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function rw(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let b=0;for(let p=0;p<d;p++)b+=f[p];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function aw(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ow(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let x=o.attributes.position.count*_,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*M*4*h),y=new Go(S,x,M,h);y.type=ai,y.needsUpdate=!0;let w=_*4;for(let T=0;T<h;T++){let D=p[T],O=m[T],F=v[T],E=x*M*4*T;for(let U=0;U<D.count;U++){let W=U*w;d===!0&&(s.fromBufferAttribute(D,U),S[E+W+0]=s.x,S[E+W+1]=s.y,S[E+W+2]=s.z,S[E+W+3]=0),g===!0&&(s.fromBufferAttribute(O,U),S[E+W+4]=s.x,S[E+W+5]=s.y,S[E+W+6]=s.z,S[E+W+7]=0),b===!0&&(s.fromBufferAttribute(F,U),S[E+W+8]=s.x,S[E+W+9]=s.y,S[E+W+10]=s.z,S[E+W+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new Fe(x,M)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lw(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var cw={[Pf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Df]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[Hi]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function uw(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new pt;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let h=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(u,h),d=new kn(-1,1,1,-1,0,1),g=null,b=null,p=!1,m,v=null,_=[],x=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let S=a.width,y=a.height;_.length>0&&o===null&&(o=new pn(S,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new pn(S,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&_.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new gi(S,y),r===!0&&(c.format=Ts,c.type=Or)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<_.length;I++){let T=_[I];T.setSize&&T.setSize(S,y),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(M,S){if(p||M.toneMapping===ri&&_.length===0)return!1;if(v=S,S!==null){let y=S.width,w=S.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return x===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ri,!0},this.hasRenderPass=function(){return x},this.end=function(M,S){M.toneMapping=m,p=!0;let y=a,w=o;for(let I=0;I<_.length;I++){let T=_[I];T.enabled!==!1&&(T.render(M,w,y,S),T.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(g!==M.outputColorSpace||b!==M.toneMapping){g=M.outputColorSpace,b=M.toneMapping,h.defines={},Tt.getTransfer(g)===Bt&&(h.defines.SRGB_TRANSFER="");let I=cw[b];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(v),M.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Mg=new jt,Sg=new gi(1,1),Ag=new $o(1),Tg=new Go,Eg=new Uc,Rg=new Zo,ng=[],ig=[],sg=new Float32Array(16),rg=new Float32Array(9),ag=new Float32Array(4);function qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ng[s];if(r===void 0&&(r=new Float32Array(s),ng[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $u(i,e){let t=ig[e];t===void 0&&(t=new Int32Array(e),ig[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function dw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function pw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function mw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;ag.set(n),i.uniformMatrix2fv(this.addr,!1,ag),_n(t,n)}}function gw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;rg.set(n),i.uniformMatrix3fv(this.addr,!1,rg),_n(t,n)}}function bw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;sg.set(n),i.uniformMatrix4fv(this.addr,!1,sg),_n(t,n)}}function xw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function yw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function _w(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function ww(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Sw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function Aw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Qu(i){return i.version===0&&(i.compareFunction=Xf,i.needsUpdate=!0),i}function Tw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qu(Sg):r=Mg,t.setTexture2D(e||r,s)}function Ew(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Eg,s)}function Rw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qu(Ag):r=Rg,t.setTextureCube(e||r,s)}function Cw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tg,s)}function Pw(i){switch(i){case 5126:return hw;case 35664:return fw;case 35665:return dw;case 35666:return pw;case 35674:return mw;case 35675:return gw;case 35676:return bw;case 5124:case 35670:return xw;case 35667:case 35671:return vw;case 35668:case 35672:return yw;case 35669:case 35673:return _w;case 5125:return ww;case 36294:return Mw;case 36295:return Sw;case 36296:return Aw;case 35678:case 36198:case 36298:case 36306:case 35682:return Tw;case 35679:case 36299:case 36307:return Ew;case 35680:case 36300:case 36308:case 36293:return Rw;case 36289:case 36303:case 36311:case 36292:return Cw}}function Iw(i,e){i.uniform1fv(this.addr,e)}function Lw(i,e){let t=qa(e,this.size,2);i.uniform2fv(this.addr,t)}function Dw(i,e){let t=qa(e,this.size,3);i.uniform3fv(this.addr,t)}function Fw(i,e){let t=qa(e,this.size,4);i.uniform4fv(this.addr,t)}function Nw(i,e){let t=qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ow(i,e){let t=qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uw(i,e){let t=qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kw(i,e){i.uniform1iv(this.addr,e)}function Bw(i,e){i.uniform2iv(this.addr,e)}function zw(i,e){i.uniform3iv(this.addr,e)}function Gw(i,e){i.uniform4iv(this.addr,e)}function Vw(i,e){i.uniform1uiv(this.addr,e)}function Hw(i,e){i.uniform2uiv(this.addr,e)}function Ww(i,e){i.uniform3uiv(this.addr,e)}function qw(i,e){i.uniform4uiv(this.addr,e)}function Xw(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qu(Sg):a=Mg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function jw(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Eg,r[a])}function Kw(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qu(Ag):a=Rg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Yw(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tg,r[a])}function Jw(i){switch(i){case 5126:return Iw;case 35664:return Lw;case 35665:return Dw;case 35666:return Fw;case 35674:return Nw;case 35675:return Ow;case 35676:return Uw;case 5124:case 35670:return kw;case 35667:case 35671:return Bw;case 35668:case 35672:return zw;case 35669:case 35673:return Gw;case 5125:return Vw;case 36294:return Hw;case 36295:return Ww;case 36296:return qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Xw;case 35679:case 36299:case 36307:return jw;case 35680:case 36300:case 36308:case 36293:return Kw;case 36289:case 36303:case 36311:case 36292:return Yw}}var hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pw(t.type)}},fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jw(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cd=/(\w+)(\])?(\[|\.)?/g;function og(i,e){i.seq.push(e),i.map[e.id]=e}function Zw(i,e,t){let n=i.name,s=n.length;for(cd.lastIndex=0;;){let r=cd.exec(n),a=cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){og(t,c===void 0?new hd(o,i,e):new fd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new dd(o),og(t,h)),t=h}}}var Wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Zw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $w=37297,Qw=0;function eM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cg=new xt;function tM(i){Tt._getMatrix(cg,Tt.workingColorSpace,i);let e=`mat3( ${cg.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ug(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+eM(i.getShaderSource(e),o)}else return r}function nM(i,e){let t=tM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iM={[Pf]:"Linear",[If]:"Reinhard",[Lf]:"Cineon",[Df]:"ACESFilmic",[Nf]:"AgX",[Hi]:"Neutral",[Ff]:"Custom"};function sM(i,e){let t=iM[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zu=new C;function rM(){Tt.getLuminanceCoefficients(Zu);let i=Zu.x.toFixed(4),e=Zu.y.toFixed(4),t=Zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function oM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Tl(i){return i!==""}function hg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(i){return i.replace(cM,uM)}function uM(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(i){return i.replace(hM,fM)}function fM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dM={[Lr]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function pM(i){return dM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[Ba]:"ENVMAP_MODE_REFRACTION"};function gM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bM={[ru]:"ENVMAP_BLENDING_MULTIPLY",[T0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function xM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bM[i.combine]||"ENVMAP_BLENDING_NONE"}function vM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gM(t),h=xM(t),f=aM(t),d=oM(r),g=s.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),p.length>0&&(p+=`
`)):(b=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),p=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?gt.tonemapping_pars_fragment:"",t.toneMapping!==ri?sM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,nM("linearToOutputTexel",t.outputColorSpace),rM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),a=pd(a),a=hg(a,t),a=fg(a,t),o=pd(o),o=hg(o,t),o=fg(o,t),a=dg(a),o=dg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+b+a,_=m+p+o,x=lg(s,s.VERTEX_SHADER,v),M=lg(s,s.FRAGMENT_SHADER,_);s.attachShader(g,x),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",E=D.trim(),U=O.trim(),W=F.trim(),k=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,M);else{let B=ug(s,x,"vertex"),V=ug(s,M,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+E+`
`+B+`
`+V)}else E!==""?at("WebGLProgram: Program Info Log:",E):(U===""||W==="")&&(q=!1);q&&(T.diagnostics={runnable:k,programLog:E,vertexShader:{log:U,prefix:b},fragmentShader:{log:W,prefix:p}})}s.deleteShader(x),s.deleteShader(M),y=new Wa(s,g),w=lM(s,g)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,$w)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var yM=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function _M(i){return i===Js||i===yl||i===_l}function wM(i,e,t,n,s,r){let a=new Vo,o=new md,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,I,T,D,O){let F=T.fog,E=D.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||U,W),q=f[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&at("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let V=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ne=V!==void 0?V.length:0,z=0;E.morphAttributes.position!==void 0&&(z=1),E.morphAttributes.normal!==void 0&&(z=2),E.morphAttributes.color!==void 0&&(z=3);let j,H,Z,ee;if(q){let we=qi[q];j=we.vertexShader,H=we.fragmentShader}else{j=y.vertexShader,H=y.fragmentShader;let we=o.getVertexShaderStage(y),He=o.getFragmentShaderStage(y);o.update(y,we,He),Z=we.id,ee=He.id}let ye=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Ae=!!y.map,Ie=!!y.matcap,Ee=!!k,re=Ee&&k.isPMREMTexture===!0,Se=!!y.aoMap,ge=!!y.lightMap,_e=!!y.bumpMap&&y.wireframe===!1,fe=!!y.normalMap,qe=!!y.displacementMap,ke=!!y.emissiveMap,je=!!y.metalnessMap,Ye=!!y.roughnessMap,ct=y.anisotropy>0,$=y.clearcoat>0,L=y.diffuseRoughness>0,G=y.dispersion>0,le=y.retroreflectivity>0,ie=y.iridescence>0,xe=y.sheen>0,oe=y.transmission>0,Re=ct&&!!y.anisotropyMap,R=$&&!!y.clearcoatMap,A=$&&!!y.clearcoatNormalMap,Y=$&&!!y.clearcoatRoughnessMap,J=L&&!!y.diffuseRoughnessMap,ce=ie&&!!y.iridescenceMap,me=ie&&!!y.iridescenceThicknessMap,Le=xe&&!!y.sheenColorMap,ue=xe&&!!y.sheenRoughnessMap,se=!!y.specularMap,he=!!y.specularColorMap,N=!!y.specularIntensityMap,ae=oe&&!!y.transmissionMap,K=oe&&!!y.thicknessMap,Pe=!!y.gradientMap,Te=!!y.alphaMap,De=y.alphaTest>0,Be=!!y.alphaHash,ot=!!y.extensions,Oe=ri;y.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let Ne=re?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ce={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:j,fragmentShader:H,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:Ie,envMap:Ee,envMapMode:Ee&&k.mapping,envMapPMREM:re,envMapMaxLod:re?Ne.length-1:null,envMapSize:re?Ne[0].width:null,aoMap:Se,lightMap:ge,bumpMap:_e,normalMap:fe,displacementMap:qe,emissiveMap:ke,normalMapObjectSpace:fe&&y.normalMapType===L0,normalMapTangentSpace:fe&&y.normalMapType===Ml,packedNormalMap:fe&&y.normalMapType===Ml&&_M(y.normalMap.format),metalnessMap:je,roughnessMap:Ye,anisotropy:ct,anisotropyMap:Re,clearcoat:$,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:L,diffuseRoughnessMap:J,dispersion:G,retroreflection:le,iridescence:ie,iridescenceMap:ce,iridescenceThicknessMap:me,sheen:xe,sheenColorMap:Le,sheenRoughnessMap:ue,specularMap:se,specularColorMap:he,specularIntensityMap:N,transmission:oe,transmissionMap:ae,thicknessMap:K,gradientMap:Pe,opaque:y.transparent===!1&&y.blending===ka&&y.alphaToCoverage===!1,alphaMap:Te,alphaTest:De,alphaHash:Be,combine:y.combine,mapUv:Ae&&d(y.map.channel),aoMapUv:Se&&d(y.aoMap.channel),lightMapUv:ge&&d(y.lightMap.channel),bumpMapUv:_e&&d(y.bumpMap.channel),normalMapUv:fe&&d(y.normalMap.channel),displacementMapUv:qe&&d(y.displacementMap.channel),emissiveMapUv:ke&&d(y.emissiveMap.channel),metalnessMapUv:je&&d(y.metalnessMap.channel),roughnessMapUv:Ye&&d(y.roughnessMap.channel),anisotropyMapUv:Re&&d(y.anisotropyMap.channel),clearcoatMapUv:R&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(y.sheenRoughnessMap.channel),specularMapUv:se&&d(y.specularMap.channel),specularColorMapUv:he&&d(y.specularColorMap.channel),specularIntensityMapUv:N&&d(y.specularIntensityMap.channel),transmissionMapUv:ae&&d(y.transmissionMap.channel),thicknessMapUv:K&&d(y.thicknessMap.channel),alphaMapUv:Te&&d(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(fe||ct),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!E.attributes.uv&&(Ae||Te),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&fe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:z,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&Tt.getTransfer(y.map.colorSpace)===Bt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(y.emissiveMap.colorSpace)===Bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===Jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function b(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)w.push(I),w.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(p(w,y),m(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function p(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function m(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let w=f[y.type],I;if(w){let T=qi[w];I=Y0.clone(T.uniforms)}else I=y.uniforms;return I}function _(y,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new vM(i,w,y,s),c.push(I),u.set(w,I)),I}function x(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:S}}function MM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function SM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,d,g,b,p,m,v){v.reversedDepth===!0&&(p=-p);let _=o(f,d,g,b,p,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(f,d,g,b,p,m){let v=o(f,d,g,b,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||SM),n.length>1&&n.sort(d||mg),s.length>1&&s.sort(d||mg)}function h(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function AM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gg,i.set(n,[a])):s>=r.length?(a=new gg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function TM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ue};break;case"SpotLight":t={position:new C,direction:new C,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function EM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RM=0;function CM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new TM,t=EM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new Ze,a=new Ze;function o(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,b=0,p=0,m=0,v=0,_=0,x=0,M=0,S=0,y=0,w=0,I=0,T=0;c.sort(CM);for(let O=0,F=c.length;O<F;O++){let E=c[O],U=E.color,W=E.intensity,k=E.distance,q=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Js?q=E.shadow.map.texture:q=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=U.r*W,h+=U.g*W,f+=U.b*W;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],W);T++}else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,ne=t.get(E);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=q;let z=V.getViewportCount();for(let j=0;j<z;j++)n.sunShadowMatrix[b+j]=V.getMatrix(j),n.sunShadowCascade[b+j]=V._cascadeData[j];b+=z,g++}n.sun[d]=B,d++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,ne=t.get(E);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=E.shadow.matrix,M++}n.directional[p]=B,p++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(U).multiplyScalar(W),B.distance=k,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;let V=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,V.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[v]=V.matrix,E.castShadow){let ne=t.get(E);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=q,y++}v++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(U).multiplyScalar(W),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[_]=B,_++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let V=E.shadow,ne=t.get(E);ne.shadowIntensity=V.intensity,ne.shadowBias=V.bias,ne.shadowNormalBias=V.normalBias,ne.shadowRadius=V.radius,ne.shadowMapSize=V.mapSize,ne.shadowCameraNear=V.camera.near,ne.shadowCameraFar=V.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(W),B.groundColor.copy(E.groundColor).multiplyScalar(W),n.hemi[x]=B,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==_||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==y||D.numSpotMaps!==w||D.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=T,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=_,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=y,D.numSpotMaps=w,D.numLightProbes=T,n.version=RM++)}function l(c,u){let h=0,f=0,d=0,g=0,b=0,p=0,m=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let x=c[v];if(x.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),h++}else if(x.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(x.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function bg(i){let e=new PM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function IM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bg(i),e.set(s,[o])):r>=a.length?(o=new bg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,FM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],NM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],xg=new Ze,Al=new C,ud=new C;function OM(i,e,t){let n=new Xs,s=new Fe,r=new Fe,a=new lt,o=new js,l=new Kc,c={},u=t.maxTextureSize,h={[Bn]:Jt,[Jt]:Bn,[Ot]:Ot},f=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:LM,fragmentShader:DM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new pe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(S,y,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===u0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ss),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==this.type;F&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(U=>U.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,U=S.length;E<U;E++){let W=S[E],k=W.shadow;if(k===void 0){at("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();s.multiply(q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ua){if(W.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new pn(s.x,s.y,{format:Js,type:Ln,minFilter:bt,magFilter:bt,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new gi(s.x,s.y,ai),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Ti,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an}else W.isPointLight?(k.map=new El(s.x),k.map.depthTexture=new $o(s.x,Qn)):(k.map=new pn(s.x,s.y),k.map.depthTexture=new gi(s.x,s.y,Qn)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Ti,this.type===Lr?(k.map.depthTexture.compareFunction=B?qf:Sl,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,w);let ne=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let z=0;z<V;z++){let j=k.getCamera(z);if(W.isPointLight){let H=k.camera,Z=k.matrix,ee=W.distance||H.far;ee!==H.far&&(H.far=ee,H.updateProjectionMatrix()),Al.setFromMatrixPosition(W.matrixWorld),H.position.copy(Al),ud.copy(H.position),ud.add(FM[z]),H.up.copy(NM[z]),H.lookAt(ud),H.updateMatrixWorld(),Z.makeTranslation(-Al.x,-Al.y,-Al.z),xg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k._frustum.setFromProjectionMatrix(xg,H.coordinateSystem,H.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,z),i.clear();else{z===0&&(i.setRenderTarget(k.map),i.clear());let H=k.getViewport(z);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),O.viewport(a)}n=k.getFrustum(z),x(y,w,j,W,ne,this.type)}k.isPointLightShadow!==!0&&this.type===Ua&&v(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,T,D)};function v(S,y){let w=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:Js,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,w,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,w,d,b,null)}function _(S,y,w,I){let T=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)T=D;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=T.uuid,F=y.uuid,E=c[O];E===void 0&&(E={},c[O]=E);let U=E[F];U===void 0&&(U=T.clone(),E[F]=U,y.addEventListener("dispose",M)),T=U}if(T.visible=y.visible,T.wireframe=y.wireframe,I===Ua?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:h[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=w}return T}function x(S,y,w,I,T,D){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ua)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let E=e.update(S),U=S.material;if(Array.isArray(U)){let W=E.groups;for(let k=0,q=W.length;k<q;k++){let B=W[k],V=U[B.materialIndex];if(V&&V.visible){let ne=_(S,V,I,D);S.onBeforeShadow(i,S,y,w,E,ne,B),i.renderBufferDirect(w,null,E,ne,S,B),S.onAfterShadow(i,S,y,w,E,ne,B)}}}else if(U.visible){let W=_(S,U,I,D);S.onBeforeShadow(i,S,y,w,E,W,null),i.renderBufferDirect(w,null,E,W,S,null),S.onAfterShadow(i,S,y,w,E,W,null)}}let F=S.children;for(let E=0,U=F.length;E<U;E++)x(F[E],y,w,I,T,D)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let I=c[w],T=S.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function UM(i,e){function t(){let N=!1,ae=new lt,K=null,Pe=new lt(0,0,0,0);return{setMask:function(Te){K!==Te&&!N&&(i.colorMask(Te,Te,Te,Te),K=Te)},setLocked:function(Te){N=Te},setClear:function(Te,De,Be,ot,Oe){Oe===!0&&(Te*=ot,De*=ot,Be*=ot),ae.set(Te,De,Be,ot),Pe.equals(ae)===!1&&(i.clearColor(Te,De,Be,ot),Pe.copy(ae))},reset:function(){N=!1,K=null,Pe.set(-1,0,0,0)}}}function n(){let N=!1,ae=!1,K=null,Pe=null,Te=null;return{setReversed:function(De){if(ae!==De){let Be=e.get("EXT_clip_control");De?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ae=De;let ot=Te;Te=null,this.setClear(ot)}},getReversed:function(){return ae},setTest:function(De){De?Q(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(De){K!==De&&!N&&(i.depthMask(De),K=De)},setFunc:function(De){if(ae&&(De=V0[De]),Pe!==De){switch(De){case Cc:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case xa:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=De}},setLocked:function(De){N=De},setClear:function(De){Te!==De&&(Te=De,ae&&(De=1-De),i.clearDepth(De))},reset:function(){N=!1,K=null,Pe=null,Te=null,ae=!1}}}function s(){let N=!1,ae=null,K=null,Pe=null,Te=null,De=null,Be=null,ot=null,Oe=null;return{setTest:function(Ne){N||(Ne?Q(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(Ne){ae!==Ne&&!N&&(i.stencilMask(Ne),ae=Ne)},setFunc:function(Ne,Ce,we){(K!==Ne||Pe!==Ce||Te!==we)&&(i.stencilFunc(Ne,Ce,we),K=Ne,Pe=Ce,Te=we)},setOp:function(Ne,Ce,we){(De!==Ne||Be!==Ce||ot!==we)&&(i.stencilOp(Ne,Ce,we),De=Ne,Be=Ce,ot=we)},setLocked:function(Ne){N=Ne},setClear:function(Ne){Oe!==Ne&&(i.clearStencil(Ne),Oe=Ne)},reset:function(){N=!1,ae=null,K=null,Pe=null,Te=null,De=null,Be=null,ot=null,Oe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],b=null,p=!1,m=null,v=null,_=null,x=null,M=null,S=null,y=null,w=new Ue(0,0,0),I=0,T=!1,D=null,O=null,F=null,E=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=q>=2);let V=null,ne={},z=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),H=new lt().fromArray(z),Z=new lt().fromArray(j);function ee(N,ae,K,Pe){let Te=new Uint8Array(4),De=i.createTexture();i.bindTexture(N,De),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<K;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ae+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return De}let ye={};ye[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(xa),_e(!1),fe(Af),Q(i.CULL_FACE),Se(Ss);function Q(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function X(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ve(N,ae){return f[N]!==ae?(i.bindFramebuffer(N,ae),f[N]=ae,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ae(N,ae){let K=g,Pe=!1;if(N){K=d.get(ae),K===void 0&&(K=[],d.set(ae,K));let Te=N.textures;if(K.length!==Te.length||K[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Be=Te.length;De<Be;De++)K[De]=i.COLOR_ATTACHMENT0+De;K.length=Te.length,Pe=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(K)}function Ie(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let Ee={[Qt]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};Ee[d0]=i.MIN,Ee[p0]=i.MAX;let re={[Dr]:i.ZERO,[zt]:i.ONE,[m0]:i.SRC_COLOR,[Cf]:i.SRC_ALPHA,[_0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[b0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[gn]:i.ONE_MINUS_SRC_ALPHA,[y0]:i.ONE_MINUS_DST_COLOR,[x0]:i.ONE_MINUS_DST_ALPHA,[w0]:i.CONSTANT_COLOR,[M0]:i.ONE_MINUS_CONSTANT_COLOR,[S0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(N,ae,K,Pe,Te,De,Be,ot,Oe,Ne){if(N===Ss){p===!0&&(X(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),N!==vn){if(N!==m||Ne!==T){if((v!==Qt||M!==Qt)&&(i.blendEquation(i.FUNC_ADD),v=Qt,M=Qt),Ne)switch(N){case ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",N);break}else switch(N){case ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ef:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",N);break}_=null,x=null,S=null,y=null,w.set(0,0,0),I=0,m=N,T=Ne}return}Te=Te||ae,De=De||K,Be=Be||Pe,(ae!==v||Te!==M)&&(i.blendEquationSeparate(Ee[ae],Ee[Te]),v=ae,M=Te),(K!==_||Pe!==x||De!==S||Be!==y)&&(i.blendFuncSeparate(re[K],re[Pe],re[De],re[Be]),_=K,x=Pe,S=De,y=Be),(ot.equals(w)===!1||Oe!==I)&&(i.blendColor(ot.r,ot.g,ot.b,Oe),w.copy(ot),I=Oe),m=N,T=!1}function ge(N,ae){N.side===Ot?X(i.CULL_FACE):Q(i.CULL_FACE);let K=N.side===Jt;ae&&(K=!K),_e(K),N.blending===ka&&N.transparent===!1?Se(Ss):Se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Pe=N.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function fe(N){N!==l0?(Q(i.CULL_FACE),N!==O&&(N===Af?i.cullFace(i.BACK):N===c0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),O=N}function qe(N){N!==F&&(k&&i.lineWidth(N),F=N)}function ke(N,ae,K){N?(Q(i.POLYGON_OFFSET_FILL),(E!==ae||U!==K)&&(E=ae,U=K,a.getReversed()&&(ae=-ae,K=-K),i.polygonOffset(ae,K))):X(i.POLYGON_OFFSET_FILL)}function je(N){N?Q(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function Ye(N){N===void 0&&(N=i.TEXTURE0+W-1),V!==N&&(i.activeTexture(N),V=N)}function ct(N,ae,K){K===void 0&&(V===null?K=i.TEXTURE0+W-1:K=V);let Pe=ne[K];Pe===void 0&&(Pe={type:void 0,texture:void 0},ne[K]=Pe),(Pe.type!==N||Pe.texture!==ae)&&(V!==K&&(i.activeTexture(K),V=K),i.bindTexture(N,ae||ye[N]),Pe.type=N,Pe.texture=ae)}function $(){let N=ne[V];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function le(){try{i.texSubImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function ie(){try{i.texSubImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function Re(){try{i.texStorage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function A(){try{i.texImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function Y(){try{i.texImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function J(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function ce(N,ae){h[N]!==ae&&(i.pixelStorei(N,ae),h[N]=ae)}function me(N){H.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function Le(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function ue(N,ae){let K=c.get(ae);K===void 0&&(K=new WeakMap,c.set(ae,K));let Pe=K.get(N);Pe===void 0&&(Pe=i.getUniformBlockIndex(ae,N.name),i.uniformBlockBinding(ae,Pe,Pe),K.set(N,Pe))}function se(N,ae,K){let Te=c.get(ae).get(N);l[Te]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,K),l[Te]=K)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,ne={},f={},l={},d=new WeakMap,g=[],b=null,p=!1,m=null,v=null,_=null,x=null,M=null,S=null,y=null,w=new Ue(0,0,0),I=0,T=!1,D=null,O=null,F=null,E=null,U=null,H.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:X,bindFramebuffer:ve,drawBuffers:Ae,useProgram:Ie,setBlending:Se,setMaterial:ge,setFlipSided:_e,setCullFace:fe,setLineWidth:qe,setPolygonOffset:ke,setScissorTest:je,activeTexture:Ye,bindTexture:ct,unbindTexture:$,compressedTexImage2D:L,compressedTexImage3D:G,texImage2D:A,texImage3D:Y,pixelStorei:ce,getParameter:J,updateUBOMapping:ue,uniformBlockBinding:se,texStorage2D:Re,texStorage3D:R,texSubImage2D:le,texSubImage3D:ie,compressedTexSubImage2D:xe,compressedTexSubImage3D:oe,scissor:me,viewport:Le,reset:he}}function kM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,A){return p?new OffscreenCanvas(R,A):_a("canvas")}function v(R,A,Y){let J=1,ce=Re(R);if((ce.width>Y||ce.height>Y)&&(J=Y/Math.max(ce.width,ce.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(J*ce.width),Le=Math.floor(J*ce.height);f===void 0&&(f=m(me,Le));let ue=A?m(me,Le):f;return ue.width=me,ue.height=Le,ue.getContext("2d").drawImage(R,0,0,me,Le),at("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+me+"x"+Le+")."),ue}else return"data"in R&&at("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function _(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,A,Y,J,ce,me=!1){if(R!==null){if(i[R]!==void 0)return i[R];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Le;J&&(Le=e.get("EXT_texture_norm16"),Le||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=A;if(A===i.RED&&(Y===i.FLOAT&&(ue=i.R32F),Y===i.HALF_FLOAT&&(ue=i.R16F),Y===i.UNSIGNED_BYTE&&(ue=i.R8),Y===i.UNSIGNED_SHORT&&Le&&(ue=Le.R16_EXT),Y===i.SHORT&&Le&&(ue=Le.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.R8UI),Y===i.UNSIGNED_SHORT&&(ue=i.R16UI),Y===i.UNSIGNED_INT&&(ue=i.R32UI),Y===i.BYTE&&(ue=i.R8I),Y===i.SHORT&&(ue=i.R16I),Y===i.INT&&(ue=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(ue=i.RG32F),Y===i.HALF_FLOAT&&(ue=i.RG16F),Y===i.UNSIGNED_BYTE&&(ue=i.RG8),Y===i.UNSIGNED_SHORT&&Le&&(ue=Le.RG16_EXT),Y===i.SHORT&&Le&&(ue=Le.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RG16UI),Y===i.UNSIGNED_INT&&(ue=i.RG32UI),Y===i.BYTE&&(ue=i.RG8I),Y===i.SHORT&&(ue=i.RG16I),Y===i.INT&&(ue=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),Y===i.UNSIGNED_INT&&(ue=i.RGB32UI),Y===i.BYTE&&(ue=i.RGB8I),Y===i.SHORT&&(ue=i.RGB16I),Y===i.INT&&(ue=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ue=i.RGBA32UI),Y===i.BYTE&&(ue=i.RGBA8I),Y===i.SHORT&&(ue=i.RGBA16I),Y===i.INT&&(ue=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_SHORT&&Le&&(ue=Le.RGB16_EXT),Y===i.SHORT&&Le&&(ue=Le.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),A===i.RGBA){let se=me?Bo:Tt.getTransfer(ce);Y===i.FLOAT&&(ue=i.RGBA32F),Y===i.HALF_FLOAT&&(ue=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ue=se===Bt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Le&&(ue=Le.RGBA16_EXT),Y===i.SHORT&&Le&&(ue=Le.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function y(R,A){let Y;return R?A===null||A===Qn||A===Or?Y=i.DEPTH24_STENCIL8:A===ai?Y=i.DEPTH32F_STENCIL8:A===Ga&&(Y=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qn||A===Or?Y=i.DEPTH_COMPONENT24:A===ai?Y=i.DEPTH_COMPONENT32F:A===Ga&&(Y=i.DEPTH_COMPONENT16),Y}function w(R,A){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==bt?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function I(R){let A=new WeakRef(R);n.get(R).__ref=A,g.add(A),b.register(R,A,A)}function T(R){let A=n.get(R).__ref;A!==void 0&&(g.delete(A),b.unregister(A))}function D(R){F(R.target)}function O(R){E(R.target)}function F(R){R.removeEventListener("dispose",D),T(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function E(R){R.removeEventListener("dispose",O),T(R),q(R)}function U(){for(let R of g){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?E(A):F(A))}g.clear(),h.clear()}function W(R){let A=n.get(R);if(A.__webglInit===void 0)return;let Y=R.source,J=d.get(Y);if(J){let ce=J[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&k(R),Object.keys(J).length===0&&d.delete(Y)}n.remove(R)}function k(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let Y=R.source,J=d.get(Y);delete J[A.__cacheKey],a.memory.textures--}function q(R){let A=n.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&F(Y),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let me=0;me<A.__webglFramebuffer[ce].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[ce][me]);else i.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ce]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let J=R.textures;for(let ce=0,me=J.length;ce<me;ce++){let Le=n.get(J[ce]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(J[ce])}n.remove(R)}let B=0;function V(){B=0}function ne(){return B}function z(R){B=R}function j(){let R=B;return R>=s.maxTextures&&at("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function H(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function Z(R,A){let Y=n.get(R);if(R.isVideoTexture&&xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let J=R.image;if(J===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Y,R,A);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function ee(R,A){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ge(Y,R,A);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function ye(R,A){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ge(Y,R,A);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function Q(R,A){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){_e(Y,R,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let X={[An]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},ve={[an]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Ae={[F0]:i.NEVER,[Xf]:i.ALWAYS,[N0]:i.LESS,[Sl]:i.LEQUAL,[O0]:i.EQUAL,[qf]:i.GEQUAL,[U0]:i.GREATER,[k0]:i.NOTEQUAL};function Ie(R,A){if(A.type===ai&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===bt||A.magFilter===za||A.magFilter===Nr||A.magFilter===cn||A.minFilter===bt||A.minFilter===za||A.minFilter===Nr||A.minFilter===cn)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,X[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ve[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ve[A.minFilter]),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ae[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==Nr&&A.minFilter!==cn||A.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ee(R,A){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",D),I(A));let J=A.source,ce=d.get(J);ce===void 0&&(ce={},d.set(J,ce));let me=H(A);if(me!==R.__cacheKey){ce[me]===void 0&&(ce[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ce[me].usedTimes++;let Le=ce[R.__cacheKey];Le!==void 0&&(ce[R.__cacheKey].usedTimes--,Le.usedTimes===0&&k(A)),R.__cacheKey=me,R.__webglTexture=ce[me].texture}return Y}function re(R,A,Y){return Math.floor(Math.floor(R/Y)/A)}function Se(R,A,Y,J){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,J,A.data);else{me.sort((N,ae)=>N.start-ae.start);let Le=0;for(let N=1;N<me.length;N++){let ae=me[Le],K=me[N],Pe=ae.start+ae.count,Te=re(K.start,A.width,4),De=re(ae.start,A.width,4);K.start<=Pe+1&&Te===De&&re(K.start+K.count-1,A.width,4)===Te?ae.count=Math.max(ae.count,K.start+K.count-ae.start):(++Le,me[Le]=K)}me.length=Le+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let N=0,ae=me.length;N<ae;N++){let K=me[N],Pe=Math.floor(K.start/4),Te=Math.ceil(K.count/4),De=Pe%A.width,Be=Math.floor(Pe/A.width),ot=Te,Oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,De,Be,ot,Oe,Y,J,A.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ge(R,A,Y){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let ce=Ee(R,A),me=A.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+Y);let Le=n.get(me);if(me.version!==Le.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Oe=Tt.getPrimaries(Tt.workingColorSpace),Ne=A.colorSpace===en?null:Tt.getPrimaries(A.colorSpace),Ce=A.colorSpace===en||Oe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let se=v(A.image,!1,s.maxTextureSize);se=oe(A,se);let he=r.convert(A.format,A.colorSpace),N=r.convert(A.type),ae=S(A.internalFormat,he,N,A.normalized,A.colorSpace,A.isVideoTexture);Ie(J,A);let K,Pe=A.mipmaps,Te=A.isVideoTexture!==!0,De=Le.__version===void 0||ce===!0,Be=me.dataReady,ot=w(A,se);if(A.isDepthTexture)ae=y(A.format===Ts,A.type),De&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,he,N,null));else if(A.isDataTexture)if(Pe.length>0){Te&&De&&t.texStorage2D(i.TEXTURE_2D,ot,ae,Pe[0].width,Pe[0].height);for(let Oe=0,Ne=Pe.length;Oe<Ne;Oe++)K=Pe[Oe],Te?Be&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,K.width,K.height,he,N,K.data):t.texImage2D(i.TEXTURE_2D,Oe,ae,K.width,K.height,0,he,N,K.data);A.generateMipmaps=!1}else Te?(De&&t.texStorage2D(i.TEXTURE_2D,ot,ae,se.width,se.height),Be&&Se(A,se,he,N)):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,he,N,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ae,Pe[0].width,Pe[0].height,se.depth);for(let Oe=0,Ne=Pe.length;Oe<Ne;Oe++)if(K=Pe[Oe],A.format!==ei)if(he!==null)if(Te){if(Be)if(A.layerUpdates.size>0){let Ce=id(K.width,K.height,A.format,A.type);for(let we of A.layerUpdates){let He=K.data.subarray(we*Ce/K.data.BYTES_PER_ELEMENT,(we+1)*Ce/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,we,K.width,K.height,1,he,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,K.width,K.height,se.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Oe,ae,K.width,K.height,se.depth,0,K.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,K.width,K.height,se.depth,he,N,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Oe,ae,K.width,K.height,se.depth,0,he,N,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(i.TEXTURE_2D,ot,ae,Pe[0].width,Pe[0].height);for(let Oe=0,Ne=Pe.length;Oe<Ne;Oe++)K=Pe[Oe],A.format!==ei?he!==null?Te?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Oe,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,Oe,ae,K.width,K.height,0,K.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Be&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,K.width,K.height,he,N,K.data):t.texImage2D(i.TEXTURE_2D,Oe,ae,K.width,K.height,0,he,N,K.data)}else if(A.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ae,se.width,se.height,se.depth),Be)if(A.layerUpdates.size>0){let Oe=id(se.width,se.height,A.format,A.type);for(let Ne of A.layerUpdates){let Ce=se.data.subarray(Ne*Oe/se.data.BYTES_PER_ELEMENT,(Ne+1)*Oe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,se.width,se.height,1,he,N,Ce)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,he,N,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,he,N,se.data);else if(A.isData3DTexture)Te?(De&&t.texStorage3D(i.TEXTURE_3D,ot,ae,se.width,se.height,se.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,he,N,se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,he,N,se.data);else if(A.isFramebufferTexture){if(De)if(Te)t.texStorage2D(i.TEXTURE_2D,ot,ae,se.width,se.height);else{let Oe=se.width,Ne=se.height;for(let Ce=0;Ce<ot;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,ae,Oe,Ne,0,he,N,null),Oe>>=1,Ne>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Oe=i.canvas;if(Oe.hasAttribute("layoutsubtree")||Oe.setAttribute("layoutsubtree","true"),se.parentNode!==Oe){Oe.appendChild(se),h.add(A),Oe.onpaint=Ne=>{let Ce=Ne.changedElements;for(let we of h)Ce.includes(we.image)&&(we.needsUpdate=!0)},Oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Ce=i.RGBA,we=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ce,we,He,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&De){let Oe=Re(Pe[0]);t.texStorage2D(i.TEXTURE_2D,ot,ae,Oe.width,Oe.height)}for(let Oe=0,Ne=Pe.length;Oe<Ne;Oe++)K=Pe[Oe],Te?Be&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,he,N,K):t.texImage2D(i.TEXTURE_2D,Oe,ae,he,N,K);A.generateMipmaps=!1}else if(Te){if(De){let Oe=Re(se);t.texStorage2D(i.TEXTURE_2D,ot,ae,Oe.width,Oe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,N,se)}else t.texImage2D(i.TEXTURE_2D,0,ae,he,N,se);_(A)&&A.mipmapsAutoUpdate===!0&&x(J),Le.__version=me.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function _e(R,A,Y){if(A.image.length!==6)return;let J=Ee(R,A),ce=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let me=n.get(ce);if(ce.version!==me.__version||J===!0){t.activeTexture(i.TEXTURE0+Y);let Le=Tt.getPrimaries(Tt.workingColorSpace),ue=A.colorSpace===en?null:Tt.getPrimaries(A.colorSpace),se=A.colorSpace===en||Le===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let he=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,ae=[];for(let we=0;we<6;we++)!he&&!N?ae[we]=v(A.image[we],!0,s.maxCubemapSize):ae[we]=N?A.image[we].image:A.image[we],ae[we]=oe(A,ae[we]);let K=ae[0],Pe=r.convert(A.format,A.colorSpace),Te=r.convert(A.type),De=S(A.internalFormat,Pe,Te,A.normalized,A.colorSpace),Be=A.isVideoTexture!==!0,ot=me.__version===void 0||J===!0,Oe=ce.dataReady,Ne=w(A,K);Ie(i.TEXTURE_CUBE_MAP,A);let Ce;if(A.isDepthTexture){if(De=y(A.format===Ts,A.type),ot)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,K.width,K.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,De,K.width,K.height,0,Pe,Te,null)}else if(he){Be&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,De,K.width,K.height);for(let we=0;we<6;we++){Ce=ae[we].mipmaps;for(let He=0;He<Ce.length;He++){let it=Ce[He];A.format!==ei?Pe!==null?Be?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,0,0,it.width,it.height,Pe,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,De,it.width,it.height,0,it.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,0,0,it.width,it.height,Pe,Te,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,De,it.width,it.height,0,Pe,Te,it.data)}}}else{if(Ce=A.mipmaps,Be&&ot){Ce.length>0&&Ne++;let we=Re(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,De,we.width,we.height)}for(let we=0;we<6;we++)if(N){Be?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae[we].width,ae[we].height,Pe,Te,ae[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,De,ae[we].width,ae[we].height,0,Pe,Te,ae[we].data);for(let He=0;He<Ce.length;He++){let ht=Ce[He].image[we].image;Be?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,0,0,ht.width,ht.height,Pe,Te,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,De,ht.width,ht.height,0,Pe,Te,ht.data)}}else{Be?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Pe,Te,ae[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,De,Pe,Te,ae[we]);for(let He=0;He<Ce.length;He++){let it=Ce[He];Be?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,0,0,Pe,Te,it.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,De,Pe,Te,it.image[we])}}}_(A)&&A.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),me.__version=ce.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function fe(R,A,Y,J,ce,me){let Le=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),se=S(Y.internalFormat,Le,ue,Y.normalized,Y.colorSpace),he=n.get(A),N=n.get(Y);if(N.__renderTarget=A,!he.__hasExternalTextures){let ae=Math.max(1,A.width>>me),K=Math.max(1,A.height>>me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,me,se,ae,K,A.depth,0,Le,ue,null):t.texImage2D(ce,me,se,ae,K,0,Le,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ce,N.__webglTexture,0,le(A)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ce,N.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer){let J=A.depthTexture,ce=J&&J.isDepthTexture?J.type:null,me=y(A.stencilBuffer,ce),Le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(A),me,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(A),me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,R)}else{let J=A.textures;for(let ce=0;ce<J.length;ce++){let me=J[ce],Le=r.convert(me.format,me.colorSpace),ue=r.convert(me.type),se=S(me.internalFormat,Le,ue,me.normalized,me.colorSpace);ie(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(A),se,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(A),se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,A,Y){let J=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(A.depthTexture);ce.__renderTarget=A;let me=J?A.depthTexture.image[0]:A.depthTexture.image;(!ce.__webglTexture||me.width!==A.width||me.height!==A.height)&&(me.width=A.width,me.height=A.height,A.depthTexture.needsUpdate=!0),J?Q(A.depthTexture,0):Z(A.depthTexture,0);let Le=ce.__webglTexture,ue=le(A),se=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,he=A.depthTexture.format===Ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ti)ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,Le,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,he,se,Le,0);else if(A.depthTexture.format===Ts)ie(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,se,Le,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,he,se,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){let A=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",ce)};J.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=J}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let J=0;J<6;J++)ke(A.__webglFramebuffer[J],R,J);else R.texture.mipmaps.length>0?ke(A.__webglFramebuffer[0],R,0):ke(A.__webglFramebuffer,R,0);else if(Y){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),qe(A.__webglDepthbuffer[J],R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),qe(A.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(R,A,Y){let J=n.get(R);A!==void 0&&fe(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&je(R)}function ct(R){let A=R.texture,Y=n.get(R),J=n.get(A);R.addEventListener("dispose",O),I(R);let ce=R.textures,me=R.isWebGLCubeRenderTarget===!0,Le=ce.length>1;if(Le||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,a.memory.textures++),me){Y.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0){Y.__webglFramebuffer[ue]=[];for(let se=0;se<A.mipmaps.length;se++)Y.__webglFramebuffer[ue][se]=i.createFramebuffer()}else Y.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)Y.__webglFramebuffer[ue]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ue=0,se=ce.length;ue<se;ue++){let he=n.get(ce[ue]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ie(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ue=0;ue<ce.length;ue++){let se=ce[ue];Y.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ue]);let he=r.convert(se.format,se.colorSpace),N=r.convert(se.type),ae=S(se.internalFormat,he,N,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),K=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)fe(Y.__webglFramebuffer[ue][se],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,se);else fe(Y.__webglFramebuffer[ue],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(A)?x(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ue=0,se=ce.length;ue<se;ue++){let he=ce[ue],N=n.get(he),ae=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,N.__webglTexture),Ie(ae,he),fe(Y.__webglFramebuffer,R,he,i.COLOR_ATTACHMENT0+ue,ae,0),_(he)&&x(ae)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),Ie(ue,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)fe(Y.__webglFramebuffer[se],R,A,i.COLOR_ATTACHMENT0,ue,se);else fe(Y.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,ue,0);_(A)?x(ue):A.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function $(R){let A=R.textures;for(let Y=0,J=A.length;Y<J;Y++){let ce=A[Y];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let me=M(R),Le=n.get(ce).__webglTexture;t.bindTexture(me,Le),x(me),t.unbindTexture()}}}let L=[];function G(R){if(R.samples>0){if(ie(R)===!1){let A=R.textures,Y=R.width,J=R.height,ce=i.COLOR_BUFFER_BIT,me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(R),ue=A.length>1;if(ue)for(let he=0;he<A.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let he=0;he<A.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[he]);let N=n.get(A[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,Y,J,0,0,Y,J,ce,i.NEAREST),l===!0&&(L.length=0,L.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&L.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let he=0;he<A.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Le.__webglColorRenderbuffer[he]);let N=n.get(A[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function ie(R){let A=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xe(R){let A=a.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function oe(R,A){let Y=R.colorSpace,J=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==qn&&Y!==en&&(Tt.getTransfer(Y)===Bt?(J!==ei||ce!==zn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Y)),A}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=V,this.getTextureUnits=ne,this.setTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=ee,this.setTexture3D=ye,this.setTextureCube=Q,this.rebindTextures=Ye,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ie,this.dispose=U}function BM(i,e){function t(n,s=en){let r,a=Tt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===kf)return i.SHORT;if(n===Ga)return i.UNSIGNED_SHORT;if(n===cu)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Gf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===ei)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Va)return i.RED;if(n===fu)return i.RED_INTEGER;if(n===Js)return i.RG;if(n===du)return i.RG_INTEGER;if(n===pu)return i.RGBA_INTEGER;if(n===gl||n===bl||n===xl||n===vl)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mu||n===gu||n===bu||n===xu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vu||n===yu||n===_u||n===wu||n===Mu||n===yl||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vu||n===yu)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_u)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wu)return r.COMPRESSED_R11_EAC;if(n===Mu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return r.COMPRESSED_RG11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Au||n===Tu||n===Eu||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Fu||n===Nu||n===Ou||n===Uu||n===ku)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Au)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ru)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ou)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uu)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ku)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bu||n===zu||n===Gu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bu)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vu||n===Hu||n===_l||n===Wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:zM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",p=new bd,m={},v=t.getContextAttributes(),_=null,x=null,M=[],S=[],y=new Fe,w=null,I=null,T=new un;T.viewport=new lt;let D=new un;D.viewport=new lt;let O=[T,D],F=new tu,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Z=M[H];return Z===void 0&&(Z=new Ma,M[H]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(H){let Z=M[H];return Z===void 0&&(Z=new Ma,M[H]=Z),Z.getGripSpace()},this.getHand=function(H){let Z=M[H];return Z===void 0&&(Z=new Ma,M[H]=Z),Z.getHandSpace()};function W(H){let Z=S.indexOf(H.inputSource);if(Z===-1)return;let ee=M[Z];ee!==void 0&&(ee.update(H.inputSource,H.frame,c||a),ee.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let H=0;H<M.length;H++){let Z=S[H];Z!==null&&(S[H]=null,M[H].disconnect(Z))}E=null,U=null,p.reset();for(let H in m)delete m[H];if(e.setRenderTarget(_),d=null,f=null,h=null,s=null,x=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ye=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?Ts:Ti,ye=v.stencil?Or:Qn);let X={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(X),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new pn(f.textureWidth,f.textureHeight,{format:ei,type:zn,depthTexture:new gi(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new pn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(H){for(let Z=0;Z<H.removed.length;Z++){let ee=H.removed[Z],ye=S.indexOf(ee);ye>=0&&(S[ye]=null,M[ye].disconnect(ee))}for(let Z=0;Z<H.added.length;Z++){let ee=H.added[Z],ye=S.indexOf(ee);if(ye===-1){for(let X=0;X<M.length;X++)if(X>=S.length){S.push(ee),ye=X;break}else if(S[X]===null){S[X]=ee,ye=X;break}if(ye===-1)break}let Q=M[ye];Q&&Q.connect(ee)}}function B(H,Z){Z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Z=H.near,ee=H.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(ee=p.depthFar)),F.near=D.near=T.near=Z,F.far=D.far=T.far=ee,(E!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),E=F.near,U=F.far),F.layers.mask=H.layers.mask|6,T.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let ye=H.parent,Q=F.cameras;B(F,ye);for(let X=0;X<Q.length;X++)B(Q[X],ye);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),V(H,F,ye)};function V(H,Z,ee){ee===null?H.matrix.copy(Z.matrixWorld):(H.matrix.copy(ee.matrixWorld),H.matrix.invert(),H.matrix.multiply(Z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Mr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(H){return m[H]};let ne=null;function z(H,Z){if(u=Z.getViewerPose(c||a),g=Z,u!==null){let ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ye=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,ye=!0);for(let Ae=0;Ae<ee.length;Ae++){let Ie=ee[Ae],Ee=null;if(d!==null)Ee=d.getViewport(Ie);else{let Se=h.getViewSubImage(f,Ie);Ee=Se.viewport,Ae===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let re=O[Ae];re===void 0&&(re=new un,re.layers.enable(Ae),re.viewport=new lt,O[Ae]=re),re.matrix.fromArray(Ie.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ie.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ae===0&&(F.matrix.copy(re.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ye===!0&&F.cameras.push(re)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Ae=h.getDepthInformation(ee[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,s.renderState)}if(Q&&Q.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let Ae=0;Ae<ee.length;Ae++){let Ie=ee[Ae].camera;if(Ie){let Ee=m[Ie];Ee||(Ee=new Qo,m[Ie]=Ee);let re=h.getCameraImage(Ie);Ee.sourceTexture=re}}}}for(let ee=0;ee<M.length;ee++){let ye=S[ee],Q=M[ee];ye!==null&&Q!==void 0&&Q.update(ye,Z,c||a)}ne&&ne(H,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let j=new vg;j.setAnimationLoop(z),this.setAnimationLoop=function(H){ne=H},this.dispose=function(){}}},VM=new Ze,Cg=new xt;Cg.set(-1,0,0,0,1,0,0,0,1);function HM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ed(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,x=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WM(i,e,t,n){let s={},r={};function a(v,_){let x=_.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,_){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",p));let M=_.program;n.updateUBOMapping(v,M);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let _=i.createBuffer(),x=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],x=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,y=x.length;S<y;S++){let w=x[S];if(Array.isArray(w))for(let I=0,T=w.length;I<T;I++)u(w[I],S,I,M);else u(w,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,x,M){if(f(v,_,x,M)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let I=0;I<y.length;I++){let T=y[I],D=b(T,!0);h(T,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function h(v,_,x){typeof v=="number"||typeof v=="boolean"?_[x]=v:v.isMatrix3?(_[x]=v.elements[0],_[x+1]=v.elements[1],_[x+2]=v.elements[2],_[x+3]=0,_[x+4]=v.elements[3],_[x+5]=v.elements[4],_[x+6]=v.elements[5],_[x+7]=0,_[x+8]=v.elements[6],_[x+9]=v.elements[7],_[x+10]=v.elements[8],_[x+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-x),x):v.toArray(_,x)}function f(v,_,x,M){let S=v.value,y=_+"_"+x;if(Array.isArray(S)){M[y]===void 0&&(M[y]=[]);let w=M[y],I=!1;for(let T=0;T<S.length;T++)d(S[T],w,T)===!0&&(I=!0);return I}return d(S,M,y)}function d(v,_,x){if(_[x]===void 0)return typeof v=="number"||typeof v=="boolean"?_[x]=v:ArrayBuffer.isView(v)?_[x]=v.slice():_[x]=v.clone(),!0;{let M=_[x];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return _[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let _=v.uniforms,x=0,M=16;for(let y=0,w=_.length;y<w;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,D=I.length;T<D;T++){let O=I[T],F=Array.isArray(O.value)?O.value:[O.value],E=Array.isArray(_[y])||Array.isArray(O.value),U=x;for(let k=0,q=F.length;k<q;k++){let B=F[k],V=b(B,E),ne=x%M,z=ne%V.boundary,j=ne+z;x+=z,j!==0&&M-j<V.storage&&(x+=M-j),k===0&&(U=x),x+=V.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((x-U)/Float32Array.BYTES_PER_ELEMENT),O.__offset=U}}let S=x%M;return S>0&&(x+=M-S),v.__size=x,v.__cache={},this}function b(v,_){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):at("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let _=v.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function XM(){return Wi===null&&(Wi=new mi(qM,16,16,Js,Ln),Wi.name="DFG_LUT",Wi.minFilter=bt,Wi.magFilter=bt,Wi.wrapS=hn,Wi.wrapT=hn,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Zs=class{constructor(e={}){let{canvas:t=B0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,p=new Set([pu,du,fu]),m=new Set([zn,Qn,Ga,Or,uu,hu]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,S=null,y=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,O=null,F=null,E=null,U=null;this._outputColorSpace=Ge;let W=0,k=0,q=null,B=-1,V=null,ne=new lt,z=new lt,j=null,H=new Ue(0),Z=0,ee=t.width,ye=t.height,Q=1,X=null,ve=null,Ae=new lt(0,0,ee,ye),Ie=new lt(0,0,ee,ye),Ee=!1,re=new Xs,Se=new kc,ge=!1,_e=!1,fe=new Ze,qe=new C,ke=new lt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function ct(){return q===null?Q:1}let $=n;function L(P,te){return t.getContext(P,te)}let G,le,ie,xe,oe,Re,R,A,Y,J,ce,me,Le,ue,se,he,N,ae,K,Pe,Te,De,Be;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",we,!1),$===null){let te="webgl2";if($=L(te,P),$===null)throw L(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(P){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",we,!1),mt("WebGLRenderer: "+P.message),P}function ot(){G=new iw($),G.init(),Te=new BM($,G),le=new X_($,G,e,Te),ie=new UM($,G),le.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),F=$.createFramebuffer(),E=$.createFramebuffer(),U=$.createFramebuffer(),xe=new aw($),oe=new MM,Re=new kM($,G,ie,oe,le,Te,xe),R=new nw(T),A=new ly($),De=new W_($,A),Y=new sw($,A,xe,De),J=new lw($,Y,A,De,xe),ae=new ow($,le,Re),se=new j_(oe),ce=new wM(T,R,G,le,De,se),me=new HM(T,oe),Le=new AM,ue=new IM(G),N=new H_(T,R,ie,J,g,l),he=new OM(T,J,le),Be=new WM($,xe,le,ie),K=new q_($,G,xe),Pe=new rw($,G,xe),xe.programs=ce.programs,T.capabilities=le,T.extensions=G,T.properties=oe,T.renderLists=Le,T.shadowMap=he,T.state=ie,T.info=xe}b!==zn&&(I=new uw(b,t.width,t.height,o,s,r));let Oe=new xd(T,$);this.xr=Oe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let P=G.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=G.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(P){P!==void 0&&(Q=P,this.setSize(ee,ye,!1))},this.getSize=function(P){return P.set(ee,ye)},this.setSize=function(P,te,Me=!0){if(Oe.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=P,ye=te,t.width=Math.floor(P*Q),t.height=Math.floor(te*Q),Me===!0&&(t.style.width=P+"px",t.style.height=te+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,te)},this.getDrawingBufferSize=function(P){return P.set(ee*Q,ye*Q).floor()},this.setDrawingBufferSize=function(P,te,Me){ee=P,ye=te,Q=Me,t.width=Math.floor(P*Me),t.height=Math.floor(te*Me),this.setViewport(0,0,P,te)},this.setEffects=function(P){if(b===zn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let te=0;te<P.length;te++)if(P[te].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ne)},this.getViewport=function(P){return P.copy(Ae)},this.setViewport=function(P,te,Me,de){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,te,Me,de),ie.viewport(ne.copy(Ae).multiplyScalar(ct()).round())},this.getScissor=function(P){return P.copy(Ie)},this.setScissor=function(P,te,Me,de){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,te,Me,de),ie.scissor(z.copy(Ie).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(P){ie.setScissorTest(Ee=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){ve=P},this.getClearColor=function(P){return P.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(P=!0,te=!0,Me=!0){let de=0;if(P){let be=!1;if(q!==null){let We=q.texture.format;be=p.has(We)}if(be){let We=q.texture.type,Qe=m.has(We),Ve=N.getClearColor(),Je=N.getClearAlpha(),rt=Ve.r,yt=Ve.g,Rt=Ve.b;Qe?(v[0]=rt,v[1]=yt,v[2]=Rt,v[3]=Je,$.clearBufferuiv($.COLOR,0,v)):(_[0]=rt,_[1]=yt,_[2]=Rt,_[3]=Je,$.clearBufferiv($.COLOR,0,_))}else de|=$.COLOR_BUFFER_BIT}te&&(de|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Me&&(de|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&$.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),O=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),Le.dispose(),ue.dispose(),Re.dispose(),oe.dispose(),R.dispose(),J.dispose(),Y.dispose(),De.dispose(),Be.dispose(),ce.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",ss),Oe.removeEventListener("sessionend",ur),fi.stop()};function Ne(P){P.preventDefault(),zo("WebGLRenderer: Context Lost."),D=!0}function Ce(){zo("WebGLRenderer: Context Restored."),D=!1;let P=xe.autoReset,te=he.enabled,Me=he.autoUpdate,de=he.needsUpdate,be=he.type;ot(),xe.autoReset=P,he.enabled=te,he.autoUpdate=Me,he.needsUpdate=de,he.type=be}function we(P){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function He(P){let te=P.target;te.removeEventListener("dispose",He),it(te)}function it(P){ht(P),oe.remove(P)}function ht(P){let te=oe.get(P).programs;te!==void 0&&(te.forEach(function(Me){ce.releaseProgram(Me)}),P.isShaderMaterial&&ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,te,Me,de,be,We){te===null&&(te=je);let Qe=be.isMesh&&be.matrixWorld.determinantAffine()<0,Ve=Tx(P,te,Me,de,be);ie.setMaterial(de,Qe);let Je=Me.index,rt=1;if(de.wireframe===!0){if(Je=Y.getWireframeAttribute(Me),Je===void 0)return;rt=2}let yt=Me.drawRange,Rt=Me.attributes.position,et=yt.start*rt,Ct=(yt.start+yt.count)*rt;We!==null&&(et=Math.max(et,We.start*rt),Ct=Math.min(Ct,(We.start+We.count)*rt)),Je!==null?(et=Math.max(et,0),Ct=Math.min(Ct,Je.count)):Rt!=null&&(et=Math.max(et,0),Ct=Math.min(Ct,Rt.count));let fn=Ct-et;if(fn<0||fn===1/0)return;De.setup(be,de,Ve,Me,Je);let Xt,Wt=K;if(Je!==null&&(Xt=A.get(Je),Wt=Pe,Wt.setIndex(Xt)),be.isMesh)de.wireframe===!0?(ie.setLineWidth(de.wireframeLinewidth*ct()),Wt.setMode($.LINES)):Wt.setMode($.TRIANGLES);else if(be.isLine){let Fn=de.linewidth;Fn===void 0&&(Fn=1),ie.setLineWidth(Fn*ct()),be.isLineSegments?Wt.setMode($.LINES):be.isLineLoop?Wt.setMode($.LINE_LOOP):Wt.setMode($.LINE_STRIP)}else be.isPoints?Wt.setMode($.POINTS):be.isSprite&&Wt.setMode($.TRIANGLES);if(be.isBatchedMesh)if(G.get("WEBGL_multi_draw"))Wt.renderMultiDraw(be._multiDrawStarts,be._multiDrawCounts,be._multiDrawCount);else{let Fn=be._multiDrawStarts,tt=be._multiDrawCounts,Hn=be._multiDrawCount,Nt=Je?A.get(Je).bytesPerElement:1,hr=oe.get(de).currentProgram.getUniforms();for(let Nn=0;Nn<Hn;Nn++)hr.setValue($,"_gl_DrawID",Nn),Wt.render(Fn[Nn]/Nt,tt[Nn])}else if(be.isInstancedMesh)Wt.renderInstances(et,fn,be.count);else if(Me.isInstancedBufferGeometry){let Fn=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,tt=Math.min(Me.instanceCount,Fn);Wt.renderInstances(et,fn,tt)}else Wt.render(et,fn)};function kt(P,te,Me,de){O!==null&&P.isNodeMaterial&&O.setObject(de,P),ge===!0&&se.setState(P,Me,!1),P.transparent===!0&&P.side===Ot&&P.forceSinglePass===!1?(P.side=Jt,P.needsUpdate=!0,yo(P,te,de),P.side=Bn,P.needsUpdate=!0,yo(P,te,de),P.side=Ot):yo(P,te,de)}this.compile=function(P,te,Me=null){Me===null&&(Me=P),O!==null&&O.renderStart(P,te,Me),S=ue.get(Me),S.init(te),w.push(S),Me.traverseVisible(function(be){be.isLight&&be.layers.test(te.layers)&&(S.pushLight(be),be.castShadow&&S.pushShadow(be))}),P!==Me&&P.traverseVisible(function(be){be.isLight&&be.layers.test(te.layers)&&(S.pushLight(be),be.castShadow&&S.pushShadow(be))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),_e=this.localClippingEnabled,ge=se.init(this.clippingPlanes,_e),ge===!0&&se.setGlobalState(this.clippingPlanes,te),O!==null&&he.render(S.state.shadowsArray,Me,te);let de=new Set;return P.traverse(function(be){if(!(be.isMesh||be.isPoints||be.isLine||be.isSprite))return;let We=be.material;if(We)if(Array.isArray(We))for(let Qe=0;Qe<We.length;Qe++){let Ve=We[Qe];kt(Ve,Me,te,be),de.add(Ve)}else kt(We,Me,te,be),de.add(We)}),S=w.pop(),O!==null&&O.renderEnd(),de},this.compileAsync=function(P,te,Me=null){let de=this.compile(P,te,Me);return new Promise(be=>{function We(){if(de.forEach(function(Qe){let Je=oe.get(Qe).currentProgram;(Je===void 0||Je.isReady())&&de.delete(Qe)}),de.size===0){be(P);return}setTimeout(We,10)}G.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let Gt=null;function Rn(P){Gt&&Gt(P)}function ss(){fi.stop()}function ur(){fi.start()}let fi=new vg;fi.setAnimationLoop(Rn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(P){Gt=P,Oe.setAnimationLoop(P),P===null?fi.stop():fi.start()},Oe.addEventListener("sessionstart",ss),Oe.addEventListener("sessionend",ur),this.render=function(P,te){if(te!==void 0&&te.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(P,te);let Me=Oe.enabled===!0&&Oe.isPresenting===!0,de=I!==null&&(q===null||Me)&&I.begin(T,q);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(te),te=Oe.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,te,q),S=ue.get(P,w.length),S.init(te),S.state.textureUnits=Re.getTextureUnits(),w.push(S),fe.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?Se.setFromArrayCamera(te):re.setFromProjectionMatrix(fe,pi,te.reversedDepth),_e=this.localClippingEnabled,ge=se.init(this.clippingPlanes,_e),M=Le.get(P,y.length),M.init(),y.push(M),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let Qe=T.xr.getDepthSensingMesh();Qe!==null&&Us(Qe,te,-1/0,T.sortObjects)}Us(P,te,0,T.sortObjects),M.finish(),O!==null&&O.updateLights(S.state.lightsArray),T.sortObjects===!0&&M.sort(X,ve),Ye=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Ye&&N.addToRenderList(M,P),this.info.autoReset===!0&&this.info.reset(),ge===!0&&se.beginShadows();let be=S.state.shadowsArray;if(he.render(be,P,te),ge===!0&&se.endShadows(),(de&&I.hasRenderPass())===!1){let Qe=M.opaque,Ve=M.transmissive;if(S.setupLights(),te.isArrayCamera){let Je=te.cameras;if(Ve.length>0)for(let rt=0,yt=Je.length;rt<yt;rt++){let Rt=Je[rt];om(Qe,Ve,P,Rt)}Ye&&N.render(P);for(let rt=0,yt=Je.length;rt<yt;rt++){let Rt=Je[rt];am(M,P,Rt,Rt.viewport)}}else Ve.length>0&&om(Qe,Ve,P,te),Ye&&N.render(P),am(M,P,te)}q!==null&&k===0&&(Re.updateMultisampleRenderTarget(q),Re.updateRenderTargetMipmap(q)),de&&I.end(T),P.isScene===!0&&P.onAfterRender(T,P,te),De.resetDefaultState(),B=-1,V=null,w.pop(),w.length>0?(S=w[w.length-1],Re.setTextureUnits(S.state.textureUnits),ge===!0&&se.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,O!==null&&O.renderEnd()};function Us(P,te,Me,de){if(P.visible===!1)return;if(P.layers.test(te.layers)){if(P.isGroup)Me=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(te);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let Qe=te.isArrayCamera?Se:re;if(!P.frustumCulled||P.intersectsFrustum(Qe)){de&&ke.setFromMatrixPosition(P.matrixWorld).applyMatrix4(fe);let Ve=J.update(P),Je=P.material;Je.visible&&M.push(P,Ve,Je,Me,ke.z,null,te)}}else if(P.isMesh||P.isLine||P.isPoints){let Qe=te.isArrayCamera?Se:re;if(!P.frustumCulled||P.intersectsFrustum(Qe)){let Ve=J.update(P),Je=P.material;if(de&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ke.copy(P.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ke.copy(Ve.boundingSphere.center)),ke.applyMatrix4(P.matrixWorld).applyMatrix4(fe)),Array.isArray(Je)){let rt=Ve.groups;for(let yt=0,Rt=rt.length;yt<Rt;yt++){let et=rt[yt],Ct=Je[et.materialIndex];Ct&&Ct.visible&&M.push(P,Ve,Ct,Me,ke.z,et,te)}}else Je.visible&&M.push(P,Ve,Je,Me,ke.z,null,te)}}}let We=P.children;for(let Qe=0,Ve=We.length;Qe<Ve;Qe++)Us(We[Qe],te,Me,de)}function am(P,te,Me,de){let{opaque:be,transmissive:We,transparent:Qe}=P;S.setupLightsView(Me),ge===!0&&se.setGlobalState(T.clippingPlanes,Me),de&&ie.viewport(ne.copy(de)),be.length>0&&Yl(be,te,Me),We.length>0&&Yl(We,te,Me),Qe.length>0&&Yl(Qe,te,Me),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function om(P,te,Me,de){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[de.id]===void 0){let et=G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[de.id]=new pn(1,1,{generateMipmaps:!0,type:et?Ln:zn,minFilter:cn,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let We=S.state.transmissionRenderTarget[de.id],Qe=de.viewport||ne;We.setSize(Qe.z*T.transmissionResolutionScale,Qe.w*T.transmissionResolutionScale);let Ve=T.getRenderTarget(),Je=T.getActiveCubeFace(),rt=T.getActiveMipmapLevel();T.setRenderTarget(We),T.getClearColor(H),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Ye&&N.render(Me);let yt=T.toneMapping;T.toneMapping=ri;let Rt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),S.setupLightsView(de),ge===!0&&se.setGlobalState(T.clippingPlanes,de),Yl(P,Me,de),Re.updateMultisampleRenderTarget(We),Re.updateRenderTargetMipmap(We),G.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ct=0,fn=te.length;Ct<fn;Ct++){let Xt=te[Ct],{object:Wt,geometry:Fn,material:tt,group:Hn}=Xt;if(tt.side===Ot&&Wt.layers.test(de.layers)){let Nt=tt.side;tt.side=Jt,tt.needsUpdate=!0,lm(Wt,Me,de,Fn,tt,Hn),tt.side=Nt,tt.needsUpdate=!0,et=!0}}et===!0&&(Re.updateMultisampleRenderTarget(We),Re.updateRenderTargetMipmap(We))}T.setRenderTarget(Ve,Je,rt),T.setClearColor(H,Z),Rt!==void 0&&(de.viewport=Rt),T.toneMapping=yt}function Yl(P,te,Me){let de=te.isScene===!0?te.overrideMaterial:null;for(let be=0,We=P.length;be<We;be++){let Qe=P[be],{object:Ve,geometry:Je,group:rt}=Qe,yt=Qe.material;yt.allowOverride===!0&&de!==null&&(yt=de),Ve.layers.test(Me.layers)&&lm(Ve,te,Me,Je,yt,rt)}}function lm(P,te,Me,de,be,We){O!==null&&be.isNodeMaterial&&O.setObject(P,be),P.onBeforeRender(T,te,Me,de,be,We),P.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),be.onBeforeRender(T,te,Me,de,P,We),be.transparent===!0&&be.side===Ot&&be.forceSinglePass===!1?(be.side=Jt,be.needsUpdate=!0,T.renderBufferDirect(Me,te,de,be,P,We),be.side=Bn,be.needsUpdate=!0,T.renderBufferDirect(Me,te,de,be,P,We),be.side=Ot):T.renderBufferDirect(Me,te,de,be,P,We),P.onAfterRender(T,te,Me,de,be,We)}function cm(P){let te=0;for(let Me of P)Me.texture!==null&&te++;return te}function yo(P,te,Me){te.isScene!==!0&&(te=je);let de=oe.get(P),be=S.state.lights,We=S.state.shadowsArray,Qe=be.state.version,Ve=ce.getParameters(P,be.state,We,te,Me,S.state.lightProbeGridArray),Je=ce.getProgramCacheKey(Ve),rt=de.programs;de.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?te.environment:null,de.fog=te.fog;let yt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;de.envMap=R.get(P.envMap||de.environment,yt),de.envMapRotation=de.environment!==null&&P.envMap===null?te.environmentRotation:P.envMapRotation,rt===void 0&&(P.addEventListener("dispose",He),rt=new Map,de.programs=rt,de.programVariants=new Map);let Rt=rt.get(Je);if(Rt!==void 0){if(de.currentProgram===Rt&&de.lightsStateVersion===Qe)return hm(P,Ve),Rt}else Ve.uniforms=ce.getUniforms(P),O!==null&&P.isNodeMaterial&&O.build(P,Me,Ve),P.onBeforeCompile(Ve,T),Rt=ce.acquireProgram(Ve,Je),rt.set(Je,Rt),de.uniforms=Ve.uniforms;let et=de.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(et.clippingPlanes=se.uniform),hm(P,Ve),de.needsLights=Rx(P),de.lightsStateVersion=Qe,de.needsLights&&(et.ambientLightColor.value=be.state.ambient,et.lightProbe.value=be.state.probe,et.sunLights.value=be.state.sun,et.sunLightShadows.value=be.state.sunShadow,et.directionalLights.value=be.state.directional,et.directionalLightShadows.value=be.state.directionalShadow,et.spotLights.value=be.state.spot,et.spotLightShadows.value=be.state.spotShadow,et.rectAreaLights.value=be.state.rectArea,et.ltc_1.value=be.state.rectAreaLTC1,et.ltc_2.value=be.state.rectAreaLTC2,et.pointLights.value=be.state.point,et.pointLightShadows.value=be.state.pointShadow,et.hemisphereLights.value=be.state.hemi,et.sunShadowMatrix.value=be.state.sunShadowMatrix,et.sunShadowCascade.value=be.state.sunShadowCascade,et.directionalShadowMatrix.value=be.state.directionalShadowMatrix,et.spotLightMatrix.value=be.state.spotLightMatrix,et.spotLightMap.value=be.state.spotLightMap,et.pointShadowMatrix.value=be.state.pointShadowMatrix),de.numLightProbeGrids=cm(S.state.lightProbeGridArray),de.currentProgram=Rt,de.uniformsList=null,Rt}function Ax(P,te,Me,de,be){let We=oe.get(P),Qe=We.currentProgram.id+","+de+","+be,Ve=We.programVariants.get(Qe);return Ve===void 0?(Ve=yo(P,te,Me),We.programVariants.set(Qe,Ve)):(We.currentProgram=Ve,We.uniformsList=null,We.outputColorSpace=de,We.toneMapping=be),Ve}function um(P){if(P.uniformsList===null){let te=P.currentProgram.getUniforms();P.uniformsList=Wa.seqWithValue(te.seq,P.uniforms)}return P.uniformsList}function hm(P,te){let Me=oe.get(P);Me.outputColorSpace=te.outputColorSpace,Me.batching=te.batching,Me.batchingColor=te.batchingColor,Me.instancing=te.instancing,Me.instancingColor=te.instancingColor,Me.instancingMorph=te.instancingMorph,Me.skinning=te.skinning,Me.morphTargets=te.morphTargets,Me.morphNormals=te.morphNormals,Me.morphColors=te.morphColors,Me.morphTargetsCount=te.morphTargetsCount,Me.numClippingPlanes=te.numClippingPlanes,Me.numIntersection=te.numClipIntersection,Me.vertexAlphas=te.vertexAlphas,Me.vertexTangents=te.vertexTangents,Me.toneMapping=te.toneMapping}function Tx(P,te,Me,de,be){te.isScene!==!0&&(te=je),Re.resetTextureUnits();let We=te.fog,Qe=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?te.environment:null,Ve=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Tt.workingColorSpace,Je=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,rt=R.get(de.envMap||Qe,Je),yt=de.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,Rt=!!Me.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),et=!!Me.morphAttributes.position,Ct=!!Me.morphAttributes.normal,fn=!!Me.morphAttributes.color,Xt=ri;de.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Xt=T.toneMapping);let Wt=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,Fn=Wt!==void 0?Wt.length:0,tt=oe.get(de),Hn=S.state.lights;if(ge===!0&&(_e===!0||P!==V)){let sn=P===V&&de.id===B;se.setState(de,P,sn)}let Nt=!1,hr=!1;de.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Hn.state.version||be.isBatchedMesh&&tt.batching===!1||!be.isBatchedMesh&&tt.batching===!0||be.isBatchedMesh&&tt.batchingColor===!0&&be._colorsTexture===null||be.isBatchedMesh&&tt.batchingColor===!1&&be._colorsTexture!==null||be.isInstancedMesh&&tt.instancing===!1||!be.isInstancedMesh&&tt.instancing===!0||be.isSkinnedMesh&&tt.skinning===!1||!be.isSkinnedMesh&&tt.skinning===!0||be.isInstancedMesh&&tt.instancingColor===!0&&be.instanceColor===null||be.isInstancedMesh&&tt.instancingColor===!1&&be.instanceColor!==null||be.isInstancedMesh&&tt.instancingMorph===!0&&be.morphTexture===null||be.isInstancedMesh&&tt.instancingMorph===!1&&be.morphTexture!==null||tt.envMap!==rt||de.fog===!0&&tt.fog!==We||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==se.numPlanes||tt.numIntersection!==se.numIntersection)||tt.vertexAlphas!==yt||tt.vertexTangents!==Rt||tt.morphTargets!==et||tt.morphNormals!==Ct||tt.morphColors!==fn||tt.morphTargetsCount!==Fn||tt.numLightProbeGrids!==cm(S.state.lightProbeGridArray)?Nt=!0:(tt.outputColorSpace!==Ve||tt.toneMapping!==Xt)&&(hr=!0):(Nt=!0,tt.__version=de.version);let Nn=tt.currentProgram;(Nt===!0||hr===!0)&&(Nn=hr===!0?Ax(de,te,be,Ve,Xt):yo(de,te,be),O&&de.isNodeMaterial&&O.onUpdateProgram(de,Nn,tt));let Jl=!1,ks=!1,fr=!1,Dt=Nn.getUniforms(),Cn=tt.uniforms;if(ie.useProgram(Nn.program)&&(Jl=!0,ks=!0,fr=!0),de.id!==B&&(B=de.id,ks=!0),Jl||V!==P){ie.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Dt.setValue($,"projectionMatrix",P.projectionMatrix),Dt.setValue($,"viewMatrix",P.matrixWorldInverse);let Mn=Dt.map.cameraPosition;Mn!==void 0&&Mn.setValue($,qe.setFromMatrixPosition(P.matrixWorld)),le.logarithmicDepthBuffer&&Dt.setValue($,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Dt.setValue($,"isOrthographic",P.isOrthographicCamera===!0),V!==P&&(V=P,ks=!0,fr=!0)}if(tt.needsLights&&(Hn.state.sunShadowMap.length>0&&Dt.setValue($,"sunShadowMap",Hn.state.sunShadowMap,Re),Hn.state.directionalShadowMap.length>0&&Dt.setValue($,"directionalShadowMap",Hn.state.directionalShadowMap,Re),Hn.state.spotShadowMap.length>0&&Dt.setValue($,"spotShadowMap",Hn.state.spotShadowMap,Re),Hn.state.pointShadowMap.length>0&&Dt.setValue($,"pointShadowMap",Hn.state.pointShadowMap,Re)),be.isSkinnedMesh){Dt.setOptional($,be,"bindMatrix"),Dt.setOptional($,be,"bindMatrixInverse");let sn=be.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Dt.setValue($,"boneTexture",sn.boneTexture,Re))}be.isBatchedMesh&&(Dt.setOptional($,be,"batchingTexture"),Dt.setValue($,"batchingTexture",be._matricesTexture,Re),Dt.setOptional($,be,"batchingIdTexture"),Dt.setValue($,"batchingIdTexture",be._indirectTexture,Re),Dt.setOptional($,be,"batchingColorTexture"),be._colorsTexture!==null&&Dt.setValue($,"batchingColorTexture",be._colorsTexture,Re));let _i=Me.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ae.update(be,Me,Nn),(ks||tt.receiveShadow!==be.receiveShadow)&&(tt.receiveShadow=be.receiveShadow,Dt.setValue($,"receiveShadow",be.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&te.environment!==null&&(Cn.envMapIntensity.value=te.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=XM()),ks){if(Dt.setValue($,"toneMappingExposure",T.toneMappingExposure),tt.needsLights&&Ex(Cn,fr),We&&de.fog===!0&&me.refreshFogUniforms(Cn,We),me.refreshMaterialUniforms(Cn,de,Q,ye,S.state.transmissionRenderTarget[P.id]),tt.needsLights&&tt.numLightProbeGrids>0){let sn=x,Mn=0;for(let rs of S.state.lightProbeGridArray)rs.texture!==null&&(sn.textures[Mn]=rs.texture,sn.min[Mn]=rs.boundingBox.min,sn.max[Mn]=rs.boundingBox.max,sn.resolution[Mn]=rs.resolution,Mn++);for(let rs in sn)sn[rs].length=Mn;Cn.probesSH.value=sn.textures,Cn.probesMin.value=sn.min,Cn.probesMax.value=sn.max,Cn.probesResolution.value=sn.resolution}Wa.upload($,um(tt),Cn,Re)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Wa.upload($,um(tt),Cn,Re),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Dt.setValue($,"center",be.center),Dt.setValue($,"modelViewMatrix",be.modelViewMatrix),Dt.setValue($,"normalMatrix",be.normalMatrix),Dt.setValue($,"modelMatrix",be.matrixWorld),de.uniformsGroups!==void 0){let sn=de.uniformsGroups;for(let Mn=0,rs=sn.length;Mn<rs;Mn++){let dm=sn[Mn];Be.update(dm,Nn),Be.bind(dm,Nn)}}return Nn}function Ex(P,te){P.ambientLightColor.needsUpdate=te,P.lightProbe.needsUpdate=te,P.sunLights.needsUpdate=te,P.sunLightShadows.needsUpdate=te,P.directionalLights.needsUpdate=te,P.directionalLightShadows.needsUpdate=te,P.pointLights.needsUpdate=te,P.pointLightShadows.needsUpdate=te,P.spotLights.needsUpdate=te,P.spotLightShadows.needsUpdate=te,P.rectAreaLights.needsUpdate=te,P.hemisphereLights.needsUpdate=te}function Rx(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(P,te,Me){let de=oe.get(P);de.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),oe.get(P.texture).__webglTexture=te,oe.get(P.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:Me,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,te){let Me=oe.get(P);Me.__webglFramebuffer=te,Me.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(P,te=0,Me=0){q=P,W=te,k=Me;let de=null,be=!1,We=!1;if(P){let Ve=oe.get(P);if(Ve.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer($.FRAMEBUFFER,Ve.__webglFramebuffer),ne.copy(P.viewport),z.copy(P.scissor),j=P.scissorTest,ie.viewport(ne),ie.scissor(z),ie.setScissorTest(j),B=-1;return}else if(Ve.__webglFramebuffer===void 0)Re.setupRenderTarget(P);else if(Ve.__hasExternalTextures)Re.rebindTextures(P,oe.get(P.texture).__webglTexture,oe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let yt=P.depthTexture;if(Ve.__boundDepthTexture!==yt){if(yt!==null&&oe.has(yt)&&(P.width!==yt.image.width||P.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(P)}}let Je=P.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(We=!0);let rt=oe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(rt[te])?de=rt[te][Me]:de=rt[te],be=!0):P.samples>0&&Re.useMultisampledRTT(P)===!1?de=oe.get(P).__webglMultisampledFramebuffer:Array.isArray(rt)?de=rt[Me]:de=rt,ne.copy(P.viewport),z.copy(P.scissor),j=P.scissorTest}else ne.copy(Ae).multiplyScalar(Q).floor(),z.copy(Ie).multiplyScalar(Q).floor(),j=Ee;if(Me!==0&&(de=F),ie.bindFramebuffer($.FRAMEBUFFER,de)&&ie.drawBuffers(P,de),ie.viewport(ne),ie.scissor(z),ie.setScissorTest(j),be){let Ve=oe.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ve.__webglTexture,Me)}else if(We){let Ve=te;for(let Je=0;Je<P.textures.length;Je++){let rt=oe.get(P.textures[Je]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Je,rt.__webglTexture,Me,Ve)}}else if(P!==null&&Me!==0){let Ve=oe.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ve.__webglTexture,Me)}B=-1};function fm(P){let te=oe.get(P);return(te.__readFormat!==P.format||te.__readType!==P.type)&&(te.__readFormat=P.format,te.__readType=P.type,te.__formatReadable=le.textureFormatReadable(P.format),te.__typeReadable=le.textureTypeReadable(P.type)),te}this.readRenderTargetPixels=function(P,te,Me,de,be,We,Qe,Ve=0){if(!(P&&P.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe],Array.isArray(Je)&&(Je=Je[0])),Je){ie.bindFramebuffer($.FRAMEBUFFER,Je);try{let rt=P.textures[Ve],yt=rt.format,Rt=rt.type;P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ve);let et=fm(rt);if(et.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=P.width-de&&Me>=0&&Me<=P.height-be&&$.readPixels(te,Me,de,be,Te.convert(yt),Te.convert(Rt),We)}finally{let rt=q!==null?oe.get(q).__webglFramebuffer:null;ie.bindFramebuffer($.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(P,te,Me,de,be,We,Qe,Ve=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Qe!==void 0&&(Je=Je[Qe],Array.isArray(Je)&&(Je=Je[0])),Je)if(te>=0&&te<=P.width-de&&Me>=0&&Me<=P.height-be){ie.bindFramebuffer($.FRAMEBUFFER,Je);let rt=P.textures[Ve],yt=rt.format,Rt=rt.type;P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ve);let et=fm(rt);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ct),$.bufferData($.PIXEL_PACK_BUFFER,We.byteLength,$.STREAM_READ),$.readPixels(te,Me,de,be,Te.convert(yt),Te.convert(Rt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let fn=q!==null?oe.get(q).__webglFramebuffer:null;ie.bindFramebuffer($.FRAMEBUFFER,fn);let Xt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await G0($,Xt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ct),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,We),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ct),$.deleteSync(Xt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,te=null,Me=0){let de=Math.pow(2,-Me),be=Math.floor(P.image.width*de),We=Math.floor(P.image.height*de),Qe=te!==null?te.x:0,Ve=te!==null?te.y:0;Re.setTexture2D(P,0),$.copyTexSubImage2D($.TEXTURE_2D,Me,0,0,Qe,Ve,be,We),ie.unbindTexture()},this.copyTextureToTexture=function(P,te,Me=null,de=null,be=0,We=0){let Qe,Ve,Je,rt,yt,Rt,et,Ct,fn,Xt=P.isCompressedTexture?P.mipmaps[We]:P.image;if(Me!==null)Qe=Me.max.x-Me.min.x,Ve=Me.max.y-Me.min.y,Je=Me.isBox3?Me.max.z-Me.min.z:1,rt=Me.min.x,yt=Me.min.y,Rt=Me.isBox3?Me.min.z:0;else{let Dt=Math.pow(2,-be);Qe=Math.floor(Xt.width*Dt),Ve=Math.floor(Xt.height*Dt),P.isDataArrayTexture?Je=Xt.depth:P.isData3DTexture?Je=Math.floor(Xt.depth*Dt):Je=1,rt=0,yt=0,Rt=0}de!==null?(et=de.x,Ct=de.y,fn=de.z):(et=0,Ct=0,fn=0);let Wt=Te.convert(te.format),Fn=Te.convert(te.type),tt;te.isData3DTexture?(Re.setTexture3D(te,0),tt=$.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Re.setTexture2DArray(te,0),tt=$.TEXTURE_2D_ARRAY):(Re.setTexture2D(te,0),tt=$.TEXTURE_2D),ie.activeTexture($.TEXTURE0),ie.pixelStorei($.UNPACK_FLIP_Y_WEBGL,te.flipY),ie.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),ie.pixelStorei($.UNPACK_ALIGNMENT,te.unpackAlignment);let Hn=ie.getParameter($.UNPACK_ROW_LENGTH),Nt=ie.getParameter($.UNPACK_IMAGE_HEIGHT),hr=ie.getParameter($.UNPACK_SKIP_PIXELS),Nn=ie.getParameter($.UNPACK_SKIP_ROWS),Jl=ie.getParameter($.UNPACK_SKIP_IMAGES);ie.pixelStorei($.UNPACK_ROW_LENGTH,Xt.width),ie.pixelStorei($.UNPACK_IMAGE_HEIGHT,Xt.height),ie.pixelStorei($.UNPACK_SKIP_PIXELS,rt),ie.pixelStorei($.UNPACK_SKIP_ROWS,yt),ie.pixelStorei($.UNPACK_SKIP_IMAGES,Rt);let ks=P.isDataArrayTexture||P.isData3DTexture,fr=te.isDataArrayTexture||te.isData3DTexture;if(P.isDepthTexture){let Dt=oe.get(P),Cn=oe.get(te),_i=oe.get(Dt.__renderTarget),sn=oe.get(Cn.__renderTarget);ie.bindFramebuffer($.READ_FRAMEBUFFER,_i.__webglFramebuffer),ie.bindFramebuffer($.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Mn=0;Mn<Je;Mn++)ks&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(P).__webglTexture,be,Rt+Mn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(te).__webglTexture,We,fn+Mn)),$.blitFramebuffer(rt,yt,rt+Qe,yt+Ve,et,Ct,et+Qe,Ct+Ve,$.DEPTH_BUFFER_BIT,$.NEAREST);ie.bindFramebuffer($.READ_FRAMEBUFFER,null),ie.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(be!==0||P.isRenderTargetTexture||oe.has(P)){let Dt=oe.get(P),Cn=oe.get(te);ie.bindFramebuffer($.READ_FRAMEBUFFER,E),ie.bindFramebuffer($.DRAW_FRAMEBUFFER,U);for(let _i=0;_i<Je;_i++)ks?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Dt.__webglTexture,be,Rt+_i):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Dt.__webglTexture,be),fr?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Cn.__webglTexture,We,fn+_i):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Cn.__webglTexture,We),be!==0?$.blitFramebuffer(rt,yt,rt+Qe,yt+Ve,et,Ct,et+Qe,Ct+Ve,$.COLOR_BUFFER_BIT,$.NEAREST):fr?$.copyTexSubImage3D(tt,We,et,Ct,fn+_i,rt,yt,Qe,Ve):$.copyTexSubImage2D(tt,We,et,Ct,rt,yt,Qe,Ve);ie.bindFramebuffer($.READ_FRAMEBUFFER,null),ie.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else fr?P.isDataTexture||P.isData3DTexture?$.texSubImage3D(tt,We,et,Ct,fn,Qe,Ve,Je,Wt,Fn,Xt.data):te.isCompressedArrayTexture?$.compressedTexSubImage3D(tt,We,et,Ct,fn,Qe,Ve,Je,Wt,Xt.data):$.texSubImage3D(tt,We,et,Ct,fn,Qe,Ve,Je,Wt,Fn,Xt):P.isDataTexture?$.texSubImage2D($.TEXTURE_2D,We,et,Ct,Qe,Ve,Wt,Fn,Xt.data):P.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,We,et,Ct,Xt.width,Xt.height,Wt,Xt.data):$.texSubImage2D($.TEXTURE_2D,We,et,Ct,Qe,Ve,Wt,Fn,Xt);ie.pixelStorei($.UNPACK_ROW_LENGTH,Hn),ie.pixelStorei($.UNPACK_IMAGE_HEIGHT,Nt),ie.pixelStorei($.UNPACK_SKIP_PIXELS,hr),ie.pixelStorei($.UNPACK_SKIP_ROWS,Nn),ie.pixelStorei($.UNPACK_SKIP_IMAGES,Jl),We===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&$.generateMipmap(tt),ie.unbindTexture()},this.initRenderTarget=function(P){oe.get(P).__webglFramebuffer===void 0&&Re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Re.setTextureCube(P,0):P.isData3DTexture?Re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Re.setTexture2DArray(P,0):Re.setTexture2D(P,0),ie.unbindTexture()},this.resetState=function(){W=0,k=0,q=null,ie.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};function Ig(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Pg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<a[u].length;++b)d.push(a[u][b][f]);let g=Pg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Pg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Xe(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);o.setComponent(f+h,g,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function vd(i,e){if(e===Hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ha||e===wl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ha)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Xa(i){let e=new Map,t=new Map,n=i.clone();return Lg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lg(i.children[n],e.children[n],t)}var Pi=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new eh(t,Et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new eh(t,Et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ws.extractUrlBase(e);a=ws.resolveURL(c,this.path)}else a=ws.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ug){try{a[Et.KHR_BINARY_GLTF]=new Gd(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Et.KHR_MATERIALS_UNLIT:a[h]=new Sd;break;case Et.KHR_DRACO_MESH_COMPRESSION:a[h]=new Vd(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:a[h]=new Hd;break;case Et.KHR_MESH_QUANTIZATION:a[h]=new Wd;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function on(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Md=class{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],qn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $n(u),c.distance=h;break;case"spot":c=new Ri(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Sd=class{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ge))}return Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(r,r)}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ge)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],qn),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Fd=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],qn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ge)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return on(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kd=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bd=class{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},eh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},zd=class{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let b=new Ze,p=new C,m=new Lt,v=new C(1,1,1),_=new ms(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(p,m,v));let x=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];_.instanceColor=new Xn(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let y=_.geometry;x=new pt,x.name=y.name;for(let w in y.attributes)x.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)x.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&x.setIndex(y.index),x.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)x.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(x.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(x.boundingSphere=y.boundingSphere.clone()),x.drawRange.start=y.drawRange.start,x.drawRange.count=y.drawRange.count,x.userData=Object.assign({},y.userData),_.geometry=x}let S=l[M];x.setAttribute(M,new Xn(S.array,S.itemSize,S.normalized))}Pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Ug="glTF",Cl=12,Dg={JSON:1313821514,BIN:5130562},Gd=class{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Cl,r=new DataView(e,Cl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Dg.JSON){let c=new Uint8Array(e,Cl+a,o);this.content=n.decode(c)}else if(l===Dg.BIN){let c=Cl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Xd[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Xd[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=ja[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],p=l[g];p!==void 0&&(b.normalized=p)}h(d)},o,c,qn,f)})})}},Hd=class{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wd=class{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}},th=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,b=g-c,p=-2*d+3*f,m=d-f,v=1-p,_=m-f+h;for(let x=0;x!==o;x++){let M=a[b+x+o],S=a[b+x+l]*u,y=a[g+x+o],w=a[g+x]*u;r[x]=v*M+_*S+p*y+m*w}return r}},KM=new Lt,qd=class extends th{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return KM.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fg={9728:an,9729:bt,9984:lu,9985:za,9986:Nr,9987:cn},Ng={33071:hn,33648:va,10497:An},yd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},YM={CUBICSPLINE:void 0,LINEAR:wr,STEP:_r},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function JM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),i.DefaultMaterial}function kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $M(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QM(i){let e,t=i.extensions&&i.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wd(t.attributes):e=i.indices+":"+wd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wd(i.targets[n]);return e}function wd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tS=new Ze,Kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new dl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new pl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return kr(r,o,s),ji(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ws.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=yd[s.type],o=ja[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Xe(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=yd[s.type],c=ja[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,p;if(d&&d!==h){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(b=new c(o,m*d,s.count*d/u),_=new Ar(b,d/u),t.cache.add(v,_)),p=new qs(_,l,f%d/u,g)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),p=new Xe(b,l,g);if(s.sparse!==void 0){let m=yd.SCALAR,v=ja[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,M=new v(a[1],_,s.sparse.count*m),S=new c(a[2],x,s.sparse.count*l);o!==null&&(p=new Xe(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,w=M.length;y<w;y++){let I=M[y];if(p.setX(I,S[y*l]),l>=2&&p.setY(I,S[y*l+1]),l>=3&&p.setZ(I,S[y*l+2]),l>=4&&p.setW(I,S[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Fg[f.magFilter]||bt,u.minFilter=Fg[f.minFilter]||cn,u.wrapS=Ng[f.wrapS]||An,u.wrapT=Ng[f.wrapT]||An,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==bt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(p){let m=new jt(p);m.needsUpdate=!0,d(m)}),t.load(ws.resolveURL(f,r.path),b,void 0,g)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),ji(f,a),f.userData.mimeType=a.mimeType||eS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ra,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ea,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ut}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){let h=s[Et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],qn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ge)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ot);let u=r.alphaMode||_d.OPAQUE;if(u===_d.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===_d.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_t&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==_t&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_t){let h=r.emissiveFactor;o.emissive=new Ue().setRGB(h[0],h[1],h[2],qn)}return r.emissiveTexture!==void 0&&a!==_t&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ge)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&kr(s,h,r),h})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Og(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=QM(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Og(new pt,c,t),c.mode===bi.TRIANGLE_STRIP?f=f.then(d=>vd(d,wl)):c.mode===bi.TRIANGLE_FAN&&(f=f.then(d=>vd(d,Ha))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?JM(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],p=a[d],m,v=c[d];if(p.mode===bi.TRIANGLES||p.mode===bi.TRIANGLE_STRIP||p.mode===bi.TRIANGLE_FAN||p.mode===void 0){let _=r.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new Xo(b,v):new pe(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===bi.LINES)m=new Ko(b,v);else if(p.mode===bi.LINE_STRIP)m=new Er(b,v);else if(p.mode===bi.LINE_LOOP)m=new Yo(b,v);else if(p.mode===bi.POINTS)m=new gs(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&$M(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ji(m,r),p.extensions&&kr(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&kr(s,h[0],r),h[0];let f=new st;r.extensions&&kr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(Yu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new kn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new jo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],b=d.target,p=b.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],p=h[4],m=[];for(let _=0,x=f.length;_<x;_++){let M=f[_],S=d[_],y=g[_],w=b[_],I=p[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,S,y,w,I);if(T)for(let D=0;D<T.length;D++)m.push(T[D])}let v=new Pr(r,void 0,m);return ji(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tS)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new C().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ta:c.length>1?u=new st:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ji(u,r),r.extensions&&kr(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new st;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&kr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Xa(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Pn||f instanceof jt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}$s[r.path]===$s.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch($s[r.path]){case $s.weights:u=xs;break;case $s.rotation:u=vs;break;case $s.translation:case $s.scale:u=Ks;break;default:n.itemSize===1?u=xs:u=Ks;break}let h=s.interpolation!==void 0?YM[s.interpolation]:wr,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let b=new u(l[d]+"."+$s[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof vs?qd:th;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nS(i,e,t){let n=e.attributes,s=new bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let u=jd(ja[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=jd(ja[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Og(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Xd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Tt.workingColorSpace!==qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),ji(i,e),nS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZM(i,e.targets,t):i})}var nh=class extends ln{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wt;e.deleteAttribute("uv");let t=new ut({side:Jt}),n=new ut,s=new $n(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ms(e,n,6),o=new Pt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new pe(e,Ka(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new pe(e,Ka(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new pe(e,Ka(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new pe(e,Ka(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new pe(e,Ka(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new pe(e,Ka(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ka(i){return new ul({color:0,emissive:16777215,emissiveIntensity:i})}var iS=16,sS=8;var ih={beam:0,bolt:1,spill:2,trail:3},Jd=`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`,Yd={transparent:!0,depthWrite:!1,depthTest:!0,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,blendSrcAlpha:zt,blendDstAlpha:gn},sh=1400,rS=`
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
}`,aS=`
uniform float uTime;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
${Jd}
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
}`,Rs=2600,oS=`
attribute vec4 aL; attribute vec4 aK; attribute vec4 aP;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
void main() { vL = aL; vK = aK; vP = aP; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,lS=`
uniform float uTime;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
${Jd}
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
}`,kg=1600,cS=.3086,uS=`
uniform vec4 uRect;
attribute vec4 iC; attribute vec4 iW;
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { vUv = position.xy; vW = iW; vKind = iC.w;
  vec2 b = iC.xy + position.xy * iC.z * 1.5;
  gl_Position = vec4((b - uRect.xy) / uRect.zw * 2.0 - 1.0, 0.0, 1.0); }`,hS=`
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { float f = max(0.0, 1.0 - dot(vUv, vUv)); f *= f * vW.x;
  gl_FragColor = vKind < 0.5 ? vec4(f, 0.0, f * vW.y, f * vW.z) : vec4(0.0, f, 0.0, 0.0); }`,fS=`
uniform vec4 uBox;
varying vec3 vW;
void main() { vW = vec3(uBox.x + position.x * uBox.z, 0.09, uBox.y + position.y * uBox.w); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,dS=`
uniform sampler2D uField; uniform vec4 uRect; uniform float uTime; uniform vec3 uLamp;
varying vec3 vW;
${Jd}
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
}`.replace(/LQT/g,cS.toFixed(4));function Bg(i,e,t,n,s){let r=new st;r.name="fx",e.add(r);let a=s,o=new Ms;o.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let l=["iA","iB","iC","iD"].map(L=>{let G=new Xn(new Float32Array(sh*4),4);return G.setUsage(Es),o.setAttribute(L,G),G});o.instanceCount=0;let c=new vt(Object.assign({uniforms:{uTime:a},vertexShader:rS,fragmentShader:aS,side:Ot},Yd)),u=new pe(o,c);u.frustumCulled=!1,u.renderOrder=6,u.name="fx:quads";let h=c,f=new pe(new Ms,h);f.frustumCulled=!1,f.renderOrder=-.4,f.name="fx:flats",f.geometry.setAttribute("position",o.attributes.position),f.geometry.setIndex(o.index);let d=["iA","iB","iC","iD"].map(L=>{let G=new Xn(new Float32Array(sh*4),4);return G.setUsage(Es),f.geometry.setAttribute(L,G),G});f.geometry.instanceCount=0;let g=new pt,b=new Float32Array(Rs*4*3),p=new Float32Array(Rs*4*4),m=new Float32Array(Rs*4*4),v=new Float32Array(Rs*4*4),_=[["position",b,3],["aL",p,4],["aK",m,4],["aP",v,4]].map(([L,G,le])=>{let ie=new Xe(G,le);return ie.setUsage(Es),g.setAttribute(L,ie),ie}),x=Rs*4>65535?new Uint32Array(Rs*6):new Uint16Array(Rs*6);for(let L=0;L<Rs;L++){let G=L*4,le=L*6;x[le]=G,x[le+1]=G+1,x[le+2]=G+2,x[le+3]=G+1,x[le+4]=G+3,x[le+5]=G+2}g.setIndex(new Xe(x,1)),g.setDrawRange(0,0);let M=new vt(Object.assign({uniforms:{uTime:a},vertexShader:oS,fragmentShader:lS,side:Ot},Yd)),S=new pe(g,M);S.frustumCulled=!1,S.renderOrder=5,S.name="fx:ribbons";let y=new pt,w=new Float32Array(600*4*3),I=new Float32Array(600*16),T=new Float32Array(600*16),D=new Float32Array(600*16),O=[["position",w,3],["aL",I,4],["aK",T,4],["aP",D,4]].map(([L,G,le])=>{let ie=new Xe(G,le);return ie.setUsage(Es),y.setAttribute(L,ie),ie});y.setIndex(new Xe(x.slice(0,600*6),1)),y.setDrawRange(0,0);let F=new pe(y,M);F.frustumCulled=!1,F.renderOrder=-.45,F.name="fx:spill";let E=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),U=new pn(320,640,{type:E?Ln:zn,depthBuffer:!1,stencilBuffer:!1,magFilter:bt,minFilter:bt,generateMipmaps:!1,wrapS:hn,wrapT:hn}),W=new Ms;W.setAttribute("position",o.attributes.position),W.setIndex(o.index);let k=["iC","iW"].map(L=>{let G=new Xn(new Float32Array(kg*4),4);return G.setUsage(Es),W.setAttribute(L,G),G});W.instanceCount=0;let q={value:new lt(0,0,1,1)},B=new vt({uniforms:{uRect:q},vertexShader:uS,fragmentShader:hS,depthTest:!1,depthWrite:!1,transparent:!0,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:zt,blendSrcAlpha:zt,blendDstAlpha:zt}),V=new pe(W,B);V.frustumCulled=!1;let ne=new ln;ne.add(V);let z=new pt;z.setAttribute("position",new Xe(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),z.setIndex([0,2,1,0,3,2]);let j={value:new lt(0,0,1,1)},H=new vt(Object.assign({uniforms:{uField:{value:U.texture},uRect:q,uBox:j,uTime:a,uLamp:n},vertexShader:fS,fragmentShader:dS},Yd));H.side=Ot;let Z=new pe(z,H);Z.frustumCulled=!1,Z.renderOrder=-.5,Z.name="fx:liquid",r.add(Z,F,f,S,u);for(let L of r.children)L.visible=!1;let ee=new C,ye=new C,Q=new C,X=new C,ve=new C,Ae=new C,Ie=new C,Ee=new C,re=new C(0,1,0),Se=0,ge=0;function _e(L,G,le,ie,xe,oe,Re,R,A){if(G<2)return;let Y=ie?w:b,J=ie?I:p,ce=ie?T:m,me=ie?D:v,Le=ie?600:Rs,ue=0;for(let K=1;K<G;K++)ue+=Math.hypot(L[K*3]-L[K*3-3],L[K*3+1]-L[K*3-2],L[K*3+2]-L[K*3-1]);if(ue<.001)return;let se=0,he=null,N=null,ae=0;for(let K=0;K<G;K++){Ie.set(L[K*3],L[K*3+1],L[K*3+2]);let Pe=Math.max(0,K-1),Te=Math.min(G-1,K+1);ye.set(L[Pe*3],L[Pe*3+1],L[Pe*3+2]),Q.set(L[Te*3],L[Te*3+1],L[Te*3+2]),X.subVectors(Q,ye).normalize(),Ae.copy(ie?re:Ee.subVectors(ee,Ie).normalize()),ve.crossVectors(X,Ae),ve.lengthSq()<1e-8&&ve.set(1,0,0),ve.normalize();let De=1;if(K>0&&K<G-1){Ee.set(L[K*3]-ye.x,L[K*3+1]-ye.y,L[K*3+2]-ye.z).normalize();let it=Ee.cross(Ae).normalize();De=1/Math.max(.35,Math.abs(it.dot(ve)))}K>0&&(se+=Math.hypot(L[K*3]-L[K*3-3],L[K*3+1]-L[K*3-2],L[K*3+2]-L[K*3-1]));let Be=se;K===0&&(Ie.addScaledVector(X,-le),Be=-le),K===G-1&&(Ie.addScaledVector(X,le),Be=ue+le);let ot=Ie.x-ve.x*le*De,Oe=Ie.y-ve.y*le*De,Ne=Ie.z-ve.z*le*De,Ce=Ie.x+ve.x*le*De,we=Ie.y+ve.y*le*De,He=Ie.z+ve.z*le*De;if(K>0){let it=ie?ge:Se;if(it>=Le)return;let ht=it*4,kt=(Gt,Rn,ss,ur,fi,Us)=>{Y[(ht+Gt)*3]=Rn,Y[(ht+Gt)*3+1]=ss,Y[(ht+Gt)*3+2]=ur,J.set([fi,Us,ue,le],(ht+Gt)*4),ce.set([xe,oe[0],oe[1],oe[2]],(ht+Gt)*4),me.set([Re,R,A,0],(ht+Gt)*4)};kt(0,he[0],he[1],he[2],ae,-le),kt(1,N[0],N[1],N[2],ae,le),kt(2,ot,Oe,Ne,Be,-le),kt(3,Ce,we,He,Be,le),ie?ge++:Se++}he=[ot,Oe,Ne],N=[Ce,we,He],ae=Be}}let fe=new Float32Array(210);function qe(L,G,le,ie,xe,oe){xe[oe*3]=L[0],xe[oe*3+1]=L[1],xe[oe*3+2]=L[2];let Re=1<<ie;for(let R=1;R<=Re;R++){let A=R/Re;xe[(oe+R)*3]=L[0]+(G[0]-L[0])*A,xe[(oe+R)*3+1]=L[1]+(G[1]-L[1])*A,xe[(oe+R)*3+2]=L[2]+(G[2]-L[2])*A}for(let R=Re;R>1;R>>=1)for(let A=R/2;A<Re;A+=R){let Y=A-R/2,J=A+R/2,ce=Math.hypot(xe[(oe+J)*3]-xe[(oe+Y)*3],xe[(oe+J)*3+1]-xe[(oe+Y)*3+1],xe[(oe+J)*3+2]-xe[(oe+Y)*3+2]);for(let me=0;me<3;me++)xe[(oe+A)*3+me]=(xe[(oe+Y)*3+me]+xe[(oe+J)*3+me])/2+(Math.random()*2-1)*ce*le*(me===1?.5:1)}return Re+1}function ke(L){let G=[L.a[0],L.a[2],L.a[1]],le=[L.b[0],L.b[2],L.b[1]],ie=Math.hypot(le[0]-G[0],le[1]-G[1],le[2]-G[2]);if(ie<.5)return;let xe=ie>60?5:ie>25?4:ie>8?3:2,oe=qe(G,le,.34,xe,fe,0),Re=L.w||1,R=L.c,A=L.a2==null?1:L.a2;_e(fe,oe,2.2+Re*1.9,!1,ih.bolt,R,A,0,L.seed||0);let Y=Math.random()<(L.fork==null?.6:L.fork)*Math.min(1,ie/30)?1+(Math.random()<.4?1:0):0;for(let J=0;J<Y;J++){let ce=1+Math.floor(Math.random()*(oe-2)),me=[fe[ce*3],fe[ce*3+1],fe[ce*3+2]],Le=ie*(.2+Math.random()*.25),ue=le[0]-G[0],se=le[2]-G[2],he=Math.atan2(se,ue)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6),N=[me[0]+Math.cos(he)*Le,Math.max(.3,me[1]+(Math.random()-.5)*Le*.4),me[2]+Math.sin(he)*Le],ae=new Float32Array(60),K=qe(me,N,.38,Math.max(2,xe-2),ae,0);_e(ae,K,1.6+Re*1.2,!1,ih.bolt,R,A*.7,0,(L.seed||0)+J+1)}}let je=new Float32Array(192);function Ye(L,G){Se=0,ge=0,ee.setFromMatrixPosition(t.matrixWorld);let le=0,ie=0,xe=L&&L.q,oe=L&&L.nq||0,[Re,R,A,Y]=l.map(he=>he.array),[J,ce,me,Le]=d.map(he=>he.array);for(let he=0;he<oe;he++){let N=he*iS,ae=xe[N+8]>19.5;if(ae?ie>=sh:le>=sh)continue;let K=(ae?ie++:le++)*4,Pe=ae?J:Re,Te=ae?ce:R,De=ae?me:A,Be=ae?Le:Y;Pe[K]=xe[N],Pe[K+1]=xe[N+2]+(ae?.12:0),Pe[K+2]=xe[N+1],Pe[K+3]=xe[N+3],Te[K]=xe[N+4],Te[K+1]=xe[N+5],Te[K+2]=xe[N+6],Te[K+3]=xe[N+7],De[K]=xe[N+8],De[K+1]=xe[N+9],De[K+2]=xe[N+10],De[K+3]=xe[N+11],Be[K]=xe[N+12],Be[K+1]=xe[N+14],Be[K+2]=xe[N+13],Be[K+3]=xe[N+15]}for(let[he,N,ae]of[[l,le,o],[d,ie,f.geometry]])if(ae.instanceCount=N,N)for(let K of he)K.clearUpdateRanges(),K.addUpdateRange(0,N*4),K.needsUpdate=!0;u.visible=le>0,f.visible=ie>0;for(let he of L&&L.rb||[]){let N=he.pts.length/3|0,ae=0;for(let K=0;K<N&&ae<64;K++){let Pe=he.pts[K*3],Te=he.pts[K*3+2]+(he.k===ih.spill?.14:0),De=he.pts[K*3+1];ae&&Math.abs(Pe-je[ae*3-3])+Math.abs(Te-je[ae*3-2])+Math.abs(De-je[ae*3-1])<.05||(je[ae*3]=Pe,je[ae*3+1]=Te,je[ae*3+2]=De,ae++)}_e(je,ae,he.w,he.k===ih.spill,he.k,he.c,he.a==null?1:he.a,he.heat||0,he.seed||0)}for(let he of L&&L.bolts||[])ke(he);for(let[he,N,ae,K]of[[_,Se,g,S],[O,ge,y,F]])if(ae.setDrawRange(0,N*6),K.visible=N>0,N)for(let Pe of he)Pe.clearUpdateRanges(),Pe.addUpdateRange(0,N*4*Pe.itemSize),Pe.needsUpdate=!0;let ue=L&&L.lq,se=L?Math.min(kg,L.nl||0):0;if(Z.visible=se>0,se){let[he,N]=k.map(Ne=>Ne.array),ae=1/0,K=1/0,Pe=-1/0,Te=-1/0;for(let Ne=0;Ne<se;Ne++){let Ce=Ne*sS,we=Ne*4,He=ue[Ce+2],it=ue[Ce+3]>.5?2.2:1.6;he[we]=ue[Ce],he[we+1]=ue[Ce+1],he[we+2]=He,he[we+3]=ue[Ce+3],N[we]=ue[Ce+4],N[we+1]=ue[Ce+5],N[we+2]=ue[Ce+6],N[we+3]=ue[Ce+7],ae=Math.min(ae,ue[Ce]-He*it),Pe=Math.max(Pe,ue[Ce]+He*it),K=Math.min(K,ue[Ce+1]-He*it),Te=Math.max(Te,ue[Ce+1]+He*it)}W.instanceCount=se;for(let Ne of k)Ne.clearUpdateRanges(),Ne.addUpdateRange(0,se*4),Ne.needsUpdate=!0;q.value.set(G.x,G.y,G.w,G.h);let De=Math.round(ct(G.w/1.25,64,512)),Be=Math.round(ct(G.h/1.25,64,1024));(U.width!==De||U.height!==Be)&&U.setSize(De,Be);let ot=i.getRenderTarget(),Oe=i.autoClear;i.setRenderTarget(U),i.autoClear=!0,i.render(ne,t),i.setRenderTarget(ot),i.autoClear=Oe,j.value.set(Math.max(G.x,ae),Math.max(G.y,K),Math.min(G.x+G.w,Pe)-Math.max(G.x,ae),Math.min(G.y+G.h,Te)-Math.max(G.y,K)),(j.value.z<=0||j.value.w<=0)&&(Z.visible=!1)}return{quads:le,flats:ie,ribbons:Se,spill:ge,liquids:se}}let ct=(L,G,le)=>L<G?G:L>le?le:L;async function $(L){for(let G of r.children)G.visible=!0;o.instanceCount=1,f.geometry.instanceCount=1,W.instanceCount=1,g.setDrawRange(0,6),y.setDrawRange(0,6);try{i.compile(ne,t),await i.compileAsync(r,t,e);let G=i.getRenderTarget();i.setRenderTarget(U),i.render(ne,t),i.setRenderTarget(G),L&&await L()}catch{}o.instanceCount=0,f.geometry.instanceCount=0,W.instanceCount=0,g.setDrawRange(0,0),y.setDrawRange(0,0);for(let G of r.children)G.visible=!1}return{draw:Ye,warm:$,group:r,half:E}}var Ut={duty:.56,lift:8,reach:19,ease:9,pace:[1.9,1.85,70],spring:13,turn:11,tilt:15},zg=[[0,66,7],[-9,57,9],[9,57,9],[-19,50,13],[19,50,13],[-12,36,6],[12,36,6],[0,22,5],[-14,14,6],[14,14,6],[0,-2,5],[-14,-14,6],[14,-14,6],[-30,42,13],[30,42,13],[-33,5,13],[33,5,13],[-36,-26,15],[32,-24,15]],Gg=[[0,-34,2],[-21,-52,5],[21,-52,5],[0,-58,0],[0,-84,9]],pS=[[0,33,-15],[-6,33,-15],[6,33,-15],[-12,31,-14],[12,31,-14],[-13,17,-12],[13,17,-12]],mS=[[0,-4],[0,-4],[1,0],[1,0],[0,3],[-3,9.5]],gS=9,bS=1/60,Vg=i=>i-Math.round(i/(2*Math.PI))*2*Math.PI,Ii=(i,e,t)=>Math.min(t,Math.max(e,i)),wn=Array.from({length:12},()=>new Ze),Gr=Array.from({length:8},()=>new C),rh=new mn,Br=new Ze,Zd=new Ze,ah=new Lt,cR=new Lt,xS=new C,vS=new C,Dn=new C,oh=new C,Ya=new C,Hg=new C,yS=new C;function Wg(i,e,t,n){let s=Math.atan2(t.y-e.y,t.x-e.x),r=Math.cos(s),a=Math.sin(s),o=n.H.set(e.x+i.coxa*Math.cos(i.tilt)*r,e.y+i.coxa*Math.cos(i.tilt)*a,e.z+i.coxa*Math.sin(i.tilt)),l=(t.x-o.x)*r+(t.y-o.y)*a,c=t.z-o.z,u=Math.min(Math.max(Math.hypot(l,c),Math.abs(i.femur-i.tibia)+.01),i.femur+i.tibia-.01),h=Math.atan2(c,l)+Math.acos(Math.max(-1,Math.min(1,(i.femur*i.femur+u*u-i.tibia*i.tibia)/(2*i.femur*u)))),f=n.K.set(o.x+i.femur*Math.cos(h)*r,o.y+i.femur*Math.cos(h)*a,o.z+i.femur*Math.sin(h));return n.psi=s,n.a0=i.tilt,n.a1=h,n.a2=Math.atan2(t.z-f.z,(t.x-f.x)*r+(t.y-f.y)*a),n}function Ja(i,e,t,n){return wn[11].makeRotationY(-n),i.makeRotationZ(t).multiply(wn[11]).setPosition(e.x,e.y,e.z)}function zr(i,e){return Gr[5].set(e[0],e[1],e[2]).applyMatrix4(i.setPosition(0,0,0)),i.setPosition(e[0]-Gr[5].x,e[1]-Gr[5].y,e[2]-Gr[5].z)}function _S(i){if(i.rest)return i;let e={H:new C,K:new C};return i.rest=i.legs.map(t=>{let n={coxa:t.coxa??i.coxa,tilt:t.tilt??i.tilt,femur:t.femur??i.femur,tibia:t.tibia??i.tibia},s=new C(...t.socket),r=new C(...t.foot),a=Wg(n,s,r,e),o=[Ja(new Ze,s,a.psi,a.a0),Ja(new Ze,a.H,a.psi,a.a1),Ja(new Ze,a.K,a.psi,a.a2)].map(c=>c.invert()),l=t.side==="R"?1:0;return{P:n,S:s,F:r,inv:o,sx:l?1:-1,pair:t.pair,off:(t.pair+l)%2*.5+(2-t.pair)*.012,k:i.legs.indexOf(t)}}),i.rest.forEach(t=>{t.near=i.rest.filter(n=>n!==t&&(n.pair===t.pair||n.sx===t.sx&&Math.abs(n.pair-t.pair)===1)).map(n=>n.k)}),i.lift=i.gait&&i.gait.lift||Ut.lift,i.reach=i.gait&&i.gait.reach||Ut.reach,i}function $d(i,e,t,n,s,r){let a=e+"V",o=e+"T",l=e+"U";if(i[o]==null){i[e]=i[o]=t,i[a]=i[l]=0;return}if(!(n>0)){t!==i[o]&&(i[o]=t);return}let c=(t-i[o])/n;Math.abs(c)>r&&(c=i[l]);let u=i[e]-(t-c*n),h=i[a]-c+s*u,f=Math.exp(-s*n);i[e]=t+(u+h*n)*f,i[a]=c+(i[a]-c-s*h*n)*f,i[o]=t,i[l]=c}function Pl(i,e,t,n,s){let r=e+"V";if(i[e]==null){i[e]=t,i[r]=0;return}let a=i[e]-t,o=i[r]+s*a,l=Math.exp(-s*n);i[e]=t+(a+o*n)*l,i[r]=(i[r]-s*o*n)*l}function qg({time:i,setBone:e,rig:t,ground:n}){let s=h=>({t:null,ph:0,w:0,air:0,eat:0,nod:0,hy:0,roll:0,lunge:0,sa:0,sav:0,go:0,dip:0,dipV:0,up:0,vz:0,sol:{H:new C,K:new C},foot:h.rest.map(f=>f.F.clone()),tips:h.rest.map(()=>new C),down:h.rest.map(()=>!0),at:h.rest.map(()=>new C),from:h.rest.map(()=>new C),to:h.rest.map(()=>new C),sw:h.rest.map(()=>!1),q:h.rest.map(()=>0),base:0}),r=(h,f,d)=>Math.max(d,n.at(h,f)),a=(h,f,d)=>Math.max(d,n.soft(h,f));function o(h,f,d,g,b,p,m,v){for(let _=0;_<7;_++){let x=_*.13,M=f.x+(g.x-f.x)*x,S=f.y+(g.y-f.y)*x*.3,y=f.z+(g.z-f.z)*x,w=-7,I=null;if(S-w*d.y<r(M-w*d.x,y-w*d.z,b))I=w;else for(let T=w+1.5;T<=9;T+=1.5)if(S-T*d.y<r(M-T*d.x,y-T*d.z,b)){let D=T-1.5,O=T;for(let F=0;F<4;F++){let E=(D+O)/2;S-E*d.y<r(M-E*d.x,y-E*d.z,b)?O=E:D=E}I=O;break}if(I!=null){h.set(M-I*d.x,S-I*d.y,y-I*d.z);let T=r(h.x,h.z,b);if((I===w||h.y<T&&T-h.y<1.2)&&(h.y=T),_===6||h.distanceTo(f)<13&&c(p,yS.set(h.x-m,h.y,h.z-v))<1)return!0}}return h.set(f.x,r(f.x,f.z,b),f.z),!1}function l(h,f,d,g,b,p){let m=g.sc?g.sc[2]:g.s||1,v=g.z||0,_=!!d.air&&v>0,x=f.fxT!=null&&Math.hypot(g.x-f.fxT,g.y-f.fyT)>45&&!(b>0&&Math.hypot(g.x-f.fxT,g.y-f.fyT)/b<160);if(f.fxT==null||x||d.snap){for(let Ee of["fx","fy","yaw","z","pit","rol","tip"])f[Ee]=f[Ee+"T"]=null;f.far=!0}let M=g.yaw||0;f.yawT!=null&&(M=f.yawT+Vg(M-f.yawT)),d.air?(f.fx=f.fxT=g.x,f.fy=f.fyT=g.y,f.yaw=f.yawT=M,f.fxV=f.fyV=f.yawV=f.fxU=f.fyU=f.yawU=0):($d(f,"fx",g.x,b,Ut.spring,190),$d(f,"fy",g.y,b,Ut.spring,190),$d(f,"yaw",M,b,Ut.turn,9));let S=f.fx,y=f.fy,w=Math.cos(f.yaw),I=Math.sin(f.yaw),T=46*m,D=34*m,O=34*m,F=Math.max(.35,Math.cos(f.pit||0)),E=Ii((f.fxV||0)*I-(f.fyV||0)*w,0,80)*.08,U=!_&&n.any,W=(Ee,re)=>U?a(S+I*Ee+w*re,y-w*Ee+I*re,v):v,k=W(0,0),q=Ee=>Math.max(Ee,k-gS),B=q(W(T*F+E,0)),V=q(W(-D*F,0)),ne=q(W(0,-O)),z=q(W(0,O)),j=U?Math.max(V+(B-V)*D/(T+D),k*.8+.1*(ne+z)):v;Pl(f,"pit",U?Math.asin(Ii((B-V)/(T+D),-.86,.86)):0,b,Ut.tilt),Pl(f,"rol",U?Math.asin(Ii((ne-z)/(2*O),-.34,.34)):0,b,Ut.tilt);let H=f.z;f.z==null||_||v>0&&d.air?(f.z=j,f.zV=0,f.fall=!1):f.fall||j<f.z-5?(f.fall=!0,f.zV=Math.min(0,f.zV)-620*b,f.z+=f.zV*b,f.z<=j+.2&&(f.z=j,f.fall=!1,f.dipV-=Math.min(70,-f.zV*.45),f.zV=0)):Pl(f,"z",j,b,Ut.tilt),f.dipV+=(-260*f.dip-20*f.dipV)*b,f.dip+=f.dipV*b;let Z=0,ee=f.sac||1,ye=9.5*Math.max(0,f.lunge),Q=Ee=>ah.setFromEuler(rh.set(Ee,-f.yaw,-f.rol,"YXZ")),X=(Ee,re,Se)=>(Dn.set(Ee[0]*m*re,Ee[2]*m,-(p.ped[1]*(1-re)+(Ee[1]+(Ee[1]>50?ye:0))*re)*m).applyQuaternion(ah),r(S+Dn.x,y+Dn.z,v)-(f.z+Se+Dn.y));if(U){Q(f.pit);let Ee=0,re=0;for(let Se of zg)Se[1]>40&&(Ee=Math.max(Ee,X(Se,1,0)));for(let Se of Gg)re=Math.max(re,X(Se,ee,0));Pl(f,"tip",Ii((Math.min(Ee,22)-Math.min(re,22))/(95*m),-.45,.6),b,Ut.tilt*1.3)}else Pl(f,"tip",0,b,Ut.tilt);if(Q(Ii(f.pit+f.tip,-.75,1.12)),U){for(let Ee of zg)Z=Math.max(Z,X(Ee,1,0));for(let Ee of Gg)Z=Math.max(Z,X(Ee,ee,0));Z=Math.min(Z,24)}f.up=d.snap||f.far?Z:Z>f.up?f.up+(Z-f.up)*(1-Math.exp(-b*45)):f.up+(Z-f.up)*(1-Math.exp(-b*9)),f.up<Z-1&&(f.up=Z-1);let ve=h.hold,Ae=d.jit||[0,0];ve.position.set(S+Ae[0],f.z+f.up+f.dip,y+Ae[1]),ve.quaternion.copy(ah),g.sc?ve.scale.set(g.sc[0],g.sc[1],g.sc[2]):ve.scale.setScalar(m),Br.compose(ve.position,ve.quaternion,ve.scale).multiply(wn[10].set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)),Zd.copy(Br).invert();let Ie=d.nod||0;if(U){let Ee=f.eat,re=.1*Ee+.17*Math.max(0,f.lunge),Se=p.neck,ge=-.75;for(let _e=-.75;_e<.76;_e+=.125){let fe=_e+re,qe=Se[1]+33*Math.cos(fe)-15*Math.sin(fe)+ye,ke=Se[2]-15*Math.cos(fe)-33*Math.sin(fe),je=!1;for(let Ye=-11;Ye<12&&!je;Ye+=5.5)Dn.set(Ye,qe,ke).applyMatrix4(Br),je=r(Dn.x,Dn.z,v)>Dn.y;if(je)break;ge=_e}Ie=Ee>.05&&ge<.7?ge+.06:Math.min(Ie,ge)}return f.nodT=Ie,f.base=v,f.s=m,f.ground=j,H}let c=(h,f)=>{Ya.copy(f).applyMatrix4(Zd);let d=Math.hypot(Ya.x-h.S.x,Ya.y-h.S.y)-h.P.coxa*Math.cos(h.P.tilt);return Math.hypot(d,Ya.z-h.S.z)/(h.P.femur+h.P.tibia)};function u(h,f,d,g){let b=h.s,p=h.base,m=xS.set(0,1,0).applyQuaternion(ah),v=h.fxV||0,_=h.fyV||0,x=Math.hypot(v,_),M=Math.abs(h.yawV||0)*9,S=x+M+Math.abs(h.zV||0)*.4,y=S>5,w=Ut.pace[0]+Ut.pace[1]*Math.min(1.25,S/Ut.pace[2]),I=y?w*d:0;h.ph=(h.ph+I)%1,h.go+=((y?1:0)-h.go)*(1-Math.exp(-d*12)),h.pace=w;let T=h.eat,D=x>.1?Math.min(x/w,25):0,O=-1,F=0;g.rest.forEach((E,U)=>{let W=mS[U],k=h.go,q=oh.set(E.F.x+E.sx*(W[0]*k+3*T),E.F.y+W[1]*k+(E.pair===0?6*T:0),0).applyMatrix4(Br),B=((h.ph-E.off)%1+1)%1,V=h.at[U],ne=q.x,z=q.z;if(h.far){h.sw[U]=!1,Ya.copy(E.S).applyMatrix4(Br),o(V,q.addScaledVector(vS.set(v,0,_),x>.1?D/x*(B<Ut.duty?Ut.duty/2-B:0):0),m,Hg.copy(Ya),p,E,q.x-ne,q.z-z);return}let j=r(V.x,V.z,p),H=!h.sw[U]&&V.y>j+5;!h.sw[U]&&V.y>j?V.y=Math.max(j,V.y-70*d):!h.sw[U]&&j>V.y+.5&&j<V.y+4&&(V.y=j);let Z=V.distanceTo(q),ee=Z>(h.fall?4:9.5)||!h.sw[U]&&c(E,V)>1.005-.1*Math.min(1,Math.abs(h.yawV||0)/3),ye=y&&(B>=Ut.duty&&B<Ut.duty+2*I||ee&&B>Ut.duty-.12&&B<Ut.duty);if(h.sw[U]||(ye||H||ee&&(h.fall||E.near.every(Q=>!h.sw[Q])||(Z>13||c(E,V)>1.08)&&h.sw.filter(Boolean).length<(h.eat>.3||h.zV>8?4:3))?(h.sw[U]=!0,h.q[U]=ye?Ii((B-Ut.duty)/(1-Ut.duty),0,.5):0,h.own=h.own||[],h.own[U]=!ye,h.from[U].copy(V),h.to[U].copy(V)):!y&&Z>1.4&&Z>F&&E.near.every(Q=>!h.sw[Q])&&(O=U,F=Z)),h.sw[U]){h.q[U]+=y&&!h.own[U]?I/(1-Ut.duty):d*(h.fall||h.eat>.3?8:6);let Q=Math.min(1,h.q[U]),X=y?(1-Q)*(h.own[U]?.15:(1-Ut.duty)/w)+Ut.duty/2/w:0,ve=Ii((h.yawV||0)*X,-.55,.55),Ae=q.x-h.fx,Ie=q.z-h.fy;Dn.set(q.x+v*X-Ie*ve,q.y,q.z+_*X+Ae*ve),o(oh,Dn,m,Hg.copy(E.S).applyMatrix4(Br),p,E,Dn.x-ne,Dn.z-z),(Q<.85||oh.distanceTo(h.to[U])>6)&&h.to[U].lerp(oh,Q<.05?1:1-Math.exp(-d*28));let Ee=Q*Q*(3-2*Q),re=Math.sin(Math.PI*Q),Se=h.to[U],ge=h.from[U],_e=Ut.lift*b*Math.pow(re,.85)+.12*Math.abs(Se.y-ge.y)*re;V.lerpVectors(ge,Se,Ee).addScaledVector(m,_e);let fe=r(V.x,V.z,p);if(V.y<fe+.6*re&&(V.y=fe+.6*re),Q>=1){h.sw[U]=!1,V.copy(Se);let qe=r(V.x,V.z,p);V.y<qe&&(V.y=qe)}}else if(h.eat>.05&&c(E,V)>1.1){V.lerp(Dn.set(ne,V.y,z),1-Math.exp(-d*16));let Q=r(V.x,V.z,p);V.y=Q>V.y?Q:Math.max(Q,V.y-90*d)}h.down[U]=!h.sw[U]}),O>=0&&(h.sw[O]=!0,h.q[O]=0,h.own=h.own||[],h.own[O]=!0,h.from[O].copy(h.at[O]),h.to[O].copy(h.at[O])),h.far=!1}return function(f,d,g){let b=_S(t()),p=f.bones,m=d.time!=null?d.time:i.value,v=d.clock!=null?d.clock:m,_=d.seed||0,x=f.cs||(f.cs=s(b)),M=x.t==null?0:Ii(v-x.t,0,.1);v-x.t>.45&&(x.fxT=null),x.t=v;let S=!g||!!d.snap,y=d.snap?1:1-Math.exp(-M*Ut.ease),w=d.walk!=null&&!d.air;x.w+=((w?1:0)-x.w)*y,x.air+=((d.air?1:0)-x.air)*(d.snap?1:1-Math.exp(-M*16));let I=(d.chew||0)>0||(d.nod||0)>.2;if(x.eat+=((I?1:0)-x.eat)*y,x.hy+=((d.yaw||0)-x.hy)*y,x.roll+=((d.roll||0)-x.roll)*y,x.lunge+=((d.lunge||0)-x.lunge)*(d.snap?1:1-Math.exp(-M*34)),S)x.ph=d.walk||0,x.go=x.w,g&&(f.hold.rotation.y=-(g.yaw||0));else{x.air>.5&&!d.air&&(x.far=!0);let ge=Math.max(1,Math.ceil(M/bS-.01)),_e=x.was,fe=_e&&!d.air&&!x.far&&Math.hypot(g.x-_e.x,g.y-_e.y)<45?_e:null;for(let qe=1;qe<=ge;qe++){let ke=qe/ge,je=qe<ge&&fe?Object.assign(x.mid||(x.mid={}),g,{x:fe.x+(g.x-fe.x)*ke,y:fe.y+(g.y-fe.y)*ke,yaw:fe.yaw+Vg((g.yaw||0)-fe.yaw)*ke}):g;l(f,x,d,je,M/ge,b),u(x,d,M/ge,b)}x.was=Object.assign(_e||{},{x:g.x,y:g.y,yaw:g.yaw||0})}{let ge=S?d.nod||0:x.nodT||0;x.nod+=(ge-x.nod)*(d.snap?1:1-Math.exp(-M*(ge<x.nod?34:12))),!S&&n.any&&x.nod>ge+.07&&(x.nod=ge+.07)}let T=x.go*(1-x.air),D=x.air,O=x.eat,F=x.ph*2*Math.PI,E=m,U=x.lunge,W=Ii(((d.swell||1)-1)/.85,0,1),k=Math.sin(E*(2.1+2.6*W)+_*3.7),q=T*(.55*Math.cos(2*F+.4)-3.4)+(1-T)*.35*k+D*2.5*Math.sin(v*9+_),B=zr(wn[0].makeRotationFromEuler(rh.set(-.1*O-.05*U+T*.012*Math.sin(2*F),T*.035*Math.sin(F)+D*.12*Math.sin(v*7+_),T*.032*Math.sin(F+1.2),"ZXY")),b.body);B.elements[12]+=T*1.1*Math.sin(F+.5),B.elements[13]+=5*U,B.elements[14]+=q-1.5*O,e(p,"body",B);let V=Ii(.06*(x.yawV||0),-.35,.35)*(1-D),ne=wn[1],z=()=>{ne.copy(B).multiply(zr(wn[2].makeRotationFromEuler(rh.set(-x.nod-.12*U,-x.roll,-x.hy-V-T*.03*Math.sin(F+1.2),"ZXY")),b.neck)),U&&ne.multiply(wn[2].makeTranslation(0,4.5*U,-1.5*U))};if(z(),!S&&!d.air&&n.any&&M>0)for(let ge=0,_e=b.neck;ge<4;ge++){let fe=0;for(let[qe,ke,je]of pS)Dn.set(_e[0]+qe,_e[1]+ke,_e[2]+je).applyMatrix4(ne).applyMatrix4(Br),fe=Math.max(fe,r(Dn.x,Dn.z,x.base)-Dn.y);if(fe<1)break;x.nod=Math.max(-.9,x.nod-Math.min(.2,(fe-.8)/(36*x.s))),z()}e(p,"head",ne);let j=Math.max(d.chew||0,.7*Math.pow(Math.max(0,Math.sin(v*2.3+_*5.1)),14));for(let[ge,_e]of[["JL",-1],["JR",1]]){let fe=b.jaw,qe=_e*(.3*j-.12);e(p,ge,wn[3].copy(ne).multiply(zr(wn[4].makeRotationZ(qe),[_e*fe[0],fe[1],fe[2]])))}if(!S&&M>0){let ge=Ii(.085*(x.yawV||0),-.4,.4)*(1-D);for(let _e=0,fe=Math.ceil(M/.009),qe=M/fe;_e<fe;_e++)x.sav+=(110*(ge-x.sa)-11*x.sav)*qe,x.sa+=x.sav*qe}let H=x.sa+T*-.05*Math.sin(F-.7)+(1-T)*.025*Math.sin(v*1.1+_)+D*.15*Math.sin(v*6+_+1),Z=wn[5].copy(B).multiply(zr(wn[6].makeRotationFromEuler(rh.set(T*.02*Math.cos(2*F-.8)-.04*W+.08*O,0,H,"ZXY")),b.ped)),ee=(1+(b.grow??1)*((d.swell||1)-1))*(1+(.012+.02*W)*k),ye=1+.85*(ee-1);e(p,"sac",wn[7].copy(Z).multiply(zr(wn[8].makeScale(ee,ee,ye),b.ped))),x.sac=ee;let Q=Math.pow(ee,.88),X=Math.pow(ee,.45),ve=Math.pow(ye,.75);for(let ge of b.plates){let _e=ge.c,fe=b.ped[0]+(_e[0]-b.ped[0])*ee,qe=b.ped[1]+(_e[1]-b.ped[1])*ee,ke=b.ped[2]+(_e[2]-b.ped[2])*ye;wn[9].makeScale(Q,X,ve).setPosition(fe-Q*_e[0],qe-X*_e[1],ke-ve*_e[2]),e(p,ge.bone,wn[10].copy(Z).multiply(wn[9]))}let Ae=Gr[0],Ie=Gr[1],Ee=Gr[2],re=x.sol,Se=Math.min(b.reach,(d.stride||60)*.28);b.rest.forEach((ge,_e)=>{let fe=ge.F,qe=ge.pair===0?1:0,ke=v*16+_e*1.9+_;if(S){let ct=((x.ph-ge.off)%1+1)%1,$=(ct-Ut.duty)/(1-Ut.duty),L=x.w;Ie.set(fe.x+ge.sx*O*(qe?5:2),fe.y+O*(qe?7:-1),0),ct<Ut.duty?Ie.y+=L*Se*(1-2*ct/Ut.duty):(Ie.y-=L*Se*Math.cos(Math.PI*$),Ie.z+=L*b.lift*Math.pow(Math.sin(Math.PI*$),.8)),x.down[_e]=ct<Ut.duty}else Ie.copy(x.at[_e]).applyMatrix4(Zd);D>.001&&Ie.lerp(Ee.set(fe.x-ge.sx*10,fe.y+8*Math.sin(ke),8+6*Math.cos(ke)),D),x.foot[_e].copy(Ie),D>=.5&&(x.down[_e]=!1),Ae.copy(ge.S).applyMatrix4(B),Wg(ge.P,Ae,Ie,re);let je=b.legs[_e].bones;e(p,je[0],Ja(wn[3],Ae,re.psi,re.a0).multiply(ge.inv[0])),e(p,je[1],Ja(wn[3],re.H,re.psi,re.a1).multiply(ge.inv[1])),e(p,je[2],Ja(wn[3],re.K,re.psi,re.a2).multiply(ge.inv[2]));let Ye=Math.cos(re.a2);x.tips[_e].set(re.K.x+ge.P.tibia*Ye*Math.cos(re.psi),re.K.y+ge.P.tibia*Ye*Math.sin(re.psi),re.K.z+ge.P.tibia*Math.sin(re.a2))});for(let ge of f.mats)ge.m.userData.fill&&(ge.m.userData.fill.value=W)}}var Za=24,lh=3,jg=.15,Qd=.9,Kg=(i,e)=>.62*Math.sin(47*i+1.4*Math.sin(39*e))*Math.sin(51*e+1.7*Math.sin(33*i))+.38*Math.sin(121*i+2*Math.sin(87*e))*Math.sin(133*e+1.1),wS=`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`,Xg=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},MS=(i,e,t)=>Math.min(1,Math.max(0,2*i-.5+.5*Math.sin(17*e+2*Math.sin(9*t))*Math.sin(21*t+1.3*Math.sin(14*e))+.12*Kg(e,t))),SS=`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;function AS(i,e,t,n,s){if(!e&&!t)return 0;let r=Kg(n,s),a=t>0?1-MS(t,n,s):1;for(let o=0;o<e;o++){let l=i[o],c=Math.hypot(n-l.x,s-l.y);c<l.z*lh&&(a*=(1-l.w*(1-Xg(.4,1,c/l.z+.2*r)))*(1-jg*Math.min(1,2*l.w)*(1-Xg(.2,1,c/l.z/lh+.05*r))))}return 1-a}var ch=`
#define LF_BITES ${Za}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, how much it has been gnawed at all
${wS}${SS}
float lfCut(vec2 p, out float wet) {  // how much of the rock is gone here, and how wet with acid
  float g = lfRag(p), gone = uEat.y > 0.0 ? lfPatch(uEat.y, p) : 0.0, left = 1.0 - gone; wet = 0.8 * gone * (0.7 + 0.3 * g);
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uEat.x) break;
    float d = distance(p, uBite[i].xy) / uBite[i].z;
    if (d > ${lh.toFixed(1)}) continue;
    float q = d + 0.2 * g;
    left *= (1.0 - uBite[i].w * (1.0 - smoothstep(0.4, 1.0, q))) * (1.0 - ${jg.toFixed(3)} * min(1.0, 2.0 * uBite[i].w) * (1.0 - smoothstep(0.2, 1.0, d / ${lh.toFixed(1)} + 0.05 * g)));
    wet = max(wet, uWet[i] * (1.0 - smoothstep(0.75, 1.45, q)));
  }
  return 1.0 - left;
}
`,Yg=()=>({uBite:{value:Array.from({length:Za},()=>new lt)},uWet:{value:new Array(Za).fill(0)},uEat:{value:new lt}});function Jg(i){return i.userData.eat=Yg(),i.onBeforeCompile=function(e){Object.assign(e.uniforms,this.userData.eat),e.vertexShader=`varying vec3 vRock;
`+ch+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),e.fragmentShader=`varying vec3 vRock;
`+ch+`
float lfHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lfFace = 0.0, lfWet = 0.0, lfGone = 0.0, lfLip = 0.0;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (uEat.x + uEat.y > 0.0) {
  lfGone = lfCut(vRock.xz, lfWet);
  if (lfGone > ${Qd.toFixed(2)}) discard;                     // eaten right through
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
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`)},i.customProgramCacheKey=()=>"stone",i}function Zg(i){let e=new js({depthPacking:Wf});return e.side=i.side,e.onBeforeCompile=t=>{Object.assign(t.uniforms,i.userData.eat),t.vertexShader=`varying vec3 vRock;
`+ch+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),t.fragmentShader=`varying vec3 vRock;
`+ch+t.fragmentShader.replace("void main() {",`void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${Qd.toFixed(2)}) discard; }`)},e.customProgramCacheKey=()=>"stone-depth",e}var $g=Yg;function Qg(i,e,t){let n=e.bites,s=n?Math.min(Za,n.length):0,r=e.sc[0],a=e.sc[2];for(let o=0;o<s;o++){let l=n[o];i.uBite.value[o].set(l[0]/r,l[1]/a,l[2]/Math.abs(r),l[3]),i.uWet.value[o]=l[4]||0}i.uEat.value.set(s,e.melt||0,t,1)}var Qs=null;function eb(i){let e=null;if(i.traverse(m=>{m.isMesh&&!e&&(e=m)}),!e)return;let t=e.geometry.attributes.position.array,n=e.geometry.index.array,s=1/86,r=9,a=-9,o=9,l=-9,c=0;for(let m=0;m<t.length;m+=3)r=Math.min(r,t[m]),a=Math.max(a,t[m]),o=Math.min(o,t[m+2]),l=Math.max(l,t[m+2]),c=Math.max(c,t[m+1]);let u=8,h=Math.ceil((a-r)/s)+1+2*u,f=Math.ceil((l-o)/s)+1+2*u;r-=u*s,o-=u*s;let d=new Float32Array(h*f),g=(m,v,_)=>{let x=Math.round((m-r)/s)+h*Math.round((_-o)/s);v>d[x]&&(d[x]=v)};for(let m=0;m<n.length;m+=3){let v=n[m]*3,_=n[m+1]*3,x=n[m+2]*3,M=Math.max(1,Math.ceil(Math.max(Math.hypot(t[v]-t[_],t[v+2]-t[_+2]),Math.hypot(t[v]-t[x],t[v+2]-t[x+2]))/s*1.5));for(let S=0;S<=M;S++)for(let y=0;y<=M-S;y++){let w=M-S-y;g((t[v]*S+t[_]*y+t[x]*w)/M,(t[v+1]*S+t[_+1]*y+t[x+1]*w)/M,(t[v+2]*S+t[_+2]*y+t[x+2]*w)/M)}}let b=d.slice(),p=4;for(let m=0;m<2;m++)for(let[v,_]of[[1,0],[0,1]]){let x=new Float32Array(h*f);for(let M=0;M<f;M++)for(let S=0;S<h;S++){let y=0;for(let w=-p;w<=p;w++){let I=S+w*v,T=M+w*_;I>=0&&T>=0&&I<h&&T<f&&(y+=b[T*h+I])}x[M*h+S]=y/(2*p+1)}b=x}Qs={NX:h,NZ:f,x0:r,z0:o,cell:s,h:d,b,top:c}}var tb=()=>Qs?Qs.top:.339;function TS(i,e,t){let n=Qs,s=(e-n.x0)/n.cell,r=(t-n.z0)/n.cell,a=Math.floor(s),o=Math.floor(r);if(a<0||o<0||a>=n.NX-1||o>=n.NZ-1)return 0;let l=s-a,c=r-o,u=o*n.NX+a;return(i[u]*(1-l)+i[u+1]*l)*(1-c)+(i[u+n.NX]*(1-l)+i[u+n.NX+1]*l)*c}function nb(){let i=[],e=0,t=(n,s,r)=>{let a=0;for(let o=0;o<e;o++){let l=i[o],c=(n-l.x)/l.sx,u=(s-l.y)/l.sz;if(Math.abs(c)>.6||Math.abs(u)>.42)continue;let h=TS(r?Qs.b:Qs.h,c,u);if(!(h<=0)){if(l.n||l.melt){let f=AS(l.B,l.n,l.melt,c,u);h=f>Qd?0:Math.min(h,Qs.top*(1-f))}a=Math.max(a,h*l.sy+l.z)}}return a};return{set(n){if(e=0,!!Qs){for(let s of n)if(s.m==="ridge"){let r=i[e]||(i[e]={B:Array.from({length:Za},()=>new lt)});e++,r.x=s.x,r.y=s.y,r.z=s.z||0,r.sx=s.sc[0],r.sy=s.sc[1],r.sz=s.sc[2],r.melt=s.melt||0,r.n=s.bites?Math.min(Za,s.bites.length):0;for(let a=0;a<r.n;a++){let o=s.bites[a];r.B[a].set(o[0]/r.sx,o[1]/r.sz,o[2]/Math.abs(r.sx),o[3])}}}},at:(n,s)=>e?t(n,s,!1):0,soft:(n,s)=>e?t(n,s,!0):0,get any(){return e>0}}}var Kt={mask:{value:null},lamp:{value:new C(-200,650,300)},board:{value:new Fe(400,800)},k:{value:.7}},ep=`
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
`,tp=`
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  lw = batchingMatrix * lw;
#endif
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  vLfW = (modelMatrix * lw).xyz; }`,ib=new WeakSet;function uh(i){if(!i||!i.isMeshStandardMaterial||ib.has(i))return i;ib.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfMask:Kt.mask,uLfLamp:Kt.lamp,uLfBoard:Kt.board,uLfK:Kt.k}),n.vertexShader=`varying vec3 vLfW;
`+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+tp),n.fragmentShader=ep+n.fragmentShader.replace("#include <opaque_fragment>",`{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t+"|sunlit",i}var sb=i=>i.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(uh)}),np=1.3;gt.tonemapping_fragment.includes("lf_l")||(gt.tonemapping_fragment+=`
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${np.toFixed(2)})); }`);var $a={hemi:{sky:15923199,ground:9076856,k:.72},sun:{col:16774890,k:2.3},env:.85,exposure:1.1},ES=new C,RS=new C,CS=new C;function hh(i,e){let t=e.deg*Math.PI/180,n=Math.sin(t),s=Math.cos(t),r=e.eye,a=i.matrixWorld.makeBasis(ES.set(1,0,0),RS.set(0,n,-s),CS.set(0,s,n)).setPosition(r.x,r.z,r.y);i.matrixWorldInverse.copy(a).invert();let o=Math.hypot(r.x-e.W/2,r.y-e.H/2,r.z),l=o*.2,c=o*3,u=e.F;i.projectionMatrix.makePerspective(-l*e.cx/u,l*(e.cw-e.cx)/u,l*e.cy/u,l*(e.cy-e.ch)/u,l,c),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var rb=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<m.length;++_)v[M++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,M)}function l(m,v,_,x,M,S,y){var w=m.exports.sbrk,I=x+3&-4,T=w(I*M),D=w(S.length),O=new Uint8Array(m.exports.memory.buffer);O.set(S,D);var F=v(T,x,M,D,S.length);if(F==0&&y&&y(T,I,M),_.set(O.subarray(T,T+x*M)),w(T-w(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),M=h.length;M<m;++M)h[M]=d(x);for(var M=m;M<h.length;++M)h[M].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function b(m,v,_,x,M){for(var S=h[0],y=1;y<h.length;++y)h[y].pending<S.pending&&(S=h[y]);return new Promise(function(w,I){var T=new Uint8Array(_),D=++f;S.pending+=m,S.requests[D]={resolve:w,reject:I},S.object.postMessage({id:D,count:m,size:v,source:T,mode:x,filter:M},[T.buffer])})}function p(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,_,x,M){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,x,r.exports[c[M]])},decodeIndexBuffer:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,x)},decodeIndexSequence:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,x)},decodeGltfBuffer:function(m,v,_,x,M,S){l(r,r.exports[u[M]],m,v,_,x,r.exports[c[S]])},decodeGltfBufferAsync:function(m,v,_,x,M){return h.length>0?b(m,v,_,u[x],c[M]):a.then(function(){var S=new Uint8Array(m*v);return l(r,r.exports[u[x]],S,m,v,_,r.exports[c[M]]),S})}}})();var ip=Math.PI/180;function PS(i){let e=atob(String(i).replace(/^data:[^,]*,/,"")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var fh=null;function IS(){return fh||(fh=new Pi,fh.setMeshoptDecoder(rb)),fh}var Cs=class extends Error{};function LS(i,e=[]){let t=new Set,n=new Map,s=0,r=0,a=0,o=!1,l=0;return i.traverse(c=>{if(c.isBone&&l++,!c.isMesh)return;a++,c.isSkinnedMesh&&(o=!0);let u=c.geometry,h=u.index?u.index.count:u.attributes.position?u.attributes.position.count:0;s+=Math.floor(h/3),r+=u.attributes.position?u.attributes.position.count:0;for(let f of[].concat(c.material))if(f){t.add(f);for(let d of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){let g=f[d],b=g&&g.image;b&&!n.has(g)&&n.set(g,[b.width||0,b.height||0])}}}),{tris:s,verts:r,meshes:a,materials:t.size,textures:[...n.values()],skinned:o,bones:l,clips:e.map(c=>c.name)}}function sp(i){i.updateMatrixWorld(!0);let e=new bn,t=new bn;return i.traverse(n=>{!n.isMesh||!n.geometry.attributes.position||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),e.union(t))}),e}var DS=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap","displacementMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap","specularIntensityMap","specularColorMap","iridescenceMap","iridescenceThicknessMap","anisotropyMap","envMap"],Ki=i=>i==null?"":Math.round(i*20)/20;function FS(i){return!i||!i.isMeshStandardMaterial||DS.some(e=>i[e])||i.userData.lfOwn?null:[i.type,Ki(i.roughness),Ki(i.metalness),i.emissive?i.emissive.getHexString():"",Ki(i.emissiveIntensity),i.transparent?Ki(i.opacity):1,i.side,i.alphaTest,i.depthWrite,i.flatShading,Ki(i.transmission),Ki(i.clearcoat),Ki(i.iridescence),Ki(i.sheen),Ki(i.ior),Ki(i.thickness)].join("|")}function NS(i,e,t,n,s){let r=i.index,a=new pt;for(let o of["position","normal","uv","color"]){let l=i.attributes[o];if(!l)continue;let c=o==="color"?3:l.itemSize,u=new Float32Array(t*c);for(let h=0;h<t;h++){let f=h%3,d=e+h+(s?f===1?1:f===2?-1:0:0),g=r?r.getX(d):d;u[h*c]=l.getX(g),c>1&&(u[h*c+1]=l.getY(g)),c>2&&(u[h*c+2]=l.getZ(g))}a.setAttribute(o,new Xe(u,c))}return a.applyMatrix4(n),a}function ap(i,e={}){i.updateMatrixWorld(!0);let t=new Ze().copy(i.matrixWorld).invert(),n=new Set(e.moving||[]),s=u=>{for(let h=u;h&&h!==i;h=h.parent)if(n.has(h.name)||n.has(h.uuid))return!0;return!1},r=[];i.traverse(u=>{u.isMesh&&!u.isSkinnedMesh&&!u.isInstancedMesh&&!u.morphTargetInfluences&&u.geometry&&u.geometry.attributes.position&&!(e.skip&&e.skip(u))&&!s(u)&&r.push(u)});let a=new Map,o=0;for(let u of r){let h=u.geometry,f=[].concat(u.material),d=new Ze().multiplyMatrices(t,u.matrixWorld),g=d.determinant()<0,b=Array.isArray(u.material)&&h.groups.length?h.groups:[{start:0,count:h.index?h.index.count:h.attributes.position.count,materialIndex:0}];o+=b.length;for(let p of b){let m=f[p.materialIndex];if(!m)continue;let v=e.colors?FS(m):null,_=(v?"c:"+v:"m:"+m.uuid)+"|"+u.castShadow+"|"+u.receiveShadow+"|"+u.renderOrder+"|"+u.visible;a.has(_)||a.set(_,{pieces:[],mats:new Set,src:new Set,colors:!!v,mesh:u,m});let x=a.get(_);x.pieces.push({x:u,gr:p,M:d,flip:g,m}),x.mats.add(m),x.src.add(u)}}let l=0,c=new Set;for(let u of a.values()){if(u.pieces.length===1&&!Array.isArray(u.pieces[0].x.material)&&u.mats.size===1){l++;continue}let h=u.pieces.map(p=>{let m=NS(p.x.geometry,Math.min(p.gr.start,1/0),Math.min(p.gr.count,(p.x.geometry.index?p.x.geometry.index.count:p.x.geometry.attributes.position.count)-p.gr.start),p.M,p.flip),v=m.attributes.position.count;if(m.attributes.normal||m.computeVertexNormals(),m.attributes.uv||m.setAttribute("uv",new Xe(new Float32Array(v*2),2)),u.colors){let _=m.attributes.color?m.attributes.color.array:new Float32Array(v*3).fill(1),x=p.m.color;for(let M=0;M<v;M++)_[M*3]*=x.r,_[M*3+1]*=x.g,_[M*3+2]*=x.b;m.setAttribute("color",new Xe(_,3))}else m.attributes.color&&!u.m.vertexColors&&m.deleteAttribute("color");return m}),f=new Set(h.flatMap(p=>Object.keys(p.attributes)));for(let p of h)for(let m of f)p.attributes[m]||p.setAttribute(m,new Xe(new Float32Array(p.attributes.position.count*(m==="uv"?2:3)).fill(m==="color"?1:0),m==="uv"?2:3));let d=Ig(h,!1);for(let p of h)p.dispose();if(!d){l+=u.pieces.length;continue}let g=u.m;u.colors&&(g=u.m.clone(),g.color.setRGB(1,1,1),g.vertexColors=!0,g.name="merged:"+[...u.mats].map(p=>p.name).filter(Boolean).slice(0,4).join("+"),e.keep&&e.keep(g));let b=new pe(d,g);b.castShadow=u.mesh.castShadow,b.receiveShadow=u.mesh.receiveShadow,b.renderOrder=u.mesh.renderOrder,b.visible=u.mesh.visible,b.name="merged:"+(u.mesh.name||"mesh"),i.add(b),e.keep&&e.keep(d);for(let p of u.src)c.add(p);l++}for(let u of c){let h=u.parent;if(h){for(let f of[...u.children])h.attach(f);h.remove(u),e.drop&&e.drop(u)}}return{before:o,after:l}}function OS(i,e={}){let t=new st;t.name="asset:"+(e.id||"?");let n=new st;n.add(i),t.add(n);let s=e.rotate||[0,0,0];n.quaternion.setFromEuler(new mn(s[0]*ip,s[1]*ip,s[2]*ip,"XYZ"));let r=sp(t);if(r.isEmpty()||![r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].every(isFinite))throw new Cs(`${e.id||"model"}: has no geometry to measure (empty, or its points are not numbers)`);let a=r.getSize(new C),o=e.fit||{axis:"max",size:40},l={height:a.y,width:a.x,depth:a.z,max:Math.max(a.x,a.y,a.z)}[o.axis]||Math.max(a.x,a.y,a.z);if(!(l>1e-6))throw new Cs(`${e.id||"model"}: is flat along ${o.axis}: it can't be scaled to a ${o.axis} of ${o.size}`);let c=(o.size||40)/l;n.scale.setScalar(c),r=sp(t);let u=r.getCenter(new C),h=e.pivot||"bottom-center",f=h==="origin"?new C:new C(u.x,h==="center"?u.y:r.min.y,u.z);e.ground!==!1&&h!=="center"&&(f.y=r.min.y),n.position.sub(f);let d=e.offset||[0,0,0];n.position.add(new C(d[0],d[1],d[2])),r=sp(t);let g=r.getSize(new C);return{hold:t,size:[g.x,g.y,g.z],scale:c,native:[a.x,a.y,a.z]}}function US(i,e){let t=i&&i.image,n=t&&(t.width||0),s=t&&(t.height||0);if(!t||Math.max(n,s)<=e||typeof document>"u")return i;let r=e/Math.max(n,s),a=document.createElement("canvas");a.width=Math.max(1,Math.round(n*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(t,0,0,a.width,a.height);let o=new $t(a);return o.colorSpace=i.colorSpace,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.channel=i.channel,o.offset.copy(i.offset),o.repeat.copy(i.repeat),o.rotation=i.rotation,o.center.copy(i.center),o}function kS(i,e={}){let t=e.tex||1024,n=new Set;i.traverse(s=>{if(s.isMesh){s.castShadow=e.shadows!==!1,s.receiveShadow=!0,s.isSkinnedMesh&&(s.frustumCulled=!1);for(let r of[].concat(s.material))if(!(!r||n.has(r))){n.add(r);for(let a of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"])r[a]&&(r[a]=US(r[a],t));r.map&&(r.map.colorSpace=Ge),r.emissiveMap&&(r.emissiveMap.colorSpace=Ge),e.lit&&e.lit(r)}}})}async function ab(i,e,t={}){let n=typeof e=="string"?PS(e):e instanceof ArrayBuffer?e:e&&e.buffer?e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength):null;if(!n||n.byteLength<20)throw new Cs(`${i.id||"model"}: no model data`);let s=new Uint8Array(n,0,4);if(!(s[0]===103&&s[1]===108&&s[2]===84&&s[3]===70)&&s[0]!==123)throw new Cs(`${i.id||"model"}: not a GLB or glTF file (it starts ${[...s].map(u=>u.toString(16).padStart(2,"0")).join(" ")})`);let a;try{a=await IS().parseAsync(n,t.path||"")}catch(u){throw new Cs(`${i.id||"model"}: could not be read as glTF: ${u&&u.message||u}`)}let o=a.scene||a.scenes&&a.scenes[0];if(!o)throw new Cs(`${i.id||"model"}: the file has no scene`);let l=LS(o,a.animations||[]);if(!l.meshes)throw new Cs(`${i.id||"model"}: has no meshes`);if(t.merge!==!1&&!l.skinned){let u=new Set((a.animations||[]).flatMap(h=>h.tracks.map(f=>f.name.split(".")[0])));i.anim&&i.anim.node&&o.traverse(h=>{(h.name===i.anim.node||h.name&&h.name.split(".")[0]===i.anim.node)&&u.add(h.name)}),l.drawsMerged=ap(o,{colors:!0,moving:[...u]})}kS(o,t);let c=OS(o,i);return{meta:i,root:c.hold,size:c.size,scale:c.scale,stats:l,clips:a.animations||[]}}function ob(i,e={}){let t=i.stats.skinned,n=t?Xa(i.root):i.root.clone(!0);n.userData.asset=i.meta.id;let s=i.meta.anim,r={obj:n,tick:null,mixer:null};if(!s||e.anim===!1)return r;if(s.clip){let a=i.clips.find(o=>o.name===s.clip);if(a){let o=new ml(n),l=o.clipAction(a);l.setLoop(s.loop===!1?qu:Xu,1/0),l.timeScale=s.speed||1,l.play(),r.mixer=o,r.tick=(c,u)=>o.update(u)}}else if(s.type){let a=n;s.node&&n.traverse(d=>{(d.name===s.node||d.name&&d.name.split(".")[0]===s.node)&&(a=a===n?d:a)});let o=s.axis||"y",l=s.speed==null?1:s.speed,c=s.amp==null?2:s.amp,u=a.position.clone(),h=a.rotation.clone(),f=[];a.traverse(d=>{if(d.isMesh)for(let g of[].concat(d.material))g&&g.emissive&&f.push([g,g.emissiveIntensity])}),s.type==="spin"?r.tick=d=>{a.rotation[o]=h[o]+d*l}:s.type==="bob"?r.tick=d=>{a.position[o]=u[o]+Math.sin(d*l*2*Math.PI)*c}:s.type==="pulse"?r.tick=d=>{let g=.55+.45*Math.sin(d*l*2*Math.PI);for(let[b,p]of f)b.emissiveIntensity=p*g}:s.type==="blink"&&(r.tick=d=>{let g=d*l%1<.5;for(let[b,p]of f)b.emissiveIntensity=g?p:p*.08})}return r}var er=new Map,BS=4;function lb(i){if(!i||typeof Image>"u")return Promise.resolve(null);let e=i.src||i.id+"|"+String(i.img).length+String(i.img).slice(-40),t=er.get(e);if(t)return er.delete(e),er.set(e,t),t;t=(i.img?Promise.resolve(i.img):new Promise((n,s)=>{let r=document.createElement("script");r.src=i.src,r.async=!0,r.onload=()=>{let a=window.LFFloorPics||{},o=a[i.id];delete a[i.id],r.remove(),o?n(o):s(new Error(i.src+" has no picture"))},r.onerror=()=>{r.remove(),s(new Error("could not load "+i.src))},document.head.appendChild(r)})).then(n=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error(i.id+": not a picture")),a.src=n})).catch(n=>(console.warn("[arena] floor:",String(n&&n.message||n)),er.delete(e),null)),er.set(e,t);for(let n of er.keys()){if(er.size<=BS)break;er.delete(n)}return t}var cb=new Map,rp=new Map;function op(i){return rp.has(i)||rp.set(i,new Promise(e=>{if(typeof Image>"u")return e(null);let t=new Image;t.onload=()=>{cb.set(i,t),e(t)},t.onerror=()=>e(null),t.src=i})),rp.get(i)}function lp(i){if(typeof Image>"u")return null;let e=cb.get(i),t=new $t(e||document.createElement("canvas"));return t.colorSpace=Ge,e||op(i).then(n=>{n&&(t.image=n,t.needsUpdate=!0)}),t}var{PI:zS,cos:cp,sin:up,min:GS,max:hp,abs:VS,hypot:MR}=Math,xi=zS*2;function dh(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var dp=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function fp(i,e,t,n,s,r=1){let a=18+(s()*10|0),o=[];for(let l=0;l<a;l++){let c=l/a*xi,u=l%2?1+s()*s()*.9:.55+s()*.25;o.push([e+cp(c)*n*u,t+up(c)*n*u*r])}i.beginPath();for(let l=0;l<a;l++){let c=o[l],u=o[(l+1)%a],h=[(c[0]+u[0])/2,(c[1]+u[1])/2];l?i.quadraticCurveTo(c[0],c[1],h[0],h[1]):i.moveTo(h[0],h[1])}i.quadraticCurveTo(o[0][0],o[0][1],(o[0][0]+o[1][0])/2,(o[0][1]+o[1][1])/2),i.fill();for(let l=0;l<26;l++){let c=s()*xi,u=1+s()*s()*2.2,h=n*(.2-u*.05)*(.3+s());h>.04&&(i.beginPath(),i.arc(e+cp(c)*n*u,t+up(c)*n*u*r,h,0,xi),i.fill())}for(let l=0;l<46;l++){let c=s()*xi,u=1+s()*2.6;i.globalAlpha=.35+s()*.5,i.beginPath(),i.arc(e+cp(c)*n*u,t+up(c)*n*u*r,.06+s()*.13,0,xi),i.fill()}i.globalAlpha=1}function Il(i,e,t,n,s,r,a,o,l,c={}){let u=c.step||.22,h=Math.round(r/u),f=c.dry==null?1:c.dry,d=c.rag==null?.12:c.rag;i.lineCap="butt";let g=0;for(let b=0;b<h;b++){let p=(b+.5)/h,m=GS(p,1-p)*2,v=hp(0,1-m*3.2);if(g=g*.8+(l()-.5)*.4,l()<.02*f+v*.42*f)continue;let _=hp(0,d*(.25+g+l()*.5+v*l()*2)),x=1-hp(0,d*(.3-g+l()*.6+v*l()*3)),M=(p-.5)*r,S=w=>[e+(n-e)*w+a*M,t+(s-t)*w+o*M],y=l()<(.1+v*.5)*f?(()=>{let w=_+(x-_)*(.3+l()*.6),I=.03+l()*.14;return[[_,w],[w+I,x]]})():[[_,x]];i.lineWidth=u*(1.15+l()*.5),i.globalAlpha=.86+l()*.14;for(let[w,I]of y)if(I>w){let T=S(w),D=S(I);i.beginPath(),i.moveTo(T[0],T[1]),i.lineTo(D[0],D[1]),i.stroke()}}i.globalAlpha=1}var ph=(i,e)=>{i.fillStyle=e,i.strokeStyle=e};function Qa(i,e,t,n,s,r){let a=dp(Math.round(i*t),Math.round(e*t)),o=a.getContext("2d"),l=dh(s);o.scale(a.width/i,a.height/e);let c=1.3,u=11,h=c,f=e-c,d=f-h;o.fillStyle="#17171d",o.fillRect(0,0,i,e);for(let x=0;x<500;x++)o.fillStyle=`rgba(${l()<.6?"120,122,140":"0,0,0"},${.04+l()*.12})`,o.fillRect(l()*i,h+l()*d,.3+l()*5,.12+l()*.2);o.save(),o.beginPath(),o.rect(u,h,i-u*2,d),o.clip();let g=d*1.05,b=21,p=11.5,m=Math.round((i-u*2+g)/(b+p)),v=(i-u*2+g)/m;for(let x=0;x<m;x++){let M=u-g*.45+(x+.5)*v+(l()-.5)*3,S=b*(.88+l()*.26),y=n[[0,1,2,3,1,2,3][x%7]%n.length];ph(o,y);let w=l()<.5,I=[M-g*.56,f+d*.06],T=[M+g*.56,h-d*.06],D=w?[I,T]:[T,I];Il(o,D[0][0],D[0][1],D[1][0],D[1][1],S,1,0,l,{rag:.1}),Il(o,D[0][0],D[0][1],D[1][0],D[1][1],S*.7,1,0,l,{rag:.03,dry:.25});for(let O of[-1,1])for(let F=0;F<4;F++)if(l()<.75){let E=O*(S/2+.6+l()*3.6),U=l()*.5,W=U+.2+l()*.4;o.lineWidth=.14+l()*.32,o.globalAlpha=.75,o.beginPath(),o.moveTo(I[0]+(T[0]-I[0])*U+E,I[1]+(T[1]-I[1])*U),o.lineTo(I[0]+(T[0]-I[0])*W+E,I[1]+(T[1]-I[1])*W),o.stroke()}o.globalAlpha=1;for(let O=0;O<12;O++)o.beginPath(),o.arc(M+(l()-.5)*(S+13),h+l()*d,.1+l()*l()*.55,0,xi),o.fill()}o.restore();for(let x=0;x<260;x++)o.fillStyle=`rgba(20,20,26,${.25+l()*.5})`,o.fillRect(u+l()*(i-u*2),h+l()*d,.15+l()*.9,.1+l()*.22);let _=(x,M,S,y,w)=>{let I=o.createLinearGradient(0,M,0,M+y);I.addColorStop(0,w?"#a5a8b8":"#4d4f5b"),I.addColorStop(.45,"#6b6d7b"),I.addColorStop(1,w?"#3a3b45":"#8d90a0"),o.fillStyle=I,o.fillRect(x,M,S,y)};_(0,0,i,c,!r),_(0,e-c,i,c,r);for(let[x,M]of[[0,1],[i-u,-1]]){let S=o.createLinearGradient(x,0,x+u,e);S.addColorStop(0,"#63656f"),S.addColorStop(.5,"#4b4d57"),S.addColorStop(1,"#3a3b44"),o.fillStyle=S,o.fillRect(x,0,u,e),o.strokeStyle="#8f92a2",o.lineWidth=.35,o.strokeRect(x+.4,.4,u-.8,e-.8),o.fillStyle="#0f0f14",o.fillRect(M>0?x+u-.4:x,0,.5,e);for(let y of[e*.27,e*.73])o.fillStyle="#1d1e24",o.beginPath(),o.arc(x+u/2,y,1.75,0,xi),o.fill(),o.fillStyle="#9598a8",o.beginPath(),o.arc(x+u/2,y,1.3,0,xi),o.fill(),o.fillStyle="#c9ccda",o.beginPath(),o.arc(x+u/2-.3,y-.35,.6,0,xi),o.fill();for(let y=0;y<18;y++){o.strokeStyle=`rgba(${l()<.5?"190,194,210":"15,15,20"},${.15+l()*.25})`,o.lineWidth=.12;let w=x+l()*u,I=l()*e;o.beginPath(),o.moveTo(w,I),o.lineTo(w+(l()-.5)*5,I+(l()-.5)*2),o.stroke()}}return a}function mh(i,e,t,n,s,r){let a=dp(Math.round(i*t),Math.round(e*t)),o=a.getContext("2d"),l=dh(r),c=e/2,u=3.5,h=10,f=i/h,d=f*.76;o.scale(a.width/i,a.height/e);for(let g=0;g<h;g++){let b=d*(.94+l()*.12),p=(g+.5)*f+(l()-.5)*1.6,m=p-b/2,v=p+b/2,_=u*.62,x=c+(l()-.5)*.5;ph(o,n),o.save(),o.beginPath(),o.moveTo(m+_,x-u),o.lineTo(v+_,x-u),o.lineTo(v-_,x+u),o.lineTo(m-_,x+u),o.closePath(),o.clip(),Il(o,m-_,x,v+_,x+(l()-.5)*.5,u*1.12,0,1,l,{step:.14,rag:.05,dry:1.1}),Il(o,m-_,x,v+_,x,u*.68,0,1,l,{step:.14,rag:.01,dry:.15}),o.restore();let M=[0,1,0,2,0,1,1,0,2,0][g%10];if(M){let S=m+b*(.2+l()*.6);fp(o,S,x+u*.3,1.1+l()*.8,l,.8);for(let y=0;y<M+1;y++){let w=S+(l()-.5)*3.2,I=.8+l()*l()*4.2,T=.35+l()*.4;o.lineCap="round",o.lineWidth=T,o.beginPath(),o.moveTo(w,x+u*.3),o.lineTo(w,x+u/2+I),o.stroke(),o.beginPath(),o.arc(w,x+u/2+I,T*.8,0,xi),o.fill()}}for(let S=0;S<30;S++){let y=m-3+l()*(b+6),w=(l()+l()-1)*e*.46;o.globalAlpha=.55+l()*.45,o.beginPath(),o.arc(y,x+w,.1+l()*l()*.55*(1-VS(w)/e),0,xi),o.fill()}if(o.globalAlpha=1,s&&g<h-1){ph(o,s);let S=(g+1)*f;fp(o,S,c+(l()-.5),1.15+l()*.5,l)}}return a}function gh(i,e,t,n,s,r,a){let o=dp(t,n),l=o.getContext("2d"),c=dh(a),u=r==="orm";l.scale(t/i,n/e),l.fillStyle=u?"rgb(0,112,150)":"#42454f",l.fillRect(0,0,i,e);for(let d=0;d<420;d++){let g=c(),b=c()*i,p=c()*e,m=2+c()*26;l.fillStyle=u?`rgba(0,${g<.5?78:175},150,.35)`:`rgba(${g<.4?"150,156,172":"18,19,25"},${.04+c()*.14})`,l.fillRect(b,p,.12+c()*.5,m)}for(let d=0;d<30;d++){let g=c()*i,b=c()*e,p=2+c()*7,m=l.createRadialGradient(g,b,0,g,b,p);m.addColorStop(0,u?"rgba(0,200,90,.5)":"rgba(16,15,21,.5)"),m.addColorStop(1,u?"rgba(0,200,90,0)":"rgba(16,15,21,0)"),l.fillStyle=m,l.fillRect(g-p,b-p,p*2,p*2)}let h=13,f=[2,1,0,2,3,1,2,0,1,3,2,0,1];for(let d=0;d<h;d++){let g=i*(.5+(c()+c()-1)*.36),b=(d+.15+c()*.7)*e/h,p=2.6+c()*2.7,m=1.1+c()*.9,v=s[f[d%f.length]%s.length],_=u?"rgb(0,138,0)":v,x=1+(c()*1e6|0),M=c()<.5;for(let S of[-i,0,i])for(let y of[-e,0,e]){let w=dh(x),I=g+S,T=b+y;if(I<-22||I>i+22||T<-40||T>e+40)continue;let D=p*3.4,O=l.createRadialGradient(I,T,0,I,T,D),F=u?"#008a00":v;O.addColorStop(0,F+(u?"90":"78")),O.addColorStop(1,F+"00"),l.fillStyle=O,l.fillRect(I-D,T-D,D*2,D*2),ph(l,_),fp(l,I,T,p,w,m),M&&Il(l,I-1,T-p*m*1.3,I+(w()-.5)*3,T+p*m*2.6,p*1.9,1,0,w,{rag:.4});for(let E=0;E<4;E++){let U=I+(w()-.5)*p*1.9,W=(3+w()*8)*m,k=.45+w()*.55;l.lineCap="round",l.lineWidth=k,l.beginPath(),l.moveTo(U,T),l.lineTo(U,T+W),l.stroke(),l.beginPath(),l.arc(U,T+W,k*.75,0,xi),l.fill()}}}return o}var eo=Math.PI/180,pp={blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:zt,blendSrcAlpha:Dr,blendDstAlpha:zt},Kn=i=>new Ue().setStyle(i||"#ffffff",Ge),to=i=>{let e=Kn(i);return[e.r,e.g,e.b]};function vp(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var xh=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Zi=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function jn(i,e,t){let n=Kn(i),s=Kn(e);return"#"+n.lerp(s,t).getHexString(Ge)}var mp=new Map;function Ji(i,e,t={}){if(mp.has(i))return mp.get(i);let n=e(),s=new $t(n);return s.colorSpace=t.data?en:Ge,s.wrapS=s.wrapT=t.clamp?hn:An,s.minFilter=t.clamp?bt:cn,s.magFilter=bt,s.generateMipmaps=!t.clamp,s.anisotropy=8,mp.set(i,s),s}function HS(i,e,t,n){let s=i.getImageData(0,0,e,e),r=s.data,a=vp(n);for(let o=0;o<r.length;o+=4){let l=(a()-.5)*255*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function rr(i,e,t,n,s){let r=e/t.rep,a=n==="h",o=vp(s),l=(d,g)=>a?`rgb(${g*255|0},${g*255|0},${g*255|0})`:d;i.fillStyle=l(t.base,.8),i.fillRect(0,0,e,e);let c=(d,g,b,p)=>{i.fillStyle=l(t.seam,.25);for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r-g*r/2,0,g*r,e),i.fillRect(0,m*r-g*r/2,e,g*r);if(!a&&p){i.fillStyle="rgba(255,255,255,.55)";for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r+g*r/2,0,.5*r,e),i.fillRect(0,m*r+g*r/2,e,.5*r)}},u=(d,g)=>{for(let b=0;b<=t.rep+.01;b+=d)for(let p=0;p<=t.rep+.01;p+=d)i.fillStyle=l(t.bolt||t.seam,.55),i.beginPath(),i.arc(b*r,p*r,g*r,0,7),i.fill(),i.fillStyle=l("#f4f6f8",.95),i.beginPath(),i.arc(b*r-.3*r,p*r-.3*r,g*.45*r,0,7),i.fill()},h=(d,g,b,p,m)=>{let v=t.rep/d,_=[];for(let x=0;x<d;x++)for(let M=0;M<d;M++){let S=7+(o()*3|0),y=[];for(let w=0;w<S;w++)y.push(v*b*(.8+o()*.28));_.push({cx:(M+.5+(o()-.5)*g)*v,cy:(x+.5+(o()-.5)*g)*v,k:S,rr:y,a0:o()*6.3,v:o()})}for(let x of _)for(let M of[-t.rep,0,t.rep])for(let S of[-t.rep,0,t.rep]){let y=x.cx+M,w=x.cy+S;if(!(y<-v||y>t.rep+v||w<-v||w>t.rep+v)){i.beginPath();for(let I=0;I<x.k;I++){let T=x.a0+I/x.k*Math.PI*2;i.lineTo((y+Math.cos(T)*x.rr[I])*r,(w+Math.sin(T)*x.rr[I])*r)}i.closePath(),i.fillStyle=p(x),i.fill(),m&&(i.strokeStyle=m,i.lineWidth=1.3*r,i.stroke())}}},f=n==="e";if(t.gen==="rock")i.fillStyle=f?"#fff":l(t.joint,.2),i.fillRect(0,0,e,e),h(5,.7,.56,d=>f?"#000":l(jn(t.base,t.tint,d.v),.78+d.v*.18));else if(t.gen==="lava"){if(f?(i.fillStyle="#9a9a9a",i.fillRect(0,0,e,e)):(i.fillStyle=l(t.joint,.15),i.fillRect(0,0,e,e)),!a)for(let d=0;d<90;d++){let g=o()*e,b=o()*e,p=(3+o()*9)*r,m=i.createRadialGradient(g,b,0,g,b,p);m.addColorStop(0,f?"rgba(255,255,255,.9)":t.seam),m.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(255,192,77,0)"),i.fillStyle=m,i.fillRect(g-p,b-p,p*2,p*2)}h(4,.6,.47,d=>f?"#000":l(jn(t.base,t.tint,d.v),.85),f?"rgba(90,90,90,.9)":a?null:"rgba(255,110,30,.45)")}else if(t.gen==="concrete"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(jn(t.base,t.tint,o()),.8+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<6;g++){let b=o()*e,p=o()*e,m=(8+o()*22)*r,v=i.createRadialGradient(b,p,0,b,p,m);v.addColorStop(0,`rgba(60,58,52,${.05+o()*.06})`),v.addColorStop(1,"rgba(60,58,52,0)"),i.fillStyle=v,i.fillRect(b-m,p-m,m*2,m*2)}i.fillStyle=l(t.joint,.4),i.fillRect(d*r-.5*r,0,r,e),i.fillRect(0,d*r-.5*r,e,r),c(t.rep,1.4,t.seam,!1)}else if(t.gen==="marble"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(jn(t.base,t.tint,o()),.86),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<9;g++){let b=o()*t.rep,p=o()*t.rep,m=o()*6.3,v=30+o()*60,_=b+Math.cos(m)*v,x=p+Math.sin(m)*v,M=[b+(o()-.5)*30,p+(o()-.5)*30],S=.25+o()*.7;for(let y of[-t.rep,0,t.rep])for(let w of[-t.rep,0,t.rep])i.strokeStyle=t.vein||t.seam,i.globalAlpha=.12+o()*.2,i.lineWidth=S*r,i.beginPath(),i.moveTo((b+y)*r,(p+w)*r),i.quadraticCurveTo((M[0]+y)*r,(M[1]+w)*r,(_+y)*r,(x+w)*r),i.stroke();i.globalAlpha=1}i.fillStyle=l(t.joint,.5),i.fillRect(d*r-.3*r,0,.6*r,e),i.fillRect(0,d*r-.3*r,e,.6*r),c(t.rep,.8,t.seam,!1)}else if(t.gen==="parquet"){let b=Math.round(t.rep/10);for(let p=0;p<b;p++){let m=(o()*4|0)*10;for(let v=-40;v<t.rep+40;v+=40){let _=v+m,x=o();for(let M of[0,_+40>t.rep?-t.rep:0]){if(M===0&&_>=t.rep)continue;let S=(_+M)*r,y=p*10*r,w=40*r,I=10*r;if(i.fillStyle=l(jn(t.base,t.tint,x),.8+x*.06),i.fillRect(S,y,w,I),!a)for(let T=0;T<4;T++)i.fillStyle=`rgba(40,22,10,${.06+o()*.08})`,i.fillRect(S,y+(1+o()*8)*r,w,(.3+o()*.5)*r);i.fillStyle=l(t.joint,.3),i.fillRect(S-.35*r,y,.7*r,I)}}i.fillStyle=l(t.joint,.3),i.fillRect(0,p*10*r-.35*r,e,.7*r)}}else if(t.gen==="wainscot"){let d=e*.6;if(i.fillStyle=l(t.base,.7),i.fillRect(0,0,e,d),!a){i.fillStyle="rgba(255,225,170,.09)";for(let b=0,p=7*r;p<d;b++,p+=14*r)for(let m=0;m<e;m+=16*r){let v=m+(b%2?8*r:0),_=3.2*r;i.beginPath(),i.moveTo(v,p-_*1.4),i.lineTo(v+_,p),i.lineTo(v,p+_*1.4),i.lineTo(v-_,p),i.closePath(),i.fill()}}i.fillStyle=l(t.tint,.85),i.fillRect(0,d,e,e-d);let g=e/2;for(let b=0;b<2;b++)i.strokeStyle=l(t.seam,.4),i.lineWidth=2.2*r,i.strokeRect(b*g+g*.1,d+(e-d)*.16,g*.8,(e-d)*.58);i.fillStyle=l(t.trim||"#d4ac5c",1),i.fillRect(0,d-2.2*r,e,3.2*r),i.fillStyle=l(t.seam,.3),i.fillRect(0,e-6*r,e,6*r)}else if(t.gen==="tiles"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(jn(t.base,t.tint,o()*.8),.82+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<14;g++){i.strokeStyle=`rgba(90,100,115,${.03+o()*.05})`,i.lineWidth=(.3+o()*.6)*r,i.beginPath();let b=o()*e,p=o()*e,m=o()*6.3,v=(4+o()*18)*r;i.moveTo(b,p),i.lineTo(b+Math.cos(m)*v,p+Math.sin(m)*v),i.stroke()}i.fillStyle=l(t.joint,.55),i.fillRect(d*r-.4*r,0,.8*r,e),i.fillRect(0,d*r-.4*r,e,.8*r),c(t.rep,1.6,t.seam,!0),u(t.rep,2.5)}else if(t.gen==="tread"){for(let g=0;g<t.rep;g+=10)for(let b=0;b<t.rep;b+=10){let p=(b+g)/10%2?.6:-.6;i.save(),i.translate((b+10/2)*r,(g+10/2)*r),i.rotate(p),i.fillStyle=l(t.joint,.45),i.beginPath(),i.ellipse(.5*r,.6*r,4.2*r,1.1*r,0,0,7),i.fill(),i.fillStyle=l(jn(t.base,"#ffffff",.35),1),i.beginPath(),i.ellipse(0,0,4.2*r,1.1*r,0,0,7),i.fill(),i.restore()}c(t.rep,1.8,t.seam,!0),u(t.rep/2,1.8)}else if(t.gen==="hex"){let b=t.rep/7,p=t.rep/4,m=p/3,v=(_,x)=>{i.beginPath();for(let M=0;M<6;M++){let S=Math.PI/6+M*Math.PI/3;i.lineTo((_+Math.cos(S)*m*.94*(b/(Math.sqrt(3)*m)))*r,(x+Math.sin(S)*m*.94)*r)}i.closePath()};i.fillStyle=l(t.joint,.35),i.fillRect(0,0,e,e);for(let _=-1;_<=8;_++)for(let x=-1;x<=7;x++){let M=x*b+(_%2?b/2:0),S=_*p/2*1;v(M,S),i.fillStyle=l(jn(t.base,t.tint,o()*.9),.85),i.fill()}}else if(t.gen==="panels"){for(let d=0;d<3;d++){let g=o()*(t.rep-30),b=o()*(t.rep-20);i.strokeStyle=l(t.joint,.55),i.lineWidth=.8*r,i.strokeRect(g*r,b*r,(14+o()*16)*r,(10+o()*10)*r)}i.fillStyle=l(jn(t.base,t.tint,.5),.8),i.fillRect(t.rep/2*r,0,t.rep/2*r,t.rep/2*r),i.fillRect(0,t.rep/2*r,t.rep/2*r,t.rep/2*r),i.fillStyle=l(t.joint,.5),i.fillRect(t.rep/2*r-.4*r,0,.8*r,e),i.fillRect(0,t.rep/2*r-.4*r,e,.8*r),c(t.rep,1.8,t.seam,!0)}else if(t.gen==="wall"){i.fillStyle=l(t.seam,.3);for(let d=0;d<=t.rep;d+=t.rep/2)i.fillRect(d*r-.7*r,0,1.4*r,e);i.fillRect(0,e*.62,e,1.2*r)}n==="col"&&t.grain&&HS(i,e,t.grain,s+7)}function WS(i,e=2.2){let t=i.width,n=i.getContext("2d"),s=n.getImageData(0,0,t,t).data,r=n.createImageData(t,t),a=r.data,o=(c,u)=>s[((u+t)%t*t+(c+t)%t)*4]/255;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let h=o(u+1,c-1)+2*o(u+1,c)+o(u+1,c+1)-(o(u-1,c-1)+2*o(u-1,c)+o(u-1,c+1)),f=o(u-1,c+1)+2*o(u,c+1)+o(u+1,c+1)-(o(u-1,c-1)+2*o(u,c-1)+o(u+1,c-1)),d=-h*e,g=f*e,b=1,p=Math.hypot(d,g,b);d/=p,g/=p,b/=p;let m=(c*t+u)*4;a[m]=(d*.5+.5)*255,a[m+1]=(g*.5+.5)*255,a[m+2]=(b*.5+.5)*255,a[m+3]=255}let l=Zi(t,t);return l.getContext("2d").putImageData(r,0,0),l}function ub(i,e){let t=i.tex,n=e.tex,s="floor|"+JSON.stringify(t)+"|"+n,r=xh(s),a=Ji(s,()=>{let c=Zi(n,n);return rr(c.getContext("2d"),n,t,"col",r),c}),o=e.normals?Ji(s+"|n",()=>{let c=Math.min(512,n),u=Zi(c,c);return rr(u.getContext("2d"),c,t,"h",r),WS(u)},{data:!0}):null,l=i.glow?Ji(s+"|e",()=>{let c=Math.min(512,n),u=Zi(c,c);return rr(u.getContext("2d"),c,t,"e",r),u}):null;return{map:a,normal:o,glow:l}}function qS(i){return i?Ji("mask|"+i,()=>{let n=Zi(128,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.filter="blur(2.5px)",s.fillStyle="#fff";for(let[r,a]of[[.04,.36],[.53,.3]])for(let o=0;o<3;o++)for(let l=0;l<2;l++){let u=a/3,h=.02+l*(.21+.035),f=r+o*u,d=.42;s.beginPath(),s.moveTo((h+(f-r)*d)*128,f*256),s.lineTo((h+.21+(f-r)*d)*128,f*256),s.lineTo((h+.21+(f+u*.86-r)*d)*128,(f+u*.86)*256),s.lineTo((h+(f+u*.86-r)*d)*128,(f+u*.86)*256),s.closePath(),s.fill()}return n},{data:!0,clamp:!0}):null}function XS(i,e,t){let s=Zi(512,512),r=s.getContext("2d"),a=vp(t);r.fillStyle=e,r.strokeStyle=e,r.lineCap="round",r.lineJoin="round",r.shadowColor=e,r.shadowBlur=10;let o=(l,c,u)=>{for(let h=0;h<u;h++){let f=l+(a()-.5)*120,d=20+a()*70;r.lineWidth=5+a()*6,r.beginPath(),r.moveTo(f,c),r.lineTo(f,c+d),r.stroke(),r.beginPath(),r.arc(f,c+d,r.lineWidth*.7,0,7),r.fill()}};if(i==="splat"){r.beginPath();for(let l=0;l<=26;l++){let c=l/26*Math.PI*2,u=95+(l%2?40:0)*a()+a()*30;r.lineTo(256+Math.cos(c)*u,256+Math.sin(c)*u)}r.closePath(),r.fill();for(let l=0;l<22;l++){let c=a()*6.3,u=150+a()*90,h=4+a()*16;r.beginPath(),r.arc(256+Math.cos(c)*u,256+Math.sin(c)*u,h,0,7),r.fill()}for(let l=0;l<6;l++){let c=a()*6.3;r.lineWidth=8+a()*10,r.beginPath(),r.moveTo(256+Math.cos(c)*110,256+Math.sin(c)*110),r.lineTo(256+Math.cos(c)*(170+a()*60),256+Math.sin(c)*(170+a()*60)),r.stroke()}}else if(i==="crown")r.lineWidth=26,r.beginPath(),r.moveTo(90,330),r.lineTo(70,150),r.lineTo(180,240),r.lineTo(256,110),r.lineTo(332,240),r.lineTo(442,150),r.lineTo(422,330),r.closePath(),r.stroke(),r.lineWidth=22,r.beginPath(),r.moveTo(100,380),r.lineTo(412,380),r.stroke(),o(256,392,4);else if(i==="slashes"){for(let l=0;l<3;l++)r.lineWidth=l===2?22:42,r.beginPath(),r.moveTo(60+l*70,440),r.lineTo(300+l*70,90),r.stroke();o(160,440,3)}else if(i==="arrow")r.beginPath(),r.moveTo(256,50),r.lineTo(440,250),r.lineTo(330,250),r.lineTo(330,460),r.lineTo(182,460),r.lineTo(182,250),r.lineTo(72,250),r.closePath(),r.fill();else if(i==="hazard")r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.moveTo(256,30),r.lineTo(490,450),r.lineTo(22,450),r.closePath(),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(256,92),r.lineTo(436,418),r.lineTo(76,418),r.closePath(),r.fill(),r.fillStyle="#141a24",r.fillRect(236,180,40,150),r.beginPath(),r.arc(256,372,24,0,7),r.fill();else if(i==="trefoil"){r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,240,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.arc(256,256,220,0,7),r.fill(),r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,34,0,7),r.fill();for(let l=0;l<3;l++){let c=-Math.PI/2+l*Math.PI*2/3;r.beginPath(),r.moveTo(256+Math.cos(c-.52)*60,256+Math.sin(c-.52)*60),r.arc(256,256,190,c-.52,c+.52),r.arc(256,256,60,c+.52,c-.52,!0),r.fill()}}r.globalCompositeOperation="destination-out",r.shadowBlur=0;for(let l=0;l<900;l++)r.fillStyle=`rgba(0,0,0,${.15+a()*.5})`,r.fillRect(a()*512,a()*512,1+a()*3,1+a()*3);return s}function jS(i){let t=Math.round(i.w*8),n=Math.round(i.h*8),s=Zi(t,n),r=s.getContext("2d");r.fillStyle=i.bg||"#141a24",r.fillRect(0,0,t,n);let a=(o,l=900)=>`${l} ${o}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;if(r.textAlign="center",r.textBaseline="middle",i.art==="logo")r.strokeStyle="rgba(255,255,255,.18)",r.lineWidth=6,r.strokeRect(10,10,t-20,n-20),r.font=a(n*.56),r.lineWidth=n*.08,r.strokeStyle="#ffffff",r.fillStyle=i.col,r.strokeText("BAD CHEMISTRY",t/2,n*.54),r.fillText("BAD CHEMISTRY",t/2,n*.54);else if(i.art==="neon"){r.font=a(n*.62),r.shadowColor=i.col,r.shadowBlur=n*.18,r.fillStyle="#ffffff";for(let o=0;o<3;o++)r.fillText(i.text,t/2,n*.54);r.shadowBlur=0,r.strokeStyle=i.col,r.lineWidth=6,r.strokeRect(14,14,t-28,n-28)}else r.font=a(n*.6),r.fillStyle=i.col,r.fillText(i.text||i.name||"",t/2,n*.54);return s}function bh(i,e,t,n,s,r){let a=new pt,o=[[i,t],[e,t],[e,n],[i,n]];return a.setAttribute("position",new Xe(new Float32Array(o.flatMap(([l,c])=>[l,s,c])),3)),a.setAttribute("normal",new Xe(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),a.setAttribute("uv",new Xe(new Float32Array(o.flatMap(([l,c])=>r(l,c))),2)),a.setIndex([0,3,1,1,3,2]),a}function Vr(i,e,t,n,s,r,a){let o=new pe(new wt(e-i,r-s,n-t),a);return o.position.set((i+e)/2,(s+r)/2,(t+n)/2),o}var KS=new Ze,hb=new Lt,YS=new C,JS=new C,ZS=new mn;function tr(i,e,t){let n=new ms(i,e,Math.max(1,t.length));return t.forEach((s,r)=>{hb.setFromEuler(ZS.set(0,-(s[6]||0)*eo,0)),n.setMatrixAt(r,KS.compose(YS.set(s[0],s[2],s[1]),hb,JS.set(s[3],s[4],s[5])))}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n}var $S=`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`,QS=`varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`,e2=`attribute vec3 color; attribute vec4 tube; varying vec3 vC; varying vec4 vT;
void main() { vC = color; vT = tube; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,t2=`varying vec3 vC; varying vec4 vT; uniform float uK;
void main() { float d = length(vec2(max(0.0, abs(vT.x) - vT.z), vT.y)), r = d / vT.w; if (r > 1.0) discard;
  float a = (0.95 * exp(-d * d * 0.12) + 0.5 * exp(-d * 0.3)) * (1.0 - r * r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;function n2(i){let e=[],t=[],n=[],s=[];i.forEach(([a,o,l,c,u,h,f],d)=>{let g=to(c);for(let[b,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let m=b*(u+f),v=p*f;e.push(a+(h?v:m),l,o+(h?m:v)),t.push(...g),n.push(m,v,u,f)}s.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let r=new pt;return r.setAttribute("position",new Xe(new Float32Array(e),3)),r.setAttribute("color",new Xe(new Float32Array(t),3)),r.setAttribute("tube",new Xe(new Float32Array(n),4)),r.setIndex(s),r}var Yi=2,i2="varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",s2=`uniform sampler2D uL; uniform vec4 uR; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb; gl_FragColor = vec4(e * (0.3 + 0.5 * e), 0.0); }`;function r2(i,e,t){let n=Math.ceil(t.w/Yi),s=Math.ceil(t.h/Yi),r=new Float32Array(n*s*3);for(let[c,u,,h,f,,d=0,g=0]of i){let b=to(h),p=Math.max(0,Math.floor((c-d-f-t.x)/Yi)),m=Math.min(n-1,Math.ceil((c+d+f-t.x)/Yi)),v=Math.max(0,Math.floor((u-g-f-t.y)/Yi)),_=Math.min(s-1,Math.ceil((u+g+f-t.y)/Yi));for(let x=v;x<=_;x++)for(let M=p;M<=m;M++){let S=Math.max(0,Math.abs(t.x+(M+.5)*Yi-c)-d)/f,y=Math.max(0,Math.abs(t.y+(x+.5)*Yi-u)-g)/f,w=S*S+y*y;if(w>=1)continue;let I=1-Math.sqrt(w),T=(.45*(1-w)*(1-w)+.55*I*I*I)*e,D=(x*n+M)*3;r[D]+=b[0]*T,r[D+1]+=b[1]*T,r[D+2]+=b[2]*T}}let a=new Uint16Array(n*s*4),o=Sa.toHalfFloat(1);for(let c=0;c<n*s;c++){for(let u=0;u<3;u++)a[c*4+u]=Sa.toHalfFloat(1-Math.exp(-r[c*3+u]));a[c*4+3]=o}let l=new mi(a,n,s,ei,Ln);return l.colorSpace=en,l.minFilter=l.magFilter=bt,l.wrapS=l.wrapT=hn,l.generateMipmaps=!1,l.needsUpdate=!0,{tex:l,size:[n*Yi,s*Yi]}}function fb(i,e){let t=[],n=[],s=[];i.forEach(([a,o,l,c],u)=>{t.push(a,e,l,o,e,l,o,e,c,a,e,c),n.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(u*4,u*4+3,u*4+1,u*4+1,u*4+3,u*4+2)});let r=new pt;return r.setAttribute("position",new Xe(new Float32Array(t),3)),r.setAttribute("normal",new Xe(new Float32Array(n),3)),r.setIndex(s),r}var nr=.6,gp=.7,a2=[[-3,.78],[3,.6],[9,.4],[18,.2],[30,.07],[44,0]],o2=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1/np).toFixed(4)}); }`)},vh={value:new C(200,1700,560)},ir=10,bp=320,l2=`
uniform vec3 uLfEye; uniform sampler2D uLfPool; uniform vec4 uLfPoolR; uniform vec3 uLfWash; uniform float uLfDay; uniform vec4 uLfFl;   // uLfDay: how much of the room's own light the floor shows (1 by day); uLfFl: gloss, the floor's average paleness, its length, how strongly the pools light it
uniform int uLfN; uniform vec3 uLfA[${ir}]; uniform vec3 uLfB[${ir}]; uniform vec3 uLfC[${ir}]; uniform vec4 uLfS[${ir}];   // each lamp: its two ends, its colour, how tight its core and its halo are, how strong its halo is and how much it lights the floor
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
  for (int i = 0; i < ${ir}; i++) {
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
`,c2=`{
  vec2 o = min(vLfW.xz, vec2(400.0, uLfFl.z) - vLfW.xz);      // a little darker right against the walls, where less light gets in
  gl_FragColor.rgb = (gl_FragColor.rgb * uLfDay + lfFloor(diffuseColor.rgb, vLfW)) * (1.0 - 0.42 * exp(-max(0.0, min(o.x, o.y)) / 5.0));
}
#include <tonemapping_fragment>`,Ll=(i,e)=>({onBeforeCompile:t=>{e&&o2(t),Object.assign(t.uniforms,i),t.fragmentShader=t.fragmentShader.replace("void main() {",l2+"void main() {").replace("#include <tonemapping_fragment>",c2)},customProgramCacheKey:()=>"floorlit|"+!!e}),xp=2.4,u2=`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
void main() {
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vP = position * vS; vN = normal; vT = instanceColor;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,h2=`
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
}`;function db(i={}){let e=new st;e.name="room";let t=new st;t.name="room:bake";let n=new st;n.name="room:live",e.add(t,n);let s={value:1},r=new WeakSet,a=L=>{if(!L||!L.isMeshStandardMaterial||r.has(L))return L;r.add(L);let G=L.onBeforeCompile,le=L.customProgramCacheKey();return L.onBeforeCompile=(ie,xe)=>{G.call(L,ie,xe),ie.uniforms.uLfDim=s,ie.uniforms.uLfDimH=O.uLfFl,ie.fragmentShader=ie.fragmentShader.replace("void main() {",`uniform float uLfDim; uniform vec4 uLfDimH;
void main() {`).replace("#include <opaque_fragment>",`{
  vec2 o = max(-vLfW.xz, vLfW.xz - vec2(400.0, uLfDimH.z));      // how far past the playfield
  outgoingLight = totalEmissiveRadiance + (outgoingLight - totalEmissiveRadiance) * mix(1.0, uLfDim, smoothstep(11.0, 17.0, max(o.x, o.y)));
}
#include <opaque_fragment>`)},L.customProgramCacheKey=()=>le+"|dim",L},o=L=>(i.lit||(G=>G))(a(L)),l=new Map,c=null,u=null,h=null,f=null,d=null,g=null,b=null,p=400,m=800,v=null,_=[],x=[],M=null,S=null,y=null,w=[],I=0,T=new mi(new Uint8Array([0,0,0,255]),1,1);T.needsUpdate=!0;let D=()=>Array.from({length:ir},()=>new C),O={uLfEye:vh,uLfPool:{value:T},uLfPoolR:{value:new lt(0,0,1,1)},uLfWash:{value:new C},uLfDay:{value:1},uLfFl:{value:new lt(.3,.1,800,1)},uLfN:{value:0},uLfA:{value:D()},uLfB:{value:D()},uLfC:{value:D()},uLfS:{value:Array.from({length:ir},()=>new lt)}},F=[],E=L=>(F.push(L),L),U=()=>(typeof i.env=="function"?i.env():i.env)||null,W=(L,G={})=>o(E(new ut(Object.assign({color:Kn(L.col||L.base||"#cccccc"),roughness:L.rough==null?.6:L.rough,metalness:L.metal==null?.1:L.metal},L.env!=null&&U()?{envMap:U(),envMapIntensity:L.env}:{},G)))),k=(L,G,le=!0)=>(G.castShadow=le&&v.shadows,G.receiveShadow=!0,L.add(G),G),q=(L,G)=>E(new _t({color:Kn(L).multiplyScalar(G),toneMapped:!1}));function B(){for(let L of[t,n])for(;L.children.length;)L.remove(L.children[0]);for(let L of F.splice(0))L.dispose&&L.dispose();_=[],x=[],S=y=u=f=g=null,O.uLfPool.value=T}function V(){let L=b.floor,G=L.env==null?.38:L.env,le,ie;if(L.layout&&c){let se=u=E(new $t(c)),he=i.fit(m);se.colorSpace=Ge,se.minFilter=cn,se.magFilter=bt,se.anisotropy=8,le=W({base:"#ffffff",rough:L.rough,metal:L.metal,env:G},Object.assign({map:se,color:new Ue(nr,nr,nr)},Ll(O,!0))),ie=(N,ae)=>[he.u[0]+(he.u[1]-he.u[0])*N/p,1-(he.v[0]+(he.v[1]-he.v[0])*ae/m)]}else{let{map:se,normal:he}=ub(L,v),N=L.tex.rep;le=W({base:"#ffffff",rough:L.rough,metal:L.metal,env:G},Object.assign({map:se,normalMap:he},Ll(O))),he&&le.normalScale.set(.9,.9),ie=(ae,K)=>[ae/N,-(K-m/2)/N]}let xe=new pe(E(bh(0,p,0,m,0,ie)),le);xe.receiveShadow=!0,xe.name="floor",t.add(xe);let oe=b.markings;if(oe.ends==="spray")return z(oe,G);let Re=2,R=Math.round(p*Re),A=Math.round(m*Re),Y=Zi(R,A),J=Y.getContext("2d");J.scale(Re,Re);let ce=12;for(let[se,he]of[[0,!0],[m-ce,!1]])if(oe.ends==="hazard"){J.save(),J.beginPath(),J.rect(0,se,p,ce),J.clip(),J.fillStyle="#20262e",J.fillRect(0,se,p,ce),J.fillStyle=oe.endCol;for(let N=-24;N<p+24;N+=16)J.beginPath(),J.moveTo(N,se+ce),J.lineTo(N+8,se+ce),J.lineTo(N+17,se),J.lineTo(N+9,se),J.closePath(),J.fill();J.restore(),J.fillStyle="rgba(255,255,255,.25)",J.fillRect(0,he?se+ce-.6:se,p,.6)}else oe.ends==="line"&&(J.fillStyle=oe.endCol,J.fillRect(0,he?se+ce-2:se,p,2));if(oe.center&&oe.center!=="light"){let se=m/2;if(J.save(),J.shadowColor=oe.centerCol,J.shadowBlur=5,J.fillStyle=oe.centerCol,oe.center==="dashed")for(let he=4;he<p-4;he+=20)J.fillRect(he,se-.9,13,1.8);else J.fillRect(0,se-.9,p,1.8);J.restore(),J.fillStyle="rgba(60,70,84,.35)";for(let he of[2,p-6])J.fillRect(he,se-2.5,4,5)}for(let[se,he]of oe.drains||[]){let N=se*p,ae=he*m,K=13;J.fillStyle="#3d4550",J.beginPath(),J.arc(N,ae,K,0,7),J.fill(),J.fillStyle="#9aa4ae",J.beginPath(),J.arc(N,ae,K-1.6,0,7),J.fill(),J.fillStyle="#2b323b";for(let Pe=-3;Pe<=3;Pe++){let Te=Math.sqrt(Math.max(0,(K-3.5)**2-(Pe*2.6)**2));J.fillRect(N-Te,ae+Pe*2.6-.8,Te*2,1.6)}}let me=new $t(Y);me.colorSpace=Ge,me.anisotropy=8,E(me);let Le=W({base:"#ffffff",rough:L.rough,metal:L.metal*.5,env:L.env==null?.38:L.env},Object.assign({map:me,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Ll(O))),ue=new pe(E(bh(0,p,0,m,.05,(se,he)=>[se/p,1-he/m])),Le);ue.receiveShadow=!0,ue.renderOrder=1,ue.name="markings",t.add(ue)}let ne=16;function z(L,G){let le=Math.min(4.8,v.tex/214),ie=(xe,oe,Re,R,A)=>{let Y=Ji(["spray",xe,L.id,le,Math.round(Re)].join("|"),R,{clamp:!0}),J=W({base:"#ffffff",rough:.72,metal:.04,env:G},Object.assign({map:Y,color:new Ue(nr,nr,nr),transparent:!!A,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Ll(O,!0))),ce=new pe(E(bh(0,p,oe,oe+Re,.05,(me,Le)=>[me/p,1-(Le-oe)/Re])),J);ce.receiveShadow=!0,ce.renderOrder=1,ce.name="markings",t.add(ce)};ie("far",0,ne,()=>Qa(p,ne,le,L.sprays,11,!1)),ie("near",m-ne,ne,()=>Qa(p,ne,le,L.sprays,29,!0)),L.center&&ie("mid",m/2-8,16,()=>mh(p,16,le,L.centerCol,L.dots,7),!0)}function j(L,G){let le=L.art||{},ie=L.size,xe;if(le.art==="image"?xe=le.img?lp(le.img):null:xe=Ji("decal|"+L.decal,()=>XS(le.art,le.col,xh(L.decal)),{clamp:!0}),!xe)return null;let[oe,Re,R]=Ye(L),A=L.on==="wall",Y=E(new At(ie,ie)),J=new pe(Y,W({base:"#ffffff",rough:.7,metal:0},Object.assign({map:xe,transparent:!0,opacity:L.opacity,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-G*.01,polygonOffsetUnits:-2},L.on==="floor"?Ll(O):{})));return A?(J.position.set(oe,R||60,Re+.3),J.rotation.set(0,-(L.yaw||0)*eo,-L.rot*eo)):(J.position.set(oe,.08+G*.002,Re),J.rotation.set(-Math.PI/2,0,-L.rot*eo)),J.receiveShadow=!0,J.renderOrder=2,J.name="decal:"+L.decal,J}let H=[],Z=[],ee=[];function ye(){let L=b.curb,G=je().curb,le=W({col:L.top,rough:L.rough,metal:L.metal}),ie=W(L),xe=[ie,ie,le,ie,ie,ie],oe=[[-G.side,0,-G.far,m+G.near,0,G.h],[p,p+G.side,-G.far,m+G.near,0,G.h],[0,p,-G.far,0,0,G.h],[0,p,m,m+G.near,0,G.hNear]];for(let Re of oe){let R=Vr(...Re,xe);R.name="curb",k(n,R)}}function Q(){let L=b.railing,G=je().curb,le=b.lighting,ie=b.lights,xe=ie.corner,oe=Ce=>ie.tubes[Ce%ie.tubes.length],Re={},R=[],A=[],Y=[],J=[],ce=[],me=(Ce,we,He,it,ht,kt,Gt=3)=>{(Re[it]=Re[it]||[]).push([Ce,we,He+.6,kt?Gt:ht,1.2,kt?ht:Gt]),Z.push([Ce,we,He+1.3,it,ht/2,kt,15]),H.push([Ce,we,He+1,it,78,0,kt?0:ht/2,kt?ht/2:0])},Le=E(new wt(1,1,1)),ue=()=>{for(let[Ce,we]of Object.entries(Re))k(n,tr(Le,q(jn(Ce,"#ffffff",.42),1.25),we),!1).name="curb:lights"};if(L.style==="pipes")return ve(L,G,ie,me),ue();let se=L.h,he=G.h,N=-G.side+4,ae=p+G.side-4,K=-G.far+4,Pe=m+G.near-4,Te=Math.max(2,Math.round((m+G.far+G.near)/L.spacing)),De=(Pe-K)/Te;for(let Ce=1;Ce<Te;Ce++){let we=K+Ce*De;R.push([N,we,he+(se+3)/2,4.5,se+3,4.5],[ae,we,he+(se+3)/2,4.5,se+3,4.5])}let Be=4;for(let Ce=1;Ce<Be;Ce++){let we=p*Ce/Be;R.push([we,K,he+(se+3)/2,4.5,se+3,4.5]),R.push([we,Pe,G.hNear+(se*.7+3)/2,4.5,se*.7+3,4.5])}for(let[Ce,we,He,it]of[[N,K,he,se+8],[ae,K,he,se+8],[N,Pe,G.hNear,se*.7+8],[ae,Pe,G.hNear,se*.7+8]])A.push([Ce,we,He+it/2,9,it,9]);let ot=[K,...Array.from({length:Te-1},(Ce,we)=>K+(we+1)*De),Pe],Oe=[N,...Array.from({length:Be-1},(Ce,we)=>p*(we+1)/Be),ae],Ne=(Ce,we)=>[(Ce+we)/2,Math.abs(we-Ce)];for(let Ce=0;Ce<ot.length-1;Ce++){let[we,He]=Ne(ot[Ce],ot[Ce+1]);for(let it of[N,ae])Y.push([it,we,he+se/2,xp,se,He-4.5]),J.push(oe(Ce)),ce.push([it,we,he+se*.5,1.4,1.4,He],[it,we,he+se,2.2,2.2,He]);for(let it of[-G.side+9.5,p+G.side-9.5])me(it,we,G.h,oe(Ce),He*ie.fill,1)}for(let Ce=0;Ce<Oe.length-1;Ce++){let[we,He]=Ne(Oe[Ce],Oe[Ce+1]);Y.push([we,K,he+se/2,He-4.5,se,xp]),J.push(oe(Ce)),ce.push([we,K,he+se*.5,He,1.4,1.4],[we,K,he+se,He,2.2,2.2]),Y.push([we,Pe,G.hNear+se*.35,He-4.5,se*.7,xp]),J.push(oe(Ce)),ce.push([we,Pe,G.hNear+se*.35,He,1.4,1.4],[we,Pe,G.hNear+se*.7,He,2.2,2.2]),me(we,-G.far+9,G.h,oe(Ce),He*ie.fill,0),me(we,m+G.near-9,G.hNear,oe(Ce),He*ie.fill,0)}for(let[Ce,we,,,He]of A)H.push([Ce+(Ce<p/2?5:-5),we+(we<m/2?5:-5),(we<m/2?he:G.hNear)+He*.72,xe,30,26]);{let Ce=W({col:L.post,rough:.35,metal:L.style==="bars"?.3:.7});k(n,tr(Le,Ce,R)).name="rail:posts",k(n,tr(Le,Ce,A)).name="rail:corners";let we=A.map(([He,it,ht,,kt])=>[He+(He<p/2?4.6:-4.6),it+(it<m/2?4.6:-4.6),ht+kt*.22,1.2,kt*.3,1.2]);if(k(n,tr(Le,q(xe,1.6*Math.max(.6,le.glow)),we),!1).name="rail:corner-lamps",L.style==="glass"){let He=Math.min(1.15,(le.key.k+le.hemi.k)/3),it=E(new vt({uniforms:{uCol:{value:Kn(L.glass)},uSky:{value:Kn(le.hemi.sky)},uG:{value:new lt(He,.75+.35*le.glow,5.4,ie.fill)}},vertexShader:u2,fragmentShader:h2,transparent:!0,depthWrite:!1,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,blendSrcAlpha:Dr,blendDstAlpha:zt})),ht=tr(Le,it,Y);J.forEach((Gt,Rn)=>ht.setColorAt(Rn,Kn(Gt))),ht.renderOrder=3,ht.name="rail:glass",n.add(ht);let kt=Y.map(Gt=>[Gt[0],Gt[1],Gt[2]+Gt[4]/2-.9,Gt[3],1.8,Gt[5]]);k(n,tr(Le,E(new _t({colorWrite:!1,depthWrite:!1})),kt)).name="rail:glass-shadow"}else L.style==="bars"&&(k(n,tr(Le,Ce,ce)).name="rail:bars")}ue()}function X(){let L=b.markings,G=je().curb;if(L.center!=="light")return;let le=L.light.length,ie=p/le,xe=m/2;if([...L.light].forEach((R,A)=>{let Y=(A+.5)*ie,J=ie/2-.9,ce=L.cols[R];ee.push([Y,xe,.3,ce,J,0,13]),H.push([Y,xe,1,jn(ce,"#000000",.35),34,0,J,0]);let me=new pe(E(fb([[Y-J,Y+J,xe-.85,xe+.85]],.25)),q(jn(ce,"#ffffff",.5),1.15));me.renderOrder=3,me.name="mid:line",t.add(me)}),b.railing.style==="pipes")return;let oe=W({col:"#1b2029",rough:.4,metal:.6}),Re=L.centerCol;for(let R of[-5,p+5])k(n,Vr(R-5,R+5,xe-10,xe+10,G.h,G.h+5,oe)).name="mid:end",Z.push([R,xe,G.h+6.2,Re,5.5,1,15]);k(n,tr(E(new wt(1,1,1)),q(jn(Re,"#ffffff",.42),1.25),[-5,p+5].map(R=>[R,xe,G.h+5.3,3,1.2,12])),!1).name="curb:lights"}function ve(L,G,le,ie){let xe=L.r,oe=-G.side+xe-.6,Re=p-oe,R=-G.far/2,A=m+G.near/2,Y=G.h+1.4+xe,J=2*Math.PI*xe,ce=400,me=le.corner,Le=["pipe",xe,(L.sprays||[]).join()].join("|"),ue=(Ne,Ce)=>Ji(Le+"|"+Ne,()=>gh(J,ce,192,Math.min(1536,v.tex*1.5),L.sprays,Ne,5),{data:Ce}),se=ue("orm",!0),he=W({col:"#ffffff",rough:1,metal:1},{map:ue("col"),roughnessMap:se,metalnessMap:se}),N=W({col:L.post,rough:.36,metal:.72}),ae=W({col:jn(L.post,"#000000",.62),rough:.5,metal:.6}),K=(Ne,Ce,we,He,it,ht,kt,Gt=!0)=>{let Rn=new pe(E(Ne),Ce);return Rn.position.set(we,it,He),ht&&Rn.rotation.set(...ht),Rn.name=kt,k(n,Rn,Gt)},Pe=[Math.PI/2,0,0],Te=(Ne,Ce,we)=>new wt(Ne,we,Ce),De={},Be=Ne=>De[Ne]=De[Ne]||q(jn(Ne,"#ffffff",.4),1.25),ot=Math.max(3,Math.round((m+G.far+G.near)/L.spacing)),Oe=(A-R)/ot;for(let[Ne,Ce]of[[oe,1],[Re,-1]]){let we=A-R,He=new It(xe,xe,we,22,1,!0),it=He.attributes.uv;for(let ht=0;ht<it.count;ht++)it.setY(ht,it.getY(ht)*we/ce+(Ce>0?0:.47));K(He,he,Ne,(R+A)/2,Y,Pe,"rail:pipe");for(let ht=1;ht<ot;ht++){let kt=R+ht*Oe,Gt=le.tubes[(ht-1)%le.tubes.length],Rn=Ce*.3,ss=xe+2.1;K(Te(G.side-.6,17,3.4),ae,Ne,kt,G.h+1.7,null,"rail:clamp"),K(new It(xe+1.2,xe+1.2,21,22),ae,Ne,kt,Y,Pe,"rail:clamp");for(let Us of[-9.4,9.4])K(new It(xe+2.4,xe+2.4,3.2,22),N,Ne,kt+Us,Y,Pe,"rail:clamp"),K(new It(1.1,1.1,1.2,8),ae,Ne,kt+Us,Y+xe+2.7,null,"rail:clamp");K(Te(5.8,15.4,1.8),N,Ne+Math.sin(Rn)*(ss-.5),kt,Y+Math.cos(Rn)*(ss-.5),[0,0,-Rn],"rail:clamp");let ur=Ne+Math.sin(Rn)*(ss+.6),fi=Y+Math.cos(Rn)*(ss+.6);K(Te(2.5,12.6,1.3),Be(Gt),ur,kt,fi,[0,0,-Rn],"rail:lamps",!1),Z.push([ur,kt,fi+1,Gt,6.3,1,11])}for(let ht=0;ht<ot;ht++)ie(Ce>0?-1:p+1,R+(ht+.5)*Oe,G.h,le.tubes[ht%le.tubes.length],Oe-25,1,1.6)}for(let[Ne,Ce]of[[oe,R],[Re,R],[oe,A],[Re,A]]){let we=Ce<m/2,He=we?G.h:G.hNear,it=we?L.h:L.h*.7,ht=He+it,kt=Ne<p/2?1:-1,Gt=we?.62:.3;K(Te(G.side+2,G.side+2,3),ae,Ne,Ce,He+1.5,null,"rail:post"),K(new It(xe+1.5,xe+2.2,it,22),N,Ne,Ce,He+it/2,null,"rail:post"),K(new In(xe+1.5,22,8,0,2*Math.PI,0,Math.PI/2),N,Ne,Ce,ht,null,"rail:post"),K(new xn(5.2,2.3,10,24),N,Ne,Ce-1,ht+5.4,[-Math.PI/2+Gt,0,0],"rail:post"),K(new xn(xe+2.1,.95,8,28),Be(me),Ne,Ce,He+it*.66,[Math.PI/2,0,0],"rail:lamps",!1),H.push([Ne+kt*4,Ce+(we?6:-6),He+it*.66,me,44,30])}for(let Ne=0;Ne<4;Ne++)for(let Ce of[1,0])ie(p*(Ne+.5)/4,Ce?-3.5:m+3.5,Ce?G.h:G.hNear,le.tubes[Ne%le.tubes.length],p/4*le.fill,0,2);for(let[Ne,Ce]of[[R,1],[A,0]]){let we=Ce?G.h:G.hNear,He=Ce?1:-1;K(Te(p-4,5.6,5),N,p/2,Ne-He*1.6,we+2.5,null,"rail:beam"),K(Te(p-4,1.6,1.4),ae,p/2,Ne+He*4.4,we+.7,null,"rail:beam");for(let it of[9,p-9]){K(Te(15,7.2,6.4),ae,it,Ne-He*1.6,we+3.2,null,"rail:beam");for(let ht of[-4,4])K(new It(1.1,1.1,1,8),N,it+ht,Ne-He*1.6,we+6.8,null,"rail:beam")}}}function Ae(){let L=b.deck;if(L.pic&&h){let me=f=E(new $t(h));me.colorSpace=Ge,me.wrapS=me.wrapT=An,me.minFilter=cn,me.magFilter=bt,me.anisotropy=8}let{map:G,normal:le,glow:ie}=f?{map:f}:ub(L,v),xe=f?L.pic.rep:L.tex.rep,oe=je().curb,Re=je().wallY-10,R=m+320,A=-420,Y=p+420,J=W({base:"#ffffff",rough:L.rough,metal:L.metal,env:L.env==null?.38:L.env},ie?{map:G,normalMap:le,emissive:Kn(L.glow.col),emissiveMap:ie,emissiveIntensity:L.glow.k}:Object.assign({map:G,normalMap:le},f?{color:new Ue(gp,gp*.97,gp*.9)}:null));ie&&x.push(me=>{J.emissiveIntensity=L.glow.k*(.84+.16*Math.sin(me*1.3))});let ce=(me,Le)=>[me/xe,-Le/xe];for(let[me,Le,ue,se]of[[A,-oe.side,Re,R],[p+oe.side,Y,Re,R],[-oe.side,p+oe.side,Re,-oe.far],[-oe.side,p+oe.side,m+oe.near,R]]){let he=new pe(E(bh(me,Le,ue,se,0,ce)),J);he.receiveShadow=!0,he.name="deck",n.add(he)}ie&&(J.userData.breathes=!0)}function Ie(){if(!d)return;let L=i.around,G=je().curb,le=24,ie=-L.side,xe=p+L.side,oe=-L.far,Re=m+L.near,R=400+2*L.side,A=L.far+L.board+L.near,Y=[ie,ie+le,-G.side,p+G.side,xe-le,xe],J=[oe,oe+le,-G.far,0,m,m+G.near,Re-le,Re],ce=[],me=[],Le=[],ue=[],se=[],he=Te=>(Te<=0?L.far+Te:Te<m?L.far+Te/m*L.board:L.far+L.board+Te-m)/A;for(let Te of J)for(let De of Y)ce.push(De,.1,Te),me.push(0,1,0),Le.push((De-ie)/R,1-he(Te)),ue.push(1,1,1,De===ie||De===xe||Te===oe||Te===Re?0:1);for(let Te=0;Te<J.length-1;Te++)for(let De=0;De<Y.length-1;De++){if(De===2&&Te>=2&&Te<=4)continue;let Be=Te*Y.length+De,ot=Be+Y.length;se.push(Be,ot,Be+1,Be+1,ot,ot+1)}let N=E(new pt);N.setIndex(se);for(let[Te,De,Be]of[["position",ce,3],["normal",me,3],["uv",Le,2],["color",ue,4]])N.setAttribute(Te,new Xe(new Float32Array(De),Be));let ae=Math.min(1,nr/(b.lighting.here==null?1:b.lighting.here)),K=g=E(new $t(d));K.colorSpace=Ge,K.minFilter=cn,K.magFilter=bt,K.anisotropy=8;let Pe=new pe(N,W({base:"#ffffff",rough:.86,metal:.02,env:.38},{map:K,color:new Ue(ae,ae,ae),vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Pe.receiveShadow=!0,Pe.renderOrder=-1,Pe.name="around",n.add(Pe)}function Ee(){if(!f)return;let L=je().curb,G=a2,le=[],ie=[],xe=[];for(let[R,A]of G)for(let[Y,J]of[[-L.side-R,-L.far-R],[p+L.side+R,-L.far-R],[p+L.side+R,m+L.near+R],[-L.side-R,m+L.near+R]])le.push(Y,.2,J),ie.push(0,0,0,A);for(let R=0;R<G.length-1;R++)for(let A=0;A<4;A++){let Y=R*4+A,J=R*4+(A+1)%4,ce=Y+4,me=J+4;xe.push(Y,J,ce,J,me,ce)}let oe=E(new pt);oe.setIndex(xe);for(let[R,A,Y]of[["position",le,3],["color",ie,4]])oe.setAttribute(R,new Xe(new Float32Array(A),Y));let Re=new pe(oe,E(new _t({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ot,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})));Re.renderOrder=-.5,Re.name="shade",n.add(Re)}function re(){let L=b.walls;if(!L.col)return;let G=je().wallY,le=je().benchY,ie=je().benchZ,xe=L.gen||"wall",oe={gen:xe,rep:160,base:L.col,tint:L.tint||L.col,joint:L.seam,seam:L.seam,trim:L.trim,grain:.03},Re="wall|"+JSON.stringify(oe)+v.tex,R=Ji(Re,()=>{let J=Math.min(512,v.tex),ce=Zi(J,J);return rr(ce.getContext("2d"),J,oe,"col",3),ce}),A=W({base:"#ffffff",rough:xe==="rock"?.92:.75,metal:.05},{map:R});L.lit&&(A.emissive=Kn(L.seam),A.emissiveIntensity=1.3,A.emissiveMap=Ji(Re+"|e",()=>{let J=Math.min(512,v.tex),ce=Zi(J,J);return rr(ce.getContext("2d"),J,oe,"e",3),ce}));let Y=new pe(E(new At(p+840,L.h)),A);if(Y.position.set(p/2,L.h/2,G),Y.receiveShadow=!0,Y.name="wall",R.repeat.set((p+840)/160,xe==="wainscot"?1:L.h/160),A.emissiveMap&&A.emissiveMap.repeat.copy(R.repeat),n.add(Y),L.trim){let J=L.glow||L.id==="dark-panels"?q(L.trim,1.3*Math.max(.6,b.lighting.glow)):W({col:L.trim,rough:.4,metal:.6});k(n,Vr(-420,p+420,G,G+3,0,8,J),!1).name="wall:trim",L.trimTop!==!1&&L.h>125&&(k(n,Vr(-420,p+420,G,G+2,118,121,J),!1).name="wall:trim")}k(n,Vr(-90,p+90,le-24,le+22,0,ie-3,W({col:L.bench,rough:.6,metal:.05}))).name="bench",k(n,Vr(-94,p+94,le-27,le+25,ie-3,ie,W({col:L.benchTop,rough:.35,metal:.4}))).name="bench:top"}async function Se(L){w=[];let G=b.props.slice(0,v.maxProps);await Promise.all([...new Set(G.map(le=>le.asset))].map(async le=>{let ie=G.find(Re=>Re.asset===le).meta,xe=le+"|"+JSON.stringify(ie)+"|"+v.tex;if(l.has(xe))return;let oe=L&&L[le]&&L[le].glb;if(!oe){w.push(`${le}: no model data in the asset pack`);return}try{l.set(xe,await ab(ie,oe,{tex:v.tex,shadows:v.shadows,lit:o}))}catch(Re){w.push(String(Re&&Re.message||Re))}}))}function ge(){let L=0;b.props.slice(0,v.maxProps).forEach((G,le)=>{let ie=l.get(G.asset+"|"+JSON.stringify(G.meta)+"|"+v.tex);if(!ie)return;let xe=v.anim&&G.anim!==!1&&!!G.meta.anim&&L<je().animated,oe=ob(ie,{anim:xe});oe.tick&&(L++,x.push(oe.tick),oe.obj.userData.moves=!0);let[Re,R,A]=Ye(G),Y=G.scale||1;oe.obj.position.set(Re,A,R),oe.obj.rotation.set(0,-(G.yaw||0)*eo,0),oe.obj.scale.setScalar(Y),oe.obj.traverse(J=>{J.isMesh&&(J.castShadow=v.shadows)}),oe.obj.name="prop:"+G.asset,oe.obj.userData.prop=le,n.add(oe.obj),_.push({kind:"prop",i:le,id:G.id,obj:oe.obj,size:ie.size.map(J=>J*Y)})})}function _e(){b.banners.forEach((L,G)=>{let le=L.art||{},ie=L.scale||1,xe=(le.w||100)*ie,oe=(le.h||30)*ie,Re=le.art==="image"?le.img?lp(le.img):null:Ji("banner|"+L.banner,()=>jS(Object.assign({name:L.banner},le)),{clamp:!0});if(!Re)return;let[R,A,Y]=Ye(L),J=new st,ce=le.art==="neon",me=new pe(E(new At(xe,oe)),W({base:"#ffffff",rough:.55,metal:0},ce?{map:Re,emissive:Kn("#ffffff"),emissiveMap:Re,emissiveIntensity:.9*Math.max(.7,b.lighting.glow)}:{map:Re}));if(me.position.z=.8,J.add(me),L.slot&&L.slot.startsWith("rail"))me.material.side=Ot;else{let Le=Vr(-xe/2-2,xe/2+2,-.8,.4,-oe/2-2,oe/2+2,W({col:"#2a313b",rough:.4,metal:.6}));Le.position.set(0,0,0),Le.rotation.set(0,0,0),J.add(Le),Le.castShadow=v.shadows}J.position.set(R,Y,A),J.rotation.y=-(L.yaw||0)*eo,J.name="banner:"+L.banner,n.add(J),_.push({kind:"banner",i:G,id:L.id,obj:J})})}function fe(){b.decals.forEach((L,G)=>{let le=j(L,G);if(!le)return;let[ie,xe]=Ye(L);(L.on==="floor"&&ie>-4&&ie<p+4&&xe>-4&&xe<m+4?t:n).add(le),_.push({kind:"decal",i:G,id:L.id,obj:le})})}function qe(){let L=b.lights,G=b.floor,le=i.cam&&i.cam(m),ie=le?le.eye:{x:p/2,y:m*.7,z:1700},xe=(ie.z+bp)/ie.z,oe=me=>{let Le=me*.5*(1/bp+1/ie.z);return 1/(Le*Le)},Re=(me,Le,ue)=>me.set(ie.x+(Le*p-ie.x)*xe,bp,ie.y+(ue*m-ie.y)*xe),R=L.over.slice(0,ir);R.forEach((me,Le)=>{Re(O.uLfA.value[Le],me.at[0],me.at[1]),Re(O.uLfB.value[Le],me.at[0],me.at[1]+me.len);let ue=to(me.col);O.uLfC.value[Le].set(ue[0]*me.k,ue[1]*me.k,ue[2]*me.k),O.uLfS.value[Le].set(oe(me.w),oe(me.halo),me.soft,me.lit/Math.max(.05,me.k))}),O.uLfN.value=R.length,s.value=b.lighting.room==null?1:b.lighting.room,O.uLfDay.value=b.lighting.floor==null?1:b.lighting.floor;let A=L.wash?to(L.wash[0]):[0,0,0],Y=L.wash?L.wash[1]:0;O.uLfWash.value.set(A[0]*Y,A[1]*Y,A[2]*Y);let J=to(G.tex.base),ce=(J[0]*.2126+J[1]*.7152+J[2]*.0722)*(G.layout&&c?nr:1);O.uLfFl.value.set(G.gloss==null?.3:G.gloss,Math.max(.004,ce),m,1)}function ke(){let L=b.lighting;if(qe(),v.glows&&H.length){let G=E(new pt),le=[],ie=[],xe=[];for(let[oe,Re,R,A,,Y]of H.filter(J=>J[5])){le.push(oe,R,Re);let J=to(A);ie.push(J[0],J[1],J[2]),xe.push(Y)}G.setAttribute("position",new Xe(new Float32Array(le),3)),G.setAttribute("color",new Xe(new Float32Array(ie),3)),G.setAttribute("size",new Xe(new Float32Array(xe),1)),S=new gs(G,E(new vt(Object.assign({uniforms:{uHalf:{value:500},uK:{value:L.glow}},vertexShader:$S,fragmentShader:QS,transparent:!0,depthWrite:!1},pp)))),S.frustumCulled=!1,S.renderOrder=6,S.name="glows",n.add(S);for(let[oe,Re]of[[n,Z],[t,ee]])if(Re.length){let R=new pe(E(n2(Re)),E(new vt(Object.assign({uniforms:{uK:{value:L.glow}},vertexShader:e2,fragmentShader:t2,transparent:!0,depthWrite:!1,side:Ot},pp))));R.frustumCulled=!1,R.renderOrder=5,R.name="glows:tubes",oe.add(R)}}if(v.pools&&L.pools>0&&H.length){let G=je().curb,le=-G.side-120,ie=p+G.side+120,xe=je().wallY,oe=m+G.near+120,Re=r2(H,L.pools,{x:le,y:xe,w:ie-le,h:oe-xe});E(Re.tex);let R={uL:{value:Re.tex},uR:{value:new lt(le,xe,Re.size[0],Re.size[1])}};O.uLfPool.value=Re.tex,O.uLfPoolR.value.copy(R.uR.value);let A=E(new vt(Object.assign({uniforms:R,vertexShader:i2,fragmentShader:s2,transparent:!0,depthWrite:!1},pp)));y=new pe(E(fb([[le,0,xe,oe],[p,ie,xe,oe],[0,p,xe,0],[0,p,m,oe]],.2)),A),y.frustumCulled=!1,y.renderOrder=4,y.name="pools",n.add(y)}}let je=()=>typeof i.world=="function"?i.world():i.world,Ye=L=>{let G=L.at||[0,0,0],le=L.from||"far";return[G[0],le==="near"?m+G[1]:le==="mid"?m/2+G[1]:G[1],G[2]||0]};function ct(){B(),H.length=Z.length=ee.length=0,I++,V(),ye(),Q(),X(),Ae(),re(),ap(n,{keep:E,drop:L=>L.geometry.dispose()});for(let L of n.children)L.material&&L.material.userData&&L.material.userData.breathes&&(L.userData.moves=!0);Ie(),Ee(),fe(),_e(),ge(),ke(),M=$()}function $(){let L={calls:0,tris:0,bakeCalls:0,props:0,decals:0,banners:0,lamps:H.length,animated:x.length},G=(le,ie)=>le.traverse(xe=>{if(!(xe.isMesh||xe.isPoints)||!xe.visible)return;let oe=xe.geometry,Re=(oe.index?oe.index.count:oe.attributes.position.count)/(xe.isPoints?1:3),R=xe.isInstancedMesh?xe.count:1,A=Array.isArray(xe.material)?Math.max(1,oe.groups.length):1;ie==="live"?(L.calls+=A,L.tris+=(xe.isPoints?0:Re*R)|0):L.bakeCalls+=A});G(n,"live"),G(t,"bake");for(let le of _)L[le.kind+"s"]++;return L}return{group:e,bake:t,live:n,get spec(){return b},get H(){return m},get made(){return _},get errors(){return w},get version(){return I},async set(L,G={}){let[le,ie,xe]=await Promise.all([L.floor.layout,L.deck.pic,L.deck.around].map(oe=>oe?lb(oe):null));return b=L,c=le,h=ie,d=i.around?xe:null,p=G.W||400,m=G.H||m,v=G.quality||v||{shadows:!0,glows:!0,anim:!0,tex:1024,maxProps:14,pools:!0,normals:!0},await Promise.all([Se(G.assets||{}),...[...L.decals,...L.banners].map(oe=>oe.art&&oe.art.art==="image"&&oe.art.img).filter(Boolean).map(op)]),ct(),M},resize(L){return b&&Math.abs(L-m)>.01&&(m=L,ct()),M},rebuild(){return b&&ct(),M},update(L,G,le){for(let ie of x)ie(L,G);S&&le&&(S.material.uniforms.uHalf.value=le)},stats(){return M},get painted(){return c?[c.naturalWidth,c.naturalHeight]:null},get ground(){return f?[h.naturalWidth,h.naturalHeight]:null},get around(){return g?[d.naturalWidth,d.naturalHeight]:null},rest(){for(let L of[u,f,g])L&&L.dispose()},lamps:()=>H.slice(),dispose(){B(),l.clear()},at:Ye}}function sr(i,e,t){let{hemi:n,sun:s,scene:r,renderer:a,LIT:o}=i;if(!e)return n.color.setHex(t.hemi.sky,Ge),n.groundColor.setHex(t.hemi.ground,Ge),n.intensity=t.hemi.k,s.color.setHex(t.sun.col,Ge),s.intensity=t.sun.k,r.environmentIntensity=t.env,a.toneMappingExposure=t.exposure,{sun:t.sun.k,hemi:t.hemi.k};if(n.color.copy(Kn(e.hemi.sky)),n.groundColor.copy(Kn(e.hemi.ground)),n.intensity=e.hemi.k,e.tint&&n.color.lerp(Kn(e.tint),.3),s.color.copy(Kn(e.key.col)),s.intensity=e.key.k,r.environmentIntensity=e.env,a.toneMappingExposure=e.exposure,o){let l=e.sun&&qS(e.sun.mask);l?(o.mask.value=l,o.k.value=e.sun.k):(sr.dark||(sr.dark=new mi(new Uint8Array([0,0,0,255]),1,1),sr.dark.needsUpdate=!0),o.mask.value=sr.dark,o.k.value=0)}return{sun:e.key.k,hemi:e.hemi.k}}var yp=Math.PI/180,Li=(i,e,t)=>Math.max(e,Math.min(t,i)),f2=i=>1-Math.pow(1-i,3);function pb(i){let e={open:!1,host:null,cv:null,home:null,W:400,H:800,spec:null,mode:"orbit",bcam:null,on:{},things:null,lamp:[-200,300,650],raf:0,last:0,t:0,frames:0,dpr:1,inset:[0,0],fly:null,frameMs:[]},t=new un(40,1,2,9e3),n={tx:200,tz:400,th:0,ph:.9,d:1400,vth:0,vph:0},s={ph:[.06,1.36],d:[160,3600]};function r(){let z=t.aspect||.5,j=Math.tan(t.fov*yp/2),H=j*z;return Li(290/Math.max(.05,Math.min(H,j*1.25)),600,2600)}function a(){let z={tx:e.W/2,tz:e.H*.47,th:0,ph:.84,d:r()};if(!e.host)return z;let j=Object.assign({},n),[H,Z]=E(),ee=new C,ye=e.inset[0]*e.dpr+6*e.dpr,Q=Z-e.inset[1]*e.dpr-6*e.dpr,X=[[e.W/2,e.H+40,0],[e.W/2,-175,40],[-30,e.H,0],[e.W+30,e.H,0]],ve=Math.min(z.d,900);for(let Ae=0;Ae<60&&(Object.assign(n,z,{d:ve}),o(),!X.every(([Ee,re,Se])=>{ee.set(Ee,Se,re).project(t);let ge=(ee.x+1)/2*H,_e=(1-ee.y)/2*Z;return ee.z<1&&_e>ye&&_e<Q&&ge>-.01*H&&ge<1.01*H}));Ae++)ve*=1.04;return Object.assign(n,j),o(),Object.assign(z,{d:Li(ve,s.d[0],s.d[1])})}function o(){let z=Math.sin(n.ph),j=Math.cos(n.ph);t.position.set(n.tx+n.d*z*Math.sin(n.th),n.d*j,n.tz+n.d*z*Math.cos(n.th)),t.up.set(0,1,0),t.lookAt(n.tx,0,n.tz),t.near=Math.max(2,n.d*.03),t.far=n.d*5+4e3;let[H,Z]=E(),ee=Math.round((e.inset[1]-e.inset[0])/2)*e.dpr;t.aspect=H/Z,ee?t.setViewOffset(H,Z+2*Math.abs(ee),0,ee>0?2*ee:0,H,Z):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}function l(z){if(e.mode==="battle"&&e.bcam&&!e.fly){hh(z,e.bcam);return}o(),z.matrixWorld.copy(t.matrixWorld),z.matrixWorldInverse.copy(t.matrixWorldInverse),z.projectionMatrix.copy(t.projectionMatrix),z.projectionMatrixInverse.copy(t.projectionMatrixInverse)}function c(z){let j=z.deg*yp,H=z.eye,Z=H.z/Math.cos(j);return{tx:H.x,tz:H.y-Z*Math.sin(j),th:0,ph:j,d:Z}}function u(z,j,H){e.fly={from:{tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},to:z,t0:performance.now(),ms:Math.max(1,j),then:H},n.vth=n.vph=0;let Z=((z.th-n.th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;e.fly.to=Object.assign({},z,{th:n.th+Z})}function h(z){if(e.fly){let j=e.fly,H=Li((performance.now()-j.t0)/j.ms,0,1),Z=f2(H);for(let ee of["tx","tz","th","ph","d"])n[ee]=j.from[ee]+(j.to[ee]-j.from[ee])*Z;H>=1&&(e.fly=null,j.then&&j.then());return}if(!e.drag&&Math.abs(n.vth)+Math.abs(n.vph)>1e-4){n.th+=n.vth*z,n.ph=Li(n.ph+n.vph*z,s.ph[0],s.ph[1]);let j=Math.exp(-z*4.2);n.vth*=j,n.vph*=j}}function f(){n.ph=Li(n.ph,s.ph[0],s.ph[1]),n.d=Li(n.d,s.d[0],s.d[1]),n.tx=Li(n.tx,-260,e.W+260),n.tz=Li(n.tz,-260,e.H+280)}let d=new Map,g=null,b=z=>{let j=e.host.getBoundingClientRect();return{x:z.clientX-j.left,y:z.clientY-j.top}};function p(){let[z,j]=[...d.values()];return{mid:{x:(z.x+j.x)/2,y:(z.y+j.y)/2},dist:Math.hypot(z.x-j.x,z.y-j.y)}}function m(z){if(!e.open||z.button>0&&z.pointerType==="mouse"&&z.button!==2)return;let j=b(z);d.set(z.pointerId,j);try{e.host.setPointerCapture(z.pointerId)}catch{}e.fly&&e.mode==="orbit"&&(e.fly=null),d.size===1?(g={kind:z.button===2||z.shiftKey?"pan":"orbit",start:j,last:j,t:performance.now(),moved:!1},n.vth=n.vph=0,e.drag=!0):d.size===2&&(g=Object.assign({kind:"pinch",moved:!0},p()))}function v(z){if(!d.has(z.pointerId)||!g)return;let j=b(z);if(d.set(z.pointerId,j),g.kind==="pinch"&&d.size>=2){if(e.mode!=="orbit")return;let X=p();X.dist>1&&g.dist>1&&(n.d=Li(n.d*g.dist/X.dist,s.d[0],s.d[1])),x(X.mid.x-g.mid.x,X.mid.y-g.mid.y),g.mid=X.mid,g.dist=X.dist,f();return}let H=j.x-g.last.x,Z=j.y-g.last.y,ee=Math.max(1,performance.now()-g.t)/1e3;if(!g.moved&&Math.hypot(j.x-g.start.x,j.y-g.start.y)>7&&(g.moved=!0),g.last=j,g.t=performance.now(),!g.moved||e.mode!=="orbit")return;if(g.kind==="pan"){x(H,Z),f();return}let ye=e.host.clientHeight||600,Q=2*Math.PI/ye;n.th-=H*Q*.9,n.ph=Li(n.ph-Z*Q*.7,s.ph[0],s.ph[1]),n.vth=-H*Q*.9/ee*.55,n.vph=-Z*Q*.7/ee*.55}function _(z){if(!d.has(z.pointerId))return;d.delete(z.pointerId);try{e.host.releasePointerCapture(z.pointerId)}catch{}if(g&&g.kind==="pinch"){if(d.size===1){let[H]=[...d.values()];g={kind:"orbit",start:H,last:H,t:performance.now(),moved:!0}}else d.size||(g=null,e.drag=!1);return}let j=g;g=null,e.drag=!1,j&&performance.now()-j.t>90&&(n.vth=n.vph=0)}function x(z,j){let H=e.host.clientHeight||600,Z=2*n.d*Math.tan(t.fov*yp/2)/H,ee=Math.cos(n.th),ye=-Math.sin(n.th),Q=-Math.sin(n.th),X=-Math.cos(n.th),ve=1/Math.max(.35,Math.cos(n.ph));n.tx-=(ee*z-Q*j*ve)*Z,n.tz-=(ye*z-X*j*ve)*Z}function M(z){!e.open||e.mode!=="orbit"||(z.preventDefault(),e.fly=null,n.d=Li(n.d*Math.exp(z.deltaY*(z.ctrlKey?.01:.0012)),s.d[0],s.d[1]))}let S=z=>z.preventDefault(),y=new C,w=new C;function I(z,j,H=0){if(!e.open||!e.cv)return null;let Z=i.eye,ee=e.host.getBoundingClientRect(),ye=e.cv.getBoundingClientRect(),Q=(z+ee.left-ye.left)/ye.width*2-1,X=-((j+ee.top-ye.top)/ye.height*2-1);if(y.setFromMatrixPosition(Z.matrixWorld),w.set(Q,X,.5).applyMatrix4(Z.projectionMatrixInverse).applyMatrix4(Z.matrixWorld).sub(y).normalize(),Math.abs(w.y)<1e-5)return null;let ve=(H-y.y)/w.y;return ve<=0?null:{x:y.x+w.x*ve,y:y.z+w.z*ve,z:H}}function T(z,j,H=0){let Z=new C(z,H,j).project(i.eye),ee=e.host.getBoundingClientRect(),ye=e.cv.getBoundingClientRect();return{x:(Z.x+1)/2*ye.width+ye.left-ee.left,y:(1-Z.y)/2*ye.height+ye.top-ee.top,front:Z.z<1}}let D=new Map;function O(z,j,H,Z){if(z!=="markings"&&z!=="railing")return;let ee=(z==="markings"?j.markings:j.railings)[H];if(!ee||ee.ends!=="spray"&&ee.style!=="pipes")return null;let ye=document.createElement("canvas");ye.width=ye.height=Z;let Q=ye.getContext("2d");if(Q.fillStyle="#4b4c56",Q.fillRect(0,0,Z,Z),z==="markings"){let ve=Z/110,Ae=24*ve;Q.drawImage(Qa(110,16,ve*1.5,ee.sprays,11,!1),0,Z*.05,Z,Ae),Q.drawImage(Qa(110,16,ve*1.5,ee.sprays,29,!0),0,Z*.95-Ae,Z,Ae);let Ie=mh(400,16,3,ee.centerCol,ee.dots,7),Ee=Ie.width*.2;Q.drawImage(Ie,Ee*.95,0,Ee,Ie.height,0,Z/2-Z*.1,Z,Z*.2)}else{let X=gh(34,90,180,360,ee.sprays,"col",5),ve=Z*.24,Ae=Z*.5;Q.fillStyle="#1b1c23",Q.fillRect(0,Z*.66,Z,Z*.2),Q.save(),Q.translate(0,ve+Ae),Q.rotate(-Math.PI/2),Q.drawImage(X,45,0,90,360,0,0,Ae,Z),Q.restore();let Ie=(Ee,re,Se,ge,_e)=>{Q.fillStyle=_e,Q.fillRect(Ee,Se,re,ge);let fe=Q.createLinearGradient(0,Se,0,Se+ge);fe.addColorStop(0,"rgba(0,0,0,.45)"),fe.addColorStop(.28,"rgba(255,255,255,.34)"),fe.addColorStop(.5,"rgba(0,0,0,.05)"),fe.addColorStop(1,"rgba(0,0,0,.72)"),Q.fillStyle=fe,Q.fillRect(Ee,Se,re,ge)};Ie(0,Z,ve,Ae,"rgba(0,0,0,0)"),Ie(Z*.3,Z*.4,ve-Z*.03,Ae+Z*.06,"#33353e");for(let Ee of[.27,.65])Ie(Z*Ee,Z*.08,ve-Z*.06,Ae+Z*.12,ee.post);Q.save(),Q.shadowColor=j.lights.spray.tubes[0],Q.shadowBlur=Z*.09,Q.fillStyle="#c9f8ff";for(let Ee=0;Ee<2;Ee++)Q.fillRect(Z*.385,ve+Ae*.34,Z*.23,Z*.085);Q.restore()}return ye.toDataURL("image/png")}function F(z,j,H=160){let Z=z+"|"+j+"|"+H;if(D.has(Z))return D.get(Z);let ee=window.LFArenaKit;if(!ee)return null;let ye=O(z,ee.CATALOG,j,H);if(ye!==void 0)return ye&&D.set(Z,ye),ye;let Q=z==="floor"?ee.CATALOG.floors[j]:z==="deck"?ee.CATALOG.decks[j]:z==="walls"?ee.CATALOG.walls[j]:null;if(!Q||z==="walls"&&!Q.col)return null;if(Q.thumb)return D.set(Z,Q.thumb),Q.thumb;let X=document.createElement("canvas");X.width=X.height=H;let ve=X.getContext("2d");z==="walls"?rr(ve,H,{gen:Q.gen||"wall",rep:160,base:Q.col,tint:Q.tint||Q.col,joint:Q.seam,seam:Q.seam,grain:.03},"col",3):rr(ve,H,Object.assign({},Q.tex,{rep:Q.tex.rep*.75}),"col",xh(j));let Ae=X.toDataURL("image/png");return D.set(Z,Ae),Ae}function E(){let z=Math.max(16,Math.round((e.cv&&e.cv.clientWidth||e.host.clientWidth||360)*e.dpr)),j=Math.max(16,Math.round((e.cv&&e.cv.clientHeight||e.host.clientHeight||640)*e.dpr));return[z,j]}function U(){let z=performance.now(),j=[];try{j=e.things?e.things()||[]:[]}catch{j=[]}i.draw({lab:!0,aim:l,px:E(),floor:{x:0,y:0,w:e.W,h:e.H},things:j,light:{lamp:typeof e.lamp=="function"?e.lamp():e.lamp,board:[e.W,e.H]},fx:null}),e.frames++,e.frameMs.push(performance.now()-z),e.frameMs.length>120&&e.frameMs.shift()}function W(z){if(!e.open)return;e.raf=requestAnimationFrame(W);let j=e.last?Math.min(.05,(z-e.last)/1e3):0;e.last=z,e.t+=j,h(j),f(),U()}async function k(z,j={}){e.open&&B();let H=i.R();if(!H)throw new Error("the 3D arena has not started");return e.host=z,e.cv=H.domElement,e.home={parent:e.cv.parentNode,next:e.cv.nextSibling,style:e.cv.getAttribute("style")},e.W=j.W||400,e.H=j.H||800,e.things=j.things||null,e.on=j.on||{},e.lamp=j.lamp||e.lamp,e.dpr=Math.min(2,Math.max(1,j.dpr||window.devicePixelRatio||1)),e.mode="orbit",e.bcam=null,e.fly=null,e.frames=0,e.frameMs=[],z.appendChild(e.cv),e.cv.removeAttribute("style"),e.floorVis=[i.floor().visible,i.shade().visible],i.floor().visible=!1,i.shade().visible=!1,e.open=!0,z.addEventListener("pointerdown",m),z.addEventListener("pointermove",v),z.addEventListener("pointerup",_),z.addEventListener("pointercancel",_),z.addEventListener("wheel",M,{passive:!1}),z.addEventListener("contextmenu",S),j.spec&&await q(j.spec),Object.assign(n,a(),j.from||{}),e.last=0,e.raf=requestAnimationFrame(W),U(),ne()}async function q(z){e.spec=z;let j=await i.set(z,{W:e.W,H:e.H}),H=i.room();return H&&e.open&&(H.bake.visible=!0),j}function B(){if(!e.open)return;e.open=!1,cancelAnimationFrame(e.raf),e.raf=0;let z=e.host;z.removeEventListener("pointerdown",m),z.removeEventListener("pointermove",v),z.removeEventListener("pointerup",_),z.removeEventListener("pointercancel",_),z.removeEventListener("wheel",M),z.removeEventListener("contextmenu",S),d.clear(),g=null,e.drag=!1,i.floor().visible=e.floorVis?e.floorVis[0]:!0,i.shade().visible=e.floorVis?e.floorVis[1]:!0;let j=i.room();j&&(j.bake.visible=!1),e.home&&e.home.parent&&(e.home.parent.insertBefore(e.cv,e.home.next&&e.home.next.parentNode===e.home.parent?e.home.next:null),e.home.style!=null&&e.cv.setAttribute("style",e.home.style)),e.host=null}function V(z,j){if(z==="battle"&&j){e.bcam=j;let H=c(j),Z=e.mode;e.mode="battle",Z==="orbit"&&(e.back={tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},u(H,650,()=>{e.on.view&&e.on.view("battle")}))}else e.mode==="battle"&&(Object.assign(n,c(e.bcam)),u(e.back||a(),650,()=>{e.on.view&&e.on.view("orbit")})),e.mode="orbit";return e.mode}function ne(){let z=e.frameMs.length?e.frameMs.reduce((j,H)=>j+H,0)/e.frameMs.length:0;return{open:e.open,view:e.mode,flying:!!e.fly,frames:e.frames,ms:+z.toFixed(2),cam:{tx:+n.tx.toFixed(1),tz:+n.tz.toFixed(1),th:+n.th.toFixed(3),ph:+n.ph.toFixed(3),d:+n.d.toFixed(1)},px:e.cv?[e.cv.width,e.cv.height]:null}}return{open:k,close:B,set:q,view:V,info:ne,thumb:F,floorAt:I,project:T,draw:U,home(z=600){e.mode="orbit",u(a(),z)},firstView:()=>a(),fly(z,j=600){u(Object.assign({},n,z),j)},inset(z,j){e.inset=[z||0,j||0]},isOpen:()=>e.open,get orbit(){return Object.assign({},n)},set orbit(z){Object.assign(n,z),f()},get mode(){return e.mode}}}var Dl=new C;function vi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Dl.copy(e),Dl[n]=0,Dl.normalize();let c=.5*a/(a+o),u=1-Dl.angleTo(i)/l;return Math.sign(Dl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var yh=class i extends wt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new C,c=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,b=new C,p=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:b.set(1,0,0),d[v+0]=vi(b,c,"z","y",r,n),d[v+1]=1-vi(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),d[v+0]=1-vi(b,c,"z","y",r,n),d[v+1]=1-vi(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),d[v+0]=1-vi(b,c,"x","z",r,e),d[v+1]=vi(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[v+0]=1-vi(b,c,"x","z",r,e),d[v+1]=1-vi(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[v+0]=1-vi(b,c,"x","y",r,e),d[v+1]=1-vi(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),d[v+0]=vi(b,c,"x","y",r,e),d[v+1]=1-vi(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var _p=i=>()=>(i=(i*9301+49297)%233280)/233280,io=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function Fl(i,e,t){let n=new $t(i);return n.colorSpace=e?Ge:en,n.anisotropy=4,t&&(n.wrapS=n.wrapT=An,n.repeat.set(t,t)),n}function wp(i=3){let[t,n]=io(512),[s,r]=io(512),a=_p(i*977+11);n.fillStyle="#b9bdc4",n.fillRect(0,0,512,512),r.fillStyle="rgb(128,128,128)",r.fillRect(0,0,512,512);for(let o=0;o<260;o++){let l=a()*512,c=a()*512,u=14+a()*70,h=a()>.5,f=n.createRadialGradient(l,c,0,l,c,u),d=h?"255,255,255":"12,18,24";f.addColorStop(0,`rgba(${d},${.05+.07*a()})`),f.addColorStop(1,`rgba(${d},0)`),n.fillStyle=f,n.fillRect(l-u,c-u,u*2,u*2);let g=r.createRadialGradient(l,c,0,l,c,u);g.addColorStop(0,`rgba(${h?"70,70,70":"215,215,215"},.16)`),g.addColorStop(1,"rgba(128,128,128,0)"),r.fillStyle=g,r.fillRect(l-u,c-u,u*2,u*2)}for(let o=0;o<900;o++){let l=a()*512,c=a()*512,u=30+a()*160;n.fillStyle=`rgba(${a()>.5?"255,255,255":"0,6,12"},${.02+.05*a()})`,n.fillRect(c,l,u,1)}for(let o=0;o<70;o++){let l=a()*512,c=a()*512,u=a()*6.28,h=8+a()*52;n.strokeStyle=`rgba(255,255,255,${.1+.24*a()})`,n.lineWidth=.6+a(),n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),n.stroke(),r.strokeStyle="rgba(40,40,40,.5)",r.lineWidth=1,r.beginPath(),r.moveTo(l,c),r.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),r.stroke()}for(let o=0;o<60;o++)n.fillStyle=`rgba(8,12,16,${.18+.3*a()})`,n.beginPath(),n.ellipse(a()*512,a()*512,1+a()*4,.8+a()*2,a()*3,0,7),n.fill();return{map:Fl(t,!0,1),rough:Fl(s,!1,1)}}function _h(i,e=1,t={}){let n=i.width,s=i.height,[r,a]=io(n,s),o=_p(e*613+5),l=n/100,c=a.createLinearGradient(0,0,0,s);c.addColorStop(0,t.top||"#0d3a37"),c.addColorStop(.55,t.mid||"#0a2e2e"),c.addColorStop(1,t.low||"#051c1e"),a.fillStyle=c,a.fillRect(0,0,n,s);for(let g=0;g<5;g++){a.fillStyle=`rgba(${o()>.5?"20,70,66":"2,12,14"},.4)`;let b=o()*n;a.fillRect(b,0,(3+o()*9)*l,s)}let u=(g,b,p,m)=>{a.fillStyle="rgba(40,96,92,.5)",a.fillRect(g,p,b-g,1.3*l),a.fillStyle="rgba(0,8,9,.6)",a.fillRect(g,p+1.3*l,b-g,2*l);for(let v=g+2*l;v<b-5*l;v+=(6+o()*5)*l){let _=(3.4+o()*2.6)*l,x=(8+o()*9)*l,M=m||(o()<.55?"214,26,150":o()<.5?"96,30,190":"40,190,170");a.fillStyle="rgba(70,130,126,.3)",a.fillRect(v,p-x,_,x),a.fillRect(v+_*.3,p-x*1.28,_*.4,x*.3),a.fillStyle=`rgba(${M},${.42+.3*o()})`,a.fillRect(v,p-x*(.4+.3*o()),_,x*.45)}};for(let g of t.shelves||[[-.05,.24,.34],[.78,1.06,.5],[-.05,.2,.62]])u(g[0]*n,g[1]*n,g[2]*s);let h=(g,b,p,m,v)=>{a.save(),a.translate(g*n,b*s),a.rotate(m),a.fillStyle=`rgba(${v},.85)`,a.fillRect(-p*l/2,-.8*l,p*l,1.6*l),a.restore()};for(let g of t.lamps||[[.1,.16,13,-.06,"255,30,170"],[.9,.24,12,-.5,"214,22,140"]])h(...g);let f=i.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high";let d=r;for(let g of t.soft||[5,9]){let[b,p]=io(Math.max(4,Math.round(n/g)),Math.max(4,Math.round(s/g)));p.imageSmoothingQuality="high",p.drawImage(d,0,0,b.width,b.height);let[m,v]=io(n,s);v.imageSmoothingQuality="high",v.drawImage(b,0,0,n,s),g!==(t.soft||[5,9])[0]&&(v.globalAlpha=.5),d=m}return f.drawImage(d,0,0),f.globalAlpha=.4,f.drawImage(r,0,0),f.globalAlpha=.55,f.drawImage(d,0,0),f.globalAlpha=1,i}function no(i,e,t){let n=(a,o,l,c)=>{let u=i.createRadialGradient(a,o,l*.35,a,o,l);u.addColorStop(0,`rgba(${t},${c})`),u.addColorStop(1,`rgba(${t},0)`),i.fillStyle=u,i.fillRect(a-l,o-l,l*2,l*2)},s=(a,o,l=.34)=>{for(let c=0;c+1<a.length;c++){let[u,h]=a[c],[f,d]=a[c+1],g=Math.hypot(f-u,d-h),b=Math.max(1,Math.round(g/(o*.28)));for(let p=0;p<=b;p++)n(u+(f-u)*p/b,h+(d-h)*p/b,o*(.92+.16*e()),l)}for(let c=0;c<a.length*9;c++){let u=a[Math.floor(e()*a.length)],h=e()*6.28,f=o*(1+2.6*e()*e());i.fillStyle=`rgba(${t},${.25+.4*e()})`,i.beginPath(),i.arc(u[0]+Math.cos(h)*f,u[1]+Math.sin(h)*f,.5+e()*o*.1,0,7),i.fill()}};return{dot:n,line:s,drip:(a,o,l,c)=>{s([[a,o],[a,o+l]],c,.4),n(a,o+l,c*1.5,.8)}}}var ar=(i,e,t,n,s,r,a=28)=>Array.from({length:a+1},(o,l)=>{let c=s+(r-s)*l/a;return[i+Math.cos(c)*t,e+Math.sin(c)*n]}),mb={skull(i,e){let t=no(i,e,"150,214,208");t.line([...ar(128,96,74,66,Math.PI*.86,Math.PI*2.14),[186,142],[170,158],[166,184]],9),t.line([[62,122],[70,142],[86,158],[90,184]],9),t.line([[90,184],[104,176],[116,188],[128,177],[141,189],[153,177],[166,184]],8);for(let n of[99,157])t.line([[n-15,86],[n+15,116]],7),t.line([[n+15,86],[n-15,116]],7);t.line([[122,140],[128,130],[134,140]],5);for(let[n,s]of[[91,34],[109,18],[129,46],[147,20],[166,30]])t.drip(n,186,s,4)},anarchy(i,e){let t=no(i,e,"255,22,150");t.line(ar(128,128,78,74,.2,Math.PI*2+.05,44),8),t.line([[74,204],[134,36],[176,208]],10),t.line([[50,150],[204,120]],8),t.drip(92,190,40,4),t.drip(168,196,26,4)},bolt(i,e){let t=no(i,e,"196,120,255");t.line(ar(128,124,82,80,.5,Math.PI*2+.2,44),7),t.line([[152,40],[98,132],[140,128],[104,214]],11),t.drip(104,212,24,4),t.drip(184,182,30,4)},trefoil(i,e){let t=no(i,e,"196,255,40");for(let n of[-Math.PI/2,Math.PI/6,Math.PI*5/6])for(let s of[44,60,76])t.line(ar(128,124,s,s,n-.46,n+.46,14),9);t.line(ar(128,124,9,9,0,Math.PI*2,10),10),t.drip(88,178,34,4),t.drip(170,176,22,4),t.drip(128,60,18,3)},eye(i,e){let t=no(i,e,"90,130,255");t.line(ar(128,150,92,78,Math.PI*1.14,Math.PI*1.86),8),t.line(ar(128,96,92,78,Math.PI*.14,Math.PI*.86),8);for(let n of[8,18,27])t.line(ar(128,123,n,n,0,Math.PI*2,18),8);t.drip(104,160,44,4),t.drip(146,162,26,4)},x(i,e){let t=no(i,e,"236,240,255");for(let n of[-9,0,9])t.line([[58+n,40],[198+n,214]],10),t.line([[198+n,40],[58+n,214]],10);for(let[n,s]of[[60,30],[76,14],[190,34],[206,18]])t.drip(n,214,s,4)}};function gb(i){let[e,t]=io(256);mb[i]&&mb[i](t,_p(i.length*331+7));let n=Fl(e,!0);return n.minFilter=bt,n.generateMipmaps=!1,n}var yi=100,Zt=54,ro=4,Di=17.5,d2=5.5,oo=47.6,wh=250,Hr=[1,.06,.62],Mh=[.22,.95,.86],qr=(i,e=1)=>new Ue().setRGB(i[0],i[1],i[2],Ge).multiplyScalar(e),Sh="varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",ao=(i,e,t)=>new vt({transparent:!0,depthWrite:!1,blending:As,uniforms:{uC:{value:qr(i)},uK:{value:e}},vertexShader:Sh,fragmentShader:`uniform vec3 uC; uniform float uK; varying vec2 vUv; varying vec3 vP; void main() { vec2 p = vUv * 2.0 - 1.0; float a; ${t} gl_FragColor = vec4(uC * a * uK, a * uK * 0.4); }`}),p2="a = max(0.0, 1.0 - length(p)); a = a * a;",m2="vec2 q = vec2(max(0.0, abs(p.x) - 0.62) / 0.38, p.y); a = max(0.0, 1.0 - length(q)); a = a * a * a;",g2=i=>new vt({transparent:!0,depthWrite:!1,side:Ot,uniforms:{uPulse:i,uDim:{value:1},uLong:{value:1},uSeed:{value:0}},vertexShader:Sh,fragmentShader:`uniform float uPulse, uDim, uLong, uSeed; varying vec2 vUv;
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
}`}),b2=i=>new vt({transparent:!0,depthWrite:!1,blending:As,uniforms:{uSweep:i,uDim:{value:1}},vertexShader:Sh,fragmentShader:`uniform float uSweep, uDim; varying vec2 vUv;
float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
void main() {
  float s = vUv.x + (vUv.y - 0.5) * 0.42;
  float a = band(s, 0.07, 0.2, 0.012) * 0.030 + band(s, 0.225, 0.25, 0.008) * 0.024 + band(s, 0.8, 0.86, 0.012) * 0.016;
  a *= smoothstep(0.0, 0.5, vUv.y) * (1.0 - 0.4 * vUv.y);
  float w = mix(-0.5, 1.5, uSweep), on = step(0.001, uSweep) * step(uSweep, 0.999);
  float sw = (band(s, w, w + 0.14, 0.05) * 0.10 + band(s, w + 0.18, w + 0.21, 0.015) * 0.12) * on;
  gl_FragColor = vec4(vec3(0.72, 1.0, 0.97) * (a + sw) * uDim, 0.0);
}`}),x2=i=>new vt({transparent:!0,depthWrite:!1,side:Ot,blending:As,uniforms:{uHit:i,uTall:{value:1},uDim:{value:1}},vertexShader:Sh,fragmentShader:`uniform vec4 uHit; uniform float uTall, uDim; varying vec2 vUv; varying vec3 vP;
void main() {
  vec3 c = vec3(0.10, 0.50, 0.47) * (0.10 + 0.34 * pow(vUv.y, 3.0)) + vec3(0.55, 0.03, 0.34) * 0.16 * pow(1.0 - vUv.y, 4.0);
  c += vec3(0.5, 0.9, 0.88) * 0.05 * (smoothstep(0.30, 0.34, vUv.x + vUv.y * 0.2) - smoothstep(0.46, 0.5, vUv.x + vUv.y * 0.2));
  float age = uHit.z, r = distance(vP.xy, uHit.xy);          // a ring running out through the glass from where it was struck
  float ring = exp(-pow((r - 4.0 - age * 62.0) / (2.2 + age * 7.0), 2.0)) * exp(-age * 6.0) + exp(-r * r / 60.0) * exp(-age * 11.0);
  c += vec3(0.62, 1.0, 0.97) * ring * uHit.w * 1.5;
  gl_FragColor = vec4(c * uDim, 0.0);
}`}),Wr=null;function v2(){if(Wr)return Wr;let i=wp(3),e=wp(8),t=(n,s)=>new ut(Object.assign({color:new Ue(n),metalness:.82,roughness:.8,map:i.map,roughnessMap:i.rough,bumpMap:i.rough,bumpScale:.35,envMapIntensity:1},s));return Wr={gun:t(11776688),dark:t(3817543,{roughness:.74}),bolt:t(10133672,{roughness:.5}),hole:new ut({color:461067,roughness:.9}),disc:t(12434877,{map:e.map,roughnessMap:e.rough,bumpMap:e.rough,roughness:.66}),plate:new ut({color:658447,metalness:.3,roughness:.62,roughnessMap:i.rough,envMapIntensity:.5}),slash:new ut({color:qr(Hr,.4),emissive:qr(Hr,.3),roughness:.5,metalness:.1}),trash:[i,e]}}function bb(){if(Wr){for(let i of Wr.trash)i.map.dispose(),i.rough.dispose();for(let i of Object.values(Wr))i.dispose&&i.dispose();Wr=null}}function xb(i,e=.012){let t=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;if(!s)return i;for(let r=0;r<t.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=t.getX(r),u=t.getY(r),h=t.getZ(r);s.setXY(r,(l>=a?c:h)*e+.31,(o>l&&o>a?h:u)*e+.17)}return i}var so=(i,e,t,n,s)=>{let r=new pe(xb(new yh(i,e,t,3,n)),s);return r.castShadow=!1,r.receiveShadow=!0,r};function Mp(i,e,t,n){let s=new Ia(i.map(a=>new Fe(a[0],a[1]))),r=new cl(s,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:6});return new pe(xb(r),n)}function Sp(i,e,t,n,s=1.15){let r=new st,a=new pe(new It(s,s*1.12,.7,20),i.bolt),o=new pe(new It(s*.5,s*.5,.2,6),i.hole),l=new pe(new xn(s*1.3,.2,6,22),i.hole);return a.rotation.x=o.rotation.x=Math.PI/2,o.position.z=.32,l.position.z=-.3,r.add(a,o,l),r.position.set(e,t,n),r}function y2(i,e,t){let n=new st,s=new st,r=(h,f)=>new Fe(h,f),a=new pe(new Da([r(.01,0),r(e,0),r(e*1.01,.3),r(e*1.01,t*.26),r(e*.985,t*.33),r(e*.95,t*.34)],72),i.disc),o=new pe(new Da([r(e*.95,t*.5),r(e*.985,t*.5),r(e*.99,t*.56),r(e*.99,t*.9),r(e*.965,t*.985),r(e*.93,t),r(e*.86,t),r(e*.845,t*.975),r(e*.82,t*.975),r(e*.805,t),r(.01,t)],72),i.disc),l=new pe(new It(e*.972,e*.972,t*.18,72,1,!0),new _t({color:qr(Hr,1.05)}));l.position.y=t*.42;let c=new pe(new It(e*1.02,e*1.02,t*.9,72,1,!0),ao(Hr,.5,"a = max(0.0, 1.0 - abs(p.y)); a = a * a * a;"));c.position.y=t*.42,c.renderOrder=4,s.add(o);for(let h=0;h<12;h++){let f=h/12*Math.PI*2,d=new pe(new wt(h?.9:2.6,t*.22,.5),h?i.hole:i.slash);d.position.set(Math.sin(f)*e*.985,t*.73,Math.cos(f)*e*.985),d.rotation.y=f,s.add(d)}for(let h=0;h<6;h++){let f=(h+.5)/6*Math.PI*2,d=new pe(new It(.75,.85,.45,12),i.bolt);d.position.set(Math.sin(f)*e*.7,t+.15,Math.cos(f)*e*.7),s.add(d)}let u=new pe(new At(e*3.6,e*3.6),ao(Hr,.34,"a = smoothstep(1.0, 0.5, length(p)); a *= a;"));return u.rotation.x=-Math.PI/2,u.position.y=.08,u.renderOrder=1,n.add(a,l,s,c,u),n.traverse(h=>{h.isMesh&&h.material.isMeshStandardMaterial&&(h.castShadow=h.receiveShadow=!0)}),n.userData={turn:s,top:t,r:e,ring:l,light:h=>{l.material.color.copy(qr(Hr,1.05*h)),c.material.uniforms.uK.value=.5*h,u.material.uniforms.uK.value=.34*h}},n}function vb(i,e){let t=v2(),n=e.tall,s=new ln,r=new st,a=e.dim==null?1:e.dim,o={sweep:{value:0},pulseL:{value:0},pulseR:{value:0}};s.environment=i,s.environmentIntensity=.95*(.55+.45*a),s.add(r);let l=[],c=X=>(l.push(X),X),u=Di,h=n-d2,f=h-u,d=document.createElement("canvas");d.width=240,d.height=Math.round(240*f*1.22/(yi*1.3)),_h(d,e.seed||1);let g=c(Fl(d,!0)),b=new pe(new At(yi*1.3,f*1.22),c(new _t({map:g,color:new Ue().setScalar(.7+.3*a)})));b.position.set(0,u+f/2,-Zt-2),r.add(b);let p=new pe(new At(yi*1.1,f),c(ao(Mh,.16*a,"a = max(0.0, 1.0 - length(vec2(p.x * 0.9, (1.0 - p.y) * 0.62))); a *= a;")));p.position.set(0,u+f/2,-Zt-1),r.add(p);let m=new pe(new At(yi-3,f),c(new _t({color:135183,transparent:!0,opacity:.34,depthWrite:!1})));if(m.position.set(0,u+f/2,-Zt-1.5),r.add(m),e.tag){let X=c(gb(e.tag)),ve=new pe(new At(36,36),c(new _t({map:X,transparent:!0,opacity:.3,depthWrite:!1})));ve.position.set(e.tagAt?e.tagAt[0]:17,u+f*(e.tagAt?e.tagAt[1]:.74),-Zt-.6),ve.renderOrder=1,r.add(ve)}let v=new pe(new At(yi,f),c(new Cr({color:2056,opacity:.34,depthWrite:!1})));v.position.set(0,u+f/2,-Zt-.4),v.receiveShadow=!0,v.renderOrder=2,r.add(v);let _=new pe(new At(yi,Zt+2),c(new ut({color:2304302,metalness:.55,roughness:.5,map:t.gun.map,roughnessMap:t.gun.roughnessMap,envMapIntensity:.9})));_.rotation.x=-Math.PI/2,_.position.set(0,u,-Zt/2),_.receiveShadow=!0,r.add(_);let x=new pe(new At(64,Zt*.7),c(ao(Mh,.2*a,p2)));x.rotation.x=-Math.PI/2,x.position.set(0,u+.05,-Zt*.5),x.renderOrder=1,r.add(x);let M=new pe(new At(yi,Zt+2),c(new _t({color:662042,transparent:!0,opacity:.8})));M.rotation.x=Math.PI/2,M.position.set(0,h,-Zt/2),r.add(M);let S=h-3.6,y=-Zt*.42,w=new st,I=new pe(new el(1.25,42,8,20),c(new _t({color:qr([.5,1,.94],2.6*(.45+.55*a))})));I.rotation.z=Math.PI/2;let T=so(52,2.2,5.4,1,t.dark);T.position.y=2.1,w.add(I,T);for(let X of[-1,1]){let ve=new pe(new It(1.7,1.7,2.6,24),t.gun);ve.rotation.z=Math.PI/2,ve.position.x=X*22.6,w.add(ve)}let D=new pe(new At(74,22),c(ao(Mh,.62*a,m2)));D.position.z=3,D.renderOrder=6,w.add(D),w.position.set(0,S,y),r.add(w);let O=[],F=(X,ve,Ae,Ie,Ee,re,Se,ge)=>{let _e=c(g2(Se));_e.uniforms.uDim.value=ge*(.6+.4*a),_e.uniforms.uLong.value=ve,_e.uniforms.uSeed.value=O.length+(e.seed||1);let fe=new pe(new At(X,ve),_e);return fe.position.set(Ae,Ie,Ee),fe.rotation.z=re||0,fe.renderOrder=5,r.add(fe),O.push(fe),fe},E=(u+n-3)/2,U=n-3-u;F(3,U,-48.3,E,-.6,Math.PI,o.pulseL,1),F(3,U,48.3,E,-.6,0,o.pulseR,1),F(1.9,U,-48.6,E,-Zt,Math.PI,o.pulseL,.5),F(1.9,U,48.6,E,-Zt,0,o.pulseR,.5),F(2.2,84,0,n-2.1,-.6,Math.PI/2,{value:0},.6),F(1.6,92,0,n-4,-Zt,Math.PI/2,{value:0},.45);let W=new pe(new At(76,1),c(ao(Hr,.75*a,"a = exp(-p.y * p.y * 7.0) * (smoothstep(0.1, 0.8, abs(p.x)) * 0.85 + 0.15) * smoothstep(1.0, 0.94, abs(p.x));")));W.position.set(0,n-1.4,-.2),W.renderOrder=6,r.add(W);let k=[-1,1].map(X=>{let ve={value:new lt(0,0,9,0)},Ae=new pe(new At(Zt,f),c(x2(ve)));Ae.material.uniforms.uDim.value=a,Ae.rotation.y=X>0?-Math.PI/2:Math.PI/2,Ae.position.set(X*oo,u+f/2,-Zt/2),Ae.renderOrder=4,r.add(Ae);let Ie=new pe(new At(Zt,1.4),c(new _t({color:qr(Mh,.3*a),transparent:!0,opacity:.5,side:Ot,depthWrite:!1})));return Ie.rotation.y=Ae.rotation.y,Ie.position.set(X*48.4,u+.7,-Zt/2),r.add(Ie),{s:X,hit:ve}}),q=new pe(new At(94,U),c(b2(o.sweep)));q.position.set(0,E,0),q.renderOrder=8,r.add(q);let B=so(98,Di,12,1.2,t.dark);B.position.set(0,Di/2,-5.2),r.add(B);let V=so(82,2.3,4,.7,t.gun);V.position.set(0,Di-1.1,.2);let ne=so(82,3,4,.8,t.gun);ne.position.set(0,1.5,.2),r.add(V,ne);let z=so(81,Di-5.4,1.4,.4,t.plate);z.position.set(0,(Di+.8)/2,.7),r.add(z);for(let X=0;X<3;X++){let ve=Mp([[0,0],[2.6,0],[5.6,5.8],[3,5.8]],.2,.08,t.slash);ve.position.set(26.2+X*4.1,(Di+.8)/2-2.9,1.5),r.add(ve)}for(let X of[-1,1]){let ve=Mp([[0,.4],[2.6,-1.4],[9,-1.4],[9,Di-3],[6.6,Di+1.4],[0,Di+1.4]].map(Ee=>[X*(-51+Ee[0])*-1,Ee[1]]),5,.55,t.gun);ve.position.z=-2.6,r.add(ve);let Ae=Mp([[0,0],[0,-8.6],[4.2,-8.6],[5.4,-5.6],[8.8,-4.6],[9.8,0],[2.4,0]].map((Ee,re)=>[X*(51-Ee[0]-(re===0?1.8:0)),n+1+Ee[1]]),4.4,.5,t.gun);Ae.position.z=-2.2,r.add(Ae),r.add(Sp(t,X*46.6,4.6,3.2),Sp(t,X*46.6,Di-4.2,3.2),Sp(t,X*48,n-3,2.9,1.05));let Ie=so(4.6,4.6,3,.8,t.dark);Ie.position.set(X*47,n-6,-Zt+1),r.add(Ie)}let j=(e.pedestals||[]).map(X=>{let ve=y2(t,X.r,X.h);return ve.position.set(X.x,u,X.z),ve.userData.light(.55+.45*a),r.add(ve),ve}),H=new Ri(16774376,2.5*a,0,.42,.6,0);H.position.set(-74,n+96,150),H.target.position.set(0,u+f*.36,-Zt/2),s.add(H,H.target),e.shadows&&(H.castShadow=!0,H.shadow.mapSize.set(768,768),H.shadow.camera.near=60,H.shadow.camera.far=420,H.shadow.bias=-6e-4,H.shadow.normalBias=.25);let Z=new $n(7337444,1.15*a,150,.5);Z.position.set(0,S-3,y);let ee=new $n(16722600,.85*a,90,.4);ee.position.set(34,u+6,-6);let ye=new Ys(13627114,1839152,.42*(.4+.6*a));return s.add(Z,ee,ye),{scene:s,group:r,peds:j,lights:{key:H,cy:Z,mg:ee,hemi:ye},tall:n,floor:u,roof:h,uniforms:o,camera:_2(n),sweep(X){o.sweep.value=X},struck(X,ve,Ae,Ie,Ee){let re=k[X>0?1:0],Se=Ie>=0&&Ie<1.2;re.hit.value.set((X>0?1:-1)*(Ae+Zt/2),ve-(u+f/2),Se?Ie:9,Se?Ee:0),(X>0?o.pulseR:o.pulseL).value=Se?Ee*Math.exp(-Ie*7):0},drop(){for(let X of l)X.dispose();r.traverse(X=>{X.geometry&&X.geometry.dispose()}),H.shadow&&H.shadow.map&&H.shadow.map.dispose()}}}function _2(i){let e=new _s,t=0,n=i*.54,s=wh*.5,r=wh+Zt+60,a=s/wh;return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeTranslation(t,n,wh),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.makePerspective((-yi/2-ro-t)*a,(yi/2+ro-t)*a,(i+ro-n)*a,(-ro-n)*a,s,r),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}var yb="#b02bff",Ap=[],ti=(...i)=>`uV[${Ap.push(i)-1}]`,_b=i=>{let e=Math.max(...i),t=e-Math.min(...i),[n,s,r]=i;return[t?((e===n?(s-r)/t:e===s?2+(r-n)/t:4+(n-s)/t)+6)%6:0,e?t/e:0,e]},w2=(i,e,t)=>[5,3,1].map(n=>{let s=(n+i)%6;return t-t*e*Math.max(0,Math.min(s,4-s,1))});function M2(i){let e=s=>_b([1,3,5].map(r=>parseInt(s.slice(r,r+2),16)/255)),t=e(yb),n=e(i||yb);return Ap.map(s=>{let r=_b(s);return new C(...w2((r[0]+n[0]-t[0]+6)%6,Math.min(1,r[1]*n[1]/t[1]),r[2]*n[2]/t[2]))})}var S2=`float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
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
  vec4 c = vec4(${ti(.46,.06,.82)} * exp(-near * 3.4) * 0.34 * lit, 0.0) * smoothstep(1.8, 1.2, d);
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
      vec3 v = mix(${ti(.2,.012,.42)}, ${ti(.53,.055,.9)}, smoothstep(0.05, 0.95, deep * (0.62 + 0.55 * sw)));
      v = mix(v, ${ti(.8,.24,1)}, 0.55 * exp(-down * 0.9) + 0.40 * exp(-y * 0.55) * deep);                    // brighter under its surface and in its foot
      v += ${ti(.42,.1,.6)} * 0.55 * pow(sw, 3.0) * deep;
      v += ${ti(.62,.2,.9)} * 0.42 * g1(x, -0.70, 0.10) * smoothstep(0.0, 1.0, down) + ${ti(.4,.08,.66)} * 0.30 * g1(x, 0.74, 0.06);   // light caught down its sides
      vec3 b = bubbles(p, 0.62, 0.42, 0.115, 3.0, 0.30 + 0.35 * uBusy) + bubbles(p + vec2(0.17, 0.0), 0.40, 0.66, 0.055, 9.0, 0.26 + 0.4 * uBusy) + bubbles(p, 0.95, 0.30, 0.17, 21.0, 0.13);
      v = mix(v, v * 0.75 + ${ti(.06,0,.12)}, min(1.0, b.y) * 0.5) + ${ti(.86,.52,1)} * b.x * 0.62 + vec3(1.0, 0.92, 1.0) * b.z * 0.85;
      t = over(vec4(v, 1.0) * inside * under, t);
      float wet = clamp((y - (top - oval)) / max(0.001, 2.0 * oval), 0.0, 1.0);
      vec3 sc = mix(${ti(.93,.5,1)}, ${ti(.62,.16,.92)}, wet) + vec3(0.5, 0.4, 0.5) * g1(x, -0.3, 0.16) * 0.8;
      t = over(vec4(sc, 1.0) * surf, t);
      t.rgb += ${ti(1,.72,1)} * inside * exp(-pow((y - (top - oval)) / 0.035, 2.0)) * 0.55;                 // the bright line of its near edge
      t.rgb += ${ti(.5,.1,.8)} * inside * (1.0 - under) * exp(-max(0.0, y - top) * 1.3) * 0.16;               // and its glow on the glass over it
    }
    // ---------- the glass over it: bright where it turns away, long reflections of the lab's lamps ----------
    float turn = pow(r, 14.0), wob = 0.02 * sin(y * 0.55) + 0.012 * sin(y * 1.7 + 1.0);
    vec3 tint = mix(vec3(0.62, 0.95, 0.93), ${ti(.86,.62,1)}, lit);
    float walls = turn * 0.50 + g1(r, 0.885, 0.022) * 0.34 + g1(r, 0.985, 0.02) * 0.30;
    float lamp = g1(x + wob, -0.56, 0.085) * (0.30 + 0.34 * smoothstep(0.35, 0.8, n2(vec2(2.0, y * 0.33)))) + g1(x + wob, -0.40, 0.022) * 0.16 + g1(x - wob, 0.60, 0.035) * 0.22 * (0.4 + 0.6 * n2(vec2(7.0, y * 0.5)));
    lamp *= smoothstep(0.25, 1.4, y) * smoothstep(0.0, 1.2, lip);
    lamp += 0.85 * exp(-pow((x + 0.42) / 0.17, 2.0) - pow((y - 0.52) / 0.10, 2.0));                                  // a glint on its round foot
    t.rgb += tint * walls + vec3(0.95, 0.98, 1.0) * lamp; t.a = min(1.0, t.a + walls * 0.6 + lamp * 0.5);
    t.rgb += vec3(0.80, 1.0, 0.98) * (exp(-pow((lip - 0.10) / 0.06, 2.0)) * 0.8 + exp(-pow((lip - 0.34) / 0.05, 2.0)) * 0.22) * smoothstep(1.2, 0.5, r * 0.8);   // its lip
    c = over(t * glass, c);
  }
  gl_FragColor = vec4(min(c.rgb, vec3(1.0)), min(1.0, c.a + dot(c.rgb, vec3(0.3)) * 0.2));
}`;function wb(i){let e={uV:{value:M2(i)},uLen:{value:30},uLevel:{value:0},uTilt:{value:0},uTime:{value:0},uBusy:{value:0},uPx:{value:.03},uBox:{value:new lt(-1.8,-1,1.8,31)}},t=new vt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,vertexShader:"uniform vec4 uBox; varying vec2 p; void main() { p = mix(uBox.xy, uBox.zw, uv); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uLen, uLevel, uTilt, uTime, uBusy, uPx; uniform vec3 uV[${Ap.length}]; varying vec2 p;
`+S2}),n=new ln,s=new kn(-.5,.5,.5,-.5,-1,1),r=new pe(new At(1,1),t);return r.frustumCulled=!1,n.add(r),{scene:n,cam:s,u:e,drop(){t.dispose(),r.geometry.dispose()}}}var A2=["index","middle","ring","pinky","thumb"],lo=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},Mb=[.97,.58,.12].map(i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Sb(i,e){let t=i.n,n=lo(i.pos,Uint16Array),s=lo(i.nrm,Int8Array),r=lo(i.ao,Uint8Array),a=lo(i.dig,Uint8Array),o=lo(i.wt,Uint8Array),l=lo(i.idx,Uint16Array).slice(),c=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t);for(let F=0;F<t;F++){for(let E=0;E<3;E++){let U=E?1:-1;c[F*3+E]=U*(i.lo[E]+n[F*3+E]/65535*(i.hi[E]-i.lo[E])),u[F*3+E]=U*s[F*3+E]/127,h[F*3+E]=Mb[E]*(.42+.58*r[F]/255)}f[F]=o[F]/255}for(let F=0;F<l.length;F+=3){let E=l[F+1];l[F+1]=l[F+2],l[F+2]=E}let d=i.digits.map(F=>{let E=W=>[-W[0],W[1],W[2]];return{name:F.name,B:E(F.B),u:E(F.u),n:E(F.n),lat:E(F.lat),L:F.L,r:F.r}}),g=new pt,b=new Float32Array(c),p=new Float32Array(u);g.setAttribute("position",new Xe(b,3)),g.setAttribute("normal",new Xe(p,3)),g.setAttribute("color",new Xe(h,3)),g.setIndex(new Xe(l,1));let m=9,v=-9,_=9,x=-9;for(let F=0;F<t;F++)if(c[F*3+1]<.5){let E=c[F*3],U=c[F*3+2];m=Math.min(m,E),v=Math.max(v,E),_=Math.min(_,U),x=Math.max(x,U)}let M={x:(m+v)/2,z:(_+x)/2,rx:(v-m)/2,rz:(x-_)/2},S=new pe(g,e);S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0;let y=[0,0,0,0,0,0];function w(F,E,U,W,k,q,B,V,ne){let z=F.B,j=F.u,H=W-z[0],Z=k-z[1],ee=q-z[2],ye=H*j[0]+Z*j[1]+ee*j[2];if(ye<=0||Math.abs(E)<1e-4){y[0]=W,y[1]=k,y[2]=q,y[3]=B,y[4]=V,y[5]=ne;return}let Q=H*U[0]+Z*U[1]+ee*U[2],X=F.L/E,ve=ye/X,Ae=Math.cos(ve),Ie=Math.sin(ve),Ee=(X-Q)*Ie,re=X-(X-Q)*Ae;y[0]=z[0]+H-ye*j[0]-Q*U[0]+Ee*j[0]+re*U[0],y[1]=z[1]+Z-ye*j[1]-Q*U[1]+Ee*j[1]+re*U[1],y[2]=z[2]+ee-ye*j[2]-Q*U[2]+Ee*j[2]+re*U[2];let Se=B*j[0]+V*j[1]+ne*j[2],ge=B*U[0]+V*U[1]+ne*U[2],_e=Se*Ae-ge*Ie-Se,fe=Se*Ie+ge*Ae-ge;y[3]=B+_e*j[0]+fe*U[0],y[4]=V+_e*j[1]+fe*U[1],y[5]=ne+_e*j[2]+fe*U[2]}let I=new Float32Array(10).fill(9);function T(F,E){let U=!0;for(let W=0;W<5;W++)(Math.abs(I[W]-F[W])>1e-4||Math.abs(I[W+5]-E[W])>1e-4)&&(U=!1);if(!U){for(let W=0;W<5;W++)I[W]=F[W],I[W+5]=E[W];for(let W=0,k=0;W<t;W++,k+=3){let q=a[W];if(q>4)continue;let B=d[q],V=c[k],ne=c[k+1],z=c[k+2],j=f[W];w(B,E[q],B.lat,V,ne,z,u[k],u[k+1],u[k+2]),w(B,F[q],B.n,y[0],y[1],y[2],y[3],y[4],y[5]),b[k]=V+(y[0]-V)*j,b[k+1]=ne+(y[1]-ne)*j,b[k+2]=z+(y[2]-z)*j,p[k]=u[k]+(y[3]-u[k])*j,p[k+1]=u[k+1]+(y[4]-u[k+1])*j,p[k+2]=u[k+2]+(y[5]-u[k+2])*j}g.attributes.position.needsUpdate=!0,g.attributes.normal.needsUpdate=!0}}function D(F,E,U,W){let k=d[F],q=W*k.L,B=k.B[0]+k.u[0]*q,V=k.B[1]+k.u[1]*q,ne=k.B[2]+k.u[2]*q;return w(k,U,k.lat,B,V,ne,0,0,1),w(k,E,k.n,y[0],y[1],y[2],0,0,1),[y[0],y[1],y[2]]}function O(F,E,U,W=.35){return d.map((k,q)=>{let B=ne=>{let z=1e9;for(let j=.3;j<=1.001;j+=.1){let H=D(q,ne,U[q],j);z=Math.min(z,Math.hypot(H[0]-F[0],H[1]-F[1],H[2]-F[2]))}return z-E-k.r*.82+W},V=-.4;for(;V<2.4&&B(V)>0;)V+=.02;return Math.min(V,2.4)})}return{mesh:S,digits:d,names:A2,wrist:M,pose:T,along:D,grip:O,tris:l.length/3}}var Xr=26,Ps=28;function Ab(i,e){let t=(Xr+1)*(Ps+1),n=new pt,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=[];for(let m=0;m<Xr;m++)for(let v=0;v<Ps;v++){let _=m*(Ps+1)+v,x=_+Ps+1;o.push(_,x,_+1,x,x+1,_+1)}for(let m=0;m<=Xr;m++)for(let v=0;v<=Ps;v++){let _=(m*(Ps+1)+v)*3,x=m/Xr,M=.42+.58*Math.min(1,.45+x*1.2);for(let S=0;S<3;S++)a[_+S]=Mb[S]*M}n.setAttribute("position",new Xe(s,3)),n.setAttribute("normal",new Xe(r,3)),n.setAttribute("color",new Xe(a,3)),n.setIndex(o);let l=new pe(n,e);l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0;let c=[0,1,2,3].map(()=>new C),u=new C,h=new C,f=new C,d=new C,g=new C,b=i.wrist;function p(m,v,_,x,M){let S=h.set(0,1,0).applyQuaternion(_).clone(),y=v.clone().addScaledVector(new C(b.x,0,b.z).applyQuaternion(_),x),w=Math.max(4,y.distanceTo(m));c[0].copy(m),c[1].copy(m).y+=w*.45,c[3].copy(y).addScaledVector(S,.5*x),c[2].copy(y).addScaledVector(S,-w*.42);let I=Math.min(1.35,Math.max(.72,Math.sqrt(M/w))),T=new C(1,0,0).applyQuaternion(_),D=0;for(let O=0;O<=Xr;O++){let F=O/Xr,E=1-F,U=E*E*E,W=3*E*E*F,k=3*E*F*F,q=F*F*F;u.set(0,0,0).addScaledVector(c[0],U).addScaledVector(c[1],W).addScaledVector(c[2],k).addScaledVector(c[3],q),g.set(0,0,0).addScaledVector(c[0],-3*E*E).addScaledVector(c[1],3*E*E-6*E*F).addScaledVector(c[2],6*E*F-3*F*F).addScaledVector(c[3],3*F*F);let B=g.length()||1;g.divideScalar(B),f.copy(T).addScaledVector(g,-T.dot(g)).normalize(),d.crossVectors(f,g).normalize();let V=Math.sin(Math.PI*Math.min(1,F*1.04)),ne=1+(I-1)*V,z=1.28*E*E*E*E,j=(b.rx*.985*(1-.1*V)*ne+z)*x,H=(b.rz*.985*(1-.02*V)*ne+(b.rx-b.rz)*.7*E*E+z)*x,Z=O?(j-D)/(B/Xr):-.3;D=j;for(let ee=0;ee<=Ps;ee++){let ye=ee/Ps*Math.PI*2,Q=Math.cos(ye),X=Math.sin(ye),ve=(O*(Ps+1)+ee)*3,Ae=Q/j,Ie=X/H,Ee=Math.hypot(Ae,Ie),re=Ae/Ee,Se=Ie/Ee;s[ve]=u.x+f.x*Q*j+d.x*X*H,s[ve+1]=u.y+f.y*Q*j+d.y*X*H,s[ve+2]=u.z+f.z*Q*j+d.z*X*H,r[ve]=f.x*re+d.x*Se-g.x*Z,r[ve+1]=f.y*re+d.y*Se-g.y*Z,r[ve+2]=f.z*re+d.z*Se-g.z*Z}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}return{mesh:l,pose:p}}function T2(i){let n=()=>{let p=document.createElement("canvas");return p.width=1024,p.height=512,p},s=n(),r=n(),a=s.getContext("2d",{willReadFrequently:!0}),o=r.getContext("2d");a.fillStyle="#241f2b",a.fillRect(0,0,1024,512),i&&a.drawImage(i,0,0,1024,512);let l=a.getImageData(0,0,1024,512),c=o.createImageData(1024,512),u=l.data,h=c.data,f=83;for(let p=0,m=0;p<512;p++)for(let v=0;v<1024;v++,m+=4){let _=u[m],x=u[m+1],M=u[m+2],S=(_*.3+x*.59+M*.11)/255,y=p<f,w=S>.5||_+x+M<12,I=w?0:Math.min(1,Math.max(0,(_-M-8)/60)),T=w?1:.82+1.5*Math.min(.24,S);if(y){let D=w?1:.7+2.2*S;u[m]=112*D,u[m+1]=116*D,u[m+2]=126*D}else u[m]=122*T+62*I,u[m+1]=22*T+46*I,u[m+2]=196*T;u[m+3]=255,h[m]=0,h[m+1]=y?96:84+120*I,h[m+2]=y?225:0,h[m+3]=255}a.putImageData(l,0,0),o.putImageData(c,0,0);let d=512,g=246;a.fillStyle=a.strokeStyle="#12071c",a.lineCap="round",a.lineJoin="round";for(let p of[-1,1])a.save(),a.translate(d+p*33,g-44),a.rotate(.05),a.beginPath(),a.ellipse(0,0,14.5,35,0,0,7),a.fill(),a.restore();a.lineWidth=12,a.beginPath(),a.moveTo(d-86,g+10),a.bezierCurveTo(d-58,g+84,d+58,g+84,d+86,g+10),a.stroke(),a.lineWidth=9;for(let p of[-1,1])a.beginPath(),a.moveTo(d+p*98,g+15),a.quadraticCurveTo(d+p*88,g+4,d+p*74,g+2),a.stroke();let b=(p,m)=>{let v=new $t(p);return v.colorSpace=m?Ge:en,v.flipY=!1,v.wrapS=An,v.anisotropy=8,v};return{map:b(s,!0),rough:b(r,!1)}}var $i=18,Qi=18,E2=1.05,R2=.125;function C2(){let i=($i+1)*(Qi+1),e=new pt,t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*3),r=[];for(let c=0;c<$i;c++)for(let u=0;u<Qi;u++){let h=c*(Qi+1)+u,f=h+Qi+1;r.push(h,h+1,f,f,h+1,f+1)}let a=(c,u)=>Math.abs(Math.cos(1.5*(u/Qi*Math.PI*2-c/$i*11)));for(let c=0;c<=$i;c++)for(let u=0;u<=Qi;u++){let h=(c*(Qi+1)+u)*3,f=.35+.65*a(c,u),d=c>$i-2?1.15:1;s[h]=.8*f*d,s[h+1]=.64*f*f*d,s[h+2]=.42*f*f*d}for(let[c,u]of[["position",t],["normal",n],["color",s]])e.setAttribute(c,new Xe(u,3));e.setIndex(r);let o=new pe(e,new ut({vertexColors:!0,roughness:.85,metalness:0}));o.frustumCulled=!1,o.castShadow=!0;function l(c,u){let h=0,f=1.18,d=0,g=E2/$i;for(let b=0;b<=$i;b++){let p=b/$i,m=p*(.45+.55*p),v=c*m,_=u*m,x=Math.sin(v),M=Math.sin(_),S=Math.sqrt(Math.max(.02,1-x*x*.98-M*M*.98))*(Math.abs(v)>1.57?-1:1),y=Math.hypot(x,S,M);b&&(h+=x/y*g,f+=S/y*g,d+=M/y*g);let w=[x/y,S/y,M/y],I=[w[1],-w[0],0],T=Math.hypot(I[0],I[1])||1;I[0]/=T,I[1]/=T;let D=[w[1]*0-w[2]*I[1],w[2]*I[0]-w[0]*0,w[0]*I[1]-w[1]*I[0]];for(let O=0;O<=Qi;O++){let F=O/Qi*Math.PI*2,E=Math.cos(F),U=Math.sin(F),W=R2*(.8+.2*a(b,O))*(b===$i?.12:b>$i-3?1.12:1),k=(b*(Qi+1)+O)*3,q=I[0]*E+D[0]*U,B=I[1]*E+D[1]*U,V=I[2]*E+D[2]*U;t[k]=h+q*W,t[k+1]=f+B*W,t[k+2]=d+V*W,n[k]=q,n[k+1]=B,n[k+2]=V}}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0}return{mesh:o,pose:l}}function Tb(i){let e=null;i.scene.updateMatrixWorld(!0),i.scene.traverse(d=>{d.isMesh&&!e&&(e=d)});let t=T2(e.material.map&&e.material.map.image),n=new st,s=new st,r=new Yt({map:t.map,roughnessMap:t.rough,metalnessMap:t.rough,roughness:1,metalness:1,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:1,emissive:new Ue(.16,.01,.24),emissiveMap:t.map,emissiveIntensity:1.5}),a=e.geometry.clone(),o=a.attributes.position,l=a.attributes.normal,c=new C,u=new C;for(let d=0;d<o.count;d++){c.fromBufferAttribute(o,d);let g=c.length(),b=c.y/g,p=Math.min(1,Math.max(0,(.87-b)/.05));p&&(u.fromBufferAttribute(l,d).multiplyScalar(1-p).addScaledVector(c,p/g).normalize(),c.multiplyScalar(1+(1/g-1)*p),o.setXYZ(d,c.x,c.y,c.z),l.setXYZ(d,u.x,u.y,u.z))}let h=new pe(a,r);e.matrixWorld.decompose(h.position,h.quaternion,h.scale),h.castShadow=h.receiveShadow=!0;let f=C2();return f.pose(.9,0),n.add(h,f.mesh),s.add(n),{group:s,spin:n,ball:h,fuse:f,drop(){t.map.dispose(),t.rough.dispose(),r.dispose(),a.dispose(),f.mesh.material.dispose(),e.material.map&&e.material.map.dispose()}}}var ts=4,$e={let:1.1,wall:1.46,off:1.54,catch:2.2},co=1.7,or=10.6,Nl=135,ho={x:-17,z:-25,r:17.5,h:6.2},P2=15,Ol=[.6,15.2,0],jr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ul=(i,e,t)=>i+(e-i)*t,kl=[[0,-.6,15,5,34,1,0],[.22,-.7,15.1,5,34,1,0],[.8,-3,8.8,18,25,1.03,0],[.95,-3.2,8,19,25,1.04,0],[1.1,-.2,15.2,4,47,.5,.2],[1.24,2.6,18,-15,60,-.22,.8],[1.38,3.9,18,-26,62,-.3,1],[1.72,-.6,14,1,48,.12,.6],[2,4,18.4,-13,50,-.14,1],[2.2,1.8,16.4,-7,45,.16,.8],[2.38,-3.2,11.2,16,34,1,0],[2.64,-1.2,14.8,6,34,1,0],[3.1,-.6,15,5,34,1,0]];function I2(i){let e=kl.length,t=r=>kl[(r%e+e)%e][0]+ts*Math.floor(r/e),n=r=>kl[(r%e+e)%e][i],s=kl.map((r,a)=>{let o=(n(a)-n(a-1))/(t(a)-t(a-1)),l=(n(a+1)-n(a))/(t(a+1)-t(a));return o*l<=0?0:2*o*l/(o+l)*1.12});return r=>{r=(r%ts+ts)%ts;let a=e-1;for(;a>0&&kl[a][0]>r;)a--;let o=t(a),l=t(a+1),c=l-o,u=(r-o)/c,h=s[a]*c,f=s[(a+1)%e]*c,d=u*u,g=d*u;return(2*g-3*d+1)*n(a)+(g-2*d+u)*h+(3*d-2*g)*n(a+1)+(g-d)*f}}var uo=[1,2,3,4,5,6].map(I2),es=(i,e,t,n,s)=>{let r=i-e;return r<0||r>s?0:Math.sin(r*t*Math.PI*2)*Math.exp(-r*n)*(1-jr(s*.6,s,r))};function Tp(i){let e=Sb(i.hand,i.rubber),t=Ab(e,i.rubber),n=Tb(i.bomb),s=new st,r=new st;e.mesh.scale.setScalar(co),r.add(e.mesh),s.add(r,t.mesh,n.group);let a=or/co,o=3.1;Ol[2]=o+a*.93;let l=[.12,.1,.1,.12,.1],c=e.grip(Ol,a,[0,0,0,0,0]),u=i.floor+ho.h,h=new C(ho.x,u+.6,ho.z),f=new Lt,d=new mn,g=new C,b=new C;function p(X){let ve=uo[0](X)+1.7*es(X,$e.let+.16,3.1,4.6,.8)*.5+1.5*es(X,$e.catch+.22,3,3.6,1.3),Ae=uo[1](X)+1.6*es(X,$e.catch+.2,3.4,3.8,1.3)+.35*Math.sin(X/ts*Math.PI*4),Ie=uo[2](X)+5*es(X,$e.catch+.24,2.9,3.2,1.4)+.8*Math.sin(X/ts*Math.PI*4+1),Ee=uo[3](X);return{x:ho.x+ve,y:u+Ae,z:ho.z,lean:Ie*Math.PI/180,yaw:Ee*Math.PI/180}}let m=(X,ve)=>ve.setFromEuler(d.set(.06,X.yaw,0,"YXZ")).premultiply(v.setFromAxisAngle(_,X.lean)),v=new Lt,_=new C(0,0,1),x=(X,ve)=>{let Ae=p(X);return m(Ae,M),ve.set(Ol[0],Ol[1],Ol[2]).multiplyScalar(co).applyQuaternion(M).add(S.set(Ae.x,Ae.y,Ae.z))},M=new Lt,S=new C,y=x($e.let,new C),w=x($e.catch,new C),I=oo-or,T=$e.catch-$e.let,D=(w.y-y.y)/T+Nl*T/2,O=(I-y.x)/($e.wall-$e.let),F=(I-w.x)/($e.catch-$e.off),E=$e.off-$e.wall,U=E*F/(F+O),W=O*U*2/Math.PI;function k(X,ve){let Ae=X-$e.let,Ie=y.y+D*Ae-Nl*Ae*Ae/2,Ee=Ul(y.z,w.z,jr(0,1,Ae/T)),re=X<$e.wall?y.x+O*Ae:X<$e.off?I+W*(X-$e.wall<U?Math.sin((X-$e.wall)/U*Math.PI/2):Math.cos((X-$e.wall-U)/(E-U)*Math.PI/2)):I-F*(X-$e.off);return ve.set(re,Ie,Ee)}let q={y:y.y+D*($e.wall-$e.let)-Nl*($e.wall-$e.let)**2/2,z:Ul(y.z,w.z,jr(0,1,($e.wall-$e.let)/T))},B=-.7;function V(X){let ve=p(X).lean,Ae=p($e.let).lean+B,Ie=p($e.catch).lean+B+Math.PI*2;if(X<=$e.let||X>=$e.catch)return ve+B;if(X<$e.wall)return Ul(Ae,.02,1-(1-(X-$e.let)/($e.wall-$e.let))**1.15);if(X<$e.off)return Ul(.02,.2,(X-$e.wall)/E);let Ee=(X-$e.off)/($e.catch-$e.off);return Ul(.2,Ie,Ee*(1.08-.08*Ee))}let ne=[0,0,0,0,0],z=[0,0,0,0,0],j=[0,.012,.028,.045,-.012],H=[.14,.02,-.12,-.2,.16],Z={t:0,ball:new C,held:!0,curl:ne,squash:1,lean:0};function ee(X){X=(X%ts+ts)%ts;let ve=p(X);m(ve,f),r.position.set(ve.x,ve.y,ve.z),r.quaternion.copy(f),t.pose(h,r.position,f,co,P2);let Ae=(x(X+.02,g).x-x(X-.02,b).x)/.04,Ie=.1*es(X,$e.catch+.12,6,7,.7)+.16*es(X,$e.let+.1,5,6,.6);for(let Ye=0;Ye<5;Ye++){let ct=uo[4](X-j[Ye]),$=l[Ye],L=(1-Math.min(1,Math.max(0,ct)))*Math.max(-.35,Math.min(.5,-Ae*.0016)),G=Ye<4?jr(0,.11,X-3.3-(3-Ye)*.085)*(1-jr(.12,.2,X-3.3-(3-Ye)*.085)):0;ne[Ye]=$+(c[Ye]-$)*ct+L*(Ye===4?.4:1)+Ie*(Ye===4?.5:1)-.42*G,z[Ye]=H[Ye]*uo[5](X-j[Ye])}e.pose(ne,z);let Ee=X>$e.let&&X<$e.catch,re=Z.ball;Ee?k(X,re):x(X,re);let Se=1,ge=0;if(X>=$e.wall&&X<=$e.off)Se=Math.max(.5,(oo-re.x)/or);else if(X>$e.off&&X<$e.off+.5&&Ee)Se=1+.13*Math.sin((X-$e.off)*Math.PI*2*7.5)*Math.exp(-(X-$e.off)*8);else if(X>$e.let&&X<$e.wall)Se=1+.07*jr($e.let,$e.let+.08,X)*(1-jr($e.wall-.06,$e.wall,X)),ge=Math.atan2(D-Nl*(X-$e.let),O);else if(X>=$e.catch){let Ye=X-$e.catch;Se=1-.2*Math.sin(Math.min(1,Ye/.16)*Math.PI)*(Ye<.16?1:0)+.07*es(X,$e.catch+.16,6,7,.7),ge=.5}let _e=1/Math.sqrt(Se),fe=V(X);n.group.position.copy(re),n.group.rotation.set(0,0,ge),n.group.scale.set(or*Se,or*_e,or*_e),n.spin.rotation.set(0,.16,fe-ge,"ZYX");let qe=(V(X-.03)-V(X-.06))/.03,ke=Math.abs(qe)>30?0:qe,je=Math.max(-1.1,Math.min(1.1,ke*.085));return n.fuse.pose(.85+je+.5*es(X,$e.wall+.02,5,5,.6)+.55*es(X,$e.catch+.03,4.2,4.5,1.1),.25+.3*es(X,$e.catch+.05,3.4,4,1.2)),i.struck(1,q.y,q.z,X-$e.wall,1),Z.t=X,Z.held=!Ee,Z.squash=Se,Z.lean=ve.lean,Z}function ye(X){ee(X);let ve=[1e9,-1e9,1e9,-1e9,-1e9];s.updateMatrixWorld(!0);for(let Ae of[e.mesh,t.mesh]){let Ie=Ae.geometry.attributes.position;for(let Ee=0;Ee<Ie.count;Ee+=3)g.fromBufferAttribute(Ie,Ee).applyMatrix4(Ae.matrixWorld),ve[0]=Math.min(ve[0],g.x),ve[1]=Math.max(ve[1],g.x),ve[2]=Math.min(ve[2],g.z),ve[3]=Math.max(ve[3],g.z),ve[4]=Math.max(ve[4],g.y)}return ve}function Q(X){ee(X);let ve=[];for(let Ae=0;Ae<5;Ae++){let Ie=1e9;for(let Ee=.2;Ee<=1.001;Ee+=.1){let re=e.along(Ae,ne[Ae],z[Ae],Ee);g.set(re[0],re[1],re[2]).multiplyScalar(co).applyQuaternion(r.quaternion).add(r.position),Ie=Math.min(Ie,g.distanceTo(Z.ball))}ve.push(Ie-or-e.digits[Ae].r*co*.82)}return ve}return{group:s,loop:ts,at:ee,gaps:Q,reach:ye,marks:$e,r:or,seat:X=>x(X,new C).toArray(),fly:X=>k(X,new C).toArray(),speed:{out:[O,D],back:[-F,D-Nl*T]},shut:c,drop(){n.drop(),e.mesh.geometry.dispose()}}}Tp.pedestals=[ho,{x:26,z:-25,r:14,h:5.2}];var Rp=14,L2=17,Cp={x:0,z:-27,r:25,h:7},D2=Math.PI*2,Ep=(i,e,t)=>{let n=Math.abs((i-e+1.5)%1-.5),s=Math.min(1,Math.max(0,1-n/t));return s*s*(3-2*s)},F2=i=>{let e=i/Rp;return[Ep(e,.2,.13),Ep(e,.5,.14),Ep(e,.8,.13)]},N2=`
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
`;function Ah(i){let e=new st,t={value:new lt},n={value:0},s=i.floor+Cp.h,r=s+(i.roof-s)*.46,a=Math.min(L2,(i.roof-s)*.27),o=new Yt({color:328713,metalness:.25,roughness:.13,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});o.onBeforeCompile=h=>{h.uniforms.uForm=t,h.uniforms.uTurn=n,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+N2).replace("#include <beginnormal_vertex>",`vec3 lfN = normalize(position), lfT = normalize(abs(lfN.y) < 0.9 ? cross(vec3(0.0, 1.0, 0.0), lfN) : cross(vec3(1.0, 0.0, 0.0), lfN)), lfB = cross(lfN, lfT);
        vec3 lf0 = lfP(lfN), objectNormal = normalize(cross(lfP(normalize(lfN + lfT * 0.02)) - lf0, lfP(normalize(lfN + lfB * 0.02)) - lf0));`).replace("#include <begin_vertex>","vec3 transformed = lf0;"),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`float lfE = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6); outgoingLight += vec3(0.62, 0.50, 1.0) * lfE * 1.15; // the light behind it, round its edge
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"case:mystery";let l=new pe(new In(1,96,72),o);l.scale.setScalar(a),l.position.set(0,r,Cp.z),l.frustumCulled=!1,e.add(l);let c=new vt({transparent:!0,depthWrite:!1,blending:As,uniforms:{uK:{value:1},uW:{value:0}},vertexShader:"varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 p; uniform float uK, uW; void main() { float d = length(p), a = atan(p.y, p.x), s = 0.86 + 0.09 * sin(a * 3.0 + uW) * sin(a * 2.0 - uW * 2.0) + 0.04 * sin(a * 5.0 + uW * 3.0), e = smoothstep(1.0, 0.0, d / s); gl_FragColor = vec4((vec3(0.42, 0.20, 1.0) * e * e * 0.85 + vec3(0.95, 0.92, 1.0) * pow(e, 5.0) * 1.5) * uK, 1.0); }"}),u=new pe(new At(a*6.4,a*6.4),c);return u.position.set(0,r,-Zt+1.5),u.renderOrder=2,e.add(u),{group:e,loop:Rp,at(h){let f=h/Rp,d=f*D2,[g,b,p]=F2(h);t.value.set(g,b,p,0),n.value=d,l.rotation.set(.16*Math.sin(d*2),.5*Math.sin(d)+g*.15,.12*Math.sin(d*3)),l.position.y=r+a*.07*Math.sin(d*4);let m=1+.02*Math.sin(d*6);l.scale.set(a*m,a/m,a*m),c.uniforms.uK.value=.85+.15*Math.sin(d*5),c.uniforms.uW.value=d},drop(){l.geometry.dispose(),u.geometry.dispose(),o.dispose(),c.dispose()}}}Ah.pedestals=[Cp];Ah.shadows=!1;var O2={catch:Tp,mystery:Ah},Pp={one:[{x:0,z:-26,r:26,h:6.6}],two:[{x:-22,z:-26,r:18.5,h:6},{x:22,z:-26,r:17,h:6}]},Eb=/float depth = texture2D\( shadowMap, shadowCoord\.xy \)\.r;[\s\S]*?#endif/;if(!Eb.test(gt.shadowmap_pars_fragment))throw new Error("three has changed its plain shadows: tools/arena3d/cases/index.mjs");gt.shadowmap_pars_fragment=gt.shadowmap_pars_fragment.replace(Eb,`vec2 lfP = shadowCoord.xy * shadowMapSize - 0.5, lfB = floor( lfP ), lfF = lfP - lfB; vec4 lfX = vec4( 1.0 - lfF.x, 1.0, 1.0, lfF.x ), lfY = vec4( 1.0 - lfF.y, 1.0, 1.0, lfF.y ); shadow = 0.0;
				for ( int j = 0; j < 4; j ++ ) for ( int i = 0; i < 4; i ++ ) shadow += lfX[ i ] * lfY[ j ] * step( shadowCoord.z, texture2D( shadowMap, ( lfB + vec2( float( i ), float( j ) ) - 0.5 ) / shadowMapSize ).r ) / 9.0;`);function U2(i){let e=new ln,t=(r,a,o,l,c,u,h,f)=>{let d=new pe(new wt(u,h,f),new _t({color:new Ue(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new pe(new In(40,16,12),new _t({color:new Ue(1779497),side:Jt}))),t(16774894,26,-14,17,19,9,5.5,.2),t(15266559,5,19,9,18,3,13,.2),t(8387824,8,0,21,-4,20,1.8,.2),t(14674672,1.7,0,24,8,34,16,.2),t(16722598,4.5,21,-7,4,1.6,12,.2),t(16722598,2.4,-20,-9,2,1.4,9,.2),t(10134700,1.5,0,2,27,36,12,.2),t(1583148,1,0,-20,0,30,.4,30);let n=new Xi(i),s=n.fromScene(e,.015).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}function Rb({rubber:i,b64:e}){return async function(n){let s=new Zs({canvas:n.canvas,alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});s.setPixelRatio(1),s.outputColorSpace=Ge,s.toneMapping=Hi,s.toneMappingExposure=1.08,s.setClearColor(0,0),s.autoClear=!1,s.shadowMap.enabled=!0,s.shadowMap.type=Tf;let r=!1,a=null,o=null,l=1,c=0,u=0,h=U2(s),f=wb(n.liquid),d=Object.assign(i(),{emissiveIntensity:.07,clearcoatRoughness:.09,roughness:.4,envMapIntensity:1}),g=await new Pi().parseAsync(e(n.models.bomb),""),b=n.cases.map((T,D)=>({c:T,i:D,t:0,box:null,stage:null,ex:null,on:!1,drawn:0})),p=new vt({name:"case:lay",uniforms:{uPic:{value:null},uPart:{value:new Fe(1,1)}},depthTest:!1,depthWrite:!1,transparent:!0,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uPic; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(uPic, vUv * uPart); gl_FragColor.a = min(1.0, gl_FragColor.a); float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(l), gl_FragColor.rgb, 0.83));
#ifdef TONE_MAPPING
gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);
#endif
#include <colorspace_fragment>
}`}),m=new ln,v=new kn(-.5,.5,.5,-.5,-1,1),_=new pe(new At(1,1),p);_.frustumCulled=!1,m.add(_);function x(T,D){let O=T.c,F=O2[O.exhibit];T.stage&&(T.ex&&T.ex.drop(),T.stage.drop()),T.stage=vb(h,{tall:D,tag:O.tag,tagAt:O.tagAt,seed:T.i+2,dim:F?1:O.dim==null?.72:O.dim,shadows:!!F&&F.shadows!==!1,pedestals:F?F.pedestals||Pp.one:Pp[O.pedestals]||Pp.one}),T.ex=F?F({floor:T.stage.floor,roof:T.stage.roof,wall:oo,wide:yi,rubber:d,hand:n.hand,bomb:g,struck:T.stage.struck}):null,T.ex&&T.stage.group.add(T.ex.group)}function M(T){o=T,l=n.pixels||2;let D=n.canvas,O=Math.round(T.w*l),F=Math.round(T.h*l);(D.width!==O||D.height!==F)&&s.setSize(O,F,!1);let E=1,U=1;b.forEach((q,B)=>{let V=T.cases[B],ne=V.w/yi,z=ro*ne,j=V.h/ne;(!q.stage||Math.abs(q.stage.tall-j)>.05)&&x(q,j);let H=Math.round((V.x-z)*l),Z=Math.round((V.y-z)*l),ee=Math.round((V.w+2*z)*l),ye=Math.round((V.h+2*z)*l);q.box={x:H,y:Z,w:ee,h:ye,top:V.y-z,bottom:V.y+V.h+z,glass:[V.y+7*ne,V.y+V.h-22*ne]},E=Math.max(E,ee),U=Math.max(U,ye)}),(!a||a.width!==E||a.height!==U)&&(a&&a.dispose(),a=new pn(E,U,{type:Ln,samples:4,minFilter:bt,magFilter:bt,generateMipmaps:!1}),p.uniforms.uPic.value=a.texture);let W=T.tube,k=W.w/2;f.r=k,f.u.uLen.value=W.h/k,f.u.uPx.value=.75/(k*l)}async function S(){s.setRenderTarget(a);for(let T of b)s.compileAsync&&await s.compileAsync(T.stage.scene,T.stage.camera);s.setRenderTarget(null)}function y(T){let D=T.box,O=T.stage;if(T.drawn++,T.ex)T.ex.at(T.t%T.ex.loop);else{O.peds.forEach((U,W)=>{U.userData.turn.rotation.y=T.t*(W?-.24:.24)+T.i});let E=(T.t+3.4*T.i+2.6)%7.5;O.sweep(E<2.2?E/2.2:0)}a.viewport.set(0,0,D.w,D.h),a.scissor.set(0,0,D.w,D.h),a.scissorTest=!0,s.setRenderTarget(a),s.clear(!0,!0,!1),s.render(O.scene,O.camera),u+=s.info.render.calls,s.setRenderTarget(null);let F=n.canvas.height-D.y-D.h;s.setViewport(D.x,F,D.w,D.h),s.setScissor(D.x,F,D.w,D.h),s.setScissorTest(!0),p.uniforms.uPart.value.set(D.w/a.width,D.h/a.height),s.render(m,v)}let w=0;function I(T){if(r||!o)return;let D=w?Math.min(.05,Math.max(0,(T.now-w)/1e3)):0;w=T.now,c++,u=0,s.setRenderTarget(null),s.setScissorTest(!1),s.setViewport(0,0,n.canvas.width,n.canvas.height),s.clear(!0,!1,!1);for(let k of b)k.on=k.box.glass[1]>T.top&&k.box.glass[0]<T.bottom,k.on&&!T.hold&&(k.t+=D),k.box.bottom>T.top-(T.spare||0)&&k.box.top<T.bottom+(T.spare||0)&&y(k);let O=o.tube,F=f.r,E=.8*F,U=Math.max(O.y-E,T.top-(T.spare||0)),W=Math.min(O.y+O.h+E,T.bottom+(T.spare||0));if(W>U){let k=Math.round((O.x-E)*l),q=Math.round((O.x+O.w+E)*l),B=Math.round(U*l),V=Math.round(W*l),ne=(O.x+F)*l,z=(O.y+O.h)*l,j=f.u;j.uBox.value.set((k-ne)/(F*l),(z-V)/(F*l),(q-ne)/(F*l),(z-B)/(F*l)),j.uLevel.value=T.level*O.h/F,j.uTilt.value=T.tilt||0,j.uBusy.value=T.busy||0,j.uTime.value=T.now/1e3%600,s.setViewport(k,n.canvas.height-V,q-k,V-B),s.setScissor(k,n.canvas.height-V,q-k,V-B),s.setScissorTest(!0),s.render(f.scene,f.cam)}s.setScissorTest(!1)}return{layout:M,ready:S,draw:I,units:b,rest(){w=0},info:()=>({frames:c,calls:u,programs:s.info.programs.length,textures:s.info.memory.textures,cases:b.map(T=>({id:T.c.id,t:T.t,on:T.on,drawn:T.drawn,exhibit:T.ex?T.c.exhibit:null}))}),close(){if(!r){r=!0;for(let T of b)T.ex&&T.ex.drop(),T.stage&&T.stage.drop();a&&a.dispose(),f.drop(),h.dispose(),p.dispose(),d.dispose(),bb(),s.setSize(1,1,!1),s.dispose(),setTimeout(()=>s.forceContextLoss(),120)}}}}}var Cb=(i,e)=>_h(i,5,e);var Vn={at:[0,3.7,12],to:[0,1.75,0],fov:41,over:1.2,w:964,h:2096},Th=.46,Ip=Math.atan2(Vn.at[1]-Vn.to[1],Vn.at[2]),Db=Math.tan(Vn.fov*Math.PI/360),Pb=.5+Math.tan(Math.atan2(Vn.at[1],Vn.at[2])-Ip)/Db/2,k2=Vn.at[2]*Math.cos(Ip)+Vn.at[1]*Math.sin(Ip),B2={small:2.1,large:2.45,advanced:2.15},Ib=900;function z2(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t={};e.globalCompositeOperation="lighter";let n=(c,u,h,f,d,g)=>{t[c]=[(u+1)/1024,(h+1)/1024,(f-2)/1024,(d-2)/1024],e.save(),e.beginPath(),e.rect(u,h,f,d),e.clip(),e.translate(u+f/2,h+d/2),g(f/2,d/2),e.restore()},s=c=>u=>{let h=e.createRadialGradient(0,0,0,0,0,u);for(let[f,d]of c)h.addColorStop(f,`rgba(255,255,255,${d})`);e.fillStyle=h,e.fillRect(-u,-u,2*u,2*u)};n("halo",512,0,256,256,s([[0,.85],[.1,.6],[.3,.25],[.6,.07],[1,0]])),n("core",768,0,256,256,s([[0,1],[.18,.82],[.45,.25],[1,0]])),n("ring",512,256,256,256,s([[0,0],[.66,0],[.84,.8],[.9,.5],[1,0]])),n("bokeh",768,256,128,128,s([[0,.3],[.7,.36],[.87,.44],[.96,.12],[1,0]])),n("spark",896,256,128,128,s([[0,1],[.14,.9],[.4,.26],[1,0]])),n("puff",768,384,128,128,s([[0,.5],[.45,.24],[1,0]])),n("soft",896,384,128,128,s([[0,1],[.35,.72],[.7,.24],[1,0]])),n("star",256,512,128,128,c=>{s([[0,.8],[.3,.2],[.6,0]])(c);let u=e.createRadialGradient(0,0,0,0,0,c);u.addColorStop(0,"#fff"),u.addColorStop(.5,"rgba(255,255,255,.4)"),u.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=u,e.beginPath();for(let h=0;h<8;h++){let f=Math.PI/4*h,d=h%2?.1*c:c;e.lineTo(Math.cos(f)*d,Math.sin(f)*d)}e.closePath(),e.fill()});let r=(c,u)=>(h,f)=>{e.globalCompositeOperation="source-over";let d=e.createLinearGradient(-h,0,h,0);for(let[b,p]of u)d.addColorStop(b,`rgba(255,255,255,${p})`);e.fillStyle=d,e.fillRect(-h,-f,2*h,2*f),e.globalCompositeOperation="destination-in";let g=e.createLinearGradient(0,-f,0,f);for(let[b,p]of c)g.addColorStop(b,`rgba(0,0,0,${p})`);e.fillStyle=g,e.fillRect(-h,-f,2*h,2*f)};n("beam",0,512,256,512,(c,u)=>{e.globalCompositeOperation="source-over";for(let h=-u;h<u;h++){let f=(h+u)/(2*u),d=c*(.97-.42*f),g=Math.pow(f,1.25),b=e.createLinearGradient(-d,0,d,0);b.addColorStop(0,"rgba(255,255,255,0)"),b.addColorStop(.25,`rgba(255,255,255,${.35*g})`),b.addColorStop(.5,`rgba(255,255,255,${.9*g})`),b.addColorStop(.75,`rgba(255,255,255,${.35*g})`),b.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=b,e.fillRect(-d,h,2*d,1)}}),n("flare",256,896,768,128,r([[0,0],[.42,.05],[.5,1],[.58,.05],[1,0]],[[0,0],[.3,.3],[.5,1],[.7,.3],[1,0]]));let a=7919,o=()=>(a=a*16807%2147483647)/2147483647;n("rays",0,0,512,512,()=>{for(let c=0;c<17;c++){let u=(c+o()*.7)*2*Math.PI/17,h=.05+.13*o()**2,f=250*(.55+.45*o()),d=.3+.7*o(),g=e.createRadialGradient(0,0,0,0,0,f);g.addColorStop(0,`rgba(255,255,255,${.12*d})`),g.addColorStop(.3,`rgba(255,255,255,${.07*d})`),g.addColorStop(.65,`rgba(255,255,255,${.025*d})`),g.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=g;for(let b=1;b<=9;b++){let p=h*b/9;e.beginPath(),e.moveTo(0,0),e.arc(0,0,f,u-p,u+p),e.closePath(),e.fill()}}});let l=new $t(i);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=cn,l.magFilter=bt,{t:l,at:t}}var Eh=class{constructor(e,t){let n=this.g=new Ms,s=(r,a)=>{let o=new Xn(new Float32Array(Ib*a),a);return o.setUsage(Es),n.setAttribute(r,o),o};n.setAttribute("position",new Xe(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,2,1,0,3,2]),this.box=s("aBox",4),this.uv=s("aUv",4),this.ink=s("aInk",4),this.how=s("aHow",3),this.n=0,this.m=new vt({name:"kit:lights",uniforms:{uMap:{value:e.t},uView:t},depthTest:!1,depthWrite:!1,transparent:!0,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,vertexShader:"attribute vec4 aBox, aUv, aInk; attribute vec3 aHow; uniform vec2 uView; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float s = sin(aHow.x), c = cos(aHow.x); vec2 p = position.xy * aBox.zw; p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + aBox.xy; vUv = aUv.xy + (position.xy + 0.5) * aUv.zw; vInk = aInk; vHow = aHow.yz; gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float t = texture2D(uMap, vUv).a; vec3 c = mix(vInk.rgb, vec3(1.0), vHow.y * smoothstep(0.45, 1.0, t)); float a = t * vInk.a; gl_FragColor = vec4(c * a, a * (1.0 - vHow.x)); }"}),this.mesh=new pe(n,this.m),this.mesh.frustumCulled=!1,this.map=e,n.instanceCount=0}put(e,t,n,s,r,a){let o=this.n;if(o>=Ib||!(a.a>.003))return;this.n++;let l=a.c,c=this.map.at[e];this.box.setXYZW(o,t,n,s,r),this.uv.setXYZW(o,c[0],c[1],c[2],c[3]),this.ink.setXYZW(o,l[0],l[1],l[2],Math.min(1,a.a)),this.how.setXYZ(o,a.rot||0,a.add==null?1:a.add,a.hot==null?1:a.hot)}flush(){this.g.instanceCount=this.n;for(let e of[this.box,this.uv,this.ink,this.how])e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.mesh.visible=this.n>0,this.n=0}};function G2(i){let e=new ln,t=(r,a,o,l,c,u,h,f)=>{let d=new pe(new wt(u,h,f),new _t({color:new Ue(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new pe(new In(40,16,12),new _t({color:new Ue(1317444),side:Jt}))),t(16777215,9,-7,15,16,12,7,.2),t(14674175,3,10,8,18,7,10,.2),t(3593983,7,-20,4,2,3,18,.2),t(16727988,6,20,4,2,3,18,.2),t(10116095,5,0,8,-20,16,16,.2),t(2780671,1.2,0,-14,8,30,12,.2);let n=new Xi(i),s=n.fromScene(e,.02).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}var Lb=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>(n.decode?n.decode().catch(()=>{}):Promise.resolve()).then(()=>e(n)),n.onerror=()=>t(new Error("a picture of the room")),n.src=i});function Fb({b64:i}){return async function(t){let n=new Zs({canvas:t.canvas,alpha:!1,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=Ge,n.toneMapping=Hi,n.toneMappingExposure=1,n.autoClear=!1,n.setClearColor(198170,1);let s=t.models,r=G2(n),a=z2(),o={value:new Fe(1,1)},l=new kn(-1,1,1,-1,-1,1),c=new Pi,u=new un(Vn.fov,1,1,60);u.position.fromArray(Vn.at),u.lookAt(new C().fromArray(Vn.to));let h=ee=>{let ye=new jt(ee);return ye.generateMipmaps=!1,ye.minFilter=ye.magFilter=bt,ye.needsUpdate=!0,ye},f=new vt({name:"kit:room",depthTest:!1,depthWrite:!1,uniforms:{uA:{value:h(await Lb(s.room))},uB:{value:null},uPart:{value:new lt(0,0,1,1)},uLit:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uA, uB; uniform vec4 uPart; uniform float uLit, uDim; varying vec2 vUv; void main() { vec2 p = uPart.xy + vUv * uPart.zw; vec3 c = mix(texture2D(uA, p).rgb, texture2D(uB, p).rgb, uLit); vec2 e = smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), p) * smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), 1.0 - p); gl_FragColor = vec4(c * uDim * e.x * e.y + vec3(0.012, 0.022, 0.09) * (1.0 - e.x * e.y), 1.0); }"}),d=()=>{let ee=new pe(new At(1,1),null);return ee.frustumCulled=!1,ee},g=new ln,b=new ln,p=d();p.material=f,p.renderOrder=-1,g.add(p);let m=new Eh(a,o),v=new Eh(a,o);g.add(m.mesh),b.add(v.mesh);let _=new ln,x=new st,M=new Vi(16777215,1.5),S=new Vi(3791103,2.2),y=new Vi(16731072,1.8),w=new Vi(10116095,2.4),I=new $n(16777215,0,9,1.6);_.environment=r,_.environmentIntensity=.62,M.position.set(-2,6,8),S.position.set(-7,2.5,-1.5),y.position.set(7,2.5,-1.5),w.position.set(0,5,-8),_.add(x,M,S,y,w,I);let T={},D=null,O=!1,F=1,E=1,U=1,W=null,k=0,q=new C,B={};async function V(ee){if(T[ee])return T[ee];let[ye,Q]=await Promise.all([c.parseAsync(i(s[ee]),""),Lb(s.lit[ee])]),X=ye.scene,ve=X.getObjectByName("LidHinge"),Ae=B2[ee],Ie={w:0,h:0},Ee=new Set;X.traverse(_e=>{if(!_e.isMesh)return;_e.geometry.computeBoundingBox();let fe=_e.geometry.boundingBox,qe=_e.getWorldPosition(q).y;Ie.w=Math.max(Ie.w,fe.max.x-fe.min.x),Ie.h=Math.max(Ie.h,qe+fe.max.y);let ke=_e.material;ke.envMapIntensity=1,ke.roughness=1,Ee.add(ke)});let re=Ae/Ie.w,Se=new st;return Se.scale.setScalar(re),Se.add(X),T[ee]={tier:ee,fit:Se,lid:ve,k:re,w:Ae,h:Ie.h*re,glow:[...Ee],lit:h(Q),hinge:ve.position.clone(),fwd:ee==="small"}}async function ne(ee){let ye=await V(ee);if(!O){for(let Q in T)Q!==ee&&z(Q);D!==ye&&(D&&x.remove(D.fit),D=ye,x.add(ye.fit),f.uniforms.uB.value=ye.lit),I.intensity=1,n.setViewport(0,0,4,4),n.compileAsync&&await Promise.all([n.compileAsync(_,u),n.compileAsync(g,l),n.compileAsync(b,l)]);for(let Q of[f.uniforms.uA.value,ye.lit,a.t])n.initTexture(Q);ye.fit.traverse(Q=>{if(Q.isMesh)for(let X of["map","normalMap","roughnessMap","emissiveMap"])Q.material[X]&&n.initTexture(Q.material[X])})}}function z(ee){let ye=T[ee];delete T[ee],x.remove(ye.fit),ye.lit.dispose(),ye.fit.traverse(Q=>{if(Q.isMesh){Q.geometry.dispose();for(let X of["map","normalMap","roughnessMap","metalnessMap","emissiveMap"])Q.material[X]&&Q.material[X].dispose();Q.material.dispose()}})}function j(ee,ye,Q){ee===F&&ye===E&&Q===U||(F=ee,E=ye,U=Q,n.setPixelRatio(1),n.setSize(Math.round(ee*Q),Math.round(ye*Q),!1),o.value.set(ee,ye))}function H(ee){let ye=F/E<Th?E*1:Math.min(F/Th,E*1.35),Q=ye*ee.zoom,X=Q*Th,ve=E*(Pb+(ee.up||0))+(ee.y||0),Ae=ve-Q*Pb,Ie=F/2-X/2+(ee.x||0);W={full:Q,fw:X,top:Ae,left:Ie},u.aspect=Th,u.fov=Vn.fov,u.setViewOffset(X,Q,-Ie,-Ae,F,E),u.updateProjectionMatrix(),u.updateMatrixWorld();let Ee=Q*Vn.over*Vn.w/Vn.h,re=Q*Vn.over,Se=Ie+X/2-Ee/2,ge=Ae+Q/2-re/2;f.uniforms.uPart.value.set(-Se/Ee,1-(E-ge)/re,F/Ee,E/re);let _e=ee.case,fe=D;x.visible=_e.a>0,x.position.set(_e.x||0,_e.lift||0,0),x.rotation.set(_e.pitch||0,_e.yaw||0,_e.roll||0,"YXZ"),x.scale.set(_e.sx||1,_e.sy||1,_e.sx||1),fe.lid.rotation.x=(fe.fwd?1:-1)*_e.lid*Math.PI/180,x.updateMatrixWorld(!0);let qe=fe.hinge,ke=(ct,$,L,G)=>{fe.fit.localToWorld(q.set($,L,G));let le=q.project(u);B[ct]={x:(le.x+1)/2*F,y:(1-le.y)/2*E}},je=fe.fwd?[0,.25,0]:[0,qe.y*.9,0];ke("mouth",...je),ke("foot",0,0,0),ke("mid",0,fe.h/fe.k*.5,0),ke("left",-fe.w/fe.k/2,.02,0),ke("right",fe.w/fe.k/2,.02,0),fe.fit.localToWorld(I.position.set(0,fe.fwd?.26:qe.y*.82,fe.fwd?.1:.02)),B.w=B.right.x-B.left.x,B.unit=Q/(2*k2*Db),q.setFromMatrixPosition(fe.lid.matrixWorld);let Ye=1/0;for(let ct of[0,.27,.62])for(let $ of[0,.18,.37]){if(fe.fwd?ct>.12:ct>.63||$>.19)continue;fe.lid.localToWorld(q.set(0,$,ct));let L=q.project(u);Ye=Math.min(Ye,(1-L.y)/2*E)}B.top={x:F/2,y:Math.min(Ye,B.mid.y)}}function Z(ee){if(O||!D||!W)return;let ye=D;k=0,f.uniforms.uLit.value=Math.min(1,ee.lit||0),f.uniforms.uDim.value=ee.dim==null?1:ee.dim,I.color.setRGB(ee.color[0],ee.color[1],ee.color[2],Ge),I.intensity=(ee.inside||0)*16;let Q=(ee.open||0)*.8;for(let X of ye.glow)X.emissiveIntensity=ee.seams==null?1:ee.seams,X.emissive.setRGB(1-Q*(1-ee.color[0]),1-Q*(1-ee.color[1]),1-Q*(1-ee.color[2]),Ge);m.flush(),v.flush(),n.setRenderTarget(null),n.setViewport(0,0,t.canvas.width,t.canvas.height),n.toneMapping=ri,n.clear(!0,!0,!1),n.render(g,l),k+=n.info.render.calls,x.visible&&(n.toneMapping=Hi,n.render(_,u),k+=n.info.render.calls,n.toneMapping=ri),n.render(b,l),k+=n.info.render.calls}return{use:ne,size:j,pose:H,draw:Z,at:ee=>B[ee],get w(){return B.w},get unit(){return B.unit},put:(ee,ye,Q,X,ve,Ae,Ie)=>(ee?v:m).put(ye,Q,X,ve,Ae,Ie),tier:()=>D&&D.tier,info:()=>({calls:k,tier:D&&D.tier,programs:n.info.programs.length,textures:n.info.memory.textures,size:[t.canvas.width,t.canvas.height],where:{...B}}),rest(){F=E=1,n.setSize(1,1,!1)},close(){if(!O){O=!0;for(let ee in T)z(ee);r.dispose(),a.t.dispose(),f.uniforms.uA.value.dispose();for(let ee of[m,v])ee.g.dispose(),ee.m.dispose();f.dispose(),n.setSize(1,1,!1),n.dispose(),setTimeout(()=>n.forceContextLoss(),120)}}}}}var Xp=new Ze().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),V2=Xp.clone().invert(),jl={value:0},ze=null,Bp=null,Ih=null,Jr=!1,Mt=new ln,nn=new _s;nn.matrixAutoUpdate=!1;nn.matrixWorldAutoUpdate=!1;var is={},ci=new Map,Fi=null,Fs=null,tn=null,dt=null,Yn=null,xo=null,vo=null,Lp=!1,Kl={},Zr=null,rx=null,nt=null,ui=!1,zp=null,Dp=0;function Hl(i,e){if(e&&e.image===i&&e.w===i.width&&e.h===i.height)return e.needsUpdate=!0,e;e&&e.dispose();let t=new $t(i);return t.colorSpace=Ge,t.minFilter=bt,t.magFilter=bt,t.generateMipmaps=!1,t.wrapS=t.wrapT=hn,t.anisotropy=ze.capabilities.getMaxAnisotropy(),t.w=i.width,t.h=i.height,t}function H2(){Fs=new pe(new At(1,1),new _t({colorWrite:!1,depthWrite:!0})),Fs.rotation.x=-Math.PI/2,Fs.renderOrder=-2,tn=new pe(new At(1,1),new Cr({color:1845809,opacity:.3,depthWrite:!1})),tn.rotation.x=-Math.PI/2,tn.position.y=.05,tn.receiveShadow=!0,tn.renderOrder=-1,tn.material.polygonOffset=!0,tn.material.polygonOffsetFactor=-1,tn.material.polygonOffsetUnits=-1,tn.material.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLfMask:Kt.mask,uLfLamp:Kt.lamp,uLfBoard:Kt.board,uLfK:Kt.k}),i.vertexShader=`varying vec3 vLfW;
`+i.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+tp),i.fragmentShader=ep+i.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )")},tn.material.customProgramCacheKey=()=>"shade|sunlit",Mt.add(Fs,tn,lT()),Yn=new Ys(15923199,9076856,.72),xo=Yn.color.clone(),Mt.add(Yn),Fi=new $n(16756838,0,150,0),Mt.add(Fi),dt=new Ri(16774890,2.3,0,1,0,0),vo=dt.color.clone(),dt.castShadow=!0,dt.shadow.mapSize.set(2048,2048),dt.shadow.camera.near=100,dt.shadow.camera.far=3e3,dt.shadow.bias=-4e-4,dt.shadow.normalBias=.6,dt.shadow.radius=2.5,Mt.add(dt,dt.target),Kt.mask.value=new mi(new Uint8Array([0,0,0,255]),1,1),Kt.mask.value.needsUpdate=!0,Bp=new Xi(ze).fromScene(new nh,.04).texture,Mt.environment=Bp,Mt.environmentIntensity=.85,Zr=Bg(ze,Mt,nn,Kt.lamp,jl),tT(),nt=db({lit:i=>rT(uh(i)),env:()=>Mt.environment,fit:i=>LFArenaKit.layoutFit(i),around:LFArenaKit.AROUND,cam:i=>LFArenaKit.camFor(i),world:()=>Object.assign({animated:window.LFArenaKit?LFArenaKit.BUDGET.animated:8},window.LFArenaKit&&LFArenaKit.WORLD)}),nt.group.visible=!1,nt.bake.visible=!1,Mt.add(nt.group)}var jp=pb({R:()=>ze,scene:Mt,eye:nn,room:()=>nt,draw:i=>wx(i),set:(i,e)=>yx(i,e),floor:()=>Fs,shade:()=>tn,sunTarget:()=>dt&&dt.target});function Fh(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function W2(i,e){try{ze=new Zs({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),ze.setPixelRatio(1),ze.outputColorSpace=Ge,ze.toneMapping=Hi,ze.toneMappingExposure=1.1,ze.shadowMap.enabled=!0,ze.shadowMap.type=Lr,ze.setClearColor(0,0),H2(),Kl={crawler:e.crawlerRig};let t=new Pi;await Promise.all(Object.entries(e).filter(([n,s])=>typeof s=="string").map(([n,s])=>t.parseAsync(Fh(s),"").then(r=>{is[n]=ax(n,r.scene)}))),Jr=!0,(!navigator.webdriver||/[?&]a3\b/.test(location.search))&&setTimeout(eA,200)}catch(t){throw Ih=t,Jr=!1,t}}async function q2(i,e){if(is[i])return!0;if(!ze)return!1;let t=await new Pi().parseAsync(Fh(e),"");return is[i]||(is[i]=ax(i,t.scene),Jr&&Yp(i)),!0}function ax(i,e){let t=null,n=[];e.updateMatrixWorld(!0);let s=new bn().setFromObject(e),r=s.getSize(new C);e.traverse(a=>{if(a.isMesh&&!a.isSkinnedMesh){let o=a.geometry.attributes.position,l=new C;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).applyMatrix4(a.matrixWorld),(!t||l.y>t.y)&&(t=l.clone())}}),e.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material;i==="bear"?(o.transparent=!0,o.opacity=.9,o.side=Bn,o.roughness=.14,o.depthWrite=!0,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Ue(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
float rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;
diffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);`)},o.customProgramCacheKey=()=>"jelly"):a.geometry.attributes._em&&(o.side=Ot,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Ue(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uSeam * vEm;`)},o.customProgramCacheKey=()=>"seam"),$b[i]&&(a.material=$b[i](a.material)),Zb[i]&&n.push(a)});for(let a of n)a.add(jA(a.geometry,Zb[i]));return i==="cannon"&&K2(e),i==="bomb"&&J2(e),i==="egg"&&$2(e),i==="ridge"&&eb(e),{root:e,size:[r.x,r.y,r.z],top:t}}var Ls=["plinthL","plinthR","deck","hoseL","hoseR","pillar","turret","coil","sleeve","muzzle"],X2={coil:"turret",sleeve:"coil",muzzle:"sleeve"};function j2(i,e,t){return e<3.6?i<0?0:1:Math.abs(i)>8.8&&e<21?i<0?3:4:e<7.5?2:e>11&&t<-2.8?t<-25.5?9:t<-16?8:7:e<12.5?5:6}function K2(i){let e=null;if(i.traverse(f=>{f.isMesh&&!e&&(e=f)}),!e)return;let t=e.geometry,n=t.attributes.position,s=t.index,r=s?s.count:n.count,a=f=>s?s.getX(f):f,o=Ls.map(()=>[]),l=Ls.map(()=>[1e9,1e9,1e9]),c=Ls.map(()=>[-1e9,-1e9,-1e9]);for(let f=0;f+2<r;f+=3){let d=[a(f),a(f+1),a(f+2)],g=[0,1,2].map(p=>d.reduce((m,v)=>m+n.getComponent(v,p),0)/3),b=j2(g[0],g[1],g[2]);o[b].push(...d);for(let p of d)for(let m=0;m<3;m++){let v=n.getComponent(p,m);v<l[b][m]&&(l[b][m]=v),v>c[b][m]&&(c[b][m]=v)}}let u=new st;u.name="cannon:build",u.visible=!1,u.position.copy(e.position),u.quaternion.copy(e.quaternion),u.scale.copy(e.scale),e.parent.add(u),e.name="cannon:whole";let h=Ls.map((f,d)=>{let g=new pt;for(let[v,_]of Object.entries(t.attributes))g.setAttribute(v,_);g.setIndex(o[d]);let b=o[d].length?[0,1,2].map(v=>(l[d][v]+c[d][v])/2):[0,0,0],p=new pe(g,e.material);p.name="cannon:part",p.position.set(-b[0],-b[1],-b[2]),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1;let m=new Pt;return m.name="cannon:"+f,m.userData.mid=b,m.add(p),m});Ls.forEach((f,d)=>{let g=Ls.indexOf(X2[f]),b=h[d],p=b.userData.mid,m=g>=0?h[g].userData.mid:[0,0,0];b.userData.rest=[p[0]-m[0],p[1]-m[1],p[2]-m[2]],(g>=0?h[g]:u).add(b)})}function Y2(i,e){let t=i.cannon;if(!t){let s=r=>{let a=null;return i.root.traverse(o=>{o.name===r&&!a&&(a=o)}),a};t=i.cannon={whole:s("cannon:whole"),build:s("cannon:build"),parts:Ls.map(r=>s("cannon:"+r))}}if(!t.whole||!t.build)return;let n=Array.isArray(e.build);t.whole.visible=!n,t.build.visible=n,n&&t.parts.forEach((s,r)=>{if(!s)return;let a=e.build[r]||[],o=s.userData.rest;s.position.set(o[0]+(a[0]||0),o[1]+(a[1]||0),o[2]+(a[2]||0)),s.rotation.set(0,-(a[3]||0),0),s.children[0].userData.lk=a[4]==null?1:a[4]})}var Nb=9;function J2(i){let e=[];i.traverse(r=>{r.isMesh&&e.push(r)}),i.updateMatrixWorld(!0);let t=new bn().setFromObject(i),n=t.getCenter(new C),s=[];for(let r=0;r<Nb;r++){let a=1-2*(r+.5)/Nb,o=Math.sqrt(1-a*a),l=r*2.39996+.6*Math.sin(r*12.9898);s.push(new C(Math.cos(l)*o,a,Math.sin(l)*o).normalize())}for(let r of e){let a=r.geometry,o=a.attributes.position,l=a.index,c=l?l.count:o.count,u=M=>l?l.getX(M):M,h=r.worldToLocal(n.clone()),f=new C,d=new C,g=new C,b=0;for(let M=0;M<o.count;M++)b=Math.max(b,f.fromBufferAttribute(o,M).distanceTo(h));let p=s.map(()=>[]),m=s.map(()=>new C);for(let M=0;M+2<c;M+=3){let S=[u(M),u(M+1),u(M+2)];d.set(0,0,0);for(let I of S)d.add(f.fromBufferAttribute(o,I));d.divideScalar(3),g.copy(d).sub(h).normalize();let y=0,w=-2;s.forEach((I,T)=>{let D=I.dot(g);D>w&&(w=D,y=T)}),p[y].push(...S),m[y].add(d)}let v=r.material,_=v.clone();_.side=Ot,_.onBeforeCompile=v.onBeforeCompile,_.customProgramCacheKey=v.customProgramCacheKey;let x=new st;x.name="bomb:burst",x.visible=!1,x.position.copy(r.position),x.quaternion.copy(r.quaternion),x.scale.copy(r.scale),r.parent.add(x),s.forEach((M,S)=>{if(!p[S].length)return;let y=new pt;for(let[O,F]of Object.entries(a.attributes))y.setAttribute(O,F);y.setIndex(p[S]);let w=m[S].divideScalar(p[S].length/3),I=new pe(y,_);I.name="bomb:piece",I.position.set(-w.x,-w.y,-w.z),I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1;let T=new Pt;T.name="bomb:bit",T.position.copy(w),T.add(I);let D=new C(M.z,.6,-M.x).normalize();T.userData={mid:[w.x,w.y,w.z],way:[M.x,M.y,M.z],rad:b,axis:[D.x,D.y,D.z],spin:2.2+1.6*(S*.618%1)},x.add(T)})}}var Z2=.065;function $2(i){let e=null,t=null;if(i.traverse(q=>{q.isMesh&&(q.geometry.attributes._shard?e=q:t=q)}),!e)return;let n=e.geometry,s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=n.attributes._shard,l=n.index,c=s.count,u=0;for(let q=0;q<c;q++)u=Math.max(u,Math.round(o.getX(q))+1);let h=[],f=[],d=[],g=[],b=new C,p=new C,m=(q,B,V,ne)=>(h.push(q.x,q.y,q.z),f.push(B.x,B.y,B.z),d.push(V[0],V[1]),g.push(ne),g.length-1);for(let q=0;q<c;q++)m(b.fromBufferAttribute(s,q),p.fromBufferAttribute(r,q),[a.getX(q),a.getY(q)],0);for(let q=0;q<c;q++)p.fromBufferAttribute(r,q),m(b.fromBufferAttribute(s,q).addScaledVector(p,-Z2),p.negate(),[a.getX(q),a.getY(q)],1);let v=new Map,_=[];for(let q=0;q<c;q++){let B=[o.getX(q),s.getX(q).toFixed(4),s.getY(q).toFixed(4),s.getZ(q).toFixed(4)].join();v.has(B)||v.set(B,q),_.push(v.get(B))}let x=Array.from({length:u},()=>[]),M=new Map;for(let q=0;q<l.count;q+=3){let B=[l.getX(q),l.getX(q+1),l.getX(q+2)],V=Math.round(o.getX(B[0]));x[V].push(...B);for(let ne=0;ne<3;ne++){let z=_[B[ne]],j=_[B[(ne+1)%3]],H=Math.min(z,j)+":"+Math.max(z,j);M.has(H)?M.set(H,null):M.set(H,[B[ne],B[(ne+1)%3],V])}}let S=[].concat(...x),y=new C,w=new C,I=new C;for(let q of x)for(let B=0,V=q.length;B<V;B+=3)q.push(q[B]+c,q[B+2]+c,q[B+1]+c);for(let q of M.values()){if(!q)continue;let[B,V,ne]=q;y.fromArray(h,B*3),w.fromArray(h,V*3),I.fromArray(h,(B+c)*3),p.copy(I).sub(y).cross(b.copy(w).sub(y)).normalize();let z=[B,V,V+c,B+c].map(j=>m(b.fromArray(h,j*3),p,[d[j*2],d[j*2+1]],.5));x[ne].push(z[0],z[2],z[1],z[0],z[3],z[2])}let T={position:new Xe(new Float32Array(h),3),normal:new Xe(new Float32Array(f),3),uv:new Xe(new Float32Array(d),2),_in:new Xe(new Float32Array(g),1)},D=q=>{let B=new pt;for(let[V,ne]of Object.entries(T))B.setAttribute(V,ne);return B.setIndex(q),B},O=(q,B,V)=>{let ne=new pe(D(V),e.material);return ne.name=B,ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,q.add(ne),ne},F=new Pt,E=new st;F.name="egg:body",E.name="egg:bits",E.visible=!1,O(F,"egg:whole",S),F.add(E),x.forEach((q,B)=>{let V=new C;for(let Z=0;Z<q.length;Z++)V.add(b.fromArray(h,q[Z]*3));V.divideScalar(q.length);let ne=new Pt,z=V.clone().normalize();ne.name="egg:bit",ne.position.copy(V),O(ne,"egg:piece",q).position.copy(V).negate();let j=Z=>{let ee=new Lt().setFromUnitVectors(z,Yr.set(0,Z,0)),ye=0;for(let Q of q)ye=Math.min(ye,b.fromArray(h,Q*3).sub(V).applyQuaternion(ee).y);return-ye},H=0;for(let Z of q)H=Math.max(H,b.fromArray(h,Z*3).distanceTo(V));ne.userData={k:B,mid:V.toArray(),way:z.toArray(),dome:j(1),bowl:j(-1),r:H},E.add(ne)});let U=O(E,"egg:core",S);U.geometry=U.geometry.clone();{let q=U.geometry.attributes.position;for(let B=0;B<q.count;B++)q.setXYZ(B,q.getX(B)*.84,q.getY(B)*.84,q.getZ(B)*.84);U.geometry.attributes._in.array.fill(2)}U.castShadow=U.receiveShadow=!1;let W=q=>{let B=Math.sin(q),V=Math.cos(q),ne=0,z=0;for(let j=0;j<c;j++){let H=h[j*3+1]*V+h[j*3+2]*B;H<ne&&(ne=H,z=-h[j*3+1]*B+h[j*3+2]*V)}return[-ne,z]};F.userData={low:Array.from({length:33},(q,B)=>W(-B/32*Math.PI/2))};let k=e.parent;k.remove(e),k.add(F),t&&(t.name="egg:goo")}function Nh(i,e=!0){if(Ui[i]){let o=Ui[i].make(),l=new Pt;return sb(o),l.add(o),e&&Mt.add(l),{name:i,hold:l,root:o,mats:[],seen:0,made:Ui[i]}}let t=is[i];if(!t)return null;let n=Xa(t.root),s=[];n.traverse(o=>{if(!o.isMesh)return;let l=o.material,c=l.clone();c.onBeforeCompile=l.onBeforeCompile,c.customProgramCacheKey=l.customProgramCacheKey,(l.userData.seam!==void 0||o.geometry.attributes._em)&&(c.userData={seam:{value:new Ue(0,0,0)}}),l.userData.fill&&(c.userData.fill={value:0}),l.userData.egg&&(c.userData.egg=dx()),l.userData.eat&&(c.userData.eat=$g(),o.customDepthMaterial=Zg(c)),uh(c),o.material=c,s.push({m:c,o,color:c.color.clone(),emissive:c.emissive?c.emissive.clone():null,ei:c.emissiveIntensity==null?1:c.emissiveIntensity,tr:c.transparent,op:c.opacity})});let r=new Pt;r.add(n);let a={name:i,hold:r,root:n,mats:s,bones:null,seen:0,morph:null};return n.traverse(o=>{o.morphTargetDictionary&&!a.morph&&(a.morph=o)}),i==="crawler"&&(a.bones=tA(n)),e&&Mt.add(r),a}var ox=!1,Ph=-1e9,Gp=[];function Ob(i){for(let e of i)Mt.add(e.hold),e.hold.traverse(t=>{t.frustumCulled=!1});ze.setScissorTest(!0),ze.setScissor(0,0,1,1),ze.setViewport(0,0,1,1),ze.render(Mt,nn),ze.setScissorTest(!1),ze.setViewport(0,0,ze.domElement.width,ze.domElement.height);for(let e of i)Mt.remove(e.hold)}function Wl(i){return performance.now()-Ph>300?(Ob(i),Promise.resolve()):new Promise(e=>{let t=!1,n=()=>{t||(t=!0,Ob(i),e())};Gp.push(n),setTimeout(n,300)})}var Q2=i=>new Promise(e=>setTimeout(e,i)),Kp=[];async function Yp(i){let e=document.createElement("canvas");e.width=e.height=4;try{let t=Nh(i,!1);if(!t)return;Kp.push(t);let n=t.root.userData||{};t.root.traverse(a=>{(a.name==="bomb:burst"||a.name==="egg:bits")&&(a.visible=!0)}),n.face?n.face.map=n.top.map=Hl(e,null):n.top&&(n.top.map=Hl(e,null));let s=new Set;t.hold.traverse(a=>{if(a.isMesh)for(let o of[].concat(a.material))s.add(o)});for(let a of s)for(let o of["map","emissiveMap","metalnessMap","roughnessMap","normalMap","bumpMap","aoMap","alphaMap"])a[o]&&a[o].isTexture&&ze.initTexture(a[o]);let r=[...s].map(a=>a.transparent);for(let a of[!1,!0]){for(let o of s)o.transparent=a,o.needsUpdate=!0;await ze.compileAsync(t.hold,nn,Mt),await Wl([t]),await Q2(30)}if([...s].forEach((a,o)=>{a.transparent=r[o],a.needsUpdate=!0}),n.holo){let a=n.mesh;a.material=n.holo,await ze.compileAsync(t.hold,nn,Mt),await Wl([t]),a.material=n.solid}}catch{}}async function eA(){for(let i of[...Object.keys(is),...Object.keys(Ui)])await Yp(i);try{for(let i of[Ht.pool,Ht.beams[0],Ht.glows[0]])await ze.compileAsync(i,nn,Mt)}catch{}try{await Wl(Kp)}catch{}Zr&&await Zr.warm(()=>Wl([])),ox=!0}function tA(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t={};return i.traverse(n=>{if(!n.isBone)return;let s=n.parent.matrixWorld.clone().premultiply(e);t[n.name]={bone:n,rest:n.matrix.clone(),par:s,parInv:s.clone().invert()},n.matrixAutoUpdate=!1}),t}var Vp=new Ze,Ub=new Ze,nA=new Lt,Yr=new C,iA=new mn;function lx(i,e,t){let n=i[e];n&&(Vp.copy(Xp).multiply(t).multiply(V2),Ub.copy(n.parInv).multiply(Vp).multiply(n.par),n.bone.matrix.copy(Ub).multiply(n.rest),n.bone.matrixWorldNeedsUpdate=!0)}var Jp=nb(),sA=qg({time:jl,setBone:lx,rig:()=>Kl.crawler,ground:Jp});function rA(i,e,t){let n=i.root;if(e.track){let o=i.last;if(i.last={x:t.x,y:t.y},i.q=i.q||new Lt,o){let l=t.x-o.x,c=t.y-o.y,u=Math.hypot(l,c);u>1e-6&&u<80&&i.q.premultiply(nA.setFromAxisAngle(new C(c/u,0,-l/u),u/(t.s||1)))}n.quaternion.copy(i.q)}else i.last=null,Yr.set(Math.cos(e.dir||0),0,Math.sin(e.dir||0)),n.quaternion.setFromAxisAngle(new C(0,1,0).cross(Yr).normalize(),e.roll||0);let s=e.sq||0;if(s>0&&e.n){let o=Math.atan2(e.n[1],e.n[0]);i.squash=i.squash||new Pt,n.parent!==i.squash&&(i.hold.remove(n),i.squash.add(n),i.hold.add(i.squash)),i.squash.matrixAutoUpdate=!1;let l=new Ze().makeRotationY(-o),c=new Ze().makeRotationY(o);i.squash.matrix.copy(l).multiply(new Ze().makeScale(1-.32*s,1+.16*s,1+.16*s)).multiply(c)}else i.squash&&i.squash.matrix.identity();let r=i.bits;r||(r=i.bits={whole:[],burst:[],bits:[],on:null},n.traverse(o=>{o.name==="bomb:burst"?r.burst.push(o):o.name==="bomb:bit"?r.bits.push(o):o.isMesh&&o.name!=="bomb:piece"&&r.whole.push(o)}));let a=e.burst!=null;if(a!==r.on){r.on=a;for(let o of r.whole)o.visible=!a;for(let o of r.burst)o.visible=a}if(a)for(let o of r.bits){let l=o.userData,c=e.burst;o.position.set(l.mid[0]+l.way[0]*l.rad*c,l.mid[1]+l.way[1]*l.rad*c,l.mid[2]+l.way[2]*l.rad*c),o.quaternion.setFromAxisAngle(Yr.set(l.axis[0],l.axis[1],l.axis[2]),c*l.spin),o.scale.setScalar(e.bits==null?1:Math.max(.001,e.bits))}}var fo=24,po=new C,kb=new C,Bb=new Lt,Bl=new Lt,Rh=new Lt,aA=new C,LC=new Ze,zl=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function oA(i,e){let t=i.egg;if(!t){let b=p=>{let m=null;return i.root.traverse(v=>{v.name==="egg:"+p&&!m&&(m=v)}),m};t=i.egg={body:b("body"),whole:b("whole"),core:b("core"),goo:b("goo"),pieces:b("bits")},t.bits=t.pieces.children.filter(p=>p.name==="egg:bit")}let n=e.out!=null,s=e.seed||0,r=e.lean||0,a=t.body.userData.low,o=Math.min(31.999,r/(Math.PI/2)*32),l=o|0,c=o-l,u=a[l][0]+(a[l+1][0]-a[l][0])*c,h=a[l][1]+(a[l+1][1]-a[l][1])*c,f=t.body.quaternion.setFromAxisAngle(po.set(1,0,0),-r).multiply(Bb.setFromAxisAngle(po.set(0,1,0),e.spin||0));t.body.position.set(0,u-.05-1.9*(1-(e.rise==null?1:e.rise)),0);let d=e.rock;if(d&&(d[0]||d[1])&&(Bl.setFromEuler(iA.set(-d[0],0,-d[1])),t.body.position.sub(po.set(0,0,h)).applyQuaternion(Bl).add(po),f.premultiply(Bl)),t.whole.visible=!n&&!(e.gap>0),t.pieces.visible=!t.whole.visible,t.core.visible=!n,t.goo){let b=e.goo==null?1:e.goo;t.goo.visible=b>.01,t.goo.scale.set(b,Math.max(.01,b*b),b)}let g=aA.set(0,.62,.78).normalize().applyQuaternion(Rh.copy(f).invert());for(let b of t.bits){let p=b.userData,m=p.k,v=po.fromArray(p.way),_=e.gap>0?Math.min(1,Math.max(0,((e.crack||0)-1.25*v.distanceTo(g)+.5)/.5))*e.gap:0;if(b.position.fromArray(p.mid).addScaledVector(v,_*(.1+.07*zl(m,s+1))),b.quaternion.setFromAxisAngle(kb.set(v.z,.3,-v.x).normalize(),_*.22*(zl(m,s+2)-.5)),b.scale.setScalar(1),!n)continue;let x=e.out,M=po.fromArray(p.way).applyQuaternion(f),S=p.r>.62?.55:1,y=zl(m,s+3),w=zl(m,s+4),I=zl(m,s+5),T=Math.hypot(M.x,M.z)||1,D=Math.atan2(M.x,M.z)+(I-.5)*.7,O=S*(1.5+1.1*y)*(.65+.35*T),F=(2.4+2.2*Math.max(0,M.y)+2*w)*S,E=kb.copy(b.position).applyQuaternion(f).add(t.body.position),U=w<.36,W=U?p.bowl:p.dome,k=(F+Math.sqrt(F*F+2*fo*Math.max(.01,E.y-W)))/fo,q=.26*(fo*k-F),B=2*q/fo,V=x-k,ne=V<0?E.y+F*x-fo/2*x*x:V<B?W+q*V-fo/2*V*V:W,z=O*(1-Math.exp(-8*Math.min(x,k+B)))/(1-Math.exp(-8*(k+B))),j=Bb.copy(f).multiply(b.quaternion),H=Bl.setFromAxisAngle(Yr.set(Math.cos(D),.35*(y-.5),-Math.sin(D)).normalize(),Math.min(x,k)*(5+7*I)*S).multiply(j),Z=Rh.setFromUnitVectors(M,Yr.set(0,U?-1:1,0)).multiply(j),ee=Math.min(1,Math.max(0,(x-.55*k)/(.45*k+.1))),ye=ee*ee*(3-2*ee);if(b.quaternion.copy(H).slerp(Z,ye),V>0){let X=.3*Math.exp(-V*6)*Math.sin(V*26+y*6);b.quaternion.premultiply(Bl.setFromAxisAngle(Yr.set(Math.cos(D+1),0,-Math.sin(D+1)),X))}let Q=e.melt?Math.min(1,Math.max(0,e.melt*1.35-.35*y)):0;b.position.set(E.x+Math.sin(D)*z,ne-Q*(W*1.6+.12),E.z+Math.cos(D)*z),b.scale.setScalar((1-.16*Math.min(1,x/.3))*(1-.35*Q)),p.at=[b.position.x,b.position.y,b.position.z,x>k?1:0,Q],b.position.sub(t.body.position).applyQuaternion(Rh.copy(f).invert()),b.quaternion.premultiply(Rh)}for(let b of i.mats){let p=b.m.userData.egg;p&&(p.uEgg.value.set(e.glow||0,e.crack||0,e.flash||0,e.emb||0),p.uEgg2.value.set(n?1:0,e.cool||0,s,e.gap||0),p.uFrom.value.copy(g))}}function lA(i){let e=ci.get(i);return!e||!e.egg||!e.egg.pieces.visible?null:(e.hold.updateMatrixWorld(!0),e.egg.bits.map(t=>{let n=t.userData.at;return t.getWorldPosition(li),[li.x,li.z,li.y,n?n[3]:0,n?n[4]:0]}))}function cA(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.fist]=e.fist||0,s[n.spread]=e.spread||0,s[n.wig_s]=e.ws||0,s[n.wig_c]=e.wc||0}function uA(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.gape]=e.gape||0,s[n.gulp]=e.gulp||0}var Lh={crawler:sA,bomb:rA,hand:cA,cannon:Y2,egg:oA,frog:uA},Fp={};function Ch(i){if(Fp[i])return Fp[i];let e=256,t=()=>{let b=document.createElement("canvas");return b.width=b.height=e,b},n=t(),s=t(),r=t(),a=n.getContext("2d"),o=s.getContext("2d"),l=r.getContext("2d"),c=e/2,u=i.length*7.31,h=()=>(u=(u*9301+49297)%233280)/233280,f=(b,p)=>{let m=Math.round(p*255);b.fillStyle=`rgb(${m},${m},${m})`},d=(b,p,m,v)=>{b.strokeStyle=v,b.lineWidth=m,b.beginPath(),b.arc(c,c,p,0,Math.PI*2),b.stroke()};if(i==="sockTop"||i==="capUnder"){let b=i==="sockTop"?[.62,.64,.67]:[.42,.45,.5];a.fillStyle=`rgb(${b.map(v=>Math.round(v*255)).join(",")})`,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.45),l.fillRect(0,0,e,e);for(let v=4;v<c;v+=1.6){let _=h();d(a,v,1.2,`rgba(${_>.5?"255,255,255":"20,24,30"},${.05+.08*h()})`),d(l,v,1.2,`rgba(${_>.5?"0,0,0":"255,255,255"},${.12*h()})`)}if(i==="sockTop"){let v=e*.235,_=a.createRadialGradient(c,c,0,c,c,v);_.addColorStop(0,"#050506"),_.addColorStop(.75,"#101114"),_.addColorStop(1,"#2b2e33"),a.fillStyle=_,a.beginPath(),a.arc(c,c,v,0,Math.PI*2),a.fill(),d(a,v+3,3,"rgba(235,240,245,.85)"),d(a,v+6,1.5,"rgba(20,22,26,.6)"),f(o,.15),o.beginPath(),o.arc(c,c,v,0,Math.PI*2),o.fill(),d(o,v+3,3,"rgb(200,200,200)"),f(l,.9),l.beginPath(),l.arc(c,c,v,0,Math.PI*2),l.fill(),d(l,v+3,3,"rgb(40,40,40)"),d(a,c*.86,4,"rgba(18,20,24,.45)"),d(o,c*.86,4,"rgb(70,70,70)")}else{for(let[v,_]of[[c*.92,7],[c*.55,6]])d(a,v,_,"rgba(255,255,255,.22)"),d(a,v+_*.6,2,"rgba(10,12,16,.45)"),d(o,v,_,"rgb(225,225,225)"),d(l,v,_,"rgb(70,70,70)");for(let v=0;v<4;v++){let _=v*Math.PI/2+Math.PI/4,x=Math.cos(_),M=Math.sin(_);for(let[S,y,w]of[[a,"rgba(255,255,255,.2)",9],[o,"rgb(225,225,225)",9],[l,"rgb(70,70,70)",9],[a,"rgba(10,12,16,.35)",2]])S.strokeStyle=y,S.lineWidth=w,S.lineCap="round",S.beginPath(),S.moveTo(c+x*c*.18,c+M*c*.18),S.lineTo(c+x*c*.88,c+M*c*.88),S.stroke()}for(let[v,_]of[[a,"rgba(255,255,255,.28)"],[o,"rgb(235,235,235)"],[l,"rgb(60,60,60)"]])v.fillStyle=_,v.beginPath(),v.arc(c,c,c*.2,0,Math.PI*2),v.fill();for(let v=0;v<4;v++){let _=v*Math.PI/2,x=a.createRadialGradient(c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,0,c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,c*.4);x.addColorStop(0,"rgba(60,48,36,.22)"),x.addColorStop(1,"rgba(60,48,36,0)"),a.fillStyle=x,a.fillRect(0,0,e,e)}}let p=i==="sockTop"?0:12,m=c*.8;for(let v=0;v<p;v++){let _=v/p*Math.PI*2,x=c+Math.cos(_)*m,M=c+Math.sin(_)*m,S=a.createRadialGradient(x-1.5,M-1.5,0,x,M,5);S.addColorStop(0,"#f4f6f8"),S.addColorStop(.6,"#9aa1a9"),S.addColorStop(1,"#3a3f45"),a.fillStyle=S,a.beginPath(),a.arc(x,M,5,0,Math.PI*2),a.fill(),f(o,.95),o.beginPath(),o.arc(x,M,5,0,Math.PI*2),o.fill(),f(l,.25),l.beginPath(),l.arc(x,M,5,0,Math.PI*2),l.fill()}for(let v=0;v<18;v++){let _=c*(.3+.62*h()),x=h()*6.28,M=.15+.4*h();a.strokeStyle=`rgba(255,255,255,${.08+.12*h()})`,a.lineWidth=1,a.beginPath(),a.arc(c,c,_,x,x+M),a.stroke()}}else if(i==="sockSide"){let b=a.createLinearGradient(0,0,0,e);b.addColorStop(0,"#9aa0a7"),b.addColorStop(.12,"#e8ecef"),b.addColorStop(.2,"#6d737a"),b.addColorStop(1,"#3c4147"),a.fillStyle=b,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.4),l.fillRect(0,0,e,e);for(let p=0;p<e;p+=4)a.fillStyle="rgba(255,255,255,.16)",a.fillRect(p,e*.22,1.5,e*.7),a.fillStyle="rgba(0,0,0,.22)",a.fillRect(p+2,e*.22,1.5,e*.7),f(o,.85),o.fillRect(p,e*.22,2,e*.7),f(o,.2),o.fillRect(p+2,e*.22,2,e*.7);a.fillStyle="rgba(20,22,26,.5)",a.fillRect(0,e*.92,e,e*.08),f(o,.3),o.fillRect(0,e*.92,e,e*.08)}else{a.fillStyle="#b9b6b1",a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.85),l.fillRect(0,0,e,e);let b=e*.3,p=a.createLinearGradient(0,0,0,b);p.addColorStop(0,"#ffffff"),p.addColorStop(1,"#dcdde3"),a.fillStyle=p,a.fillRect(0,0,e,b),f(l,.2),l.fillRect(0,0,e,b),f(o,.62),o.fillRect(0,0,e,b),a.fillStyle="#8d8a85",a.fillRect(0,b,e,e*.05),f(o,.3),o.fillRect(0,b,e,e*.05);for(let m=0;m<520;m++){let v=h()*e,_=b+e*.06+h()*(e-b-e*.06),x=1+h()*3.2,M=h();a.fillStyle=M>.55?`rgba(225,222,216,${.5+.4*h()})`:`rgba(96,92,86,${.4+.4*h()})`,a.beginPath(),a.ellipse(v,_,x,x*(.6+.4*h()),h()*3,0,Math.PI*2),a.fill(),f(o,M>.55?.7:.35),o.beginPath(),o.arc(v,_,x*.9,0,Math.PI*2),o.fill()}}let g=(b,p)=>{let m=new $t(b);return m.colorSpace=p?Ge:en,m.anisotropy=4,m};return Fp[i]={map:g(n,!0),bump:g(s,!1),rough:g(r,!1)}}var zb=20,Gb=10;function Vb(i,e){let t=(i+1)*(e+1),n=new pt,s=[];n.setAttribute("position",new Xe(new Float32Array(t*3),3)),n.setAttribute("normal",new Xe(new Float32Array(t*3),3));for(let r=0;r<i;r++)for(let a=0;a<e;a++){let o=r*(e+1)+a,l=o+e+1;s.push(o,l,o+1,l,l+1,o+1)}return n.setIndex(s),n}var hA=[new C,new C,new C,new C],fA=new C,dA=new C,pA=new C,mA=new C,gA=new C,bA=new C;function Hb(i,e,t,n,s){let r=e.map((b,p)=>hA[p].set(b[0],b[2],b[1])),a=i.attributes.position.array,o=i.attributes.normal.array,l=(b,p)=>{let m=1-b;return p.set(0,0,0).addScaledVector(r[0],m*m*m).addScaledVector(r[1],3*m*m*b).addScaledVector(r[2],3*m*b*b).addScaledVector(r[3],b*b*b)},c=fA,u=dA,h=pA,f=mA,d=gA,g=bA;for(let b=0;b<=t;b++){let p=b/t;l(p,c),l(Math.min(1,p+.01),u),h.subVectors(u,c),p>=1&&(l(.99,u),h.subVectors(c,u)),h.lengthSq()<1e-12&&h.set(0,0,-1),h.normalize(),g.set(0,1,0),Math.abs(h.y)>.9&&g.set(1,0,0),f.crossVectors(h,g).normalize(),d.crossVectors(f,h).normalize();let m=s(p);for(let v=0;v<=n;v++){let _=v/n*Math.PI*2,x=Math.cos(_),M=Math.sin(_),S=(b*(n+1)+v)*3,y=f.x*x+d.x*M,w=f.y*x+d.y*M,I=f.z*x+d.z*M;o[S]=y,o[S+1]=w,o[S+2]=I,a[S]=c.x+y*m,a[S+1]=c.y+w*m,a[S+2]=c.z+I*m}}i.attributes.position.needsUpdate=!0,i.attributes.normal.needsUpdate=!0}var Wb=18,qb=10;function xA(){let i=new Yt({color:new Ue().setRGB(1,.36,.6,Ge),roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.06,sheen:.5,sheenRoughness:.4,sheenColor:new Ue().setRGB(1,.7,.85,Ge),envMapIntensity:1.2});return i.emissive.setRGB(.55,.08,.22,Ge),i.emissiveIntensity=.22,i}var Ui={tongue:{make(){let i=new st,e=xA(),t=new pe(Vb(Wb,qb),e);t.name="tongue:body";let n=new pe(new In(1,18,12),e);n.name="tongue:tip";for(let s of[t,n])s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s);return i.userData={body:t,tip:n},i},pose(i,e){let t=i.root.userData,n=e.r||2,s=e.pts[3];Hb(t.body.geometry,e.pts,Wb,qb,r=>n*(1+.25*r)),t.tip.position.set(s[0],s[2],s[1]),t.tip.scale.set(e.tip||n*1.5,(e.tip||n*1.5)*.85,e.tip||n*1.5)}},arm:{make(){let i=Vb(zb,Gb),e=new pe(i,Qp(new ut({color:new Ue().setRGB(.97,.58,.12,Ge)})));return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e},pose(i,e){Hb(i.root.geometry,e.pts,zb,Gb,t=>e.r*(1.12-.22*t))}},socket:{make(){let i=new st,e=Ch("sockTop"),t=Ch("sockSide"),n=(c,u,h)=>new ut(Object.assign({color:16777215,map:c.map,bumpMap:c.bump,bumpScale:1.2,roughnessMap:c.rough,metalness:.72,roughness:u},h)),s=new pe(new It(8.5,10,3.2,40),[n(t,1,{}),n(e,1,{}),new ut({color:2764081})]);s.position.y=1.6;let r=new pe(new xn(8.2,1.15,12,40),new ut({color:new Ue().setRGB(.86,.88,.9,Ge),metalness:.95,roughness:.16}));r.rotation.x=Math.PI/2,r.position.y=3.2;let a=new pe(new xn(3.9,.55,8,32),new ut({color:new Ue().setRGB(.09,.09,.1,Ge),roughness:.55,metalness:0}));a.rotation.x=Math.PI/2,a.position.y=3.25;let o=new ut({color:new Ue().setRGB(.78,.8,.83,Ge),metalness:.9,roughness:.26}),l=new It(.62,.62,.55,6);for(let c of[s,r,a])c.castShadow=c.receiveShadow=!0,i.add(c);for(let c=0;c<6;c++){let u=c/6*Math.PI*2+.26,h=new pe(l,o);h.position.set(Math.cos(u)*5.75,3.42,Math.sin(u)*5.75),h.rotation.y=u,h.castShadow=!0,i.add(h)}return i}},cap:{make(){let i=Ch("capEdge"),e=Ch("capUnder"),t=new ut({map:i.map,bumpMap:i.bump,bumpScale:1,roughnessMap:i.rough,roughness:1,metalness:0}),n=new ut({roughness:.5}),s=new ut({map:e.map,bumpMap:e.bump,bumpScale:1.4,roughnessMap:e.rough,roughness:1,metalness:.65}),r=new pe(new It(10,10,2.4,32),[t,n,s]);return r.castShadow=r.receiveShadow=!0,r.userData={top:n},r},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(e.pitch||0,-(e.yaw||0),0,"YXZ"),i.hold.scale.setScalar(Math.max(.001,e.s==null?1:e.s));let t=i.root.userData;e.top&&i.topKey!==e.topKey&&(t.top.map=Hl(e.top,t.top.map),t.top.needsUpdate=!0,i.topKey=e.topKey)}},well:{make(){let i=new $t(yA());i.colorSpace=Ge,i.anisotropy=4;let e=new Yt({map:i,emissive:new Ue(.42,.14,.85),emissiveIntensity:0,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.03}),t=new pe(new In(10,48,32),e);t.castShadow=t.receiveShadow=!0;let n=new st;n.position.y=10,n.rotation.y=-Math.PI/2,n.add(t);let s=new st;return s.add(n),s.userData={glass:e,spin:n},s},pose(i,e){let t=Math.max(.001,e.s==null?1:e.s),n=i.root.userData;i.hold.position.set(e.x,e.z||0,e.y),i.hold.scale.setScalar(t),i.hold.rotation.set(0,0,0);let s=i.rl==null?e.roll||0:i.rl,r=(e.roll||0)-s;if(i.rl=e.roll||0,r>1e-4&&r<200){let a=e.ra||0;Xb.set(Math.sin(a),0,-Math.cos(a)),n.spin.quaternion.premultiply(vA.setFromAxisAngle(Xb,r/10))}n.glass.emissiveIntensity=.05*Math.max(0,(e.light==null?1:e.light)-.6)}}},vA=new Lt,Xb=new C;function yA(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d"),s=512*.5,r=256/2,a=40;return n.fillStyle="#050407",n.fillRect(0,0,512,256),n.fillStyle="#f4f3f1",n.beginPath(),n.ellipse(s,r,a,a*1.02,0,0,Math.PI*2),n.fill(),n.fillStyle="#060508",n.font='900 62px Exo, "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("8",s,r+3),t}var Gl=[1,.68,.08],Hp=300,cx=`uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`,_A=`varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,wA=cx+`uniform vec3 uCol;
varying vec3 vW; varying vec2 vUv;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 d = vW.xz - uS[i].xz; float r = length(d);
    float fade = 1.0 - smoothstep(${(Hp*.3).toFixed(1)}, ${Hp.toFixed(1)}, r);   // dimmer farther off, and nothing at all by its reach
    float fall = fade / (1.0 + r * r / 2600.0);
    float beam = sirenBeam(d, uDir[i]) * smoothstep(5.0, 22.0, r);   // (out from under the lamp)
    float near = exp(-r * r / 900.0);                                 // the lamp's own light round its foot, all ways
    e += uCol * (beam * fall * 1.6 + near * 0.55 + fall * 0.08);
  }
  e *= smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);   // (fading out where the floor meets the side walls)
  e = vec3(1.0) - exp(-1.5 * e * uK);
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.42) * 0.6);            // where it is strongest it burns toward white, as bright light does
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.72);              // (its colour tints the floor)
}`,MA=`varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`,SA=`uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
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
}`,AA=`varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`,TA=`uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`,EA=cx+`uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`,Np={blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,blendSrcAlpha:zt,blendDstAlpha:gn},RA=()=>xx.replace("gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);",`float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)
  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);`);Ui.gate={make(){let i=new st,e=new st,t=(b,p,m)=>new Ue().setRGB(b,p,m,Ge),n={uS:{value:[new C,new C]},uDir:{value:[new Fe(1,0),new Fe(1,0)]},uCol:{value:new C(...Gl)},uK:{value:0},uColL:{value:new C(...new Ue().setRGB(...Gl,Ge).toArray())}},s=b=>(b.onBeforeCompile=p=>{Object.assign(p.uniforms,{uS:n.uS,uDir:n.uDir,uK:n.uK,uColL:n.uColL}),p.fragmentShader=EA+p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);`)},b.customProgramCacheKey=()=>"gate|siren",b),r=s(new ut({roughness:.92})),a=s(new ut({roughness:.6}));a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2;let o=s(new ut({color:t(.42,.43,.46),roughness:.92})),l=new ut({color:t(.2,.2,.21),roughness:.8}),c=new pe(new wt(1,1,1),[o,o,a,l,r,r]);c.name="body";let u=s(new ut({color:t(.3,.33,.36),metalness:.55,roughness:.38})),h=[0,1].map(()=>new pe(new wt(1,1,1),u));for(let b of[c,...h])b.castShadow=b.receiveShadow=!0,e.add(b);let f=[0,1].map(()=>{let b=new st;b.scale.setScalar(2.3);let p=new pe(new It(3.4,3.8,2.2,20),u);p.position.y=1.1,p.castShadow=!0;let m=new vt({uniforms:{uCol:{value:new C(...Gl)},uAim:{value:new Fe(1,0)},uK:{value:0}},vertexShader:MA,fragmentShader:SA}),v=new pe(new In(3.2,24,12,0,Math.PI*2,0,Math.PI/2),m);v.position.y=4.2;let _=new pe(new It(3.2,3.2,2,24,1,!0),m);_.position.y=3.2;let x=new Pt;x.position.y=4;let M=[0,1].map(()=>{let S=new Ca(1,1,24,1,!0);S.translate(0,-.5,0);let y=new vt(Object.assign({uniforms:{uCol:{value:new C(...Gl)},uK:{value:0},uTime:tm},vertexShader:bx,fragmentShader:RA(),transparent:!0,depthWrite:!1,side:Bn},Np)),w=new pe(S,y);return w.frustumCulled=!1,w.renderOrder=5,w.position.y=4,w});return b.add(p,_,v,x,...M),b.userData={domeM:m,heart:x,beams:M},e.add(b),b}),d=[0,1].map(()=>{let b=new pe(new At(1,1),new vt(Object.assign({uniforms:{uCol:{value:new C(...Gl)},uK:{value:0},uFace:{value:0}},vertexShader:AA,fragmentShader:TA,transparent:!0,depthWrite:!1},Np)));return b.renderOrder=6,b.frustumCulled=!1,i.add(b),b}),g=new pe(new At(1,1),new vt(Object.assign({uniforms:n,vertexShader:_A,fragmentShader:wA,transparent:!0,depthWrite:!1},Np)));return g.rotation.x=-Math.PI/2,g.renderOrder=4,g.frustumCulled=!1,i.add(e,g),i.userData={body:c,posts:h,sirens:f,halos:d,pool:g,SU:n,lift:e,face:r,top:a,side:o,dark:l,steel:u},i},pose(i,e){let t=i.root.userData,n=e.h,s=e.up==null?1:e.up,r=e.siren||0,a=e.flash||0,o=r*(1+.8*a);i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(1),t.lift.position.y=(s-1)*n,t.body.scale.set(e.w,n*1.45,e.d),t.body.position.set(0,n-n*1.45/2,-e.d/2),i.faceKey!==e.faceKey&&(t.face.map=Hl(e.face,t.face.map),t.face.needsUpdate=!i.faceKey,i.faceKey=e.faceKey),(!t.top.map||t.top.map.image!==e.top)&&(t.top.map=Hl(e.top,null),t.top.needsUpdate=!0),bo.setFromMatrixPosition(nn.matrixWorld),t.posts.forEach((l,c)=>{let u=(c?1:-1)*(e.w/2-16),h=n+4;l.scale.set(11,h*1.4,e.d+2),l.position.set(u,h-h*1.4/2,-e.d/2);let f=t.sirens[c],d=f.userData,g=(e.spin||0)+c*1.7;f.position.set(u,h,-e.d/2),f.visible=s>.05,d.domeM.uniforms.uK.value=o,d.domeM.uniforms.uAim.value.set(Math.cos(g),Math.sin(g)),d.beams.forEach((v,_)=>{let x=g+_*Math.PI,M=66,S=Math.tan(.22)*M;cr.set(Math.cos(x),-.16,Math.sin(x)).normalize(),v.quaternion.setFromUnitVectors(vx,cr),v.scale.set(S,M,S),v.material.uniforms.uK.value=1.3*o,v.visible=o>.01}),f.updateMatrixWorld(),Ds.setFromMatrixPosition(d.heart.matrixWorld),t.SU.uS.value[c].copy(Ds),t.SU.uDir.value[c].set(Math.cos(g),Math.sin(g));let b=t.halos[c],p=cr.copy(bo).sub(Ds).setY(0).normalize(),m=Math.abs(Math.cos(g)*p.x+Math.sin(g)*p.z);b.visible=o>.01&&f.visible,b.position.set(u,h+4*f.scale.y+t.lift.position.y,-e.d/2),b.scale.setScalar(96*(.9+.1*Math.min(1,o))),b.material.uniforms.uK.value=o,b.material.uniforms.uFace.value=Math.pow(m,8)}),t.pool.visible=o>.01,t.pool.scale.set(e.w+60,Hp*2+20,1),t.pool.position.set(0,.12,-e.d/2),t.SU.uK.value=o}};var lr=20,Vl=5;Ui.dais={make(){let i=new st,e=(h,f,d)=>new Ue().setRGB(h,f,d,Ge),t=new ut({color:e(.27,.3,.34),metalness:.6,roughness:.34}),n=new ut({color:e(.5,.54,.58),metalness:.45,roughness:.32}),s=new _t({color:16777215,toneMapped:!1}),r=new _t({color:16777215,toneMapped:!1,transparent:!0,opacity:.55}),a=new pe(new It(lr,lr+1.6,Vl-1.2,48),t);a.position.y=(Vl-1.2)/2;let o=new pe(new It(lr-.9,lr-.4,1.2,48),n);o.position.y=Vl-.6;let l=new pe(new xn(lr-.95,.62,8,72),s);l.rotation.x=Math.PI/2,l.position.y=Vl;let c=new pe(new xn(lr*.6,.36,6,56),r);c.rotation.x=Math.PI/2,c.position.y=Vl+.02;let u=[];for(let h=0;h<10;h++){let f=(h+.5)/10*Math.PI*2,d=new pe(new In(.9,10,6),s);d.position.set(Math.cos(f)*(lr+.95),1.6,Math.sin(f)*(lr+.95)),u.push(d)}for(let h of[a,o])h.castShadow=h.receiveShadow=!0,i.add(h);return i.add(l,c,...u),i.userData={glow:s,soft:r,steel:t,deck:n,made:{skirt:t.color.clone(),deck:n.color.clone(),sm:t.metalness,sr:t.roughness,dm:n.metalness,dr:n.roughness},fin:null},i},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.col||[1,1,1],s=e.flash||0,r=e.fin||null,a=r?r.id||JSON.stringify(r):"";if(t.fin!==a){t.fin=a;let o=t.made;r?(t.steel.color.setStyle(r.skirt,Ge),t.deck.color.setStyle(r.deck,Ge),t.steel.metalness=r.metal,t.steel.roughness=r.rough,t.deck.metalness=r.metal*.8,t.deck.roughness=r.rough):(t.steel.color.copy(o.skirt),t.deck.color.copy(o.deck),t.steel.metalness=o.sm,t.steel.roughness=o.sr,t.deck.metalness=o.dm,t.deck.roughness=o.dr)}t.glow.color.setRGB(n[0],n[1],n[2],Ge).lerp(go.setRGB(1,1,1),s*.7).multiplyScalar(1+s),t.soft.color.setRGB(n[0],n[1],n[2],Ge),t.soft.opacity=.45+.5*s}};var CA=(i,e,t,n)=>`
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
}`,Zp=new Ze().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),PA=5,qt=null,Wp=!0;function IA(i){if(qt)return!0;let e=i.verts,t=i.buf,n=i.off,s=i.q,r=new Int16Array(t,n.pos,e*3),a=new Float32Array(e*3);for(let h=0;h<e*3;h++)a[h]=s.c[h%3]+Math.max(-1,r[h]/32767)*s.h[h%3];let o=new pt;o.setAttribute("position",new Xe(a,3)),o.setAttribute("aN",new Xe(new Int8Array(t,n.nrm,e*3),3,!0)),o.setAttribute("aT",new Xe(new Uint16Array(t,n.at,e*2),2,!0)),o.setAttribute("aG",new Xe(new Int8Array(t,n.tan,e*3),3,!0)),o.setAttribute("aB",new Xe(new Uint8Array(t,n.bone,e*4),4,!1)),o.setAttribute("aW",new Xe(new Uint8Array(t,n.w,e*4),4,!0)),o.setAttribute("aU",new Xe(new Int8Array(t,n.uv,e*2),2,!0)),o.setIndex(new Xe(new Uint16Array(t,n.idx,i.tris*3),1)),o.computeBoundingSphere();let l=null;if(i.lite){let h=i.lite,f=h.pts.length;l=new pt,l.userData={shadow:[0,h.shadow*3],body:[h.shadow*3,h.tris*3]};for(let d in o.attributes){let g=o.attributes[d],b=g.itemSize,p=new g.array.constructor(f*b);for(let m=0;m<f;m++)for(let v=0,_=h.pts[m]*b;v<b;v++)p[m*b+v]=g.array[_+v];l.setAttribute(d,new Xe(p,b,g.normalized))}l.setIndex(new Xe(h.idx,1)),l.boundingSphere=o.boundingSphere,l.setDrawRange(...l.userData.body)}let c={};for(let h of["col","nrm","orm","env"]){let f=c[h]=new jt(i.pics[h]);f.flipY=!1,f.colorSpace=en,f.magFilter=bt,f.minFilter=h==="env"?bt:cn,f.generateMipmaps=h!=="env",f.needsUpdate=!0}let u=h=>h.replace(/\bvarying /g,"centroid varying ");return qt={g:o,lite:l,tex:c,fs:u(i.fs),skin:i.skin,rest:i.rest,vs:u(CA(i.skin,i.head,i.headBone,i.wave)),head:i.head||null,q:s},Ui.bot=LA,Jr&&Yp("bot"),!0}var LA={make(){let i={uB:{value:new Float32Array(qt.rest)},uCol:{value:qt.tex.col},uNrm:{value:qt.tex.nrm},uOrm:{value:qt.tex.orm},uEnv:{value:qt.tex.env},uSoft:{value:.2},uLit:{value:1},uKey:{value:new C},uKeyD:{value:new C(0,0,1)},uGlow:{value:.1},uTint:{value:new C},uTa:{value:0},uRim:{value:new C},uFlash:{value:0},uSuit:{value:new C(1,1,1)},uSa:{value:0},uFin:{value:0},uFab:En.fab,uT:{value:-1},uClock:{value:0},uGl:{value:new lt},uOut:{value:5.5},uTall:{value:1},uBl:{value:new Fe(1,0)}},e=new pe(qt.lite||qt.g,ux(i));e.matrixAutoUpdate=!1,e.matrix.copy(Zp),e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1,e.onBeforeShadow=(s,r,a,o,l)=>{l===qt.lite&&l.setDrawRange(...l.userData.shadow)},e.onAfterShadow=(s,r,a,o,l)=>{l===qt.lite&&l.setDrawRange(...l.userData.body)};let t=new js;t.onBeforeCompile=s=>{s.uniforms.uB=i.uB,s.vertexShader=`attribute vec3 aN;
${qt.skin}
`+s.vertexShader.replace("#include <begin_vertex>",`
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`)},t.customProgramCacheKey=()=>"lf-bot-depth",e.customDepthMaterial=t;let n=new st;return n.add(e),n.userData={U:i,mesh:e,solid:e.material,holo:DA(i)},n},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,-(e.yaw||0),0),i.hold.scale.setScalar(e.s||1),qt.lite&&(i.root.userData.mesh.geometry=!Wp||ze.domElement.height/2*nn.projectionMatrix.elements[5]*(e.s||1)/Sx.setFromMatrixPosition(nn.matrixWorld).distanceTo(i.hold.position)>PA?qt.g:qt.lite);let t=i.root.userData.U,n=(h,f,d)=>{let g=f||d;h.value.set(g[0],g[1],g[2])};e.bones&&t.uB.value.set(e.bones),t.uGlow.value=e.glow==null?.1:e.glow,t.uFlash.value=e.flash||0,n(t.uTint,e.tint,[0,0,0]),t.uTa.value=e.tint?1:0,n(t.uRim,e.rim,[0,0,0]);let s=i.root.userData,r=e.suit&&e.suit.fin===4,a=r&&En.on&&e.burst||null,o=a?En.tex:qt.tex;n(t.uSuit,e.suit&&e.suit.col,[1,1,1]),t.uSa.value=e.suit?1:0,t.uFin.value=!e.suit||r&&!a?0:e.suit.fin;let l=e.suit&&e.suit.fin===5&&e.burst||null,c=s.mesh,u=e.suit&&e.suit.fin===5?s.holo:s.solid;if(c.material!==u&&(c.material=u,c.castShadow=u===s.solid),l&&l.g?t.uGl.value.fromArray(l.g):t.uGl.value.set(0,0,0,0),t.uCol.value=o.col,t.uNrm.value=o.nrm,t.uOrm.value=o.orm,t.uT.value=a?a.t:l?l.t:-1,t.uClock.value=a?a.clock:l?l.clock:0,t.uTall.value=ze.domElement.height,t.uBl.value.set(1,e.flash||0),a&&!s.worn&&i.root.add(...s.worn=En.put(i.root)),s.worn)for(let h of s.worn)h.visible=!!a}},ux=i=>new vt({uniforms:i,vertexShader:qt.vs,fragmentShader:qt.fs}),DA=i=>new vt({uniforms:i,vertexShader:qt.vs,fragmentShader:qt.fs,transparent:!0,side:Ot,depthWrite:!0,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,blendSrcAlpha:zt,blendDstAlpha:gn}),En={on:!1,fab:{value:null},tex:{},gear:null,spray:null,mat:null,put(i){let e=i.userData.U,t=En.tex,n=i.children[0],s=new pe(En.gear,ux({...e,uCol:{value:t.gcol},uNrm:{value:t.gnrm},uOrm:{value:t.gorm}})),r=new gs(En.spray,new vt({uniforms:e,...En.mat}));s.castShadow=!0,s.receiveShadow=!1,s.customDepthMaterial=n.customDepthMaterial,r.renderOrder=3;for(let a of[s,r])a.matrixAutoUpdate=!1,a.matrix.copy(Zp),a.frustumCulled=!1;return[s,r]}};async function FA(i){if(En.on||!qt)return;for(let[n,s]of Object.entries(i.pics)){let r=new jt(s);r.flipY=!1,r.colorSpace=en,r.magFilter=bt,r.minFilter=cn,r.generateMipmaps=!0,r.anisotropy=4,n==="fab"?(r.wrapS=r.wrapT=An,En.fab.value=r):En.tex[n]=r,r.needsUpdate=!0}let e=qt.q,t=(n,s,r)=>{let a=new pt,o=n.n,l=n.stride,c=0;for(let[u,h]of s){let f=new Float32Array(o*h);for(let d=0;d<o;d++)for(let g=0;g<h;g++)f[d*h+g]=r&&u==="aP"?e.c[g]+n.buf[d*l+c+g]*e.h[g]:n.buf[d*l+c+g];c+=h,a.setAttribute(u==="aP"?"position":u,new Xe(f,h))}return n.idx&&a.setIndex(new Xe(n.idx,1)),a};En.gear=t(i.gear,i.gearAt,!0),En.spray=t(i.spray,i.sprayAt),En.mat={transparent:!0,depthWrite:!1,blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:gn,fragmentShader:i.fs,vertexShader:`attribute vec3 aN; uniform float uTall;
${qt.skin}
${i.wave}
${i.vs}
void main() {
  vec3 p = position, n = aN; lfSkin(p, n); float size = lfDrop(position, p, n) * 1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  vS.z = size * length(modelViewMatrix[0].xyz) * projectionMatrix[1][1] * uTall / gl_Position.w; gl_PointSize = vS.z = size > 0.0 ? max(vS.z, 1.5) : 0.0; if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`};try{for(let s of[En.fab.value,...Object.values(En.tex)])ze.initTexture(s);let n=Nh("bot",!1);n.root.add(...En.put(n.root)),n.hold.scale.setScalar(.001),Kp.push(n),await ze.compileAsync(n.hold,nn,Mt),await Wl([n])}catch{}En.on=!0}var jb={w:44,d:12.7,top:17,dj:12.85,deck:10.5,dz:-.35,pr:5.5},Tn=(i,e,t)=>new Ue().setRGB(i,e,t,Ge),$p=(i,e,t)=>i.color.setRGB(e[0],e[1],e[2],Ge).multiplyScalar(t);function hx(i){let t=document.createElement("canvas");t.width=t.height=128,i(t.getContext("2d"),128/2);let n=new $t(t);return n.colorSpace=Ge,n}var Kb=null,Yb=null;function NA(){return Kb||(Kb=hx((i,e)=>{i.fillStyle="#0c0c10",i.fillRect(0,0,e*2,e*2);for(let t=e*.38;t<e-1;t+=1.5)i.strokeStyle=`rgba(165,172,190,${.06+.1*Math.abs(Math.sin(t*.43))})`,i.lineWidth=.7,i.beginPath(),i.arc(e,e,t,0,Math.PI*2),i.stroke()}))}function Jb(){return Yb||(Yb=hx((i,e)=>{i.fillStyle="#fff",i.fillRect(0,0,e*2,e*2),i.fillStyle="#26262e",i.fillRect(e*.15,e*.82,e*1.7,e*.36),i.beginPath(),i.arc(e,e,e*.12,0,Math.PI*2),i.fill()}))}function fx(i,e,t){let n=e?e.id||JSON.stringify(e):"";if(i.fin!==n){if(i.fin=n,!i.made){i.made={};for(let[s,r]of Object.entries(t))r&&(i.made[s]={c:r.color.clone(),m:r.metalness,r:r.roughness})}for(let[s,r]of Object.entries(t)){if(!r)continue;let a=i.made[s];e&&e[s]?(r.color.setStyle(e[s],Ge),r.metalness=s==="trim"?Math.max(.6,e.metal):e.metal,r.roughness=s==="trim"?Math.min(.32,e.rough):e.rough):(r.color.copy(a.c),r.metalness=a.m,r.roughness=a.r)}}}Ui.djdesk={make(){let i=new st,e=jb,t={recs:[],eq:[],led:[],neon:[]},n=new ut({color:Tn(.1,.11,.14),metalness:.35,roughness:.42}),s=new ut({color:Tn(.2,.22,.27),metalness:.55,roughness:.32}),r=new ut({color:Tn(.74,.77,.81),metalness:.85,roughness:.26}),a=new ut({color:16777215,map:NA(),metalness:.25,roughness:.28}),o=new ut({color:16777215,map:Jb(),emissive:16777215,emissiveMap:Jb(),emissiveIntensity:.45,roughness:.4}),l=new _t({color:16777215,toneMapped:!1}),c=new _t({color:Tn(.25,.95,1),toneMapped:!1}),u=(b,p,m,v,_)=>(b.position.set(p,m,v),_&&(b.castShadow=!0),b.receiveShadow=!0,i.add(b),b),h=e.top-1.4;u(new pe(new wt(e.w,h,e.d),n),0,h/2,0,!0),u(new pe(new wt(e.w+1.6,1.4,e.d+1.4),s),0,e.top-.7,0,!0),u(new pe(new wt(e.w-3,.9,.5),l),0,h-1.4,e.d/2+.26),u(new pe(new wt(e.w-3,.7,.5),c),0,1.6,e.d/2+.26);for(let b=0;b<7;b++){let p=new _t({color:new Ue().setHSL(.52+b/6*.36,1,.58,Ge),toneMapped:!1}),m=u(new pe(new wt(3,1,.5),p),(b-3)*5,4,e.d/2+.26);t.eq.push(m)}for(let b of[-1,1]){let p=b*e.deck,m=e.dz,v=e.top;u(new pe(new wt(e.pr*2+2.6,1,e.pr*2+1.6),s),p,v+.5,m,!1),u(new pe(new It(e.pr,e.pr,1,40),r),p,v+1.5,m,!1);let _=new st;_.position.set(p,v+2,m);let x=new pe(new It(e.pr-.3,e.pr-.3,.4,40),a);x.position.y=.2,x.receiveShadow=!0;let M=new pe(new It(1.75,1.75,.46,24),o);M.position.y=.22,_.add(x,M),i.add(_),t.recs.push(_);let S=u(new pe(new wt(.55,.5,e.pr*1.5),r),p+b*(e.pr+.4),v+2.6,m-.6,!1);S.rotation.y=b*.32,u(new pe(new It(.9,.9,1.4,12),r),p+b*(e.pr+.8),v+1.8,m-e.pr*.75,!1)}let f=u(new pe(new wt(7.2,1.4,e.pr*2+.6),s),0,e.top+.7,e.dz,!1);f.receiveShadow=!0;let d=new ut({color:Tn(.85,.87,.9),metalness:.6,roughness:.3});for(let b of[-2,2])for(let p of[-4,-2.2,-.4])u(new pe(new It(.62,.7,.9,10),d),b,e.top+1.85,e.dz+p,!1);for(let b of[-1.1,1.1])for(let p=0;p<5;p++){let m=new _t({color:p<3?Tn(.3,1,.45):p<4?Tn(1,.85,.2):Tn(1,.25,.3),toneMapped:!1});t.led.push(u(new pe(new wt(.75,.3,.6),m),b,e.top+1.5,e.dz+3.4-p*.85,!1))}t.fader=u(new pe(new wt(1.8,.9,1),d),0,e.top+1.85,e.dz+4.6,!1),t.wings=[];for(let b of[-1,1]){let p=new st;p.position.x=b*e.w/2,p.visible=!1,i.add(p);let m=[[new wt(1,h,e.d),n,h/2,0,!0],[new wt(1,1.4,e.d+1.4),s,e.top-.7,0,!0],[new wt(1,.9,.5),l,h-1.4,e.d/2+.26],[new wt(1,.7,.5),c,1.6,e.d/2+.26]];for(let[v,_,x,M,S]of m){let y=new pe(v,_);y.position.set(b*.5,x,M),y.receiveShadow=!0,S&&(y.castShadow=!0),p.add(y)}t.wings.push(p)}{let b=new st;b.visible=!1,i.add(b),t.lap=b;let p=new ut({color:Tn(.16,.17,.2),metalness:.7,roughness:.3}),m=new pe(new wt(8,.5,5.6),p);m.position.set(0,e.top+.25,.3),b.add(m);let v=new st;v.position.set(0,e.top+.5,-2.4),v.rotation.x=-.32,b.add(v);let _=new pe(new wt(8,5.4,.35),p);_.position.set(0,2.7,0),_.castShadow=!0,v.add(_);let x=new _t({color:Tn(.04,.07,.16),toneMapped:!1}),M=new pe(new At(7.2,4.6),x);M.position.set(0,2.75,.19),v.add(M),t.lapBars=[];for(let S=0;S<9;S++){let y=new _t({color:new Ue().setHSL(.5+S/8*.35,1,.6,Ge),toneMapped:!1}),w=new pe(new At(.55,1),y);w.position.set(-3.1+S*.775,1,.2),v.add(w),t.lapBars.push(w)}}let g=new ut({color:Tn(.45,1,.2),emissive:Tn(.35,1,.1),emissiveIntensity:.6,transparent:!0,opacity:.82,roughness:.08,metalness:0});return t.flask=u(new pe(new It(.9,3,5,16),g),-e.w/2+3.2,e.top+2.5,-3.2,!1),u(new pe(new It(.85,.9,2.4,12),g),-e.w/2+3.2,e.top+6.2,-3.2,!1),Object.assign(t,{neon:l,glass:g,body:n,plate:s,steel:r,fin:""}),i.userData=t,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0,s=e.e==null?.7:e.e,r=e.b||0,a=e.col||[1,.25,.8];fx(t,e.fin||null,{body:t.body,plate:t.plate,trim:t.steel}),t.recs.forEach((u,h)=>{u.rotation.y=-(e.sec||0)*3.49+(h?.9:0)+(h===1&&e.sc||0)}),t.eq.forEach((u,h)=>{let f=Math.max(.08,Math.min(1,s*(.62+.38*Math.sin(r*3.1+h*1.9))+n*.35-Math.abs(h-3)*.05));u.scale.y=1+f*9,u.position.y=2.4+u.scale.y/2});let o=Math.min(1,s*.75+n*.4);t.led.forEach((u,h)=>{u.visible=h%5<Math.round(o*5+(h>=5?-.4:0))}),t.fader.position.x=2.3*Math.sin(r*Math.PI/8),$p(t.neon,a,.75+.8*n),t.glass.emissiveIntensity=.45+.6*n;let l=e.wing||0;for(let u of t.wings)u.visible=l>0,l>0&&(u.scale.x=l);t.lap.visible=l>=8,l>=8&&(t.lap.position.x=jb.w/2+l*.55,t.lapBars.forEach((u,h)=>{let f=Math.max(.1,Math.min(1,s*(.55+.45*Math.sin(r*2.7+h*1.3))+n*.3));u.scale.y=.4+f*3.6,u.position.y=.5+u.scale.y/2}));let c=t.recs[0].children[1].material;c.color.setRGB(a[0],a[1],a[2],Ge),c.emissive.setRGB(a[0],a[1],a[2],Ge)}};Ui.speaker={make(){let i=new st,e=24,t=42,n=16,s={},r=new ut({color:Tn(.085,.09,.11),metalness:.2,roughness:.58}),a=new ut({color:Tn(.04,.04,.05),roughness:.7}),o=new ut({color:Tn(.17,.18,.21),metalness:.35,roughness:.38,side:Ot}),l=new ut({color:Tn(.62,.65,.7),metalness:.85,roughness:.28}),c=new _t({color:16777215,toneMapped:!1}),u=new pe(new wt(e,t,n),r);u.position.y=t/2,u.castShadow=u.receiveShadow=!0,i.add(u);let h=(g,b,p)=>{let m=new st;m.position.set(0,g,n/2);let v=new pe(new xn(b,b*.11,8,32),a);m.add(v);let _=new pe(new xn(b*1.13,b*.06,6,32),l);m.add(_);let x=new st,M=new pe(new It(b*.92,b*.3,b*.42,28,1,!0),o);M.rotation.x=Math.PI/2,M.position.z=-b*.21;let S=new pe(new In(b*.3,14,7,0,Math.PI*2,0,Math.PI/2),a);return S.rotation.x=Math.PI/2,S.position.z=-b*.42,x.add(M,S),m.add(x),i.add(m),p&&(s.pump=x),m};h(14,8.4,!0),h(33.5,3.4,!1),Object.assign(s,{ring:c,cab:r,trim:l,fin:""});let f=new pe(new xn(10.4,.45,6,40),c);f.position.set(0,14,n/2+.3),i.add(f);let d=new pe(new wt(e-3,.7,.5),c);return d.position.set(0,t-2,n/2+.26),i.add(d),i.userData=s,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0;fx(t,e.fin||null,{body:t.cab,trim:t.trim}),t.pump.position.z=n*1.6,$p(t.ring,e.col||[.25,.95,1],.35+1.25*n)}};var Op=new Ze,OA=new Ze,UA=new C,kA=new Lt,BA=new C,zA=new C(0,1,0);Ui.phones={make(){let i=qt&&qt.head||{c:[.06,2.24,39.11],r:11.16},e=i.r+.7,t=new st,n=new st,s=new ut({color:Tn(.07,.07,.09),metalness:.45,roughness:.3}),r=new ut({color:Tn(.16,.16,.19),roughness:.8}),a=new _t({color:16777215,toneMapped:!1}),o=new pe(new xn(e,1.05,8,30,Math.PI),s);o.rotation.x=Math.PI/2,n.add(o);for(let l of[-1,1]){let c=new pe(new It(4.3,4.3,3.4,24),s);c.rotation.z=Math.PI/2,c.position.set(l*(e+1.2),0,-1.2);let u=new pe(new xn(3.3,1.1,8,20),r);u.rotation.y=Math.PI/2,u.position.set(l*(e-.6),0,-1.2);let h=new pe(new xn(2.9,.42,6,24),a);h.rotation.y=Math.PI/2,h.position.set(l*(e+2.95),0,-1.2);for(let f of[c,u,h])n.add(f);c.castShadow=!0}return n.position.set(i.c[0],i.c[1],i.c[2]),t.add(n),t.userData={ring:a},t},pose(i,e){Op.compose(UA.set(e.x,e.z||0,e.y),kA.setFromAxisAngle(zA,-(e.yaw||0)),BA.setScalar(e.s||1)).multiply(Zp),e.at&&Op.multiply(OA.fromArray(e.at)),i.hold.matrixAutoUpdate=!1,i.hold.matrix.copy(Op),i.hold.matrixWorldNeedsUpdate=!0,$p(i.root.userData.ring,e.col||[1,.25,.8],.6+.9*(e.k||0))}};var Dh={crawler:[.55,.95,.12],bear:[.5,.88,1]};function Oh(i,e){let t=new Yt({vertexColors:i.vertexColors,map:i.map,color:i.color.clone(),roughness:i.roughness,metalness:i.metalness,emissive:i.emissive?i.emissive.clone():new Ue(0,0,0),emissiveMap:i.emissiveMap,normalMap:i.normalMap,side:i.side,name:i.name});return Object.assign(t,e)}function Qp(i){let e=Oh(i,{roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,sheen:.6,sheenRoughness:.35});return e.color.multiply(new Ue(1,.72,.4)),e.sheenColor.setRGB(1,.62,.25,Ge),e.emissive.setRGB(.95,.28,.02,Ge),e.emissiveIntensity=.16,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`)},e.customProgramCacheKey=()=>"rubber",e}function GA(i){let e=Oh(i,{roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.15});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float _lip;
varying float vLip;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLip = _lip;`),t.fragmentShader=`varying float vLip;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.02, 0.07), clamp(vLip, 0.0, 1.0) * 0.92);`)},e.customProgramCacheKey=()=>"frogskin",e}var VA=4;function HA(i){let e=Oh(i,{roughness:.07,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.6,flatShading:!0,iridescence:.3,iridescenceIOR:1.3,iridescenceThicknessRange:[200,400]});return e.emissive.setRGB(.9,.95,1,Ge),e.emissiveIntensity=.05,e.onBeforeCompile=t=>{t.uniforms.uTime=jl,t.vertexShader=`varying vec3 vSalt;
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
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${VA.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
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
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`)},e.customProgramCacheKey=()=>"salt",e}function WA(i){let e=new Yt({map:i.map,normalMap:i.normalMap,normalScale:i.normalScale.clone(),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:i.roughness,metalness:i.metalness,emissiveMap:i.emissiveMap,emissive:new Ue(0,0,0),name:i.name,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.15});return e.emissiveMap&&(e.emissiveMap.colorSpace=en),e.userData.seam={value:new Ue(0,0,0)},e.userData.fill={value:0},e.onBeforeCompile=function(t){t.uniforms.uSeam=this.userData.seam,t.uniforms.uFill=this.userData.fill,t.fragmentShader=`uniform vec3 uSeam;
uniform float uFill;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`)},e.customProgramCacheKey=()=>"acid",e}var dx=()=>({uEgg:{value:new lt},uEgg2:{value:new lt},uFrom:{value:new C(0,1,0)}});function qA(i){let e=new Yt({map:i.map,normalMap:i.normalMap,normalScale:new Fe(.55,.55),roughness:.42,metalness:0,emissiveMap:i.emissiveMap,emissive:new Ue(0,0,0),name:i.name,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});e.emissiveMap&&(e.emissiveMap.colorSpace=en);for(let t of[e.map,e.normalMap,e.emissiveMap])t&&(t.wrapS=An);return e.userData.egg=dx(),e.onBeforeCompile=function(t){Object.assign(t.uniforms,this.userData.egg),t.uniforms.uTime=jl,t.vertexShader=`attribute float _in;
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
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`)},e.customProgramCacheKey=()=>"eggshell",e}function XA(i){let e=Oh(i,{roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});return e.color.setRGB(.03,.26,.03),e.emissive.setRGB(.12,.5,.02),e.emissiveIntensity=.5,e}var Zb={},px={value:3},mx={value:new C(1,1,0)};function jA(i,[e,t,n]){let s=new _t({color:new Ue().setRGB(e,t,n,Ge),side:Jt});s.onBeforeCompile=a=>{a.uniforms.uEdge=px,a.uniforms.uRes=mx,a.vertexShader=`uniform float uEdge;
uniform vec3 uRes;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`)},s.customProgramCacheKey=()=>"edge";let r=new pe(i,s);return r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.name="edge",r}var $b={hand:Qp,star:HA,bear:i=>Object.assign(i,{roughness:.06,envMapIntensity:1.5}),crawler:WA,egg:i=>i.name==="goo"?XA(i):qA(i),ridge:Jg,frog:GA},DC=new C,FC=new C,NC=new C,KA=new C,OC=new Ze;function YA(i){hh(nn,i)}var JA=new C,ZA=new C;function em(i){let e=Kt.lamp.value,t=KA.set(i.x+i.w/2,0,i.y+i.h/2),n=JA.copy(t).sub(e).normalize(),s=0;for(let r of[i.x,i.x+i.w])for(let a of[i.y,i.y+i.h])for(let o of[0,60])s=Math.max(s,n.angleTo(ZA.set(r,o,a).sub(e)));dt.position.copy(e),dt.target.position.copy(t),dt.angle=Math.min(1.45,s+.04),dt.target.updateMatrixWorld(),dt.updateMatrixWorld()}var Qb=new Map;function $A(i){let e=Qb.get(i);e||(e=new jt(i),e.flipY=!1,e.colorSpace=en,e.minFilter=e.magFilter=bt,e.generateMipmaps=!1,e.wrapS=e.wrapT=hn,e.needsUpdate=!0,ze&&ze.initTexture(e),Qb.set(i,e)),Kt.mask.value=e}var Oi=4,gx=8,Up={blending:vn,blendEquation:Qt,blendSrc:zt,blendDst:zt,blendSrcAlpha:Dr,blendDstAlpha:zt},tm={value:0},Ni={uPos:{value:[]},uDir:{value:[]},uCol:{value:[]},uCos:{value:[]},uFlash:{value:0}};for(let i=0;i<Oi;i++)Ni.uPos.value.push(new C),Ni.uDir.value.push(new C(0,-1,0)),Ni.uCol.value.push(new C),Ni.uCos.value.push(new Fe(.99,1));var Ht={spots:[],beams:[],pool:null,glows:[],on:!1},ql=$a.sun.k,Xl=$a.hemi.k,QA=`varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,eT=`uniform vec3 uPos[${Oi}]; uniform vec3 uDir[${Oi}]; uniform vec3 uCol[${Oi}]; uniform vec2 uCos[${Oi}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${Oi}; i++) {
    vec3 l = uPos[i] - vW; l /= length(l);
    float s = smoothstep(uCos[i].x, uCos[i].y, dot(-l, uDir[i]));   // inside its cone, softening toward its edge
    e += uCol[i] * (s * sqrt(s)) * max(l.y, 0.0);                   // brightest where the floor faces the lamp
  }
  e = vec3(1.0) - exp(-1.3 * e);                                      // light on light adds up, but never past white
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.38) * 0.35);           // where it's strongest it burns a little toward white
  e += uFlash * vec3(0.86, 0.9, 1.0);
  gl_FragColor = vec4(e, 0.0);
}`,bx=`varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
void main() {
  vT = -position.y;                   // 0 at the lamp, 1 at the cone's far end
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 v = viewMatrix * w; vV = v.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * v;
}`,xx=`uniform vec3 uCol; uniform float uK; uniform float uTime;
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
}`;function ex(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";let n=t.createRadialGradient(64,64,0,64,64,64);if([[0,255],[.06,235],[.16,120],[.32,44],[.6,10],[1,0]].forEach(([r,a])=>n.addColorStop(r,`rgb(${a},${a},${a})`)),t.fillStyle=n,t.fillRect(0,0,128,128),i){t.save(),t.translate(64,64),t.scale(1,.05);let r=t.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,"rgb(130,130,130)"),r.addColorStop(.5,"rgb(30,30,30)"),r.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128),t.restore()}let s=new $t(e);return s.colorSpace=en,s.minFilter=s.magFilter=bt,s.generateMipmaps=!1,s}function tT(){let i=ex(!0),e=ex(!1);for(let t=0;t<Oi;t++){let n=new Ri(16777215,0,0,.2,.5,0);Mt.add(n,n.target),Ht.spots.push(n);let s=new Ca(1,1,32,1,!0);s.translate(0,-.5,0);let r=new vt(Object.assign({uniforms:{uCol:{value:new C},uK:{value:0},uTime:tm},vertexShader:bx,fragmentShader:xx,transparent:!0,depthWrite:!1,side:Bn},Up)),a=new pe(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=5,Mt.add(a),Ht.beams.push(a)}Ht.pool=new pe(new At(1,1),new vt(Object.assign({uniforms:Ni,vertexShader:QA,fragmentShader:eT,transparent:!0,depthWrite:!1},Up))),Ht.pool.rotation.x=-Math.PI/2,Ht.pool.visible=!1,Ht.pool.renderOrder=4,Ht.pool.frustumCulled=!1,Mt.add(Ht.pool);for(let t=0;t<gx;t++){let n=new qo(new Aa(Object.assign({map:t<Oi?i:e,transparent:!0,depthWrite:!1,depthTest:t<Oi,toneMapped:!1},Up)));n.visible=!1,n.renderOrder=6,n.frustumCulled=!1,Mt.add(n),Ht.glows.push(n)}}var bo=new C,Ds=new C,cr=new C,vx=new C(0,-1,0);function nT(i,e){if(!i){if(!Ht.on)return;Ht.on=!1,Ht.pool.visible=!1;for(let n of Ht.beams)n.visible=!1;for(let n of Ht.glows)n.visible=!1;for(let n of Ht.spots)n.intensity=0;dt.intensity=ql,Yn.intensity=Xl,Ni.uFlash.value=0;return}Ht.on=!0,tm.value=performance.now()/1e3%600,bo.setFromMatrixPosition(nn.matrixWorld),Ht.pool.visible=!0,Ht.pool.scale.set(e.w,e.h,1),Ht.pool.position.set(e.x+e.w/2,.1,e.y+e.h/2);let t=1-i.Z/bo.y;i.spots.forEach((n,s)=>{let r=Ht.spots[s],a=Ht.beams[s],o=Ht.glows[s],[l,c,u]=n.col;Ds.set(n.x,0,n.y).sub(bo).multiplyScalar(t).add(bo),r.position.copy(Ds),r.target.position.set(n.ax,0,n.ay),r.angle=n.ang,r.penumbra=.5,r.color.setRGB(l,c,u,Ge),r.intensity=n.k*i.model,r.updateMatrixWorld(),r.target.updateMatrixWorld(),cr.copy(r.target.position).sub(Ds);let h=cr.length();cr.divideScalar(h),Ni.uPos.value[s].copy(Ds),Ni.uDir.value[s].copy(cr),Ni.uCos.value[s].set(Math.cos(n.ang),Math.cos(n.ang*.62)),Ni.uCol.value[s].set(l,c,u).multiplyScalar(n.k*i.pool);let f=h*1.6,d=Math.tan(n.ang)*f;a.visible=n.k>.01,a.position.copy(Ds),a.quaternion.setFromUnitVectors(vx,cr),a.scale.set(d,f,d),a.material.uniforms.uCol.value.set(l,c,u),a.material.uniforms.uK.value=n.k*i.haze,o.visible=n.k>.01,o.position.copy(Ds),o.scale.setScalar(i.flare*(.55+.6*n.k)),o.material.color.setRGB(.55+.45*l,.55+.45*c,.55+.45*u).multiplyScalar(Math.min(1,.25+.75*n.k))});for(let n=Oi;n<gx;n++){let s=i.glows&&i.glows[n-Oi],r=Ht.glows[n];r.visible=!!s&&s.k>.01,r.visible&&(r.position.set(s.x,s.z||1,s.y),r.scale.setScalar(s.r),r.material.color.setRGB(s.col[0],s.col[1],s.col[2]).multiplyScalar(s.k))}Ni.uFlash.value=i.flash*.2,dt.intensity=ql*i.sun,Yn.intensity=Xl*i.sun+i.flash*.9}async function yx(i,e={}){if(!ze||!nt)throw new Error("the 3D arena has not started");let t=window.LFArenaKit,n=t?t.QUALITY[e.quality||t.quality()]:null;zp=null;try{await nt.set(i,{W:e.W||400,H:e.H||nt.H,quality:n,assets:window.LFArenaAssets&&LFArenaAssets.assets||{}})}catch(r){throw zp=String(r&&r.message||r),im(),r}let s=sr({hemi:Yn,sun:dt,scene:Mt,renderer:ze,LIT:Kt},i.lighting,$a);ql=s.sun,Xl=s.hemi,xo.copy(Yn.color),vo.copy(dt.color),nt.group.visible=!0,nt.bake.visible=!1,ui=!0;try{nt.live.traverse(r=>{r.frustumCulled=!1}),await ze.compileAsync(nt.group,nn,Mt),nt.live.traverse(r=>{r.frustumCulled=!r.isPoints&&r.name!=="pools"&&!(r.parent&&r.parent.userData.asset)})}catch{}e.W&&e.H&&(Kt.board.value.set(e.W,e.H),em(sm(e.W,e.H)));try{nm()}catch{}return rm()}var hi={map:{value:null},mat:{value:new Ze},on:{value:0},size:{value:new Fe(2048,2048)}},mo=null,tx=-1,Os=[],qp=new Float32Array(7),iT=`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`,sT=`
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
`,nx=new WeakSet;function rT(i){if(!i||!i.isMeshStandardMaterial||nx.has(i))return i;nx.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfRS:hi.map,uLfRSM:hi.mat,uLfRSOn:hi.on,uLfRSSize:hi.size}),n.vertexShader=`uniform mat4 uLfRSM; varying vec4 vLfS;
`+n.vertexShader.replace("#include <shadowmap_vertex>",iT+"#include <shadowmap_vertex>"),n.fragmentShader=sT+n.fragmentShader.replace("#include <lights_fragment_begin>",`float lfRS = lfRoomShadow();
`+gt.lights_fragment_begin.replace("? getShadow( spotShadowMap[ i ]","? lfRS * getShadow( spotShadowMap[ i ]"))},i.customProgramCacheKey=()=>t+"|roomshade",i}var aT={[Bn]:Jt,[Jt]:Bn,[Ot]:Ot},kp={};function ix(i,e){let t=i.side+"|"+i.shadowSide+"|"+e;return kp[t]||(kp[t]=e?new _t({colorWrite:!1,side:i.shadowSide!=null?i.shadowSide:aT[i.side]}):Object.assign(new _t({colorWrite:!1,depthWrite:!1,side:i.side}),{shadowSide:i.shadowSide})),kp[t]}function oT(){nt.version!==tx&&(tx=nt.version,Os=[],qp.fill(NaN),nt.live.traverse(i=>{if(!(!i.isMesh||!i.castShadow)){for(let e=i;e;e=e.parent)if(e.userData.moves)return;Os.push(i),i.castShadow=!1}}))}function _x(i,e,t){let n=[],s=[];for(let a of Mt.children)a!==nt.group&&a!==t&&!a.isLight&&a!==dt.target&&a.visible&&(n.push(a),a.visible=!1);nt.bake.visible&&(n.push(nt.bake),nt.bake.visible=!1);let r=new Set(Os);nt.live.traverse(a=>{(a.isMesh||a.isPoints||a.isSprite)&&a.visible&&!r.has(a)&&(n.push(a),a.visible=!1)});for(let a of Os)s.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(o=>ix(o,e)):ix(a.material,e);try{i()}finally{for(let a of n)a.visible=!0;for(let[a,o]of s)a.material=o}}function nm(){if(oT(),!Os.length||!dt.castShadow){hi.on.value=0;return}dt.shadow.updateMatrices(dt);let i=dt.position,e=dt.target.position,t=[i.x,i.y,i.z,e.x,e.y,e.z,dt.angle];if(t.every((o,l)=>Math.abs(o-qp[l])<.001))return;qp.set(t);let n=dt.shadow.mapSize.x;if(!mo||mo.width!==n){mo&&mo.dispose();let o=new gi(n,n,Qn);o.format=Ti,o.compareFunction=Sl,o.minFilter=o.magFilter=bt,mo=new pn(n,n,{depthTexture:o}),hi.map.value=o,hi.size.value.set(n,n)}hi.mat.value.copy(dt.shadow.matrix);let s=ze.getRenderTarget(),r=ze.shadowMap.autoUpdate,a=nt.live.visible;ze.shadowMap.autoUpdate=!1,nt.live.visible=!0,Ns(!1);try{_x(()=>{ze.setRenderTarget(mo),ze.clear(),ze.render(Mt,dt.shadow.camera)},!0)}finally{ze.setRenderTarget(s),ze.shadowMap.autoUpdate=r,nt.live.visible=a}hi.on.value=1}var ft={tex:null,rt:null,mesh:null,key:new Float64Array(40).fill(NaN),prev:new Float64Array(40).fill(NaN),cur:new Float64Array(40),on:!1,n:0,hid:[],ok:!0};function lT(){let i=new pt;i.setAttribute("position",new Xe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new vt({uniforms:{uC:{value:null},uD:{value:null}},depthTest:!0,depthWrite:!0,depthFunc:ba,blending:Ss,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uC; uniform sampler2D uD;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }`});return ft.mesh=new pe(i,e),ft.mesh.frustumCulled=!1,ft.mesh.renderOrder=-1e9,ft.mesh.visible=!1,ft.mesh.name="room:still",ft.mesh}var cT=i=>{for(let e=i;e;e=e.parent)if(e.userData.moves)return!0;return!1};function Ns(i){if(ft.on!==i)if(ft.on=i,ft.mesh.visible=i,i){ft.hid=[];for(let e of nt.live.children)e.visible&&!cT(e)&&(e.visible=!1,ft.hid.push(e))}else{for(let e of ft.hid)e.visible=!0;ft.hid=[]}}function uT(i,e,t){if(!i||!ui||!ft.ok)return Ns(!1);let n=ft.cur,s=dt.position,r=dt.target.position;n.set(nn.projectionMatrix.elements,0),n.set(nn.matrixWorldInverse.elements,16),n[32]=e,n[33]=t,n[34]=nt.version,n[35]=dt.castShadow?1:0,n[36]=s.x+3*s.y+7*s.z,n[37]=r.x+3*r.y+7*r.z,n[38]=dt.angle,n[39]=ze.toneMappingExposure;let a=(o,l)=>{for(let c=0;c<40;c++)if(!(Math.abs(o[c]-l[c])<1e-6))return!1;return!0};if(!a(n,ft.key)){let o=a(n,ft.prev);if(ft.prev.set(n),!o)return Ns(!1);try{fT(e,t),ft.key.set(n)}catch(l){return ft.ok=!1,console.warn("[arena] the room is drawn live:",l),Ns(!1)}}Ns(!0)}function hT(){!ze||jp.isOpen()||(Ns(!1),ft.key.fill(NaN),ft.prev.fill(NaN),ft.tex&&(ft.tex.dispose(),ft.rt.depthTexture.dispose(),ft.rt.dispose(),ft.tex=ft.rt=null,ft.mesh.material.uniforms.uC.value=ft.mesh.material.uniforms.uD.value=null),ze.setRenderTarget(null),ze.setSize(1,1,!1),ze.clear(),ze.getContext().flush())}function fT(i,e){(!ft.tex||ft.tex.image.width!==i||ft.tex.image.height!==e)&&(ft.tex&&ft.tex.dispose(),ft.rt&&ft.rt.dispose(),ft.tex=new Jo(i,e),ft.rt=new pn(i,e,{format:Va,depthTexture:new gi(i,e,Qn)}),ft.mesh.material.uniforms.uC.value=ft.tex,ft.mesh.material.uniforms.uD.value=ft.rt.depthTexture),Ns(!1);let t=Mt.children.map(r=>[r,r.visible]),n=[],s=Fi.intensity;for(let r of Mt.children)r!==nt.group&&!r.isLight&&r!==dt.target&&(r.visible=!1);nt.live.traverse(r=>{r!==nt.live&&r.visible&&r.userData.moves&&(n.push(r),r.visible=!1)}),Fi.intensity=0;try{ze.setRenderTarget(null),ze.render(Mt,nn),ze.copyFramebufferToTexture(ft.tex),ze.setRenderTarget(ft.rt),ze.render(Mt,nn)}finally{ze.setRenderTarget(null),Fi.intensity=s;for(let[r,a]of t)r.visible=a;for(let r of n)r.visible=!0}ft.n++}function dT(i){if(!nt||!nt.spec)return;if(!i)return im();let e=sr({hemi:Yn,sun:dt,scene:Mt,renderer:ze,LIT:Kt},nt.spec.lighting,$a);ql=e.sun,Xl=e.hemi,xo.copy(Yn.color),vo.copy(dt.color),nt.group.visible=!0,nt.bake.visible=!1,ui=!0}function im(){if(!nt)return;nt.group.visible=!1,ui=!1;let i=sr({hemi:Yn,sun:dt,scene:Mt,renderer:ze,LIT:Kt},null,$a);ql=i.sun,Xl=i.hemi,xo.copy(Yn.color),vo.copy(dt.color)}function sm(i,e){return{x:-120,y:-230,w:i+240,h:e+330}}var ns=null;function pT(i){if(!ui)return null;let{W:e,H:t}=i,n=i.k||2,s=Math.max(16,Math.round(e*n)),r=Math.max(16,Math.round(t*n));Math.abs(nt.H-t)>.01&&nt.resize(t),Ns(!1),i.lamp&&Kt.lamp.value.set(i.lamp[0],i.lamp[2],i.lamp[1]),Kt.board.value.set(e,t),em(sm(e,t)),ns=ns||new kn(-1,1,1,-1,1,3e3),Object.assign(ns,{left:-e/2,right:e/2,top:t/2,bottom:-t/2}),ns.updateProjectionMatrix(),ns.position.set(e/2,1500,t/2),ns.up.set(0,0,-1),ns.lookAt(e/2,0,t/2),ns.updateMatrixWorld();let a=i.eye||(p=>p&&[p.eye.x,p.eye.y,p.eye.z])(window.LFArenaKit&&LFArenaKit.camFor(t));a&&vh.value.set(a[0],a[2],a[1]),nm();let o=Mt.children.map(p=>[p,p.visible]);for(let p of Mt.children)p!==nt.group&&!p.isLight&&p!==dt.target&&(p.visible=!1);nt.live.visible=!1,nt.bake.visible=!0;let l=ze.domElement,c=l.width,u=l.height,h=document.createElement("canvas"),f=ze.autoClear,d=tn.position.clone(),g=tn.scale.clone(),b=hi.on.value;h.width=s,h.height=r,hi.on.value=0;try{if(ze.setSize(s,r,!1),ze.render(Mt,ns),Os.length&&dt.castShadow){nt.live.visible=!0,tn.visible=!0,tn.scale.set(e,t,1),tn.position.set(e/2,.05,t/2);for(let p of Os)p.castShadow=!0;ze.autoClear=!1;try{_x(()=>ze.render(Mt,ns),!1,tn)}finally{for(let p of Os)p.castShadow=!1}}h.getContext("2d").drawImage(l,0,0)}finally{ze.autoClear=f,ze.setSize(c,u,!1),hi.on.value=b,tn.position.copy(d),tn.scale.copy(g);for(let[p,m]of o)p.visible=m;nt.live.visible=!0,nt.bake.visible=!1,nt.rest()}return h}function rm(){return nt?{on:ui,id:nt.spec&&nt.spec.id,H:nt.H,stats:nt.stats(),painted:nt.painted,ground:nt.ground,around:nt.around,errors:nt.errors.slice(),err:zp,made:nt.made.map(i=>i.kind+":"+(i.obj.name||"")),shadows:{baked:Os.length,live:(()=>{let i=0;return nt.live.traverse(e=>{e.isMesh&&e.castShadow&&i++}),i})(),map:hi.on.value===1},still:{on:ft.on,drawn:ft.n,live:nt.live.children.filter(i=>i.visible).length},light:ui?{sun:+dt.intensity.toFixed(2),hemi:+Yn.intensity.toFixed(2),exposure:ze.toneMappingExposure,sunK:Kt.k.value}:null}:null}function wx(i){if(!Jr||jp.isOpen()&&!i.lab)return!1;let[e,t]=i.px,n=ze.domElement;if((n.width!==e||n.height!==t)&&ze.setSize(e,t,!1),i.aim?i.aim(nn):YA(i.cam),vh.value.setFromMatrixPosition(nn.matrixWorld),i.light){let a=i.light;Kt.lamp.value.set(a.lamp[0],a.lamp[2],a.lamp[1]),Kt.board.value.set(a.board[0],a.board[1])}if(ui&&i.light){let a=i.light.board;Math.abs(nt.H-a[1])>.01&&nt.resize(a[1])}if(em(ui&&i.light?sm(i.light.board[0],i.light.board[1]):i.floor),i.mood){let a=i.mood;go.setRGB(a[0],a[1],a[2],Ge),Yn.color.copy(xo).lerp(go,a[3]),dt.color.copy(vo).lerp(go,a[3]*.6),Lp=!0}else Lp&&(Yn.color.copy(xo),dt.color.copy(vo),Lp=!1);if(nT(i.club,i.floor),i.blast){let a=i.blast;Fi.position.set(a[0],a[2],a[1]),Fi.intensity=a[3],Fi.distance=a[4],a[5]?Fi.color.setRGB(a[5][0],a[5][1],a[5][2]):Fi.color.setHex(16756838)}else Fi.intensity=0;for(Ph=performance.now(),jl.value=Ph/1e3,mx.value.set(e,t,0),px.value=1.4*(n.clientWidth?e/n.clientWidth:1);Gp.length;)Gp.shift()();let s=ui&&i.light?{x:0,y:0,w:i.light.board[0],h:i.light.board[1]}:i.floor;if(Fs.scale.set(s.w,s.h,1),Fs.position.set(s.x+s.w/2,0,s.y+s.h/2),tn.scale.set(s.w,s.h,1),tn.position.set(s.x+s.w/2,.05,s.y+s.h/2),ui){let a=Ph/1e3,o=Dp?Math.min(.1,a-Dp):0;Dp=a,nt.update(a,o,t/2),nm()}if(ui?uT(i.still,e,t):Ns(!1),ft.on){let a=i.floor;tn.scale.set(a.w,a.h,1),tn.position.set(a.x+a.w/2,.05,a.y+a.h/2)}let r=ci.stamp=(ci.stamp||0)+1;Jp.set(i.things);for(let a of i.things){let o=ci.get(a.key);if(o&&o.name!==a.m&&(Mt.remove(o.hold),o=null),!o){if(o=Nh(a.m),!o)continue;ci.set(a.key,o)}if(o.seen=r,o.hold.visible=!0,o.made){o.made.pose?o.made.pose(o,a):(o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(0,-(a.yaw||0),0),o.hold.scale.setScalar(a.s||1));continue}o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(a.pitch||0,-(a.yaw||0),-(a.roll||0),"YXZ"),a.sc?o.hold.scale.set(a.sc[0],a.sc[1],a.sc[2]):o.hold.scale.setScalar(a.s||1),Lh[a.m]&&Lh[a.m](o,a.pose||{},a);let l=a.seamCol||Dh[a.m]||Dh.crawler;for(let c of o.mats){c.m.color.copy(c.color),a.tint&&a.tint[3]>0&&c.m.color.lerp(go.setRGB(a.tint[0],a.tint[1],a.tint[2],Ge),a.tint[3]),c.emissive&&(c.m.emissive.copy(c.emissive),a.glow&&c.m.emissive.add(go.setRGB(a.glow[0],a.glow[1],a.glow[2],Ge))),c.m.emissiveIntensity=c.ei*(a.light==null?1:a.light)*(c.o.userData.lk==null?1:c.o.userData.lk),c.m.userData.eat&&Qg(c.m.userData.eat,a,tb()),c.m.userData.seam&&c.m.userData.seam.value.setRGB(l[0],l[1],l[2],Ge).multiplyScalar(a.seam==null?.55:a.seam);let u=a.alpha==null?1:a.alpha,h=c.tr||u<1;h!==c.m.transparent&&(c.m.transparent=h,c.m.needsUpdate=!0),c.m.opacity=c.op*u}}for(let[a,o]of ci)o.seen!==r&&(Mt.remove(o.hold),ci.delete(a));return Zr&&(rx=Zr.draw(i.fx,i.floor)),ze.render(Mt,nn),!0}var go=new Ue;function mT(i,e,t=0){let n=new C(i,t,e).project(nn),s=ze.domElement;return{x:(n.x+1)/2*s.width,y:(1-n.y)/2*s.height}}function gT(i){let e=is[i];return e?e.size:[1,1,1]}function bT(i){return!!(is[i]||Ui[i])}var Mx=new C,xT=new C,Sx=new C;function vT(i){let e=ci.get(i),t=e&&is[e.name];if(!t||!t.top)return null;e.hold.updateMatrixWorld(!0);let n=Mx.copy(t.top).applyMatrix4(e.root.matrixWorld),s=xT.setFromMatrixPosition(e.hold.matrixWorld),r=Sx.setFromMatrixPosition(nn.matrixWorld).sub(s).normalize(),a=n.x,o=n.z,l=n.y;return n.sub(s).normalize().dot(r)>-.15?{x:a,y:o,z:l}:null}function yT(i){let e=ci.get(i),t=e&&e.cannon;return!t||!t.build?null:(e.hold.updateMatrixWorld(!0),{building:t.build.visible,whole:t.whole.visible,parts:t.parts.map((n,s)=>{let r=Mx.setFromMatrixPosition(n.matrixWorld);return{name:Ls[s],x:r.x,y:r.z,z:r.y,lk:n.children[0].userData.lk}})})}var li=new C;function _T(i){let e=ci.get(i),t=e&&e.cs;if(!t)return null;e.hold.updateMatrixWorld(!0);let n=Vp.copy(e.root.matrixWorld).multiply(Xp),s=a=>(li.copy(a).applyMatrix4(n),[li.x,li.z,li.y]),r=e.mats.find(a=>a.m.userData.fill);return{feet:t.foot.map(s),tips:t.tips.map(s),down:t.down.slice(),walking:t.w,air:t.air,fill:r?r.m.userData.fill.value:null,yaw:t.yaw,sac:t.sac,bands:Kl.crawler.plates.map(a=>{let o=e.bones[a.bone];return o?(o.bone.updateMatrixWorld(!0),li.setFromMatrixPosition(o.bone.matrixWorld),[li.x,li.z,li.y]):null})}}function wT(i){let e=ci.get(i),t=e&&e.cs;if(!t||t.fx==null)return null;let n=e.hold.position,s=li.set(0,12,-66).applyQuaternion(e.hold.quaternion).multiplyScalar(t.s).add(n);return{x:n.x,y:n.z,z:n.y,yaw:t.yaw,pitch:t.pit,roll:t.rol,ground:t.ground,up:t.up,jaw:[s.x,s.z,s.y],speed:Math.hypot(t.fxV||0,t.fyV||0)}}var Is=null,oi=null,Kr=null,sx={},MT=new Ze().makeScale(1e-4,1e-4,1e-4),ST=new Ze;function AT(i){Is||(Is=new ln,Is.environment=Bp,Is.environmentIntensity=Mt.environmentIntensity,Is.add(new Ys(15923199,9076856,.72)),Kr=new Ri(16774890,2.3,0,1,0,0),Is.add(Kr,Kr.target),oi=new kn(-1,1,1,-1,1,5e3));let e=sx[i.m]||(sx[i.m]=Nh(i.m,!1));if(e.hold.parent!==Is&&Is.add(e.hold),e.cs=null,Lh[i.m]&&Lh[i.m](e,Object.assign({snap:!0,time:0},i.pose||{}),null),i.m==="crawler"&&i.part&&i.part!=="all"){let m=_=>_==="sac"||/^P\d$/.test(_),v=Kl.crawler.ped;for(let _ of Object.keys(e.bones))_!=="root"&&m(_)!==(i.part==="abd")&&lx(e.bones,_,zr(ST.copy(MT),v))}for(let m of e.mats)m.m.userData.seam&&m.m.userData.seam.value.setRGB(...Dh[i.m]||Dh.crawler,Ge).multiplyScalar(i.seam==null?.55:i.seam),m.m.userData.fill&&i.fill!=null&&(m.m.userData.fill.value=i.fill);let t=(i.el==null?50:i.el)*Math.PI/180,n=(i.az||0)*Math.PI/180,s=i.at||[0,0,0],r=(m,v,_)=>new C(m,_,-v),a=r(...s),o=r(Math.sin(n)*Math.cos(t),-Math.cos(n)*Math.cos(t),Math.sin(t)),[l,c]=i.px,u=i.span||160;oi.left=-u/2,oi.right=u/2,oi.top=u*c/l/2,oi.bottom=-u*c/l/2,oi.position.copy(a).addScaledVector(o,1500),oi.up.set(0,1,0),oi.lookAt(a),oi.updateProjectionMatrix(),oi.updateMatrixWorld();let h=new C().setFromMatrixColumn(oi.matrixWorld,0);Kr.position.copy(a).addScaledVector(h,-700).addScaledVector(new C(0,1,0),1100).addScaledVector(o,350),Kr.target.position.copy(a),Kr.updateMatrixWorld(),Kr.target.updateMatrixWorld();let f=ze.domElement,d=[f.width,f.height],g=ze.getClearAlpha();ze.setSize(l,c,!1),ze.setClearColor(0,0),e.hold.updateMatrixWorld(!0),ze.render(Is,oi);let b=document.createElement("canvas");return b.width=l,b.height=c,b.getContext("2d").drawImage(f,0,0),ze.setSize(d[0],d[1],!1),ze.setClearColor(0,g),{cv:b,where:(m,v,_)=>{let x=r(m,v,_).project(oi);return[(x.x+1)/2*l,(1-x.y)/2*c]}}}function TT(){return{ready:Jr,warmed:ox,floorPic:!!(Fs&&Fs.material.map),error:Ih&&String(Ih),models:Object.keys(is),live:ci.size,calls:ze?ze.info.render.calls:0,programs:ze&&ze.info.programs?ze.info.programs.length:0,tris:ze?ze.info.render.triangles:0,things:[...ci.values()].map(i=>i.name),fx:rx,fxHalf:Zr?Zr.half:null,club:Ht.on?Ht.spots.map(i=>+i.intensity.toFixed(2)):null,room:rm()}}var ET=Rb({b64:Fh,rubber:()=>Qp(new ut({vertexColors:!0,roughness:.34}))});window.LFArena3D={cases:ET,kit:Fb({b64:Fh}),labPicture:Cb,start:W2,add:q2,draw:wx,nap:hT,project:mT,info:TT,size:gT,tip:vT,has:bT,lightMask:$A,parts:yT,legs:_T,seen:wT,ground:(i,e)=>Jp.at(i,e),bits:lA,portrait:AT,rig:i=>Kl[i]||null,cannonParts:Ls,figure:IA,wear:FA,fx:!0,lab:jp,room:{set:yx,show:dT,clear:im,bake:pT,info:rm,get on(){return ui},get built(){return!!(nt&&nt.spec)},get dbg(){return{ROOM:nt,scene:Mt,hemi:Yn,sun:dt,R:ze,LIT:Kt}}},get ready(){return Jr},get error(){return Ih},get sunK(){return Kt.k.value},set sunK(i){Kt.k.value=i},set lite(i){Wp=!!i},get lite(){return!!(qt&&qt.lite)&&Wp},set shadows(i){dt&&(dt.castShadow=!!i)},get shadows(){return!!(dt&&dt.castShadow)},set still(i){ft.ok=!!i},get still(){return ft.ok}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
