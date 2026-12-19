/* Bad Chemistry's 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js 0.187.0 (MIT, notice at the end). Don't edit: rebuild. */
(()=>{var l0=0,Af=1,c0=2;var Tf=0,Ir=1,u0=2,Ua=3,kn=0,Kt=1,Ot=2,ws=0,Oa=1,Ss=2,Ef=3,Rf=4,vn=5;var $t=100,h0=101,f0=102,d0=103,p0=104,Lr=200,kt=201,m0=202,g0=203,Cf=204,gn=205,b0=206,x0=207,v0=208,y0=209,_0=210,M0=211,w0=212,S0=213,A0=214,Cc=0,ga=1,Pc=2,ba=3,Ic=4,Lc=5,Dc=6,Fc=7,ru=0,T0=1,E0=2,si=0,Pf=1,If=2,Lf=3,Df=4,Ff=5,Nf=6,Vi=7,ff="attached",R0="detached",Uf=300,Dr=301,ka=302,au=303,ou=304,An=1e3,un=1001,xa=1002,rn=1003,lu=1004;var Fr=1005;var gt=1006,Ba=1007;var ln=1008;var Bn=1009,Of=1010,kf=1011,za=1012,cu=1013,$n=1014,ri=1015,In=1016,uu=1017,hu=1018,Nr=1020,Bf=35902,zf=35899,Gf=1021,Vf=1022,Qn=1023,Si=1026,As=1027,Ga=1028,fu=1029,Ks=1030,du=1031;var pu=1033,gl=33776,bl=33777,xl=33778,vl=33779,mu=35840,gu=35841,bu=35842,xu=35843,vu=36196,yu=37492,_u=37496,Mu=37488,wu=37489,yl=37490,Su=37491,Au=37808,Tu=37809,Eu=37810,Ru=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Du=37816,Fu=37817,Nu=37818,Uu=37819,Ou=37820,ku=37821,Bu=36492,zu=36494,Gu=36495,Vu=36283,Hu=36284,_l=36285,Wu=36286,qu=2200,Xu=2201,C0=2202,yr=2300,_r=2301,Ec=2302,df=2303,gr=2400,br=2401,ko=2402,ju=2500,P0=2501,Hf=0,Ml=1,Va=2,I0=3200,Wf=3201;var wl=0,L0=1,Qt="",He="srgb",Wn="srgb-linear",Bo="linear",Ut="srgb";var Rc=7680;var D0=519,F0=512,N0=513,U0=514,Sl=515,O0=516,k0=517,qf=518,Xf=519,jf=35044,Ts=35048;var Kf="300 es",fi=2e3,va=2001;function Cx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Px(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){let i=ya("canvas");return i.style.display="block",i}var pm={},_a=null;function zo(...i){let e="THREE."+i.shift();_a?_a("log",e,...i):console.log(e,...i)}function z0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=z0(i);let e="THREE."+i.shift();if(_a)_a("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=z0(i);let e="THREE."+i.shift();if(_a)_a("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vr(...i){let e=i.join(" ");e in pm||(pm[e]=!0,lt(...i))}function G0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var V0={[Cc]:Cc,[Pc]:Dc,[Ic]:Ic,[ba]:Lc,[ga]:ga,[Dc]:Pc,[Fc]:Fc,[Lc]:ba},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mm=1234567,Fo=Math.PI/180,Mr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Yf(i,e){return(i%e+e)%e}function Ix(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lx(i,e,t){return i!==e?(t-i)/(e-i):0}function No(i,e,t){return(1-t)*i+t*e}function Dx(i,e,t,n){return No(i,e,1-Math.exp(-t*n))}function Fx(i,e=1){return e-Math.abs(Yf(i,e*2)-e)}function Nx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ux(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ox(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kx(i,e){return i+Math.random()*(e-i)}function Bx(i){return i*(.5-Math.random())}function zx(i){i!==void 0&&(mm=i);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gx(i){return i*Fo}function Vx(i){return i*Mr}function Hx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ku(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array)return i;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $f(i,e){if(e.constructor===Float32Array)return i;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yu={DEG2RAD:Fo,RAD2DEG:Mr,generateUUID:Ei,clamp:Mt,euclideanModulo:Yf,mapLinear:Ix,inverseLerp:Lx,lerp:No,damp:Dx,pingpong:Fx,smoothstep:Nx,smootherstep:Ux,randInt:Ox,randFloat:kx,randFloatSpread:Bx,seededRandom:zx,degToRad:Gx,radToDeg:Vx,isPowerOfTwo:Hx,ceilPowerOfTwo:Wx,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:qx,normalize:$f,denormalize:Zf},sd=class sd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sd.prototype.isVector2=!0;var Ue=sd,It=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(h!==b||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*b;p<0&&(f=-f,d=-d,g=-g,b=-b,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+b*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+b*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rd=class rd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rd.prototype.isVector3=!0;var R=rd,Oh=new R,gm=new It,ad=class ad{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],b=s[0],p=s[3],m=s[6],v=s[1],_=s[4],x=s[7],w=s[2],A=s[5],y=s[8];return r[0]=a*b+o*v+l*w,r[3]=a*p+o*_+l*A,r[6]=a*m+o*x+l*y,r[1]=c*b+u*v+h*w,r[4]=c*p+u*_+h*A,r[7]=c*m+u*x+h*y,r[2]=f*b+d*v+g*w,r[5]=f*p+d*_+g*A,r[8]=f*m+d*x+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ad.prototype.isMatrix3=!0;var bt=ad,kh=new bt,bm=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xm=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xx(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qt?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:bm,fromXYZ:xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:bm,fromXYZ:xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var At=Xx();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zr,Nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zr===void 0&&(Zr=ya("canvas")),Zr.width=e.width,Zr.height=e.height;let s=Zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ds(t[n]/255)*255):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jx=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bh(s[a].image)):r.push(Bh(s[a]))}else r=Bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Kx=0,zh=new R,qt=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=un,s=un,r=gt,a=ln,o=Qn,l=Bn,c=i.DEFAULT_ANISOTROPY,u=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Ei(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Uf;qt.DEFAULT_ANISOTROPY=1;var od=class od{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,w=(m+1)/2,A=(u+f)/4,y=(h+b)/4,M=(g+p)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=y/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-b)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var ct=od,Uc=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var su=class su{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,b,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new su().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),a=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yx,e,Jx)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Os.crossVectors(n,ti),Os.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Os.crossVectors(n,ti)),Os.normalize(),Zl.crossVectors(ti,Os),s[0]=Os.x,s[4]=Zl.x,s[8]=ti.x,s[1]=Os.y,s[5]=Zl.y,s[9]=ti.y,s[2]=Os.z,s[6]=Zl.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],b=n[6],p=n[10],m=n[14],v=n[3],_=n[7],x=n[11],w=n[15],A=s[0],y=s[4],M=s[8],L=s[12],T=s[1],D=s[5],U=s[9],F=s[13],E=s[2],O=s[6],W=s[10],k=s[14],q=s[3],B=s[7],H=s[11],ne=s[15];return r[0]=a*A+o*T+l*E+c*q,r[4]=a*y+o*D+l*O+c*B,r[8]=a*M+o*U+l*W+c*H,r[12]=a*L+o*F+l*k+c*ne,r[1]=u*A+h*T+f*E+d*q,r[5]=u*y+h*D+f*O+d*B,r[9]=u*M+h*U+f*W+d*H,r[13]=u*L+h*F+f*k+d*ne,r[2]=g*A+b*T+p*E+m*q,r[6]=g*y+b*D+p*O+m*B,r[10]=g*M+b*U+p*W+m*H,r[14]=g*L+b*F+p*k+m*ne,r[3]=v*A+_*T+x*E+w*q,r[7]=v*y+_*D+x*O+w*B,r[11]=v*M+_*U+x*W+w*H,r[15]=v*L+_*F+x*k+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],p=e[11],m=e[15],v=l*d-c*f,_=o*d-c*h,x=o*f-l*h,w=a*d-c*u,A=a*f-l*u,y=a*h-o*u;return t*(b*v-p*_+m*x)-n*(g*v-p*w+m*A)+s*(g*_-b*w+m*y)-r*(g*x-b*A+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],p=e[14],m=e[15],v=t*o-n*a,_=t*l-s*a,x=t*c-r*a,w=n*l-s*o,A=n*c-r*o,y=s*c-r*l,M=u*b-h*g,L=u*p-f*g,T=u*m-d*g,D=h*p-f*b,U=h*m-d*b,F=f*m-d*p,E=v*F-_*U+x*D+w*T-A*L+y*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/E;return e[0]=(o*F-l*U+c*D)*O,e[1]=(s*U-n*F-r*D)*O,e[2]=(b*y-p*A+m*w)*O,e[3]=(f*A-h*y-d*w)*O,e[4]=(l*T-a*F-c*L)*O,e[5]=(t*F-s*T+r*L)*O,e[6]=(p*x-g*y-m*_)*O,e[7]=(u*y-f*x+d*_)*O,e[8]=(a*U-o*T+c*M)*O,e[9]=(n*T-t*U-r*M)*O,e[10]=(g*A-b*x+m*v)*O,e[11]=(h*x-u*A-d*v)*O,e[12]=(o*L-a*D-l*M)*O,e[13]=(t*D-n*L+s*M)*O,e[14]=(b*_-g*w-p*v)*O,e[15]=(u*w-h*_+f*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,b=a*u,p=a*h,m=o*h,v=l*c,_=l*u,x=l*h,w=n.x,A=n.y,y=n.z;return s[0]=(1-(b+m))*w,s[1]=(d+x)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+m))*A,s[6]=(p+v)*A,s[7]=0,s[8]=(g+_)*y,s[9]=(p-v)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),l=$r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,u=1/o,h=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===fi)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===va)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===fi)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===va)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};su.prototype.isMatrix4=!0;var Je=su,$r=new R,yi=new Je,Yx=new R(0,0,0),Jx=new R(1,1,1),Os=new R,Zl=new R,ti=new R,vm=new Je,ym=new It,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ym.setFromEuler(this),this.setFromQuaternion(ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zx=0,_m=new R,Qr=new It,rs=new Je,$l=new R,_o=new R,$x=new R,Qx=new It,Mm=new R(1,0,0),wm=new R(0,1,0),Sm=new R(0,0,1),Am={type:"added"},ev={type:"removed"},ea={type:"childadded",child:null},Gh={type:"childremoved",child:null},Ct=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new mn,n=new It,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new bt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Mm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Sm,e)}translateOnAxis(e,t){return _m.copy(e).applyQuaternion(this.quaternion),this.position.add(_m.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Sm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$l.copy(e):$l.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(_o,$l,this.up):rs.lookAt($l,_o,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(rs),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Am),ea.child=e,this.dispatchEvent(ea),ea.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ev),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Am),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,$x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new R(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function Vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Yf(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vh(a,r,e+1/3),this.g=Vh(a,r,e),this.b=Vh(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=He){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=H0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return At.workingToColorSpace(Un.copy(this),e),Math.round(Mt(Un.r*255,0,255))*65536+Math.round(Mt(Un.g*255,0,255))*256+Math.round(Mt(Un.b*255,0,255))}getHexString(e=He){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=He){At.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==He?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ks),this.setHSL(ks.h+e,ks.s+t,ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ks),e.getHSL(Ql);let n=No(ks.h,Ql.h,t),s=No(ks.s,Ql.s,t),r=No(ks.l,Ql.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Be;Be.NAMES=H0;var on=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new R,as=new R,Hh=new R,os=new R,ta=new R,na=new R,Tm=new R,Wh=new R,qh=new R,Xh=new R,jh=new ct,Kh=new ct,Yh=new ct,hs=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),as.subVectors(n,t),Hh.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(as),l=_i.dot(Hh),c=as.dot(as),u=as.dot(Hh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return jh.setScalar(0),Kh.setScalar(0),Yh.setScalar(0),jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),Yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Kh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),as.subVectors(e,t),_i.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),as.subVectors(this.a,this.b),_i.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ta.subVectors(s,n),na.subVectors(r,n),Wh.subVectors(e,n);let l=ta.dot(Wh),c=na.dot(Wh);if(l<=0&&c<=0)return t.copy(n);qh.subVectors(e,s);let u=ta.dot(qh),h=na.dot(qh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ta,a);Xh.subVectors(e,r);let d=ta.dot(Xh),g=na.dot(Xh);if(g>=0&&d<=g)return t.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(na,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Tm.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Tm,o);let m=1/(p+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),tc.subVectors(this.max,Mo),ia.subVectors(e.a,Mo),sa.subVectors(e.b,Mo),ra.subVectors(e.c,Mo),Bs.subVectors(sa,ia),zs.subVectors(ra,sa),fr.subVectors(ia,ra);let t=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-fr.z,fr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,fr.z,0,-fr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-fr.y,fr.x,0];return!Jh(t,ia,sa,ra,tc)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,ia,sa,ra,tc))?!1:(nc.crossVectors(Bs,zs),t=[nc.x,nc.y,nc.z],Jh(t,ia,sa,ra,tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new R,new R,new R,new R,new R,new R,new R,new R],Mi=new R,ec=new bn,ia=new R,sa=new R,ra=new R,Bs=new R,zs=new R,fr=new R,Mo=new R,tc=new R,nc=new R,dr=new R;function Jh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),u=n.dot(dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var fs=nv();function nv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function iv(i){Math.abs(i)>65504&&lt("DataUtils.toHalfFloat(): Value out of range."),i=Mt(i,-65504,65504),fs.floatView[0]=i;let e=fs.uint32View[0],t=e>>23&511;return fs.baseTable[t]+((e&8388607)>>fs.shiftTable[t])}function sv(i){let e=i>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[e]+(i&1023)]+fs.exponentTable[e],fs.floatView[0]}var wa=class{static toHalfFloat(e){return iv(e)}static fromHalfFloat(e){return sv(e)}},dn=new R,ic=new Ue,rv=0,je=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jf,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?Ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.array)}};var Ho=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},av=new bn,wo=new R,Zh=new R,Yn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):av.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Zh)),this.expandByPoint(wo.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ov=0,hi=new Je,$h=new Ct,aa=new R,ni=new bn,So=new bn,Sn=new R,pt=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?Wo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];So.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(ni.min,So.min),ni.expandByPoint(Sn),Sn.addVectors(ni.max,So.max),ni.expandByPoint(Sn)):(ni.expandByPoint(So.min),ni.expandByPoint(So.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Sn.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(e,c),Sn.add(aa)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new R,l[L]=new R;let u=new R,h=new R,f=new R,d=new Ue,g=new Ue,b=new Ue,p=new R,m=new R;function v(L,T,D){c[L]=c[T]=c[D]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,T),b.fromBufferAttribute(r,D),h.sub(u),f.sub(u),g.sub(d),b.sub(d);let U=1/(g.x*b.y-b.x*g.y);isFinite(U)&&(p.copy(h).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(U),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(U),o[L].add(p),o[T].add(p),o[D].add(p),l[L].add(m),l[T].add(m),l[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,T=_.length;L<T;++L){let D=_[L],U=D.start,F=D.count;for(let E=U,O=U+F;E<O;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let x=new R,w=new R,A=new R,y=new R;function M(L){A.fromBufferAttribute(s,L),y.copy(A);let T=o[L];x.copy(T),x.sub(A.multiplyScalar(A.dot(T))).normalize(),w.crossVectors(y,T);let U=w.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,U)}for(let L=0,T=n.count;L<T;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new je(f,u,h)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jf,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Em(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Em(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Em(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new R,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.data.array)}},Qh=new R,lv=new R,cv=new bt,wi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qh.subVectors(n,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cv.getNormalMatrix(e),s=this.coplanarPoint(Qh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uv=0,Cn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Oa,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=gn,this.blendEquation=$t,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sa=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa,Ao=new R,la=new R,ca=new R,ua=new Ue,To=new Ue,W0=new Je,sc=new R,Eo=new R,rc=new R,Rm=new Ue,ef=new Ue,Cm=new Ue,qo=class extends Ct{constructor(e=new Sa){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sr(t,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new Hs(n,3,0,!1)),oa.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=oa,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),la.setFromMatrixScale(this.matrixWorld),W0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ca.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ac(sc.set(-.5,-.5,0),ca,a,la,s,r),ac(Eo.set(.5,-.5,0),ca,a,la,s,r),ac(rc.set(.5,.5,0),ca,a,la,s,r),Rm.set(0,0),ef.set(1,0),Cm.set(1,1);let o=e.ray.intersectTriangle(sc,Eo,rc,!1,Ao);if(o===null&&(ac(Eo.set(-.5,.5,0),ca,a,la,s,r),ef.set(0,1),o=e.ray.intersectTriangle(sc,rc,Eo,!1,Ao),o===null))return;let l=e.ray.origin.distanceTo(Ao);l<e.near||l>e.far||t.push({distance:l,point:Ao.clone(),uv:hs.getInterpolation(Ao,sc,Eo,rc,Rm,ef,Cm,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ac(i,e,t,n,s,r){ua.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(To.x=r*ua.x-s*ua.y,To.y=s*ua.x+r*ua.y):To.copy(ua),i.copy(e),i.x+=To.x,i.y+=To.y,i.applyMatrix4(W0)}var cs=new R,tf=new R,oc=new R,lc=new R,Ar=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tf.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),lc.copy(this.origin).sub(tf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oc),o=lc.dot(this.direction),l=-lc.dot(oc),c=lc.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(tf).addScaledVector(oc,f),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,_=n.z-a.z,x=Math.abs(l),w=Math.abs(c),A=Math.abs(u),y,M,L,T,D,U,F,E,O,W,k,q;if(x>=w&&x>=A?(L=l,U=h,O=g,q=m,l>=0?(y=c,M=u,T=f,D=d,F=b,E=p,W=v,k=_):(y=u,M=c,T=d,D=f,F=p,E=b,W=_,k=v)):w>=A?(L=c,U=f,O=b,q=v,c>=0?(y=u,M=l,T=d,D=h,F=p,E=g,W=_,k=m):(y=l,M=u,T=h,D=d,F=g,E=p,W=m,k=_)):(L=u,U=d,O=p,q=_,u>=0?(y=l,M=c,T=h,D=f,F=g,E=b,W=m,k=v):(y=c,M=l,T=f,D=h,F=b,E=g,W=v,k=m)),L===0)return null;let B=y/L,H=M/L,ne=1/L,G=T-B*U,j=D-H*U,V=F-B*O,Y=E-H*O,Q=W-B*q,ve=k-H*q,J=Q*Y-ve*V,X=G*ve-j*Q,be=V*j-Y*G;if(s){if(J<0||X<0||be<0)return null}else if((J<0||X<0||be<0)&&(J>0||X>0||be>0))return null;let we=J+X+be;if(we===0)return null;let Ce=ne*(J*U+X*O+be*q);return(we>0?Ce<0:Ce>0)?null:this.at(Ce/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pm=new Je,pr=new Ar,cc=new Yn,Im=new R,uc=new R,hc=new R,fc=new R,nf=new R,dc=new R,Lm=new R,pc=new R,fe=class extends Ct{constructor(e=new pt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(nf.fromBufferAttribute(h,e),a?dc.addScaledVector(nf,u):dc.addScaledVector(nf.sub(t),u))}t.add(dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(cc.containsPoint(pr.origin)===!1&&(pr.intersectSphere(cc,Im)===null||pr.origin.distanceToSquared(Im)>(e.far-e.near)**2))&&(Pm.copy(r).invert(),pr.copy(e.ray).applyMatrix4(Pm),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,w=_;x<w;x+=3){let A=o.getX(x),y=o.getX(x+1),M=o.getX(x+2);s=mc(this,m,e,n,c,u,h,A,y,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let v=o.getX(p),_=o.getX(p+1),x=o.getX(p+2);s=mc(this,a,e,n,c,u,h,v,_,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,w=_;x<w;x+=3){let A=x,y=x+1,M=x+2;s=mc(this,m,e,n,c,u,h,A,y,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let v=p,_=p+1,x=p+2;s=mc(this,a,e,n,c,u,h,v,_,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function hv(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===kn,o),l===null)return null;pc.copy(o),pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pc);return c<t.near||c>t.far?null:{distance:c,point:pc.clone(),object:i}}function mc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,uc),i.getVertexPosition(l,hc),i.getVertexPosition(c,fc);let u=hv(i,e,t,n,uc,hc,fc,Lm);if(u){let h=new R;hs.getBarycoord(Lm,uc,hc,fc,h),s&&(u.uv=hs.getInterpolatedAttribute(s,o,l,c,h,new Ue)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,l,c,h,new Ue)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};hs.getNormal(uc,hc,fc,f.normal),u.face=f,u.barycoord=h}return u}var Ro=new ct,Dm=new ct,Fm=new ct,fv=new ct,Nm=new Je,gc=new R,sf=new Yn,Um=new Je,rf=new Ar,Xo=class extends fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ff,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(s),e.ray.intersectsSphere(sf)!==!1&&(Um.copy(s).invert(),rf.copy(e.ray).applyMatrix4(Um),!(this.boundingBox!==null&&rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R0?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Dm.fromBufferAttribute(s.attributes.skinIndex,e),Fm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ro.copy(t),t.set(0,0,0,0)):(Ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Fm.getComponent(r);if(a!==0){let o=Dm.getComponent(r);Nm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(fv.copy(Ro).applyMatrix4(Nm),a)}}return t.isVector4&&(t.w=Ro.w),t.applyMatrix4(this.bindMatrixInverse)}},Aa=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,u=rn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Om=new Je,dv=new Je,jo=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:dv;Om.multiplyMatrices(o,t[r]),Om.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new di(t,e,e,Qn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(lt("Skeleton: No bone found with UUID:",r),a=new Aa),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},qn=class extends je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ha=new Je,km=new Je,bc=[],Bm=new bn,pv=new Je,Co=new fe,Po=new Yn,ps=class extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),Bm.copy(e.boundingBox).applyMatrix4(ha),this.boundingBox.union(Bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ha),Po.copy(e.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),km.multiplyMatrices(n,ha),Co.matrixWorld=km,Co.raycast(e,bc);for(let a=0,o=bc.length;a<o;a++){let l=bc[a];l.instanceId=r,l.object=this,t.push(l)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,Ga,ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new Yn,mv=new Ue(.5,.5),xc=new R,Ws=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],b=r[9],p=r[10],m=r[11],v=r[12],_=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,m-g,w-v).normalize(),s[1].setComponents(c+a,d+u,m+g,w+v).normalize(),s[2].setComponents(c+o,d+h,m+b,w+_).normalize(),s[3].setComponents(c-o,d-h,m-b,w-_).normalize(),n)s[4].setComponents(l,f,p,x).normalize(),s[5].setComponents(c-l,d-f,m-p,w-x).normalize();else if(s[4].setComponents(c-l,d-f,m-p,w-x).normalize(),t===fi)s[5].setComponents(c+l,d+f,m+p,w+x).normalize();else if(t===va)s[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=mv.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xc.x=s.normal.x>0?e.max.x:e.min.x,xc.y=s.normal.y>0?e.max.y:e.min.y,xc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zm=new Je,kc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(zm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ta=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new R,zc=new R,Gm=new Je,Io=new Ar,vc=new Yn,af=new R,Vm=new R,Tr=class extends Ct{constructor(e=new pt,t=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bc.fromBufferAttribute(t,s-1),zc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(zc);e.setAttribute("lineDistance",new Dt(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Gm.copy(s).invert(),Io.copy(e.ray).applyMatrix4(Gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=c){let m=u.getX(b),v=u.getX(b+1),_=yc(this,e,Io,l,m,v,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(g-1),p=u.getX(d),m=yc(this,e,Io,l,b,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=c){let m=yc(this,e,Io,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=yc(this,e,Io,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Bc.fromBufferAttribute(o,s),zc.fromBufferAttribute(o,r),t.distanceSqToSegment(Bc,zc,af,Vm)>n)return;af.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(af);if(!(c<e.near||c>e.far))return{distance:c,point:Vm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Hm=new R,Wm=new R,Ko=class extends Tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hm.fromBufferAttribute(t,s),Wm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hm.distanceTo(Wm);e.setAttribute("lineDistance",new Dt(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ea=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qm=new Je,pf=new Ar,_c=new Yn,Mc=new R,ms=class extends Ct{constructor(e=new pt,t=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;qm.copy(s).invert(),pf.copy(e.ray).applyMatrix4(qm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let p=c.getX(g);Mc.fromBufferAttribute(h,p),Xm(Mc,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,b=d;g<b;g++)Mc.fromBufferAttribute(h,g),Xm(Mc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xm(i,e,t,n,s,r,a){let o=pf.distanceSqToPoint(i);if(o<t){let l=new R;pf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jo=class extends qt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=rn,this.minFilter=rn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this}};var Zo=class extends qt{constructor(e=[],t=Dr,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zt=class extends qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends qt{constructor(e,t,n=$n,s,r,a,o=rn,l=rn,c,u=Si,h=1){if(u!==Si&&u!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends pi{constructor(e,t=$n,n=Dr,s,r,a=rn,o=rn,l,c=Si){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function g(b,p,m,v,_,x,w,A,y,M,L){let T=x/y,D=w/M,U=x/2,F=w/2,E=A/2,O=y+1,W=M+1,k=0,q=0,B=new R;for(let H=0;H<W;H++){let ne=H*D-F;for(let G=0;G<O;G++){let j=G*T-U;B[b]=j*v,B[p]=ne*_,B[m]=E,c.push(B.x,B.y,B.z),B[b]=0,B[p]=0,B[m]=A>0?1:-1,u.push(B.x,B.y,B.z),h.push(G/y),h.push(1-H/M),k+=1}}for(let H=0;H<M;H++)for(let ne=0;ne<y;ne++){let G=f+ne+O*H,j=f+ne+O*(H+1),V=f+(ne+1)+O*(H+1),Y=f+(ne+1)+O*H;l.push(G,j,Y),l.push(j,V,Y),q+=6}o.addGroup(d,q,L),d+=q,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},el=class i extends pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,b=s+1,p=new R,m=new R;for(let v=0;v<=g;v++){let _=0,x=0,w=0,A=0;if(v<=n){let L=v/n,T=L*Math.PI/2;x=-u-e*Math.cos(T),w=e*Math.sin(T),A=-e*Math.cos(T),_=L*h}else if(v<=n+r){let L=(v-n)/r;x=-u+L*t,w=e,A=0,_=h+L*f}else{let L=(v-n-r)/n,T=L*Math.PI/2;x=u+e*Math.sin(T),w=e*Math.cos(T),A=e*Math.sin(T),_=h+f+L*h}let y=Math.max(0,Math.min(1,_/d)),M=0;v===0?M=.5/s:v===g&&(M=-.5/s);for(let L=0;L<=s;L++){let T=L/s,D=T*Math.PI*2,U=Math.sin(D),F=Math.cos(D);m.x=-w*F,m.y=x,m.z=w*U,o.push(m.x,m.y,m.z),p.set(-w*F,A,w*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+M,y)}if(v>0){let L=(v-1)*b;for(let T=0;T<s;T++){let D=L+T,U=L+T+1,F=v*b+T,E=v*b+T+1;a.push(D,U,F),a.push(U,E,F)}}}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Pt=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,b=[],p=n/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function v(){let x=new R,w=new R,A=0,y=(t-e)/n;for(let M=0;M<=r;M++){let L=[],T=M/r,D=T*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,E=F*l+o,O=Math.sin(E),W=Math.cos(E);w.x=D*O,w.y=-T*n+p,w.z=D*W,h.push(w.x,w.y,w.z),x.set(O,y,W).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-T),L.push(g++)}b.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let T=b[L][M],D=b[L+1][M],U=b[L+1][M+1],F=b[L][M+1];(e>0||L!==0)&&(u.push(T,D,F),A+=3),(t>0||L!==r-1)&&(u.push(D,U,F),A+=3)}c.addGroup(m,A,0),m+=A}function _(x){let w=g,A=new Ue,y=new R,M=0,L=x===!0?e:t,T=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let E=U/s*l+o,O=Math.cos(E),W=Math.sin(E);y.x=L*W,y.y=p*T,y.z=L*O,h.push(y.x,y.y,y.z),f.push(0,T,0),A.x=O*.5+.5,A.y=W*.5*T+.5,d.push(A.x,A.y),g++}for(let U=0;U<s;U++){let F=w+U,E=D+U;x===!0?u.push(E,E+1,F):u.push(E+1,E,F),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ue:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,l=new Je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ca=class extends ii{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends Ca{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jm=new R,Km=new R,of=new Qf,lf=new Qf,cf=new Qf,Vc=class extends ii{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Km.subVectors(s[0],s[1]).add(s[0]),c=Km);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(jm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),g<1e-4&&(g=b),p<1e-4&&(p=b),of.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,b,p),lf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,b,p),cf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,b,p)}else this.curveType==="catmullrom"&&(of.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),lf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),cf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(of.calc(l),lf.calc(l),cf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ym(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function gv(i,e){let t=1-i;return t*t*e}function bv(i,e){return 2*(1-i)*i*e}function xv(i,e){return i*i*e}function Uo(i,e,t,n){return gv(i,e)+bv(i,t)+xv(i,n)}function vv(i,e){let t=1-i;return t*t*t*e}function yv(i,e){let t=1-i;return 3*t*t*i*e}function _v(i,e){return 3*(1-i)*i*i*e}function Mv(i,e){return i*i*i*e}function Oo(i,e,t,n,s){return vv(i,e)+yv(i,t)+_v(i,n)+Mv(i,s)}var tl=class extends ii{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,s.x,r.x,a.x,o.x),Oo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hc=class extends ii{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,s.x,r.x,a.x,o.x),Oo(e,s.y,r.y,a.y,o.y),Oo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends ii{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends ii{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends ii{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Uo(e,s.x,r.x,a.x),Uo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends ii{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Uo(e,s.x,r.x,a.x),Uo(e,s.y,r.y,a.y),Uo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Ym(o,l.x,c.x,u.x,h.x),Ym(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},mf=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Vc,CubicBezierCurve:tl,CubicBezierCurve3:Hc,EllipseCurve:Ca,LineCurve:nl,LineCurve3:Wc,QuadraticBezierCurve:il,QuadraticBezierCurve3:qc,SplineCurve:sl}),Xc=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rl=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new il(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new tl(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ca(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pa=class extends rl{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rl().fromJSON(s))}return this}};function wv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=q0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return al(r,a,t,o,l,c,0),a}function q0(i,e,t,n,s){let r;if(s===Bv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Jm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Jm(a/n|0,i[a],i[a+1],r);return r&&Ia(r,r.next)&&(ll(r),r=r.next),r}function Er(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ia(t,t.next)||sn(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function al(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Dv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Av(i,n,s,r):Sv(i)){e.push(l.i,i.i,c.i),ll(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tv(Er(i),e),al(i,e,t,n,s,r,2)):a===2&&Ev(i,e,t,n,s,r):al(Er(i),e,t,n,s,r,1);break}}}function Sv(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Lo(s,o,r,l,a,c,g.x,g.y)&&sn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Av(i,e,t,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(u,h,f),b=Math.max(o,l,c),p=Math.max(u,h,f),m=gf(d,g,e,t,n),v=gf(b,p,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=v;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Lo(o,u,l,h,c,f,_.x,_.y)&&sn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=b&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Lo(o,u,l,h,c,f,x.x,x.y)&&sn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Lo(o,u,l,h,c,f,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Lo(o,u,l,h,c,f,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ia(n,s)&&j0(n,t,t.next,s)&&ol(n,s)&&ol(s,n)&&(e.push(n.i,t.i,s.i),ll(t),ll(t.next),t=i=s),t=t.next}while(t!==i);return Er(t)}function Ev(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uv(a,o)){let l=K0(a,o);a=Er(a,a.next),l=Er(l,l.next),al(a,e,t,n,s,r,0),al(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=q0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Cv);for(let r=0;r<s.length;r++)t=Pv(s[r],t);return t}function Cv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pv(i,e){let t=Iv(i,e);if(!t)return e;let n=K0(t,i);return Er(n,n.next),Er(t,t.next)}function Iv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ia(i,t))return t;do{if(Ia(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&X0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ol(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Lv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Lv(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function Dv(i,e,t,n){let s=i;do s.z===0&&(s.z=gf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function X0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&X0(i,e,t,n,s,r,a,o)}function Uv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ov(i,e)&&(ol(i,e)&&ol(e,i)&&kv(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Ia(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ia(i,e){return i.x===e.x&&i.y===e.y}function j0(i,e,t,n){let s=Sc(sn(i,e,t)),r=Sc(sn(i,e,n)),a=Sc(sn(t,n,i)),o=Sc(sn(t,n,e));return!!(s!==r&&a!==o||s===0&&wc(i,t,e)||r===0&&wc(i,n,e)||a===0&&wc(t,i,n)||o===0&&wc(t,e,n))}function wc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function Ov(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&j0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ol(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function kv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function K0(i,e){let t=bf(i.i,i.x,i.y),n=bf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jm(i,e,t,n){let s=bf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ll(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xf=class{static triangulate(e,t,n=2){return wv(e,t,n)}},xr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zm(e),$m(n,e);let a=e.length;t.forEach(Zm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$m(n,t[l]);let o=xf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $m(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cl=class i extends pt{constructor(e=new Pa([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:zv,_,x=!1,w,A,y,M;if(m){_=m.getSpacedPoints(u),x=!0,f=!1;let se=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,se),A=new R,y=new R,M=new R}f||(p=0,d=0,g=0,b=0);let L=o.extractPoints(c),T=L.shape,D=L.holes;if(!xr.isClockWise(T)){T=T.reverse();for(let se=0,Me=D.length;se<Me;se++){let pe=D[se];xr.isClockWise(pe)&&(D[se]=pe.reverse())}}function F(se){let pe=10000000000000001e-36,ye=se[0];for(let ce=1;ce<=se.length;ce++){let Ge=ce%se.length,ze=se[Ge],Qe=ze.x-ye.x,$e=ze.y-ye.y,z=Qe*Qe+$e*$e,P=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ye.x),Math.abs(ye.y)),ee=pe*P*P;if(z<=ee){se.splice(Ge,1),ce--;continue}ye=ze}}F(T),D.forEach(F);let E=D.length,O=T;for(let se=0;se<E;se++){let Me=D[se];T=T.concat(Me)}function W(se,Me,pe){return Me||dt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Me,pe)}let k=T.length;function q(se,Me,pe){let ye,ce,Ge,ze=se.x-Me.x,Qe=se.y-Me.y,$e=pe.x-se.x,z=pe.y-se.y,P=ze*ze+Qe*Qe,ee=ze*z-Qe*$e;if(Math.abs(ee)>Number.EPSILON){let ie=Math.sqrt(P),ge=Math.sqrt($e*$e+z*z),Z=Me.x-Qe/ie,Pe=Me.y+ze/ie,Ee=pe.x-z/ge,Oe=pe.y+$e/ge,I=((Ee-Z)*z-(Oe-Pe)*$e)/(ze*z-Qe*$e);ye=Z+ze*I-se.x,ce=Pe+Qe*I-se.y;let S=ye*ye+ce*ce;if(S<=2)return new Ue(ye,ce);Ge=Math.sqrt(S/2)}else{let ie=!1;ze>Number.EPSILON?$e>Number.EPSILON&&(ie=!0):ze<-Number.EPSILON?$e<-Number.EPSILON&&(ie=!0):Math.sign(Qe)===Math.sign(z)&&(ie=!0),ie?(ye=-Qe,ce=ze,Ge=Math.sqrt(P)):(ye=ze,ce=Qe,Ge=Math.sqrt(P/2))}return new Ue(ye/Ge,ce/Ge)}let B=[];for(let se=0,Me=O.length,pe=Me-1,ye=se+1;se<Me;se++,pe++,ye++)pe===Me&&(pe=0),ye===Me&&(ye=0),B[se]=q(O[se],O[pe],O[ye]);let H=[],ne,G=B.concat();for(let se=0,Me=E;se<Me;se++){let pe=D[se];ne=[];for(let ye=0,ce=pe.length,Ge=ce-1,ze=ye+1;ye<ce;ye++,Ge++,ze++)Ge===ce&&(Ge=0),ze===ce&&(ze=0),ne[ye]=q(pe[ye],pe[Ge],pe[ze]);H.push(ne),G=G.concat(ne)}let j;if(p===0)j=xr.triangulateShape(O,D);else{let se=[],Me=[];for(let pe=0;pe<p;pe++){let ye=pe/p,ce=d*Math.cos(ye*Math.PI/2),Ge=g*Math.sin(ye*Math.PI/2)+b;for(let ze=0,Qe=O.length;ze<Qe;ze++){let $e=W(O[ze],B[ze],Ge);X($e.x,$e.y,-ce),ye===0&&se.push($e)}for(let ze=0,Qe=E;ze<Qe;ze++){let $e=D[ze];ne=H[ze];let z=[];for(let P=0,ee=$e.length;P<ee;P++){let ie=W($e[P],ne[P],Ge);X(ie.x,ie.y,-ce),ye===0&&z.push(ie)}ye===0&&Me.push(z)}}j=xr.triangulateShape(se,Me)}let V=j.length,Y=g+b;for(let se=0;se<k;se++){let Me=f?W(T[se],G[se],Y):T[se];x?(y.copy(w.normals[0]).multiplyScalar(Me.x),A.copy(w.binormals[0]).multiplyScalar(Me.y),M.copy(_[0]).add(y).add(A),X(M.x,M.y,M.z)):X(Me.x,Me.y,0)}for(let se=1;se<=u;se++)for(let Me=0;Me<k;Me++){let pe=f?W(T[Me],G[Me],Y):T[Me];x?(y.copy(w.normals[se]).multiplyScalar(pe.x),A.copy(w.binormals[se]).multiplyScalar(pe.y),M.copy(_[se]).add(y).add(A),X(M.x,M.y,M.z)):X(pe.x,pe.y,h/u*se)}for(let se=p-1;se>=0;se--){let Me=se/p,pe=d*Math.cos(Me*Math.PI/2),ye=g*Math.sin(Me*Math.PI/2)+b;for(let ce=0,Ge=O.length;ce<Ge;ce++){let ze=W(O[ce],B[ce],ye);X(ze.x,ze.y,h+pe)}for(let ce=0,Ge=D.length;ce<Ge;ce++){let ze=D[ce];ne=H[ce];for(let Qe=0,$e=ze.length;Qe<$e;Qe++){let z=W(ze[Qe],ne[Qe],ye);x?X(z.x,z.y+_[u-1].y,_[u-1].x+pe):X(z.x,z.y,h+pe)}}}Q(),ve();function Q(){let se=s.length/3;if(f){let Me=0,pe=k*Me;for(let ye=0;ye<V;ye++){let ce=j[ye];be(ce[2]+pe,ce[1]+pe,ce[0]+pe)}Me=u+p*2,pe=k*Me;for(let ye=0;ye<V;ye++){let ce=j[ye];be(ce[0]+pe,ce[1]+pe,ce[2]+pe)}}else{for(let Me=0;Me<V;Me++){let pe=j[Me];be(pe[2],pe[1],pe[0])}for(let Me=0;Me<V;Me++){let pe=j[Me];be(pe[0]+k*u,pe[1]+k*u,pe[2]+k*u)}}n.addGroup(se,s.length/3-se,0)}function ve(){let se=s.length/3,Me=0;J(O,Me),Me+=O.length;for(let pe=0,ye=D.length;pe<ye;pe++){let ce=D[pe];J(ce,Me),Me+=ce.length}n.addGroup(se,s.length/3-se,1)}function J(se,Me){let pe=se.length;for(;--pe>=0;){let ye=pe,ce=pe-1;ce<0&&(ce=se.length-1);for(let Ge=0,ze=u+p*2;Ge<ze;Ge++){let Qe=k*Ge,$e=k*(Ge+1),z=Me+ye+Qe,P=Me+ce+Qe,ee=Me+ce+$e,ie=Me+ye+$e;we(z,P,ee,ie)}}}function X(se,Me,pe){l.push(se),l.push(Me),l.push(pe)}function be(se,Me,pe){Ce(se),Ce(Me),Ce(pe);let ye=s.length/3,ce=v.generateTopUV(n,s,ye-3,ye-2,ye-1);Ae(ce[0]),Ae(ce[1]),Ae(ce[2])}function we(se,Me,pe,ye){Ce(se),Ce(Me),Ce(ye),Ce(Me),Ce(pe),Ce(ye);let ce=s.length/3,Ge=v.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);Ae(Ge[0]),Ae(Ge[1]),Ae(Ge[3]),Ae(Ge[1]),Ae(Ge[2]),Ae(Ge[3])}function Ce(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Ae(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mf[s.type]().fromJSON(s)),new i(n,e.options)}},zv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Ue(r,a),new Ue(o,l),new Ue(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ue(a,1-l),new Ue(c,1-h),new Ue(f,1-g),new Ue(b,1-m)]:[new Ue(o,1-l),new Ue(u,1-h),new Ue(d,1-g),new Ue(p,1-m)]}};function Gv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var La=class i extends pt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new R,f=new Ue,d=new R,g=new R,b=new R,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(g)}for(let v=0;v<=t;v++){let _=n+v*u*s,x=Math.sin(_),w=Math.cos(_);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*x,h.y=e[A].y,h.z=e[A].x*w,a.push(h.x,h.y,h.z),f.x=v/t,f.y=A/(e.length-1),o.push(f.x,f.y);let y=l[3*A+0]*x,M=l[3*A+1],L=l[3*A+0]*w;c.push(y,M,L)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,w=x,A=x+e.length,y=x+e.length+1,M=x+1;r.push(w,A,M),r.push(y,M,A)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var St=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],b=[],p=[];for(let m=0;m<u;m++){let v=m*f-a;for(let _=0;_<c;_++){let x=_*h-r;g.push(x,-v,0),b.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,x=v+c*(m+1),w=v+1+c*(m+1),A=v+1+c*m;d.push(_,x,A),d.push(x,w,A)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(b,3)),this.setAttribute("uv",new Dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pn=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new R,f=new R,d=[],g=[],b=[],p=[];for(let m=0;m<=n;m++){let v=[],_=m/n,x=a+_*o,w=e*Math.cos(x),A=Math.sqrt(e*e-w*w),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let L=M/t,T=s+L*r;h.x=-A*Math.cos(T),h.y=w,h.z=A*Math.sin(T),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),p.push(L+y,1-_),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=u[m][v+1],x=u[m][v],w=u[m+1][v],A=u[m+1][v+1];(m!==0||a>0)&&d.push(_,x,A),(m!==n-1||l<Math.PI)&&d.push(x,w,A)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(b,3)),this.setAttribute("uv",new Dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new R,d=new R,g=new R;for(let b=0;b<=n;b++){let p=a+b/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,v=(s+1)*(b-1)+p-1,_=(s+1)*(b-1)+p,x=(s+1)*b+p;l.push(m,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Rr=class extends Cn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qm(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Qm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Y0={clone:Ur,merge:zn},Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jc=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ul=class extends Cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ru,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qs=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function qv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function e0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Xv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case br:r=e,o=2*t-n;break;case ko:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case br:a=e,l=2*n-t;break;case ko:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,p=b*g,m=-f*p+2*f*b-f*g,v=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*b+.5*g,x=d*p-d*b;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+v*a[c+w]+_*a[l+w]+x*a[h+w];return r}},hl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Jc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zc=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),b=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[c+g],p=a[l+g],m=d*f+g*2,v=h[m],_=h[m+1],x=e*f+g*2,w=u[x],A=u[x+1],y=Kv(n,t,v,w,s);r[g]=J0(y,b,_,A,p)}return r}};function J0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=J0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Do(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break;case df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Do(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Do(this.settings)&&(n0(this.settings.inTangents,e),n0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){dt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Px(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function n0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=_r;var gs=class extends Jn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=yr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="color";var bs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="number";var $c=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)It.slerpFlat(r,0,a,c-o,a,c,l);return r}},xs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Jn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=yr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Xs.prototype.ValueTypeName="vector";var Cr=class{constructor(e="",t=-1,n=[],s=ju){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=qv(l);l=e0(l,1,u),c=e0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new bs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return Xs;case"color":return fl;case"quaternion":return xs;case"bool":case"boolean":return gs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yv(i.type);if(i.times===void 0){let n=[],s=[];Xv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Do(i.settings)&&(t.settings={inTangents:Vs(i.settings.inTangents,Float32Array),outTangents:Vs(i.settings.outTangents,Float32Array)}),t}var ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(i0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!i0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function i0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z0=new Qc,zi=class{constructor(e){this.manager=e!==void 0?e:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},vf=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:n,onError:s});return}us[e]=[],us[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&lt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=us[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,p=new ReadableStream({start(m){v();function v(){h.read().then(({done:_,value:x})=>{if(_)m.close();else{b+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let A=0,y=u.length;A<y;A++){let M=u[A];M.onProgress&&M.onProgress(w)}m.enqueue(x),v()}},_=>{m.error(_)})}}});return new Response(p)}else throw new vf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ki.add(`file:${e}`,c);let u=us[e];delete us[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=us[e];if(u===void 0)throw this.manager.itemError(e),c;delete us[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fa=new WeakMap,eu=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=fa.get(a);h===void 0&&(h=[],fa.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ya("img");function l(){u(),t&&t(this);let h=fa.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}fa.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ki.remove(`image:${e}`);let f=fa.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}fa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var dl=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new qt,a=new eu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Pr=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},js=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uf=new Je,s0=new R,r0=new R,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),r0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=new R,Tc=new It,Oi=new R,ys=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Tc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Tc,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ac,Tc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Tc,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new R,a0=new Ue,o0=new Ue,cn=class extends ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,a0,o0),t.subVectors(o0,a0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends Fa{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ti=class extends Pr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_f=class extends Fa{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends Pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},On=class extends ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mf=class extends Fa{constructor(){super(new On(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ms=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hf=new WeakMap,pl=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&lt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&lt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{hf.has(a)===!0?(s&&s(hf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hf.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var da=-90,pa=1,Na=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(da,pa,e,t);s.layers=this.layers,this.add(s);let r=new cn(da,pa,e,t);r.layers=this.layers,this.add(r);let a=new cn(da,pa,e,t);a.layers=this.layers,this.add(a);let o=new cn(da,pa,e,t);o.layers=this.layers,this.add(o);let l=new cn(da,pa,e,t);l.layers=this.layers,this.add(l);let c=new cn(da,pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tu=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){It.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;It.multiplyQuaternionsFlat(e,a,e,t,e,n),It.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},td="\\[\\]\\.:\\/",Zv=new RegExp("["+td+"]","g"),nd="[^"+td+"]",$v="[^"+td.replace("\\.","")+"]",Qv=/((?:WC+[\/:])*)/.source.replace("WC",nd),ey=/(WCOD+)?/.source.replace("WCOD",$v),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),iy=new RegExp("^"+Qv+ey+ty+ny+"$"),sy=["material","materials","bones","map"],wf=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=wf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:gr,endingEnd:gr};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Xu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case P0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case ju:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===C0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===qu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=br,s.endingEnd=br):(e?s.endingStart=this.zeroSlopeAtStart?br:gr:s.endingStart=ko,t?s.endingEnd=this.zeroSlopeAtEnd?br:gr:s.endingEnd=ko)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},ry=new Float32Array(1),ml=class extends Ai{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new nu(Bt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new hl(new Float32Array(2),new Float32Array(2),1,ry),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Cr.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ju),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new iu(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Cr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ld=class ld{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ld.prototype.isMatrix2=!0;var Sf=ld;function id(i,e,t,n){let s=ay(n);switch(t){case Gf:return i*e;case Ga:return i*e/s.components*s.byteLength;case fu:return i*e/s.components*s.byteLength;case Ks:return i*e*2/s.components*s.byteLength;case du:return i*e*2/s.components*s.byteLength;case Vf:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case pu:return i*e*4/s.components*s.byteLength;case gl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gu:case xu:return Math.max(i,16)*Math.max(e,8)/4;case mu:case bu:return Math.max(i,8)*Math.max(e,8)/2;case vu:case yu:case Mu:case wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _u:case yl:case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ku:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bu:case zu:case Gu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vu:case Hu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _l:case Wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(i){switch(i){case Bn:case Of:return{byteLength:1,components:1};case za:case kf:case In:return{byteLength:2,components:1};case uu:case hu:return{byteLength:2,components:4};case $n:case cu:case ri:return{byteLength:4,components:1};case Bf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ly(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cy=`#ifdef USE_ALPHAHASH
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
} // validated`,My=`#ifdef USE_IRIDESCENCE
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
#endif`,wy=`#ifdef USE_BUMPMAP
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
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oy=`#ifdef USE_EMISSIVEMAP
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
#endif`,w1=`#ifdef USE_MORPHNORMALS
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
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,U_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:cy,alphahash_pars_fragment:uy,alphamap_fragment:hy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:my,aomap_pars_fragment:gy,batching_pars_vertex:by,batching_vertex:xy,begin_vertex:vy,beginnormal_vertex:yy,bsdfs:_y,iridescence_fragment:My,bumpmap_pars_fragment:wy,clipping_planes_fragment:Sy,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ey,color_fragment:Ry,color_pars_fragment:Cy,color_pars_vertex:Py,color_vertex:Iy,common:Ly,defaultnormal_vertex:Dy,displacementmap_pars_vertex:Fy,displacementmap_vertex:Ny,emissivemap_fragment:Uy,emissivemap_pars_fragment:Oy,colorspace_fragment:ky,colorspace_pars_fragment:By,envmap_fragment:zy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Vy,envmap_pars_vertex:Hy,envmap_physical_pars_fragment:e1,envmap_vertex:Wy,fog_vertex:qy,fog_pars_vertex:Xy,fog_fragment:jy,fog_pars_fragment:Ky,gradientmap_pars_fragment:Yy,lightmap_pars_fragment:Jy,lights_lambert_fragment:Zy,lights_lambert_pars_fragment:$y,lights_pars_begin:Qy,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:a1,lights_fragment_begin:o1,lights_fragment_maps:l1,lights_fragment_end:c1,lightprobes_pars_fragment:u1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:b1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:y1,morphinstance_vertex:_1,morphcolor_vertex:M1,morphnormal_vertex:w1,morphtarget_pars_vertex:S1,morphtarget_vertex:A1,normal_fragment_begin:T1,normal_fragment_maps:E1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:N1,opaque_fragment:U1,packing:O1,premultiplied_alpha_fragment:k1,project_vertex:B1,dithering_fragment:z1,dithering_pars_fragment:G1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:q1,shadowmap_vertex:X1,shadowmask_pars_fragment:j1,skinbase_vertex:K1,skinning_pars_vertex:Y1,skinning_vertex:J1,skinnormal_vertex:Z1,specularmap_fragment:$1,specularmap_pars_fragment:Q1,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:a_,worldpos_vertex:o_,background_vert:l_,background_frag:c_,backgroundCube_vert:u_,backgroundCube_frag:h_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:b_,equirect_vert:x_,equirect_frag:v_,linedashed_vert:y_,linedashed_frag:__,meshbasic_vert:M_,meshbasic_frag:w_,meshlambert_vert:S_,meshlambert_frag:A_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:P_,meshphong_frag:I_,meshphysical_vert:L_,meshphysical_frag:D_,meshtoon_vert:F_,meshtoon_frag:N_,points_vert:U_,points_frag:O_,shadow_vert:k_,shadow_frag:B_,sprite_vert:z_,sprite_frag:G_},Ke={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Wi={basic:{uniforms:zn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:zn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:zn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:zn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:zn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Be(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:zn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:zn([Ke.points,Ke.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:zn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:zn([Ke.common,Ke.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:zn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:zn([Ke.sprite,Ke.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:zn([Ke.common,Ke.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:zn([Ke.lights,Ke.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Wi.physical={uniforms:zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Ju={r:0,b:0,g:0},V_=new Je,yg=new bt;yg.set(-1,0,0,0,1,0,0,0,1);function H_(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let x=v.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(v){let _=!1,x=d(v);x===null?p(a,o):x&&x.isColor&&(p(x,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,_){let x=d(_);x&&x.isCubeTexture?(c===void 0&&(c=new fe(new wt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ur(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yg),c.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new St(2,2),new xt({name:"BackgroundMaterial",uniforms:Ur(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Ju,ed(i)),t.buffers.color.setClear(Ju.r,Ju.g,Ju.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:b,dispose:m}}function W_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,U,F,E,O){let W=!1,k=h(D,E,F,U);r!==k&&(r=k,c(r.object)),W=d(D,E,F,O),W&&g(D,E,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(D,U,F,E),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,U,F,E){let O=E.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let k=D.isInstancedMesh===!0?D.id:0,q=W[k];q===void 0&&(q={},W[k]=q);let B=q[F.id];B===void 0&&(B={},q[F.id]=B);let H=B[O];return H===void 0&&(H=f(l()),B[O]=H),H}function f(D){let U=[],F=[],E=[];for(let O=0;O<t;O++)U[O]=0,F[O]=0,E[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:E,object:D,attributes:{},index:null}}function d(D,U,F,E){let O=r.attributes,W=U.attributes,k=0,q=F.getAttributes();for(let B in q)if(q[B].location>=0){let ne=O[B],G=W[B];if(G===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),ne===void 0||ne.attribute!==G||G&&ne.data!==G.data)return!0;k++}return r.attributesNum!==k||r.index!==E}function g(D,U,F,E){let O={},W=U.attributes,k=0,q=F.getAttributes();for(let B in q)if(q[B].location>=0){let ne=W[B];ne===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));let G={};G.attribute=ne,ne&&ne.data&&(G.data=ne.data),O[B]=G,k++}r.attributes=O,r.attributesNum=k,r.index=E}function b(){let D=r.newAttributes;for(let U=0,F=D.length;U<F;U++)D[U]=0}function p(D){m(D,0)}function m(D,U){let F=r.newAttributes,E=r.enabledAttributes,O=r.attributeDivisors;F[D]=1,E[D]===0&&(i.enableVertexAttribArray(D),E[D]=1),O[D]!==U&&(i.vertexAttribDivisor(D,U),O[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let F=0,E=U.length;F<E;F++)U[F]!==D[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function _(D,U,F,E,O,W,k){k===!0?i.vertexAttribIPointer(D,U,F,O,W):i.vertexAttribPointer(D,U,F,E,O,W)}function x(D,U,F,E){b();let O=E.attributes,W=F.getAttributes(),k=U.defaultAttributeValues;for(let q in W){let B=W[q];if(B.location>=0){let H=O[q];if(H===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),H!==void 0){let ne=H.normalized,G=H.itemSize,j=e.get(H);if(j===void 0)continue;let V=j.buffer,Y=j.type,Q=j.bytesPerElement,ve=Y===i.INT||Y===i.UNSIGNED_INT||H.gpuType===cu;if(H.isInterleavedBufferAttribute){let J=H.data,X=J.isInterleavedBuffer===!0?J.stride:J.itemSize,be=H.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let we=0;we<B.locationSize;we++)m(B.location+we,J.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let we=0;we<B.locationSize;we++)p(B.location+we);i.bindBuffer(i.ARRAY_BUFFER,V);for(let we=0;we<B.locationSize;we++)_(B.location+we,G/B.locationSize,Y,ne,X*Q,(be+G/B.locationSize*we)*Q,ve)}else{if(H.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)m(B.location+J,H.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let J=0;J<B.locationSize;J++)p(B.location+J);i.bindBuffer(i.ARRAY_BUFFER,V);for(let J=0;J<B.locationSize;J++)_(B.location+J,G/B.locationSize,Y,ne,G*Q,G/B.locationSize*J*Q,ve)}}else if(k!==void 0){let ne=k[q];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(B.location,ne);break;case 3:i.vertexAttrib3fv(B.location,ne);break;case 4:i.vertexAttrib4fv(B.location,ne);break;default:i.vertexAttrib1fv(B.location,ne)}}}}v()}function w(){L();for(let D in n){let U=n[D];for(let F in U){let E=U[F];for(let O in E){let W=E[O];for(let k in W)u(W[k].object),delete W[k];delete E[O]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let F in U){let E=U[F];for(let O in E){let W=E[O];for(let k in W)u(W[k].object),delete W[k];delete E[O]}}delete n[D.id]}function y(D){for(let U in n){let F=n[U];for(let E in F){let O=F[E];if(O[D.id]===void 0)continue;let W=O[D.id];for(let k in W)u(W[k].object),delete W[k];delete O[D.id]}}}function M(D){for(let U in n){let F=n[U],E=D.isInstancedMesh===!0?D.id:0,O=F[E];if(O!==void 0){for(let W in O){let k=O[W];for(let q in k)u(k[q].object),delete k[q];delete O[W]}delete F[E],Object.keys(F).length===0&&delete n[U]}}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function q_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Qn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Bn&&y!==ri&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,maxSamples:w,samples:A}}function j_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wi,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let v=r?0:n,_=v*4,x=m.clippingState||null;l.value=x,x=u(g,f,_,d);for(let w=0;w!==_;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=l.value,g!==!0||p===null){let m=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,x=d;_!==b;++_,x+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var El=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ws});r.uniforms.tEquirect.value=t;let a=new fe(s,r),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=gt),new Na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$0=256,K_=3,Y_=20,_g=256,Mg=16,J_=3,Z_=new R,$_=new Be,qi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Na(1,10,null),this._boxMesh=new fe(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor($_));let p=new Na(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($0,Jf(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===ka?this._setSize(e.image.length===0?$0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Q0(e,!1,!1),n=Math.log2(e)-K_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Q0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Dr||e.mapping===ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=eM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-J_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_g*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Q0(i,e,t){return new El(i,{minFilter:ln,generateMipmaps:e,type:In,colorSpace:Wn,depthBuffer:t})}function Rl(i,e,t){return new xt({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Kt,blending:ws,depthTest:!1,depthWrite:!1})}function Q_(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function eM(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mg}},`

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
	`)}function tM(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function nM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===au||d===ou)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new El(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===au||d===ou,b=d===Dr||d===ka;if(g||b){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new qi(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new qi(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===au?f.mapping=Dr:d===ou&&(f.mapping=ka),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function iM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vr("WebGLRenderer: "+n+" extension not supported."),s}}}function sM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){let b=g.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function h(g){let b=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=b!==null?b.array.length:p.array.length/3-1,_=p.count>=65535?Wo:Ho,x=new _(Math.ceil(v/3)*6,1),w=x.array;if(b!==null){let y=b.array;m=b.version;for(let M=0,L=0;M<v;M+=3){let T=y[M+0],D=y[M+1],U=y[M+2];w[L++]=T,w[L++]=D,w[L++]=D,w[L++]=U,w[L++]=U,w[L++]=T}}else{m=p.version;for(let y=0,M=0;y<v;y+=3){let L=y+0,T=y+1,D=y+2;w[M++]=L,w[M++]=T,w[M++]=T,w[M++]=D,w[M++]=D,w[M++]=L}}x.version=m;let A=r.get(g);A&&e.remove(A),r.set(g,x)}function f(g){let b=r.get(g);if(b){let p=g.index;p!==null&&b.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function rM(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let b=0;for(let p=0;p<d;p++)b+=f[p];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function aM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function oM(i,e,t){let n=new WeakMap,s=new ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let x=o.attributes.position.count*_,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*w*4*h),y=new Go(A,x,w,h);y.type=ri,y.needsUpdate=!0;let M=_*4;for(let T=0;T<h;T++){let D=p[T],U=m[T],F=v[T],E=x*w*4*T;for(let O=0;O<D.count;O++){let W=O*M;d===!0&&(s.fromBufferAttribute(D,O),A[E+W+0]=s.x,A[E+W+1]=s.y,A[E+W+2]=s.z,A[E+W+3]=0),g===!0&&(s.fromBufferAttribute(U,O),A[E+W+4]=s.x,A[E+W+5]=s.y,A[E+W+6]=s.z,A[E+W+7]=0),b===!0&&(s.fromBufferAttribute(F,O),A[E+W+8]=s.x,A[E+W+9]=s.y,A[E+W+10]=s.z,A[E+W+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new Ue(x,w)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lM(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var cM={[Pf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Df]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[Vi]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function uM(i,e,t,n,s,r){let a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new pt;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let h=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fe(u,h),d=new On(-1,1,1,-1,0,1),g=null,b=null,p=!1,m,v=null,_=[],x=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let y=0;y<_.length;y++){let M=_[y];M.setSize&&M.setSize(w,A)}},this.setEffects=function(w){_=w,x=_.length>0&&_[0].isRenderPass===!0;let A=a.width,y=a.height;_.length>0&&o===null&&(o=new pn(A,y,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new pn(A,y,{type:In,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new pi(A,y),r===!0&&(c.format=As,c.type=Nr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<_.length;L++){let T=_[L];T.setSize&&T.setSize(A,y),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,A){if(p||w.toneMapping===si&&_.length===0)return!1;if(v=A,A!==null){let y=A.width,M=A.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return x===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=si,!0},this.hasRenderPass=function(){return x},this.end=function(w,A){w.toneMapping=m,p=!0;let y=a,M=o;for(let L=0;L<_.length;L++){let T=_[L];T.enabled!==!1&&(T.render(w,M,y,A),T.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(g!==w.outputColorSpace||b!==w.toneMapping){g=w.outputColorSpace,b=w.toneMapping,h.defines={},At.getTransfer(g)===Ut&&(h.defines.SRGB_TRANSFER="");let L=cM[b];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var wg=new qt,Sg=new pi(1,1),Ag=new $o(1),Tg=new Go,Eg=new Oc,Rg=new Zo,ng=[],ig=[],sg=new Float32Array(16),rg=new Float32Array(9),ag=new Float32Array(4);function Wa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ng[s];if(r===void 0&&(r=new Float32Array(s),ng[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $u(i,e){let t=ig[e];t===void 0&&(t=new Int32Array(e),ig[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function mM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;ag.set(n),i.uniformMatrix2fv(this.addr,!1,ag),_n(t,n)}}function gM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;rg.set(n),i.uniformMatrix3fv(this.addr,!1,rg),_n(t,n)}}function bM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;sg.set(n),i.uniformMatrix4fv(this.addr,!1,sg),_n(t,n)}}function xM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function MM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Qu(i){return i.version===0&&(i.compareFunction=Xf,i.needsUpdate=!0),i}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qu(Sg):r=wg,t.setTexture2D(e||r,s)}function EM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Eg,s)}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qu(Ag):r=Rg,t.setTextureCube(e||r,s)}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tg,s)}function PM(i){switch(i){case 5126:return hM;case 35664:return fM;case 35665:return dM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return bM;case 5124:case 35670:return xM;case 35667:case 35671:return vM;case 35668:case 35672:return yM;case 35669:case 35673:return _M;case 5125:return MM;case 36294:return wM;case 36295:return SM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return CM}}function IM(i,e){i.uniform1fv(this.addr,e)}function LM(i,e){let t=Wa(e,this.size,2);i.uniform2fv(this.addr,t)}function DM(i,e){let t=Wa(e,this.size,3);i.uniform3fv(this.addr,t)}function FM(i,e){let t=Wa(e,this.size,4);i.uniform4fv(this.addr,t)}function NM(i,e){let t=Wa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function UM(i,e){let t=Wa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function OM(i,e){let t=Wa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kM(i,e){i.uniform1iv(this.addr,e)}function BM(i,e){i.uniform2iv(this.addr,e)}function zM(i,e){i.uniform3iv(this.addr,e)}function GM(i,e){i.uniform4iv(this.addr,e)}function VM(i,e){i.uniform1uiv(this.addr,e)}function HM(i,e){i.uniform2uiv(this.addr,e)}function WM(i,e){i.uniform3uiv(this.addr,e)}function qM(i,e){i.uniform4uiv(this.addr,e)}function XM(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qu(Sg):a=wg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function jM(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Eg,r[a])}function KM(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qu(Ag):a=Rg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function YM(i,e,t){let n=this.cache,s=e.length,r=$u(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tg,r[a])}function JM(i){switch(i){case 5126:return IM;case 35664:return LM;case 35665:return DM;case 35666:return FM;case 35674:return NM;case 35675:return UM;case 35676:return OM;case 5124:case 35670:return kM;case 35667:case 35671:return BM;case 35668:case 35672:return zM;case 35669:case 35673:return GM;case 5125:return VM;case 36294:return HM;case 36295:return WM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return YM}}var hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=PM(t.type)}},fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JM(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cd=/(\w+)(\])?(\[|\.)?/g;function og(i,e){i.seq.push(e),i.map[e.id]=e}function ZM(i,e,t){let n=i.name,s=n.length;for(cd.lastIndex=0;;){let r=cd.exec(n),a=cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){og(t,c===void 0?new hd(o,i,e):new fd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new dd(o),og(t,h)),t=h}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ZM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $M=37297,QM=0;function ew(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cg=new bt;function tw(i){At._getMatrix(cg,At.workingColorSpace,i);let e=`mat3( ${cg.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ug(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ew(i.getShaderSource(e),o)}else return r}function nw(i,e){let t=tw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iw={[Pf]:"Linear",[If]:"Reinhard",[Lf]:"Cineon",[Df]:"ACESFilmic",[Nf]:"AgX",[Vi]:"Neutral",[Ff]:"Custom"};function sw(i,e){let t=iw[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zu=new R;function rw(){At.getLuminanceCoefficients(Zu);let i=Zu.x.toFixed(4),e=Zu.y.toFixed(4),t=Zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function ow(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Tl(i){return i!==""}function hg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cw=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(i){return i.replace(cw,uw)}function uw(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}var hw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(i){return i.replace(hw,fw)}function fw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dw={[Ir]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function pw(i){return dw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mw={[ka]:"ENVMAP_MODE_REFRACTION"};function gw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bw={[ru]:"ENVMAP_BLENDING_MULTIPLY",[T0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function xw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bw[i.combine]||"ENVMAP_BLENDING_NONE"}function vw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gw(t),h=xw(t),f=aw(t),d=ow(r),g=s.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),p.length>0&&(p+=`
`)):(b=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),p=[pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?mt.tonemapping_pars_fragment:"",t.toneMapping!==si?sw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,nw("linearToOutputTexel",t.outputColorSpace),rw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),a=pd(a),a=hg(a,t),a=fg(a,t),o=pd(o),o=hg(o,t),o=fg(o,t),a=dg(a),o=dg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+b+a,_=m+p+o,x=lg(s,s.VERTEX_SHADER,v),w=lg(s,s.FRAGMENT_SHADER,_);s.attachShader(g,x),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(w)||"",E=D.trim(),O=U.trim(),W=F.trim(),k=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,w);else{let B=ug(s,x,"vertex"),H=ug(s,w,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+E+`
`+B+`
`+H)}else E!==""?lt("WebGLProgram: Program Info Log:",E):(O===""||W==="")&&(q=!1);q&&(T.diagnostics={runnable:k,programLog:E,vertexShader:{log:O,prefix:b},fragmentShader:{log:W,prefix:p}})}s.deleteShader(x),s.deleteShader(w),y=new Ha(s,g),M=lw(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,$M)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=QM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var yw=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=yw++,this.code=e,this.usedTimes=0}};function _w(i){return i===Ks||i===yl||i===_l}function Mw(i,e,t,n,s,r){let a=new Vo,o=new md,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,L,T,D,U){let F=T.fog,E=D.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||O,W),q=f[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&lt("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let H=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ne=H!==void 0?H.length:0,G=0;E.morphAttributes.position!==void 0&&(G=1),E.morphAttributes.normal!==void 0&&(G=2),E.morphAttributes.color!==void 0&&(G=3);let j,V,Y,Q;if(q){let Fe=Wi[q];j=Fe.vertexShader,V=Fe.fragmentShader}else{j=y.vertexShader,V=y.fragmentShader;let Fe=o.getVertexShaderStage(y),Ze=o.getFragmentShaderStage(y);o.update(y,Fe,Ze),Y=Fe.id,Q=Ze.id}let ve=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,be=D.isBatchedMesh===!0,we=!!y.map,Ce=!!y.matcap,Ae=!!k,se=Ae&&k.isPMREMTexture===!0,Me=!!y.aoMap,pe=!!y.lightMap,ye=!!y.bumpMap&&y.wireframe===!1,ce=!!y.normalMap,Ge=!!y.displacementMap,ze=!!y.emissiveMap,Qe=!!y.metalnessMap,$e=!!y.roughnessMap,z=y.anisotropy>0,P=y.clearcoat>0,ee=y.diffuseRoughness>0,ie=y.dispersion>0,ge=y.retroreflectivity>0,Z=y.iridescence>0,Pe=y.sheen>0,Ee=y.transmission>0,Oe=z&&!!y.anisotropyMap,I=P&&!!y.clearcoatMap,S=P&&!!y.clearcoatNormalMap,$=P&&!!y.clearcoatRoughnessMap,de=ee&&!!y.diffuseRoughnessMap,ae=Z&&!!y.iridescenceMap,Se=Z&&!!y.iridescenceThicknessMap,Te=Pe&&!!y.sheenColorMap,re=Pe&&!!y.sheenRoughnessMap,oe=!!y.specularMap,xe=!!y.specularColorMap,N=!!y.specularIntensityMap,le=Ee&&!!y.transmissionMap,K=Ee&&!!y.thicknessMap,Ie=!!y.gradientMap,De=!!y.alphaMap,Ne=y.alphaTest>0,We=!!y.alphaHash,Re=!!y.extensions,he=si;y.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(he=i.toneMapping);let Le=se?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:j,fragmentShader:V,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:be,batchingColor:be&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:we,matcap:Ce,envMap:Ae,envMapMode:Ae&&k.mapping,envMapPMREM:se,envMapMaxLod:se?Le.length-1:null,envMapSize:se?Le[0].width:null,aoMap:Me,lightMap:pe,bumpMap:ye,normalMap:ce,displacementMap:Ge,emissiveMap:ze,normalMapObjectSpace:ce&&y.normalMapType===L0,normalMapTangentSpace:ce&&y.normalMapType===wl,packedNormalMap:ce&&y.normalMapType===wl&&_w(y.normalMap.format),metalnessMap:Qe,roughnessMap:$e,anisotropy:z,anisotropyMap:Oe,clearcoat:P,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:ee,diffuseRoughnessMap:de,dispersion:ie,retroreflection:ge,iridescence:Z,iridescenceMap:ae,iridescenceThicknessMap:Se,sheen:Pe,sheenColorMap:Te,sheenRoughnessMap:re,specularMap:oe,specularColorMap:xe,specularIntensityMap:N,transmission:Ee,transmissionMap:le,thicknessMap:K,gradientMap:Ie,opaque:y.transparent===!1&&y.blending===Oa&&y.alphaToCoverage===!1,alphaMap:De,alphaTest:Ne,alphaHash:We,combine:y.combine,mapUv:we&&d(y.map.channel),aoMapUv:Me&&d(y.aoMap.channel),lightMapUv:pe&&d(y.lightMap.channel),bumpMapUv:ye&&d(y.bumpMap.channel),normalMapUv:ce&&d(y.normalMap.channel),displacementMapUv:Ge&&d(y.displacementMap.channel),emissiveMapUv:ze&&d(y.emissiveMap.channel),metalnessMapUv:Qe&&d(y.metalnessMap.channel),roughnessMapUv:$e&&d(y.roughnessMap.channel),anisotropyMapUv:Oe&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(y.sheenRoughnessMap.channel),specularMapUv:oe&&d(y.specularMap.channel),specularColorMapUv:xe&&d(y.specularColorMap.channel),specularIntensityMapUv:N&&d(y.specularIntensityMap.channel),transmissionMapUv:le&&d(y.transmissionMap.channel),thicknessMapUv:K&&d(y.thicknessMap.channel),alphaMapUv:De&&d(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ce||z),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!E.attributes.uv&&(we||De),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:G,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:we&&y.map.isVideoTexture===!0&&At.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:ze&&y.emissiveMap.isVideoTexture===!0&&At.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function b(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(p(M,y),m(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function p(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function m(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=f[y.type],L;if(M){let T=Wi[M];L=Y0.clone(T.uniforms)}else L=y.uniforms;return L}function _(y,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new vw(i,M,y,s),c.push(L),u.set(M,L)),L}function x(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:A}}function ww(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Sw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,d,g,b,p,m,v){v.reversedDepth===!0&&(p=-p);let _=o(f,d,g,b,p,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(f,d,g,b,p,m){let v=o(f,d,g,b,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||Sw),n.length>1&&n.sort(d||mg),s.length>1&&s.sort(d||mg)}function h(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Aw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gg,i.set(n,[a])):s>=r.length?(a=new gg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Be};break;case"SpotLight":t={position:new R,direction:new R,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Ew(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rw=0;function Cw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pw(i){let e=new Tw,t=Ew(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new Je,a=new Je;function o(c){let u=0,h=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,b=0,p=0,m=0,v=0,_=0,x=0,w=0,A=0,y=0,M=0,L=0,T=0;c.sort(Cw);for(let U=0,F=c.length;U<F;U++){let E=c[U],O=E.color,W=E.intensity,k=E.distance,q=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ks?q=E.shadow.map.texture:q=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=O.r*W,h+=O.g*W,f+=O.b*W;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],W);T++}else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,ne=t.get(E);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=q;let G=H.getViewportCount();for(let j=0;j<G;j++)n.sunShadowMatrix[b+j]=H.getMatrix(j),n.sunShadowCascade[b+j]=H._cascadeData[j];b+=G,g++}n.sun[d]=B,d++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,ne=t.get(E);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize=H.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=E.shadow.matrix,w++}n.directional[p]=B,p++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(O).multiplyScalar(W),B.distance=k,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;let H=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,H.updateMatrices(E),E.castShadow&&L++),n.spotLightMatrix[v]=H.matrix,E.castShadow){let ne=t.get(E);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize=H.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=q,y++}v++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(O).multiplyScalar(W),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[_]=B,_++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let H=E.shadow,ne=t.get(E);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize=H.mapSize,ne.shadowCameraNear=H.camera.near,ne.shadowCameraFar=H.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=E.shadow.matrix,A++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(W),B.groundColor.copy(E.groundColor).multiplyScalar(W),n.hemi[x]=B,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==_||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==A||D.numSpotShadows!==y||D.numSpotMaps!==M||D.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=T,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=_,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=A,D.numSpotShadows=y,D.numSpotMaps=M,D.numLightProbes=T,n.version=Rw++)}function l(c,u){let h=0,f=0,d=0,g=0,b=0,p=0,m=u.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let x=c[v];if(x.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),h++}else if(x.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(x.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function bg(i){let e=new Pw(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bg(i),e.set(s,[o])):r>=a.length?(o=new bg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dw=`uniform sampler2D shadow_pass;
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
}`,Fw=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Nw=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],xg=new Je,Al=new R,ud=new R;function Uw(i,e,t){let n=new Ws,s=new Ue,r=new Ue,a=new ct,o=new qs,l=new Kc,c={},u=t.maxTextureSize,h={[kn]:Kt,[Kt]:kn,[Ot]:Ot},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Lw,fragmentShader:Dw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new fe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let m=this.type;this.render=function(A,y,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===u0&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ws),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=m!==this.type;F&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(O=>O.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,O=A.length;E<O;E++){let W=A[E],k=W.shadow;if(k===void 0){lt("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();s.multiply(q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ua){if(W.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new pn(s.x,s.y,{format:Ks,type:In,minFilter:gt,magFilter:gt,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new pi(s.x,s.y,ri),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn}else W.isPointLight?(k.map=new El(s.x),k.map.depthTexture=new $o(s.x,$n)):(k.map=new pn(s.x,s.y),k.map.depthTexture=new pi(s.x,s.y,$n)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Si,this.type===Ir?(k.map.depthTexture.compareFunction=B?qf:Sl,k.map.depthTexture.minFilter=gt,k.map.depthTexture.magFilter=gt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,M);let ne=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let G=0;G<H;G++){let j=k.getCamera(G);if(W.isPointLight){let V=k.camera,Y=k.matrix,Q=W.distance||V.far;Q!==V.far&&(V.far=Q,V.updateProjectionMatrix()),Al.setFromMatrixPosition(W.matrixWorld),V.position.copy(Al),ud.copy(V.position),ud.add(Fw[G]),V.up.copy(Nw[G]),V.lookAt(ud),V.updateMatrixWorld(),Y.makeTranslation(-Al.x,-Al.y,-Al.z),xg.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(xg,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,G),i.clear();else{G===0&&(i.setRenderTarget(k.map),i.clear());let V=k.getViewport(G);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(a)}n=k.getFrustum(G),x(y,M,j,W,ne,this.type)}k.isPointLightShadow!==!0&&this.type===Ua&&v(k,M),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,T,D)};function v(A,y){let M=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new pn(s.x,s.y,{format:Ks,type:In}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,M,d,b,null)}function _(A,y,M,L){let T=null,D=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)T=D;else if(T=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=T.uuid,F=y.uuid,E=c[U];E===void 0&&(E={},c[U]=E);let O=E[F];O===void 0&&(O=T.clone(),E[F]=O,y.addEventListener("dispose",w)),T=O}if(T.visible=y.visible,T.wireframe=y.wireframe,L===Ua?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:h[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=M}return T}function x(A,y,M,L,T,D){if(A.visible===!1)return;if(A.layers.test(T)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Ua)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let E=e.update(A),O=A.material;if(Array.isArray(O)){let W=E.groups;for(let k=0,q=W.length;k<q;k++){let B=W[k],H=O[B.materialIndex];if(H&&H.visible){let ne=_(A,H,L,D);A.onBeforeShadow(i,A,y,M,E,ne,B),i.renderBufferDirect(M,null,E,ne,A,B),A.onAfterShadow(i,A,y,M,E,ne,B)}}}else if(O.visible){let W=_(A,O,L,D);A.onBeforeShadow(i,A,y,M,E,W,null),i.renderBufferDirect(M,null,E,W,A,null),A.onAfterShadow(i,A,y,M,E,W,null)}}let F=A.children;for(let E=0,O=F.length;E<O;E++)x(F[E],y,M,L,T,D)}function w(A){A.target.removeEventListener("dispose",w);for(let M in c){let L=c[M],T=A.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function Ow(i,e){function t(){let N=!1,le=new ct,K=null,Ie=new ct(0,0,0,0);return{setMask:function(De){K!==De&&!N&&(i.colorMask(De,De,De,De),K=De)},setLocked:function(De){N=De},setClear:function(De,Ne,We,Re,he){he===!0&&(De*=Re,Ne*=Re,We*=Re),le.set(De,Ne,We,Re),Ie.equals(le)===!1&&(i.clearColor(De,Ne,We,Re),Ie.copy(le))},reset:function(){N=!1,K=null,Ie.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,K=null,Ie=null,De=null;return{setReversed:function(Ne){if(le!==Ne){let We=e.get("EXT_clip_control");Ne?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),le=Ne;let Re=De;De=null,this.setClear(Re)}},getReversed:function(){return le},setTest:function(Ne){Ne?J(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(Ne){K!==Ne&&!N&&(i.depthMask(Ne),K=Ne)},setFunc:function(Ne){if(le&&(Ne=V0[Ne]),Ie!==Ne){switch(Ne){case Cc:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case ba:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){De!==Ne&&(De=Ne,le&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){N=!1,K=null,Ie=null,De=null,le=!1}}}function s(){let N=!1,le=null,K=null,Ie=null,De=null,Ne=null,We=null,Re=null,he=null;return{setTest:function(Le){N||(Le?J(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(Le){le!==Le&&!N&&(i.stencilMask(Le),le=Le)},setFunc:function(Le,ke,Fe){(K!==Le||Ie!==ke||De!==Fe)&&(i.stencilFunc(Le,ke,Fe),K=Le,Ie=ke,De=Fe)},setOp:function(Le,ke,Fe){(Ne!==Le||We!==ke||Re!==Fe)&&(i.stencilOp(Le,ke,Fe),Ne=Le,We=ke,Re=Fe)},setLocked:function(Le){N=Le},setClear:function(Le){he!==Le&&(i.clearStencil(Le),he=Le)},reset:function(){N=!1,le=null,K=null,Ie=null,De=null,Ne=null,We=null,Re=null,he=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],b=null,p=!1,m=null,v=null,_=null,x=null,w=null,A=null,y=null,M=new Be(0,0,0),L=0,T=!1,D=null,U=null,F=null,E=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=q>=2);let H=null,ne={},G=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),V=new ct().fromArray(G),Y=new ct().fromArray(j);function Q(N,le,K,Ie){let De=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(N,Ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<K;We++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(le+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ne}let ve={};ve[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(ba),ye(!1),ce(Af),J(i.CULL_FACE),Me(ws);function J(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function X(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function be(N,le){return f[N]!==le?(i.bindFramebuffer(N,le),f[N]=le,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function we(N,le){let K=g,Ie=!1;if(N){K=d.get(le),K===void 0&&(K=[],d.set(le,K));let De=N.textures;if(K.length!==De.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,We=De.length;Ne<We;Ne++)K[Ne]=i.COLOR_ATTACHMENT0+Ne;K.length=De.length,Ie=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(K)}function Ce(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let Ae={[$t]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};Ae[d0]=i.MIN,Ae[p0]=i.MAX;let se={[Lr]:i.ZERO,[kt]:i.ONE,[m0]:i.SRC_COLOR,[Cf]:i.SRC_ALPHA,[_0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[b0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[gn]:i.ONE_MINUS_SRC_ALPHA,[y0]:i.ONE_MINUS_DST_COLOR,[x0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[w0]:i.ONE_MINUS_CONSTANT_COLOR,[S0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(N,le,K,Ie,De,Ne,We,Re,he,Le){if(N===ws){p===!0&&(X(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),N!==vn){if(N!==m||Le!==T){if((v!==$t||w!==$t)&&(i.blendEquation(i.FUNC_ADD),v=$t,w=$t),Le)switch(N){case Oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",N);break}else switch(N){case Oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ef:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",N);break}_=null,x=null,A=null,y=null,M.set(0,0,0),L=0,m=N,T=Le}return}De=De||le,Ne=Ne||K,We=We||Ie,(le!==v||De!==w)&&(i.blendEquationSeparate(Ae[le],Ae[De]),v=le,w=De),(K!==_||Ie!==x||Ne!==A||We!==y)&&(i.blendFuncSeparate(se[K],se[Ie],se[Ne],se[We]),_=K,x=Ie,A=Ne,y=We),(Re.equals(M)===!1||he!==L)&&(i.blendColor(Re.r,Re.g,Re.b,he),M.copy(Re),L=he),m=N,T=!1}function pe(N,le){N.side===Ot?X(i.CULL_FACE):J(i.CULL_FACE);let K=N.side===Kt;le&&(K=!K),ye(K),N.blending===Oa&&N.transparent===!1?Me(ws):Me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ie=N.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ze(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function ce(N){N!==l0?(J(i.CULL_FACE),N!==U&&(N===Af?i.cullFace(i.BACK):N===c0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),U=N}function Ge(N){N!==F&&(k&&i.lineWidth(N),F=N)}function ze(N,le,K){N?(J(i.POLYGON_OFFSET_FILL),(E!==le||O!==K)&&(E=le,O=K,a.getReversed()&&(le=-le,K=-K),i.polygonOffset(le,K))):X(i.POLYGON_OFFSET_FILL)}function Qe(N){N?J(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function $e(N){N===void 0&&(N=i.TEXTURE0+W-1),H!==N&&(i.activeTexture(N),H=N)}function z(N,le,K){K===void 0&&(H===null?K=i.TEXTURE0+W-1:K=H);let Ie=ne[K];Ie===void 0&&(Ie={type:void 0,texture:void 0},ne[K]=Ie),(Ie.type!==N||Ie.texture!==le)&&(H!==K&&(i.activeTexture(K),H=K),i.bindTexture(N,le||ve[N]),Ie.type=N,Ie.texture=le)}function P(){let N=ne[H];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function ge(){try{i.texSubImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function Z(){try{i.texSubImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function Oe(){try{i.texStorage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function I(){try{i.texStorage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){dt("WebGLState:",N)}}function $(){try{i.texImage3D(...arguments)}catch(N){dt("WebGLState:",N)}}function de(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function ae(N,le){h[N]!==le&&(i.pixelStorei(N,le),h[N]=le)}function Se(N){V.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),V.copy(N))}function Te(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function re(N,le){let K=c.get(le);K===void 0&&(K=new WeakMap,c.set(le,K));let Ie=K.get(N);Ie===void 0&&(Ie=i.getUniformBlockIndex(le,N.name),i.uniformBlockBinding(le,Ie,Ie),K.set(N,Ie))}function oe(N,le,K){let De=c.get(le).get(N);l[De]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,K),l[De]=K)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,ne={},f={},l={},d=new WeakMap,g=[],b=null,p=!1,m=null,v=null,_=null,x=null,w=null,A=null,y=null,M=new Be(0,0,0),L=0,T=!1,D=null,U=null,F=null,E=null,O=null,V.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:X,bindFramebuffer:be,drawBuffers:we,useProgram:Ce,setBlending:Me,setMaterial:pe,setFlipSided:ye,setCullFace:ce,setLineWidth:Ge,setPolygonOffset:ze,setScissorTest:Qe,activeTexture:$e,bindTexture:z,unbindTexture:P,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:S,texImage3D:$,pixelStorei:ae,getParameter:de,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Oe,texStorage3D:I,texSubImage2D:ge,texSubImage3D:Z,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ee,scissor:Se,viewport:Te,reset:xe}}function kw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return p?new OffscreenCanvas(I,S):ya("canvas")}function v(I,S,$){let de=1,ae=Oe(I);if((ae.width>$||ae.height>$)&&(de=$/Math.max(ae.width,ae.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Se=Math.floor(de*ae.width),Te=Math.floor(de*ae.height);f===void 0&&(f=m(Se,Te));let re=S?m(Se,Te):f;return re.width=Se,re.height=Te,re.getContext("2d").drawImage(I,0,0,Se,Te),lt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Se+"x"+Te+")."),re}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function _(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,S,$,de,ae,Se=!1){if(I!==null){if(i[I]!==void 0)return i[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===i.RED&&($===i.FLOAT&&(re=i.R32F),$===i.HALF_FLOAT&&(re=i.R16F),$===i.UNSIGNED_BYTE&&(re=i.R8),$===i.UNSIGNED_SHORT&&Te&&(re=Te.R16_EXT),$===i.SHORT&&Te&&(re=Te.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.R8UI),$===i.UNSIGNED_SHORT&&(re=i.R16UI),$===i.UNSIGNED_INT&&(re=i.R32UI),$===i.BYTE&&(re=i.R8I),$===i.SHORT&&(re=i.R16I),$===i.INT&&(re=i.R32I)),S===i.RG&&($===i.FLOAT&&(re=i.RG32F),$===i.HALF_FLOAT&&(re=i.RG16F),$===i.UNSIGNED_BYTE&&(re=i.RG8),$===i.UNSIGNED_SHORT&&Te&&(re=Te.RG16_EXT),$===i.SHORT&&Te&&(re=Te.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RG8UI),$===i.UNSIGNED_SHORT&&(re=i.RG16UI),$===i.UNSIGNED_INT&&(re=i.RG32UI),$===i.BYTE&&(re=i.RG8I),$===i.SHORT&&(re=i.RG16I),$===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGB8UI),$===i.UNSIGNED_SHORT&&(re=i.RGB16UI),$===i.UNSIGNED_INT&&(re=i.RGB32UI),$===i.BYTE&&(re=i.RGB8I),$===i.SHORT&&(re=i.RGB16I),$===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),$===i.UNSIGNED_INT&&(re=i.RGBA32UI),$===i.BYTE&&(re=i.RGBA8I),$===i.SHORT&&(re=i.RGBA16I),$===i.INT&&(re=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&Te&&(re=Te.RGB16_EXT),$===i.SHORT&&Te&&(re=Te.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),S===i.RGBA){let oe=Se?Bo:At.getTransfer(ae);$===i.FLOAT&&(re=i.RGBA32F),$===i.HALF_FLOAT&&(re=i.RGBA16F),$===i.UNSIGNED_BYTE&&(re=oe===Ut?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Te&&(re=Te.RGBA16_EXT),$===i.SHORT&&Te&&(re=Te.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(I,S){let $;return I?S===null||S===$n||S===Nr?$=i.DEPTH24_STENCIL8:S===ri?$=i.DEPTH32F_STENCIL8:S===za&&($=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$n||S===Nr?$=i.DEPTH_COMPONENT24:S===ri?$=i.DEPTH_COMPONENT32F:S===za&&($=i.DEPTH_COMPONENT16),$}function M(I,S){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==gt?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function L(I){let S=new WeakRef(I);n.get(I).__ref=S,g.add(S),b.register(I,S,S)}function T(I){let S=n.get(I).__ref;S!==void 0&&(g.delete(S),b.unregister(S))}function D(I){F(I.target)}function U(I){E(I.target)}function F(I){I.removeEventListener("dispose",D),T(I),W(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function E(I){I.removeEventListener("dispose",U),T(I),q(I)}function O(){for(let I of g){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?E(S):F(S))}g.clear(),h.clear()}function W(I){let S=n.get(I);if(S.__webglInit===void 0)return;let $=I.source,de=d.get($);if(de){let ae=de[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&k(I),Object.keys(de).length===0&&d.delete($)}n.remove(I)}function k(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let $=I.source,de=d.get($);delete de[S.__cacheKey],a.memory.textures--}function q(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=I.depthTexture;if($&&$.renderTarget===I&&F($),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let Se=0;Se<S.__webglFramebuffer[ae].length;Se++)i.deleteFramebuffer(S.__webglFramebuffer[ae][Se]);else i.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[ae]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let de=I.textures;for(let ae=0,Se=de.length;ae<Se;ae++){let Te=n.get(de[ae]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(de[ae])}n.remove(I)}let B=0;function H(){B=0}function ne(){return B}function G(I){B=I}function j(){let I=B;return I>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function V(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Y(I,S){let $=n.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let de=I.image;if(de===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe($,I,S);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function Q(I,S){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){pe($,I,S);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function ve(I,S){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){pe($,I,S);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function J(I,S){let $=n.get(I);if(I.version>0&&$.__version!==I.version){ye($,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let X={[An]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},be={[rn]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},we={[F0]:i.NEVER,[Xf]:i.ALWAYS,[N0]:i.LESS,[Sl]:i.LEQUAL,[U0]:i.EQUAL,[qf]:i.GEQUAL,[O0]:i.GREATER,[k0]:i.NOTEQUAL};function Ce(I,S){if(S.type===ri&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===gt||S.magFilter===Ba||S.magFilter===Fr||S.magFilter===ln||S.minFilter===gt||S.minFilter===Ba||S.minFilter===Fr||S.minFilter===ln)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,be[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,be[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,we[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==Fr&&S.minFilter!==ln||S.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(I,S){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",D),L(S));let de=S.source,ae=d.get(de);ae===void 0&&(ae={},d.set(de,ae));let Se=V(S);if(Se!==I.__cacheKey){ae[Se]===void 0&&(ae[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ae[Se].usedTimes++;let Te=ae[I.__cacheKey];Te!==void 0&&(ae[I.__cacheKey].usedTimes--,Te.usedTimes===0&&k(S)),I.__cacheKey=Se,I.__webglTexture=ae[Se].texture}return $}function se(I,S,$){return Math.floor(Math.floor(I/$)/S)}function Me(I,S,$,de){let Se=I.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,de,S.data);else{Se.sort((N,le)=>N.start-le.start);let Te=0;for(let N=1;N<Se.length;N++){let le=Se[Te],K=Se[N],Ie=le.start+le.count,De=se(K.start,S.width,4),Ne=se(le.start,S.width,4);K.start<=Ie+1&&De===Ne&&se(K.start+K.count-1,S.width,4)===De?le.count=Math.max(le.count,K.start+K.count-le.start):(++Te,Se[Te]=K)}Se.length=Te+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,le=Se.length;N<le;N++){let K=Se[N],Ie=Math.floor(K.start/4),De=Math.ceil(K.count/4),Ne=Ie%S.width,We=Math.floor(Ie/S.width),Re=De,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ne,We,Re,he,$,de,S.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function pe(I,S,$){let de=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(de=i.TEXTURE_3D);let ae=Ae(I,S),Se=S.source;t.bindTexture(de,I.__webglTexture,i.TEXTURE0+$);let Te=n.get(Se);if(Se.version!==Te.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let he=At.getPrimaries(At.workingColorSpace),Le=S.colorSpace===Qt?null:At.getPrimaries(S.colorSpace),ke=S.colorSpace===Qt||he===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let oe=v(S.image,!1,s.maxTextureSize);oe=Ee(S,oe);let xe=r.convert(S.format,S.colorSpace),N=r.convert(S.type),le=A(S.internalFormat,xe,N,S.normalized,S.colorSpace,S.isVideoTexture);Ce(de,S);let K,Ie=S.mipmaps,De=S.isVideoTexture!==!0,Ne=Te.__version===void 0||ae===!0,We=Se.dataReady,Re=M(S,oe);if(S.isDepthTexture)le=y(S.format===As,S.type),Ne&&(De?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,xe,N,null));else if(S.isDataTexture)if(Ie.length>0){De&&Ne&&t.texStorage2D(i.TEXTURE_2D,Re,le,Ie[0].width,Ie[0].height);for(let he=0,Le=Ie.length;he<Le;he++)K=Ie[he],De?We&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,K.width,K.height,xe,N,K.data):t.texImage2D(i.TEXTURE_2D,he,le,K.width,K.height,0,xe,N,K.data);S.generateMipmaps=!1}else De?(Ne&&t.texStorage2D(i.TEXTURE_2D,Re,le,oe.width,oe.height),We&&Me(S,oe,xe,N)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,xe,N,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){De&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,le,Ie[0].width,Ie[0].height,oe.depth);for(let he=0,Le=Ie.length;he<Le;he++)if(K=Ie[he],S.format!==Qn)if(xe!==null)if(De){if(We)if(S.layerUpdates.size>0){let ke=id(K.width,K.height,S.format,S.type);for(let Fe of S.layerUpdates){let Ze=K.data.subarray(Fe*ke/K.data.BYTES_PER_ELEMENT,(Fe+1)*ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Fe,K.width,K.height,1,xe,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,K.width,K.height,oe.depth,xe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,le,K.width,K.height,oe.depth,0,K.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,K.width,K.height,oe.depth,xe,N,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,le,K.width,K.height,oe.depth,0,xe,N,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{De&&Ne&&t.texStorage2D(i.TEXTURE_2D,Re,le,Ie[0].width,Ie[0].height);for(let he=0,Le=Ie.length;he<Le;he++)K=Ie[he],S.format!==Qn?xe!==null?De?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,K.width,K.height,xe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,he,le,K.width,K.height,0,K.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?We&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,K.width,K.height,xe,N,K.data):t.texImage2D(i.TEXTURE_2D,he,le,K.width,K.height,0,xe,N,K.data)}else if(S.isDataArrayTexture)if(De){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,le,oe.width,oe.height,oe.depth),We)if(S.layerUpdates.size>0){let he=id(oe.width,oe.height,S.format,S.type);for(let Le of S.layerUpdates){let ke=oe.data.subarray(Le*he/oe.data.BYTES_PER_ELEMENT,(Le+1)*he/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,oe.width,oe.height,1,xe,N,ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,N,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,xe,N,oe.data);else if(S.isData3DTexture)De?(Ne&&t.texStorage3D(i.TEXTURE_3D,Re,le,oe.width,oe.height,oe.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,N,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,xe,N,oe.data);else if(S.isFramebufferTexture){if(Ne)if(De)t.texStorage2D(i.TEXTURE_2D,Re,le,oe.width,oe.height);else{let he=oe.width,Le=oe.height;for(let ke=0;ke<Re;ke++)t.texImage2D(i.TEXTURE_2D,ke,le,he,Le,0,xe,N,null),he>>=1,Le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),oe.parentNode!==he){he.appendChild(oe),h.add(S),he.onpaint=Le=>{let ke=Le.changedElements;for(let Fe of h)ke.includes(Fe.image)&&(Fe.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let ke=i.RGBA,Fe=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ke,Fe,Ze,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(De&&Ne){let he=Oe(Ie[0]);t.texStorage2D(i.TEXTURE_2D,Re,le,he.width,he.height)}for(let he=0,Le=Ie.length;he<Le;he++)K=Ie[he],De?We&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,xe,N,K):t.texImage2D(i.TEXTURE_2D,he,le,xe,N,K);S.generateMipmaps=!1}else if(De){if(Ne){let he=Oe(oe);t.texStorage2D(i.TEXTURE_2D,Re,le,he.width,he.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,N,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,xe,N,oe);_(S)&&S.mipmapsAutoUpdate===!0&&x(de),Te.__version=Se.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ye(I,S,$){if(S.image.length!==6)return;let de=Ae(I,S),ae=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let Se=n.get(ae);if(ae.version!==Se.__version||de===!0){t.activeTexture(i.TEXTURE0+$);let Te=At.getPrimaries(At.workingColorSpace),re=S.colorSpace===Qt?null:At.getPrimaries(S.colorSpace),oe=S.colorSpace===Qt||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let xe=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,le=[];for(let Fe=0;Fe<6;Fe++)!xe&&!N?le[Fe]=v(S.image[Fe],!0,s.maxCubemapSize):le[Fe]=N?S.image[Fe].image:S.image[Fe],le[Fe]=Ee(S,le[Fe]);let K=le[0],Ie=r.convert(S.format,S.colorSpace),De=r.convert(S.type),Ne=A(S.internalFormat,Ie,De,S.normalized,S.colorSpace),We=S.isVideoTexture!==!0,Re=Se.__version===void 0||de===!0,he=ae.dataReady,Le=M(S,K);Ce(i.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(Ne=y(S.format===As,S.type),Re)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,K.width,K.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ne,K.width,K.height,0,Ie,De,null)}else if(xe){We&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ne,K.width,K.height);for(let Fe=0;Fe<6;Fe++){ke=le[Fe].mipmaps;for(let Ze=0;Ze<ke.length;Ze++){let at=ke[Ze];S.format!==Qn?Ie!==null?We?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze,0,0,at.width,at.height,Ie,at.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze,Ne,at.width,at.height,0,at.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze,0,0,at.width,at.height,Ie,De,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze,Ne,at.width,at.height,0,Ie,De,at.data)}}}else{if(ke=S.mipmaps,We&&Re){ke.length>0&&Le++;let Fe=Oe(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Ne,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(N){We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,le[Fe].width,le[Fe].height,Ie,De,le[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ne,le[Fe].width,le[Fe].height,0,Ie,De,le[Fe].data);for(let Ze=0;Ze<ke.length;Ze++){let Gt=ke[Ze].image[Fe].image;We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze+1,0,0,Gt.width,Gt.height,Ie,De,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze+1,Ne,Gt.width,Gt.height,0,Ie,De,Gt.data)}}else{We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ie,De,le[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ne,Ie,De,le[Fe]);for(let Ze=0;Ze<ke.length;Ze++){let at=ke[Ze];We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze+1,0,0,Ie,De,at.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ze+1,Ne,Ie,De,at.image[Fe])}}}_(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Se.__version=ae.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ce(I,S,$,de,ae,Se){let Te=r.convert($.format,$.colorSpace),re=r.convert($.type),oe=A($.internalFormat,Te,re,$.normalized,$.colorSpace),xe=n.get(S),N=n.get($);if(N.__renderTarget=S,!xe.__hasExternalTextures){let le=Math.max(1,S.width>>Se),K=Math.max(1,S.height>>Se);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Se,oe,le,K,S.depth,0,Te,re,null):t.texImage2D(ae,Se,oe,le,K,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Z(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ae,N.__webglTexture,0,ge(S)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ae,N.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(I,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let de=S.depthTexture,ae=de&&de.isDepthTexture?de.type:null,Se=y(S.stencilBuffer,ae),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),Se,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),Se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let de=S.textures;for(let ae=0;ae<de.length;ae++){let Se=de[ae],Te=r.convert(Se.format,Se.colorSpace),re=r.convert(Se.type),oe=A(Se.internalFormat,Te,re,Se.normalized,Se.colorSpace);Z(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),oe,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(I,S,$){let de=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(S.depthTexture);ae.__renderTarget=S;let Se=de?S.depthTexture.image[0]:S.depthTexture.image;(!ae.__webglTexture||Se.width!==S.width||Se.height!==S.height)&&(Se.width=S.width,Se.height=S.height,S.depthTexture.needsUpdate=!0),de?J(S.depthTexture,0):Y(S.depthTexture,0);let Te=ae.__webglTexture,re=ge(S),oe=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,xe=S.depthTexture.format===As?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Si)Z(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,oe,Te,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,xe,oe,Te,0);else if(S.depthTexture.format===As)Z(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,oe,Te,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,xe,oe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(I){let S=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),de){let ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=de}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let de=0;de<6;de++)ze(S.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?ze(S.__webglFramebuffer[0],I,0):ze(S.__webglFramebuffer,I,0);else if($){S.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[de]),S.__webglDepthbuffer[de]===void 0)S.__webglDepthbuffer[de]=i.createRenderbuffer(),Ge(S.__webglDepthbuffer[de],I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ge(S.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(I,S,$){let de=n.get(I);S!==void 0&&ce(de.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Qe(I)}function z(I){let S=I.texture,$=n.get(I),de=n.get(S);I.addEventListener("dispose",U),L(I);let ae=I.textures,Se=I.isWebGLCubeRenderTarget===!0,Te=ae.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=S.version,a.memory.textures++),Se){$.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps.length>0){$.__webglFramebuffer[re]=[];for(let oe=0;oe<S.mipmaps.length;oe++)$.__webglFramebuffer[re][oe]=i.createFramebuffer()}else $.__webglFramebuffer[re]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)$.__webglFramebuffer[re]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,oe=ae.length;re<oe;re++){let xe=n.get(ae[re]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Z(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let re=0;re<ae.length;re++){let oe=ae[re];$.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[re]);let xe=r.convert(oe.format,oe.colorSpace),N=r.convert(oe.type),le=A(oe.internalFormat,xe,N,oe.normalized,oe.colorSpace,I.isXRRenderTarget===!0),K=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,le,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,$.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)ce($.__webglFramebuffer[re][oe],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else ce($.__webglFramebuffer[re],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let re=0,oe=ae.length;re<oe;re++){let xe=ae[re],N=n.get(xe),le=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,N.__webglTexture),Ce(le,xe),ce($.__webglFramebuffer,I,xe,i.COLOR_ATTACHMENT0+re,le,0),_(xe)&&x(le)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),Ce(re,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)ce($.__webglFramebuffer[oe],I,S,i.COLOR_ATTACHMENT0,re,oe);else ce($.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,re,0);_(S)?x(re):S.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Qe(I)}function P(I){let S=I.textures;for(let $=0,de=S.length;$<de;$++){let ae=S[$];if(_(ae)&&ae.mipmapsAutoUpdate===!0){let Se=w(I),Te=n.get(ae).__webglTexture;t.bindTexture(Se,Te),x(Se),t.unbindTexture()}}}let ee=[];function ie(I){if(I.samples>0){if(Z(I)===!1){let S=I.textures,$=I.width,de=I.height,ae=i.COLOR_BUFFER_BIT,Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),re=S.length>1;if(re)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);let N=n.get(S[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,$,de,0,0,$,de,ae,i.NEAREST),l===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ee.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);let N=n.get(S[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ge(I){return Math.min(s.maxSamples,I.samples)}function Z(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(I){let S=a.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function Ee(I,S){let $=I.colorSpace,de=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Wn&&$!==Qt&&(At.getTransfer($)===Ut?(de!==Qn||ae!==Bn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",$)),S}function Oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=H,this.getTextureUnits=ne,this.setTextureUnits=G,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=ve,this.setTextureCube=J,this.rebindTextures=$e,this.setupRenderTarget=z,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Z,this.dispose=O}function Bw(i,e){function t(n,s=Qt){let r,a=At.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Of)return i.BYTE;if(n===kf)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===cu)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Gf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===Qn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===fu)return i.RED_INTEGER;if(n===Ks)return i.RG;if(n===du)return i.RG_INTEGER;if(n===pu)return i.RGBA_INTEGER;if(n===gl||n===bl||n===xl||n===vl)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mu||n===gu||n===bu||n===xu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vu||n===yu||n===_u||n===Mu||n===wu||n===yl||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vu||n===yu)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_u)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mu)return r.COMPRESSED_R11_EAC;if(n===wu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return r.COMPRESSED_RG11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Au||n===Tu||n===Eu||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Fu||n===Nu||n===Uu||n===Ou||n===ku)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Au)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ru)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ku)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bu||n===zu||n===Gu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bu)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vu||n===Hu||n===_l||n===Wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gw=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:zw,fragmentShader:Gw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",p=new bd,m={},v=t.getContextAttributes(),_=null,x=null,w=[],A=[],y=new Ue,M=null,L=null,T=new cn;T.viewport=new ct;let D=new cn;D.viewport=new ct;let U=[T,D],F=new tu,E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=w[V];return Y===void 0&&(Y=new Ma,w[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=w[V];return Y===void 0&&(Y=new Ma,w[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=w[V];return Y===void 0&&(Y=new Ma,w[V]=Y),Y.getHandSpace()};function W(V){let Y=A.indexOf(V.inputSource);if(Y===-1)return;let Q=w[Y];Q!==void 0&&(Q.update(V.inputSource,V.frame,c||a),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let V=0;V<w.length;V++){let Y=A[V];Y!==null&&(A[V]=null,w[V].disconnect(Y))}E=null,O=null,p.reset();for(let V in m)delete m[V];if(e.setRenderTarget(_),d=null,f=null,h=null,s=null,x=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),L!==null){let V=L.camera;V.fov=L.fov,V.zoom=L.zoom,V.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ve=null,J=null;v.depth&&(J=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?As:Si,ve=v.stencil?Nr:$n);let X={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(X),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new pn(f.textureWidth,f.textureHeight,{format:Qn,type:Bn,depthTexture:new pi(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new pn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(V){for(let Y=0;Y<V.removed.length;Y++){let Q=V.removed[Y],ve=A.indexOf(Q);ve>=0&&(A[ve]=null,w[ve].disconnect(Q))}for(let Y=0;Y<V.added.length;Y++){let Q=V.added[Y],ve=A.indexOf(Q);if(ve===-1){for(let X=0;X<w.length;X++)if(X>=A.length){A.push(Q),ve=X;break}else if(A[X]===null){A[X]=Q,ve=X;break}if(ve===-1)break}let J=w[ve];J&&J.connect(Q)}}function B(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Y=V.near,Q=V.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),F.near=D.near=T.near=Y,F.far=D.far=T.far=Q,(E!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),E=F.near,O=F.far),F.layers.mask=V.layers.mask|6,T.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let ve=V.parent,J=F.cameras;B(F,ve);for(let X=0;X<J.length;X++)B(J[X],ve);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&V.isPerspectiveCamera&&(L={camera:V,fov:V.fov,zoom:V.zoom}),H(V,F,ve)};function H(V,Y,Q){Q===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Mr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(V){return m[V]};let ne=null;function G(V,Y){if(u=Y.getViewerPose(c||a),g=Y,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ve=!1;Q.length!==F.cameras.length&&(F.cameras.length=0,ve=!0);for(let we=0;we<Q.length;we++){let Ce=Q[we],Ae=null;if(d!==null)Ae=d.getViewport(Ce);else{let Me=h.getViewSubImage(f,Ce);Ae=Me.viewport,we===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let se=U[we];se===void 0&&(se=new cn,se.layers.enable(we),se.viewport=new ct,U[we]=se),se.matrix.fromArray(Ce.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Ce.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),we===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ve===!0&&F.cameras.push(se)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let we=h.getDepthInformation(Q[0]);we&&we.isValid&&we.texture&&p.init(we,s.renderState)}if(J&&J.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<Q.length;we++){let Ce=Q[we].camera;if(Ce){let Ae=m[Ce];Ae||(Ae=new Qo,m[Ce]=Ae);let se=h.getCameraImage(Ce);Ae.sourceTexture=se}}}}for(let Q=0;Q<w.length;Q++){let ve=A[Q],J=w[Q];ve!==null&&J!==void 0&&J.update(ve,Y,c||a)}ne&&ne(V,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let j=new vg;j.setAnimationLoop(G),this.setAnimationLoop=function(V){ne=V},this.dispose=function(){}}},Vw=new Je,Cg=new bt;Cg.set(-1,0,0,0,1,0,0,0,1);function Hw(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ed(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,x=v.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Vw.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ww(i,e,t,n){let s={},r={};function a(v,_){let x=_.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,_){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",p));let w=_.program;n.updateUBOMapping(v,w);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let _=i.createBuffer(),x=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,y=x.length;A<y;A++){let M=x[A];if(Array.isArray(M))for(let L=0,T=M.length;L<T;L++)u(M[L],A,L,w);else u(M,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,x,w){if(f(v,_,x,w)===!0){let A=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let L=0;L<y.length;L++){let T=y[L],D=b(T,!0);h(T,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function h(v,_,x){typeof v=="number"||typeof v=="boolean"?_[x]=v:v.isMatrix3?(_[x]=v.elements[0],_[x+1]=v.elements[1],_[x+2]=v.elements[2],_[x+3]=0,_[x+4]=v.elements[3],_[x+5]=v.elements[4],_[x+6]=v.elements[5],_[x+7]=0,_[x+8]=v.elements[6],_[x+9]=v.elements[7],_[x+10]=v.elements[8],_[x+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-x),x):v.toArray(_,x)}function f(v,_,x,w){let A=v.value,y=_+"_"+x;if(Array.isArray(A)){w[y]===void 0&&(w[y]=[]);let M=w[y],L=!1;for(let T=0;T<A.length;T++)d(A[T],M,T)===!0&&(L=!0);return L}return d(A,w,y)}function d(v,_,x){if(_[x]===void 0)return typeof v=="number"||typeof v=="boolean"?_[x]=v:ArrayBuffer.isView(v)?_[x]=v.slice():_[x]=v.clone(),!0;{let w=_[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let _=v.uniforms,x=0,w=16;for(let y=0,M=_.length;y<M;y++){let L=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,D=L.length;T<D;T++){let U=L[T],F=Array.isArray(U.value)?U.value:[U.value],E=Array.isArray(_[y])||Array.isArray(U.value),O=x;for(let k=0,q=F.length;k<q;k++){let B=F[k],H=b(B,E),ne=x%w,G=ne%H.boundary,j=ne+G;x+=G,j!==0&&w-j<H.storage&&(x+=w-j),k===0&&(O=x),x+=H.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((x-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let A=x%w;return A>0&&(x+=w-A),v.__size=x,v.__cache={},this}function b(v,_){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let _=v.target;_.removeEventListener("dispose",p),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var qw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Xw(){return Hi===null&&(Hi=new di(qw,16,16,Ks,In),Hi.name="DFG_LUT",Hi.minFilter=gt,Hi.magFilter=gt,Hi.wrapS=un,Hi.wrapT=un,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Ys=class{constructor(e={}){let{canvas:t=B0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,p=new Set([pu,du,fu]),m=new Set([Bn,$n,za,Nr,uu,hu]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,A=null,y=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,U=null,F=null,E=null,O=null;this._outputColorSpace=He;let W=0,k=0,q=null,B=-1,H=null,ne=new ct,G=new ct,j=null,V=new Be(0),Y=0,Q=t.width,ve=t.height,J=1,X=null,be=null,we=new ct(0,0,Q,ve),Ce=new ct(0,0,Q,ve),Ae=!1,se=new Ws,Me=new kc,pe=!1,ye=!1,ce=new Je,Ge=new R,ze=new ct,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function z(){return q===null?J:1}let P=n;function ee(C,te){return t.getContext(C,te)}let ie,ge,Z,Pe,Ee,Oe,I,S,$,de,ae,Se,Te,re,oe,xe,N,le,K,Ie,De,Ne,We;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),P===null){let te="webgl2";if(P=ee(te,C),P===null)throw ee(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(C){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),dt("WebGLRenderer: "+C.message),C}function Re(){ie=new iM(P),ie.init(),De=new Bw(P,ie),ge=new X_(P,ie,e,De),Z=new Ow(P,ie),ge.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),F=P.createFramebuffer(),E=P.createFramebuffer(),O=P.createFramebuffer(),Pe=new aM(P),Ee=new ww,Oe=new kw(P,ie,Z,Ee,ge,De,Pe),I=new nM(T),S=new ly(P),Ne=new W_(P,S),$=new sM(P,S,Pe,Ne),de=new lM(P,$,S,Ne,Pe),le=new oM(P,ge,Oe),oe=new j_(Ee),ae=new Mw(T,I,ie,ge,Ne,oe),Se=new Hw(T,Ee),Te=new Aw,re=new Iw(ie),N=new H_(T,I,Z,de,g,l),xe=new Uw(T,de,ge),We=new Ww(P,Pe,ge,Z),K=new q_(P,ie,Pe),Ie=new rM(P,ie,Pe),Pe.programs=ae.programs,T.capabilities=ge,T.extensions=ie,T.properties=Ee,T.renderLists=Te,T.shadowMap=xe,T.state=Z,T.info=Pe}b!==Bn&&(L=new uM(b,t.width,t.height,o,s,r));let he=new xd(T,P);this.xr=he,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(Q,ve,!1))},this.getSize=function(C){return C.set(Q,ve)},this.setSize=function(C,te,_e=!0){if(he.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,ve=te,t.width=Math.floor(C*J),t.height=Math.floor(te*J),_e===!0&&(t.style.width=C+"px",t.style.height=te+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,te)},this.getDrawingBufferSize=function(C){return C.set(Q*J,ve*J).floor()},this.setDrawingBufferSize=function(C,te,_e){Q=C,ve=te,J=_e,t.width=Math.floor(C*_e),t.height=Math.floor(te*_e),this.setViewport(0,0,C,te)},this.setEffects=function(C){if(b===Bn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let te=0;te<C.length;te++)if(C[te].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(we)},this.setViewport=function(C,te,_e,ue){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,te,_e,ue),Z.viewport(ne.copy(we).multiplyScalar(z()).round())},this.getScissor=function(C){return C.copy(Ce)},this.setScissor=function(C,te,_e,ue){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,te,_e,ue),Z.scissor(G.copy(Ce).multiplyScalar(z()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(C){Z.setScissorTest(Ae=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){be=C},this.getClearColor=function(C){return C.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(C=!0,te=!0,_e=!0){let ue=0;if(C){let me=!1;if(q!==null){let Xe=q.texture.format;me=p.has(Xe)}if(me){let Xe=q.texture.type,tt=m.has(Xe),qe=N.getClearColor(),Ye=N.getClearAlpha(),ot=qe.r,vt=qe.g,Et=qe.b;tt?(v[0]=ot,v[1]=vt,v[2]=Et,v[3]=Ye,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=ot,_[1]=vt,_[2]=Et,_[3]=Ye,P.clearBufferiv(P.COLOR,0,_))}else ue|=P.COLOR_BUFFER_BIT}te&&(ue|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(ue|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&P.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),N.dispose(),Te.dispose(),re.dispose(),Oe.dispose(),Ee.dispose(),I.dispose(),de.dispose(),$.dispose(),Ne.dispose(),We.dispose(),ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",lr),he.removeEventListener("sessionend",cr),is.stop()};function Le(C){C.preventDefault(),zo("WebGLRenderer: Context Lost."),D=!0}function ke(){zo("WebGLRenderer: Context Restored."),D=!1;let C=Pe.autoReset,te=xe.enabled,_e=xe.autoUpdate,ue=xe.needsUpdate,me=xe.type;Re(),Pe.autoReset=C,xe.enabled=te,xe.autoUpdate=_e,xe.needsUpdate=ue,xe.type=me}function Fe(C){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ze(C){let te=C.target;te.removeEventListener("dispose",Ze),at(te)}function at(C){Gt(C),Ee.remove(C)}function Gt(C){let te=Ee.get(C).programs;te!==void 0&&(te.forEach(function(_e){ae.releaseProgram(_e)}),C.isShaderMaterial&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,te,_e,ue,me,Xe){te===null&&(te=Qe);let tt=me.isMesh&&me.matrixWorld.determinantAffine()<0,qe=Tx(C,te,_e,ue,me);Z.setMaterial(ue,tt);let Ye=_e.index,ot=1;if(ue.wireframe===!0){if(Ye=$.getWireframeAttribute(_e),Ye===void 0)return;ot=2}let vt=_e.drawRange,Et=_e.attributes.position,nt=vt.start*ot,Rt=(vt.start+vt.count)*ot;Xe!==null&&(nt=Math.max(nt,Xe.start*ot),Rt=Math.min(Rt,(Xe.start+Xe.count)*ot)),Ye!==null?(nt=Math.max(nt,0),Rt=Math.min(Rt,Ye.count)):Et!=null&&(nt=Math.max(nt,0),Rt=Math.min(Rt,Et.count));let fn=Rt-nt;if(fn<0||fn===1/0)return;Ne.setup(me,ue,qe,_e,Ye);let Wt,Vt=K;if(Ye!==null&&(Wt=S.get(Ye),Vt=Ie,Vt.setIndex(Wt)),me.isMesh)ue.wireframe===!0?(Z.setLineWidth(ue.wireframeLinewidth*z()),Vt.setMode(P.LINES)):Vt.setMode(P.TRIANGLES);else if(me.isLine){let Dn=ue.linewidth;Dn===void 0&&(Dn=1),Z.setLineWidth(Dn*z()),me.isLineSegments?Vt.setMode(P.LINES):me.isLineLoop?Vt.setMode(P.LINE_LOOP):Vt.setMode(P.LINE_STRIP)}else me.isPoints?Vt.setMode(P.POINTS):me.isSprite&&Vt.setMode(P.TRIANGLES);if(me.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Vt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let Dn=me._multiDrawStarts,it=me._multiDrawCounts,Vn=me._multiDrawCount,Ft=Ye?S.get(Ye).bytesPerElement:1,ur=Ee.get(ue).currentProgram.getUniforms();for(let Fn=0;Fn<Vn;Fn++)ur.setValue(P,"_gl_DrawID",Fn),Vt.render(Dn[Fn]/Ft,it[Fn])}else if(me.isInstancedMesh)Vt.renderInstances(nt,fn,me.count);else if(_e.isInstancedBufferGeometry){let Dn=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,it=Math.min(_e.instanceCount,Dn);Vt.renderInstances(nt,fn,it)}else Vt.render(nt,fn)};function Jt(C,te,_e,ue){U!==null&&C.isNodeMaterial&&U.setObject(ue,C),pe===!0&&oe.setState(C,_e,!1),C.transparent===!0&&C.side===Ot&&C.forceSinglePass===!1?(C.side=Kt,C.needsUpdate=!0,yo(C,te,ue),C.side=kn,C.needsUpdate=!0,yo(C,te,ue),C.side=Ot):yo(C,te,ue)}this.compile=function(C,te,_e=null){_e===null&&(_e=C),U!==null&&U.renderStart(C,te,_e),A=re.get(_e),A.init(te),M.push(A),_e.traverseVisible(function(me){me.isLight&&me.layers.test(te.layers)&&(A.pushLight(me),me.castShadow&&A.pushShadow(me))}),C!==_e&&C.traverseVisible(function(me){me.isLight&&me.layers.test(te.layers)&&(A.pushLight(me),me.castShadow&&A.pushShadow(me))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),ye=this.localClippingEnabled,pe=oe.init(this.clippingPlanes,ye),pe===!0&&oe.setGlobalState(this.clippingPlanes,te),U!==null&&xe.render(A.state.shadowsArray,_e,te);let ue=new Set;return C.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Xe=me.material;if(Xe)if(Array.isArray(Xe))for(let tt=0;tt<Xe.length;tt++){let qe=Xe[tt];Jt(qe,_e,te,me),ue.add(qe)}else Jt(Xe,_e,te,me),ue.add(Xe)}),A=M.pop(),U!==null&&U.renderEnd(),ue},this.compileAsync=function(C,te,_e=null){let ue=this.compile(C,te,_e);return new Promise(me=>{function Xe(){if(ue.forEach(function(tt){let Ye=Ee.get(tt).currentProgram;(Ye===void 0||Ye.isReady())&&ue.delete(tt)}),ue.size===0){me(C);return}setTimeout(Xe,10)}ie.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let hn=null;function Ui(C){hn&&hn(C)}function lr(){is.stop()}function cr(){is.start()}let is=new vg;is.setAnimationLoop(Ui),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(C){hn=C,he.setAnimationLoop(C),C===null?is.stop():is.start()},he.addEventListener("sessionstart",lr),he.addEventListener("sessionend",cr),this.render=function(C,te){if(te!==void 0&&te.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(C,te);let _e=he.enabled===!0&&he.isPresenting===!0,ue=L!==null&&(q===null||_e)&&L.begin(T,q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(te),te=he.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,te,q),A=re.get(C,M.length),A.init(te),A.state.textureUnits=Oe.getTextureUnits(),M.push(A),ce.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?Me.setFromArrayCamera(te):se.setFromProjectionMatrix(ce,fi,te.reversedDepth),ye=this.localClippingEnabled,pe=oe.init(this.clippingPlanes,ye),w=Te.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let tt=T.xr.getDepthSensingMesh();tt!==null&&vo(tt,te,-1/0,T.sortObjects)}vo(C,te,0,T.sortObjects),w.finish(),U!==null&&U.updateLights(A.state.lightsArray),T.sortObjects===!0&&w.sort(X,be),$e=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,$e&&N.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),pe===!0&&oe.beginShadows();let me=A.state.shadowsArray;if(xe.render(me,C,te),pe===!0&&oe.endShadows(),(ue&&L.hasRenderPass())===!1){let tt=w.opaque,qe=w.transmissive;if(A.setupLights(),te.isArrayCamera){let Ye=te.cameras;if(qe.length>0)for(let ot=0,vt=Ye.length;ot<vt;ot++){let Et=Ye[ot];om(tt,qe,C,Et)}$e&&N.render(C);for(let ot=0,vt=Ye.length;ot<vt;ot++){let Et=Ye[ot];am(w,C,Et,Et.viewport)}}else qe.length>0&&om(tt,qe,C,te),$e&&N.render(C),am(w,C,te)}q!==null&&k===0&&(Oe.updateMultisampleRenderTarget(q),Oe.updateRenderTargetMipmap(q)),ue&&L.end(T),C.isScene===!0&&C.onAfterRender(T,C,te),Ne.resetDefaultState(),B=-1,H=null,M.pop(),M.length>0?(A=M[M.length-1],Oe.setTextureUnits(A.state.textureUnits),pe===!0&&oe.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function vo(C,te,_e,ue){if(C.visible===!1)return;if(C.layers.test(te.layers)){if(C.isGroup)_e=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(te);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){let tt=te.isArrayCamera?Me:se;if(!C.frustumCulled||C.intersectsFrustum(tt)){ue&&ze.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ce);let qe=de.update(C),Ye=C.material;Ye.visible&&w.push(C,qe,Ye,_e,ze.z,null,te)}}else if(C.isMesh||C.isLine||C.isPoints){let tt=te.isArrayCamera?Me:se;if(!C.frustumCulled||C.intersectsFrustum(tt)){let qe=de.update(C),Ye=C.material;if(ue&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ze.copy(C.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),ze.copy(qe.boundingSphere.center)),ze.applyMatrix4(C.matrixWorld).applyMatrix4(ce)),Array.isArray(Ye)){let ot=qe.groups;for(let vt=0,Et=ot.length;vt<Et;vt++){let nt=ot[vt],Rt=Ye[nt.materialIndex];Rt&&Rt.visible&&w.push(C,qe,Rt,_e,ze.z,nt,te)}}else Ye.visible&&w.push(C,qe,Ye,_e,ze.z,null,te)}}}let Xe=C.children;for(let tt=0,qe=Xe.length;tt<qe;tt++)vo(Xe[tt],te,_e,ue)}function am(C,te,_e,ue){let{opaque:me,transmissive:Xe,transparent:tt}=C;A.setupLightsView(_e),pe===!0&&oe.setGlobalState(T.clippingPlanes,_e),ue&&Z.viewport(ne.copy(ue)),me.length>0&&Yl(me,te,_e),Xe.length>0&&Yl(Xe,te,_e),tt.length>0&&Yl(tt,te,_e),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function om(C,te,_e,ue){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ue.id]===void 0){let nt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ue.id]=new pn(1,1,{generateMipmaps:!0,type:nt?In:Bn,minFilter:ln,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Xe=A.state.transmissionRenderTarget[ue.id],tt=ue.viewport||ne;Xe.setSize(tt.z*T.transmissionResolutionScale,tt.w*T.transmissionResolutionScale);let qe=T.getRenderTarget(),Ye=T.getActiveCubeFace(),ot=T.getActiveMipmapLevel();T.setRenderTarget(Xe),T.getClearColor(V),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),$e&&N.render(_e);let vt=T.toneMapping;T.toneMapping=si;let Et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),A.setupLightsView(ue),pe===!0&&oe.setGlobalState(T.clippingPlanes,ue),Yl(C,_e,ue),Oe.updateMultisampleRenderTarget(Xe),Oe.updateRenderTargetMipmap(Xe),ie.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Rt=0,fn=te.length;Rt<fn;Rt++){let Wt=te[Rt],{object:Vt,geometry:Dn,material:it,group:Vn}=Wt;if(it.side===Ot&&Vt.layers.test(ue.layers)){let Ft=it.side;it.side=Kt,it.needsUpdate=!0,lm(Vt,_e,ue,Dn,it,Vn),it.side=Ft,it.needsUpdate=!0,nt=!0}}nt===!0&&(Oe.updateMultisampleRenderTarget(Xe),Oe.updateRenderTargetMipmap(Xe))}T.setRenderTarget(qe,Ye,ot),T.setClearColor(V,Y),Et!==void 0&&(ue.viewport=Et),T.toneMapping=vt}function Yl(C,te,_e){let ue=te.isScene===!0?te.overrideMaterial:null;for(let me=0,Xe=C.length;me<Xe;me++){let tt=C[me],{object:qe,geometry:Ye,group:ot}=tt,vt=tt.material;vt.allowOverride===!0&&ue!==null&&(vt=ue),qe.layers.test(_e.layers)&&lm(qe,te,_e,Ye,vt,ot)}}function lm(C,te,_e,ue,me,Xe){U!==null&&me.isNodeMaterial&&U.setObject(C,me),C.onBeforeRender(T,te,_e,ue,me,Xe),C.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),me.onBeforeRender(T,te,_e,ue,C,Xe),me.transparent===!0&&me.side===Ot&&me.forceSinglePass===!1?(me.side=Kt,me.needsUpdate=!0,T.renderBufferDirect(_e,te,ue,me,C,Xe),me.side=kn,me.needsUpdate=!0,T.renderBufferDirect(_e,te,ue,me,C,Xe),me.side=Ot):T.renderBufferDirect(_e,te,ue,me,C,Xe),C.onAfterRender(T,te,_e,ue,me,Xe)}function cm(C){let te=0;for(let _e of C)_e.texture!==null&&te++;return te}function yo(C,te,_e){te.isScene!==!0&&(te=Qe);let ue=Ee.get(C),me=A.state.lights,Xe=A.state.shadowsArray,tt=me.state.version,qe=ae.getParameters(C,me.state,Xe,te,_e,A.state.lightProbeGridArray),Ye=ae.getProgramCacheKey(qe),ot=ue.programs;ue.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?te.environment:null,ue.fog=te.fog;let vt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ue.envMap=I.get(C.envMap||ue.environment,vt),ue.envMapRotation=ue.environment!==null&&C.envMap===null?te.environmentRotation:C.envMapRotation,ot===void 0&&(C.addEventListener("dispose",Ze),ot=new Map,ue.programs=ot,ue.programVariants=new Map);let Et=ot.get(Ye);if(Et!==void 0){if(ue.currentProgram===Et&&ue.lightsStateVersion===tt)return hm(C,qe),Et}else qe.uniforms=ae.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,_e,qe),C.onBeforeCompile(qe,T),Et=ae.acquireProgram(qe,Ye),ot.set(Ye,Et),ue.uniforms=qe.uniforms;let nt=ue.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(nt.clippingPlanes=oe.uniform),hm(C,qe),ue.needsLights=Rx(C),ue.lightsStateVersion=tt,ue.needsLights&&(nt.ambientLightColor.value=me.state.ambient,nt.lightProbe.value=me.state.probe,nt.sunLights.value=me.state.sun,nt.sunLightShadows.value=me.state.sunShadow,nt.directionalLights.value=me.state.directional,nt.directionalLightShadows.value=me.state.directionalShadow,nt.spotLights.value=me.state.spot,nt.spotLightShadows.value=me.state.spotShadow,nt.rectAreaLights.value=me.state.rectArea,nt.ltc_1.value=me.state.rectAreaLTC1,nt.ltc_2.value=me.state.rectAreaLTC2,nt.pointLights.value=me.state.point,nt.pointLightShadows.value=me.state.pointShadow,nt.hemisphereLights.value=me.state.hemi,nt.sunShadowMatrix.value=me.state.sunShadowMatrix,nt.sunShadowCascade.value=me.state.sunShadowCascade,nt.directionalShadowMatrix.value=me.state.directionalShadowMatrix,nt.spotLightMatrix.value=me.state.spotLightMatrix,nt.spotLightMap.value=me.state.spotLightMap,nt.pointShadowMatrix.value=me.state.pointShadowMatrix),ue.numLightProbeGrids=cm(A.state.lightProbeGridArray),ue.currentProgram=Et,ue.uniformsList=null,Et}function Ax(C,te,_e,ue,me){let Xe=Ee.get(C),tt=Xe.currentProgram.id+","+ue+","+me,qe=Xe.programVariants.get(tt);return qe===void 0?(qe=yo(C,te,_e),Xe.programVariants.set(tt,qe)):(Xe.currentProgram=qe,Xe.uniformsList=null,Xe.outputColorSpace=ue,Xe.toneMapping=me),qe}function um(C){if(C.uniformsList===null){let te=C.currentProgram.getUniforms();C.uniformsList=Ha.seqWithValue(te.seq,C.uniforms)}return C.uniformsList}function hm(C,te){let _e=Ee.get(C);_e.outputColorSpace=te.outputColorSpace,_e.batching=te.batching,_e.batchingColor=te.batchingColor,_e.instancing=te.instancing,_e.instancingColor=te.instancingColor,_e.instancingMorph=te.instancingMorph,_e.skinning=te.skinning,_e.morphTargets=te.morphTargets,_e.morphNormals=te.morphNormals,_e.morphColors=te.morphColors,_e.morphTargetsCount=te.morphTargetsCount,_e.numClippingPlanes=te.numClippingPlanes,_e.numIntersection=te.numClipIntersection,_e.vertexAlphas=te.vertexAlphas,_e.vertexTangents=te.vertexTangents,_e.toneMapping=te.toneMapping}function Tx(C,te,_e,ue,me){te.isScene!==!0&&(te=Qe),Oe.resetTextureUnits();let Xe=te.fog,tt=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?te.environment:null,qe=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:At.workingColorSpace,Ye=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,ot=I.get(ue.envMap||tt,Ye),vt=ue.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Et=!!_e.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),nt=!!_e.morphAttributes.position,Rt=!!_e.morphAttributes.normal,fn=!!_e.morphAttributes.color,Wt=si;ue.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Wt=T.toneMapping);let Vt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Dn=Vt!==void 0?Vt.length:0,it=Ee.get(ue),Vn=A.state.lights;if(pe===!0&&(ye===!0||C!==H)){let nn=C===H&&ue.id===B;oe.setState(ue,C,nn)}let Ft=!1,ur=!1;ue.version===it.__version?it.needsLights&&it.lightsStateVersion!==Vn.state.version||me.isBatchedMesh&&it.batching===!1||!me.isBatchedMesh&&it.batching===!0||me.isBatchedMesh&&it.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&it.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&it.instancing===!1||!me.isInstancedMesh&&it.instancing===!0||me.isSkinnedMesh&&it.skinning===!1||!me.isSkinnedMesh&&it.skinning===!0||me.isInstancedMesh&&it.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&it.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&it.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&it.instancingMorph===!1&&me.morphTexture!==null||it.envMap!==ot||ue.fog===!0&&it.fog!==Xe||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==oe.numPlanes||it.numIntersection!==oe.numIntersection)||it.vertexAlphas!==vt||it.vertexTangents!==Et||it.morphTargets!==nt||it.morphNormals!==Rt||it.morphColors!==fn||it.morphTargetsCount!==Dn||it.numLightProbeGrids!==cm(A.state.lightProbeGridArray)?Ft=!0:(it.outputColorSpace!==qe||it.toneMapping!==Wt)&&(ur=!0):(Ft=!0,it.__version=ue.version);let Fn=it.currentProgram;(Ft===!0||ur===!0)&&(Fn=ur===!0?Ax(ue,te,me,qe,Wt):yo(ue,te,me),U&&ue.isNodeMaterial&&U.onUpdateProgram(ue,Fn,it));let Jl=!1,Us=!1,hr=!1,Lt=Fn.getUniforms(),Rn=it.uniforms;if(Z.useProgram(Fn.program)&&(Jl=!0,Us=!0,hr=!0),ue.id!==B&&(B=ue.id,Us=!0),Jl||H!==C){Z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue(P,"projectionMatrix",C.projectionMatrix),Lt.setValue(P,"viewMatrix",C.matrixWorldInverse);let wn=Lt.map.cameraPosition;wn!==void 0&&wn.setValue(P,Ge.setFromMatrixPosition(C.matrixWorld)),ge.logarithmicDepthBuffer&&Lt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Lt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,Us=!0,hr=!0)}if(it.needsLights&&(Vn.state.sunShadowMap.length>0&&Lt.setValue(P,"sunShadowMap",Vn.state.sunShadowMap,Oe),Vn.state.directionalShadowMap.length>0&&Lt.setValue(P,"directionalShadowMap",Vn.state.directionalShadowMap,Oe),Vn.state.spotShadowMap.length>0&&Lt.setValue(P,"spotShadowMap",Vn.state.spotShadowMap,Oe),Vn.state.pointShadowMap.length>0&&Lt.setValue(P,"pointShadowMap",Vn.state.pointShadowMap,Oe)),me.isSkinnedMesh){Lt.setOptional(P,me,"bindMatrix"),Lt.setOptional(P,me,"bindMatrixInverse");let nn=me.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Lt.setValue(P,"boneTexture",nn.boneTexture,Oe))}me.isBatchedMesh&&(Lt.setOptional(P,me,"batchingTexture"),Lt.setValue(P,"batchingTexture",me._matricesTexture,Oe),Lt.setOptional(P,me,"batchingIdTexture"),Lt.setValue(P,"batchingIdTexture",me._indirectTexture,Oe),Lt.setOptional(P,me,"batchingColorTexture"),me._colorsTexture!==null&&Lt.setValue(P,"batchingColorTexture",me._colorsTexture,Oe));let vi=_e.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&le.update(me,_e,Fn),(Us||it.receiveShadow!==me.receiveShadow)&&(it.receiveShadow=me.receiveShadow,Lt.setValue(P,"receiveShadow",me.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&te.environment!==null&&(Rn.envMapIntensity.value=te.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=Xw()),Us){if(Lt.setValue(P,"toneMappingExposure",T.toneMappingExposure),it.needsLights&&Ex(Rn,hr),Xe&&ue.fog===!0&&Se.refreshFogUniforms(Rn,Xe),Se.refreshMaterialUniforms(Rn,ue,J,ve,A.state.transmissionRenderTarget[C.id]),it.needsLights&&it.numLightProbeGrids>0){let nn=x,wn=0;for(let ss of A.state.lightProbeGridArray)ss.texture!==null&&(nn.textures[wn]=ss.texture,nn.min[wn]=ss.boundingBox.min,nn.max[wn]=ss.boundingBox.max,nn.resolution[wn]=ss.resolution,wn++);for(let ss in nn)nn[ss].length=wn;Rn.probesSH.value=nn.textures,Rn.probesMin.value=nn.min,Rn.probesMax.value=nn.max,Rn.probesResolution.value=nn.resolution}Ha.upload(P,um(it),Rn,Oe)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Ha.upload(P,um(it),Rn,Oe),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Lt.setValue(P,"center",me.center),Lt.setValue(P,"modelViewMatrix",me.modelViewMatrix),Lt.setValue(P,"normalMatrix",me.normalMatrix),Lt.setValue(P,"modelMatrix",me.matrixWorld),ue.uniformsGroups!==void 0){let nn=ue.uniformsGroups;for(let wn=0,ss=nn.length;wn<ss;wn++){let dm=nn[wn];We.update(dm,Fn),We.bind(dm,Fn)}}return Fn}function Ex(C,te){C.ambientLightColor.needsUpdate=te,C.lightProbe.needsUpdate=te,C.sunLights.needsUpdate=te,C.sunLightShadows.needsUpdate=te,C.directionalLights.needsUpdate=te,C.directionalLightShadows.needsUpdate=te,C.pointLights.needsUpdate=te,C.pointLightShadows.needsUpdate=te,C.spotLights.needsUpdate=te,C.spotLightShadows.needsUpdate=te,C.rectAreaLights.needsUpdate=te,C.hemisphereLights.needsUpdate=te}function Rx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,te,_e){let ue=Ee.get(C);ue.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Ee.get(C.texture).__webglTexture=te,Ee.get(C.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:_e,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,te){let _e=Ee.get(C);_e.__webglFramebuffer=te,_e.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(C,te=0,_e=0){q=C,W=te,k=_e;let ue=null,me=!1,Xe=!1;if(C){let qe=Ee.get(C);if(qe.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(P.FRAMEBUFFER,qe.__webglFramebuffer),ne.copy(C.viewport),G.copy(C.scissor),j=C.scissorTest,Z.viewport(ne),Z.scissor(G),Z.setScissorTest(j),B=-1;return}else if(qe.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(qe.__hasExternalTextures)Oe.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let vt=C.depthTexture;if(qe.__boundDepthTexture!==vt){if(vt!==null&&Ee.has(vt)&&(C.width!==vt.image.width||C.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Xe=!0);let ot=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ot[te])?ue=ot[te][_e]:ue=ot[te],me=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?ue=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(ot)?ue=ot[_e]:ue=ot,ne.copy(C.viewport),G.copy(C.scissor),j=C.scissorTest}else ne.copy(we).multiplyScalar(J).floor(),G.copy(Ce).multiplyScalar(J).floor(),j=Ae;if(_e!==0&&(ue=F),Z.bindFramebuffer(P.FRAMEBUFFER,ue)&&Z.drawBuffers(C,ue),Z.viewport(ne),Z.scissor(G),Z.setScissorTest(j),me){let qe=Ee.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+te,qe.__webglTexture,_e)}else if(Xe){let qe=te;for(let Ye=0;Ye<C.textures.length;Ye++){let ot=Ee.get(C.textures[Ye]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ye,ot.__webglTexture,_e,qe)}}else if(C!==null&&_e!==0){let qe=Ee.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qe.__webglTexture,_e)}B=-1};function fm(C){let te=Ee.get(C);return(te.__readFormat!==C.format||te.__readType!==C.type)&&(te.__readFormat=C.format,te.__readType=C.type,te.__formatReadable=ge.textureFormatReadable(C.format),te.__typeReadable=ge.textureTypeReadable(C.type)),te}this.readRenderTargetPixels=function(C,te,_e,ue,me,Xe,tt,qe=0){if(!(C&&C.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&tt!==void 0&&(Ye=Ye[tt],Array.isArray(Ye)&&(Ye=Ye[0])),Ye){Z.bindFramebuffer(P.FRAMEBUFFER,Ye);try{let ot=C.textures[qe],vt=ot.format,Et=ot.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+qe);let nt=fm(ot);if(nt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=C.width-ue&&_e>=0&&_e<=C.height-me&&P.readPixels(te,_e,ue,me,De.convert(vt),De.convert(Et),Xe)}finally{let ot=q!==null?Ee.get(q).__webglFramebuffer:null;Z.bindFramebuffer(P.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(C,te,_e,ue,me,Xe,tt,qe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&tt!==void 0&&(Ye=Ye[tt],Array.isArray(Ye)&&(Ye=Ye[0])),Ye)if(te>=0&&te<=C.width-ue&&_e>=0&&_e<=C.height-me){Z.bindFramebuffer(P.FRAMEBUFFER,Ye);let ot=C.textures[qe],vt=ot.format,Et=ot.type;C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+qe);let nt=fm(ot);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Rt),P.bufferData(P.PIXEL_PACK_BUFFER,Xe.byteLength,P.STREAM_READ),P.readPixels(te,_e,ue,me,De.convert(vt),De.convert(Et),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let fn=q!==null?Ee.get(q).__webglFramebuffer:null;Z.bindFramebuffer(P.FRAMEBUFFER,fn);let Wt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await G0(P,Wt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Rt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Xe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Rt),P.deleteSync(Wt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,te=null,_e=0){let ue=Math.pow(2,-_e),me=Math.floor(C.image.width*ue),Xe=Math.floor(C.image.height*ue),tt=te!==null?te.x:0,qe=te!==null?te.y:0;Oe.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,_e,0,0,tt,qe,me,Xe),Z.unbindTexture()},this.copyTextureToTexture=function(C,te,_e=null,ue=null,me=0,Xe=0){let tt,qe,Ye,ot,vt,Et,nt,Rt,fn,Wt=C.isCompressedTexture?C.mipmaps[Xe]:C.image;if(_e!==null)tt=_e.max.x-_e.min.x,qe=_e.max.y-_e.min.y,Ye=_e.isBox3?_e.max.z-_e.min.z:1,ot=_e.min.x,vt=_e.min.y,Et=_e.isBox3?_e.min.z:0;else{let Lt=Math.pow(2,-me);tt=Math.floor(Wt.width*Lt),qe=Math.floor(Wt.height*Lt),C.isDataArrayTexture?Ye=Wt.depth:C.isData3DTexture?Ye=Math.floor(Wt.depth*Lt):Ye=1,ot=0,vt=0,Et=0}ue!==null?(nt=ue.x,Rt=ue.y,fn=ue.z):(nt=0,Rt=0,fn=0);let Vt=De.convert(te.format),Dn=De.convert(te.type),it;te.isData3DTexture?(Oe.setTexture3D(te,0),it=P.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Oe.setTexture2DArray(te,0),it=P.TEXTURE_2D_ARRAY):(Oe.setTexture2D(te,0),it=P.TEXTURE_2D),Z.activeTexture(P.TEXTURE0),Z.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,te.flipY),Z.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),Z.pixelStorei(P.UNPACK_ALIGNMENT,te.unpackAlignment);let Vn=Z.getParameter(P.UNPACK_ROW_LENGTH),Ft=Z.getParameter(P.UNPACK_IMAGE_HEIGHT),ur=Z.getParameter(P.UNPACK_SKIP_PIXELS),Fn=Z.getParameter(P.UNPACK_SKIP_ROWS),Jl=Z.getParameter(P.UNPACK_SKIP_IMAGES);Z.pixelStorei(P.UNPACK_ROW_LENGTH,Wt.width),Z.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Wt.height),Z.pixelStorei(P.UNPACK_SKIP_PIXELS,ot),Z.pixelStorei(P.UNPACK_SKIP_ROWS,vt),Z.pixelStorei(P.UNPACK_SKIP_IMAGES,Et);let Us=C.isDataArrayTexture||C.isData3DTexture,hr=te.isDataArrayTexture||te.isData3DTexture;if(C.isDepthTexture){let Lt=Ee.get(C),Rn=Ee.get(te),vi=Ee.get(Lt.__renderTarget),nn=Ee.get(Rn.__renderTarget);Z.bindFramebuffer(P.READ_FRAMEBUFFER,vi.__webglFramebuffer),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let wn=0;wn<Ye;wn++)Us&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,me,Et+wn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(te).__webglTexture,Xe,fn+wn)),P.blitFramebuffer(ot,vt,ot+tt,vt+qe,nt,Rt,nt+tt,Rt+qe,P.DEPTH_BUFFER_BIT,P.NEAREST);Z.bindFramebuffer(P.READ_FRAMEBUFFER,null),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(me!==0||C.isRenderTargetTexture||Ee.has(C)){let Lt=Ee.get(C),Rn=Ee.get(te);Z.bindFramebuffer(P.READ_FRAMEBUFFER,E),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,O);for(let vi=0;vi<Ye;vi++)Us?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.__webglTexture,me,Et+vi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,me),hr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rn.__webglTexture,Xe,fn+vi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rn.__webglTexture,Xe),me!==0?P.blitFramebuffer(ot,vt,ot+tt,vt+qe,nt,Rt,nt+tt,Rt+qe,P.COLOR_BUFFER_BIT,P.NEAREST):hr?P.copyTexSubImage3D(it,Xe,nt,Rt,fn+vi,ot,vt,tt,qe):P.copyTexSubImage2D(it,Xe,nt,Rt,ot,vt,tt,qe);Z.bindFramebuffer(P.READ_FRAMEBUFFER,null),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hr?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(it,Xe,nt,Rt,fn,tt,qe,Ye,Vt,Dn,Wt.data):te.isCompressedArrayTexture?P.compressedTexSubImage3D(it,Xe,nt,Rt,fn,tt,qe,Ye,Vt,Wt.data):P.texSubImage3D(it,Xe,nt,Rt,fn,tt,qe,Ye,Vt,Dn,Wt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Xe,nt,Rt,tt,qe,Vt,Dn,Wt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Xe,nt,Rt,Wt.width,Wt.height,Vt,Wt.data):P.texSubImage2D(P.TEXTURE_2D,Xe,nt,Rt,tt,qe,Vt,Dn,Wt);Z.pixelStorei(P.UNPACK_ROW_LENGTH,Vn),Z.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ft),Z.pixelStorei(P.UNPACK_SKIP_PIXELS,ur),Z.pixelStorei(P.UNPACK_SKIP_ROWS,Fn),Z.pixelStorei(P.UNPACK_SKIP_IMAGES,Jl),Xe===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&P.generateMipmap(it),Z.unbindTexture()},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){W=0,k=0,q=null,Z.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function Ig(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Pg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let b=0;b<a[u].length;++b)d.push(a[u][b][f]);let g=Pg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Pg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new je(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let b=u.getComponent(f,g);o.setComponent(f+h,g,b)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function vd(i,e){if(e===Hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Va||e===Ml){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Va)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function qa(i){let e=new Map,t=new Map,n=i.clone();return Lg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lg(i.children[n],e.children[n],t)}var Ri=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new eh(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new eh(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);a=_s.resolveURL(c,this.path)}else a=_s.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Da(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Og){try{a[Tt.KHR_BINARY_GLTF]=new Gd(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Tt.KHR_MATERIALS_UNLIT:a[h]=new Sd;break;case Tt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Vd(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:a[h]=new Hd;break;case Tt.KHR_MESH_QUANTIZATION:a[h]=new Wd;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function jw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function an(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wd=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Wn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zn(u),c.distance=h;break;case"spot":c=new Ti(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Sd=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Wn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,He))}return Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,He)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],Wn),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Fd=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,He)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return an(this.parser,e,this.name)!==null?jt:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kd=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bd=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},eh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},zd=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==mi.TRIANGLES&&c.mode!==mi.TRIANGLE_STRIP&&c.mode!==mi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let b=new Je,p=new R,m=new It,v=new R(1,1,1),_=new ps(g.geometry,g.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),_.setMatrixAt(w,b.compose(p,m,v));let x=null;for(let w in l)if(w==="_COLOR_0"){let A=l[w];_.instanceColor=new qn(A.array,A.itemSize,A.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){let y=_.geometry;x=new pt,x.name=y.name;for(let M in y.attributes)x.setAttribute(M,y.attributes[M]);for(let M in y.morphAttributes)x.morphAttributes[M]=y.morphAttributes[M];y.index!==null&&x.setIndex(y.index),x.morphTargetsRelative=y.morphTargetsRelative;for(let M of y.groups)x.addGroup(M.start,M.count,M.materialIndex);y.boundingBox!==null&&(x.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(x.boundingSphere=y.boundingSphere.clone()),x.drawRange.start=y.drawRange.start,x.drawRange.count=y.drawRange.count,x.userData=Object.assign({},y.userData),_.geometry=x}let A=l[w];x.setAttribute(w,new qn(A.array,A.itemSize,A.normalized))}Ct.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Og="glTF",Cl=12,Dg={JSON:1313821514,BIN:5130562},Gd=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Cl,r=new DataView(e,Cl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Dg.JSON){let c=new Uint8Array(e,Cl+a,o);this.content=n.decode(c)}else if(l===Dg.BIN){let c=Cl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Xd[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Xd[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Xa[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],p=l[g];p!==void 0&&(b.normalized=p)}h(d)},o,c,Wn,f)})})}},Hd=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wd=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},th=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,b=g-c,p=-2*d+3*f,m=d-f,v=1-p,_=m-f+h;for(let x=0;x!==o;x++){let w=a[b+x+o],A=a[b+x+l]*u,y=a[g+x+o],M=a[g+x]*u;r[x]=v*w+_*A+p*y+m*M}return r}},Kw=new It,qd=class extends th{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Kw.fromArray(r).normalize().toArray(r),r}},mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fg={9728:rn,9729:gt,9984:lu,9985:Ba,9986:Fr,9987:ln},Ng={33071:un,33648:xa,10497:An},yd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yw={CUBICSPLINE:void 0,LINEAR:_r,STEP:yr},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),i.DefaultMaterial}function Or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $w(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qw(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Md(t.attributes):e=i.indices+":"+Md(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Md(i.targets[n]);return e}function Md(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tS=new Je,Kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new dl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new pl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Or(r,o,s),Xi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=yd[s.type],o=Xa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new je(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=yd[s.type],c=Xa[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,p;if(d&&d!==h){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(b=new c(o,m*d,s.count*d/u),_=new Sr(b,d/u),t.cache.add(v,_)),p=new Hs(_,l,f%d/u,g)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),p=new je(b,l,g);if(s.sparse!==void 0){let m=yd.SCALAR,v=Xa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,w=new v(a[1],_,s.sparse.count*m),A=new c(a[2],x,s.sparse.count*l);o!==null&&(p=new je(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,M=w.length;y<M;y++){let L=w[y];if(p.setX(L,A[y*l]),l>=2&&p.setY(L,A[y*l+1]),l>=3&&p.setZ(L,A[y*l+2]),l>=4&&p.setW(L,A[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Fg[f.magFilter]||gt,u.minFilter=Fg[f.minFilter]||ln,u.wrapS=Ng[f.wrapS]||An,u.wrapT=Ng[f.wrapT]||An,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==rn&&u.minFilter!==gt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(p){let m=new qt(p);m.needsUpdate=!0,d(m)}),t.load(_s.resolveURL(f,r.path),b,void 0,g)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Xi(f,a),f.userData.mimeType=a.mimeType||eS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ea,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ta,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ut}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let h=s[Tt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Wn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,He)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ot);let u=r.alphaMode||_d.OPAQUE;if(u===_d.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===_d.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==yt){let h=r.emissiveFactor;o.emissive=new Be().setRGB(h[0],h[1],h[2],Wn)}return r.emissiveTexture!==void 0&&a!==yt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,He)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Or(s,h,r),h})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ug(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Qw(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ug(new pt,c,t),c.mode===mi.TRIANGLE_STRIP?f=f.then(d=>vd(d,Ml)):c.mode===mi.TRIANGLE_FAN&&(f=f.then(d=>vd(d,Va))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Jw(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],p=a[d],m,v=c[d];if(p.mode===mi.TRIANGLES||p.mode===mi.TRIANGLE_STRIP||p.mode===mi.TRIANGLE_FAN||p.mode===void 0){let _=r.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new Xo(b,v):new fe(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===mi.LINES)m=new Ko(b,v);else if(p.mode===mi.LINE_STRIP)m=new Tr(b,v);else if(p.mode===mi.LINE_LOOP)m=new Yo(b,v);else if(p.mode===mi.POINTS)m=new ms(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&$w(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Xi(m,r),p.extensions&&Or(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Or(s,h[0],r),h[0];let f=new rt;r.extensions&&Or(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Yu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new On(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new jo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],b=d.target,p=b.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],p=h[4],m=[];for(let _=0,x=f.length;_<x;_++){let w=f[_],A=d[_],y=g[_],M=b[_],L=p[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,A,y,M,L);if(T)for(let D=0;D<T.length;D++)m.push(T[D])}let v=new Cr(r,void 0,m);return Xi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tS)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new R().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Aa:c.length>1?u=new rt:c.length===1?u=c[0]:u=new Ct,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Xi(u,r),r.extensions&&Or(n,u,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new rt;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&Or(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(qa(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Cn||f instanceof qt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Js[r.path]===Js.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Js[r.path]){case Js.weights:u=bs;break;case Js.rotation:u=xs;break;case Js.translation:case Js.scale:u=Xs;break;default:n.itemSize===1?u=bs:u=Xs;break}let h=s.interpolation!==void 0?Yw[s.interpolation]:_r,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let b=new u(l[d]+"."+Js[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?qd:th;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nS(i,e,t){let n=e.attributes,s=new bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let u=jd(Xa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,l=new R;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=jd(Xa[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Yn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ug(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Xd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return At.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Xi(i,e),nS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zw(i,e.targets,t):i})}var nh=class extends on{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wt;e.deleteAttribute("uv");let t=new ut({side:Kt}),n=new ut,s=new Zn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ps(e,n,6),o=new Ct;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new fe(e,ja(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new fe(e,ja(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new fe(e,ja(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new fe(e,ja(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new fe(e,ja(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new fe(e,ja(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ja(i){return new ul({color:0,emissive:16777215,emissiveIntensity:i})}var iS=16,sS=8;var ih={beam:0,bolt:1,spill:2,trail:3},Jd=`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`,Yd={transparent:!0,depthWrite:!1,depthTest:!0,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,blendSrcAlpha:kt,blendDstAlpha:gn},sh=1400,rS=`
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
}`,Es=2600,oS=`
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
}`.replace(/LQT/g,cS.toFixed(4));function Bg(i,e,t,n,s){let r=new rt;r.name="fx",e.add(r);let a=s,o=new Ms;o.setAttribute("position",new je(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let l=["iA","iB","iC","iD"].map(ee=>{let ie=new qn(new Float32Array(sh*4),4);return ie.setUsage(Ts),o.setAttribute(ee,ie),ie});o.instanceCount=0;let c=new xt(Object.assign({uniforms:{uTime:a},vertexShader:rS,fragmentShader:aS,side:Ot},Yd)),u=new fe(o,c);u.frustumCulled=!1,u.renderOrder=6,u.name="fx:quads";let h=c,f=new fe(new Ms,h);f.frustumCulled=!1,f.renderOrder=-.4,f.name="fx:flats",f.geometry.setAttribute("position",o.attributes.position),f.geometry.setIndex(o.index);let d=["iA","iB","iC","iD"].map(ee=>{let ie=new qn(new Float32Array(sh*4),4);return ie.setUsage(Ts),f.geometry.setAttribute(ee,ie),ie});f.geometry.instanceCount=0;let g=new pt,b=new Float32Array(Es*4*3),p=new Float32Array(Es*4*4),m=new Float32Array(Es*4*4),v=new Float32Array(Es*4*4),_=[["position",b,3],["aL",p,4],["aK",m,4],["aP",v,4]].map(([ee,ie,ge])=>{let Z=new je(ie,ge);return Z.setUsage(Ts),g.setAttribute(ee,Z),Z}),x=Es*4>65535?new Uint32Array(Es*6):new Uint16Array(Es*6);for(let ee=0;ee<Es;ee++){let ie=ee*4,ge=ee*6;x[ge]=ie,x[ge+1]=ie+1,x[ge+2]=ie+2,x[ge+3]=ie+1,x[ge+4]=ie+3,x[ge+5]=ie+2}g.setIndex(new je(x,1)),g.setDrawRange(0,0);let w=new xt(Object.assign({uniforms:{uTime:a},vertexShader:oS,fragmentShader:lS,side:Ot},Yd)),A=new fe(g,w);A.frustumCulled=!1,A.renderOrder=5,A.name="fx:ribbons";let y=new pt,M=new Float32Array(600*4*3),L=new Float32Array(600*16),T=new Float32Array(600*16),D=new Float32Array(600*16),U=[["position",M,3],["aL",L,4],["aK",T,4],["aP",D,4]].map(([ee,ie,ge])=>{let Z=new je(ie,ge);return Z.setUsage(Ts),y.setAttribute(ee,Z),Z});y.setIndex(new je(x.slice(0,600*6),1)),y.setDrawRange(0,0);let F=new fe(y,w);F.frustumCulled=!1,F.renderOrder=-.45,F.name="fx:spill";let E=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),O=new pn(320,640,{type:E?In:Bn,depthBuffer:!1,stencilBuffer:!1,magFilter:gt,minFilter:gt,generateMipmaps:!1,wrapS:un,wrapT:un}),W=new Ms;W.setAttribute("position",o.attributes.position),W.setIndex(o.index);let k=["iC","iW"].map(ee=>{let ie=new qn(new Float32Array(kg*4),4);return ie.setUsage(Ts),W.setAttribute(ee,ie),ie});W.instanceCount=0;let q={value:new ct(0,0,1,1)},B=new xt({uniforms:{uRect:q},vertexShader:uS,fragmentShader:hS,depthTest:!1,depthWrite:!1,transparent:!0,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:kt,blendSrcAlpha:kt,blendDstAlpha:kt}),H=new fe(W,B);H.frustumCulled=!1;let ne=new on;ne.add(H);let G=new pt;G.setAttribute("position",new je(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),G.setIndex([0,2,1,0,3,2]);let j={value:new ct(0,0,1,1)},V=new xt(Object.assign({uniforms:{uField:{value:O.texture},uRect:q,uBox:j,uTime:a,uLamp:n},vertexShader:fS,fragmentShader:dS},Yd));V.side=Ot;let Y=new fe(G,V);Y.frustumCulled=!1,Y.renderOrder=-.5,Y.name="fx:liquid",r.add(Y,F,f,A,u);for(let ee of r.children)ee.visible=!1;let Q=new R,ve=new R,J=new R,X=new R,be=new R,we=new R,Ce=new R,Ae=new R,se=new R(0,1,0),Me=0,pe=0;function ye(ee,ie,ge,Z,Pe,Ee,Oe,I,S){if(ie<2)return;let $=Z?M:b,de=Z?L:p,ae=Z?T:m,Se=Z?D:v,Te=Z?600:Es,re=0;for(let K=1;K<ie;K++)re+=Math.hypot(ee[K*3]-ee[K*3-3],ee[K*3+1]-ee[K*3-2],ee[K*3+2]-ee[K*3-1]);if(re<.001)return;let oe=0,xe=null,N=null,le=0;for(let K=0;K<ie;K++){Ce.set(ee[K*3],ee[K*3+1],ee[K*3+2]);let Ie=Math.max(0,K-1),De=Math.min(ie-1,K+1);ve.set(ee[Ie*3],ee[Ie*3+1],ee[Ie*3+2]),J.set(ee[De*3],ee[De*3+1],ee[De*3+2]),X.subVectors(J,ve).normalize(),we.copy(Z?se:Ae.subVectors(Q,Ce).normalize()),be.crossVectors(X,we),be.lengthSq()<1e-8&&be.set(1,0,0),be.normalize();let Ne=1;if(K>0&&K<ie-1){Ae.set(ee[K*3]-ve.x,ee[K*3+1]-ve.y,ee[K*3+2]-ve.z).normalize();let at=Ae.cross(we).normalize();Ne=1/Math.max(.35,Math.abs(at.dot(be)))}K>0&&(oe+=Math.hypot(ee[K*3]-ee[K*3-3],ee[K*3+1]-ee[K*3-2],ee[K*3+2]-ee[K*3-1]));let We=oe;K===0&&(Ce.addScaledVector(X,-ge),We=-ge),K===ie-1&&(Ce.addScaledVector(X,ge),We=re+ge);let Re=Ce.x-be.x*ge*Ne,he=Ce.y-be.y*ge*Ne,Le=Ce.z-be.z*ge*Ne,ke=Ce.x+be.x*ge*Ne,Fe=Ce.y+be.y*ge*Ne,Ze=Ce.z+be.z*ge*Ne;if(K>0){let at=Z?pe:Me;if(at>=Te)return;let Gt=at*4,Jt=(hn,Ui,lr,cr,is,vo)=>{$[(Gt+hn)*3]=Ui,$[(Gt+hn)*3+1]=lr,$[(Gt+hn)*3+2]=cr,de.set([is,vo,re,ge],(Gt+hn)*4),ae.set([Pe,Ee[0],Ee[1],Ee[2]],(Gt+hn)*4),Se.set([Oe,I,S,0],(Gt+hn)*4)};Jt(0,xe[0],xe[1],xe[2],le,-ge),Jt(1,N[0],N[1],N[2],le,ge),Jt(2,Re,he,Le,We,-ge),Jt(3,ke,Fe,Ze,We,ge),Z?pe++:Me++}xe=[Re,he,Le],N=[ke,Fe,Ze],le=We}}let ce=new Float32Array(210);function Ge(ee,ie,ge,Z,Pe,Ee){Pe[Ee*3]=ee[0],Pe[Ee*3+1]=ee[1],Pe[Ee*3+2]=ee[2];let Oe=1<<Z;for(let I=1;I<=Oe;I++){let S=I/Oe;Pe[(Ee+I)*3]=ee[0]+(ie[0]-ee[0])*S,Pe[(Ee+I)*3+1]=ee[1]+(ie[1]-ee[1])*S,Pe[(Ee+I)*3+2]=ee[2]+(ie[2]-ee[2])*S}for(let I=Oe;I>1;I>>=1)for(let S=I/2;S<Oe;S+=I){let $=S-I/2,de=S+I/2,ae=Math.hypot(Pe[(Ee+de)*3]-Pe[(Ee+$)*3],Pe[(Ee+de)*3+1]-Pe[(Ee+$)*3+1],Pe[(Ee+de)*3+2]-Pe[(Ee+$)*3+2]);for(let Se=0;Se<3;Se++)Pe[(Ee+S)*3+Se]=(Pe[(Ee+$)*3+Se]+Pe[(Ee+de)*3+Se])/2+(Math.random()*2-1)*ae*ge*(Se===1?.5:1)}return Oe+1}function ze(ee){let ie=[ee.a[0],ee.a[2],ee.a[1]],ge=[ee.b[0],ee.b[2],ee.b[1]],Z=Math.hypot(ge[0]-ie[0],ge[1]-ie[1],ge[2]-ie[2]);if(Z<.5)return;let Pe=Z>60?5:Z>25?4:Z>8?3:2,Ee=Ge(ie,ge,.34,Pe,ce,0),Oe=ee.w||1,I=ee.c,S=ee.a2==null?1:ee.a2;ye(ce,Ee,2.2+Oe*1.9,!1,ih.bolt,I,S,0,ee.seed||0);let $=Math.random()<(ee.fork==null?.6:ee.fork)*Math.min(1,Z/30)?1+(Math.random()<.4?1:0):0;for(let de=0;de<$;de++){let ae=1+Math.floor(Math.random()*(Ee-2)),Se=[ce[ae*3],ce[ae*3+1],ce[ae*3+2]],Te=Z*(.2+Math.random()*.25),re=ge[0]-ie[0],oe=ge[2]-ie[2],xe=Math.atan2(oe,re)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6),N=[Se[0]+Math.cos(xe)*Te,Math.max(.3,Se[1]+(Math.random()-.5)*Te*.4),Se[2]+Math.sin(xe)*Te],le=new Float32Array(60),K=Ge(Se,N,.38,Math.max(2,Pe-2),le,0);ye(le,K,1.6+Oe*1.2,!1,ih.bolt,I,S*.7,0,(ee.seed||0)+de+1)}}let Qe=new Float32Array(192);function $e(ee,ie){Me=0,pe=0,Q.setFromMatrixPosition(t.matrixWorld);let ge=0,Z=0,Pe=ee&&ee.q,Ee=ee&&ee.nq||0,[Oe,I,S,$]=l.map(xe=>xe.array),[de,ae,Se,Te]=d.map(xe=>xe.array);for(let xe=0;xe<Ee;xe++){let N=xe*iS,le=Pe[N+8]>19.5;if(le?Z>=sh:ge>=sh)continue;let K=(le?Z++:ge++)*4,Ie=le?de:Oe,De=le?ae:I,Ne=le?Se:S,We=le?Te:$;Ie[K]=Pe[N],Ie[K+1]=Pe[N+2]+(le?.12:0),Ie[K+2]=Pe[N+1],Ie[K+3]=Pe[N+3],De[K]=Pe[N+4],De[K+1]=Pe[N+5],De[K+2]=Pe[N+6],De[K+3]=Pe[N+7],Ne[K]=Pe[N+8],Ne[K+1]=Pe[N+9],Ne[K+2]=Pe[N+10],Ne[K+3]=Pe[N+11],We[K]=Pe[N+12],We[K+1]=Pe[N+14],We[K+2]=Pe[N+13],We[K+3]=Pe[N+15]}for(let[xe,N,le]of[[l,ge,o],[d,Z,f.geometry]])if(le.instanceCount=N,N)for(let K of xe)K.clearUpdateRanges(),K.addUpdateRange(0,N*4),K.needsUpdate=!0;u.visible=ge>0,f.visible=Z>0;for(let xe of ee&&ee.rb||[]){let N=xe.pts.length/3|0,le=0;for(let K=0;K<N&&le<64;K++){let Ie=xe.pts[K*3],De=xe.pts[K*3+2]+(xe.k===ih.spill?.14:0),Ne=xe.pts[K*3+1];le&&Math.abs(Ie-Qe[le*3-3])+Math.abs(De-Qe[le*3-2])+Math.abs(Ne-Qe[le*3-1])<.05||(Qe[le*3]=Ie,Qe[le*3+1]=De,Qe[le*3+2]=Ne,le++)}ye(Qe,le,xe.w,xe.k===ih.spill,xe.k,xe.c,xe.a==null?1:xe.a,xe.heat||0,xe.seed||0)}for(let xe of ee&&ee.bolts||[])ze(xe);for(let[xe,N,le,K]of[[_,Me,g,A],[U,pe,y,F]])if(le.setDrawRange(0,N*6),K.visible=N>0,N)for(let Ie of xe)Ie.clearUpdateRanges(),Ie.addUpdateRange(0,N*4*Ie.itemSize),Ie.needsUpdate=!0;let re=ee&&ee.lq,oe=ee?Math.min(kg,ee.nl||0):0;if(Y.visible=oe>0,oe){let[xe,N]=k.map(Le=>Le.array),le=1/0,K=1/0,Ie=-1/0,De=-1/0;for(let Le=0;Le<oe;Le++){let ke=Le*sS,Fe=Le*4,Ze=re[ke+2],at=re[ke+3]>.5?2.2:1.6;xe[Fe]=re[ke],xe[Fe+1]=re[ke+1],xe[Fe+2]=Ze,xe[Fe+3]=re[ke+3],N[Fe]=re[ke+4],N[Fe+1]=re[ke+5],N[Fe+2]=re[ke+6],N[Fe+3]=re[ke+7],le=Math.min(le,re[ke]-Ze*at),Ie=Math.max(Ie,re[ke]+Ze*at),K=Math.min(K,re[ke+1]-Ze*at),De=Math.max(De,re[ke+1]+Ze*at)}W.instanceCount=oe;for(let Le of k)Le.clearUpdateRanges(),Le.addUpdateRange(0,oe*4),Le.needsUpdate=!0;q.value.set(ie.x,ie.y,ie.w,ie.h);let Ne=Math.round(z(ie.w/1.25,64,512)),We=Math.round(z(ie.h/1.25,64,1024));(O.width!==Ne||O.height!==We)&&O.setSize(Ne,We);let Re=i.getRenderTarget(),he=i.autoClear;i.setRenderTarget(O),i.autoClear=!0,i.render(ne,t),i.setRenderTarget(Re),i.autoClear=he,j.value.set(Math.max(ie.x,le),Math.max(ie.y,K),Math.min(ie.x+ie.w,Ie)-Math.max(ie.x,le),Math.min(ie.y+ie.h,De)-Math.max(ie.y,K)),(j.value.z<=0||j.value.w<=0)&&(Y.visible=!1)}return{quads:ge,flats:Z,ribbons:Me,spill:pe,liquids:oe}}let z=(ee,ie,ge)=>ee<ie?ie:ee>ge?ge:ee;async function P(ee){for(let ie of r.children)ie.visible=!0;o.instanceCount=1,f.geometry.instanceCount=1,W.instanceCount=1,g.setDrawRange(0,6),y.setDrawRange(0,6);try{i.compile(ne,t),await i.compileAsync(r,t,e);let ie=i.getRenderTarget();i.setRenderTarget(O),i.render(ne,t),i.setRenderTarget(ie),ee&&await ee()}catch{}o.instanceCount=0,f.geometry.instanceCount=0,W.instanceCount=0,g.setDrawRange(0,0),y.setDrawRange(0,0);for(let ie of r.children)ie.visible=!1}return{draw:$e,warm:P,group:r,half:E}}var Nt={duty:.56,lift:8,reach:19,ease:9,pace:[1.9,1.85,70],spring:13,turn:11,tilt:15},zg=[[0,66,7],[-9,57,9],[9,57,9],[-19,50,13],[19,50,13],[-12,36,6],[12,36,6],[0,22,5],[-14,14,6],[14,14,6],[0,-2,5],[-14,-14,6],[14,-14,6],[-30,42,13],[30,42,13],[-33,5,13],[33,5,13],[-36,-26,15],[32,-24,15]],Gg=[[0,-34,2],[-21,-52,5],[21,-52,5],[0,-58,0],[0,-84,9]],pS=[[0,33,-15],[-6,33,-15],[6,33,-15],[-12,31,-14],[12,31,-14],[-13,17,-12],[13,17,-12]],mS=[[0,-4],[0,-4],[1,0],[1,0],[0,3],[-3,9.5]],gS=9,bS=1/60,Vg=i=>i-Math.round(i/(2*Math.PI))*2*Math.PI,Ci=(i,e,t)=>Math.min(t,Math.max(e,i)),Mn=Array.from({length:12},()=>new Je),zr=Array.from({length:8},()=>new R),rh=new mn,kr=new Je,Zd=new Je,ah=new It,lR=new It,xS=new R,vS=new R,Ln=new R,oh=new R,Ka=new R,Hg=new R,yS=new R;function Wg(i,e,t,n){let s=Math.atan2(t.y-e.y,t.x-e.x),r=Math.cos(s),a=Math.sin(s),o=n.H.set(e.x+i.coxa*Math.cos(i.tilt)*r,e.y+i.coxa*Math.cos(i.tilt)*a,e.z+i.coxa*Math.sin(i.tilt)),l=(t.x-o.x)*r+(t.y-o.y)*a,c=t.z-o.z,u=Math.min(Math.max(Math.hypot(l,c),Math.abs(i.femur-i.tibia)+.01),i.femur+i.tibia-.01),h=Math.atan2(c,l)+Math.acos(Math.max(-1,Math.min(1,(i.femur*i.femur+u*u-i.tibia*i.tibia)/(2*i.femur*u)))),f=n.K.set(o.x+i.femur*Math.cos(h)*r,o.y+i.femur*Math.cos(h)*a,o.z+i.femur*Math.sin(h));return n.psi=s,n.a0=i.tilt,n.a1=h,n.a2=Math.atan2(t.z-f.z,(t.x-f.x)*r+(t.y-f.y)*a),n}function Ya(i,e,t,n){return Mn[11].makeRotationY(-n),i.makeRotationZ(t).multiply(Mn[11]).setPosition(e.x,e.y,e.z)}function Br(i,e){return zr[5].set(e[0],e[1],e[2]).applyMatrix4(i.setPosition(0,0,0)),i.setPosition(e[0]-zr[5].x,e[1]-zr[5].y,e[2]-zr[5].z)}function _S(i){if(i.rest)return i;let e={H:new R,K:new R};return i.rest=i.legs.map(t=>{let n={coxa:t.coxa??i.coxa,tilt:t.tilt??i.tilt,femur:t.femur??i.femur,tibia:t.tibia??i.tibia},s=new R(...t.socket),r=new R(...t.foot),a=Wg(n,s,r,e),o=[Ya(new Je,s,a.psi,a.a0),Ya(new Je,a.H,a.psi,a.a1),Ya(new Je,a.K,a.psi,a.a2)].map(c=>c.invert()),l=t.side==="R"?1:0;return{P:n,S:s,F:r,inv:o,sx:l?1:-1,pair:t.pair,off:(t.pair+l)%2*.5+(2-t.pair)*.012,k:i.legs.indexOf(t)}}),i.rest.forEach(t=>{t.near=i.rest.filter(n=>n!==t&&(n.pair===t.pair||n.sx===t.sx&&Math.abs(n.pair-t.pair)===1)).map(n=>n.k)}),i.lift=i.gait&&i.gait.lift||Nt.lift,i.reach=i.gait&&i.gait.reach||Nt.reach,i}function $d(i,e,t,n,s,r){let a=e+"V",o=e+"T",l=e+"U";if(i[o]==null){i[e]=i[o]=t,i[a]=i[l]=0;return}if(!(n>0)){t!==i[o]&&(i[o]=t);return}let c=(t-i[o])/n;Math.abs(c)>r&&(c=i[l]);let u=i[e]-(t-c*n),h=i[a]-c+s*u,f=Math.exp(-s*n);i[e]=t+(u+h*n)*f,i[a]=c+(i[a]-c-s*h*n)*f,i[o]=t,i[l]=c}function Pl(i,e,t,n,s){let r=e+"V";if(i[e]==null){i[e]=t,i[r]=0;return}let a=i[e]-t,o=i[r]+s*a,l=Math.exp(-s*n);i[e]=t+(a+o*n)*l,i[r]=(i[r]-s*o*n)*l}function qg({time:i,setBone:e,rig:t,ground:n}){let s=h=>({t:null,ph:0,w:0,air:0,eat:0,nod:0,hy:0,roll:0,lunge:0,sa:0,sav:0,go:0,dip:0,dipV:0,up:0,vz:0,sol:{H:new R,K:new R},foot:h.rest.map(f=>f.F.clone()),tips:h.rest.map(()=>new R),down:h.rest.map(()=>!0),at:h.rest.map(()=>new R),from:h.rest.map(()=>new R),to:h.rest.map(()=>new R),sw:h.rest.map(()=>!1),q:h.rest.map(()=>0),base:0}),r=(h,f,d)=>Math.max(d,n.at(h,f)),a=(h,f,d)=>Math.max(d,n.soft(h,f));function o(h,f,d,g,b,p,m,v){for(let _=0;_<7;_++){let x=_*.13,w=f.x+(g.x-f.x)*x,A=f.y+(g.y-f.y)*x*.3,y=f.z+(g.z-f.z)*x,M=-7,L=null;if(A-M*d.y<r(w-M*d.x,y-M*d.z,b))L=M;else for(let T=M+1.5;T<=9;T+=1.5)if(A-T*d.y<r(w-T*d.x,y-T*d.z,b)){let D=T-1.5,U=T;for(let F=0;F<4;F++){let E=(D+U)/2;A-E*d.y<r(w-E*d.x,y-E*d.z,b)?U=E:D=E}L=U;break}if(L!=null){h.set(w-L*d.x,A-L*d.y,y-L*d.z);let T=r(h.x,h.z,b);if((L===M||h.y<T&&T-h.y<1.2)&&(h.y=T),_===6||h.distanceTo(f)<13&&c(p,yS.set(h.x-m,h.y,h.z-v))<1)return!0}}return h.set(f.x,r(f.x,f.z,b),f.z),!1}function l(h,f,d,g,b,p){let m=g.sc?g.sc[2]:g.s||1,v=g.z||0,_=!!d.air&&v>0,x=f.fxT!=null&&Math.hypot(g.x-f.fxT,g.y-f.fyT)>45&&!(b>0&&Math.hypot(g.x-f.fxT,g.y-f.fyT)/b<160);if(f.fxT==null||x||d.snap){for(let Ae of["fx","fy","yaw","z","pit","rol","tip"])f[Ae]=f[Ae+"T"]=null;f.far=!0}let w=g.yaw||0;f.yawT!=null&&(w=f.yawT+Vg(w-f.yawT)),d.air?(f.fx=f.fxT=g.x,f.fy=f.fyT=g.y,f.yaw=f.yawT=w,f.fxV=f.fyV=f.yawV=f.fxU=f.fyU=f.yawU=0):($d(f,"fx",g.x,b,Nt.spring,190),$d(f,"fy",g.y,b,Nt.spring,190),$d(f,"yaw",w,b,Nt.turn,9));let A=f.fx,y=f.fy,M=Math.cos(f.yaw),L=Math.sin(f.yaw),T=46*m,D=34*m,U=34*m,F=Math.max(.35,Math.cos(f.pit||0)),E=Ci((f.fxV||0)*L-(f.fyV||0)*M,0,80)*.08,O=!_&&n.any,W=(Ae,se)=>O?a(A+L*Ae+M*se,y-M*Ae+L*se,v):v,k=W(0,0),q=Ae=>Math.max(Ae,k-gS),B=q(W(T*F+E,0)),H=q(W(-D*F,0)),ne=q(W(0,-U)),G=q(W(0,U)),j=O?Math.max(H+(B-H)*D/(T+D),k*.8+.1*(ne+G)):v;Pl(f,"pit",O?Math.asin(Ci((B-H)/(T+D),-.86,.86)):0,b,Nt.tilt),Pl(f,"rol",O?Math.asin(Ci((ne-G)/(2*U),-.34,.34)):0,b,Nt.tilt);let V=f.z;f.z==null||_||v>0&&d.air?(f.z=j,f.zV=0,f.fall=!1):f.fall||j<f.z-5?(f.fall=!0,f.zV=Math.min(0,f.zV)-620*b,f.z+=f.zV*b,f.z<=j+.2&&(f.z=j,f.fall=!1,f.dipV-=Math.min(70,-f.zV*.45),f.zV=0)):Pl(f,"z",j,b,Nt.tilt),f.dipV+=(-260*f.dip-20*f.dipV)*b,f.dip+=f.dipV*b;let Y=0,Q=f.sac||1,ve=9.5*Math.max(0,f.lunge),J=Ae=>ah.setFromEuler(rh.set(Ae,-f.yaw,-f.rol,"YXZ")),X=(Ae,se,Me)=>(Ln.set(Ae[0]*m*se,Ae[2]*m,-(p.ped[1]*(1-se)+(Ae[1]+(Ae[1]>50?ve:0))*se)*m).applyQuaternion(ah),r(A+Ln.x,y+Ln.z,v)-(f.z+Me+Ln.y));if(O){J(f.pit);let Ae=0,se=0;for(let Me of zg)Me[1]>40&&(Ae=Math.max(Ae,X(Me,1,0)));for(let Me of Gg)se=Math.max(se,X(Me,Q,0));Pl(f,"tip",Ci((Math.min(Ae,22)-Math.min(se,22))/(95*m),-.45,.6),b,Nt.tilt*1.3)}else Pl(f,"tip",0,b,Nt.tilt);if(J(Ci(f.pit+f.tip,-.75,1.12)),O){for(let Ae of zg)Y=Math.max(Y,X(Ae,1,0));for(let Ae of Gg)Y=Math.max(Y,X(Ae,Q,0));Y=Math.min(Y,24)}f.up=d.snap||f.far?Y:Y>f.up?f.up+(Y-f.up)*(1-Math.exp(-b*45)):f.up+(Y-f.up)*(1-Math.exp(-b*9)),f.up<Y-1&&(f.up=Y-1);let be=h.hold,we=d.jit||[0,0];be.position.set(A+we[0],f.z+f.up+f.dip,y+we[1]),be.quaternion.copy(ah),g.sc?be.scale.set(g.sc[0],g.sc[1],g.sc[2]):be.scale.setScalar(m),kr.compose(be.position,be.quaternion,be.scale).multiply(Mn[10].set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)),Zd.copy(kr).invert();let Ce=d.nod||0;if(O){let Ae=f.eat,se=.1*Ae+.17*Math.max(0,f.lunge),Me=p.neck,pe=-.75;for(let ye=-.75;ye<.76;ye+=.125){let ce=ye+se,Ge=Me[1]+33*Math.cos(ce)-15*Math.sin(ce)+ve,ze=Me[2]-15*Math.cos(ce)-33*Math.sin(ce),Qe=!1;for(let $e=-11;$e<12&&!Qe;$e+=5.5)Ln.set($e,Ge,ze).applyMatrix4(kr),Qe=r(Ln.x,Ln.z,v)>Ln.y;if(Qe)break;pe=ye}Ce=Ae>.05&&pe<.7?pe+.06:Math.min(Ce,pe)}return f.nodT=Ce,f.base=v,f.s=m,f.ground=j,V}let c=(h,f)=>{Ka.copy(f).applyMatrix4(Zd);let d=Math.hypot(Ka.x-h.S.x,Ka.y-h.S.y)-h.P.coxa*Math.cos(h.P.tilt);return Math.hypot(d,Ka.z-h.S.z)/(h.P.femur+h.P.tibia)};function u(h,f,d,g){let b=h.s,p=h.base,m=xS.set(0,1,0).applyQuaternion(ah),v=h.fxV||0,_=h.fyV||0,x=Math.hypot(v,_),w=Math.abs(h.yawV||0)*9,A=x+w+Math.abs(h.zV||0)*.4,y=A>5,M=Nt.pace[0]+Nt.pace[1]*Math.min(1.25,A/Nt.pace[2]),L=y?M*d:0;h.ph=(h.ph+L)%1,h.go+=((y?1:0)-h.go)*(1-Math.exp(-d*12)),h.pace=M;let T=h.eat,D=x>.1?Math.min(x/M,25):0,U=-1,F=0;g.rest.forEach((E,O)=>{let W=mS[O],k=h.go,q=oh.set(E.F.x+E.sx*(W[0]*k+3*T),E.F.y+W[1]*k+(E.pair===0?6*T:0),0).applyMatrix4(kr),B=((h.ph-E.off)%1+1)%1,H=h.at[O],ne=q.x,G=q.z;if(h.far){h.sw[O]=!1,Ka.copy(E.S).applyMatrix4(kr),o(H,q.addScaledVector(vS.set(v,0,_),x>.1?D/x*(B<Nt.duty?Nt.duty/2-B:0):0),m,Hg.copy(Ka),p,E,q.x-ne,q.z-G);return}let j=r(H.x,H.z,p),V=!h.sw[O]&&H.y>j+5;!h.sw[O]&&H.y>j?H.y=Math.max(j,H.y-70*d):!h.sw[O]&&j>H.y+.5&&j<H.y+4&&(H.y=j);let Y=H.distanceTo(q),Q=Y>(h.fall?4:9.5)||!h.sw[O]&&c(E,H)>1.005-.1*Math.min(1,Math.abs(h.yawV||0)/3),ve=y&&(B>=Nt.duty&&B<Nt.duty+2*L||Q&&B>Nt.duty-.12&&B<Nt.duty);if(h.sw[O]||(ve||V||Q&&(h.fall||E.near.every(J=>!h.sw[J])||(Y>13||c(E,H)>1.08)&&h.sw.filter(Boolean).length<(h.eat>.3||h.zV>8?4:3))?(h.sw[O]=!0,h.q[O]=ve?Ci((B-Nt.duty)/(1-Nt.duty),0,.5):0,h.own=h.own||[],h.own[O]=!ve,h.from[O].copy(H),h.to[O].copy(H)):!y&&Y>1.4&&Y>F&&E.near.every(J=>!h.sw[J])&&(U=O,F=Y)),h.sw[O]){h.q[O]+=y&&!h.own[O]?L/(1-Nt.duty):d*(h.fall||h.eat>.3?8:6);let J=Math.min(1,h.q[O]),X=y?(1-J)*(h.own[O]?.15:(1-Nt.duty)/M)+Nt.duty/2/M:0,be=Ci((h.yawV||0)*X,-.55,.55),we=q.x-h.fx,Ce=q.z-h.fy;Ln.set(q.x+v*X-Ce*be,q.y,q.z+_*X+we*be),o(oh,Ln,m,Hg.copy(E.S).applyMatrix4(kr),p,E,Ln.x-ne,Ln.z-G),(J<.85||oh.distanceTo(h.to[O])>6)&&h.to[O].lerp(oh,J<.05?1:1-Math.exp(-d*28));let Ae=J*J*(3-2*J),se=Math.sin(Math.PI*J),Me=h.to[O],pe=h.from[O],ye=Nt.lift*b*Math.pow(se,.85)+.12*Math.abs(Me.y-pe.y)*se;H.lerpVectors(pe,Me,Ae).addScaledVector(m,ye);let ce=r(H.x,H.z,p);if(H.y<ce+.6*se&&(H.y=ce+.6*se),J>=1){h.sw[O]=!1,H.copy(Me);let Ge=r(H.x,H.z,p);H.y<Ge&&(H.y=Ge)}}else if(h.eat>.05&&c(E,H)>1.1){H.lerp(Ln.set(ne,H.y,G),1-Math.exp(-d*16));let J=r(H.x,H.z,p);H.y=J>H.y?J:Math.max(J,H.y-90*d)}h.down[O]=!h.sw[O]}),U>=0&&(h.sw[U]=!0,h.q[U]=0,h.own=h.own||[],h.own[U]=!0,h.from[U].copy(h.at[U]),h.to[U].copy(h.at[U])),h.far=!1}return function(f,d,g){let b=_S(t()),p=f.bones,m=d.time!=null?d.time:i.value,v=d.clock!=null?d.clock:m,_=d.seed||0,x=f.cs||(f.cs=s(b)),w=x.t==null?0:Ci(v-x.t,0,.1);v-x.t>.45&&(x.fxT=null),x.t=v;let A=!g||!!d.snap,y=d.snap?1:1-Math.exp(-w*Nt.ease),M=d.walk!=null&&!d.air;x.w+=((M?1:0)-x.w)*y,x.air+=((d.air?1:0)-x.air)*(d.snap?1:1-Math.exp(-w*16));let L=(d.chew||0)>0||(d.nod||0)>.2;if(x.eat+=((L?1:0)-x.eat)*y,x.hy+=((d.yaw||0)-x.hy)*y,x.roll+=((d.roll||0)-x.roll)*y,x.lunge+=((d.lunge||0)-x.lunge)*(d.snap?1:1-Math.exp(-w*34)),A)x.ph=d.walk||0,x.go=x.w,g&&(f.hold.rotation.y=-(g.yaw||0));else{x.air>.5&&!d.air&&(x.far=!0);let pe=Math.max(1,Math.ceil(w/bS-.01)),ye=x.was,ce=ye&&!d.air&&!x.far&&Math.hypot(g.x-ye.x,g.y-ye.y)<45?ye:null;for(let Ge=1;Ge<=pe;Ge++){let ze=Ge/pe,Qe=Ge<pe&&ce?Object.assign(x.mid||(x.mid={}),g,{x:ce.x+(g.x-ce.x)*ze,y:ce.y+(g.y-ce.y)*ze,yaw:ce.yaw+Vg((g.yaw||0)-ce.yaw)*ze}):g;l(f,x,d,Qe,w/pe,b),u(x,d,w/pe,b)}x.was=Object.assign(ye||{},{x:g.x,y:g.y,yaw:g.yaw||0})}{let pe=A?d.nod||0:x.nodT||0;x.nod+=(pe-x.nod)*(d.snap?1:1-Math.exp(-w*(pe<x.nod?34:12))),!A&&n.any&&x.nod>pe+.07&&(x.nod=pe+.07)}let T=x.go*(1-x.air),D=x.air,U=x.eat,F=x.ph*2*Math.PI,E=m,O=x.lunge,W=Ci(((d.swell||1)-1)/.85,0,1),k=Math.sin(E*(2.1+2.6*W)+_*3.7),q=T*(.55*Math.cos(2*F+.4)-3.4)+(1-T)*.35*k+D*2.5*Math.sin(v*9+_),B=Br(Mn[0].makeRotationFromEuler(rh.set(-.1*U-.05*O+T*.012*Math.sin(2*F),T*.035*Math.sin(F)+D*.12*Math.sin(v*7+_),T*.032*Math.sin(F+1.2),"ZXY")),b.body);B.elements[12]+=T*1.1*Math.sin(F+.5),B.elements[13]+=5*O,B.elements[14]+=q-1.5*U,e(p,"body",B);let H=Ci(.06*(x.yawV||0),-.35,.35)*(1-D),ne=Mn[1],G=()=>{ne.copy(B).multiply(Br(Mn[2].makeRotationFromEuler(rh.set(-x.nod-.12*O,-x.roll,-x.hy-H-T*.03*Math.sin(F+1.2),"ZXY")),b.neck)),O&&ne.multiply(Mn[2].makeTranslation(0,4.5*O,-1.5*O))};if(G(),!A&&!d.air&&n.any&&w>0)for(let pe=0,ye=b.neck;pe<4;pe++){let ce=0;for(let[Ge,ze,Qe]of pS)Ln.set(ye[0]+Ge,ye[1]+ze,ye[2]+Qe).applyMatrix4(ne).applyMatrix4(kr),ce=Math.max(ce,r(Ln.x,Ln.z,x.base)-Ln.y);if(ce<1)break;x.nod=Math.max(-.9,x.nod-Math.min(.2,(ce-.8)/(36*x.s))),G()}e(p,"head",ne);let j=Math.max(d.chew||0,.7*Math.pow(Math.max(0,Math.sin(v*2.3+_*5.1)),14));for(let[pe,ye]of[["JL",-1],["JR",1]]){let ce=b.jaw,Ge=ye*(.3*j-.12);e(p,pe,Mn[3].copy(ne).multiply(Br(Mn[4].makeRotationZ(Ge),[ye*ce[0],ce[1],ce[2]])))}if(!A&&w>0){let pe=Ci(.085*(x.yawV||0),-.4,.4)*(1-D);for(let ye=0,ce=Math.ceil(w/.009),Ge=w/ce;ye<ce;ye++)x.sav+=(110*(pe-x.sa)-11*x.sav)*Ge,x.sa+=x.sav*Ge}let V=x.sa+T*-.05*Math.sin(F-.7)+(1-T)*.025*Math.sin(v*1.1+_)+D*.15*Math.sin(v*6+_+1),Y=Mn[5].copy(B).multiply(Br(Mn[6].makeRotationFromEuler(rh.set(T*.02*Math.cos(2*F-.8)-.04*W+.08*U,0,V,"ZXY")),b.ped)),Q=(1+(b.grow??1)*((d.swell||1)-1))*(1+(.012+.02*W)*k),ve=1+.85*(Q-1);e(p,"sac",Mn[7].copy(Y).multiply(Br(Mn[8].makeScale(Q,Q,ve),b.ped))),x.sac=Q;let J=Math.pow(Q,.88),X=Math.pow(Q,.45),be=Math.pow(ve,.75);for(let pe of b.plates){let ye=pe.c,ce=b.ped[0]+(ye[0]-b.ped[0])*Q,Ge=b.ped[1]+(ye[1]-b.ped[1])*Q,ze=b.ped[2]+(ye[2]-b.ped[2])*ve;Mn[9].makeScale(J,X,be).setPosition(ce-J*ye[0],Ge-X*ye[1],ze-be*ye[2]),e(p,pe.bone,Mn[10].copy(Y).multiply(Mn[9]))}let we=zr[0],Ce=zr[1],Ae=zr[2],se=x.sol,Me=Math.min(b.reach,(d.stride||60)*.28);b.rest.forEach((pe,ye)=>{let ce=pe.F,Ge=pe.pair===0?1:0,ze=v*16+ye*1.9+_;if(A){let z=((x.ph-pe.off)%1+1)%1,P=(z-Nt.duty)/(1-Nt.duty),ee=x.w;Ce.set(ce.x+pe.sx*U*(Ge?5:2),ce.y+U*(Ge?7:-1),0),z<Nt.duty?Ce.y+=ee*Me*(1-2*z/Nt.duty):(Ce.y-=ee*Me*Math.cos(Math.PI*P),Ce.z+=ee*b.lift*Math.pow(Math.sin(Math.PI*P),.8)),x.down[ye]=z<Nt.duty}else Ce.copy(x.at[ye]).applyMatrix4(Zd);D>.001&&Ce.lerp(Ae.set(ce.x-pe.sx*10,ce.y+8*Math.sin(ze),8+6*Math.cos(ze)),D),x.foot[ye].copy(Ce),D>=.5&&(x.down[ye]=!1),we.copy(pe.S).applyMatrix4(B),Wg(pe.P,we,Ce,se);let Qe=b.legs[ye].bones;e(p,Qe[0],Ya(Mn[3],we,se.psi,se.a0).multiply(pe.inv[0])),e(p,Qe[1],Ya(Mn[3],se.H,se.psi,se.a1).multiply(pe.inv[1])),e(p,Qe[2],Ya(Mn[3],se.K,se.psi,se.a2).multiply(pe.inv[2]));let $e=Math.cos(se.a2);x.tips[ye].set(se.K.x+pe.P.tibia*$e*Math.cos(se.psi),se.K.y+pe.P.tibia*$e*Math.sin(se.psi),se.K.z+pe.P.tibia*Math.sin(se.a2))});for(let pe of f.mats)pe.m.userData.fill&&(pe.m.userData.fill.value=W)}}var Ja=24,lh=3,jg=.15,Qd=.9,Kg=(i,e)=>.62*Math.sin(47*i+1.4*Math.sin(39*e))*Math.sin(51*e+1.7*Math.sin(33*i))+.38*Math.sin(121*i+2*Math.sin(87*e))*Math.sin(133*e+1.1),MS=`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`,Xg=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},wS=(i,e,t)=>Math.min(1,Math.max(0,2*i-.5+.5*Math.sin(17*e+2*Math.sin(9*t))*Math.sin(21*t+1.3*Math.sin(14*e))+.12*Kg(e,t))),SS=`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;function AS(i,e,t,n,s){if(!e&&!t)return 0;let r=Kg(n,s),a=t>0?1-wS(t,n,s):1;for(let o=0;o<e;o++){let l=i[o],c=Math.hypot(n-l.x,s-l.y);c<l.z*lh&&(a*=(1-l.w*(1-Xg(.4,1,c/l.z+.2*r)))*(1-jg*Math.min(1,2*l.w)*(1-Xg(.2,1,c/l.z/lh+.05*r))))}return 1-a}var ch=`
#define LF_BITES ${Ja}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, how much it has been gnawed at all
${MS}${SS}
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
`,Yg=()=>({uBite:{value:Array.from({length:Ja},()=>new ct)},uWet:{value:new Array(Ja).fill(0)},uEat:{value:new ct}});function Jg(i){return i.userData.eat=Yg(),i.onBeforeCompile=function(e){Object.assign(e.uniforms,this.userData.eat),e.vertexShader=`varying vec3 vRock;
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
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`)},i.customProgramCacheKey=()=>"stone",i}function Zg(i){let e=new qs({depthPacking:Wf});return e.side=i.side,e.onBeforeCompile=t=>{Object.assign(t.uniforms,i.userData.eat),t.vertexShader=`varying vec3 vRock;
`+ch+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),t.fragmentShader=`varying vec3 vRock;
`+ch+t.fragmentShader.replace("void main() {",`void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${Qd.toFixed(2)}) discard; }`)},e.customProgramCacheKey=()=>"stone-depth",e}var $g=Yg;function Qg(i,e,t){let n=e.bites,s=n?Math.min(Ja,n.length):0,r=e.sc[0],a=e.sc[2];for(let o=0;o<s;o++){let l=n[o];i.uBite.value[o].set(l[0]/r,l[1]/a,l[2]/Math.abs(r),l[3]),i.uWet.value[o]=l[4]||0}i.uEat.value.set(s,e.melt||0,t,1)}var Zs=null;function eb(i){let e=null;if(i.traverse(m=>{m.isMesh&&!e&&(e=m)}),!e)return;let t=e.geometry.attributes.position.array,n=e.geometry.index.array,s=1/86,r=9,a=-9,o=9,l=-9,c=0;for(let m=0;m<t.length;m+=3)r=Math.min(r,t[m]),a=Math.max(a,t[m]),o=Math.min(o,t[m+2]),l=Math.max(l,t[m+2]),c=Math.max(c,t[m+1]);let u=8,h=Math.ceil((a-r)/s)+1+2*u,f=Math.ceil((l-o)/s)+1+2*u;r-=u*s,o-=u*s;let d=new Float32Array(h*f),g=(m,v,_)=>{let x=Math.round((m-r)/s)+h*Math.round((_-o)/s);v>d[x]&&(d[x]=v)};for(let m=0;m<n.length;m+=3){let v=n[m]*3,_=n[m+1]*3,x=n[m+2]*3,w=Math.max(1,Math.ceil(Math.max(Math.hypot(t[v]-t[_],t[v+2]-t[_+2]),Math.hypot(t[v]-t[x],t[v+2]-t[x+2]))/s*1.5));for(let A=0;A<=w;A++)for(let y=0;y<=w-A;y++){let M=w-A-y;g((t[v]*A+t[_]*y+t[x]*M)/w,(t[v+1]*A+t[_+1]*y+t[x+1]*M)/w,(t[v+2]*A+t[_+2]*y+t[x+2]*M)/w)}}let b=d.slice(),p=4;for(let m=0;m<2;m++)for(let[v,_]of[[1,0],[0,1]]){let x=new Float32Array(h*f);for(let w=0;w<f;w++)for(let A=0;A<h;A++){let y=0;for(let M=-p;M<=p;M++){let L=A+M*v,T=w+M*_;L>=0&&T>=0&&L<h&&T<f&&(y+=b[T*h+L])}x[w*h+A]=y/(2*p+1)}b=x}Zs={NX:h,NZ:f,x0:r,z0:o,cell:s,h:d,b,top:c}}var tb=()=>Zs?Zs.top:.339;function TS(i,e,t){let n=Zs,s=(e-n.x0)/n.cell,r=(t-n.z0)/n.cell,a=Math.floor(s),o=Math.floor(r);if(a<0||o<0||a>=n.NX-1||o>=n.NZ-1)return 0;let l=s-a,c=r-o,u=o*n.NX+a;return(i[u]*(1-l)+i[u+1]*l)*(1-c)+(i[u+n.NX]*(1-l)+i[u+n.NX+1]*l)*c}function nb(){let i=[],e=0,t=(n,s,r)=>{let a=0;for(let o=0;o<e;o++){let l=i[o],c=(n-l.x)/l.sx,u=(s-l.y)/l.sz;if(Math.abs(c)>.6||Math.abs(u)>.42)continue;let h=TS(r?Zs.b:Zs.h,c,u);if(!(h<=0)){if(l.n||l.melt){let f=AS(l.B,l.n,l.melt,c,u);h=f>Qd?0:Math.min(h,Zs.top*(1-f))}a=Math.max(a,h*l.sy+l.z)}}return a};return{set(n){if(e=0,!!Zs){for(let s of n)if(s.m==="ridge"){let r=i[e]||(i[e]={B:Array.from({length:Ja},()=>new ct)});e++,r.x=s.x,r.y=s.y,r.z=s.z||0,r.sx=s.sc[0],r.sy=s.sc[1],r.sz=s.sc[2],r.melt=s.melt||0,r.n=s.bites?Math.min(Ja,s.bites.length):0;for(let a=0;a<r.n;a++){let o=s.bites[a];r.B[a].set(o[0]/r.sx,o[1]/r.sz,o[2]/Math.abs(r.sx),o[3])}}}},at:(n,s)=>e?t(n,s,!1):0,soft:(n,s)=>e?t(n,s,!0):0,get any(){return e>0}}}var Xt={mask:{value:null},lamp:{value:new R(-200,650,300)},board:{value:new Ue(400,800)},k:{value:.7}},ep=`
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
  vLfW = (modelMatrix * lw).xyz; }`,ib=new WeakSet;function uh(i){if(!i||!i.isMeshStandardMaterial||ib.has(i))return i;ib.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfMask:Xt.mask,uLfLamp:Xt.lamp,uLfBoard:Xt.board,uLfK:Xt.k}),n.vertexShader=`varying vec3 vLfW;
`+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+tp),n.fragmentShader=ep+n.fragmentShader.replace("#include <opaque_fragment>",`{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t+"|sunlit",i}var sb=i=>i.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(uh)}),np=1.3;mt.tonemapping_fragment.includes("lf_l")||(mt.tonemapping_fragment+=`
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${np.toFixed(2)})); }`);var Za={hemi:{sky:15923199,ground:9076856,k:.72},sun:{col:16774890,k:2.3},env:.85,exposure:1.1},ES=new R,RS=new R,CS=new R;function hh(i,e){let t=e.deg*Math.PI/180,n=Math.sin(t),s=Math.cos(t),r=e.eye,a=i.matrixWorld.makeBasis(ES.set(1,0,0),RS.set(0,n,-s),CS.set(0,s,n)).setPosition(r.x,r.z,r.y);i.matrixWorldInverse.copy(a).invert();let o=Math.hypot(r.x-e.W/2,r.y-e.H/2,r.z),l=o*.2,c=o*3,u=e.F;i.projectionMatrix.makePerspective(-l*e.cx/u,l*(e.cw-e.cx)/u,l*e.cy/u,l*(e.cy-e.ch)/u,l,c),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var rb=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var w=0,_=0;_<m.length;++_)v[w++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,w)}function l(m,v,_,x,w,A,y){var M=m.exports.sbrk,L=x+3&-4,T=M(L*w),D=M(A.length),U=new Uint8Array(m.exports.memory.buffer);U.set(A,D);var F=v(T,x,w,D,A.length);if(F==0&&y&&y(T,L,w),_.set(U.subarray(T,T+x*w)),M(T-M(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),w=h.length;w<m;++w)h[w]=d(x);for(var w=m;w<h.length;++w)h[w].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function b(m,v,_,x,w){for(var A=h[0],y=1;y<h.length;++y)h[y].pending<A.pending&&(A=h[y]);return new Promise(function(M,L){var T=new Uint8Array(_),D=++f;A.pending+=m,A.requests[D]={resolve:M,reject:L},A.object.postMessage({id:D,count:m,size:v,source:T,mode:x,filter:w},[T.buffer])})}function p(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,_,x,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,x,r.exports[c[w]])},decodeIndexBuffer:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,x)},decodeIndexSequence:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,x)},decodeGltfBuffer:function(m,v,_,x,w,A){l(r,r.exports[u[w]],m,v,_,x,r.exports[c[A]])},decodeGltfBufferAsync:function(m,v,_,x,w){return h.length>0?b(m,v,_,u[x],c[w]):a.then(function(){var A=new Uint8Array(m*v);return l(r,r.exports[u[x]],A,m,v,_,r.exports[c[w]]),A})}}})();var ip=Math.PI/180;function PS(i){let e=atob(String(i).replace(/^data:[^,]*,/,"")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var fh=null;function IS(){return fh||(fh=new Ri,fh.setMeshoptDecoder(rb)),fh}var Rs=class extends Error{};function LS(i,e=[]){let t=new Set,n=new Map,s=0,r=0,a=0,o=!1,l=0;return i.traverse(c=>{if(c.isBone&&l++,!c.isMesh)return;a++,c.isSkinnedMesh&&(o=!0);let u=c.geometry,h=u.index?u.index.count:u.attributes.position?u.attributes.position.count:0;s+=Math.floor(h/3),r+=u.attributes.position?u.attributes.position.count:0;for(let f of[].concat(c.material))if(f){t.add(f);for(let d of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){let g=f[d],b=g&&g.image;b&&!n.has(g)&&n.set(g,[b.width||0,b.height||0])}}}),{tris:s,verts:r,meshes:a,materials:t.size,textures:[...n.values()],skinned:o,bones:l,clips:e.map(c=>c.name)}}function sp(i){i.updateMatrixWorld(!0);let e=new bn,t=new bn;return i.traverse(n=>{!n.isMesh||!n.geometry.attributes.position||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),e.union(t))}),e}var DS=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap","displacementMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap","specularIntensityMap","specularColorMap","iridescenceMap","iridescenceThicknessMap","anisotropyMap","envMap"],ji=i=>i==null?"":Math.round(i*20)/20;function FS(i){return!i||!i.isMeshStandardMaterial||DS.some(e=>i[e])||i.userData.lfOwn?null:[i.type,ji(i.roughness),ji(i.metalness),i.emissive?i.emissive.getHexString():"",ji(i.emissiveIntensity),i.transparent?ji(i.opacity):1,i.side,i.alphaTest,i.depthWrite,i.flatShading,ji(i.transmission),ji(i.clearcoat),ji(i.iridescence),ji(i.sheen),ji(i.ior),ji(i.thickness)].join("|")}function NS(i,e,t,n,s){let r=i.index,a=new pt;for(let o of["position","normal","uv","color"]){let l=i.attributes[o];if(!l)continue;let c=o==="color"?3:l.itemSize,u=new Float32Array(t*c);for(let h=0;h<t;h++){let f=h%3,d=e+h+(s?f===1?1:f===2?-1:0:0),g=r?r.getX(d):d;u[h*c]=l.getX(g),c>1&&(u[h*c+1]=l.getY(g)),c>2&&(u[h*c+2]=l.getZ(g))}a.setAttribute(o,new je(u,c))}return a.applyMatrix4(n),a}function ap(i,e={}){i.updateMatrixWorld(!0);let t=new Je().copy(i.matrixWorld).invert(),n=new Set(e.moving||[]),s=u=>{for(let h=u;h&&h!==i;h=h.parent)if(n.has(h.name)||n.has(h.uuid))return!0;return!1},r=[];i.traverse(u=>{u.isMesh&&!u.isSkinnedMesh&&!u.isInstancedMesh&&!u.morphTargetInfluences&&u.geometry&&u.geometry.attributes.position&&!(e.skip&&e.skip(u))&&!s(u)&&r.push(u)});let a=new Map,o=0;for(let u of r){let h=u.geometry,f=[].concat(u.material),d=new Je().multiplyMatrices(t,u.matrixWorld),g=d.determinant()<0,b=Array.isArray(u.material)&&h.groups.length?h.groups:[{start:0,count:h.index?h.index.count:h.attributes.position.count,materialIndex:0}];o+=b.length;for(let p of b){let m=f[p.materialIndex];if(!m)continue;let v=e.colors?FS(m):null,_=(v?"c:"+v:"m:"+m.uuid)+"|"+u.castShadow+"|"+u.receiveShadow+"|"+u.renderOrder+"|"+u.visible;a.has(_)||a.set(_,{pieces:[],mats:new Set,src:new Set,colors:!!v,mesh:u,m});let x=a.get(_);x.pieces.push({x:u,gr:p,M:d,flip:g,m}),x.mats.add(m),x.src.add(u)}}let l=0,c=new Set;for(let u of a.values()){if(u.pieces.length===1&&!Array.isArray(u.pieces[0].x.material)&&u.mats.size===1){l++;continue}let h=u.pieces.map(p=>{let m=NS(p.x.geometry,Math.min(p.gr.start,1/0),Math.min(p.gr.count,(p.x.geometry.index?p.x.geometry.index.count:p.x.geometry.attributes.position.count)-p.gr.start),p.M,p.flip),v=m.attributes.position.count;if(m.attributes.normal||m.computeVertexNormals(),m.attributes.uv||m.setAttribute("uv",new je(new Float32Array(v*2),2)),u.colors){let _=m.attributes.color?m.attributes.color.array:new Float32Array(v*3).fill(1),x=p.m.color;for(let w=0;w<v;w++)_[w*3]*=x.r,_[w*3+1]*=x.g,_[w*3+2]*=x.b;m.setAttribute("color",new je(_,3))}else m.attributes.color&&!u.m.vertexColors&&m.deleteAttribute("color");return m}),f=new Set(h.flatMap(p=>Object.keys(p.attributes)));for(let p of h)for(let m of f)p.attributes[m]||p.setAttribute(m,new je(new Float32Array(p.attributes.position.count*(m==="uv"?2:3)).fill(m==="color"?1:0),m==="uv"?2:3));let d=Ig(h,!1);for(let p of h)p.dispose();if(!d){l+=u.pieces.length;continue}let g=u.m;u.colors&&(g=u.m.clone(),g.color.setRGB(1,1,1),g.vertexColors=!0,g.name="merged:"+[...u.mats].map(p=>p.name).filter(Boolean).slice(0,4).join("+"),e.keep&&e.keep(g));let b=new fe(d,g);b.castShadow=u.mesh.castShadow,b.receiveShadow=u.mesh.receiveShadow,b.renderOrder=u.mesh.renderOrder,b.visible=u.mesh.visible,b.name="merged:"+(u.mesh.name||"mesh"),i.add(b),e.keep&&e.keep(d);for(let p of u.src)c.add(p);l++}for(let u of c){let h=u.parent;if(h){for(let f of[...u.children])h.attach(f);h.remove(u),e.drop&&e.drop(u)}}return{before:o,after:l}}function US(i,e={}){let t=new rt;t.name="asset:"+(e.id||"?");let n=new rt;n.add(i),t.add(n);let s=e.rotate||[0,0,0];n.quaternion.setFromEuler(new mn(s[0]*ip,s[1]*ip,s[2]*ip,"XYZ"));let r=sp(t);if(r.isEmpty()||![r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].every(isFinite))throw new Rs(`${e.id||"model"}: has no geometry to measure (empty, or its points are not numbers)`);let a=r.getSize(new R),o=e.fit||{axis:"max",size:40},l={height:a.y,width:a.x,depth:a.z,max:Math.max(a.x,a.y,a.z)}[o.axis]||Math.max(a.x,a.y,a.z);if(!(l>1e-6))throw new Rs(`${e.id||"model"}: is flat along ${o.axis}: it can't be scaled to a ${o.axis} of ${o.size}`);let c=(o.size||40)/l;n.scale.setScalar(c),r=sp(t);let u=r.getCenter(new R),h=e.pivot||"bottom-center",f=h==="origin"?new R:new R(u.x,h==="center"?u.y:r.min.y,u.z);e.ground!==!1&&h!=="center"&&(f.y=r.min.y),n.position.sub(f);let d=e.offset||[0,0,0];n.position.add(new R(d[0],d[1],d[2])),r=sp(t);let g=r.getSize(new R);return{hold:t,size:[g.x,g.y,g.z],scale:c,native:[a.x,a.y,a.z]}}function OS(i,e){let t=i&&i.image,n=t&&(t.width||0),s=t&&(t.height||0);if(!t||Math.max(n,s)<=e||typeof document>"u")return i;let r=e/Math.max(n,s),a=document.createElement("canvas");a.width=Math.max(1,Math.round(n*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(t,0,0,a.width,a.height);let o=new Zt(a);return o.colorSpace=i.colorSpace,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.channel=i.channel,o.offset.copy(i.offset),o.repeat.copy(i.repeat),o.rotation=i.rotation,o.center.copy(i.center),o}function kS(i,e={}){let t=e.tex||1024,n=new Set;i.traverse(s=>{if(s.isMesh){s.castShadow=e.shadows!==!1,s.receiveShadow=!0,s.isSkinnedMesh&&(s.frustumCulled=!1);for(let r of[].concat(s.material))if(!(!r||n.has(r))){n.add(r);for(let a of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"])r[a]&&(r[a]=OS(r[a],t));r.map&&(r.map.colorSpace=He),r.emissiveMap&&(r.emissiveMap.colorSpace=He),e.lit&&e.lit(r)}}})}async function ab(i,e,t={}){let n=typeof e=="string"?PS(e):e instanceof ArrayBuffer?e:e&&e.buffer?e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength):null;if(!n||n.byteLength<20)throw new Rs(`${i.id||"model"}: no model data`);let s=new Uint8Array(n,0,4);if(!(s[0]===103&&s[1]===108&&s[2]===84&&s[3]===70)&&s[0]!==123)throw new Rs(`${i.id||"model"}: not a GLB or glTF file (it starts ${[...s].map(u=>u.toString(16).padStart(2,"0")).join(" ")})`);let a;try{a=await IS().parseAsync(n,t.path||"")}catch(u){throw new Rs(`${i.id||"model"}: could not be read as glTF: ${u&&u.message||u}`)}let o=a.scene||a.scenes&&a.scenes[0];if(!o)throw new Rs(`${i.id||"model"}: the file has no scene`);let l=LS(o,a.animations||[]);if(!l.meshes)throw new Rs(`${i.id||"model"}: has no meshes`);if(t.merge!==!1&&!l.skinned){let u=new Set((a.animations||[]).flatMap(h=>h.tracks.map(f=>f.name.split(".")[0])));i.anim&&i.anim.node&&o.traverse(h=>{(h.name===i.anim.node||h.name&&h.name.split(".")[0]===i.anim.node)&&u.add(h.name)}),l.drawsMerged=ap(o,{colors:!0,moving:[...u]})}kS(o,t);let c=US(o,i);return{meta:i,root:c.hold,size:c.size,scale:c.scale,stats:l,clips:a.animations||[]}}function ob(i,e={}){let t=i.stats.skinned,n=t?qa(i.root):i.root.clone(!0);n.userData.asset=i.meta.id;let s=i.meta.anim,r={obj:n,tick:null,mixer:null};if(!s||e.anim===!1)return r;if(s.clip){let a=i.clips.find(o=>o.name===s.clip);if(a){let o=new ml(n),l=o.clipAction(a);l.setLoop(s.loop===!1?qu:Xu,1/0),l.timeScale=s.speed||1,l.play(),r.mixer=o,r.tick=(c,u)=>o.update(u)}}else if(s.type){let a=n;s.node&&n.traverse(d=>{(d.name===s.node||d.name&&d.name.split(".")[0]===s.node)&&(a=a===n?d:a)});let o=s.axis||"y",l=s.speed==null?1:s.speed,c=s.amp==null?2:s.amp,u=a.position.clone(),h=a.rotation.clone(),f=[];a.traverse(d=>{if(d.isMesh)for(let g of[].concat(d.material))g&&g.emissive&&f.push([g,g.emissiveIntensity])}),s.type==="spin"?r.tick=d=>{a.rotation[o]=h[o]+d*l}:s.type==="bob"?r.tick=d=>{a.position[o]=u[o]+Math.sin(d*l*2*Math.PI)*c}:s.type==="pulse"?r.tick=d=>{let g=.55+.45*Math.sin(d*l*2*Math.PI);for(let[b,p]of f)b.emissiveIntensity=p*g}:s.type==="blink"&&(r.tick=d=>{let g=d*l%1<.5;for(let[b,p]of f)b.emissiveIntensity=g?p:p*.08})}return r}var $s=new Map,BS=4;function lb(i){if(!i||typeof Image>"u")return Promise.resolve(null);let e=i.src||i.id+"|"+String(i.img).length+String(i.img).slice(-40),t=$s.get(e);if(t)return $s.delete(e),$s.set(e,t),t;t=(i.img?Promise.resolve(i.img):new Promise((n,s)=>{let r=document.createElement("script");r.src=i.src,r.async=!0,r.onload=()=>{let a=window.LFFloorPics||{},o=a[i.id];delete a[i.id],r.remove(),o?n(o):s(new Error(i.src+" has no picture"))},r.onerror=()=>{r.remove(),s(new Error("could not load "+i.src))},document.head.appendChild(r)})).then(n=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error(i.id+": not a picture")),a.src=n})).catch(n=>(console.warn("[arena] floor:",String(n&&n.message||n)),$s.delete(e),null)),$s.set(e,t);for(let n of $s.keys()){if($s.size<=BS)break;$s.delete(n)}return t}var cb=new Map,rp=new Map;function op(i){return rp.has(i)||rp.set(i,new Promise(e=>{if(typeof Image>"u")return e(null);let t=new Image;t.onload=()=>{cb.set(i,t),e(t)},t.onerror=()=>e(null),t.src=i})),rp.get(i)}function lp(i){if(typeof Image>"u")return null;let e=cb.get(i),t=new Zt(e||document.createElement("canvas"));return t.colorSpace=He,e||op(i).then(n=>{n&&(t.image=n,t.needsUpdate=!0)}),t}var{PI:zS,cos:cp,sin:up,min:GS,max:hp,abs:VS,hypot:MR}=Math,gi=zS*2;function dh(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var dp=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function fp(i,e,t,n,s,r=1){let a=18+(s()*10|0),o=[];for(let l=0;l<a;l++){let c=l/a*gi,u=l%2?1+s()*s()*.9:.55+s()*.25;o.push([e+cp(c)*n*u,t+up(c)*n*u*r])}i.beginPath();for(let l=0;l<a;l++){let c=o[l],u=o[(l+1)%a],h=[(c[0]+u[0])/2,(c[1]+u[1])/2];l?i.quadraticCurveTo(c[0],c[1],h[0],h[1]):i.moveTo(h[0],h[1])}i.quadraticCurveTo(o[0][0],o[0][1],(o[0][0]+o[1][0])/2,(o[0][1]+o[1][1])/2),i.fill();for(let l=0;l<26;l++){let c=s()*gi,u=1+s()*s()*2.2,h=n*(.2-u*.05)*(.3+s());h>.04&&(i.beginPath(),i.arc(e+cp(c)*n*u,t+up(c)*n*u*r,h,0,gi),i.fill())}for(let l=0;l<46;l++){let c=s()*gi,u=1+s()*2.6;i.globalAlpha=.35+s()*.5,i.beginPath(),i.arc(e+cp(c)*n*u,t+up(c)*n*u*r,.06+s()*.13,0,gi),i.fill()}i.globalAlpha=1}function Il(i,e,t,n,s,r,a,o,l,c={}){let u=c.step||.22,h=Math.round(r/u),f=c.dry==null?1:c.dry,d=c.rag==null?.12:c.rag;i.lineCap="butt";let g=0;for(let b=0;b<h;b++){let p=(b+.5)/h,m=GS(p,1-p)*2,v=hp(0,1-m*3.2);if(g=g*.8+(l()-.5)*.4,l()<.02*f+v*.42*f)continue;let _=hp(0,d*(.25+g+l()*.5+v*l()*2)),x=1-hp(0,d*(.3-g+l()*.6+v*l()*3)),w=(p-.5)*r,A=M=>[e+(n-e)*M+a*w,t+(s-t)*M+o*w],y=l()<(.1+v*.5)*f?(()=>{let M=_+(x-_)*(.3+l()*.6),L=.03+l()*.14;return[[_,M],[M+L,x]]})():[[_,x]];i.lineWidth=u*(1.15+l()*.5),i.globalAlpha=.86+l()*.14;for(let[M,L]of y)if(L>M){let T=A(M),D=A(L);i.beginPath(),i.moveTo(T[0],T[1]),i.lineTo(D[0],D[1]),i.stroke()}}i.globalAlpha=1}var ph=(i,e)=>{i.fillStyle=e,i.strokeStyle=e};function $a(i,e,t,n,s,r){let a=dp(Math.round(i*t),Math.round(e*t)),o=a.getContext("2d"),l=dh(s);o.scale(a.width/i,a.height/e);let c=1.3,u=11,h=c,f=e-c,d=f-h;o.fillStyle="#17171d",o.fillRect(0,0,i,e);for(let x=0;x<500;x++)o.fillStyle=`rgba(${l()<.6?"120,122,140":"0,0,0"},${.04+l()*.12})`,o.fillRect(l()*i,h+l()*d,.3+l()*5,.12+l()*.2);o.save(),o.beginPath(),o.rect(u,h,i-u*2,d),o.clip();let g=d*1.05,b=21,p=11.5,m=Math.round((i-u*2+g)/(b+p)),v=(i-u*2+g)/m;for(let x=0;x<m;x++){let w=u-g*.45+(x+.5)*v+(l()-.5)*3,A=b*(.88+l()*.26),y=n[[0,1,2,3,1,2,3][x%7]%n.length];ph(o,y);let M=l()<.5,L=[w-g*.56,f+d*.06],T=[w+g*.56,h-d*.06],D=M?[L,T]:[T,L];Il(o,D[0][0],D[0][1],D[1][0],D[1][1],A,1,0,l,{rag:.1}),Il(o,D[0][0],D[0][1],D[1][0],D[1][1],A*.7,1,0,l,{rag:.03,dry:.25});for(let U of[-1,1])for(let F=0;F<4;F++)if(l()<.75){let E=U*(A/2+.6+l()*3.6),O=l()*.5,W=O+.2+l()*.4;o.lineWidth=.14+l()*.32,o.globalAlpha=.75,o.beginPath(),o.moveTo(L[0]+(T[0]-L[0])*O+E,L[1]+(T[1]-L[1])*O),o.lineTo(L[0]+(T[0]-L[0])*W+E,L[1]+(T[1]-L[1])*W),o.stroke()}o.globalAlpha=1;for(let U=0;U<12;U++)o.beginPath(),o.arc(w+(l()-.5)*(A+13),h+l()*d,.1+l()*l()*.55,0,gi),o.fill()}o.restore();for(let x=0;x<260;x++)o.fillStyle=`rgba(20,20,26,${.25+l()*.5})`,o.fillRect(u+l()*(i-u*2),h+l()*d,.15+l()*.9,.1+l()*.22);let _=(x,w,A,y,M)=>{let L=o.createLinearGradient(0,w,0,w+y);L.addColorStop(0,M?"#a5a8b8":"#4d4f5b"),L.addColorStop(.45,"#6b6d7b"),L.addColorStop(1,M?"#3a3b45":"#8d90a0"),o.fillStyle=L,o.fillRect(x,w,A,y)};_(0,0,i,c,!r),_(0,e-c,i,c,r);for(let[x,w]of[[0,1],[i-u,-1]]){let A=o.createLinearGradient(x,0,x+u,e);A.addColorStop(0,"#63656f"),A.addColorStop(.5,"#4b4d57"),A.addColorStop(1,"#3a3b44"),o.fillStyle=A,o.fillRect(x,0,u,e),o.strokeStyle="#8f92a2",o.lineWidth=.35,o.strokeRect(x+.4,.4,u-.8,e-.8),o.fillStyle="#0f0f14",o.fillRect(w>0?x+u-.4:x,0,.5,e);for(let y of[e*.27,e*.73])o.fillStyle="#1d1e24",o.beginPath(),o.arc(x+u/2,y,1.75,0,gi),o.fill(),o.fillStyle="#9598a8",o.beginPath(),o.arc(x+u/2,y,1.3,0,gi),o.fill(),o.fillStyle="#c9ccda",o.beginPath(),o.arc(x+u/2-.3,y-.35,.6,0,gi),o.fill();for(let y=0;y<18;y++){o.strokeStyle=`rgba(${l()<.5?"190,194,210":"15,15,20"},${.15+l()*.25})`,o.lineWidth=.12;let M=x+l()*u,L=l()*e;o.beginPath(),o.moveTo(M,L),o.lineTo(M+(l()-.5)*5,L+(l()-.5)*2),o.stroke()}}return a}function mh(i,e,t,n,s,r){let a=dp(Math.round(i*t),Math.round(e*t)),o=a.getContext("2d"),l=dh(r),c=e/2,u=3.5,h=10,f=i/h,d=f*.76;o.scale(a.width/i,a.height/e);for(let g=0;g<h;g++){let b=d*(.94+l()*.12),p=(g+.5)*f+(l()-.5)*1.6,m=p-b/2,v=p+b/2,_=u*.62,x=c+(l()-.5)*.5;ph(o,n),o.save(),o.beginPath(),o.moveTo(m+_,x-u),o.lineTo(v+_,x-u),o.lineTo(v-_,x+u),o.lineTo(m-_,x+u),o.closePath(),o.clip(),Il(o,m-_,x,v+_,x+(l()-.5)*.5,u*1.12,0,1,l,{step:.14,rag:.05,dry:1.1}),Il(o,m-_,x,v+_,x,u*.68,0,1,l,{step:.14,rag:.01,dry:.15}),o.restore();let w=[0,1,0,2,0,1,1,0,2,0][g%10];if(w){let A=m+b*(.2+l()*.6);fp(o,A,x+u*.3,1.1+l()*.8,l,.8);for(let y=0;y<w+1;y++){let M=A+(l()-.5)*3.2,L=.8+l()*l()*4.2,T=.35+l()*.4;o.lineCap="round",o.lineWidth=T,o.beginPath(),o.moveTo(M,x+u*.3),o.lineTo(M,x+u/2+L),o.stroke(),o.beginPath(),o.arc(M,x+u/2+L,T*.8,0,gi),o.fill()}}for(let A=0;A<30;A++){let y=m-3+l()*(b+6),M=(l()+l()-1)*e*.46;o.globalAlpha=.55+l()*.45,o.beginPath(),o.arc(y,x+M,.1+l()*l()*.55*(1-VS(M)/e),0,gi),o.fill()}if(o.globalAlpha=1,s&&g<h-1){ph(o,s);let A=(g+1)*f;fp(o,A,c+(l()-.5),1.15+l()*.5,l)}}return a}function gh(i,e,t,n,s,r,a){let o=dp(t,n),l=o.getContext("2d"),c=dh(a),u=r==="orm";l.scale(t/i,n/e),l.fillStyle=u?"rgb(0,112,150)":"#42454f",l.fillRect(0,0,i,e);for(let d=0;d<420;d++){let g=c(),b=c()*i,p=c()*e,m=2+c()*26;l.fillStyle=u?`rgba(0,${g<.5?78:175},150,.35)`:`rgba(${g<.4?"150,156,172":"18,19,25"},${.04+c()*.14})`,l.fillRect(b,p,.12+c()*.5,m)}for(let d=0;d<30;d++){let g=c()*i,b=c()*e,p=2+c()*7,m=l.createRadialGradient(g,b,0,g,b,p);m.addColorStop(0,u?"rgba(0,200,90,.5)":"rgba(16,15,21,.5)"),m.addColorStop(1,u?"rgba(0,200,90,0)":"rgba(16,15,21,0)"),l.fillStyle=m,l.fillRect(g-p,b-p,p*2,p*2)}let h=13,f=[2,1,0,2,3,1,2,0,1,3,2,0,1];for(let d=0;d<h;d++){let g=i*(.5+(c()+c()-1)*.36),b=(d+.15+c()*.7)*e/h,p=2.6+c()*2.7,m=1.1+c()*.9,v=s[f[d%f.length]%s.length],_=u?"rgb(0,138,0)":v,x=1+(c()*1e6|0),w=c()<.5;for(let A of[-i,0,i])for(let y of[-e,0,e]){let M=dh(x),L=g+A,T=b+y;if(L<-22||L>i+22||T<-40||T>e+40)continue;let D=p*3.4,U=l.createRadialGradient(L,T,0,L,T,D),F=u?"#008a00":v;U.addColorStop(0,F+(u?"90":"78")),U.addColorStop(1,F+"00"),l.fillStyle=U,l.fillRect(L-D,T-D,D*2,D*2),ph(l,_),fp(l,L,T,p,M,m),w&&Il(l,L-1,T-p*m*1.3,L+(M()-.5)*3,T+p*m*2.6,p*1.9,1,0,M,{rag:.4});for(let E=0;E<4;E++){let O=L+(M()-.5)*p*1.9,W=(3+M()*8)*m,k=.45+M()*.55;l.lineCap="round",l.lineWidth=k,l.beginPath(),l.moveTo(O,T),l.lineTo(O,T+W),l.stroke(),l.beginPath(),l.arc(O,T+W,k*.75,0,gi),l.fill()}}}return o}var Qa=Math.PI/180,pp={blending:vn,blendEquation:$t,blendSrc:kt,blendDst:kt,blendSrcAlpha:Lr,blendDstAlpha:kt},jn=i=>new Be().setStyle(i||"#ffffff",He),eo=i=>{let e=jn(i);return[e.r,e.g,e.b]};function vp(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var xh=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Ji=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function Xn(i,e,t){let n=jn(i),s=jn(e);return"#"+n.lerp(s,t).getHexString(He)}var mp=new Map;function Yi(i,e,t={}){if(mp.has(i))return mp.get(i);let n=e(),s=new Zt(n);return s.colorSpace=t.data?Qt:He,s.wrapS=s.wrapT=t.clamp?un:An,s.minFilter=t.clamp?gt:ln,s.magFilter=gt,s.generateMipmaps=!t.clamp,s.anisotropy=8,mp.set(i,s),s}function HS(i,e,t,n){let s=i.getImageData(0,0,e,e),r=s.data,a=vp(n);for(let o=0;o<r.length;o+=4){let l=(a()-.5)*255*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function ir(i,e,t,n,s){let r=e/t.rep,a=n==="h",o=vp(s),l=(d,g)=>a?`rgb(${g*255|0},${g*255|0},${g*255|0})`:d;i.fillStyle=l(t.base,.8),i.fillRect(0,0,e,e);let c=(d,g,b,p)=>{i.fillStyle=l(t.seam,.25);for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r-g*r/2,0,g*r,e),i.fillRect(0,m*r-g*r/2,e,g*r);if(!a&&p){i.fillStyle="rgba(255,255,255,.55)";for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r+g*r/2,0,.5*r,e),i.fillRect(0,m*r+g*r/2,e,.5*r)}},u=(d,g)=>{for(let b=0;b<=t.rep+.01;b+=d)for(let p=0;p<=t.rep+.01;p+=d)i.fillStyle=l(t.bolt||t.seam,.55),i.beginPath(),i.arc(b*r,p*r,g*r,0,7),i.fill(),i.fillStyle=l("#f4f6f8",.95),i.beginPath(),i.arc(b*r-.3*r,p*r-.3*r,g*.45*r,0,7),i.fill()},h=(d,g,b,p,m)=>{let v=t.rep/d,_=[];for(let x=0;x<d;x++)for(let w=0;w<d;w++){let A=7+(o()*3|0),y=[];for(let M=0;M<A;M++)y.push(v*b*(.8+o()*.28));_.push({cx:(w+.5+(o()-.5)*g)*v,cy:(x+.5+(o()-.5)*g)*v,k:A,rr:y,a0:o()*6.3,v:o()})}for(let x of _)for(let w of[-t.rep,0,t.rep])for(let A of[-t.rep,0,t.rep]){let y=x.cx+w,M=x.cy+A;if(!(y<-v||y>t.rep+v||M<-v||M>t.rep+v)){i.beginPath();for(let L=0;L<x.k;L++){let T=x.a0+L/x.k*Math.PI*2;i.lineTo((y+Math.cos(T)*x.rr[L])*r,(M+Math.sin(T)*x.rr[L])*r)}i.closePath(),i.fillStyle=p(x),i.fill(),m&&(i.strokeStyle=m,i.lineWidth=1.3*r,i.stroke())}}},f=n==="e";if(t.gen==="rock")i.fillStyle=f?"#fff":l(t.joint,.2),i.fillRect(0,0,e,e),h(5,.7,.56,d=>f?"#000":l(Xn(t.base,t.tint,d.v),.78+d.v*.18));else if(t.gen==="lava"){if(f?(i.fillStyle="#9a9a9a",i.fillRect(0,0,e,e)):(i.fillStyle=l(t.joint,.15),i.fillRect(0,0,e,e)),!a)for(let d=0;d<90;d++){let g=o()*e,b=o()*e,p=(3+o()*9)*r,m=i.createRadialGradient(g,b,0,g,b,p);m.addColorStop(0,f?"rgba(255,255,255,.9)":t.seam),m.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(255,192,77,0)"),i.fillStyle=m,i.fillRect(g-p,b-p,p*2,p*2)}h(4,.6,.47,d=>f?"#000":l(Xn(t.base,t.tint,d.v),.85),f?"rgba(90,90,90,.9)":a?null:"rgba(255,110,30,.45)")}else if(t.gen==="concrete"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(Xn(t.base,t.tint,o()),.8+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<6;g++){let b=o()*e,p=o()*e,m=(8+o()*22)*r,v=i.createRadialGradient(b,p,0,b,p,m);v.addColorStop(0,`rgba(60,58,52,${.05+o()*.06})`),v.addColorStop(1,"rgba(60,58,52,0)"),i.fillStyle=v,i.fillRect(b-m,p-m,m*2,m*2)}i.fillStyle=l(t.joint,.4),i.fillRect(d*r-.5*r,0,r,e),i.fillRect(0,d*r-.5*r,e,r),c(t.rep,1.4,t.seam,!1)}else if(t.gen==="marble"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(Xn(t.base,t.tint,o()),.86),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<9;g++){let b=o()*t.rep,p=o()*t.rep,m=o()*6.3,v=30+o()*60,_=b+Math.cos(m)*v,x=p+Math.sin(m)*v,w=[b+(o()-.5)*30,p+(o()-.5)*30],A=.25+o()*.7;for(let y of[-t.rep,0,t.rep])for(let M of[-t.rep,0,t.rep])i.strokeStyle=t.vein||t.seam,i.globalAlpha=.12+o()*.2,i.lineWidth=A*r,i.beginPath(),i.moveTo((b+y)*r,(p+M)*r),i.quadraticCurveTo((w[0]+y)*r,(w[1]+M)*r,(_+y)*r,(x+M)*r),i.stroke();i.globalAlpha=1}i.fillStyle=l(t.joint,.5),i.fillRect(d*r-.3*r,0,.6*r,e),i.fillRect(0,d*r-.3*r,e,.6*r),c(t.rep,.8,t.seam,!1)}else if(t.gen==="parquet"){let b=Math.round(t.rep/10);for(let p=0;p<b;p++){let m=(o()*4|0)*10;for(let v=-40;v<t.rep+40;v+=40){let _=v+m,x=o();for(let w of[0,_+40>t.rep?-t.rep:0]){if(w===0&&_>=t.rep)continue;let A=(_+w)*r,y=p*10*r,M=40*r,L=10*r;if(i.fillStyle=l(Xn(t.base,t.tint,x),.8+x*.06),i.fillRect(A,y,M,L),!a)for(let T=0;T<4;T++)i.fillStyle=`rgba(40,22,10,${.06+o()*.08})`,i.fillRect(A,y+(1+o()*8)*r,M,(.3+o()*.5)*r);i.fillStyle=l(t.joint,.3),i.fillRect(A-.35*r,y,.7*r,L)}}i.fillStyle=l(t.joint,.3),i.fillRect(0,p*10*r-.35*r,e,.7*r)}}else if(t.gen==="wainscot"){let d=e*.6;if(i.fillStyle=l(t.base,.7),i.fillRect(0,0,e,d),!a){i.fillStyle="rgba(255,225,170,.09)";for(let b=0,p=7*r;p<d;b++,p+=14*r)for(let m=0;m<e;m+=16*r){let v=m+(b%2?8*r:0),_=3.2*r;i.beginPath(),i.moveTo(v,p-_*1.4),i.lineTo(v+_,p),i.lineTo(v,p+_*1.4),i.lineTo(v-_,p),i.closePath(),i.fill()}}i.fillStyle=l(t.tint,.85),i.fillRect(0,d,e,e-d);let g=e/2;for(let b=0;b<2;b++)i.strokeStyle=l(t.seam,.4),i.lineWidth=2.2*r,i.strokeRect(b*g+g*.1,d+(e-d)*.16,g*.8,(e-d)*.58);i.fillStyle=l(t.trim||"#d4ac5c",1),i.fillRect(0,d-2.2*r,e,3.2*r),i.fillStyle=l(t.seam,.3),i.fillRect(0,e-6*r,e,6*r)}else if(t.gen==="tiles"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(Xn(t.base,t.tint,o()*.8),.82+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<14;g++){i.strokeStyle=`rgba(90,100,115,${.03+o()*.05})`,i.lineWidth=(.3+o()*.6)*r,i.beginPath();let b=o()*e,p=o()*e,m=o()*6.3,v=(4+o()*18)*r;i.moveTo(b,p),i.lineTo(b+Math.cos(m)*v,p+Math.sin(m)*v),i.stroke()}i.fillStyle=l(t.joint,.55),i.fillRect(d*r-.4*r,0,.8*r,e),i.fillRect(0,d*r-.4*r,e,.8*r),c(t.rep,1.6,t.seam,!0),u(t.rep,2.5)}else if(t.gen==="tread"){for(let g=0;g<t.rep;g+=10)for(let b=0;b<t.rep;b+=10){let p=(b+g)/10%2?.6:-.6;i.save(),i.translate((b+10/2)*r,(g+10/2)*r),i.rotate(p),i.fillStyle=l(t.joint,.45),i.beginPath(),i.ellipse(.5*r,.6*r,4.2*r,1.1*r,0,0,7),i.fill(),i.fillStyle=l(Xn(t.base,"#ffffff",.35),1),i.beginPath(),i.ellipse(0,0,4.2*r,1.1*r,0,0,7),i.fill(),i.restore()}c(t.rep,1.8,t.seam,!0),u(t.rep/2,1.8)}else if(t.gen==="hex"){let b=t.rep/7,p=t.rep/4,m=p/3,v=(_,x)=>{i.beginPath();for(let w=0;w<6;w++){let A=Math.PI/6+w*Math.PI/3;i.lineTo((_+Math.cos(A)*m*.94*(b/(Math.sqrt(3)*m)))*r,(x+Math.sin(A)*m*.94)*r)}i.closePath()};i.fillStyle=l(t.joint,.35),i.fillRect(0,0,e,e);for(let _=-1;_<=8;_++)for(let x=-1;x<=7;x++){let w=x*b+(_%2?b/2:0),A=_*p/2*1;v(w,A),i.fillStyle=l(Xn(t.base,t.tint,o()*.9),.85),i.fill()}}else if(t.gen==="panels"){for(let d=0;d<3;d++){let g=o()*(t.rep-30),b=o()*(t.rep-20);i.strokeStyle=l(t.joint,.55),i.lineWidth=.8*r,i.strokeRect(g*r,b*r,(14+o()*16)*r,(10+o()*10)*r)}i.fillStyle=l(Xn(t.base,t.tint,.5),.8),i.fillRect(t.rep/2*r,0,t.rep/2*r,t.rep/2*r),i.fillRect(0,t.rep/2*r,t.rep/2*r,t.rep/2*r),i.fillStyle=l(t.joint,.5),i.fillRect(t.rep/2*r-.4*r,0,.8*r,e),i.fillRect(0,t.rep/2*r-.4*r,e,.8*r),c(t.rep,1.8,t.seam,!0)}else if(t.gen==="wall"){i.fillStyle=l(t.seam,.3);for(let d=0;d<=t.rep;d+=t.rep/2)i.fillRect(d*r-.7*r,0,1.4*r,e);i.fillRect(0,e*.62,e,1.2*r)}n==="col"&&t.grain&&HS(i,e,t.grain,s+7)}function WS(i,e=2.2){let t=i.width,n=i.getContext("2d"),s=n.getImageData(0,0,t,t).data,r=n.createImageData(t,t),a=r.data,o=(c,u)=>s[((u+t)%t*t+(c+t)%t)*4]/255;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let h=o(u+1,c-1)+2*o(u+1,c)+o(u+1,c+1)-(o(u-1,c-1)+2*o(u-1,c)+o(u-1,c+1)),f=o(u-1,c+1)+2*o(u,c+1)+o(u+1,c+1)-(o(u-1,c-1)+2*o(u,c-1)+o(u+1,c-1)),d=-h*e,g=f*e,b=1,p=Math.hypot(d,g,b);d/=p,g/=p,b/=p;let m=(c*t+u)*4;a[m]=(d*.5+.5)*255,a[m+1]=(g*.5+.5)*255,a[m+2]=(b*.5+.5)*255,a[m+3]=255}let l=Ji(t,t);return l.getContext("2d").putImageData(r,0,0),l}function ub(i,e){let t=i.tex,n=e.tex,s="floor|"+JSON.stringify(t)+"|"+n,r=xh(s),a=Yi(s,()=>{let c=Ji(n,n);return ir(c.getContext("2d"),n,t,"col",r),c}),o=e.normals?Yi(s+"|n",()=>{let c=Math.min(512,n),u=Ji(c,c);return ir(u.getContext("2d"),c,t,"h",r),WS(u)},{data:!0}):null,l=i.glow?Yi(s+"|e",()=>{let c=Math.min(512,n),u=Ji(c,c);return ir(u.getContext("2d"),c,t,"e",r),u}):null;return{map:a,normal:o,glow:l}}function qS(i){return i?Yi("mask|"+i,()=>{let n=Ji(128,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.filter="blur(2.5px)",s.fillStyle="#fff";for(let[r,a]of[[.04,.36],[.53,.3]])for(let o=0;o<3;o++)for(let l=0;l<2;l++){let u=a/3,h=.02+l*(.21+.035),f=r+o*u,d=.42;s.beginPath(),s.moveTo((h+(f-r)*d)*128,f*256),s.lineTo((h+.21+(f-r)*d)*128,f*256),s.lineTo((h+.21+(f+u*.86-r)*d)*128,(f+u*.86)*256),s.lineTo((h+(f+u*.86-r)*d)*128,(f+u*.86)*256),s.closePath(),s.fill()}return n},{data:!0,clamp:!0}):null}function XS(i,e,t){let s=Ji(512,512),r=s.getContext("2d"),a=vp(t);r.fillStyle=e,r.strokeStyle=e,r.lineCap="round",r.lineJoin="round",r.shadowColor=e,r.shadowBlur=10;let o=(l,c,u)=>{for(let h=0;h<u;h++){let f=l+(a()-.5)*120,d=20+a()*70;r.lineWidth=5+a()*6,r.beginPath(),r.moveTo(f,c),r.lineTo(f,c+d),r.stroke(),r.beginPath(),r.arc(f,c+d,r.lineWidth*.7,0,7),r.fill()}};if(i==="splat"){r.beginPath();for(let l=0;l<=26;l++){let c=l/26*Math.PI*2,u=95+(l%2?40:0)*a()+a()*30;r.lineTo(256+Math.cos(c)*u,256+Math.sin(c)*u)}r.closePath(),r.fill();for(let l=0;l<22;l++){let c=a()*6.3,u=150+a()*90,h=4+a()*16;r.beginPath(),r.arc(256+Math.cos(c)*u,256+Math.sin(c)*u,h,0,7),r.fill()}for(let l=0;l<6;l++){let c=a()*6.3;r.lineWidth=8+a()*10,r.beginPath(),r.moveTo(256+Math.cos(c)*110,256+Math.sin(c)*110),r.lineTo(256+Math.cos(c)*(170+a()*60),256+Math.sin(c)*(170+a()*60)),r.stroke()}}else if(i==="crown")r.lineWidth=26,r.beginPath(),r.moveTo(90,330),r.lineTo(70,150),r.lineTo(180,240),r.lineTo(256,110),r.lineTo(332,240),r.lineTo(442,150),r.lineTo(422,330),r.closePath(),r.stroke(),r.lineWidth=22,r.beginPath(),r.moveTo(100,380),r.lineTo(412,380),r.stroke(),o(256,392,4);else if(i==="slashes"){for(let l=0;l<3;l++)r.lineWidth=l===2?22:42,r.beginPath(),r.moveTo(60+l*70,440),r.lineTo(300+l*70,90),r.stroke();o(160,440,3)}else if(i==="arrow")r.beginPath(),r.moveTo(256,50),r.lineTo(440,250),r.lineTo(330,250),r.lineTo(330,460),r.lineTo(182,460),r.lineTo(182,250),r.lineTo(72,250),r.closePath(),r.fill();else if(i==="hazard")r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.moveTo(256,30),r.lineTo(490,450),r.lineTo(22,450),r.closePath(),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(256,92),r.lineTo(436,418),r.lineTo(76,418),r.closePath(),r.fill(),r.fillStyle="#141a24",r.fillRect(236,180,40,150),r.beginPath(),r.arc(256,372,24,0,7),r.fill();else if(i==="trefoil"){r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,240,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.arc(256,256,220,0,7),r.fill(),r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,34,0,7),r.fill();for(let l=0;l<3;l++){let c=-Math.PI/2+l*Math.PI*2/3;r.beginPath(),r.moveTo(256+Math.cos(c-.52)*60,256+Math.sin(c-.52)*60),r.arc(256,256,190,c-.52,c+.52),r.arc(256,256,60,c+.52,c-.52,!0),r.fill()}}r.globalCompositeOperation="destination-out",r.shadowBlur=0;for(let l=0;l<900;l++)r.fillStyle=`rgba(0,0,0,${.15+a()*.5})`,r.fillRect(a()*512,a()*512,1+a()*3,1+a()*3);return s}function jS(i){let t=Math.round(i.w*8),n=Math.round(i.h*8),s=Ji(t,n),r=s.getContext("2d");r.fillStyle=i.bg||"#141a24",r.fillRect(0,0,t,n);let a=(o,l=900)=>`${l} ${o}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;if(r.textAlign="center",r.textBaseline="middle",i.art==="logo")r.strokeStyle="rgba(255,255,255,.18)",r.lineWidth=6,r.strokeRect(10,10,t-20,n-20),r.font=a(n*.56),r.lineWidth=n*.08,r.strokeStyle="#ffffff",r.fillStyle=i.col,r.strokeText("BAD CHEMISTRY",t/2,n*.54),r.fillText("BAD CHEMISTRY",t/2,n*.54);else if(i.art==="neon"){r.font=a(n*.62),r.shadowColor=i.col,r.shadowBlur=n*.18,r.fillStyle="#ffffff";for(let o=0;o<3;o++)r.fillText(i.text,t/2,n*.54);r.shadowBlur=0,r.strokeStyle=i.col,r.lineWidth=6,r.strokeRect(14,14,t-28,n-28)}else r.font=a(n*.6),r.fillStyle=i.col,r.fillText(i.text||i.name||"",t/2,n*.54);return s}function bh(i,e,t,n,s,r){let a=new pt,o=[[i,t],[e,t],[e,n],[i,n]];return a.setAttribute("position",new je(new Float32Array(o.flatMap(([l,c])=>[l,s,c])),3)),a.setAttribute("normal",new je(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),a.setAttribute("uv",new je(new Float32Array(o.flatMap(([l,c])=>r(l,c))),2)),a.setIndex([0,3,1,1,3,2]),a}function Gr(i,e,t,n,s,r,a){let o=new fe(new wt(e-i,r-s,n-t),a);return o.position.set((i+e)/2,(s+r)/2,(t+n)/2),o}var KS=new Je,hb=new It,YS=new R,JS=new R,ZS=new mn;function Qs(i,e,t){let n=new ps(i,e,Math.max(1,t.length));return t.forEach((s,r)=>{hb.setFromEuler(ZS.set(0,-(s[6]||0)*Qa,0)),n.setMatrixAt(r,KS.compose(YS.set(s[0],s[2],s[1]),hb,JS.set(s[3],s[4],s[5])))}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n}var $S=`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`,QS=`varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`,e2=`attribute vec3 color; attribute vec4 tube; varying vec3 vC; varying vec4 vT;
void main() { vC = color; vT = tube; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,t2=`varying vec3 vC; varying vec4 vT; uniform float uK;
void main() { float d = length(vec2(max(0.0, abs(vT.x) - vT.z), vT.y)), r = d / vT.w; if (r > 1.0) discard;
  float a = (0.95 * exp(-d * d * 0.12) + 0.5 * exp(-d * 0.3)) * (1.0 - r * r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;function n2(i){let e=[],t=[],n=[],s=[];i.forEach(([a,o,l,c,u,h,f],d)=>{let g=eo(c);for(let[b,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let m=b*(u+f),v=p*f;e.push(a+(h?v:m),l,o+(h?m:v)),t.push(...g),n.push(m,v,u,f)}s.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let r=new pt;return r.setAttribute("position",new je(new Float32Array(e),3)),r.setAttribute("color",new je(new Float32Array(t),3)),r.setAttribute("tube",new je(new Float32Array(n),4)),r.setIndex(s),r}var Ki=2,i2="varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",s2=`uniform sampler2D uL; uniform vec4 uR; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb; gl_FragColor = vec4(e * (0.3 + 0.5 * e), 0.0); }`;function r2(i,e,t){let n=Math.ceil(t.w/Ki),s=Math.ceil(t.h/Ki),r=new Float32Array(n*s*3);for(let[c,u,,h,f,,d=0,g=0]of i){let b=eo(h),p=Math.max(0,Math.floor((c-d-f-t.x)/Ki)),m=Math.min(n-1,Math.ceil((c+d+f-t.x)/Ki)),v=Math.max(0,Math.floor((u-g-f-t.y)/Ki)),_=Math.min(s-1,Math.ceil((u+g+f-t.y)/Ki));for(let x=v;x<=_;x++)for(let w=p;w<=m;w++){let A=Math.max(0,Math.abs(t.x+(w+.5)*Ki-c)-d)/f,y=Math.max(0,Math.abs(t.y+(x+.5)*Ki-u)-g)/f,M=A*A+y*y;if(M>=1)continue;let L=1-Math.sqrt(M),T=(.45*(1-M)*(1-M)+.55*L*L*L)*e,D=(x*n+w)*3;r[D]+=b[0]*T,r[D+1]+=b[1]*T,r[D+2]+=b[2]*T}}let a=new Uint16Array(n*s*4),o=wa.toHalfFloat(1);for(let c=0;c<n*s;c++){for(let u=0;u<3;u++)a[c*4+u]=wa.toHalfFloat(1-Math.exp(-r[c*3+u]));a[c*4+3]=o}let l=new di(a,n,s,Qn,In);return l.colorSpace=Qt,l.minFilter=l.magFilter=gt,l.wrapS=l.wrapT=un,l.generateMipmaps=!1,l.needsUpdate=!0,{tex:l,size:[n*Ki,s*Ki]}}function fb(i,e){let t=[],n=[],s=[];i.forEach(([a,o,l,c],u)=>{t.push(a,e,l,o,e,l,o,e,c,a,e,c),n.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(u*4,u*4+3,u*4+1,u*4+1,u*4+3,u*4+2)});let r=new pt;return r.setAttribute("position",new je(new Float32Array(t),3)),r.setAttribute("normal",new je(new Float32Array(n),3)),r.setIndex(s),r}var er=.6,gp=.7,a2=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1/np).toFixed(4)}); }`)},vh={value:new R(200,1700,560)},tr=10,bp=320,o2=`
uniform vec3 uLfEye; uniform sampler2D uLfPool; uniform vec4 uLfPoolR; uniform vec3 uLfWash; uniform vec4 uLfFl;   // uLfFl: gloss, the floor's average paleness, its length, how strongly the pools light it
uniform int uLfN; uniform vec3 uLfA[${tr}]; uniform vec3 uLfB[${tr}]; uniform vec3 uLfC[${tr}]; uniform vec4 uLfS[${tr}];   // each lamp: its two ends, its colour, how tight its core and its halo are, how strong its halo is and how much it lights the floor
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
  for (int i = 0; i < ${tr}; i++) {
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
`,l2=`{
  vec2 o = min(vLfW.xz, vec2(400.0, uLfFl.z) - vLfW.xz);      // a little darker right against the walls, where less light gets in
  gl_FragColor.rgb = (gl_FragColor.rgb + lfFloor(diffuseColor.rgb, vLfW)) * (1.0 - 0.42 * exp(-max(0.0, min(o.x, o.y)) / 5.0));
}
#include <tonemapping_fragment>`,Ll=(i,e)=>({onBeforeCompile:t=>{e&&a2(t),Object.assign(t.uniforms,i),t.fragmentShader=t.fragmentShader.replace("void main() {",o2+"void main() {").replace("#include <tonemapping_fragment>",l2)},customProgramCacheKey:()=>"floorlit|"+!!e}),xp=2.4,c2=`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
void main() {
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vP = position * vS; vN = normal; vT = instanceColor;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,u2=`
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
}`;function db(i={}){let e=new rt;e.name="room";let t=new rt;t.name="room:bake";let n=new rt;n.name="room:live",e.add(t,n);let s={value:1},r=new WeakSet,a=z=>{if(!z||!z.isMeshStandardMaterial||r.has(z))return z;r.add(z);let P=z.onBeforeCompile,ee=z.customProgramCacheKey();return z.onBeforeCompile=(ie,ge)=>{P.call(z,ie,ge),ie.uniforms.uLfDim=s,ie.uniforms.uLfDimH=U.uLfFl,ie.fragmentShader=ie.fragmentShader.replace("void main() {",`uniform float uLfDim; uniform vec4 uLfDimH;
void main() {`).replace("#include <opaque_fragment>",`{
  vec2 o = max(-vLfW.xz, vLfW.xz - vec2(400.0, uLfDimH.z));      // how far past the playfield
  outgoingLight = totalEmissiveRadiance + (outgoingLight - totalEmissiveRadiance) * mix(1.0, uLfDim, smoothstep(11.0, 17.0, max(o.x, o.y)));
}
#include <opaque_fragment>`)},z.customProgramCacheKey=()=>ee+"|dim",z},o=z=>(i.lit||(P=>P))(a(z)),l=new Map,c=null,u=null,h=null,f=null,d=null,g=null,b=null,p=400,m=800,v=null,_=[],x=[],w=null,A=null,y=null,M=[],L=0,T=new di(new Uint8Array([0,0,0,255]),1,1);T.needsUpdate=!0;let D=()=>Array.from({length:tr},()=>new R),U={uLfEye:vh,uLfPool:{value:T},uLfPoolR:{value:new ct(0,0,1,1)},uLfWash:{value:new R},uLfFl:{value:new ct(.3,.1,800,1)},uLfN:{value:0},uLfA:{value:D()},uLfB:{value:D()},uLfC:{value:D()},uLfS:{value:Array.from({length:tr},()=>new ct)}},F=[],E=z=>(F.push(z),z),O=()=>(typeof i.env=="function"?i.env():i.env)||null,W=(z,P={})=>o(E(new ut(Object.assign({color:jn(z.col||z.base||"#cccccc"),roughness:z.rough==null?.6:z.rough,metalness:z.metal==null?.1:z.metal},z.env!=null&&O()?{envMap:O(),envMapIntensity:z.env}:{},P)))),k=(z,P,ee=!0)=>(P.castShadow=ee&&v.shadows,P.receiveShadow=!0,z.add(P),P),q=(z,P)=>E(new yt({color:jn(z).multiplyScalar(P),toneMapped:!1}));function B(){for(let z of[t,n])for(;z.children.length;)z.remove(z.children[0]);for(let z of F.splice(0))z.dispose&&z.dispose();_=[],x=[],A=y=u=f=g=null,U.uLfPool.value=T}function H(){let z=b.floor,P=z.env==null?.38:z.env,ee,ie;if(z.layout&&c){let Te=u=E(new Zt(c)),re=i.fit(m);Te.colorSpace=He,Te.minFilter=ln,Te.magFilter=gt,Te.anisotropy=8,ee=W({base:"#ffffff",rough:z.rough,metal:z.metal,env:P},Object.assign({map:Te,color:new Be(er,er,er)},Ll(U,!0))),ie=(oe,xe)=>[re.u[0]+(re.u[1]-re.u[0])*oe/p,1-(re.v[0]+(re.v[1]-re.v[0])*xe/m)]}else{let{map:Te,normal:re}=ub(z,v),oe=z.tex.rep;ee=W({base:"#ffffff",rough:z.rough,metal:z.metal,env:P},Object.assign({map:Te,normalMap:re},Ll(U))),re&&ee.normalScale.set(.9,.9),ie=(xe,N)=>[xe/oe,-(N-m/2)/oe]}let ge=new fe(E(bh(0,p,0,m,0,ie)),ee);ge.receiveShadow=!0,ge.name="floor",t.add(ge);let Z=b.markings;if(Z.ends==="spray")return G(Z,P);if(!Z.ends&&!Z.center&&!(Z.drains||[]).length)return;let Pe=2,Ee=Math.round(p*Pe),Oe=Math.round(m*Pe),I=Ji(Ee,Oe),S=I.getContext("2d");S.scale(Pe,Pe);let $=12;for(let[Te,re]of[[0,!0],[m-$,!1]])if(Z.ends==="hazard"){S.save(),S.beginPath(),S.rect(0,Te,p,$),S.clip(),S.fillStyle="#20262e",S.fillRect(0,Te,p,$),S.fillStyle=Z.endCol;for(let oe=-24;oe<p+24;oe+=16)S.beginPath(),S.moveTo(oe,Te+$),S.lineTo(oe+8,Te+$),S.lineTo(oe+17,Te),S.lineTo(oe+9,Te),S.closePath(),S.fill();S.restore(),S.fillStyle="rgba(255,255,255,.25)",S.fillRect(0,re?Te+$-.6:Te,p,.6)}else Z.ends==="line"&&(S.fillStyle=Z.endCol,S.fillRect(0,re?Te+$-2:Te,p,2));if(Z.center){let Te=m/2;if(S.save(),S.shadowColor=Z.centerCol,S.shadowBlur=5,S.fillStyle=Z.centerCol,Z.center==="dashed")for(let re=4;re<p-4;re+=20)S.fillRect(re,Te-.9,13,1.8);else S.fillRect(0,Te-.9,p,1.8);S.restore(),S.fillStyle="rgba(60,70,84,.35)";for(let re of[2,p-6])S.fillRect(re,Te-2.5,4,5)}for(let[Te,re]of Z.drains||[]){let oe=Te*p,xe=re*m,N=13;S.fillStyle="#3d4550",S.beginPath(),S.arc(oe,xe,N,0,7),S.fill(),S.fillStyle="#9aa4ae",S.beginPath(),S.arc(oe,xe,N-1.6,0,7),S.fill(),S.fillStyle="#2b323b";for(let le=-3;le<=3;le++){let K=Math.sqrt(Math.max(0,(N-3.5)**2-(le*2.6)**2));S.fillRect(oe-K,xe+le*2.6-.8,K*2,1.6)}}let de=new Zt(I);de.colorSpace=He,de.anisotropy=8,E(de);let ae=W({base:"#ffffff",rough:z.rough,metal:z.metal*.5,env:z.env==null?.38:z.env},Object.assign({map:de,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Ll(U))),Se=new fe(E(bh(0,p,0,m,.05,(Te,re)=>[Te/p,1-re/m])),ae);Se.receiveShadow=!0,Se.renderOrder=1,Se.name="markings",t.add(Se)}let ne=16;function G(z,P){let ee=Math.min(4.8,v.tex/214),ie=(ge,Z,Pe,Ee,Oe)=>{let I=Yi(["spray",ge,z.id,ee,Math.round(Pe)].join("|"),Ee,{clamp:!0}),S=W({base:"#ffffff",rough:.72,metal:.04,env:P},Object.assign({map:I,color:new Be(er,er,er),transparent:!!Oe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Ll(U,!0))),$=new fe(E(bh(0,p,Z,Z+Pe,.05,(de,ae)=>[de/p,1-(ae-Z)/Pe])),S);$.receiveShadow=!0,$.renderOrder=1,$.name="markings",t.add($)};ie("far",0,ne,()=>$a(p,ne,ee,z.sprays,11,!1)),ie("near",m-ne,ne,()=>$a(p,ne,ee,z.sprays,29,!0)),z.center&&ie("mid",m/2-8,16,()=>mh(p,16,ee,z.centerCol,z.dots,7),!0)}function j(z,P){let ee=z.art||{},ie=z.size,ge;if(ee.art==="image"?ge=ee.img?lp(ee.img):null:ge=Yi("decal|"+z.decal,()=>XS(ee.art,ee.col,xh(z.decal)),{clamp:!0}),!ge)return null;let[Z,Pe,Ee]=ze(z),Oe=z.on==="wall",I=E(new St(ie,ie)),S=new fe(I,W({base:"#ffffff",rough:.7,metal:0},Object.assign({map:ge,transparent:!0,opacity:z.opacity,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-P*.01,polygonOffsetUnits:-2},z.on==="floor"?Ll(U):{})));return Oe?(S.position.set(Z,Ee||60,Pe+.3),S.rotation.set(0,-(z.yaw||0)*Qa,-z.rot*Qa)):(S.position.set(Z,.08+P*.002,Pe),S.rotation.set(-Math.PI/2,0,-z.rot*Qa)),S.receiveShadow=!0,S.renderOrder=2,S.name="decal:"+z.decal,S}let V=[],Y=[],Q=[];function ve(){let z=b.curb,P=Ge().curb,ee=W({col:z.top,rough:z.rough,metal:z.metal}),ie=W(z),ge=[ie,ie,ee,ie,ie,ie],Z=[[-P.side,0,-P.far,m+P.near,0,P.h],[p,p+P.side,-P.far,m+P.near,0,P.h],[0,p,-P.far,0,0,P.h],[0,p,m,m+P.near,0,P.hNear]];for(let Pe of Z){let Ee=Gr(...Pe,ge);Ee.name="curb",k(n,Ee)}}function J(){let z=b.railing,P=Ge().curb,ee=b.lighting,ie=b.lights,ge=ie.corner,Z=Re=>ie.tubes[Re%ie.tubes.length],Pe={},Ee=[],Oe=[],I=[],S=[],$=[],de=(Re,he,Le,ke,Fe,Ze)=>{(Pe[ke]=Pe[ke]||[]).push([Re,he,Le+.6,Ze?3:Fe,1.2,Ze?Fe:3]),Y.push([Re,he,Le+1.3,ke,Fe/2,Ze,15]),V.push([Re,he,Le+1,ke,78,0,Ze?0:Fe/2,Ze?Fe/2:0])};if(z.style==="pipes")return X(z,P,ie,ee);let ae=z.h,Se=P.h,Te=-P.side+4,re=p+P.side-4,oe=-P.far+4,xe=m+P.near-4,N=Math.max(2,Math.round((m+P.far+P.near)/z.spacing)),le=(xe-oe)/N;for(let Re=1;Re<N;Re++){let he=oe+Re*le;Ee.push([Te,he,Se+(ae+3)/2,4.5,ae+3,4.5],[re,he,Se+(ae+3)/2,4.5,ae+3,4.5])}let K=4;for(let Re=1;Re<K;Re++){let he=p*Re/K;Ee.push([he,oe,Se+(ae+3)/2,4.5,ae+3,4.5]),Ee.push([he,xe,P.hNear+(ae*.7+3)/2,4.5,ae*.7+3,4.5])}for(let[Re,he,Le,ke]of[[Te,oe,Se,ae+8],[re,oe,Se,ae+8],[Te,xe,P.hNear,ae*.7+8],[re,xe,P.hNear,ae*.7+8]])Oe.push([Re,he,Le+ke/2,9,ke,9]);let Ie=[oe,...Array.from({length:N-1},(Re,he)=>oe+(he+1)*le),xe],De=[Te,...Array.from({length:K-1},(Re,he)=>p*(he+1)/K),re],Ne=(Re,he)=>[(Re+he)/2,Math.abs(he-Re)];for(let Re=0;Re<Ie.length-1;Re++){let[he,Le]=Ne(Ie[Re],Ie[Re+1]);for(let ke of[Te,re])I.push([ke,he,Se+ae/2,xp,ae,Le-4.5]),S.push(Z(Re)),$.push([ke,he,Se+ae*.5,1.4,1.4,Le],[ke,he,Se+ae,2.2,2.2,Le]);for(let ke of[-P.side+9.5,p+P.side-9.5])de(ke,he,P.h,Z(Re),Le*ie.fill,1)}for(let Re=0;Re<De.length-1;Re++){let[he,Le]=Ne(De[Re],De[Re+1]);I.push([he,oe,Se+ae/2,Le-4.5,ae,xp]),S.push(Z(Re)),$.push([he,oe,Se+ae*.5,Le,1.4,1.4],[he,oe,Se+ae,Le,2.2,2.2]),I.push([he,xe,P.hNear+ae*.35,Le-4.5,ae*.7,xp]),S.push(Z(Re)),$.push([he,xe,P.hNear+ae*.35,Le,1.4,1.4],[he,xe,P.hNear+ae*.7,Le,2.2,2.2]),de(he,-P.far+9,P.h,Z(Re),Le*ie.fill,0),de(he,m+P.near-9,P.hNear,Z(Re),Le*ie.fill,0)}for(let[Re,he,,,Le]of Oe)V.push([Re+(Re<p/2?5:-5),he+(he<m/2?5:-5),(he<m/2?Se:P.hNear)+Le*.72,ge,30,26]);let We=E(new wt(1,1,1));{let Re=W({col:z.post,rough:.35,metal:z.style==="bars"?.3:.7});k(n,Qs(We,Re,Ee)).name="rail:posts",k(n,Qs(We,Re,Oe)).name="rail:corners";let he=Oe.map(([Le,ke,Fe,,Ze])=>[Le+(Le<p/2?4.6:-4.6),ke+(ke<m/2?4.6:-4.6),Fe+Ze*.22,1.2,Ze*.3,1.2]);if(k(n,Qs(We,q(ge,1.6*Math.max(.6,ee.glow)),he),!1).name="rail:corner-lamps",z.style==="glass"){let Le=Math.min(1.15,(ee.key.k+ee.hemi.k)/3),ke=E(new xt({uniforms:{uCol:{value:jn(z.glass)},uSky:{value:jn(ee.hemi.sky)},uG:{value:new ct(Le,.75+.35*ee.glow,5.4,ie.fill)}},vertexShader:c2,fragmentShader:u2,transparent:!0,depthWrite:!1,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,blendSrcAlpha:Lr,blendDstAlpha:kt})),Fe=Qs(We,ke,I);S.forEach((at,Gt)=>Fe.setColorAt(Gt,jn(at))),Fe.renderOrder=3,Fe.name="rail:glass",n.add(Fe);let Ze=I.map(at=>[at[0],at[1],at[2]+at[4]/2-.9,at[3],1.8,at[5]]);k(n,Qs(We,E(new yt({colorWrite:!1,depthWrite:!1})),Ze)).name="rail:glass-shadow"}else z.style==="bars"&&(k(n,Qs(We,Re,$)).name="rail:bars")}for(let[Re,he]of Object.entries(Pe))k(n,Qs(We,q(Xn(Re,"#ffffff",.42),1.25),he),!1).name="curb:lights";if(ie.mid){let Re=ie.mid.length,he=p/Re,Le=m/2,ke={b:ie.tubes[0],p:ie.tubes[1%ie.tubes.length]};[...ie.mid].forEach((at,Gt)=>{let Jt=(Gt+.5)*he,hn=he/2-.9;Q.push([Jt,Le,.3,ke[at],hn,0,13]),V.push([Jt,Le,1,Xn(ke[at],"#000000",.35),34,0,hn,0]);let Ui=new fe(E(fb([[Jt-hn,Jt+hn,Le-.85,Le+.85]],.25)),q(Xn(ke[at],"#ffffff",.5),1.15));Ui.renderOrder=3,Ui.name="mid:line",t.add(Ui)});let Fe=W({col:"#1b2029",rough:.4,metal:.6}),Ze=Z(1);for(let at of[-5,p+5])k(n,Gr(at-5,at+5,Le-10,Le+10,P.h,P.h+5,Fe)).name="mid:end",Y.push([at,Le,P.h+6.2,Ze,5.5,1,15]);k(n,Qs(We,q(Xn(Ze,"#ffffff",.42),1.25),[-5,p+5].map(at=>[at,Le,P.h+5.3,3,1.2,12])),!1).name="curb:lights"}}function X(z,P,ee,ie){let ge=z.r,Z=-P.side/2,Pe=p+P.side/2,Ee=-P.far/2,Oe=m+P.near/2,I=P.h+1.4+ge,S=2*Math.PI*ge,$=400,de=ee.corner,ae=["pipe",ge,(z.sprays||[]).join()].join("|"),Se=(Re,he)=>Yi(ae+"|"+Re,()=>gh(S,$,192,Math.min(1536,v.tex*1.5),z.sprays,Re,5),{data:he}),Te=Se("orm",!0),re=W({col:"#ffffff",rough:1,metal:1},{map:Se("col"),roughnessMap:Te,metalnessMap:Te}),oe=W({col:z.post,rough:.36,metal:.72}),xe=W({col:Xn(z.post,"#000000",.62),rough:.5,metal:.6}),N=(Re,he,Le,ke,Fe,Ze,at,Gt=!0)=>{let Jt=new fe(E(Re),he);return Jt.position.set(Le,Fe,ke),Ze&&Jt.rotation.set(...Ze),Jt.name=at,k(n,Jt,Gt)},le=[Math.PI/2,0,0],K=(Re,he,Le)=>new wt(Re,Le,he),Ie={},De=Re=>Ie[Re]=Ie[Re]||q(Xn(Re,"#ffffff",.4),1.25),Ne=Math.max(3,Math.round((m+P.far+P.near)/z.spacing)),We=(Oe-Ee)/Ne;for(let[Re,he]of[[Z,1],[Pe,-1]]){let Le=Oe-Ee,ke=new Pt(ge,ge,Le,22,1,!0),Fe=ke.attributes.uv;for(let Ze=0;Ze<Fe.count;Ze++)Fe.setY(Ze,Fe.getY(Ze)*Le/$+(he>0?0:.47));N(ke,re,Re,(Ee+Oe)/2,I,le,"rail:pipe");for(let Ze=1;Ze<Ne;Ze++){let at=Ee+Ze*We,Gt=ee.tubes[(Ze-1)%ee.tubes.length],Jt=he*.3,hn=ge+2.1;N(K(P.side-.6,17,3.4),xe,Re,at,P.h+1.7,null,"rail:clamp"),N(new Pt(ge+1.2,ge+1.2,21,22),xe,Re,at,I,le,"rail:clamp");for(let cr of[-9.4,9.4])N(new Pt(ge+2.4,ge+2.4,3.2,22),oe,Re,at+cr,I,le,"rail:clamp"),N(new Pt(1.1,1.1,1.2,8),xe,Re,at+cr,I+ge+2.7,null,"rail:clamp");N(K(5.8,15.4,1.8),oe,Re+Math.sin(Jt)*(hn-.5),at,I+Math.cos(Jt)*(hn-.5),[0,0,-Jt],"rail:clamp");let Ui=Re+Math.sin(Jt)*(hn+.6),lr=I+Math.cos(Jt)*(hn+.6);N(K(2.5,12.6,1.3),De(Gt),Ui,at,lr,[0,0,-Jt],"rail:lamps",!1),Y.push([Ui,at,lr+1,Gt,6.3,1,11]),V.push([Re+he*5,at,1,Gt,66,0,0,7])}}for(let[Re,he]of[[Z,Ee],[Pe,Ee],[Z,Oe],[Pe,Oe]]){let Le=he<m/2,ke=Le?P.h:P.hNear,Fe=Le?z.h:z.h*.7,Ze=ke+Fe,at=Re<p/2?1:-1,Gt=Le?.62:.3;N(K(P.side+2,P.side+2,3),xe,Re,he,ke+1.5,null,"rail:post"),N(new Pt(ge+1.5,ge+2.2,Fe,22),oe,Re,he,ke+Fe/2,null,"rail:post"),N(new Pn(ge+1.5,22,8,0,2*Math.PI,0,Math.PI/2),oe,Re,he,Ze,null,"rail:post"),N(new xn(5.2,2.3,10,24),oe,Re,he-1,Ze+5.4,[-Math.PI/2+Gt,0,0],"rail:post"),N(new xn(ge+2.1,.95,8,28),De(de),Re,he,ke+Fe*.66,[Math.PI/2,0,0],"rail:lamps",!1),V.push([Re+at*4,he+(Le?6:-6),ke+Fe*.66,de,44,30])}for(let[Re,he]of[[Ee,1],[Oe,0]]){let Le=he?P.h:P.hNear,ke=he?1:-1;N(K(p-4,5.6,5),oe,p/2,Re-ke*1.6,Le+2.5,null,"rail:beam"),N(K(p-4,1.6,1.4),xe,p/2,Re+ke*4.4,Le+.7,null,"rail:beam");for(let Fe of[9,p-9]){N(K(15,7.2,6.4),xe,Fe,Re-ke*1.6,Le+3.2,null,"rail:beam");for(let Ze of[-4,4])N(new Pt(1.1,1.1,1,8),oe,Fe+Ze,Re-ke*1.6,Le+6.8,null,"rail:beam")}}}function be(){let z=b.deck;if(z.pic&&h){let de=f=E(new Zt(h));de.colorSpace=He,de.wrapS=de.wrapT=An,de.minFilter=ln,de.magFilter=gt,de.anisotropy=8}let{map:P,normal:ee,glow:ie}=f?{map:f}:ub(z,v),ge=f?z.pic.rep:z.tex.rep,Z=Ge().curb,Pe=Ge().wallY-10,Ee=m+320,Oe=-420,I=p+420,S=W({base:"#ffffff",rough:z.rough,metal:z.metal,env:z.env==null?.38:z.env},ie?{map:P,normalMap:ee,emissive:jn(z.glow.col),emissiveMap:ie,emissiveIntensity:z.glow.k}:Object.assign({map:P,normalMap:ee},f?{color:new Be(gp,gp*.97,gp*.9)}:null));ie&&x.push(de=>{S.emissiveIntensity=z.glow.k*(.84+.16*Math.sin(de*1.3))});let $=(de,ae)=>[de/ge,-ae/ge];for(let[de,ae,Se,Te]of[[Oe,-Z.side,Pe,Ee],[p+Z.side,I,Pe,Ee],[-Z.side,p+Z.side,Pe,-Z.far],[-Z.side,p+Z.side,m+Z.near,Ee]]){let re=new fe(E(bh(de,ae,Se,Te,0,$)),S);re.receiveShadow=!0,re.name="deck",n.add(re)}ie&&(S.userData.breathes=!0)}function we(){if(!d)return;let z=i.around,P=Ge().curb,ee=24,ie=-z.side,ge=p+z.side,Z=-z.far,Pe=m+z.near,Ee=400+2*z.side,Oe=z.far+z.board+z.near,I=[ie,ie+ee,-P.side,p+P.side,ge-ee,ge],S=[Z,Z+ee,-P.far,0,m,m+P.near,Pe-ee,Pe],$=[],de=[],ae=[],Se=[],Te=[],re=K=>(K<=0?z.far+K:K<m?z.far+K/m*z.board:z.far+z.board+K-m)/Oe;for(let K of S)for(let Ie of I)$.push(Ie,.1,K),de.push(0,1,0),ae.push((Ie-ie)/Ee,1-re(K)),Se.push(1,1,1,Ie===ie||Ie===ge||K===Z||K===Pe?0:1);for(let K=0;K<S.length-1;K++)for(let Ie=0;Ie<I.length-1;Ie++){if(Ie===2&&K>=2&&K<=4)continue;let De=K*I.length+Ie,Ne=De+I.length;Te.push(De,Ne,De+1,De+1,Ne,Ne+1)}let oe=E(new pt);oe.setIndex(Te);for(let[K,Ie,De]of[["position",$,3],["normal",de,3],["uv",ae,2],["color",Se,4]])oe.setAttribute(K,new je(new Float32Array(Ie),De));let xe=Math.min(1,er/(b.lighting.room==null?1:b.lighting.room)),N=g=E(new Zt(d));N.colorSpace=He,N.minFilter=ln,N.magFilter=gt,N.anisotropy=8;let le=new fe(oe,W({base:"#ffffff",rough:.86,metal:.02,env:.38},{map:N,color:new Be(xe,xe,xe),vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));le.receiveShadow=!0,le.renderOrder=-1,le.name="around",n.add(le)}function Ce(){let z=b.walls;if(!z.col)return;let P=Ge().wallY,ee=Ge().benchY,ie=Ge().benchZ,ge=z.gen||"wall",Z={gen:ge,rep:160,base:z.col,tint:z.tint||z.col,joint:z.seam,seam:z.seam,trim:z.trim,grain:.03},Pe="wall|"+JSON.stringify(Z)+v.tex,Ee=Yi(Pe,()=>{let S=Math.min(512,v.tex),$=Ji(S,S);return ir($.getContext("2d"),S,Z,"col",3),$}),Oe=W({base:"#ffffff",rough:ge==="rock"?.92:.75,metal:.05},{map:Ee});z.lit&&(Oe.emissive=jn(z.seam),Oe.emissiveIntensity=1.3,Oe.emissiveMap=Yi(Pe+"|e",()=>{let S=Math.min(512,v.tex),$=Ji(S,S);return ir($.getContext("2d"),S,Z,"e",3),$}));let I=new fe(E(new St(p+840,z.h)),Oe);if(I.position.set(p/2,z.h/2,P),I.receiveShadow=!0,I.name="wall",Ee.repeat.set((p+840)/160,ge==="wainscot"?1:z.h/160),Oe.emissiveMap&&Oe.emissiveMap.repeat.copy(Ee.repeat),n.add(I),z.trim){let S=z.glow||z.id==="dark-panels"?q(z.trim,1.3*Math.max(.6,b.lighting.glow)):W({col:z.trim,rough:.4,metal:.6});k(n,Gr(-420,p+420,P,P+3,0,8,S),!1).name="wall:trim",z.trimTop!==!1&&z.h>125&&(k(n,Gr(-420,p+420,P,P+2,118,121,S),!1).name="wall:trim")}k(n,Gr(-90,p+90,ee-24,ee+22,0,ie-3,W({col:z.bench,rough:.6,metal:.05}))).name="bench",k(n,Gr(-94,p+94,ee-27,ee+25,ie-3,ie,W({col:z.benchTop,rough:.35,metal:.4}))).name="bench:top"}async function Ae(z){M=[];let P=b.props.slice(0,v.maxProps);await Promise.all([...new Set(P.map(ee=>ee.asset))].map(async ee=>{let ie=P.find(Pe=>Pe.asset===ee).meta,ge=ee+"|"+JSON.stringify(ie)+"|"+v.tex;if(l.has(ge))return;let Z=z&&z[ee]&&z[ee].glb;if(!Z){M.push(`${ee}: no model data in the asset pack`);return}try{l.set(ge,await ab(ie,Z,{tex:v.tex,shadows:v.shadows,lit:o}))}catch(Pe){M.push(String(Pe&&Pe.message||Pe))}}))}function se(){let z=0;b.props.slice(0,v.maxProps).forEach((P,ee)=>{let ie=l.get(P.asset+"|"+JSON.stringify(P.meta)+"|"+v.tex);if(!ie)return;let ge=v.anim&&P.anim!==!1&&!!P.meta.anim&&z<Ge().animated,Z=ob(ie,{anim:ge});Z.tick&&(z++,x.push(Z.tick),Z.obj.userData.moves=!0);let[Pe,Ee,Oe]=ze(P),I=P.scale||1;Z.obj.position.set(Pe,Oe,Ee),Z.obj.rotation.set(0,-(P.yaw||0)*Qa,0),Z.obj.scale.setScalar(I),Z.obj.traverse(S=>{S.isMesh&&(S.castShadow=v.shadows)}),Z.obj.name="prop:"+P.asset,Z.obj.userData.prop=ee,n.add(Z.obj),_.push({kind:"prop",i:ee,id:P.id,obj:Z.obj,size:ie.size.map(S=>S*I)})})}function Me(){b.banners.forEach((z,P)=>{let ee=z.art||{},ie=z.scale||1,ge=(ee.w||100)*ie,Z=(ee.h||30)*ie,Pe=ee.art==="image"?ee.img?lp(ee.img):null:Yi("banner|"+z.banner,()=>jS(Object.assign({name:z.banner},ee)),{clamp:!0});if(!Pe)return;let[Ee,Oe,I]=ze(z),S=new rt,$=ee.art==="neon",de=new fe(E(new St(ge,Z)),W({base:"#ffffff",rough:.55,metal:0},$?{map:Pe,emissive:jn("#ffffff"),emissiveMap:Pe,emissiveIntensity:.9*Math.max(.7,b.lighting.glow)}:{map:Pe}));if(de.position.z=.8,S.add(de),z.slot&&z.slot.startsWith("rail"))de.material.side=Ot;else{let ae=Gr(-ge/2-2,ge/2+2,-.8,.4,-Z/2-2,Z/2+2,W({col:"#2a313b",rough:.4,metal:.6}));ae.position.set(0,0,0),ae.rotation.set(0,0,0),S.add(ae),ae.castShadow=v.shadows}S.position.set(Ee,I,Oe),S.rotation.y=-(z.yaw||0)*Qa,S.name="banner:"+z.banner,n.add(S),_.push({kind:"banner",i:P,id:z.id,obj:S})})}function pe(){b.decals.forEach((z,P)=>{let ee=j(z,P);if(!ee)return;let[ie,ge]=ze(z);(z.on==="floor"&&ie>-4&&ie<p+4&&ge>-4&&ge<m+4?t:n).add(ee),_.push({kind:"decal",i:P,id:z.id,obj:ee})})}function ye(){let z=b.lights,P=b.floor,ee=i.cam&&i.cam(m),ie=ee?ee.eye:{x:p/2,y:m*.7,z:1700},ge=(ie.z+bp)/ie.z,Z=de=>{let ae=de*.5*(1/bp+1/ie.z);return 1/(ae*ae)},Pe=(de,ae,Se)=>de.set(ie.x+(ae*p-ie.x)*ge,bp,ie.y+(Se*m-ie.y)*ge),Ee=z.over.slice(0,tr);Ee.forEach((de,ae)=>{Pe(U.uLfA.value[ae],de.at[0],de.at[1]),Pe(U.uLfB.value[ae],de.at[0],de.at[1]+de.len);let Se=eo(de.col);U.uLfC.value[ae].set(Se[0]*de.k,Se[1]*de.k,Se[2]*de.k),U.uLfS.value[ae].set(Z(de.w),Z(de.halo),de.soft,de.lit/Math.max(.05,de.k))}),U.uLfN.value=Ee.length,s.value=b.lighting.room==null?1:b.lighting.room;let Oe=z.wash?eo(z.wash[0]):[0,0,0],I=z.wash?z.wash[1]:0;U.uLfWash.value.set(Oe[0]*I,Oe[1]*I,Oe[2]*I);let S=eo(P.tex.base),$=(S[0]*.2126+S[1]*.7152+S[2]*.0722)*(P.layout&&c?er:1);U.uLfFl.value.set(P.gloss==null?.3:P.gloss,Math.max(.004,$),m,1)}function ce(){let z=b.lighting;if(ye(),v.glows&&V.length){let P=E(new pt),ee=[],ie=[],ge=[];for(let[Z,Pe,Ee,Oe,,I]of V.filter(S=>S[5])){ee.push(Z,Ee,Pe);let S=eo(Oe);ie.push(S[0],S[1],S[2]),ge.push(I)}P.setAttribute("position",new je(new Float32Array(ee),3)),P.setAttribute("color",new je(new Float32Array(ie),3)),P.setAttribute("size",new je(new Float32Array(ge),1)),A=new ms(P,E(new xt(Object.assign({uniforms:{uHalf:{value:500},uK:{value:z.glow}},vertexShader:$S,fragmentShader:QS,transparent:!0,depthWrite:!1},pp)))),A.frustumCulled=!1,A.renderOrder=6,A.name="glows",n.add(A);for(let[Z,Pe]of[[n,Y],[t,Q]])if(Pe.length){let Ee=new fe(E(n2(Pe)),E(new xt(Object.assign({uniforms:{uK:{value:z.glow}},vertexShader:e2,fragmentShader:t2,transparent:!0,depthWrite:!1,side:Ot},pp))));Ee.frustumCulled=!1,Ee.renderOrder=5,Ee.name="glows:tubes",Z.add(Ee)}}if(v.pools&&z.pools>0&&V.length){let P=Ge().curb,ee=-P.side-120,ie=p+P.side+120,ge=Ge().wallY,Z=m+P.near+120,Pe=r2(V,z.pools,{x:ee,y:ge,w:ie-ee,h:Z-ge});E(Pe.tex);let Ee={uL:{value:Pe.tex},uR:{value:new ct(ee,ge,Pe.size[0],Pe.size[1])}};U.uLfPool.value=Pe.tex,U.uLfPoolR.value.copy(Ee.uR.value);let Oe=E(new xt(Object.assign({uniforms:Ee,vertexShader:i2,fragmentShader:s2,transparent:!0,depthWrite:!1},pp)));y=new fe(E(fb([[ee,0,ge,Z],[p,ie,ge,Z],[0,p,ge,0],[0,p,m,Z]],.2)),Oe),y.frustumCulled=!1,y.renderOrder=4,y.name="pools",n.add(y)}}let Ge=()=>typeof i.world=="function"?i.world():i.world,ze=z=>{let P=z.at||[0,0,0],ee=z.from||"far";return[P[0],ee==="near"?m+P[1]:ee==="mid"?m/2+P[1]:P[1],P[2]||0]};function Qe(){B(),V.length=Y.length=Q.length=0,L++,H(),ve(),J(),be(),Ce(),ap(n,{keep:E,drop:z=>z.geometry.dispose()});for(let z of n.children)z.material&&z.material.userData&&z.material.userData.breathes&&(z.userData.moves=!0);we(),pe(),Me(),se(),ce(),w=$e()}function $e(){let z={calls:0,tris:0,bakeCalls:0,props:0,decals:0,banners:0,lamps:V.length,animated:x.length},P=(ee,ie)=>ee.traverse(ge=>{if(!(ge.isMesh||ge.isPoints)||!ge.visible)return;let Z=ge.geometry,Pe=(Z.index?Z.index.count:Z.attributes.position.count)/(ge.isPoints?1:3),Ee=ge.isInstancedMesh?ge.count:1,Oe=Array.isArray(ge.material)?Math.max(1,Z.groups.length):1;ie==="live"?(z.calls+=Oe,z.tris+=(ge.isPoints?0:Pe*Ee)|0):z.bakeCalls+=Oe});P(n,"live"),P(t,"bake");for(let ee of _)z[ee.kind+"s"]++;return z}return{group:e,bake:t,live:n,get spec(){return b},get H(){return m},get made(){return _},get errors(){return M},get version(){return L},async set(z,P={}){let[ee,ie,ge]=await Promise.all([z.floor.layout,z.deck.pic,z.deck.around].map(Z=>Z?lb(Z):null));return b=z,c=ee,h=ie,d=i.around?ge:null,p=P.W||400,m=P.H||m,v=P.quality||v||{shadows:!0,glows:!0,anim:!0,tex:1024,maxProps:14,pools:!0,normals:!0},await Promise.all([Ae(P.assets||{}),...[...z.decals,...z.banners].map(Z=>Z.art&&Z.art.art==="image"&&Z.art.img).filter(Boolean).map(op)]),Qe(),w},resize(z){return b&&Math.abs(z-m)>.01&&(m=z,Qe()),w},rebuild(){return b&&Qe(),w},update(z,P,ee){for(let ie of x)ie(z,P);A&&ee&&(A.material.uniforms.uHalf.value=ee)},stats(){return w},get painted(){return c?[c.naturalWidth,c.naturalHeight]:null},get ground(){return f?[h.naturalWidth,h.naturalHeight]:null},get around(){return g?[d.naturalWidth,d.naturalHeight]:null},rest(){for(let z of[u,f,g])z&&z.dispose()},lamps:()=>V.slice(),dispose(){B(),l.clear()},at:ze}}function nr(i,e,t){let{hemi:n,sun:s,scene:r,renderer:a,LIT:o}=i;if(!e)return n.color.setHex(t.hemi.sky,He),n.groundColor.setHex(t.hemi.ground,He),n.intensity=t.hemi.k,s.color.setHex(t.sun.col,He),s.intensity=t.sun.k,r.environmentIntensity=t.env,a.toneMappingExposure=t.exposure,{sun:t.sun.k,hemi:t.hemi.k};if(n.color.copy(jn(e.hemi.sky)),n.groundColor.copy(jn(e.hemi.ground)),n.intensity=e.hemi.k,e.tint&&n.color.lerp(jn(e.tint),.3),s.color.copy(jn(e.key.col)),s.intensity=e.key.k,r.environmentIntensity=e.env,a.toneMappingExposure=e.exposure,o){let l=e.sun&&qS(e.sun.mask);l?(o.mask.value=l,o.k.value=e.sun.k):(nr.dark||(nr.dark=new di(new Uint8Array([0,0,0,255]),1,1),nr.dark.needsUpdate=!0),o.mask.value=nr.dark,o.k.value=0)}return{sun:e.key.k,hemi:e.hemi.k}}var yp=Math.PI/180,Pi=(i,e,t)=>Math.max(e,Math.min(t,i)),h2=i=>1-Math.pow(1-i,3);function pb(i){let e={open:!1,host:null,cv:null,home:null,W:400,H:800,spec:null,mode:"orbit",bcam:null,on:{},things:null,lamp:[-200,300,650],raf:0,last:0,t:0,frames:0,dpr:1,inset:[0,0],fly:null,frameMs:[]},t=new cn(40,1,2,9e3),n={tx:200,tz:400,th:0,ph:.9,d:1400,vth:0,vph:0},s={ph:[.06,1.36],d:[160,3600]};function r(){let G=t.aspect||.5,j=Math.tan(t.fov*yp/2),V=j*G;return Pi(290/Math.max(.05,Math.min(V,j*1.25)),600,2600)}function a(){let G={tx:e.W/2,tz:e.H*.47,th:0,ph:.84,d:r()};if(!e.host)return G;let j=Object.assign({},n),[V,Y]=E(),Q=new R,ve=e.inset[0]*e.dpr+6*e.dpr,J=Y-e.inset[1]*e.dpr-6*e.dpr,X=[[e.W/2,e.H+40,0],[e.W/2,-175,40],[-30,e.H,0],[e.W+30,e.H,0]],be=Math.min(G.d,900);for(let we=0;we<60&&(Object.assign(n,G,{d:be}),o(),!X.every(([Ae,se,Me])=>{Q.set(Ae,Me,se).project(t);let pe=(Q.x+1)/2*V,ye=(1-Q.y)/2*Y;return Q.z<1&&ye>ve&&ye<J&&pe>-.01*V&&pe<1.01*V}));we++)be*=1.04;return Object.assign(n,j),o(),Object.assign(G,{d:Pi(be,s.d[0],s.d[1])})}function o(){let G=Math.sin(n.ph),j=Math.cos(n.ph);t.position.set(n.tx+n.d*G*Math.sin(n.th),n.d*j,n.tz+n.d*G*Math.cos(n.th)),t.up.set(0,1,0),t.lookAt(n.tx,0,n.tz),t.near=Math.max(2,n.d*.03),t.far=n.d*5+4e3;let[V,Y]=E(),Q=Math.round((e.inset[1]-e.inset[0])/2)*e.dpr;t.aspect=V/Y,Q?t.setViewOffset(V,Y+2*Math.abs(Q),0,Q>0?2*Q:0,V,Y):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}function l(G){if(e.mode==="battle"&&e.bcam&&!e.fly){hh(G,e.bcam);return}o(),G.matrixWorld.copy(t.matrixWorld),G.matrixWorldInverse.copy(t.matrixWorldInverse),G.projectionMatrix.copy(t.projectionMatrix),G.projectionMatrixInverse.copy(t.projectionMatrixInverse)}function c(G){let j=G.deg*yp,V=G.eye,Y=V.z/Math.cos(j);return{tx:V.x,tz:V.y-Y*Math.sin(j),th:0,ph:j,d:Y}}function u(G,j,V){e.fly={from:{tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},to:G,t0:performance.now(),ms:Math.max(1,j),then:V},n.vth=n.vph=0;let Y=((G.th-n.th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;e.fly.to=Object.assign({},G,{th:n.th+Y})}function h(G){if(e.fly){let j=e.fly,V=Pi((performance.now()-j.t0)/j.ms,0,1),Y=h2(V);for(let Q of["tx","tz","th","ph","d"])n[Q]=j.from[Q]+(j.to[Q]-j.from[Q])*Y;V>=1&&(e.fly=null,j.then&&j.then());return}if(!e.drag&&Math.abs(n.vth)+Math.abs(n.vph)>1e-4){n.th+=n.vth*G,n.ph=Pi(n.ph+n.vph*G,s.ph[0],s.ph[1]);let j=Math.exp(-G*4.2);n.vth*=j,n.vph*=j}}function f(){n.ph=Pi(n.ph,s.ph[0],s.ph[1]),n.d=Pi(n.d,s.d[0],s.d[1]),n.tx=Pi(n.tx,-260,e.W+260),n.tz=Pi(n.tz,-260,e.H+280)}let d=new Map,g=null,b=G=>{let j=e.host.getBoundingClientRect();return{x:G.clientX-j.left,y:G.clientY-j.top}};function p(){let[G,j]=[...d.values()];return{mid:{x:(G.x+j.x)/2,y:(G.y+j.y)/2},dist:Math.hypot(G.x-j.x,G.y-j.y)}}function m(G){if(!e.open||G.button>0&&G.pointerType==="mouse"&&G.button!==2)return;let j=b(G);d.set(G.pointerId,j);try{e.host.setPointerCapture(G.pointerId)}catch{}e.fly&&e.mode==="orbit"&&(e.fly=null),d.size===1?(g={kind:G.button===2||G.shiftKey?"pan":"orbit",start:j,last:j,t:performance.now(),moved:!1},n.vth=n.vph=0,e.drag=!0):d.size===2&&(g=Object.assign({kind:"pinch",moved:!0},p()))}function v(G){if(!d.has(G.pointerId)||!g)return;let j=b(G);if(d.set(G.pointerId,j),g.kind==="pinch"&&d.size>=2){if(e.mode!=="orbit")return;let X=p();X.dist>1&&g.dist>1&&(n.d=Pi(n.d*g.dist/X.dist,s.d[0],s.d[1])),x(X.mid.x-g.mid.x,X.mid.y-g.mid.y),g.mid=X.mid,g.dist=X.dist,f();return}let V=j.x-g.last.x,Y=j.y-g.last.y,Q=Math.max(1,performance.now()-g.t)/1e3;if(!g.moved&&Math.hypot(j.x-g.start.x,j.y-g.start.y)>7&&(g.moved=!0),g.last=j,g.t=performance.now(),!g.moved||e.mode!=="orbit")return;if(g.kind==="pan"){x(V,Y),f();return}let ve=e.host.clientHeight||600,J=2*Math.PI/ve;n.th-=V*J*.9,n.ph=Pi(n.ph-Y*J*.7,s.ph[0],s.ph[1]),n.vth=-V*J*.9/Q*.55,n.vph=-Y*J*.7/Q*.55}function _(G){if(!d.has(G.pointerId))return;d.delete(G.pointerId);try{e.host.releasePointerCapture(G.pointerId)}catch{}if(g&&g.kind==="pinch"){if(d.size===1){let[V]=[...d.values()];g={kind:"orbit",start:V,last:V,t:performance.now(),moved:!0}}else d.size||(g=null,e.drag=!1);return}let j=g;g=null,e.drag=!1,j&&performance.now()-j.t>90&&(n.vth=n.vph=0)}function x(G,j){let V=e.host.clientHeight||600,Y=2*n.d*Math.tan(t.fov*yp/2)/V,Q=Math.cos(n.th),ve=-Math.sin(n.th),J=-Math.sin(n.th),X=-Math.cos(n.th),be=1/Math.max(.35,Math.cos(n.ph));n.tx-=(Q*G-J*j*be)*Y,n.tz-=(ve*G-X*j*be)*Y}function w(G){!e.open||e.mode!=="orbit"||(G.preventDefault(),e.fly=null,n.d=Pi(n.d*Math.exp(G.deltaY*(G.ctrlKey?.01:.0012)),s.d[0],s.d[1]))}let A=G=>G.preventDefault(),y=new R,M=new R;function L(G,j,V=0){if(!e.open||!e.cv)return null;let Y=i.eye,Q=e.host.getBoundingClientRect(),ve=e.cv.getBoundingClientRect(),J=(G+Q.left-ve.left)/ve.width*2-1,X=-((j+Q.top-ve.top)/ve.height*2-1);if(y.setFromMatrixPosition(Y.matrixWorld),M.set(J,X,.5).applyMatrix4(Y.projectionMatrixInverse).applyMatrix4(Y.matrixWorld).sub(y).normalize(),Math.abs(M.y)<1e-5)return null;let be=(V-y.y)/M.y;return be<=0?null:{x:y.x+M.x*be,y:y.z+M.z*be,z:V}}function T(G,j,V=0){let Y=new R(G,V,j).project(i.eye),Q=e.host.getBoundingClientRect(),ve=e.cv.getBoundingClientRect();return{x:(Y.x+1)/2*ve.width+ve.left-Q.left,y:(1-Y.y)/2*ve.height+ve.top-Q.top,front:Y.z<1}}let D=new Map;function U(G,j,V,Y){if(G!=="markings"&&G!=="railing")return;let Q=(G==="markings"?j.markings:j.railings)[V];if(!Q||Q.ends!=="spray"&&Q.style!=="pipes")return null;let ve=document.createElement("canvas");ve.width=ve.height=Y;let J=ve.getContext("2d");if(J.fillStyle="#4b4c56",J.fillRect(0,0,Y,Y),G==="markings"){let be=Y/110,we=24*be;J.drawImage($a(110,16,be*1.5,Q.sprays,11,!1),0,Y*.05,Y,we),J.drawImage($a(110,16,be*1.5,Q.sprays,29,!0),0,Y*.95-we,Y,we);let Ce=mh(400,16,3,Q.centerCol,Q.dots,7),Ae=Ce.width*.2;J.drawImage(Ce,Ae*.95,0,Ae,Ce.height,0,Y/2-Y*.1,Y,Y*.2)}else{let X=gh(34,90,180,360,Q.sprays,"col",5),be=Y*.24,we=Y*.5;J.fillStyle="#1b1c23",J.fillRect(0,Y*.66,Y,Y*.2),J.save(),J.translate(0,be+we),J.rotate(-Math.PI/2),J.drawImage(X,45,0,90,360,0,0,we,Y),J.restore();let Ce=(Ae,se,Me,pe,ye)=>{J.fillStyle=ye,J.fillRect(Ae,Me,se,pe);let ce=J.createLinearGradient(0,Me,0,Me+pe);ce.addColorStop(0,"rgba(0,0,0,.45)"),ce.addColorStop(.28,"rgba(255,255,255,.34)"),ce.addColorStop(.5,"rgba(0,0,0,.05)"),ce.addColorStop(1,"rgba(0,0,0,.72)"),J.fillStyle=ce,J.fillRect(Ae,Me,se,pe)};Ce(0,Y,be,we,"rgba(0,0,0,0)"),Ce(Y*.3,Y*.4,be-Y*.03,we+Y*.06,"#33353e");for(let Ae of[.27,.65])Ce(Y*Ae,Y*.08,be-Y*.06,we+Y*.12,Q.post);J.save(),J.shadowColor=j.lights.spray.tubes[0],J.shadowBlur=Y*.09,J.fillStyle="#c9f8ff";for(let Ae=0;Ae<2;Ae++)J.fillRect(Y*.385,be+we*.34,Y*.23,Y*.085);J.restore()}return ve.toDataURL("image/png")}function F(G,j,V=160){let Y=G+"|"+j+"|"+V;if(D.has(Y))return D.get(Y);let Q=window.LFArenaKit;if(!Q)return null;let ve=U(G,Q.CATALOG,j,V);if(ve!==void 0)return ve&&D.set(Y,ve),ve;let J=G==="floor"?Q.CATALOG.floors[j]:G==="deck"?Q.CATALOG.decks[j]:G==="walls"?Q.CATALOG.walls[j]:null;if(!J||G==="walls"&&!J.col)return null;if(J.thumb)return D.set(Y,J.thumb),J.thumb;let X=document.createElement("canvas");X.width=X.height=V;let be=X.getContext("2d");G==="walls"?ir(be,V,{gen:J.gen||"wall",rep:160,base:J.col,tint:J.tint||J.col,joint:J.seam,seam:J.seam,grain:.03},"col",3):ir(be,V,Object.assign({},J.tex,{rep:J.tex.rep*.75}),"col",xh(j));let we=X.toDataURL("image/png");return D.set(Y,we),we}function E(){let G=Math.max(16,Math.round((e.cv&&e.cv.clientWidth||e.host.clientWidth||360)*e.dpr)),j=Math.max(16,Math.round((e.cv&&e.cv.clientHeight||e.host.clientHeight||640)*e.dpr));return[G,j]}function O(){let G=performance.now(),j=[];try{j=e.things?e.things()||[]:[]}catch{j=[]}i.draw({lab:!0,aim:l,px:E(),floor:{x:0,y:0,w:e.W,h:e.H},things:j,light:{lamp:typeof e.lamp=="function"?e.lamp():e.lamp,board:[e.W,e.H]},fx:null}),e.frames++,e.frameMs.push(performance.now()-G),e.frameMs.length>120&&e.frameMs.shift()}function W(G){if(!e.open)return;e.raf=requestAnimationFrame(W);let j=e.last?Math.min(.05,(G-e.last)/1e3):0;e.last=G,e.t+=j,h(j),f(),O()}async function k(G,j={}){e.open&&B();let V=i.R();if(!V)throw new Error("the 3D arena has not started");return e.host=G,e.cv=V.domElement,e.home={parent:e.cv.parentNode,next:e.cv.nextSibling,style:e.cv.getAttribute("style")},e.W=j.W||400,e.H=j.H||800,e.things=j.things||null,e.on=j.on||{},e.lamp=j.lamp||e.lamp,e.dpr=Math.min(2,Math.max(1,j.dpr||window.devicePixelRatio||1)),e.mode="orbit",e.bcam=null,e.fly=null,e.frames=0,e.frameMs=[],G.appendChild(e.cv),e.cv.removeAttribute("style"),e.floorVis=[i.floor().visible,i.shade().visible],i.floor().visible=!1,i.shade().visible=!1,e.open=!0,G.addEventListener("pointerdown",m),G.addEventListener("pointermove",v),G.addEventListener("pointerup",_),G.addEventListener("pointercancel",_),G.addEventListener("wheel",w,{passive:!1}),G.addEventListener("contextmenu",A),j.spec&&await q(j.spec),Object.assign(n,a(),j.from||{}),e.last=0,e.raf=requestAnimationFrame(W),O(),ne()}async function q(G){e.spec=G;let j=await i.set(G,{W:e.W,H:e.H}),V=i.room();return V&&e.open&&(V.bake.visible=!0),j}function B(){if(!e.open)return;e.open=!1,cancelAnimationFrame(e.raf),e.raf=0;let G=e.host;G.removeEventListener("pointerdown",m),G.removeEventListener("pointermove",v),G.removeEventListener("pointerup",_),G.removeEventListener("pointercancel",_),G.removeEventListener("wheel",w),G.removeEventListener("contextmenu",A),d.clear(),g=null,e.drag=!1,i.floor().visible=e.floorVis?e.floorVis[0]:!0,i.shade().visible=e.floorVis?e.floorVis[1]:!0;let j=i.room();j&&(j.bake.visible=!1),e.home&&e.home.parent&&(e.home.parent.insertBefore(e.cv,e.home.next&&e.home.next.parentNode===e.home.parent?e.home.next:null),e.home.style!=null&&e.cv.setAttribute("style",e.home.style)),e.host=null}function H(G,j){if(G==="battle"&&j){e.bcam=j;let V=c(j),Y=e.mode;e.mode="battle",Y==="orbit"&&(e.back={tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},u(V,650,()=>{e.on.view&&e.on.view("battle")}))}else e.mode==="battle"&&(Object.assign(n,c(e.bcam)),u(e.back||a(),650,()=>{e.on.view&&e.on.view("orbit")})),e.mode="orbit";return e.mode}function ne(){let G=e.frameMs.length?e.frameMs.reduce((j,V)=>j+V,0)/e.frameMs.length:0;return{open:e.open,view:e.mode,flying:!!e.fly,frames:e.frames,ms:+G.toFixed(2),cam:{tx:+n.tx.toFixed(1),tz:+n.tz.toFixed(1),th:+n.th.toFixed(3),ph:+n.ph.toFixed(3),d:+n.d.toFixed(1)},px:e.cv?[e.cv.width,e.cv.height]:null}}return{open:k,close:B,set:q,view:H,info:ne,thumb:F,floorAt:L,project:T,draw:O,home(G=600){e.mode="orbit",u(a(),G)},firstView:()=>a(),fly(G,j=600){u(Object.assign({},n,G),j)},inset(G,j){e.inset=[G||0,j||0]},isOpen:()=>e.open,get orbit(){return Object.assign({},n)},set orbit(G){Object.assign(n,G),f()},get mode(){return e.mode}}}var Dl=new R;function bi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Dl.copy(e),Dl[n]=0,Dl.normalize();let c=.5*a/(a+o),u=1-Dl.angleTo(i)/l;return Math.sign(Dl[t])===1?u*c:o/(a+o)+c+c*(1-u)}var yh=class i extends wt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new R,c=new R,u=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,b=new R,p=.5/a;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:b.set(1,0,0),d[v+0]=bi(b,c,"z","y",r,n),d[v+1]=1-bi(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),d[v+0]=1-bi(b,c,"z","y",r,n),d[v+1]=1-bi(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),d[v+0]=1-bi(b,c,"x","z",r,e),d[v+1]=bi(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[v+0]=1-bi(b,c,"x","z",r,e),d[v+1]=1-bi(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[v+0]=1-bi(b,c,"x","y",r,e),d[v+1]=1-bi(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),d[v+0]=bi(b,c,"x","y",r,e),d[v+1]=1-bi(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var _p=i=>()=>(i=(i*9301+49297)%233280)/233280,no=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function Fl(i,e,t){let n=new Zt(i);return n.colorSpace=e?He:Qt,n.anisotropy=4,t&&(n.wrapS=n.wrapT=An,n.repeat.set(t,t)),n}function Mp(i=3){let[t,n]=no(512),[s,r]=no(512),a=_p(i*977+11);n.fillStyle="#b9bdc4",n.fillRect(0,0,512,512),r.fillStyle="rgb(128,128,128)",r.fillRect(0,0,512,512);for(let o=0;o<260;o++){let l=a()*512,c=a()*512,u=14+a()*70,h=a()>.5,f=n.createRadialGradient(l,c,0,l,c,u),d=h?"255,255,255":"12,18,24";f.addColorStop(0,`rgba(${d},${.05+.07*a()})`),f.addColorStop(1,`rgba(${d},0)`),n.fillStyle=f,n.fillRect(l-u,c-u,u*2,u*2);let g=r.createRadialGradient(l,c,0,l,c,u);g.addColorStop(0,`rgba(${h?"70,70,70":"215,215,215"},.16)`),g.addColorStop(1,"rgba(128,128,128,0)"),r.fillStyle=g,r.fillRect(l-u,c-u,u*2,u*2)}for(let o=0;o<900;o++){let l=a()*512,c=a()*512,u=30+a()*160;n.fillStyle=`rgba(${a()>.5?"255,255,255":"0,6,12"},${.02+.05*a()})`,n.fillRect(c,l,u,1)}for(let o=0;o<70;o++){let l=a()*512,c=a()*512,u=a()*6.28,h=8+a()*52;n.strokeStyle=`rgba(255,255,255,${.1+.24*a()})`,n.lineWidth=.6+a(),n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),n.stroke(),r.strokeStyle="rgba(40,40,40,.5)",r.lineWidth=1,r.beginPath(),r.moveTo(l,c),r.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),r.stroke()}for(let o=0;o<60;o++)n.fillStyle=`rgba(8,12,16,${.18+.3*a()})`,n.beginPath(),n.ellipse(a()*512,a()*512,1+a()*4,.8+a()*2,a()*3,0,7),n.fill();return{map:Fl(t,!0,1),rough:Fl(s,!1,1)}}function _h(i,e=1,t={}){let n=i.width,s=i.height,[r,a]=no(n,s),o=_p(e*613+5),l=n/100,c=a.createLinearGradient(0,0,0,s);c.addColorStop(0,t.top||"#0d3a37"),c.addColorStop(.55,t.mid||"#0a2e2e"),c.addColorStop(1,t.low||"#051c1e"),a.fillStyle=c,a.fillRect(0,0,n,s);for(let g=0;g<5;g++){a.fillStyle=`rgba(${o()>.5?"20,70,66":"2,12,14"},.4)`;let b=o()*n;a.fillRect(b,0,(3+o()*9)*l,s)}let u=(g,b,p,m)=>{a.fillStyle="rgba(40,96,92,.5)",a.fillRect(g,p,b-g,1.3*l),a.fillStyle="rgba(0,8,9,.6)",a.fillRect(g,p+1.3*l,b-g,2*l);for(let v=g+2*l;v<b-5*l;v+=(6+o()*5)*l){let _=(3.4+o()*2.6)*l,x=(8+o()*9)*l,w=m||(o()<.55?"214,26,150":o()<.5?"96,30,190":"40,190,170");a.fillStyle="rgba(70,130,126,.3)",a.fillRect(v,p-x,_,x),a.fillRect(v+_*.3,p-x*1.28,_*.4,x*.3),a.fillStyle=`rgba(${w},${.42+.3*o()})`,a.fillRect(v,p-x*(.4+.3*o()),_,x*.45)}};for(let g of t.shelves||[[-.05,.24,.34],[.78,1.06,.5],[-.05,.2,.62]])u(g[0]*n,g[1]*n,g[2]*s);let h=(g,b,p,m,v)=>{a.save(),a.translate(g*n,b*s),a.rotate(m),a.fillStyle=`rgba(${v},.85)`,a.fillRect(-p*l/2,-.8*l,p*l,1.6*l),a.restore()};for(let g of t.lamps||[[.1,.16,13,-.06,"255,30,170"],[.9,.24,12,-.5,"214,22,140"]])h(...g);let f=i.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high";let d=r;for(let g of t.soft||[5,9]){let[b,p]=no(Math.max(4,Math.round(n/g)),Math.max(4,Math.round(s/g)));p.imageSmoothingQuality="high",p.drawImage(d,0,0,b.width,b.height);let[m,v]=no(n,s);v.imageSmoothingQuality="high",v.drawImage(b,0,0,n,s),g!==(t.soft||[5,9])[0]&&(v.globalAlpha=.5),d=m}return f.drawImage(d,0,0),f.globalAlpha=.4,f.drawImage(r,0,0),f.globalAlpha=.55,f.drawImage(d,0,0),f.globalAlpha=1,i}function to(i,e,t){let n=(a,o,l,c)=>{let u=i.createRadialGradient(a,o,l*.35,a,o,l);u.addColorStop(0,`rgba(${t},${c})`),u.addColorStop(1,`rgba(${t},0)`),i.fillStyle=u,i.fillRect(a-l,o-l,l*2,l*2)},s=(a,o,l=.34)=>{for(let c=0;c+1<a.length;c++){let[u,h]=a[c],[f,d]=a[c+1],g=Math.hypot(f-u,d-h),b=Math.max(1,Math.round(g/(o*.28)));for(let p=0;p<=b;p++)n(u+(f-u)*p/b,h+(d-h)*p/b,o*(.92+.16*e()),l)}for(let c=0;c<a.length*9;c++){let u=a[Math.floor(e()*a.length)],h=e()*6.28,f=o*(1+2.6*e()*e());i.fillStyle=`rgba(${t},${.25+.4*e()})`,i.beginPath(),i.arc(u[0]+Math.cos(h)*f,u[1]+Math.sin(h)*f,.5+e()*o*.1,0,7),i.fill()}};return{dot:n,line:s,drip:(a,o,l,c)=>{s([[a,o],[a,o+l]],c,.4),n(a,o+l,c*1.5,.8)}}}var sr=(i,e,t,n,s,r,a=28)=>Array.from({length:a+1},(o,l)=>{let c=s+(r-s)*l/a;return[i+Math.cos(c)*t,e+Math.sin(c)*n]}),mb={skull(i,e){let t=to(i,e,"150,214,208");t.line([...sr(128,96,74,66,Math.PI*.86,Math.PI*2.14),[186,142],[170,158],[166,184]],9),t.line([[62,122],[70,142],[86,158],[90,184]],9),t.line([[90,184],[104,176],[116,188],[128,177],[141,189],[153,177],[166,184]],8);for(let n of[99,157])t.line([[n-15,86],[n+15,116]],7),t.line([[n+15,86],[n-15,116]],7);t.line([[122,140],[128,130],[134,140]],5);for(let[n,s]of[[91,34],[109,18],[129,46],[147,20],[166,30]])t.drip(n,186,s,4)},anarchy(i,e){let t=to(i,e,"255,22,150");t.line(sr(128,128,78,74,.2,Math.PI*2+.05,44),8),t.line([[74,204],[134,36],[176,208]],10),t.line([[50,150],[204,120]],8),t.drip(92,190,40,4),t.drip(168,196,26,4)},bolt(i,e){let t=to(i,e,"196,120,255");t.line(sr(128,124,82,80,.5,Math.PI*2+.2,44),7),t.line([[152,40],[98,132],[140,128],[104,214]],11),t.drip(104,212,24,4),t.drip(184,182,30,4)},trefoil(i,e){let t=to(i,e,"196,255,40");for(let n of[-Math.PI/2,Math.PI/6,Math.PI*5/6])for(let s of[44,60,76])t.line(sr(128,124,s,s,n-.46,n+.46,14),9);t.line(sr(128,124,9,9,0,Math.PI*2,10),10),t.drip(88,178,34,4),t.drip(170,176,22,4),t.drip(128,60,18,3)},eye(i,e){let t=to(i,e,"90,130,255");t.line(sr(128,150,92,78,Math.PI*1.14,Math.PI*1.86),8),t.line(sr(128,96,92,78,Math.PI*.14,Math.PI*.86),8);for(let n of[8,18,27])t.line(sr(128,123,n,n,0,Math.PI*2,18),8);t.drip(104,160,44,4),t.drip(146,162,26,4)},x(i,e){let t=to(i,e,"236,240,255");for(let n of[-9,0,9])t.line([[58+n,40],[198+n,214]],10),t.line([[198+n,40],[58+n,214]],10);for(let[n,s]of[[60,30],[76,14],[190,34],[206,18]])t.drip(n,214,s,4)}};function gb(i){let[e,t]=no(256);mb[i]&&mb[i](t,_p(i.length*331+7));let n=Fl(e,!0);return n.minFilter=gt,n.generateMipmaps=!1,n}var xi=100,Yt=54,so=4,Ii=17.5,f2=5.5,ao=47.6,Mh=250,Vr=[1,.06,.62],wh=[.22,.95,.86],Wr=(i,e=1)=>new Be().setRGB(i[0],i[1],i[2],He).multiplyScalar(e),Sh="varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",ro=(i,e,t)=>new xt({transparent:!0,depthWrite:!1,blending:Ss,uniforms:{uC:{value:Wr(i)},uK:{value:e}},vertexShader:Sh,fragmentShader:`uniform vec3 uC; uniform float uK; varying vec2 vUv; varying vec3 vP; void main() { vec2 p = vUv * 2.0 - 1.0; float a; ${t} gl_FragColor = vec4(uC * a * uK, a * uK * 0.4); }`}),d2="a = max(0.0, 1.0 - length(p)); a = a * a;",p2="vec2 q = vec2(max(0.0, abs(p.x) - 0.62) / 0.38, p.y); a = max(0.0, 1.0 - length(q)); a = a * a * a;",m2=i=>new xt({transparent:!0,depthWrite:!1,side:Ot,uniforms:{uPulse:i,uDim:{value:1},uLong:{value:1},uSeed:{value:0}},vertexShader:Sh,fragmentShader:`uniform float uPulse, uDim, uLong, uSeed; varying vec2 vUv;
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
}`}),g2=i=>new xt({transparent:!0,depthWrite:!1,blending:Ss,uniforms:{uSweep:i,uDim:{value:1}},vertexShader:Sh,fragmentShader:`uniform float uSweep, uDim; varying vec2 vUv;
float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
void main() {
  float s = vUv.x + (vUv.y - 0.5) * 0.42;
  float a = band(s, 0.07, 0.2, 0.012) * 0.030 + band(s, 0.225, 0.25, 0.008) * 0.024 + band(s, 0.8, 0.86, 0.012) * 0.016;
  a *= smoothstep(0.0, 0.5, vUv.y) * (1.0 - 0.4 * vUv.y);
  float w = mix(-0.5, 1.5, uSweep), on = step(0.001, uSweep) * step(uSweep, 0.999);
  float sw = (band(s, w, w + 0.14, 0.05) * 0.10 + band(s, w + 0.18, w + 0.21, 0.015) * 0.12) * on;
  gl_FragColor = vec4(vec3(0.72, 1.0, 0.97) * (a + sw) * uDim, 0.0);
}`}),b2=i=>new xt({transparent:!0,depthWrite:!1,side:Ot,blending:Ss,uniforms:{uHit:i,uTall:{value:1},uDim:{value:1}},vertexShader:Sh,fragmentShader:`uniform vec4 uHit; uniform float uTall, uDim; varying vec2 vUv; varying vec3 vP;
void main() {
  vec3 c = vec3(0.10, 0.50, 0.47) * (0.10 + 0.34 * pow(vUv.y, 3.0)) + vec3(0.55, 0.03, 0.34) * 0.16 * pow(1.0 - vUv.y, 4.0);
  c += vec3(0.5, 0.9, 0.88) * 0.05 * (smoothstep(0.30, 0.34, vUv.x + vUv.y * 0.2) - smoothstep(0.46, 0.5, vUv.x + vUv.y * 0.2));
  float age = uHit.z, r = distance(vP.xy, uHit.xy);          // a ring running out through the glass from where it was struck
  float ring = exp(-pow((r - 4.0 - age * 62.0) / (2.2 + age * 7.0), 2.0)) * exp(-age * 6.0) + exp(-r * r / 60.0) * exp(-age * 11.0);
  c += vec3(0.62, 1.0, 0.97) * ring * uHit.w * 1.5;
  gl_FragColor = vec4(c * uDim, 0.0);
}`}),Hr=null;function x2(){if(Hr)return Hr;let i=Mp(3),e=Mp(8),t=(n,s)=>new ut(Object.assign({color:new Be(n),metalness:.82,roughness:.8,map:i.map,roughnessMap:i.rough,bumpMap:i.rough,bumpScale:.35,envMapIntensity:1},s));return Hr={gun:t(11776688),dark:t(3817543,{roughness:.74}),bolt:t(10133672,{roughness:.5}),hole:new ut({color:461067,roughness:.9}),disc:t(12434877,{map:e.map,roughnessMap:e.rough,bumpMap:e.rough,roughness:.66}),plate:new ut({color:658447,metalness:.3,roughness:.62,roughnessMap:i.rough,envMapIntensity:.5}),slash:new ut({color:Wr(Vr,.4),emissive:Wr(Vr,.3),roughness:.5,metalness:.1}),trash:[i,e]}}function bb(){if(Hr){for(let i of Hr.trash)i.map.dispose(),i.rough.dispose();for(let i of Object.values(Hr))i.dispose&&i.dispose();Hr=null}}function xb(i,e=.012){let t=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;if(!s)return i;for(let r=0;r<t.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=t.getX(r),u=t.getY(r),h=t.getZ(r);s.setXY(r,(l>=a?c:h)*e+.31,(o>l&&o>a?h:u)*e+.17)}return i}var io=(i,e,t,n,s)=>{let r=new fe(xb(new yh(i,e,t,3,n)),s);return r.castShadow=!1,r.receiveShadow=!0,r};function wp(i,e,t,n){let s=new Pa(i.map(a=>new Ue(a[0],a[1]))),r=new cl(s,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:6});return new fe(xb(r),n)}function Sp(i,e,t,n,s=1.15){let r=new rt,a=new fe(new Pt(s,s*1.12,.7,20),i.bolt),o=new fe(new Pt(s*.5,s*.5,.2,6),i.hole),l=new fe(new xn(s*1.3,.2,6,22),i.hole);return a.rotation.x=o.rotation.x=Math.PI/2,o.position.z=.32,l.position.z=-.3,r.add(a,o,l),r.position.set(e,t,n),r}function v2(i,e,t){let n=new rt,s=new rt,r=(h,f)=>new Ue(h,f),a=new fe(new La([r(.01,0),r(e,0),r(e*1.01,.3),r(e*1.01,t*.26),r(e*.985,t*.33),r(e*.95,t*.34)],72),i.disc),o=new fe(new La([r(e*.95,t*.5),r(e*.985,t*.5),r(e*.99,t*.56),r(e*.99,t*.9),r(e*.965,t*.985),r(e*.93,t),r(e*.86,t),r(e*.845,t*.975),r(e*.82,t*.975),r(e*.805,t),r(.01,t)],72),i.disc),l=new fe(new Pt(e*.972,e*.972,t*.18,72,1,!0),new yt({color:Wr(Vr,1.05)}));l.position.y=t*.42;let c=new fe(new Pt(e*1.02,e*1.02,t*.9,72,1,!0),ro(Vr,.5,"a = max(0.0, 1.0 - abs(p.y)); a = a * a * a;"));c.position.y=t*.42,c.renderOrder=4,s.add(o);for(let h=0;h<12;h++){let f=h/12*Math.PI*2,d=new fe(new wt(h?.9:2.6,t*.22,.5),h?i.hole:i.slash);d.position.set(Math.sin(f)*e*.985,t*.73,Math.cos(f)*e*.985),d.rotation.y=f,s.add(d)}for(let h=0;h<6;h++){let f=(h+.5)/6*Math.PI*2,d=new fe(new Pt(.75,.85,.45,12),i.bolt);d.position.set(Math.sin(f)*e*.7,t+.15,Math.cos(f)*e*.7),s.add(d)}let u=new fe(new St(e*3.6,e*3.6),ro(Vr,.34,"a = smoothstep(1.0, 0.5, length(p)); a *= a;"));return u.rotation.x=-Math.PI/2,u.position.y=.08,u.renderOrder=1,n.add(a,l,s,c,u),n.traverse(h=>{h.isMesh&&h.material.isMeshStandardMaterial&&(h.castShadow=h.receiveShadow=!0)}),n.userData={turn:s,top:t,r:e,ring:l,light:h=>{l.material.color.copy(Wr(Vr,1.05*h)),c.material.uniforms.uK.value=.5*h,u.material.uniforms.uK.value=.34*h}},n}function vb(i,e){let t=x2(),n=e.tall,s=new on,r=new rt,a=e.dim==null?1:e.dim,o={sweep:{value:0},pulseL:{value:0},pulseR:{value:0}};s.environment=i,s.environmentIntensity=.95*(.55+.45*a),s.add(r);let l=[],c=X=>(l.push(X),X),u=Ii,h=n-f2,f=h-u,d=document.createElement("canvas");d.width=240,d.height=Math.round(240*f*1.22/(xi*1.3)),_h(d,e.seed||1);let g=c(Fl(d,!0)),b=new fe(new St(xi*1.3,f*1.22),c(new yt({map:g,color:new Be().setScalar(.7+.3*a)})));b.position.set(0,u+f/2,-Yt-2),r.add(b);let p=new fe(new St(xi*1.1,f),c(ro(wh,.16*a,"a = max(0.0, 1.0 - length(vec2(p.x * 0.9, (1.0 - p.y) * 0.62))); a *= a;")));p.position.set(0,u+f/2,-Yt-1),r.add(p);let m=new fe(new St(xi-3,f),c(new yt({color:135183,transparent:!0,opacity:.34,depthWrite:!1})));if(m.position.set(0,u+f/2,-Yt-1.5),r.add(m),e.tag){let X=c(gb(e.tag)),be=new fe(new St(36,36),c(new yt({map:X,transparent:!0,opacity:.3,depthWrite:!1})));be.position.set(e.tagAt?e.tagAt[0]:17,u+f*(e.tagAt?e.tagAt[1]:.74),-Yt-.6),be.renderOrder=1,r.add(be)}let v=new fe(new St(xi,f),c(new Rr({color:2056,opacity:.34,depthWrite:!1})));v.position.set(0,u+f/2,-Yt-.4),v.receiveShadow=!0,v.renderOrder=2,r.add(v);let _=new fe(new St(xi,Yt+2),c(new ut({color:2304302,metalness:.55,roughness:.5,map:t.gun.map,roughnessMap:t.gun.roughnessMap,envMapIntensity:.9})));_.rotation.x=-Math.PI/2,_.position.set(0,u,-Yt/2),_.receiveShadow=!0,r.add(_);let x=new fe(new St(64,Yt*.7),c(ro(wh,.2*a,d2)));x.rotation.x=-Math.PI/2,x.position.set(0,u+.05,-Yt*.5),x.renderOrder=1,r.add(x);let w=new fe(new St(xi,Yt+2),c(new yt({color:662042,transparent:!0,opacity:.8})));w.rotation.x=Math.PI/2,w.position.set(0,h,-Yt/2),r.add(w);let A=h-3.6,y=-Yt*.42,M=new rt,L=new fe(new el(1.25,42,8,20),c(new yt({color:Wr([.5,1,.94],2.6*(.45+.55*a))})));L.rotation.z=Math.PI/2;let T=io(52,2.2,5.4,1,t.dark);T.position.y=2.1,M.add(L,T);for(let X of[-1,1]){let be=new fe(new Pt(1.7,1.7,2.6,24),t.gun);be.rotation.z=Math.PI/2,be.position.x=X*22.6,M.add(be)}let D=new fe(new St(74,22),c(ro(wh,.62*a,p2)));D.position.z=3,D.renderOrder=6,M.add(D),M.position.set(0,A,y),r.add(M);let U=[],F=(X,be,we,Ce,Ae,se,Me,pe)=>{let ye=c(m2(Me));ye.uniforms.uDim.value=pe*(.6+.4*a),ye.uniforms.uLong.value=be,ye.uniforms.uSeed.value=U.length+(e.seed||1);let ce=new fe(new St(X,be),ye);return ce.position.set(we,Ce,Ae),ce.rotation.z=se||0,ce.renderOrder=5,r.add(ce),U.push(ce),ce},E=(u+n-3)/2,O=n-3-u;F(3,O,-48.3,E,-.6,Math.PI,o.pulseL,1),F(3,O,48.3,E,-.6,0,o.pulseR,1),F(1.9,O,-48.6,E,-Yt,Math.PI,o.pulseL,.5),F(1.9,O,48.6,E,-Yt,0,o.pulseR,.5),F(2.2,84,0,n-2.1,-.6,Math.PI/2,{value:0},.6),F(1.6,92,0,n-4,-Yt,Math.PI/2,{value:0},.45);let W=new fe(new St(76,1),c(ro(Vr,.75*a,"a = exp(-p.y * p.y * 7.0) * (smoothstep(0.1, 0.8, abs(p.x)) * 0.85 + 0.15) * smoothstep(1.0, 0.94, abs(p.x));")));W.position.set(0,n-1.4,-.2),W.renderOrder=6,r.add(W);let k=[-1,1].map(X=>{let be={value:new ct(0,0,9,0)},we=new fe(new St(Yt,f),c(b2(be)));we.material.uniforms.uDim.value=a,we.rotation.y=X>0?-Math.PI/2:Math.PI/2,we.position.set(X*ao,u+f/2,-Yt/2),we.renderOrder=4,r.add(we);let Ce=new fe(new St(Yt,1.4),c(new yt({color:Wr(wh,.3*a),transparent:!0,opacity:.5,side:Ot,depthWrite:!1})));return Ce.rotation.y=we.rotation.y,Ce.position.set(X*48.4,u+.7,-Yt/2),r.add(Ce),{s:X,hit:be}}),q=new fe(new St(94,O),c(g2(o.sweep)));q.position.set(0,E,0),q.renderOrder=8,r.add(q);let B=io(98,Ii,12,1.2,t.dark);B.position.set(0,Ii/2,-5.2),r.add(B);let H=io(82,2.3,4,.7,t.gun);H.position.set(0,Ii-1.1,.2);let ne=io(82,3,4,.8,t.gun);ne.position.set(0,1.5,.2),r.add(H,ne);let G=io(81,Ii-5.4,1.4,.4,t.plate);G.position.set(0,(Ii+.8)/2,.7),r.add(G);for(let X=0;X<3;X++){let be=wp([[0,0],[2.6,0],[5.6,5.8],[3,5.8]],.2,.08,t.slash);be.position.set(26.2+X*4.1,(Ii+.8)/2-2.9,1.5),r.add(be)}for(let X of[-1,1]){let be=wp([[0,.4],[2.6,-1.4],[9,-1.4],[9,Ii-3],[6.6,Ii+1.4],[0,Ii+1.4]].map(Ae=>[X*(-51+Ae[0])*-1,Ae[1]]),5,.55,t.gun);be.position.z=-2.6,r.add(be);let we=wp([[0,0],[0,-8.6],[4.2,-8.6],[5.4,-5.6],[8.8,-4.6],[9.8,0],[2.4,0]].map((Ae,se)=>[X*(51-Ae[0]-(se===0?1.8:0)),n+1+Ae[1]]),4.4,.5,t.gun);we.position.z=-2.2,r.add(we),r.add(Sp(t,X*46.6,4.6,3.2),Sp(t,X*46.6,Ii-4.2,3.2),Sp(t,X*48,n-3,2.9,1.05));let Ce=io(4.6,4.6,3,.8,t.dark);Ce.position.set(X*47,n-6,-Yt+1),r.add(Ce)}let j=(e.pedestals||[]).map(X=>{let be=v2(t,X.r,X.h);return be.position.set(X.x,u,X.z),be.userData.light(.55+.45*a),r.add(be),be}),V=new Ti(16774376,2.5*a,0,.42,.6,0);V.position.set(-74,n+96,150),V.target.position.set(0,u+f*.36,-Yt/2),s.add(V,V.target),e.shadows&&(V.castShadow=!0,V.shadow.mapSize.set(768,768),V.shadow.camera.near=60,V.shadow.camera.far=420,V.shadow.bias=-6e-4,V.shadow.normalBias=.25);let Y=new Zn(7337444,1.15*a,150,.5);Y.position.set(0,A-3,y);let Q=new Zn(16722600,.85*a,90,.4);Q.position.set(34,u+6,-6);let ve=new js(13627114,1839152,.42*(.4+.6*a));return s.add(Y,Q,ve),{scene:s,group:r,peds:j,lights:{key:V,cy:Y,mg:Q,hemi:ve},tall:n,floor:u,roof:h,uniforms:o,camera:y2(n),sweep(X){o.sweep.value=X},struck(X,be,we,Ce,Ae){let se=k[X>0?1:0],Me=Ce>=0&&Ce<1.2;se.hit.value.set((X>0?1:-1)*(we+Yt/2),be-(u+f/2),Me?Ce:9,Me?Ae:0),(X>0?o.pulseR:o.pulseL).value=Me?Ae*Math.exp(-Ce*7):0},drop(){for(let X of l)X.dispose();r.traverse(X=>{X.geometry&&X.geometry.dispose()}),V.shadow&&V.shadow.map&&V.shadow.map.dispose()}}}function y2(i){let e=new ys,t=0,n=i*.54,s=Mh*.5,r=Mh+Yt+60,a=s/Mh;return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeTranslation(t,n,Mh),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.makePerspective((-xi/2-so-t)*a,(xi/2+so-t)*a,(i+so-n)*a,(-so-n)*a,s,r),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}var yb="#b02bff",Ap=[],ei=(...i)=>`uV[${Ap.push(i)-1}]`,_b=i=>{let e=Math.max(...i),t=e-Math.min(...i),[n,s,r]=i;return[t?((e===n?(s-r)/t:e===s?2+(r-n)/t:4+(n-s)/t)+6)%6:0,e?t/e:0,e]},_2=(i,e,t)=>[5,3,1].map(n=>{let s=(n+i)%6;return t-t*e*Math.max(0,Math.min(s,4-s,1))});function M2(i){let e=s=>_b([1,3,5].map(r=>parseInt(s.slice(r,r+2),16)/255)),t=e(yb),n=e(i||yb);return Ap.map(s=>{let r=_b(s);return new R(..._2((r[0]+n[0]-t[0]+6)%6,Math.min(1,r[1]*n[1]/t[1]),r[2]*n[2]/t[2]))})}var w2=`float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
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
  vec4 c = vec4(${ei(.46,.06,.82)} * exp(-near * 3.4) * 0.34 * lit, 0.0) * smoothstep(1.8, 1.2, d);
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
      vec3 v = mix(${ei(.2,.012,.42)}, ${ei(.53,.055,.9)}, smoothstep(0.05, 0.95, deep * (0.62 + 0.55 * sw)));
      v = mix(v, ${ei(.8,.24,1)}, 0.55 * exp(-down * 0.9) + 0.40 * exp(-y * 0.55) * deep);                    // brighter under its surface and in its foot
      v += ${ei(.42,.1,.6)} * 0.55 * pow(sw, 3.0) * deep;
      v += ${ei(.62,.2,.9)} * 0.42 * g1(x, -0.70, 0.10) * smoothstep(0.0, 1.0, down) + ${ei(.4,.08,.66)} * 0.30 * g1(x, 0.74, 0.06);   // light caught down its sides
      vec3 b = bubbles(p, 0.62, 0.42, 0.115, 3.0, 0.30 + 0.35 * uBusy) + bubbles(p + vec2(0.17, 0.0), 0.40, 0.66, 0.055, 9.0, 0.26 + 0.4 * uBusy) + bubbles(p, 0.95, 0.30, 0.17, 21.0, 0.13);
      v = mix(v, v * 0.75 + ${ei(.06,0,.12)}, min(1.0, b.y) * 0.5) + ${ei(.86,.52,1)} * b.x * 0.62 + vec3(1.0, 0.92, 1.0) * b.z * 0.85;
      t = over(vec4(v, 1.0) * inside * under, t);
      float wet = clamp((y - (top - oval)) / max(0.001, 2.0 * oval), 0.0, 1.0);
      vec3 sc = mix(${ei(.93,.5,1)}, ${ei(.62,.16,.92)}, wet) + vec3(0.5, 0.4, 0.5) * g1(x, -0.3, 0.16) * 0.8;
      t = over(vec4(sc, 1.0) * surf, t);
      t.rgb += ${ei(1,.72,1)} * inside * exp(-pow((y - (top - oval)) / 0.035, 2.0)) * 0.55;                 // the bright line of its near edge
      t.rgb += ${ei(.5,.1,.8)} * inside * (1.0 - under) * exp(-max(0.0, y - top) * 1.3) * 0.16;               // and its glow on the glass over it
    }
    // ---------- the glass over it: bright where it turns away, long reflections of the lab's lamps ----------
    float turn = pow(r, 14.0), wob = 0.02 * sin(y * 0.55) + 0.012 * sin(y * 1.7 + 1.0);
    vec3 tint = mix(vec3(0.62, 0.95, 0.93), ${ei(.86,.62,1)}, lit);
    float walls = turn * 0.50 + g1(r, 0.885, 0.022) * 0.34 + g1(r, 0.985, 0.02) * 0.30;
    float lamp = g1(x + wob, -0.56, 0.085) * (0.30 + 0.34 * smoothstep(0.35, 0.8, n2(vec2(2.0, y * 0.33)))) + g1(x + wob, -0.40, 0.022) * 0.16 + g1(x - wob, 0.60, 0.035) * 0.22 * (0.4 + 0.6 * n2(vec2(7.0, y * 0.5)));
    lamp *= smoothstep(0.25, 1.4, y) * smoothstep(0.0, 1.2, lip);
    lamp += 0.85 * exp(-pow((x + 0.42) / 0.17, 2.0) - pow((y - 0.52) / 0.10, 2.0));                                  // a glint on its round foot
    t.rgb += tint * walls + vec3(0.95, 0.98, 1.0) * lamp; t.a = min(1.0, t.a + walls * 0.6 + lamp * 0.5);
    t.rgb += vec3(0.80, 1.0, 0.98) * (exp(-pow((lip - 0.10) / 0.06, 2.0)) * 0.8 + exp(-pow((lip - 0.34) / 0.05, 2.0)) * 0.22) * smoothstep(1.2, 0.5, r * 0.8);   // its lip
    c = over(t * glass, c);
  }
  gl_FragColor = vec4(min(c.rgb, vec3(1.0)), min(1.0, c.a + dot(c.rgb, vec3(0.3)) * 0.2));
}`;function Mb(i){let e={uV:{value:M2(i)},uLen:{value:30},uLevel:{value:0},uTilt:{value:0},uTime:{value:0},uBusy:{value:0},uPx:{value:.03},uBox:{value:new ct(-1.8,-1,1.8,31)}},t=new xt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,vertexShader:"uniform vec4 uBox; varying vec2 p; void main() { p = mix(uBox.xy, uBox.zw, uv); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uLen, uLevel, uTilt, uTime, uBusy, uPx; uniform vec3 uV[${Ap.length}]; varying vec2 p;
`+w2}),n=new on,s=new On(-.5,.5,.5,-.5,-1,1),r=new fe(new St(1,1),t);return r.frustumCulled=!1,n.add(r),{scene:n,cam:s,u:e,drop(){t.dispose(),r.geometry.dispose()}}}var S2=["index","middle","ring","pinky","thumb"],oo=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},wb=[.97,.58,.12].map(i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Sb(i,e){let t=i.n,n=oo(i.pos,Uint16Array),s=oo(i.nrm,Int8Array),r=oo(i.ao,Uint8Array),a=oo(i.dig,Uint8Array),o=oo(i.wt,Uint8Array),l=oo(i.idx,Uint16Array).slice(),c=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t);for(let F=0;F<t;F++){for(let E=0;E<3;E++){let O=E?1:-1;c[F*3+E]=O*(i.lo[E]+n[F*3+E]/65535*(i.hi[E]-i.lo[E])),u[F*3+E]=O*s[F*3+E]/127,h[F*3+E]=wb[E]*(.42+.58*r[F]/255)}f[F]=o[F]/255}for(let F=0;F<l.length;F+=3){let E=l[F+1];l[F+1]=l[F+2],l[F+2]=E}let d=i.digits.map(F=>{let E=W=>[-W[0],W[1],W[2]];return{name:F.name,B:E(F.B),u:E(F.u),n:E(F.n),lat:E(F.lat),L:F.L,r:F.r}}),g=new pt,b=new Float32Array(c),p=new Float32Array(u);g.setAttribute("position",new je(b,3)),g.setAttribute("normal",new je(p,3)),g.setAttribute("color",new je(h,3)),g.setIndex(new je(l,1));let m=9,v=-9,_=9,x=-9;for(let F=0;F<t;F++)if(c[F*3+1]<.5){let E=c[F*3],O=c[F*3+2];m=Math.min(m,E),v=Math.max(v,E),_=Math.min(_,O),x=Math.max(x,O)}let w={x:(m+v)/2,z:(_+x)/2,rx:(v-m)/2,rz:(x-_)/2},A=new fe(g,e);A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0;let y=[0,0,0,0,0,0];function M(F,E,O,W,k,q,B,H,ne){let G=F.B,j=F.u,V=W-G[0],Y=k-G[1],Q=q-G[2],ve=V*j[0]+Y*j[1]+Q*j[2];if(ve<=0||Math.abs(E)<1e-4){y[0]=W,y[1]=k,y[2]=q,y[3]=B,y[4]=H,y[5]=ne;return}let J=V*O[0]+Y*O[1]+Q*O[2],X=F.L/E,be=ve/X,we=Math.cos(be),Ce=Math.sin(be),Ae=(X-J)*Ce,se=X-(X-J)*we;y[0]=G[0]+V-ve*j[0]-J*O[0]+Ae*j[0]+se*O[0],y[1]=G[1]+Y-ve*j[1]-J*O[1]+Ae*j[1]+se*O[1],y[2]=G[2]+Q-ve*j[2]-J*O[2]+Ae*j[2]+se*O[2];let Me=B*j[0]+H*j[1]+ne*j[2],pe=B*O[0]+H*O[1]+ne*O[2],ye=Me*we-pe*Ce-Me,ce=Me*Ce+pe*we-pe;y[3]=B+ye*j[0]+ce*O[0],y[4]=H+ye*j[1]+ce*O[1],y[5]=ne+ye*j[2]+ce*O[2]}let L=new Float32Array(10).fill(9);function T(F,E){let O=!0;for(let W=0;W<5;W++)(Math.abs(L[W]-F[W])>1e-4||Math.abs(L[W+5]-E[W])>1e-4)&&(O=!1);if(!O){for(let W=0;W<5;W++)L[W]=F[W],L[W+5]=E[W];for(let W=0,k=0;W<t;W++,k+=3){let q=a[W];if(q>4)continue;let B=d[q],H=c[k],ne=c[k+1],G=c[k+2],j=f[W];M(B,E[q],B.lat,H,ne,G,u[k],u[k+1],u[k+2]),M(B,F[q],B.n,y[0],y[1],y[2],y[3],y[4],y[5]),b[k]=H+(y[0]-H)*j,b[k+1]=ne+(y[1]-ne)*j,b[k+2]=G+(y[2]-G)*j,p[k]=u[k]+(y[3]-u[k])*j,p[k+1]=u[k+1]+(y[4]-u[k+1])*j,p[k+2]=u[k+2]+(y[5]-u[k+2])*j}g.attributes.position.needsUpdate=!0,g.attributes.normal.needsUpdate=!0}}function D(F,E,O,W){let k=d[F],q=W*k.L,B=k.B[0]+k.u[0]*q,H=k.B[1]+k.u[1]*q,ne=k.B[2]+k.u[2]*q;return M(k,O,k.lat,B,H,ne,0,0,1),M(k,E,k.n,y[0],y[1],y[2],0,0,1),[y[0],y[1],y[2]]}function U(F,E,O,W=.35){return d.map((k,q)=>{let B=ne=>{let G=1e9;for(let j=.3;j<=1.001;j+=.1){let V=D(q,ne,O[q],j);G=Math.min(G,Math.hypot(V[0]-F[0],V[1]-F[1],V[2]-F[2]))}return G-E-k.r*.82+W},H=-.4;for(;H<2.4&&B(H)>0;)H+=.02;return Math.min(H,2.4)})}return{mesh:A,digits:d,names:S2,wrist:w,pose:T,along:D,grip:U,tris:l.length/3}}var qr=26,Cs=28;function Ab(i,e){let t=(qr+1)*(Cs+1),n=new pt,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=[];for(let m=0;m<qr;m++)for(let v=0;v<Cs;v++){let _=m*(Cs+1)+v,x=_+Cs+1;o.push(_,x,_+1,x,x+1,_+1)}for(let m=0;m<=qr;m++)for(let v=0;v<=Cs;v++){let _=(m*(Cs+1)+v)*3,x=m/qr,w=.42+.58*Math.min(1,.45+x*1.2);for(let A=0;A<3;A++)a[_+A]=wb[A]*w}n.setAttribute("position",new je(s,3)),n.setAttribute("normal",new je(r,3)),n.setAttribute("color",new je(a,3)),n.setIndex(o);let l=new fe(n,e);l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0;let c=[0,1,2,3].map(()=>new R),u=new R,h=new R,f=new R,d=new R,g=new R,b=i.wrist;function p(m,v,_,x,w){let A=h.set(0,1,0).applyQuaternion(_).clone(),y=v.clone().addScaledVector(new R(b.x,0,b.z).applyQuaternion(_),x),M=Math.max(4,y.distanceTo(m));c[0].copy(m),c[1].copy(m).y+=M*.45,c[3].copy(y).addScaledVector(A,.5*x),c[2].copy(y).addScaledVector(A,-M*.42);let L=Math.min(1.35,Math.max(.72,Math.sqrt(w/M))),T=new R(1,0,0).applyQuaternion(_),D=0;for(let U=0;U<=qr;U++){let F=U/qr,E=1-F,O=E*E*E,W=3*E*E*F,k=3*E*F*F,q=F*F*F;u.set(0,0,0).addScaledVector(c[0],O).addScaledVector(c[1],W).addScaledVector(c[2],k).addScaledVector(c[3],q),g.set(0,0,0).addScaledVector(c[0],-3*E*E).addScaledVector(c[1],3*E*E-6*E*F).addScaledVector(c[2],6*E*F-3*F*F).addScaledVector(c[3],3*F*F);let B=g.length()||1;g.divideScalar(B),f.copy(T).addScaledVector(g,-T.dot(g)).normalize(),d.crossVectors(f,g).normalize();let H=Math.sin(Math.PI*Math.min(1,F*1.04)),ne=1+(L-1)*H,G=1.28*E*E*E*E,j=(b.rx*.985*(1-.1*H)*ne+G)*x,V=(b.rz*.985*(1-.02*H)*ne+(b.rx-b.rz)*.7*E*E+G)*x,Y=U?(j-D)/(B/qr):-.3;D=j;for(let Q=0;Q<=Cs;Q++){let ve=Q/Cs*Math.PI*2,J=Math.cos(ve),X=Math.sin(ve),be=(U*(Cs+1)+Q)*3,we=J/j,Ce=X/V,Ae=Math.hypot(we,Ce),se=we/Ae,Me=Ce/Ae;s[be]=u.x+f.x*J*j+d.x*X*V,s[be+1]=u.y+f.y*J*j+d.y*X*V,s[be+2]=u.z+f.z*J*j+d.z*X*V,r[be]=f.x*se+d.x*Me-g.x*Y,r[be+1]=f.y*se+d.y*Me-g.y*Y,r[be+2]=f.z*se+d.z*Me-g.z*Y}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}return{mesh:l,pose:p}}function A2(i){let n=()=>{let p=document.createElement("canvas");return p.width=1024,p.height=512,p},s=n(),r=n(),a=s.getContext("2d",{willReadFrequently:!0}),o=r.getContext("2d");a.fillStyle="#241f2b",a.fillRect(0,0,1024,512),i&&a.drawImage(i,0,0,1024,512);let l=a.getImageData(0,0,1024,512),c=o.createImageData(1024,512),u=l.data,h=c.data,f=83;for(let p=0,m=0;p<512;p++)for(let v=0;v<1024;v++,m+=4){let _=u[m],x=u[m+1],w=u[m+2],A=(_*.3+x*.59+w*.11)/255,y=p<f,M=A>.5||_+x+w<12,L=M?0:Math.min(1,Math.max(0,(_-w-8)/60)),T=M?1:.82+1.5*Math.min(.24,A);if(y){let D=M?1:.7+2.2*A;u[m]=112*D,u[m+1]=116*D,u[m+2]=126*D}else u[m]=122*T+62*L,u[m+1]=22*T+46*L,u[m+2]=196*T;u[m+3]=255,h[m]=0,h[m+1]=y?96:84+120*L,h[m+2]=y?225:0,h[m+3]=255}a.putImageData(l,0,0),o.putImageData(c,0,0);let d=512,g=246;a.fillStyle=a.strokeStyle="#12071c",a.lineCap="round",a.lineJoin="round";for(let p of[-1,1])a.save(),a.translate(d+p*33,g-44),a.rotate(.05),a.beginPath(),a.ellipse(0,0,14.5,35,0,0,7),a.fill(),a.restore();a.lineWidth=12,a.beginPath(),a.moveTo(d-86,g+10),a.bezierCurveTo(d-58,g+84,d+58,g+84,d+86,g+10),a.stroke(),a.lineWidth=9;for(let p of[-1,1])a.beginPath(),a.moveTo(d+p*98,g+15),a.quadraticCurveTo(d+p*88,g+4,d+p*74,g+2),a.stroke();let b=(p,m)=>{let v=new Zt(p);return v.colorSpace=m?He:Qt,v.flipY=!1,v.wrapS=An,v.anisotropy=8,v};return{map:b(s,!0),rough:b(r,!1)}}var Zi=18,$i=18,T2=1.05,E2=.125;function R2(){let i=(Zi+1)*($i+1),e=new pt,t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*3),r=[];for(let c=0;c<Zi;c++)for(let u=0;u<$i;u++){let h=c*($i+1)+u,f=h+$i+1;r.push(h,h+1,f,f,h+1,f+1)}let a=(c,u)=>Math.abs(Math.cos(1.5*(u/$i*Math.PI*2-c/Zi*11)));for(let c=0;c<=Zi;c++)for(let u=0;u<=$i;u++){let h=(c*($i+1)+u)*3,f=.35+.65*a(c,u),d=c>Zi-2?1.15:1;s[h]=.8*f*d,s[h+1]=.64*f*f*d,s[h+2]=.42*f*f*d}for(let[c,u]of[["position",t],["normal",n],["color",s]])e.setAttribute(c,new je(u,3));e.setIndex(r);let o=new fe(e,new ut({vertexColors:!0,roughness:.85,metalness:0}));o.frustumCulled=!1,o.castShadow=!0;function l(c,u){let h=0,f=1.18,d=0,g=T2/Zi;for(let b=0;b<=Zi;b++){let p=b/Zi,m=p*(.45+.55*p),v=c*m,_=u*m,x=Math.sin(v),w=Math.sin(_),A=Math.sqrt(Math.max(.02,1-x*x*.98-w*w*.98))*(Math.abs(v)>1.57?-1:1),y=Math.hypot(x,A,w);b&&(h+=x/y*g,f+=A/y*g,d+=w/y*g);let M=[x/y,A/y,w/y],L=[M[1],-M[0],0],T=Math.hypot(L[0],L[1])||1;L[0]/=T,L[1]/=T;let D=[M[1]*0-M[2]*L[1],M[2]*L[0]-M[0]*0,M[0]*L[1]-M[1]*L[0]];for(let U=0;U<=$i;U++){let F=U/$i*Math.PI*2,E=Math.cos(F),O=Math.sin(F),W=E2*(.8+.2*a(b,U))*(b===Zi?.12:b>Zi-3?1.12:1),k=(b*($i+1)+U)*3,q=L[0]*E+D[0]*O,B=L[1]*E+D[1]*O,H=L[2]*E+D[2]*O;t[k]=h+q*W,t[k+1]=f+B*W,t[k+2]=d+H*W,n[k]=q,n[k+1]=B,n[k+2]=H}}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0}return{mesh:o,pose:l}}function Tb(i){let e=null;i.scene.updateMatrixWorld(!0),i.scene.traverse(d=>{d.isMesh&&!e&&(e=d)});let t=A2(e.material.map&&e.material.map.image),n=new rt,s=new rt,r=new jt({map:t.map,roughnessMap:t.rough,metalnessMap:t.rough,roughness:1,metalness:1,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:1,emissive:new Be(.16,.01,.24),emissiveMap:t.map,emissiveIntensity:1.5}),a=e.geometry.clone(),o=a.attributes.position,l=a.attributes.normal,c=new R,u=new R;for(let d=0;d<o.count;d++){c.fromBufferAttribute(o,d);let g=c.length(),b=c.y/g,p=Math.min(1,Math.max(0,(.87-b)/.05));p&&(u.fromBufferAttribute(l,d).multiplyScalar(1-p).addScaledVector(c,p/g).normalize(),c.multiplyScalar(1+(1/g-1)*p),o.setXYZ(d,c.x,c.y,c.z),l.setXYZ(d,u.x,u.y,u.z))}let h=new fe(a,r);e.matrixWorld.decompose(h.position,h.quaternion,h.scale),h.castShadow=h.receiveShadow=!0;let f=R2();return f.pose(.9,0),n.add(h,f.mesh),s.add(n),{group:s,spin:n,ball:h,fuse:f,drop(){t.map.dispose(),t.rough.dispose(),r.dispose(),a.dispose(),f.mesh.material.dispose(),e.material.map&&e.material.map.dispose()}}}var es=4,et={let:1.1,wall:1.46,off:1.54,catch:2.2},lo=1.7,rr=10.6,Nl=135,uo={x:-17,z:-25,r:17.5,h:6.2},C2=15,Ul=[.6,15.2,0],Xr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ol=(i,e,t)=>i+(e-i)*t,kl=[[0,-.6,15,5,34,1,0],[.22,-.7,15.1,5,34,1,0],[.8,-3,8.8,18,25,1.03,0],[.95,-3.2,8,19,25,1.04,0],[1.1,-.2,15.2,4,47,.5,.2],[1.24,2.6,18,-15,60,-.22,.8],[1.38,3.9,18,-26,62,-.3,1],[1.72,-.6,14,1,48,.12,.6],[2,4,18.4,-13,50,-.14,1],[2.2,1.8,16.4,-7,45,.16,.8],[2.38,-3.2,11.2,16,34,1,0],[2.64,-1.2,14.8,6,34,1,0],[3.1,-.6,15,5,34,1,0]];function P2(i){let e=kl.length,t=r=>kl[(r%e+e)%e][0]+es*Math.floor(r/e),n=r=>kl[(r%e+e)%e][i],s=kl.map((r,a)=>{let o=(n(a)-n(a-1))/(t(a)-t(a-1)),l=(n(a+1)-n(a))/(t(a+1)-t(a));return o*l<=0?0:2*o*l/(o+l)*1.12});return r=>{r=(r%es+es)%es;let a=e-1;for(;a>0&&kl[a][0]>r;)a--;let o=t(a),l=t(a+1),c=l-o,u=(r-o)/c,h=s[a]*c,f=s[(a+1)%e]*c,d=u*u,g=d*u;return(2*g-3*d+1)*n(a)+(g-2*d+u)*h+(3*d-2*g)*n(a+1)+(g-d)*f}}var co=[1,2,3,4,5,6].map(P2),Qi=(i,e,t,n,s)=>{let r=i-e;return r<0||r>s?0:Math.sin(r*t*Math.PI*2)*Math.exp(-r*n)*(1-Xr(s*.6,s,r))};function Tp(i){let e=Sb(i.hand,i.rubber),t=Ab(e,i.rubber),n=Tb(i.bomb),s=new rt,r=new rt;e.mesh.scale.setScalar(lo),r.add(e.mesh),s.add(r,t.mesh,n.group);let a=rr/lo,o=3.1;Ul[2]=o+a*.93;let l=[.12,.1,.1,.12,.1],c=e.grip(Ul,a,[0,0,0,0,0]),u=i.floor+uo.h,h=new R(uo.x,u+.6,uo.z),f=new It,d=new mn,g=new R,b=new R;function p(X){let be=co[0](X)+1.7*Qi(X,et.let+.16,3.1,4.6,.8)*.5+1.5*Qi(X,et.catch+.22,3,3.6,1.3),we=co[1](X)+1.6*Qi(X,et.catch+.2,3.4,3.8,1.3)+.35*Math.sin(X/es*Math.PI*4),Ce=co[2](X)+5*Qi(X,et.catch+.24,2.9,3.2,1.4)+.8*Math.sin(X/es*Math.PI*4+1),Ae=co[3](X);return{x:uo.x+be,y:u+we,z:uo.z,lean:Ce*Math.PI/180,yaw:Ae*Math.PI/180}}let m=(X,be)=>be.setFromEuler(d.set(.06,X.yaw,0,"YXZ")).premultiply(v.setFromAxisAngle(_,X.lean)),v=new It,_=new R(0,0,1),x=(X,be)=>{let we=p(X);return m(we,w),be.set(Ul[0],Ul[1],Ul[2]).multiplyScalar(lo).applyQuaternion(w).add(A.set(we.x,we.y,we.z))},w=new It,A=new R,y=x(et.let,new R),M=x(et.catch,new R),L=ao-rr,T=et.catch-et.let,D=(M.y-y.y)/T+Nl*T/2,U=(L-y.x)/(et.wall-et.let),F=(L-M.x)/(et.catch-et.off),E=et.off-et.wall,O=E*F/(F+U),W=U*O*2/Math.PI;function k(X,be){let we=X-et.let,Ce=y.y+D*we-Nl*we*we/2,Ae=Ol(y.z,M.z,Xr(0,1,we/T)),se=X<et.wall?y.x+U*we:X<et.off?L+W*(X-et.wall<O?Math.sin((X-et.wall)/O*Math.PI/2):Math.cos((X-et.wall-O)/(E-O)*Math.PI/2)):L-F*(X-et.off);return be.set(se,Ce,Ae)}let q={y:y.y+D*(et.wall-et.let)-Nl*(et.wall-et.let)**2/2,z:Ol(y.z,M.z,Xr(0,1,(et.wall-et.let)/T))},B=-.7;function H(X){let be=p(X).lean,we=p(et.let).lean+B,Ce=p(et.catch).lean+B+Math.PI*2;if(X<=et.let||X>=et.catch)return be+B;if(X<et.wall)return Ol(we,.02,1-(1-(X-et.let)/(et.wall-et.let))**1.15);if(X<et.off)return Ol(.02,.2,(X-et.wall)/E);let Ae=(X-et.off)/(et.catch-et.off);return Ol(.2,Ce,Ae*(1.08-.08*Ae))}let ne=[0,0,0,0,0],G=[0,0,0,0,0],j=[0,.012,.028,.045,-.012],V=[.14,.02,-.12,-.2,.16],Y={t:0,ball:new R,held:!0,curl:ne,squash:1,lean:0};function Q(X){X=(X%es+es)%es;let be=p(X);m(be,f),r.position.set(be.x,be.y,be.z),r.quaternion.copy(f),t.pose(h,r.position,f,lo,C2);let we=(x(X+.02,g).x-x(X-.02,b).x)/.04,Ce=.1*Qi(X,et.catch+.12,6,7,.7)+.16*Qi(X,et.let+.1,5,6,.6);for(let $e=0;$e<5;$e++){let z=co[4](X-j[$e]),P=l[$e],ee=(1-Math.min(1,Math.max(0,z)))*Math.max(-.35,Math.min(.5,-we*.0016)),ie=$e<4?Xr(0,.11,X-3.3-(3-$e)*.085)*(1-Xr(.12,.2,X-3.3-(3-$e)*.085)):0;ne[$e]=P+(c[$e]-P)*z+ee*($e===4?.4:1)+Ce*($e===4?.5:1)-.42*ie,G[$e]=V[$e]*co[5](X-j[$e])}e.pose(ne,G);let Ae=X>et.let&&X<et.catch,se=Y.ball;Ae?k(X,se):x(X,se);let Me=1,pe=0;if(X>=et.wall&&X<=et.off)Me=Math.max(.5,(ao-se.x)/rr);else if(X>et.off&&X<et.off+.5&&Ae)Me=1+.13*Math.sin((X-et.off)*Math.PI*2*7.5)*Math.exp(-(X-et.off)*8);else if(X>et.let&&X<et.wall)Me=1+.07*Xr(et.let,et.let+.08,X)*(1-Xr(et.wall-.06,et.wall,X)),pe=Math.atan2(D-Nl*(X-et.let),U);else if(X>=et.catch){let $e=X-et.catch;Me=1-.2*Math.sin(Math.min(1,$e/.16)*Math.PI)*($e<.16?1:0)+.07*Qi(X,et.catch+.16,6,7,.7),pe=.5}let ye=1/Math.sqrt(Me),ce=H(X);n.group.position.copy(se),n.group.rotation.set(0,0,pe),n.group.scale.set(rr*Me,rr*ye,rr*ye),n.spin.rotation.set(0,.16,ce-pe,"ZYX");let Ge=(H(X-.03)-H(X-.06))/.03,ze=Math.abs(Ge)>30?0:Ge,Qe=Math.max(-1.1,Math.min(1.1,ze*.085));return n.fuse.pose(.85+Qe+.5*Qi(X,et.wall+.02,5,5,.6)+.55*Qi(X,et.catch+.03,4.2,4.5,1.1),.25+.3*Qi(X,et.catch+.05,3.4,4,1.2)),i.struck(1,q.y,q.z,X-et.wall,1),Y.t=X,Y.held=!Ae,Y.squash=Me,Y.lean=be.lean,Y}function ve(X){Q(X);let be=[1e9,-1e9,1e9,-1e9,-1e9];s.updateMatrixWorld(!0);for(let we of[e.mesh,t.mesh]){let Ce=we.geometry.attributes.position;for(let Ae=0;Ae<Ce.count;Ae+=3)g.fromBufferAttribute(Ce,Ae).applyMatrix4(we.matrixWorld),be[0]=Math.min(be[0],g.x),be[1]=Math.max(be[1],g.x),be[2]=Math.min(be[2],g.z),be[3]=Math.max(be[3],g.z),be[4]=Math.max(be[4],g.y)}return be}function J(X){Q(X);let be=[];for(let we=0;we<5;we++){let Ce=1e9;for(let Ae=.2;Ae<=1.001;Ae+=.1){let se=e.along(we,ne[we],G[we],Ae);g.set(se[0],se[1],se[2]).multiplyScalar(lo).applyQuaternion(r.quaternion).add(r.position),Ce=Math.min(Ce,g.distanceTo(Y.ball))}be.push(Ce-rr-e.digits[we].r*lo*.82)}return be}return{group:s,loop:es,at:Q,gaps:J,reach:ve,marks:et,r:rr,seat:X=>x(X,new R).toArray(),fly:X=>k(X,new R).toArray(),speed:{out:[U,D],back:[-F,D-Nl*T]},shut:c,drop(){n.drop(),e.mesh.geometry.dispose()}}}Tp.pedestals=[uo,{x:26,z:-25,r:14,h:5.2}];var Rp=14,I2=17,Cp={x:0,z:-27,r:25,h:7},L2=Math.PI*2,Ep=(i,e,t)=>{let n=Math.abs((i-e+1.5)%1-.5),s=Math.min(1,Math.max(0,1-n/t));return s*s*(3-2*s)},D2=i=>{let e=i/Rp;return[Ep(e,.2,.13),Ep(e,.5,.14),Ep(e,.8,.13)]},F2=`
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
`;function Ah(i){let e=new rt,t={value:new ct},n={value:0},s=i.floor+Cp.h,r=s+(i.roof-s)*.46,a=Math.min(I2,(i.roof-s)*.27),o=new jt({color:328713,metalness:.25,roughness:.13,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});o.onBeforeCompile=h=>{h.uniforms.uForm=t,h.uniforms.uTurn=n,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+F2).replace("#include <beginnormal_vertex>",`vec3 lfN = normalize(position), lfT = normalize(abs(lfN.y) < 0.9 ? cross(vec3(0.0, 1.0, 0.0), lfN) : cross(vec3(1.0, 0.0, 0.0), lfN)), lfB = cross(lfN, lfT);
        vec3 lf0 = lfP(lfN), objectNormal = normalize(cross(lfP(normalize(lfN + lfT * 0.02)) - lf0, lfP(normalize(lfN + lfB * 0.02)) - lf0));`).replace("#include <begin_vertex>","vec3 transformed = lf0;"),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`float lfE = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6); outgoingLight += vec3(0.62, 0.50, 1.0) * lfE * 1.15; // the light behind it, round its edge
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"case:mystery";let l=new fe(new Pn(1,96,72),o);l.scale.setScalar(a),l.position.set(0,r,Cp.z),l.frustumCulled=!1,e.add(l);let c=new xt({transparent:!0,depthWrite:!1,blending:Ss,uniforms:{uK:{value:1},uW:{value:0}},vertexShader:"varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 p; uniform float uK, uW; void main() { float d = length(p), a = atan(p.y, p.x), s = 0.86 + 0.09 * sin(a * 3.0 + uW) * sin(a * 2.0 - uW * 2.0) + 0.04 * sin(a * 5.0 + uW * 3.0), e = smoothstep(1.0, 0.0, d / s); gl_FragColor = vec4((vec3(0.42, 0.20, 1.0) * e * e * 0.85 + vec3(0.95, 0.92, 1.0) * pow(e, 5.0) * 1.5) * uK, 1.0); }"}),u=new fe(new St(a*6.4,a*6.4),c);return u.position.set(0,r,-Yt+1.5),u.renderOrder=2,e.add(u),{group:e,loop:Rp,at(h){let f=h/Rp,d=f*L2,[g,b,p]=D2(h);t.value.set(g,b,p,0),n.value=d,l.rotation.set(.16*Math.sin(d*2),.5*Math.sin(d)+g*.15,.12*Math.sin(d*3)),l.position.y=r+a*.07*Math.sin(d*4);let m=1+.02*Math.sin(d*6);l.scale.set(a*m,a/m,a*m),c.uniforms.uK.value=.85+.15*Math.sin(d*5),c.uniforms.uW.value=d},drop(){l.geometry.dispose(),u.geometry.dispose(),o.dispose(),c.dispose()}}}Ah.pedestals=[Cp];Ah.shadows=!1;var N2={catch:Tp,mystery:Ah},Pp={one:[{x:0,z:-26,r:26,h:6.6}],two:[{x:-22,z:-26,r:18.5,h:6},{x:22,z:-26,r:17,h:6}]},Eb=/float depth = texture2D\( shadowMap, shadowCoord\.xy \)\.r;[\s\S]*?#endif/;if(!Eb.test(mt.shadowmap_pars_fragment))throw new Error("three has changed its plain shadows: tools/arena3d/cases/index.mjs");mt.shadowmap_pars_fragment=mt.shadowmap_pars_fragment.replace(Eb,`vec2 lfP = shadowCoord.xy * shadowMapSize - 0.5, lfB = floor( lfP ), lfF = lfP - lfB; vec4 lfX = vec4( 1.0 - lfF.x, 1.0, 1.0, lfF.x ), lfY = vec4( 1.0 - lfF.y, 1.0, 1.0, lfF.y ); shadow = 0.0;
				for ( int j = 0; j < 4; j ++ ) for ( int i = 0; i < 4; i ++ ) shadow += lfX[ i ] * lfY[ j ] * step( shadowCoord.z, texture2D( shadowMap, ( lfB + vec2( float( i ), float( j ) ) - 0.5 ) / shadowMapSize ).r ) / 9.0;`);function U2(i){let e=new on,t=(r,a,o,l,c,u,h,f)=>{let d=new fe(new wt(u,h,f),new yt({color:new Be(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new fe(new Pn(40,16,12),new yt({color:new Be(1779497),side:Kt}))),t(16774894,26,-14,17,19,9,5.5,.2),t(15266559,5,19,9,18,3,13,.2),t(8387824,8,0,21,-4,20,1.8,.2),t(14674672,1.7,0,24,8,34,16,.2),t(16722598,4.5,21,-7,4,1.6,12,.2),t(16722598,2.4,-20,-9,2,1.4,9,.2),t(10134700,1.5,0,2,27,36,12,.2),t(1583148,1,0,-20,0,30,.4,30);let n=new qi(i),s=n.fromScene(e,.015).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}function Rb({rubber:i,b64:e}){return async function(n){let s=new Ys({canvas:n.canvas,alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});s.setPixelRatio(1),s.outputColorSpace=He,s.toneMapping=Vi,s.toneMappingExposure=1.08,s.setClearColor(0,0),s.autoClear=!1,s.shadowMap.enabled=!0,s.shadowMap.type=Tf;let r=!1,a=null,o=null,l=1,c=0,u=0,h=U2(s),f=Mb(n.liquid),d=Object.assign(i(),{emissiveIntensity:.07,clearcoatRoughness:.09,roughness:.4,envMapIntensity:1}),g=await new Ri().parseAsync(e(n.models.bomb),""),b=n.cases.map((T,D)=>({c:T,i:D,t:0,box:null,stage:null,ex:null,on:!1,drawn:0})),p=new xt({name:"case:lay",uniforms:{uPic:{value:null},uPart:{value:new Ue(1,1)}},depthTest:!1,depthWrite:!1,transparent:!0,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uPic; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(uPic, vUv * uPart); gl_FragColor.a = min(1.0, gl_FragColor.a); float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(l), gl_FragColor.rgb, 0.83));
#ifdef TONE_MAPPING
gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);
#endif
#include <colorspace_fragment>
}`}),m=new on,v=new On(-.5,.5,.5,-.5,-1,1),_=new fe(new St(1,1),p);_.frustumCulled=!1,m.add(_);function x(T,D){let U=T.c,F=N2[U.exhibit];T.stage&&(T.ex&&T.ex.drop(),T.stage.drop()),T.stage=vb(h,{tall:D,tag:U.tag,tagAt:U.tagAt,seed:T.i+2,dim:F?1:U.dim==null?.72:U.dim,shadows:!!F&&F.shadows!==!1,pedestals:F?F.pedestals||Pp.one:Pp[U.pedestals]||Pp.one}),T.ex=F?F({floor:T.stage.floor,roof:T.stage.roof,wall:ao,wide:xi,rubber:d,hand:n.hand,bomb:g,struck:T.stage.struck}):null,T.ex&&T.stage.group.add(T.ex.group)}function w(T){o=T,l=n.pixels||2;let D=n.canvas,U=Math.round(T.w*l),F=Math.round(T.h*l);(D.width!==U||D.height!==F)&&s.setSize(U,F,!1);let E=1,O=1;b.forEach((q,B)=>{let H=T.cases[B],ne=H.w/xi,G=so*ne,j=H.h/ne;(!q.stage||Math.abs(q.stage.tall-j)>.05)&&x(q,j);let V=Math.round((H.x-G)*l),Y=Math.round((H.y-G)*l),Q=Math.round((H.w+2*G)*l),ve=Math.round((H.h+2*G)*l);q.box={x:V,y:Y,w:Q,h:ve,top:H.y-G,bottom:H.y+H.h+G,glass:[H.y+7*ne,H.y+H.h-22*ne]},E=Math.max(E,Q),O=Math.max(O,ve)}),(!a||a.width!==E||a.height!==O)&&(a&&a.dispose(),a=new pn(E,O,{type:In,samples:4,minFilter:gt,magFilter:gt,generateMipmaps:!1}),p.uniforms.uPic.value=a.texture);let W=T.tube,k=W.w/2;f.r=k,f.u.uLen.value=W.h/k,f.u.uPx.value=.75/(k*l)}async function A(){s.setRenderTarget(a);for(let T of b)s.compileAsync&&await s.compileAsync(T.stage.scene,T.stage.camera);s.setRenderTarget(null)}function y(T){let D=T.box,U=T.stage;if(T.drawn++,T.ex)T.ex.at(T.t%T.ex.loop);else{U.peds.forEach((O,W)=>{O.userData.turn.rotation.y=T.t*(W?-.24:.24)+T.i});let E=(T.t+3.4*T.i+2.6)%7.5;U.sweep(E<2.2?E/2.2:0)}a.viewport.set(0,0,D.w,D.h),a.scissor.set(0,0,D.w,D.h),a.scissorTest=!0,s.setRenderTarget(a),s.clear(!0,!0,!1),s.render(U.scene,U.camera),u+=s.info.render.calls,s.setRenderTarget(null);let F=n.canvas.height-D.y-D.h;s.setViewport(D.x,F,D.w,D.h),s.setScissor(D.x,F,D.w,D.h),s.setScissorTest(!0),p.uniforms.uPart.value.set(D.w/a.width,D.h/a.height),s.render(m,v)}let M=0;function L(T){if(r||!o)return;let D=M?Math.min(.05,Math.max(0,(T.now-M)/1e3)):0;M=T.now,c++,u=0,s.setRenderTarget(null),s.setScissorTest(!1),s.setViewport(0,0,n.canvas.width,n.canvas.height),s.clear(!0,!1,!1);for(let k of b)k.on=k.box.glass[1]>T.top&&k.box.glass[0]<T.bottom,k.on&&!T.hold&&(k.t+=D),k.box.bottom>T.top-(T.spare||0)&&k.box.top<T.bottom+(T.spare||0)&&y(k);let U=o.tube,F=f.r,E=.8*F,O=Math.max(U.y-E,T.top-(T.spare||0)),W=Math.min(U.y+U.h+E,T.bottom+(T.spare||0));if(W>O){let k=Math.round((U.x-E)*l),q=Math.round((U.x+U.w+E)*l),B=Math.round(O*l),H=Math.round(W*l),ne=(U.x+F)*l,G=(U.y+U.h)*l,j=f.u;j.uBox.value.set((k-ne)/(F*l),(G-H)/(F*l),(q-ne)/(F*l),(G-B)/(F*l)),j.uLevel.value=T.level*U.h/F,j.uTilt.value=T.tilt||0,j.uBusy.value=T.busy||0,j.uTime.value=T.now/1e3%600,s.setViewport(k,n.canvas.height-H,q-k,H-B),s.setScissor(k,n.canvas.height-H,q-k,H-B),s.setScissorTest(!0),s.render(f.scene,f.cam)}s.setScissorTest(!1)}return{layout:w,ready:A,draw:L,units:b,rest(){M=0},info:()=>({frames:c,calls:u,programs:s.info.programs.length,textures:s.info.memory.textures,cases:b.map(T=>({id:T.c.id,t:T.t,on:T.on,drawn:T.drawn,exhibit:T.ex?T.c.exhibit:null}))}),close(){if(!r){r=!0;for(let T of b)T.ex&&T.ex.drop(),T.stage&&T.stage.drop();a&&a.dispose(),f.drop(),h.dispose(),p.dispose(),d.dispose(),bb(),s.setSize(1,1,!1),s.dispose(),setTimeout(()=>s.forceContextLoss(),120)}}}}}var Cb=(i,e)=>_h(i,5,e);var Gn={at:[0,3.7,12],to:[0,1.75,0],fov:41,over:1.2,w:964,h:2096},Th=.46,Ip=Math.atan2(Gn.at[1]-Gn.to[1],Gn.at[2]),Db=Math.tan(Gn.fov*Math.PI/360),Pb=.5+Math.tan(Math.atan2(Gn.at[1],Gn.at[2])-Ip)/Db/2,O2=Gn.at[2]*Math.cos(Ip)+Gn.at[1]*Math.sin(Ip),k2={small:2.1,large:2.45,advanced:2.15},Ib=900;function B2(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t={};e.globalCompositeOperation="lighter";let n=(c,u,h,f,d,g)=>{t[c]=[(u+1)/1024,(h+1)/1024,(f-2)/1024,(d-2)/1024],e.save(),e.beginPath(),e.rect(u,h,f,d),e.clip(),e.translate(u+f/2,h+d/2),g(f/2,d/2),e.restore()},s=c=>u=>{let h=e.createRadialGradient(0,0,0,0,0,u);for(let[f,d]of c)h.addColorStop(f,`rgba(255,255,255,${d})`);e.fillStyle=h,e.fillRect(-u,-u,2*u,2*u)};n("halo",512,0,256,256,s([[0,.85],[.1,.6],[.3,.25],[.6,.07],[1,0]])),n("core",768,0,256,256,s([[0,1],[.18,.82],[.45,.25],[1,0]])),n("ring",512,256,256,256,s([[0,0],[.66,0],[.84,.8],[.9,.5],[1,0]])),n("bokeh",768,256,128,128,s([[0,.3],[.7,.36],[.87,.44],[.96,.12],[1,0]])),n("spark",896,256,128,128,s([[0,1],[.14,.9],[.4,.26],[1,0]])),n("puff",768,384,128,128,s([[0,.5],[.45,.24],[1,0]])),n("soft",896,384,128,128,s([[0,1],[.35,.72],[.7,.24],[1,0]])),n("star",256,512,128,128,c=>{s([[0,.8],[.3,.2],[.6,0]])(c);let u=e.createRadialGradient(0,0,0,0,0,c);u.addColorStop(0,"#fff"),u.addColorStop(.5,"rgba(255,255,255,.4)"),u.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=u,e.beginPath();for(let h=0;h<8;h++){let f=Math.PI/4*h,d=h%2?.1*c:c;e.lineTo(Math.cos(f)*d,Math.sin(f)*d)}e.closePath(),e.fill()});let r=(c,u)=>(h,f)=>{e.globalCompositeOperation="source-over";let d=e.createLinearGradient(-h,0,h,0);for(let[b,p]of u)d.addColorStop(b,`rgba(255,255,255,${p})`);e.fillStyle=d,e.fillRect(-h,-f,2*h,2*f),e.globalCompositeOperation="destination-in";let g=e.createLinearGradient(0,-f,0,f);for(let[b,p]of c)g.addColorStop(b,`rgba(0,0,0,${p})`);e.fillStyle=g,e.fillRect(-h,-f,2*h,2*f)};n("beam",0,512,256,512,(c,u)=>{e.globalCompositeOperation="source-over";for(let h=-u;h<u;h++){let f=(h+u)/(2*u),d=c*(.97-.42*f),g=Math.pow(f,1.25),b=e.createLinearGradient(-d,0,d,0);b.addColorStop(0,"rgba(255,255,255,0)"),b.addColorStop(.25,`rgba(255,255,255,${.35*g})`),b.addColorStop(.5,`rgba(255,255,255,${.9*g})`),b.addColorStop(.75,`rgba(255,255,255,${.35*g})`),b.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=b,e.fillRect(-d,h,2*d,1)}}),n("flare",256,896,768,128,r([[0,0],[.42,.05],[.5,1],[.58,.05],[1,0]],[[0,0],[.3,.3],[.5,1],[.7,.3],[1,0]]));let a=7919,o=()=>(a=a*16807%2147483647)/2147483647;n("rays",0,0,512,512,()=>{for(let c=0;c<17;c++){let u=(c+o()*.7)*2*Math.PI/17,h=.05+.13*o()**2,f=250*(.55+.45*o()),d=.3+.7*o(),g=e.createRadialGradient(0,0,0,0,0,f);g.addColorStop(0,`rgba(255,255,255,${.12*d})`),g.addColorStop(.3,`rgba(255,255,255,${.07*d})`),g.addColorStop(.65,`rgba(255,255,255,${.025*d})`),g.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=g;for(let b=1;b<=9;b++){let p=h*b/9;e.beginPath(),e.moveTo(0,0),e.arc(0,0,f,u-p,u+p),e.closePath(),e.fill()}}});let l=new Zt(i);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=ln,l.magFilter=gt,{t:l,at:t}}var Eh=class{constructor(e,t){let n=this.g=new Ms,s=(r,a)=>{let o=new qn(new Float32Array(Ib*a),a);return o.setUsage(Ts),n.setAttribute(r,o),o};n.setAttribute("position",new je(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,2,1,0,3,2]),this.box=s("aBox",4),this.uv=s("aUv",4),this.ink=s("aInk",4),this.how=s("aHow",3),this.n=0,this.m=new xt({name:"kit:lights",uniforms:{uMap:{value:e.t},uView:t},depthTest:!1,depthWrite:!1,transparent:!0,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,vertexShader:"attribute vec4 aBox, aUv, aInk; attribute vec3 aHow; uniform vec2 uView; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float s = sin(aHow.x), c = cos(aHow.x); vec2 p = position.xy * aBox.zw; p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + aBox.xy; vUv = aUv.xy + (position.xy + 0.5) * aUv.zw; vInk = aInk; vHow = aHow.yz; gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float t = texture2D(uMap, vUv).a; vec3 c = mix(vInk.rgb, vec3(1.0), vHow.y * smoothstep(0.45, 1.0, t)); float a = t * vInk.a; gl_FragColor = vec4(c * a, a * (1.0 - vHow.x)); }"}),this.mesh=new fe(n,this.m),this.mesh.frustumCulled=!1,this.map=e,n.instanceCount=0}put(e,t,n,s,r,a){let o=this.n;if(o>=Ib||!(a.a>.003))return;this.n++;let l=a.c,c=this.map.at[e];this.box.setXYZW(o,t,n,s,r),this.uv.setXYZW(o,c[0],c[1],c[2],c[3]),this.ink.setXYZW(o,l[0],l[1],l[2],Math.min(1,a.a)),this.how.setXYZ(o,a.rot||0,a.add==null?1:a.add,a.hot==null?1:a.hot)}flush(){this.g.instanceCount=this.n;for(let e of[this.box,this.uv,this.ink,this.how])e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.mesh.visible=this.n>0,this.n=0}};function z2(i){let e=new on,t=(r,a,o,l,c,u,h,f)=>{let d=new fe(new wt(u,h,f),new yt({color:new Be(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new fe(new Pn(40,16,12),new yt({color:new Be(1317444),side:Kt}))),t(16777215,9,-7,15,16,12,7,.2),t(14674175,3,10,8,18,7,10,.2),t(3593983,7,-20,4,2,3,18,.2),t(16727988,6,20,4,2,3,18,.2),t(10116095,5,0,8,-20,16,16,.2),t(2780671,1.2,0,-14,8,30,12,.2);let n=new qi(i),s=n.fromScene(e,.02).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}var Lb=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>(n.decode?n.decode().catch(()=>{}):Promise.resolve()).then(()=>e(n)),n.onerror=()=>t(new Error("a picture of the room")),n.src=i});function Fb({b64:i}){return async function(t){let n=new Ys({canvas:t.canvas,alpha:!1,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=He,n.toneMapping=Vi,n.toneMappingExposure=1,n.autoClear=!1,n.setClearColor(198170,1);let s=t.models,r=z2(n),a=B2(),o={value:new Ue(1,1)},l=new On(-1,1,1,-1,-1,1),c=new Ri,u=new cn(Gn.fov,1,1,60);u.position.fromArray(Gn.at),u.lookAt(new R().fromArray(Gn.to));let h=Q=>{let ve=new qt(Q);return ve.generateMipmaps=!1,ve.minFilter=ve.magFilter=gt,ve.needsUpdate=!0,ve},f=new xt({name:"kit:room",depthTest:!1,depthWrite:!1,uniforms:{uA:{value:h(await Lb(s.room))},uB:{value:null},uPart:{value:new ct(0,0,1,1)},uLit:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uA, uB; uniform vec4 uPart; uniform float uLit, uDim; varying vec2 vUv; void main() { vec2 p = uPart.xy + vUv * uPart.zw; vec3 c = mix(texture2D(uA, p).rgb, texture2D(uB, p).rgb, uLit); vec2 e = smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), p) * smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), 1.0 - p); gl_FragColor = vec4(c * uDim * e.x * e.y + vec3(0.012, 0.022, 0.09) * (1.0 - e.x * e.y), 1.0); }"}),d=()=>{let Q=new fe(new St(1,1),null);return Q.frustumCulled=!1,Q},g=new on,b=new on,p=d();p.material=f,p.renderOrder=-1,g.add(p);let m=new Eh(a,o),v=new Eh(a,o);g.add(m.mesh),b.add(v.mesh);let _=new on,x=new rt,w=new Gi(16777215,1.5),A=new Gi(3791103,2.2),y=new Gi(16731072,1.8),M=new Gi(10116095,2.4),L=new Zn(16777215,0,9,1.6);_.environment=r,_.environmentIntensity=.62,w.position.set(-2,6,8),A.position.set(-7,2.5,-1.5),y.position.set(7,2.5,-1.5),M.position.set(0,5,-8),_.add(x,w,A,y,M,L);let T={},D=null,U=!1,F=1,E=1,O=1,W=null,k=0,q=new R,B={};async function H(Q){if(T[Q])return T[Q];let[ve,J]=await Promise.all([c.parseAsync(i(s[Q]),""),Lb(s.lit[Q])]),X=ve.scene,be=X.getObjectByName("LidHinge"),we=k2[Q],Ce={w:0,h:0},Ae=new Set;X.traverse(ye=>{if(!ye.isMesh)return;ye.geometry.computeBoundingBox();let ce=ye.geometry.boundingBox,Ge=ye.getWorldPosition(q).y;Ce.w=Math.max(Ce.w,ce.max.x-ce.min.x),Ce.h=Math.max(Ce.h,Ge+ce.max.y);let ze=ye.material;ze.envMapIntensity=1,ze.roughness=1,Ae.add(ze)});let se=we/Ce.w,Me=new rt;return Me.scale.setScalar(se),Me.add(X),T[Q]={tier:Q,fit:Me,lid:be,k:se,w:we,h:Ce.h*se,glow:[...Ae],lit:h(J),hinge:be.position.clone(),fwd:Q==="small"}}async function ne(Q){let ve=await H(Q);if(!U){for(let J in T)J!==Q&&G(J);D!==ve&&(D&&x.remove(D.fit),D=ve,x.add(ve.fit),f.uniforms.uB.value=ve.lit),L.intensity=1,n.setViewport(0,0,4,4),n.compileAsync&&await Promise.all([n.compileAsync(_,u),n.compileAsync(g,l),n.compileAsync(b,l)]);for(let J of[f.uniforms.uA.value,ve.lit,a.t])n.initTexture(J);ve.fit.traverse(J=>{if(J.isMesh)for(let X of["map","normalMap","roughnessMap","emissiveMap"])J.material[X]&&n.initTexture(J.material[X])})}}function G(Q){let ve=T[Q];delete T[Q],x.remove(ve.fit),ve.lit.dispose(),ve.fit.traverse(J=>{if(J.isMesh){J.geometry.dispose();for(let X of["map","normalMap","roughnessMap","metalnessMap","emissiveMap"])J.material[X]&&J.material[X].dispose();J.material.dispose()}})}function j(Q,ve,J){Q===F&&ve===E&&J===O||(F=Q,E=ve,O=J,n.setPixelRatio(1),n.setSize(Math.round(Q*J),Math.round(ve*J),!1),o.value.set(Q,ve))}function V(Q){let ve=F/E<Th?E*1:Math.min(F/Th,E*1.35),J=ve*Q.zoom,X=J*Th,be=E*(Pb+(Q.up||0))+(Q.y||0),we=be-J*Pb,Ce=F/2-X/2+(Q.x||0);W={full:J,fw:X,top:we,left:Ce},u.aspect=Th,u.fov=Gn.fov,u.setViewOffset(X,J,-Ce,-we,F,E),u.updateProjectionMatrix(),u.updateMatrixWorld();let Ae=J*Gn.over*Gn.w/Gn.h,se=J*Gn.over,Me=Ce+X/2-Ae/2,pe=we+J/2-se/2;f.uniforms.uPart.value.set(-Me/Ae,1-(E-pe)/se,F/Ae,E/se);let ye=Q.case,ce=D;x.visible=ye.a>0,x.position.set(ye.x||0,ye.lift||0,0),x.rotation.set(ye.pitch||0,ye.yaw||0,ye.roll||0,"YXZ"),x.scale.set(ye.sx||1,ye.sy||1,ye.sx||1),ce.lid.rotation.x=(ce.fwd?1:-1)*ye.lid*Math.PI/180,x.updateMatrixWorld(!0);let Ge=ce.hinge,ze=(z,P,ee,ie)=>{ce.fit.localToWorld(q.set(P,ee,ie));let ge=q.project(u);B[z]={x:(ge.x+1)/2*F,y:(1-ge.y)/2*E}},Qe=ce.fwd?[0,.25,0]:[0,Ge.y*.9,0];ze("mouth",...Qe),ze("foot",0,0,0),ze("mid",0,ce.h/ce.k*.5,0),ze("left",-ce.w/ce.k/2,.02,0),ze("right",ce.w/ce.k/2,.02,0),ce.fit.localToWorld(L.position.set(0,ce.fwd?.26:Ge.y*.82,ce.fwd?.1:.02)),B.w=B.right.x-B.left.x,B.unit=J/(2*O2*Db),q.setFromMatrixPosition(ce.lid.matrixWorld);let $e=1/0;for(let z of[0,.27,.62])for(let P of[0,.18,.37]){if(ce.fwd?z>.12:z>.63||P>.19)continue;ce.lid.localToWorld(q.set(0,P,z));let ee=q.project(u);$e=Math.min($e,(1-ee.y)/2*E)}B.top={x:F/2,y:Math.min($e,B.mid.y)}}function Y(Q){if(U||!D||!W)return;let ve=D;k=0,f.uniforms.uLit.value=Math.min(1,Q.lit||0),f.uniforms.uDim.value=Q.dim==null?1:Q.dim,L.color.setRGB(Q.color[0],Q.color[1],Q.color[2],He),L.intensity=(Q.inside||0)*16;let J=(Q.open||0)*.8;for(let X of ve.glow)X.emissiveIntensity=Q.seams==null?1:Q.seams,X.emissive.setRGB(1-J*(1-Q.color[0]),1-J*(1-Q.color[1]),1-J*(1-Q.color[2]),He);m.flush(),v.flush(),n.setRenderTarget(null),n.setViewport(0,0,t.canvas.width,t.canvas.height),n.toneMapping=si,n.clear(!0,!0,!1),n.render(g,l),k+=n.info.render.calls,x.visible&&(n.toneMapping=Vi,n.render(_,u),k+=n.info.render.calls,n.toneMapping=si),n.render(b,l),k+=n.info.render.calls}return{use:ne,size:j,pose:V,draw:Y,at:Q=>B[Q],get w(){return B.w},get unit(){return B.unit},put:(Q,ve,J,X,be,we,Ce)=>(Q?v:m).put(ve,J,X,be,we,Ce),tier:()=>D&&D.tier,info:()=>({calls:k,tier:D&&D.tier,programs:n.info.programs.length,textures:n.info.memory.textures,size:[t.canvas.width,t.canvas.height],where:{...B}}),rest(){F=E=1,n.setSize(1,1,!1)},close(){if(!U){U=!0;for(let Q in T)G(Q);r.dispose(),a.t.dispose(),f.uniforms.uA.value.dispose();for(let Q of[m,v])Q.g.dispose(),Q.m.dispose();f.dispose(),n.setSize(1,1,!1),n.dispose(),setTimeout(()=>n.forceContextLoss(),120)}}}}}var Xp=new Je().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),G2=Xp.clone().invert(),jl={value:0},Ve=null,Bp=null,Ih=null,Yr=!1,_t=new on,tn=new ys;tn.matrixAutoUpdate=!1;tn.matrixWorldAutoUpdate=!1;var ns={},li=new Map,Li=null,Ds=null,en=null,ft=null,Kn=null,bo=null,xo=null,Lp=!1,Kl={},Jr=null,rx=null,st=null,ci=!1,zp=null,Dp=0;function Hl(i,e){if(e&&e.image===i&&e.w===i.width&&e.h===i.height)return e.needsUpdate=!0,e;e&&e.dispose();let t=new Zt(i);return t.colorSpace=He,t.minFilter=gt,t.magFilter=gt,t.generateMipmaps=!1,t.wrapS=t.wrapT=un,t.anisotropy=Ve.capabilities.getMaxAnisotropy(),t.w=i.width,t.h=i.height,t}function V2(){Ds=new fe(new St(1,1),new yt({colorWrite:!1,depthWrite:!0})),Ds.rotation.x=-Math.PI/2,Ds.renderOrder=-2,en=new fe(new St(1,1),new Rr({color:1845809,opacity:.3,depthWrite:!1})),en.rotation.x=-Math.PI/2,en.position.y=.05,en.receiveShadow=!0,en.renderOrder=-1,en.material.polygonOffset=!0,en.material.polygonOffsetFactor=-1,en.material.polygonOffsetUnits=-1,en.material.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLfMask:Xt.mask,uLfLamp:Xt.lamp,uLfBoard:Xt.board,uLfK:Xt.k}),i.vertexShader=`varying vec3 vLfW;
`+i.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+tp),i.fragmentShader=ep+i.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )")},en.material.customProgramCacheKey=()=>"shade|sunlit",_t.add(Ds,en,oT()),Kn=new js(15923199,9076856,.72),bo=Kn.color.clone(),_t.add(Kn),Li=new Zn(16756838,0,150,0),_t.add(Li),ft=new Ti(16774890,2.3,0,1,0,0),xo=ft.color.clone(),ft.castShadow=!0,ft.shadow.mapSize.set(2048,2048),ft.shadow.camera.near=100,ft.shadow.camera.far=3e3,ft.shadow.bias=-4e-4,ft.shadow.normalBias=.6,ft.shadow.radius=2.5,_t.add(ft,ft.target),Xt.mask.value=new di(new Uint8Array([0,0,0,255]),1,1),Xt.mask.value.needsUpdate=!0,Bp=new qi(Ve).fromScene(new nh,.04).texture,_t.environment=Bp,_t.environmentIntensity=.85,Jr=Bg(Ve,_t,tn,Xt.lamp,jl),eT(),st=db({lit:i=>sT(uh(i)),env:()=>_t.environment,fit:i=>LFArenaKit.layoutFit(i),around:LFArenaKit.AROUND,cam:i=>LFArenaKit.camFor(i),world:()=>Object.assign({animated:window.LFArenaKit?LFArenaKit.BUDGET.animated:8},window.LFArenaKit&&LFArenaKit.WORLD)}),st.group.visible=!1,st.bake.visible=!1,_t.add(st.group)}var jp=pb({R:()=>Ve,scene:_t,eye:tn,room:()=>st,draw:i=>Mx(i),set:(i,e)=>yx(i,e),floor:()=>Ds,shade:()=>en,sunTarget:()=>ft&&ft.target});function Fh(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function H2(i,e){try{Ve=new Ys({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),Ve.setPixelRatio(1),Ve.outputColorSpace=He,Ve.toneMapping=Vi,Ve.toneMappingExposure=1.1,Ve.shadowMap.enabled=!0,Ve.shadowMap.type=Ir,Ve.setClearColor(0,0),V2(),Kl={crawler:e.crawlerRig};let t=new Ri;await Promise.all(Object.entries(e).filter(([n,s])=>typeof s=="string").map(([n,s])=>t.parseAsync(Fh(s),"").then(r=>{ns[n]=ax(n,r.scene)}))),Yr=!0,(!navigator.webdriver||/[?&]a3\b/.test(location.search))&&setTimeout(Q2,200)}catch(t){throw Ih=t,Yr=!1,t}}async function W2(i,e){if(ns[i])return!0;if(!Ve)return!1;let t=await new Ri().parseAsync(Fh(e),"");return ns[i]||(ns[i]=ax(i,t.scene),Yr&&Yp(i)),!0}function ax(i,e){let t=null,n=[];e.updateMatrixWorld(!0);let s=new bn().setFromObject(e),r=s.getSize(new R);e.traverse(a=>{if(a.isMesh&&!a.isSkinnedMesh){let o=a.geometry.attributes.position,l=new R;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).applyMatrix4(a.matrixWorld),(!t||l.y>t.y)&&(t=l.clone())}}),e.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material;i==="bear"?(o.transparent=!0,o.opacity=.9,o.side=kn,o.roughness=.14,o.depthWrite=!0,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Be(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
float rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;
diffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);`)},o.customProgramCacheKey=()=>"jelly"):a.geometry.attributes._em&&(o.side=Ot,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Be(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uSeam * vEm;`)},o.customProgramCacheKey=()=>"seam"),$b[i]&&(a.material=$b[i](a.material)),Zb[i]&&n.push(a)});for(let a of n)a.add(XA(a.geometry,Zb[i]));return i==="cannon"&&j2(e),i==="bomb"&&Y2(e),i==="egg"&&Z2(e),i==="ridge"&&eb(e),{root:e,size:[r.x,r.y,r.z],top:t}}var Is=["plinthL","plinthR","deck","hoseL","hoseR","pillar","turret","coil","sleeve","muzzle"],q2={coil:"turret",sleeve:"coil",muzzle:"sleeve"};function X2(i,e,t){return e<3.6?i<0?0:1:Math.abs(i)>8.8&&e<21?i<0?3:4:e<7.5?2:e>11&&t<-2.8?t<-25.5?9:t<-16?8:7:e<12.5?5:6}function j2(i){let e=null;if(i.traverse(f=>{f.isMesh&&!e&&(e=f)}),!e)return;let t=e.geometry,n=t.attributes.position,s=t.index,r=s?s.count:n.count,a=f=>s?s.getX(f):f,o=Is.map(()=>[]),l=Is.map(()=>[1e9,1e9,1e9]),c=Is.map(()=>[-1e9,-1e9,-1e9]);for(let f=0;f+2<r;f+=3){let d=[a(f),a(f+1),a(f+2)],g=[0,1,2].map(p=>d.reduce((m,v)=>m+n.getComponent(v,p),0)/3),b=X2(g[0],g[1],g[2]);o[b].push(...d);for(let p of d)for(let m=0;m<3;m++){let v=n.getComponent(p,m);v<l[b][m]&&(l[b][m]=v),v>c[b][m]&&(c[b][m]=v)}}let u=new rt;u.name="cannon:build",u.visible=!1,u.position.copy(e.position),u.quaternion.copy(e.quaternion),u.scale.copy(e.scale),e.parent.add(u),e.name="cannon:whole";let h=Is.map((f,d)=>{let g=new pt;for(let[v,_]of Object.entries(t.attributes))g.setAttribute(v,_);g.setIndex(o[d]);let b=o[d].length?[0,1,2].map(v=>(l[d][v]+c[d][v])/2):[0,0,0],p=new fe(g,e.material);p.name="cannon:part",p.position.set(-b[0],-b[1],-b[2]),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1;let m=new Ct;return m.name="cannon:"+f,m.userData.mid=b,m.add(p),m});Is.forEach((f,d)=>{let g=Is.indexOf(q2[f]),b=h[d],p=b.userData.mid,m=g>=0?h[g].userData.mid:[0,0,0];b.userData.rest=[p[0]-m[0],p[1]-m[1],p[2]-m[2]],(g>=0?h[g]:u).add(b)})}function K2(i,e){let t=i.cannon;if(!t){let s=r=>{let a=null;return i.root.traverse(o=>{o.name===r&&!a&&(a=o)}),a};t=i.cannon={whole:s("cannon:whole"),build:s("cannon:build"),parts:Is.map(r=>s("cannon:"+r))}}if(!t.whole||!t.build)return;let n=Array.isArray(e.build);t.whole.visible=!n,t.build.visible=n,n&&t.parts.forEach((s,r)=>{if(!s)return;let a=e.build[r]||[],o=s.userData.rest;s.position.set(o[0]+(a[0]||0),o[1]+(a[1]||0),o[2]+(a[2]||0)),s.rotation.set(0,-(a[3]||0),0),s.children[0].userData.lk=a[4]==null?1:a[4]})}var Nb=9;function Y2(i){let e=[];i.traverse(r=>{r.isMesh&&e.push(r)}),i.updateMatrixWorld(!0);let t=new bn().setFromObject(i),n=t.getCenter(new R),s=[];for(let r=0;r<Nb;r++){let a=1-2*(r+.5)/Nb,o=Math.sqrt(1-a*a),l=r*2.39996+.6*Math.sin(r*12.9898);s.push(new R(Math.cos(l)*o,a,Math.sin(l)*o).normalize())}for(let r of e){let a=r.geometry,o=a.attributes.position,l=a.index,c=l?l.count:o.count,u=w=>l?l.getX(w):w,h=r.worldToLocal(n.clone()),f=new R,d=new R,g=new R,b=0;for(let w=0;w<o.count;w++)b=Math.max(b,f.fromBufferAttribute(o,w).distanceTo(h));let p=s.map(()=>[]),m=s.map(()=>new R);for(let w=0;w+2<c;w+=3){let A=[u(w),u(w+1),u(w+2)];d.set(0,0,0);for(let L of A)d.add(f.fromBufferAttribute(o,L));d.divideScalar(3),g.copy(d).sub(h).normalize();let y=0,M=-2;s.forEach((L,T)=>{let D=L.dot(g);D>M&&(M=D,y=T)}),p[y].push(...A),m[y].add(d)}let v=r.material,_=v.clone();_.side=Ot,_.onBeforeCompile=v.onBeforeCompile,_.customProgramCacheKey=v.customProgramCacheKey;let x=new rt;x.name="bomb:burst",x.visible=!1,x.position.copy(r.position),x.quaternion.copy(r.quaternion),x.scale.copy(r.scale),r.parent.add(x),s.forEach((w,A)=>{if(!p[A].length)return;let y=new pt;for(let[U,F]of Object.entries(a.attributes))y.setAttribute(U,F);y.setIndex(p[A]);let M=m[A].divideScalar(p[A].length/3),L=new fe(y,_);L.name="bomb:piece",L.position.set(-M.x,-M.y,-M.z),L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1;let T=new Ct;T.name="bomb:bit",T.position.copy(M),T.add(L);let D=new R(w.z,.6,-w.x).normalize();T.userData={mid:[M.x,M.y,M.z],way:[w.x,w.y,w.z],rad:b,axis:[D.x,D.y,D.z],spin:2.2+1.6*(A*.618%1)},x.add(T)})}}var J2=.065;function Z2(i){let e=null,t=null;if(i.traverse(q=>{q.isMesh&&(q.geometry.attributes._shard?e=q:t=q)}),!e)return;let n=e.geometry,s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=n.attributes._shard,l=n.index,c=s.count,u=0;for(let q=0;q<c;q++)u=Math.max(u,Math.round(o.getX(q))+1);let h=[],f=[],d=[],g=[],b=new R,p=new R,m=(q,B,H,ne)=>(h.push(q.x,q.y,q.z),f.push(B.x,B.y,B.z),d.push(H[0],H[1]),g.push(ne),g.length-1);for(let q=0;q<c;q++)m(b.fromBufferAttribute(s,q),p.fromBufferAttribute(r,q),[a.getX(q),a.getY(q)],0);for(let q=0;q<c;q++)p.fromBufferAttribute(r,q),m(b.fromBufferAttribute(s,q).addScaledVector(p,-J2),p.negate(),[a.getX(q),a.getY(q)],1);let v=new Map,_=[];for(let q=0;q<c;q++){let B=[o.getX(q),s.getX(q).toFixed(4),s.getY(q).toFixed(4),s.getZ(q).toFixed(4)].join();v.has(B)||v.set(B,q),_.push(v.get(B))}let x=Array.from({length:u},()=>[]),w=new Map;for(let q=0;q<l.count;q+=3){let B=[l.getX(q),l.getX(q+1),l.getX(q+2)],H=Math.round(o.getX(B[0]));x[H].push(...B);for(let ne=0;ne<3;ne++){let G=_[B[ne]],j=_[B[(ne+1)%3]],V=Math.min(G,j)+":"+Math.max(G,j);w.has(V)?w.set(V,null):w.set(V,[B[ne],B[(ne+1)%3],H])}}let A=[].concat(...x),y=new R,M=new R,L=new R;for(let q of x)for(let B=0,H=q.length;B<H;B+=3)q.push(q[B]+c,q[B+2]+c,q[B+1]+c);for(let q of w.values()){if(!q)continue;let[B,H,ne]=q;y.fromArray(h,B*3),M.fromArray(h,H*3),L.fromArray(h,(B+c)*3),p.copy(L).sub(y).cross(b.copy(M).sub(y)).normalize();let G=[B,H,H+c,B+c].map(j=>m(b.fromArray(h,j*3),p,[d[j*2],d[j*2+1]],.5));x[ne].push(G[0],G[2],G[1],G[0],G[3],G[2])}let T={position:new je(new Float32Array(h),3),normal:new je(new Float32Array(f),3),uv:new je(new Float32Array(d),2),_in:new je(new Float32Array(g),1)},D=q=>{let B=new pt;for(let[H,ne]of Object.entries(T))B.setAttribute(H,ne);return B.setIndex(q),B},U=(q,B,H)=>{let ne=new fe(D(H),e.material);return ne.name=B,ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,q.add(ne),ne},F=new Ct,E=new rt;F.name="egg:body",E.name="egg:bits",E.visible=!1,U(F,"egg:whole",A),F.add(E),x.forEach((q,B)=>{let H=new R;for(let Y=0;Y<q.length;Y++)H.add(b.fromArray(h,q[Y]*3));H.divideScalar(q.length);let ne=new Ct,G=H.clone().normalize();ne.name="egg:bit",ne.position.copy(H),U(ne,"egg:piece",q).position.copy(H).negate();let j=Y=>{let Q=new It().setFromUnitVectors(G,Kr.set(0,Y,0)),ve=0;for(let J of q)ve=Math.min(ve,b.fromArray(h,J*3).sub(H).applyQuaternion(Q).y);return-ve},V=0;for(let Y of q)V=Math.max(V,b.fromArray(h,Y*3).distanceTo(H));ne.userData={k:B,mid:H.toArray(),way:G.toArray(),dome:j(1),bowl:j(-1),r:V},E.add(ne)});let O=U(E,"egg:core",A);O.geometry=O.geometry.clone();{let q=O.geometry.attributes.position;for(let B=0;B<q.count;B++)q.setXYZ(B,q.getX(B)*.84,q.getY(B)*.84,q.getZ(B)*.84);O.geometry.attributes._in.array.fill(2)}O.castShadow=O.receiveShadow=!1;let W=q=>{let B=Math.sin(q),H=Math.cos(q),ne=0,G=0;for(let j=0;j<c;j++){let V=h[j*3+1]*H+h[j*3+2]*B;V<ne&&(ne=V,G=-h[j*3+1]*B+h[j*3+2]*H)}return[-ne,G]};F.userData={low:Array.from({length:33},(q,B)=>W(-B/32*Math.PI/2))};let k=e.parent;k.remove(e),k.add(F),t&&(t.name="egg:goo")}function Nh(i,e=!0){if(Ni[i]){let o=Ni[i].make(),l=new Ct;return sb(o),l.add(o),e&&_t.add(l),{name:i,hold:l,root:o,mats:[],seen:0,made:Ni[i]}}let t=ns[i];if(!t)return null;let n=qa(t.root),s=[];n.traverse(o=>{if(!o.isMesh)return;let l=o.material,c=l.clone();c.onBeforeCompile=l.onBeforeCompile,c.customProgramCacheKey=l.customProgramCacheKey,(l.userData.seam!==void 0||o.geometry.attributes._em)&&(c.userData={seam:{value:new Be(0,0,0)}}),l.userData.fill&&(c.userData.fill={value:0}),l.userData.egg&&(c.userData.egg=dx()),l.userData.eat&&(c.userData.eat=$g(),o.customDepthMaterial=Zg(c)),uh(c),o.material=c,s.push({m:c,o,color:c.color.clone(),emissive:c.emissive?c.emissive.clone():null,ei:c.emissiveIntensity==null?1:c.emissiveIntensity,tr:c.transparent,op:c.opacity})});let r=new Ct;r.add(n);let a={name:i,hold:r,root:n,mats:s,bones:null,seen:0,morph:null};return n.traverse(o=>{o.morphTargetDictionary&&!a.morph&&(a.morph=o)}),i==="crawler"&&(a.bones=eA(n)),e&&_t.add(r),a}var ox=!1,Ph=-1e9,Gp=[];function Ub(i){for(let e of i)_t.add(e.hold),e.hold.traverse(t=>{t.frustumCulled=!1});Ve.setScissorTest(!0),Ve.setScissor(0,0,1,1),Ve.setViewport(0,0,1,1),Ve.render(_t,tn),Ve.setScissorTest(!1),Ve.setViewport(0,0,Ve.domElement.width,Ve.domElement.height);for(let e of i)_t.remove(e.hold)}function Wl(i){return performance.now()-Ph>300?(Ub(i),Promise.resolve()):new Promise(e=>{let t=!1,n=()=>{t||(t=!0,Ub(i),e())};Gp.push(n),setTimeout(n,300)})}var $2=i=>new Promise(e=>setTimeout(e,i)),Kp=[];async function Yp(i){let e=document.createElement("canvas");e.width=e.height=4;try{let t=Nh(i,!1);if(!t)return;Kp.push(t);let n=t.root.userData||{};t.root.traverse(a=>{(a.name==="bomb:burst"||a.name==="egg:bits")&&(a.visible=!0)}),n.face?n.face.map=n.top.map=Hl(e,null):n.top&&(n.top.map=Hl(e,null));let s=new Set;t.hold.traverse(a=>{if(a.isMesh)for(let o of[].concat(a.material))s.add(o)});for(let a of s)for(let o of["map","emissiveMap","metalnessMap","roughnessMap","normalMap","bumpMap","aoMap","alphaMap"])a[o]&&a[o].isTexture&&Ve.initTexture(a[o]);let r=[...s].map(a=>a.transparent);for(let a of[!1,!0]){for(let o of s)o.transparent=a,o.needsUpdate=!0;await Ve.compileAsync(t.hold,tn,_t),await Wl([t]),await $2(30)}if([...s].forEach((a,o)=>{a.transparent=r[o],a.needsUpdate=!0}),n.holo){let a=n.mesh;a.material=n.holo,await Ve.compileAsync(t.hold,tn,_t),await Wl([t]),a.material=n.solid}}catch{}}async function Q2(){for(let i of[...Object.keys(ns),...Object.keys(Ni)])await Yp(i);try{for(let i of[zt.pool,zt.beams[0],zt.glows[0]])await Ve.compileAsync(i,tn,_t)}catch{}try{await Wl(Kp)}catch{}Jr&&await Jr.warm(()=>Wl([])),ox=!0}function eA(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t={};return i.traverse(n=>{if(!n.isBone)return;let s=n.parent.matrixWorld.clone().premultiply(e);t[n.name]={bone:n,rest:n.matrix.clone(),par:s,parInv:s.clone().invert()},n.matrixAutoUpdate=!1}),t}var Vp=new Je,Ob=new Je,tA=new It,Kr=new R,nA=new mn;function lx(i,e,t){let n=i[e];n&&(Vp.copy(Xp).multiply(t).multiply(G2),Ob.copy(n.parInv).multiply(Vp).multiply(n.par),n.bone.matrix.copy(Ob).multiply(n.rest),n.bone.matrixWorldNeedsUpdate=!0)}var Jp=nb(),iA=qg({time:jl,setBone:lx,rig:()=>Kl.crawler,ground:Jp});function sA(i,e,t){let n=i.root;if(e.track){let o=i.last;if(i.last={x:t.x,y:t.y},i.q=i.q||new It,o){let l=t.x-o.x,c=t.y-o.y,u=Math.hypot(l,c);u>1e-6&&u<80&&i.q.premultiply(tA.setFromAxisAngle(new R(c/u,0,-l/u),u/(t.s||1)))}n.quaternion.copy(i.q)}else i.last=null,Kr.set(Math.cos(e.dir||0),0,Math.sin(e.dir||0)),n.quaternion.setFromAxisAngle(new R(0,1,0).cross(Kr).normalize(),e.roll||0);let s=e.sq||0;if(s>0&&e.n){let o=Math.atan2(e.n[1],e.n[0]);i.squash=i.squash||new Ct,n.parent!==i.squash&&(i.hold.remove(n),i.squash.add(n),i.hold.add(i.squash)),i.squash.matrixAutoUpdate=!1;let l=new Je().makeRotationY(-o),c=new Je().makeRotationY(o);i.squash.matrix.copy(l).multiply(new Je().makeScale(1-.32*s,1+.16*s,1+.16*s)).multiply(c)}else i.squash&&i.squash.matrix.identity();let r=i.bits;r||(r=i.bits={whole:[],burst:[],bits:[],on:null},n.traverse(o=>{o.name==="bomb:burst"?r.burst.push(o):o.name==="bomb:bit"?r.bits.push(o):o.isMesh&&o.name!=="bomb:piece"&&r.whole.push(o)}));let a=e.burst!=null;if(a!==r.on){r.on=a;for(let o of r.whole)o.visible=!a;for(let o of r.burst)o.visible=a}if(a)for(let o of r.bits){let l=o.userData,c=e.burst;o.position.set(l.mid[0]+l.way[0]*l.rad*c,l.mid[1]+l.way[1]*l.rad*c,l.mid[2]+l.way[2]*l.rad*c),o.quaternion.setFromAxisAngle(Kr.set(l.axis[0],l.axis[1],l.axis[2]),c*l.spin),o.scale.setScalar(e.bits==null?1:Math.max(.001,e.bits))}}var ho=24,fo=new R,kb=new R,Bb=new It,Bl=new It,Rh=new It,rA=new R,IC=new Je,zl=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function aA(i,e){let t=i.egg;if(!t){let b=p=>{let m=null;return i.root.traverse(v=>{v.name==="egg:"+p&&!m&&(m=v)}),m};t=i.egg={body:b("body"),whole:b("whole"),core:b("core"),goo:b("goo"),pieces:b("bits")},t.bits=t.pieces.children.filter(p=>p.name==="egg:bit")}let n=e.out!=null,s=e.seed||0,r=e.lean||0,a=t.body.userData.low,o=Math.min(31.999,r/(Math.PI/2)*32),l=o|0,c=o-l,u=a[l][0]+(a[l+1][0]-a[l][0])*c,h=a[l][1]+(a[l+1][1]-a[l][1])*c,f=t.body.quaternion.setFromAxisAngle(fo.set(1,0,0),-r).multiply(Bb.setFromAxisAngle(fo.set(0,1,0),e.spin||0));t.body.position.set(0,u-.05-1.9*(1-(e.rise==null?1:e.rise)),0);let d=e.rock;if(d&&(d[0]||d[1])&&(Bl.setFromEuler(nA.set(-d[0],0,-d[1])),t.body.position.sub(fo.set(0,0,h)).applyQuaternion(Bl).add(fo),f.premultiply(Bl)),t.whole.visible=!n&&!(e.gap>0),t.pieces.visible=!t.whole.visible,t.core.visible=!n,t.goo){let b=e.goo==null?1:e.goo;t.goo.visible=b>.01,t.goo.scale.set(b,Math.max(.01,b*b),b)}let g=rA.set(0,.62,.78).normalize().applyQuaternion(Rh.copy(f).invert());for(let b of t.bits){let p=b.userData,m=p.k,v=fo.fromArray(p.way),_=e.gap>0?Math.min(1,Math.max(0,((e.crack||0)-1.25*v.distanceTo(g)+.5)/.5))*e.gap:0;if(b.position.fromArray(p.mid).addScaledVector(v,_*(.1+.07*zl(m,s+1))),b.quaternion.setFromAxisAngle(kb.set(v.z,.3,-v.x).normalize(),_*.22*(zl(m,s+2)-.5)),b.scale.setScalar(1),!n)continue;let x=e.out,w=fo.fromArray(p.way).applyQuaternion(f),A=p.r>.62?.55:1,y=zl(m,s+3),M=zl(m,s+4),L=zl(m,s+5),T=Math.hypot(w.x,w.z)||1,D=Math.atan2(w.x,w.z)+(L-.5)*.7,U=A*(1.5+1.1*y)*(.65+.35*T),F=(2.4+2.2*Math.max(0,w.y)+2*M)*A,E=kb.copy(b.position).applyQuaternion(f).add(t.body.position),O=M<.36,W=O?p.bowl:p.dome,k=(F+Math.sqrt(F*F+2*ho*Math.max(.01,E.y-W)))/ho,q=.26*(ho*k-F),B=2*q/ho,H=x-k,ne=H<0?E.y+F*x-ho/2*x*x:H<B?W+q*H-ho/2*H*H:W,G=U*(1-Math.exp(-8*Math.min(x,k+B)))/(1-Math.exp(-8*(k+B))),j=Bb.copy(f).multiply(b.quaternion),V=Bl.setFromAxisAngle(Kr.set(Math.cos(D),.35*(y-.5),-Math.sin(D)).normalize(),Math.min(x,k)*(5+7*L)*A).multiply(j),Y=Rh.setFromUnitVectors(w,Kr.set(0,O?-1:1,0)).multiply(j),Q=Math.min(1,Math.max(0,(x-.55*k)/(.45*k+.1))),ve=Q*Q*(3-2*Q);if(b.quaternion.copy(V).slerp(Y,ve),H>0){let X=.3*Math.exp(-H*6)*Math.sin(H*26+y*6);b.quaternion.premultiply(Bl.setFromAxisAngle(Kr.set(Math.cos(D+1),0,-Math.sin(D+1)),X))}let J=e.melt?Math.min(1,Math.max(0,e.melt*1.35-.35*y)):0;b.position.set(E.x+Math.sin(D)*G,ne-J*(W*1.6+.12),E.z+Math.cos(D)*G),b.scale.setScalar((1-.16*Math.min(1,x/.3))*(1-.35*J)),p.at=[b.position.x,b.position.y,b.position.z,x>k?1:0,J],b.position.sub(t.body.position).applyQuaternion(Rh.copy(f).invert()),b.quaternion.premultiply(Rh)}for(let b of i.mats){let p=b.m.userData.egg;p&&(p.uEgg.value.set(e.glow||0,e.crack||0,e.flash||0,e.emb||0),p.uEgg2.value.set(n?1:0,e.cool||0,s,e.gap||0),p.uFrom.value.copy(g))}}function oA(i){let e=li.get(i);return!e||!e.egg||!e.egg.pieces.visible?null:(e.hold.updateMatrixWorld(!0),e.egg.bits.map(t=>{let n=t.userData.at;return t.getWorldPosition(oi),[oi.x,oi.z,oi.y,n?n[3]:0,n?n[4]:0]}))}function lA(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.fist]=e.fist||0,s[n.spread]=e.spread||0,s[n.wig_s]=e.ws||0,s[n.wig_c]=e.wc||0}function cA(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.gape]=e.gape||0,s[n.gulp]=e.gulp||0}var Lh={crawler:iA,bomb:sA,hand:lA,cannon:K2,egg:aA,frog:cA},Fp={};function Ch(i){if(Fp[i])return Fp[i];let e=256,t=()=>{let b=document.createElement("canvas");return b.width=b.height=e,b},n=t(),s=t(),r=t(),a=n.getContext("2d"),o=s.getContext("2d"),l=r.getContext("2d"),c=e/2,u=i.length*7.31,h=()=>(u=(u*9301+49297)%233280)/233280,f=(b,p)=>{let m=Math.round(p*255);b.fillStyle=`rgb(${m},${m},${m})`},d=(b,p,m,v)=>{b.strokeStyle=v,b.lineWidth=m,b.beginPath(),b.arc(c,c,p,0,Math.PI*2),b.stroke()};if(i==="sockTop"||i==="capUnder"){let b=i==="sockTop"?[.62,.64,.67]:[.42,.45,.5];a.fillStyle=`rgb(${b.map(v=>Math.round(v*255)).join(",")})`,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.45),l.fillRect(0,0,e,e);for(let v=4;v<c;v+=1.6){let _=h();d(a,v,1.2,`rgba(${_>.5?"255,255,255":"20,24,30"},${.05+.08*h()})`),d(l,v,1.2,`rgba(${_>.5?"0,0,0":"255,255,255"},${.12*h()})`)}if(i==="sockTop"){let v=e*.235,_=a.createRadialGradient(c,c,0,c,c,v);_.addColorStop(0,"#050506"),_.addColorStop(.75,"#101114"),_.addColorStop(1,"#2b2e33"),a.fillStyle=_,a.beginPath(),a.arc(c,c,v,0,Math.PI*2),a.fill(),d(a,v+3,3,"rgba(235,240,245,.85)"),d(a,v+6,1.5,"rgba(20,22,26,.6)"),f(o,.15),o.beginPath(),o.arc(c,c,v,0,Math.PI*2),o.fill(),d(o,v+3,3,"rgb(200,200,200)"),f(l,.9),l.beginPath(),l.arc(c,c,v,0,Math.PI*2),l.fill(),d(l,v+3,3,"rgb(40,40,40)"),d(a,c*.86,4,"rgba(18,20,24,.45)"),d(o,c*.86,4,"rgb(70,70,70)")}else{for(let[v,_]of[[c*.92,7],[c*.55,6]])d(a,v,_,"rgba(255,255,255,.22)"),d(a,v+_*.6,2,"rgba(10,12,16,.45)"),d(o,v,_,"rgb(225,225,225)"),d(l,v,_,"rgb(70,70,70)");for(let v=0;v<4;v++){let _=v*Math.PI/2+Math.PI/4,x=Math.cos(_),w=Math.sin(_);for(let[A,y,M]of[[a,"rgba(255,255,255,.2)",9],[o,"rgb(225,225,225)",9],[l,"rgb(70,70,70)",9],[a,"rgba(10,12,16,.35)",2]])A.strokeStyle=y,A.lineWidth=M,A.lineCap="round",A.beginPath(),A.moveTo(c+x*c*.18,c+w*c*.18),A.lineTo(c+x*c*.88,c+w*c*.88),A.stroke()}for(let[v,_]of[[a,"rgba(255,255,255,.28)"],[o,"rgb(235,235,235)"],[l,"rgb(60,60,60)"]])v.fillStyle=_,v.beginPath(),v.arc(c,c,c*.2,0,Math.PI*2),v.fill();for(let v=0;v<4;v++){let _=v*Math.PI/2,x=a.createRadialGradient(c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,0,c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,c*.4);x.addColorStop(0,"rgba(60,48,36,.22)"),x.addColorStop(1,"rgba(60,48,36,0)"),a.fillStyle=x,a.fillRect(0,0,e,e)}}let p=i==="sockTop"?0:12,m=c*.8;for(let v=0;v<p;v++){let _=v/p*Math.PI*2,x=c+Math.cos(_)*m,w=c+Math.sin(_)*m,A=a.createRadialGradient(x-1.5,w-1.5,0,x,w,5);A.addColorStop(0,"#f4f6f8"),A.addColorStop(.6,"#9aa1a9"),A.addColorStop(1,"#3a3f45"),a.fillStyle=A,a.beginPath(),a.arc(x,w,5,0,Math.PI*2),a.fill(),f(o,.95),o.beginPath(),o.arc(x,w,5,0,Math.PI*2),o.fill(),f(l,.25),l.beginPath(),l.arc(x,w,5,0,Math.PI*2),l.fill()}for(let v=0;v<18;v++){let _=c*(.3+.62*h()),x=h()*6.28,w=.15+.4*h();a.strokeStyle=`rgba(255,255,255,${.08+.12*h()})`,a.lineWidth=1,a.beginPath(),a.arc(c,c,_,x,x+w),a.stroke()}}else if(i==="sockSide"){let b=a.createLinearGradient(0,0,0,e);b.addColorStop(0,"#9aa0a7"),b.addColorStop(.12,"#e8ecef"),b.addColorStop(.2,"#6d737a"),b.addColorStop(1,"#3c4147"),a.fillStyle=b,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.4),l.fillRect(0,0,e,e);for(let p=0;p<e;p+=4)a.fillStyle="rgba(255,255,255,.16)",a.fillRect(p,e*.22,1.5,e*.7),a.fillStyle="rgba(0,0,0,.22)",a.fillRect(p+2,e*.22,1.5,e*.7),f(o,.85),o.fillRect(p,e*.22,2,e*.7),f(o,.2),o.fillRect(p+2,e*.22,2,e*.7);a.fillStyle="rgba(20,22,26,.5)",a.fillRect(0,e*.92,e,e*.08),f(o,.3),o.fillRect(0,e*.92,e,e*.08)}else{a.fillStyle="#b9b6b1",a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.85),l.fillRect(0,0,e,e);let b=e*.3,p=a.createLinearGradient(0,0,0,b);p.addColorStop(0,"#ffffff"),p.addColorStop(1,"#dcdde3"),a.fillStyle=p,a.fillRect(0,0,e,b),f(l,.2),l.fillRect(0,0,e,b),f(o,.62),o.fillRect(0,0,e,b),a.fillStyle="#8d8a85",a.fillRect(0,b,e,e*.05),f(o,.3),o.fillRect(0,b,e,e*.05);for(let m=0;m<520;m++){let v=h()*e,_=b+e*.06+h()*(e-b-e*.06),x=1+h()*3.2,w=h();a.fillStyle=w>.55?`rgba(225,222,216,${.5+.4*h()})`:`rgba(96,92,86,${.4+.4*h()})`,a.beginPath(),a.ellipse(v,_,x,x*(.6+.4*h()),h()*3,0,Math.PI*2),a.fill(),f(o,w>.55?.7:.35),o.beginPath(),o.arc(v,_,x*.9,0,Math.PI*2),o.fill()}}let g=(b,p)=>{let m=new Zt(b);return m.colorSpace=p?He:Qt,m.anisotropy=4,m};return Fp[i]={map:g(n,!0),bump:g(s,!1),rough:g(r,!1)}}var zb=20,Gb=10;function Vb(i,e){let t=(i+1)*(e+1),n=new pt,s=[];n.setAttribute("position",new je(new Float32Array(t*3),3)),n.setAttribute("normal",new je(new Float32Array(t*3),3));for(let r=0;r<i;r++)for(let a=0;a<e;a++){let o=r*(e+1)+a,l=o+e+1;s.push(o,l,o+1,l,l+1,o+1)}return n.setIndex(s),n}var uA=[new R,new R,new R,new R],hA=new R,fA=new R,dA=new R,pA=new R,mA=new R,gA=new R;function Hb(i,e,t,n,s){let r=e.map((b,p)=>uA[p].set(b[0],b[2],b[1])),a=i.attributes.position.array,o=i.attributes.normal.array,l=(b,p)=>{let m=1-b;return p.set(0,0,0).addScaledVector(r[0],m*m*m).addScaledVector(r[1],3*m*m*b).addScaledVector(r[2],3*m*b*b).addScaledVector(r[3],b*b*b)},c=hA,u=fA,h=dA,f=pA,d=mA,g=gA;for(let b=0;b<=t;b++){let p=b/t;l(p,c),l(Math.min(1,p+.01),u),h.subVectors(u,c),p>=1&&(l(.99,u),h.subVectors(c,u)),h.lengthSq()<1e-12&&h.set(0,0,-1),h.normalize(),g.set(0,1,0),Math.abs(h.y)>.9&&g.set(1,0,0),f.crossVectors(h,g).normalize(),d.crossVectors(f,h).normalize();let m=s(p);for(let v=0;v<=n;v++){let _=v/n*Math.PI*2,x=Math.cos(_),w=Math.sin(_),A=(b*(n+1)+v)*3,y=f.x*x+d.x*w,M=f.y*x+d.y*w,L=f.z*x+d.z*w;o[A]=y,o[A+1]=M,o[A+2]=L,a[A]=c.x+y*m,a[A+1]=c.y+M*m,a[A+2]=c.z+L*m}}i.attributes.position.needsUpdate=!0,i.attributes.normal.needsUpdate=!0}var Wb=18,qb=10;function bA(){let i=new jt({color:new Be().setRGB(1,.36,.6,He),roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.06,sheen:.5,sheenRoughness:.4,sheenColor:new Be().setRGB(1,.7,.85,He),envMapIntensity:1.2});return i.emissive.setRGB(.55,.08,.22,He),i.emissiveIntensity=.22,i}var Ni={tongue:{make(){let i=new rt,e=bA(),t=new fe(Vb(Wb,qb),e);t.name="tongue:body";let n=new fe(new Pn(1,18,12),e);n.name="tongue:tip";for(let s of[t,n])s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s);return i.userData={body:t,tip:n},i},pose(i,e){let t=i.root.userData,n=e.r||2,s=e.pts[3];Hb(t.body.geometry,e.pts,Wb,qb,r=>n*(1+.25*r)),t.tip.position.set(s[0],s[2],s[1]),t.tip.scale.set(e.tip||n*1.5,(e.tip||n*1.5)*.85,e.tip||n*1.5)}},arm:{make(){let i=Vb(zb,Gb),e=new fe(i,Qp(new ut({color:new Be().setRGB(.97,.58,.12,He)})));return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e},pose(i,e){Hb(i.root.geometry,e.pts,zb,Gb,t=>e.r*(1.12-.22*t))}},socket:{make(){let i=new rt,e=Ch("sockTop"),t=Ch("sockSide"),n=(c,u,h)=>new ut(Object.assign({color:16777215,map:c.map,bumpMap:c.bump,bumpScale:1.2,roughnessMap:c.rough,metalness:.72,roughness:u},h)),s=new fe(new Pt(8.5,10,3.2,40),[n(t,1,{}),n(e,1,{}),new ut({color:2764081})]);s.position.y=1.6;let r=new fe(new xn(8.2,1.15,12,40),new ut({color:new Be().setRGB(.86,.88,.9,He),metalness:.95,roughness:.16}));r.rotation.x=Math.PI/2,r.position.y=3.2;let a=new fe(new xn(3.9,.55,8,32),new ut({color:new Be().setRGB(.09,.09,.1,He),roughness:.55,metalness:0}));a.rotation.x=Math.PI/2,a.position.y=3.25;let o=new ut({color:new Be().setRGB(.78,.8,.83,He),metalness:.9,roughness:.26}),l=new Pt(.62,.62,.55,6);for(let c of[s,r,a])c.castShadow=c.receiveShadow=!0,i.add(c);for(let c=0;c<6;c++){let u=c/6*Math.PI*2+.26,h=new fe(l,o);h.position.set(Math.cos(u)*5.75,3.42,Math.sin(u)*5.75),h.rotation.y=u,h.castShadow=!0,i.add(h)}return i}},cap:{make(){let i=Ch("capEdge"),e=Ch("capUnder"),t=new ut({map:i.map,bumpMap:i.bump,bumpScale:1,roughnessMap:i.rough,roughness:1,metalness:0}),n=new ut({roughness:.5}),s=new ut({map:e.map,bumpMap:e.bump,bumpScale:1.4,roughnessMap:e.rough,roughness:1,metalness:.65}),r=new fe(new Pt(10,10,2.4,32),[t,n,s]);return r.castShadow=r.receiveShadow=!0,r.userData={top:n},r},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(e.pitch||0,-(e.yaw||0),0,"YXZ"),i.hold.scale.setScalar(Math.max(.001,e.s==null?1:e.s));let t=i.root.userData;e.top&&i.topKey!==e.topKey&&(t.top.map=Hl(e.top,t.top.map),t.top.needsUpdate=!0,i.topKey=e.topKey)}},well:{make(){let i=new Zt(vA());i.colorSpace=He,i.anisotropy=4;let e=new jt({map:i,emissive:new Be(.42,.14,.85),emissiveIntensity:0,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.03}),t=new fe(new Pn(10,48,32),e);t.castShadow=t.receiveShadow=!0;let n=new rt;n.position.y=10,n.rotation.y=-Math.PI/2,n.add(t);let s=new rt;return s.add(n),s.userData={glass:e,spin:n},s},pose(i,e){let t=Math.max(.001,e.s==null?1:e.s),n=i.root.userData;i.hold.position.set(e.x,e.z||0,e.y),i.hold.scale.setScalar(t),i.hold.rotation.set(0,0,0);let s=i.rl==null?e.roll||0:i.rl,r=(e.roll||0)-s;if(i.rl=e.roll||0,r>1e-4&&r<200){let a=e.ra||0;Xb.set(Math.sin(a),0,-Math.cos(a)),n.spin.quaternion.premultiply(xA.setFromAxisAngle(Xb,r/10))}n.glass.emissiveIntensity=.05*Math.max(0,(e.light==null?1:e.light)-.6)}}},xA=new It,Xb=new R;function vA(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d"),s=512*.5,r=256/2,a=40;return n.fillStyle="#050407",n.fillRect(0,0,512,256),n.fillStyle="#f4f3f1",n.beginPath(),n.ellipse(s,r,a,a*1.02,0,0,Math.PI*2),n.fill(),n.fillStyle="#060508",n.font='900 62px Exo, "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("8",s,r+3),t}var Gl=[1,.68,.08],Hp=300,cx=`uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`,yA=`varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,_A=cx+`uniform vec3 uCol;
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
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`,wA=`uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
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
}`,SA=`varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`,AA=`uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`,TA=cx+`uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`,Np={blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,blendSrcAlpha:kt,blendDstAlpha:gn},EA=()=>xx.replace("gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);",`float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)
  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);`);Ni.gate={make(){let i=new rt,e=new rt,t=(b,p,m)=>new Be().setRGB(b,p,m,He),n={uS:{value:[new R,new R]},uDir:{value:[new Ue(1,0),new Ue(1,0)]},uCol:{value:new R(...Gl)},uK:{value:0},uColL:{value:new R(...new Be().setRGB(...Gl,He).toArray())}},s=b=>(b.onBeforeCompile=p=>{Object.assign(p.uniforms,{uS:n.uS,uDir:n.uDir,uK:n.uK,uColL:n.uColL}),p.fragmentShader=TA+p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);`)},b.customProgramCacheKey=()=>"gate|siren",b),r=s(new ut({roughness:.92})),a=s(new ut({roughness:.6}));a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2;let o=s(new ut({color:t(.42,.43,.46),roughness:.92})),l=new ut({color:t(.2,.2,.21),roughness:.8}),c=new fe(new wt(1,1,1),[o,o,a,l,r,r]);c.name="body";let u=s(new ut({color:t(.3,.33,.36),metalness:.55,roughness:.38})),h=[0,1].map(()=>new fe(new wt(1,1,1),u));for(let b of[c,...h])b.castShadow=b.receiveShadow=!0,e.add(b);let f=[0,1].map(()=>{let b=new rt;b.scale.setScalar(2.3);let p=new fe(new Pt(3.4,3.8,2.2,20),u);p.position.y=1.1,p.castShadow=!0;let m=new xt({uniforms:{uCol:{value:new R(...Gl)},uAim:{value:new Ue(1,0)},uK:{value:0}},vertexShader:MA,fragmentShader:wA}),v=new fe(new Pn(3.2,24,12,0,Math.PI*2,0,Math.PI/2),m);v.position.y=4.2;let _=new fe(new Pt(3.2,3.2,2,24,1,!0),m);_.position.y=3.2;let x=new Ct;x.position.y=4;let w=[0,1].map(()=>{let A=new Ra(1,1,24,1,!0);A.translate(0,-.5,0);let y=new xt(Object.assign({uniforms:{uCol:{value:new R(...Gl)},uK:{value:0},uTime:tm},vertexShader:bx,fragmentShader:EA(),transparent:!0,depthWrite:!1,side:kn},Np)),M=new fe(A,y);return M.frustumCulled=!1,M.renderOrder=5,M.position.y=4,M});return b.add(p,_,v,x,...w),b.userData={domeM:m,heart:x,beams:w},e.add(b),b}),d=[0,1].map(()=>{let b=new fe(new St(1,1),new xt(Object.assign({uniforms:{uCol:{value:new R(...Gl)},uK:{value:0},uFace:{value:0}},vertexShader:SA,fragmentShader:AA,transparent:!0,depthWrite:!1},Np)));return b.renderOrder=6,b.frustumCulled=!1,i.add(b),b}),g=new fe(new St(1,1),new xt(Object.assign({uniforms:n,vertexShader:yA,fragmentShader:_A,transparent:!0,depthWrite:!1},Np)));return g.rotation.x=-Math.PI/2,g.renderOrder=4,g.frustumCulled=!1,i.add(e,g),i.userData={body:c,posts:h,sirens:f,halos:d,pool:g,SU:n,lift:e,face:r,top:a,side:o,dark:l,steel:u},i},pose(i,e){let t=i.root.userData,n=e.h,s=e.up==null?1:e.up,r=e.siren||0,a=e.flash||0,o=r*(1+.8*a);i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(1),t.lift.position.y=(s-1)*n,t.body.scale.set(e.w,n*1.45,e.d),t.body.position.set(0,n-n*1.45/2,-e.d/2),i.faceKey!==e.faceKey&&(t.face.map=Hl(e.face,t.face.map),t.face.needsUpdate=!i.faceKey,i.faceKey=e.faceKey),(!t.top.map||t.top.map.image!==e.top)&&(t.top.map=Hl(e.top,null),t.top.needsUpdate=!0),go.setFromMatrixPosition(tn.matrixWorld),t.posts.forEach((l,c)=>{let u=(c?1:-1)*(e.w/2-16),h=n+4;l.scale.set(11,h*1.4,e.d+2),l.position.set(u,h-h*1.4/2,-e.d/2);let f=t.sirens[c],d=f.userData,g=(e.spin||0)+c*1.7;f.position.set(u,h,-e.d/2),f.visible=s>.05,d.domeM.uniforms.uK.value=o,d.domeM.uniforms.uAim.value.set(Math.cos(g),Math.sin(g)),d.beams.forEach((v,_)=>{let x=g+_*Math.PI,w=66,A=Math.tan(.22)*w;or.set(Math.cos(x),-.16,Math.sin(x)).normalize(),v.quaternion.setFromUnitVectors(vx,or),v.scale.set(A,w,A),v.material.uniforms.uK.value=1.3*o,v.visible=o>.01}),f.updateMatrixWorld(),Ls.setFromMatrixPosition(d.heart.matrixWorld),t.SU.uS.value[c].copy(Ls),t.SU.uDir.value[c].set(Math.cos(g),Math.sin(g));let b=t.halos[c],p=or.copy(go).sub(Ls).setY(0).normalize(),m=Math.abs(Math.cos(g)*p.x+Math.sin(g)*p.z);b.visible=o>.01&&f.visible,b.position.set(u,h+4*f.scale.y+t.lift.position.y,-e.d/2),b.scale.setScalar(96*(.9+.1*Math.min(1,o))),b.material.uniforms.uK.value=o,b.material.uniforms.uFace.value=Math.pow(m,8)}),t.pool.visible=o>.01,t.pool.scale.set(e.w+60,Hp*2+20,1),t.pool.position.set(0,.12,-e.d/2),t.SU.uK.value=o}};var ar=20,Vl=5;Ni.dais={make(){let i=new rt,e=(h,f,d)=>new Be().setRGB(h,f,d,He),t=new ut({color:e(.27,.3,.34),metalness:.6,roughness:.34}),n=new ut({color:e(.5,.54,.58),metalness:.45,roughness:.32}),s=new yt({color:16777215,toneMapped:!1}),r=new yt({color:16777215,toneMapped:!1,transparent:!0,opacity:.55}),a=new fe(new Pt(ar,ar+1.6,Vl-1.2,48),t);a.position.y=(Vl-1.2)/2;let o=new fe(new Pt(ar-.9,ar-.4,1.2,48),n);o.position.y=Vl-.6;let l=new fe(new xn(ar-.95,.62,8,72),s);l.rotation.x=Math.PI/2,l.position.y=Vl;let c=new fe(new xn(ar*.6,.36,6,56),r);c.rotation.x=Math.PI/2,c.position.y=Vl+.02;let u=[];for(let h=0;h<10;h++){let f=(h+.5)/10*Math.PI*2,d=new fe(new Pn(.9,10,6),s);d.position.set(Math.cos(f)*(ar+.95),1.6,Math.sin(f)*(ar+.95)),u.push(d)}for(let h of[a,o])h.castShadow=h.receiveShadow=!0,i.add(h);return i.add(l,c,...u),i.userData={glow:s,soft:r,steel:t,deck:n,made:{skirt:t.color.clone(),deck:n.color.clone(),sm:t.metalness,sr:t.roughness,dm:n.metalness,dr:n.roughness},fin:null},i},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.col||[1,1,1],s=e.flash||0,r=e.fin||null,a=r?r.id||JSON.stringify(r):"";if(t.fin!==a){t.fin=a;let o=t.made;r?(t.steel.color.setStyle(r.skirt,He),t.deck.color.setStyle(r.deck,He),t.steel.metalness=r.metal,t.steel.roughness=r.rough,t.deck.metalness=r.metal*.8,t.deck.roughness=r.rough):(t.steel.color.copy(o.skirt),t.deck.color.copy(o.deck),t.steel.metalness=o.sm,t.steel.roughness=o.sr,t.deck.metalness=o.dm,t.deck.roughness=o.dr)}t.glow.color.setRGB(n[0],n[1],n[2],He).lerp(mo.setRGB(1,1,1),s*.7).multiplyScalar(1+s),t.soft.color.setRGB(n[0],n[1],n[2],He),t.soft.opacity=.45+.5*s}};var RA=(i,e,t,n)=>`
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
}`,Zp=new Je().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),CA=5,Ht=null,Wp=!0;function PA(i){if(Ht)return!0;let e=i.verts,t=i.buf,n=i.off,s=i.q,r=new Int16Array(t,n.pos,e*3),a=new Float32Array(e*3);for(let h=0;h<e*3;h++)a[h]=s.c[h%3]+Math.max(-1,r[h]/32767)*s.h[h%3];let o=new pt;o.setAttribute("position",new je(a,3)),o.setAttribute("aN",new je(new Int8Array(t,n.nrm,e*3),3,!0)),o.setAttribute("aT",new je(new Uint16Array(t,n.at,e*2),2,!0)),o.setAttribute("aG",new je(new Int8Array(t,n.tan,e*3),3,!0)),o.setAttribute("aB",new je(new Uint8Array(t,n.bone,e*4),4,!1)),o.setAttribute("aW",new je(new Uint8Array(t,n.w,e*4),4,!0)),o.setAttribute("aU",new je(new Int8Array(t,n.uv,e*2),2,!0)),o.setIndex(new je(new Uint16Array(t,n.idx,i.tris*3),1)),o.computeBoundingSphere();let l=null;if(i.lite){let h=i.lite,f=h.pts.length;l=new pt,l.userData={shadow:[0,h.shadow*3],body:[h.shadow*3,h.tris*3]};for(let d in o.attributes){let g=o.attributes[d],b=g.itemSize,p=new g.array.constructor(f*b);for(let m=0;m<f;m++)for(let v=0,_=h.pts[m]*b;v<b;v++)p[m*b+v]=g.array[_+v];l.setAttribute(d,new je(p,b,g.normalized))}l.setIndex(new je(h.idx,1)),l.boundingSphere=o.boundingSphere,l.setDrawRange(...l.userData.body)}let c={};for(let h of["col","nrm","orm","env"]){let f=c[h]=new qt(i.pics[h]);f.flipY=!1,f.colorSpace=Qt,f.magFilter=gt,f.minFilter=h==="env"?gt:ln,f.generateMipmaps=h!=="env",f.needsUpdate=!0}let u=h=>h.replace(/\bvarying /g,"centroid varying ");return Ht={g:o,lite:l,tex:c,fs:u(i.fs),skin:i.skin,rest:i.rest,vs:u(RA(i.skin,i.head,i.headBone,i.wave)),head:i.head||null,q:s},Ni.bot=IA,Yr&&Yp("bot"),!0}var IA={make(){let i={uB:{value:new Float32Array(Ht.rest)},uCol:{value:Ht.tex.col},uNrm:{value:Ht.tex.nrm},uOrm:{value:Ht.tex.orm},uEnv:{value:Ht.tex.env},uSoft:{value:.2},uLit:{value:1},uKey:{value:new R},uKeyD:{value:new R(0,0,1)},uGlow:{value:.1},uTint:{value:new R},uTa:{value:0},uRim:{value:new R},uFlash:{value:0},uSuit:{value:new R(1,1,1)},uSa:{value:0},uFin:{value:0},uFab:En.fab,uT:{value:-1},uClock:{value:0},uGl:{value:new ct},uOut:{value:5.5},uTall:{value:1},uBl:{value:new Ue(1,0)}},e=new fe(Ht.lite||Ht.g,ux(i));e.matrixAutoUpdate=!1,e.matrix.copy(Zp),e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1,e.onBeforeShadow=(s,r,a,o,l)=>{l===Ht.lite&&l.setDrawRange(...l.userData.shadow)},e.onAfterShadow=(s,r,a,o,l)=>{l===Ht.lite&&l.setDrawRange(...l.userData.body)};let t=new qs;t.onBeforeCompile=s=>{s.uniforms.uB=i.uB,s.vertexShader=`attribute vec3 aN;
${Ht.skin}
`+s.vertexShader.replace("#include <begin_vertex>",`
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`)},t.customProgramCacheKey=()=>"lf-bot-depth",e.customDepthMaterial=t;let n=new rt;return n.add(e),n.userData={U:i,mesh:e,solid:e.material,holo:LA(i)},n},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,-(e.yaw||0),0),i.hold.scale.setScalar(e.s||1),Ht.lite&&(i.root.userData.mesh.geometry=!Wp||Ve.domElement.height/2*tn.projectionMatrix.elements[5]*(e.s||1)/Sx.setFromMatrixPosition(tn.matrixWorld).distanceTo(i.hold.position)>CA?Ht.g:Ht.lite);let t=i.root.userData.U,n=(h,f,d)=>{let g=f||d;h.value.set(g[0],g[1],g[2])};e.bones&&t.uB.value.set(e.bones),t.uGlow.value=e.glow==null?.1:e.glow,t.uFlash.value=e.flash||0,n(t.uTint,e.tint,[0,0,0]),t.uTa.value=e.tint?1:0,n(t.uRim,e.rim,[0,0,0]);let s=i.root.userData,r=e.suit&&e.suit.fin===4,a=r&&En.on&&e.burst||null,o=a?En.tex:Ht.tex;n(t.uSuit,e.suit&&e.suit.col,[1,1,1]),t.uSa.value=e.suit?1:0,t.uFin.value=!e.suit||r&&!a?0:e.suit.fin;let l=e.suit&&e.suit.fin===5&&e.burst||null,c=s.mesh,u=e.suit&&e.suit.fin===5?s.holo:s.solid;if(c.material!==u&&(c.material=u,c.castShadow=u===s.solid),l&&l.g?t.uGl.value.fromArray(l.g):t.uGl.value.set(0,0,0,0),t.uCol.value=o.col,t.uNrm.value=o.nrm,t.uOrm.value=o.orm,t.uT.value=a?a.t:l?l.t:-1,t.uClock.value=a?a.clock:l?l.clock:0,t.uTall.value=Ve.domElement.height,t.uBl.value.set(1,e.flash||0),a&&!s.worn&&i.root.add(...s.worn=En.put(i.root)),s.worn)for(let h of s.worn)h.visible=!!a}},ux=i=>new xt({uniforms:i,vertexShader:Ht.vs,fragmentShader:Ht.fs}),LA=i=>new xt({uniforms:i,vertexShader:Ht.vs,fragmentShader:Ht.fs,transparent:!0,side:Ot,depthWrite:!0,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,blendSrcAlpha:kt,blendDstAlpha:gn}),En={on:!1,fab:{value:null},tex:{},gear:null,spray:null,mat:null,put(i){let e=i.userData.U,t=En.tex,n=i.children[0],s=new fe(En.gear,ux({...e,uCol:{value:t.gcol},uNrm:{value:t.gnrm},uOrm:{value:t.gorm}})),r=new ms(En.spray,new xt({uniforms:e,...En.mat}));s.castShadow=!0,s.receiveShadow=!1,s.customDepthMaterial=n.customDepthMaterial,r.renderOrder=3;for(let a of[s,r])a.matrixAutoUpdate=!1,a.matrix.copy(Zp),a.frustumCulled=!1;return[s,r]}};async function DA(i){if(En.on||!Ht)return;for(let[n,s]of Object.entries(i.pics)){let r=new qt(s);r.flipY=!1,r.colorSpace=Qt,r.magFilter=gt,r.minFilter=ln,r.generateMipmaps=!0,r.anisotropy=4,n==="fab"?(r.wrapS=r.wrapT=An,En.fab.value=r):En.tex[n]=r,r.needsUpdate=!0}let e=Ht.q,t=(n,s,r)=>{let a=new pt,o=n.n,l=n.stride,c=0;for(let[u,h]of s){let f=new Float32Array(o*h);for(let d=0;d<o;d++)for(let g=0;g<h;g++)f[d*h+g]=r&&u==="aP"?e.c[g]+n.buf[d*l+c+g]*e.h[g]:n.buf[d*l+c+g];c+=h,a.setAttribute(u==="aP"?"position":u,new je(f,h))}return n.idx&&a.setIndex(new je(n.idx,1)),a};En.gear=t(i.gear,i.gearAt,!0),En.spray=t(i.spray,i.sprayAt),En.mat={transparent:!0,depthWrite:!1,blending:vn,blendEquation:$t,blendSrc:kt,blendDst:gn,fragmentShader:i.fs,vertexShader:`attribute vec3 aN; uniform float uTall;
${Ht.skin}
${i.wave}
${i.vs}
void main() {
  vec3 p = position, n = aN; lfSkin(p, n); float size = lfDrop(position, p, n) * 1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  vS.z = size * length(modelViewMatrix[0].xyz) * projectionMatrix[1][1] * uTall / gl_Position.w; gl_PointSize = vS.z = size > 0.0 ? max(vS.z, 1.5) : 0.0; if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`};try{for(let s of[En.fab.value,...Object.values(En.tex)])Ve.initTexture(s);let n=Nh("bot",!1);n.root.add(...En.put(n.root)),n.hold.scale.setScalar(.001),Kp.push(n),await Ve.compileAsync(n.hold,tn,_t),await Wl([n])}catch{}En.on=!0}var jb={w:44,d:12.7,top:17,dj:12.85,deck:10.5,dz:-.35,pr:5.5},Tn=(i,e,t)=>new Be().setRGB(i,e,t,He),$p=(i,e,t)=>i.color.setRGB(e[0],e[1],e[2],He).multiplyScalar(t);function hx(i){let t=document.createElement("canvas");t.width=t.height=128,i(t.getContext("2d"),128/2);let n=new Zt(t);return n.colorSpace=He,n}var Kb=null,Yb=null;function FA(){return Kb||(Kb=hx((i,e)=>{i.fillStyle="#0c0c10",i.fillRect(0,0,e*2,e*2);for(let t=e*.38;t<e-1;t+=1.5)i.strokeStyle=`rgba(165,172,190,${.06+.1*Math.abs(Math.sin(t*.43))})`,i.lineWidth=.7,i.beginPath(),i.arc(e,e,t,0,Math.PI*2),i.stroke()}))}function Jb(){return Yb||(Yb=hx((i,e)=>{i.fillStyle="#fff",i.fillRect(0,0,e*2,e*2),i.fillStyle="#26262e",i.fillRect(e*.15,e*.82,e*1.7,e*.36),i.beginPath(),i.arc(e,e,e*.12,0,Math.PI*2),i.fill()}))}function fx(i,e,t){let n=e?e.id||JSON.stringify(e):"";if(i.fin!==n){if(i.fin=n,!i.made){i.made={};for(let[s,r]of Object.entries(t))r&&(i.made[s]={c:r.color.clone(),m:r.metalness,r:r.roughness})}for(let[s,r]of Object.entries(t)){if(!r)continue;let a=i.made[s];e&&e[s]?(r.color.setStyle(e[s],He),r.metalness=s==="trim"?Math.max(.6,e.metal):e.metal,r.roughness=s==="trim"?Math.min(.32,e.rough):e.rough):(r.color.copy(a.c),r.metalness=a.m,r.roughness=a.r)}}}Ni.djdesk={make(){let i=new rt,e=jb,t={recs:[],eq:[],led:[],neon:[]},n=new ut({color:Tn(.1,.11,.14),metalness:.35,roughness:.42}),s=new ut({color:Tn(.2,.22,.27),metalness:.55,roughness:.32}),r=new ut({color:Tn(.74,.77,.81),metalness:.85,roughness:.26}),a=new ut({color:16777215,map:FA(),metalness:.25,roughness:.28}),o=new ut({color:16777215,map:Jb(),emissive:16777215,emissiveMap:Jb(),emissiveIntensity:.45,roughness:.4}),l=new yt({color:16777215,toneMapped:!1}),c=new yt({color:Tn(.25,.95,1),toneMapped:!1}),u=(b,p,m,v,_)=>(b.position.set(p,m,v),_&&(b.castShadow=!0),b.receiveShadow=!0,i.add(b),b),h=e.top-1.4;u(new fe(new wt(e.w,h,e.d),n),0,h/2,0,!0),u(new fe(new wt(e.w+1.6,1.4,e.d+1.4),s),0,e.top-.7,0,!0),u(new fe(new wt(e.w-3,.9,.5),l),0,h-1.4,e.d/2+.26),u(new fe(new wt(e.w-3,.7,.5),c),0,1.6,e.d/2+.26);for(let b=0;b<7;b++){let p=new yt({color:new Be().setHSL(.52+b/6*.36,1,.58,He),toneMapped:!1}),m=u(new fe(new wt(3,1,.5),p),(b-3)*5,4,e.d/2+.26);t.eq.push(m)}for(let b of[-1,1]){let p=b*e.deck,m=e.dz,v=e.top;u(new fe(new wt(e.pr*2+2.6,1,e.pr*2+1.6),s),p,v+.5,m,!1),u(new fe(new Pt(e.pr,e.pr,1,40),r),p,v+1.5,m,!1);let _=new rt;_.position.set(p,v+2,m);let x=new fe(new Pt(e.pr-.3,e.pr-.3,.4,40),a);x.position.y=.2,x.receiveShadow=!0;let w=new fe(new Pt(1.75,1.75,.46,24),o);w.position.y=.22,_.add(x,w),i.add(_),t.recs.push(_);let A=u(new fe(new wt(.55,.5,e.pr*1.5),r),p+b*(e.pr+.4),v+2.6,m-.6,!1);A.rotation.y=b*.32,u(new fe(new Pt(.9,.9,1.4,12),r),p+b*(e.pr+.8),v+1.8,m-e.pr*.75,!1)}let f=u(new fe(new wt(7.2,1.4,e.pr*2+.6),s),0,e.top+.7,e.dz,!1);f.receiveShadow=!0;let d=new ut({color:Tn(.85,.87,.9),metalness:.6,roughness:.3});for(let b of[-2,2])for(let p of[-4,-2.2,-.4])u(new fe(new Pt(.62,.7,.9,10),d),b,e.top+1.85,e.dz+p,!1);for(let b of[-1.1,1.1])for(let p=0;p<5;p++){let m=new yt({color:p<3?Tn(.3,1,.45):p<4?Tn(1,.85,.2):Tn(1,.25,.3),toneMapped:!1});t.led.push(u(new fe(new wt(.75,.3,.6),m),b,e.top+1.5,e.dz+3.4-p*.85,!1))}t.fader=u(new fe(new wt(1.8,.9,1),d),0,e.top+1.85,e.dz+4.6,!1),t.wings=[];for(let b of[-1,1]){let p=new rt;p.position.x=b*e.w/2,p.visible=!1,i.add(p);let m=[[new wt(1,h,e.d),n,h/2,0,!0],[new wt(1,1.4,e.d+1.4),s,e.top-.7,0,!0],[new wt(1,.9,.5),l,h-1.4,e.d/2+.26],[new wt(1,.7,.5),c,1.6,e.d/2+.26]];for(let[v,_,x,w,A]of m){let y=new fe(v,_);y.position.set(b*.5,x,w),y.receiveShadow=!0,A&&(y.castShadow=!0),p.add(y)}t.wings.push(p)}{let b=new rt;b.visible=!1,i.add(b),t.lap=b;let p=new ut({color:Tn(.16,.17,.2),metalness:.7,roughness:.3}),m=new fe(new wt(8,.5,5.6),p);m.position.set(0,e.top+.25,.3),b.add(m);let v=new rt;v.position.set(0,e.top+.5,-2.4),v.rotation.x=-.32,b.add(v);let _=new fe(new wt(8,5.4,.35),p);_.position.set(0,2.7,0),_.castShadow=!0,v.add(_);let x=new yt({color:Tn(.04,.07,.16),toneMapped:!1}),w=new fe(new St(7.2,4.6),x);w.position.set(0,2.75,.19),v.add(w),t.lapBars=[];for(let A=0;A<9;A++){let y=new yt({color:new Be().setHSL(.5+A/8*.35,1,.6,He),toneMapped:!1}),M=new fe(new St(.55,1),y);M.position.set(-3.1+A*.775,1,.2),v.add(M),t.lapBars.push(M)}}let g=new ut({color:Tn(.45,1,.2),emissive:Tn(.35,1,.1),emissiveIntensity:.6,transparent:!0,opacity:.82,roughness:.08,metalness:0});return t.flask=u(new fe(new Pt(.9,3,5,16),g),-e.w/2+3.2,e.top+2.5,-3.2,!1),u(new fe(new Pt(.85,.9,2.4,12),g),-e.w/2+3.2,e.top+6.2,-3.2,!1),Object.assign(t,{neon:l,glass:g,body:n,plate:s,steel:r,fin:""}),i.userData=t,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0,s=e.e==null?.7:e.e,r=e.b||0,a=e.col||[1,.25,.8];fx(t,e.fin||null,{body:t.body,plate:t.plate,trim:t.steel}),t.recs.forEach((u,h)=>{u.rotation.y=-(e.sec||0)*3.49+(h?.9:0)+(h===1&&e.sc||0)}),t.eq.forEach((u,h)=>{let f=Math.max(.08,Math.min(1,s*(.62+.38*Math.sin(r*3.1+h*1.9))+n*.35-Math.abs(h-3)*.05));u.scale.y=1+f*9,u.position.y=2.4+u.scale.y/2});let o=Math.min(1,s*.75+n*.4);t.led.forEach((u,h)=>{u.visible=h%5<Math.round(o*5+(h>=5?-.4:0))}),t.fader.position.x=2.3*Math.sin(r*Math.PI/8),$p(t.neon,a,.75+.8*n),t.glass.emissiveIntensity=.45+.6*n;let l=e.wing||0;for(let u of t.wings)u.visible=l>0,l>0&&(u.scale.x=l);t.lap.visible=l>=8,l>=8&&(t.lap.position.x=jb.w/2+l*.55,t.lapBars.forEach((u,h)=>{let f=Math.max(.1,Math.min(1,s*(.55+.45*Math.sin(r*2.7+h*1.3))+n*.3));u.scale.y=.4+f*3.6,u.position.y=.5+u.scale.y/2}));let c=t.recs[0].children[1].material;c.color.setRGB(a[0],a[1],a[2],He),c.emissive.setRGB(a[0],a[1],a[2],He)}};Ni.speaker={make(){let i=new rt,e=24,t=42,n=16,s={},r=new ut({color:Tn(.085,.09,.11),metalness:.2,roughness:.58}),a=new ut({color:Tn(.04,.04,.05),roughness:.7}),o=new ut({color:Tn(.17,.18,.21),metalness:.35,roughness:.38,side:Ot}),l=new ut({color:Tn(.62,.65,.7),metalness:.85,roughness:.28}),c=new yt({color:16777215,toneMapped:!1}),u=new fe(new wt(e,t,n),r);u.position.y=t/2,u.castShadow=u.receiveShadow=!0,i.add(u);let h=(g,b,p)=>{let m=new rt;m.position.set(0,g,n/2);let v=new fe(new xn(b,b*.11,8,32),a);m.add(v);let _=new fe(new xn(b*1.13,b*.06,6,32),l);m.add(_);let x=new rt,w=new fe(new Pt(b*.92,b*.3,b*.42,28,1,!0),o);w.rotation.x=Math.PI/2,w.position.z=-b*.21;let A=new fe(new Pn(b*.3,14,7,0,Math.PI*2,0,Math.PI/2),a);return A.rotation.x=Math.PI/2,A.position.z=-b*.42,x.add(w,A),m.add(x),i.add(m),p&&(s.pump=x),m};h(14,8.4,!0),h(33.5,3.4,!1),Object.assign(s,{ring:c,cab:r,trim:l,fin:""});let f=new fe(new xn(10.4,.45,6,40),c);f.position.set(0,14,n/2+.3),i.add(f);let d=new fe(new wt(e-3,.7,.5),c);return d.position.set(0,t-2,n/2+.26),i.add(d),i.userData=s,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0;fx(t,e.fin||null,{body:t.cab,trim:t.trim}),t.pump.position.z=n*1.6,$p(t.ring,e.col||[.25,.95,1],.35+1.25*n)}};var Up=new Je,NA=new Je,UA=new R,OA=new It,kA=new R,BA=new R(0,1,0);Ni.phones={make(){let i=Ht&&Ht.head||{c:[.06,2.24,39.11],r:11.16},e=i.r+.7,t=new rt,n=new rt,s=new ut({color:Tn(.07,.07,.09),metalness:.45,roughness:.3}),r=new ut({color:Tn(.16,.16,.19),roughness:.8}),a=new yt({color:16777215,toneMapped:!1}),o=new fe(new xn(e,1.05,8,30,Math.PI),s);o.rotation.x=Math.PI/2,n.add(o);for(let l of[-1,1]){let c=new fe(new Pt(4.3,4.3,3.4,24),s);c.rotation.z=Math.PI/2,c.position.set(l*(e+1.2),0,-1.2);let u=new fe(new xn(3.3,1.1,8,20),r);u.rotation.y=Math.PI/2,u.position.set(l*(e-.6),0,-1.2);let h=new fe(new xn(2.9,.42,6,24),a);h.rotation.y=Math.PI/2,h.position.set(l*(e+2.95),0,-1.2);for(let f of[c,u,h])n.add(f);c.castShadow=!0}return n.position.set(i.c[0],i.c[1],i.c[2]),t.add(n),t.userData={ring:a},t},pose(i,e){Up.compose(UA.set(e.x,e.z||0,e.y),OA.setFromAxisAngle(BA,-(e.yaw||0)),kA.setScalar(e.s||1)).multiply(Zp),e.at&&Up.multiply(NA.fromArray(e.at)),i.hold.matrixAutoUpdate=!1,i.hold.matrix.copy(Up),i.hold.matrixWorldNeedsUpdate=!0,$p(i.root.userData.ring,e.col||[1,.25,.8],.6+.9*(e.k||0))}};var Dh={crawler:[.55,.95,.12],bear:[.5,.88,1]};function Uh(i,e){let t=new jt({vertexColors:i.vertexColors,map:i.map,color:i.color.clone(),roughness:i.roughness,metalness:i.metalness,emissive:i.emissive?i.emissive.clone():new Be(0,0,0),emissiveMap:i.emissiveMap,normalMap:i.normalMap,side:i.side,name:i.name});return Object.assign(t,e)}function Qp(i){let e=Uh(i,{roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,sheen:.6,sheenRoughness:.35});return e.color.multiply(new Be(1,.72,.4)),e.sheenColor.setRGB(1,.62,.25,He),e.emissive.setRGB(.95,.28,.02,He),e.emissiveIntensity=.16,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`)},e.customProgramCacheKey=()=>"rubber",e}function zA(i){let e=Uh(i,{roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.15});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float _lip;
varying float vLip;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLip = _lip;`),t.fragmentShader=`varying float vLip;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.02, 0.07), clamp(vLip, 0.0, 1.0) * 0.92);`)},e.customProgramCacheKey=()=>"frogskin",e}var GA=4;function VA(i){let e=Uh(i,{roughness:.07,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.6,flatShading:!0,iridescence:.3,iridescenceIOR:1.3,iridescenceThicknessRange:[200,400]});return e.emissive.setRGB(.9,.95,1,He),e.emissiveIntensity=.05,e.onBeforeCompile=t=>{t.uniforms.uTime=jl,t.vertexShader=`varying vec3 vSalt;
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
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${GA.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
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
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`)},e.customProgramCacheKey=()=>"salt",e}function HA(i){let e=new jt({map:i.map,normalMap:i.normalMap,normalScale:i.normalScale.clone(),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:i.roughness,metalness:i.metalness,emissiveMap:i.emissiveMap,emissive:new Be(0,0,0),name:i.name,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.15});return e.emissiveMap&&(e.emissiveMap.colorSpace=Qt),e.userData.seam={value:new Be(0,0,0)},e.userData.fill={value:0},e.onBeforeCompile=function(t){t.uniforms.uSeam=this.userData.seam,t.uniforms.uFill=this.userData.fill,t.fragmentShader=`uniform vec3 uSeam;
uniform float uFill;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`)},e.customProgramCacheKey=()=>"acid",e}var dx=()=>({uEgg:{value:new ct},uEgg2:{value:new ct},uFrom:{value:new R(0,1,0)}});function WA(i){let e=new jt({map:i.map,normalMap:i.normalMap,normalScale:new Ue(.55,.55),roughness:.42,metalness:0,emissiveMap:i.emissiveMap,emissive:new Be(0,0,0),name:i.name,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});e.emissiveMap&&(e.emissiveMap.colorSpace=Qt);for(let t of[e.map,e.normalMap,e.emissiveMap])t&&(t.wrapS=An);return e.userData.egg=dx(),e.onBeforeCompile=function(t){Object.assign(t.uniforms,this.userData.egg),t.uniforms.uTime=jl,t.vertexShader=`attribute float _in;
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
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`)},e.customProgramCacheKey=()=>"eggshell",e}function qA(i){let e=Uh(i,{roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});return e.color.setRGB(.03,.26,.03),e.emissive.setRGB(.12,.5,.02),e.emissiveIntensity=.5,e}var Zb={},px={value:3},mx={value:new R(1,1,0)};function XA(i,[e,t,n]){let s=new yt({color:new Be().setRGB(e,t,n,He),side:Kt});s.onBeforeCompile=a=>{a.uniforms.uEdge=px,a.uniforms.uRes=mx,a.vertexShader=`uniform float uEdge;
uniform vec3 uRes;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`)},s.customProgramCacheKey=()=>"edge";let r=new fe(i,s);return r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.name="edge",r}var $b={hand:Qp,star:VA,bear:i=>Object.assign(i,{roughness:.06,envMapIntensity:1.5}),crawler:HA,egg:i=>i.name==="goo"?qA(i):WA(i),ridge:Jg,frog:zA},LC=new R,DC=new R,FC=new R,jA=new R,NC=new Je;function KA(i){hh(tn,i)}var YA=new R,JA=new R;function em(i){let e=Xt.lamp.value,t=jA.set(i.x+i.w/2,0,i.y+i.h/2),n=YA.copy(t).sub(e).normalize(),s=0;for(let r of[i.x,i.x+i.w])for(let a of[i.y,i.y+i.h])for(let o of[0,60])s=Math.max(s,n.angleTo(JA.set(r,o,a).sub(e)));ft.position.copy(e),ft.target.position.copy(t),ft.angle=Math.min(1.45,s+.04),ft.target.updateMatrixWorld(),ft.updateMatrixWorld()}var Qb=new Map;function ZA(i){let e=Qb.get(i);e||(e=new qt(i),e.flipY=!1,e.colorSpace=Qt,e.minFilter=e.magFilter=gt,e.generateMipmaps=!1,e.wrapS=e.wrapT=un,e.needsUpdate=!0,Ve&&Ve.initTexture(e),Qb.set(i,e)),Xt.mask.value=e}var Fi=4,gx=8,Op={blending:vn,blendEquation:$t,blendSrc:kt,blendDst:kt,blendSrcAlpha:Lr,blendDstAlpha:kt},tm={value:0},Di={uPos:{value:[]},uDir:{value:[]},uCol:{value:[]},uCos:{value:[]},uFlash:{value:0}};for(let i=0;i<Fi;i++)Di.uPos.value.push(new R),Di.uDir.value.push(new R(0,-1,0)),Di.uCol.value.push(new R),Di.uCos.value.push(new Ue(.99,1));var zt={spots:[],beams:[],pool:null,glows:[],on:!1},ql=Za.sun.k,Xl=Za.hemi.k,$A=`varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,QA=`uniform vec3 uPos[${Fi}]; uniform vec3 uDir[${Fi}]; uniform vec3 uCol[${Fi}]; uniform vec2 uCos[${Fi}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${Fi}; i++) {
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
}`;function ex(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";let n=t.createRadialGradient(64,64,0,64,64,64);if([[0,255],[.06,235],[.16,120],[.32,44],[.6,10],[1,0]].forEach(([r,a])=>n.addColorStop(r,`rgb(${a},${a},${a})`)),t.fillStyle=n,t.fillRect(0,0,128,128),i){t.save(),t.translate(64,64),t.scale(1,.05);let r=t.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,"rgb(130,130,130)"),r.addColorStop(.5,"rgb(30,30,30)"),r.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128),t.restore()}let s=new Zt(e);return s.colorSpace=Qt,s.minFilter=s.magFilter=gt,s.generateMipmaps=!1,s}function eT(){let i=ex(!0),e=ex(!1);for(let t=0;t<Fi;t++){let n=new Ti(16777215,0,0,.2,.5,0);_t.add(n,n.target),zt.spots.push(n);let s=new Ra(1,1,32,1,!0);s.translate(0,-.5,0);let r=new xt(Object.assign({uniforms:{uCol:{value:new R},uK:{value:0},uTime:tm},vertexShader:bx,fragmentShader:xx,transparent:!0,depthWrite:!1,side:kn},Op)),a=new fe(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=5,_t.add(a),zt.beams.push(a)}zt.pool=new fe(new St(1,1),new xt(Object.assign({uniforms:Di,vertexShader:$A,fragmentShader:QA,transparent:!0,depthWrite:!1},Op))),zt.pool.rotation.x=-Math.PI/2,zt.pool.visible=!1,zt.pool.renderOrder=4,zt.pool.frustumCulled=!1,_t.add(zt.pool);for(let t=0;t<gx;t++){let n=new qo(new Sa(Object.assign({map:t<Fi?i:e,transparent:!0,depthWrite:!1,depthTest:t<Fi,toneMapped:!1},Op)));n.visible=!1,n.renderOrder=6,n.frustumCulled=!1,_t.add(n),zt.glows.push(n)}}var go=new R,Ls=new R,or=new R,vx=new R(0,-1,0);function tT(i,e){if(!i){if(!zt.on)return;zt.on=!1,zt.pool.visible=!1;for(let n of zt.beams)n.visible=!1;for(let n of zt.glows)n.visible=!1;for(let n of zt.spots)n.intensity=0;ft.intensity=ql,Kn.intensity=Xl,Di.uFlash.value=0;return}zt.on=!0,tm.value=performance.now()/1e3%600,go.setFromMatrixPosition(tn.matrixWorld),zt.pool.visible=!0,zt.pool.scale.set(e.w,e.h,1),zt.pool.position.set(e.x+e.w/2,.1,e.y+e.h/2);let t=1-i.Z/go.y;i.spots.forEach((n,s)=>{let r=zt.spots[s],a=zt.beams[s],o=zt.glows[s],[l,c,u]=n.col;Ls.set(n.x,0,n.y).sub(go).multiplyScalar(t).add(go),r.position.copy(Ls),r.target.position.set(n.ax,0,n.ay),r.angle=n.ang,r.penumbra=.5,r.color.setRGB(l,c,u,He),r.intensity=n.k*i.model,r.updateMatrixWorld(),r.target.updateMatrixWorld(),or.copy(r.target.position).sub(Ls);let h=or.length();or.divideScalar(h),Di.uPos.value[s].copy(Ls),Di.uDir.value[s].copy(or),Di.uCos.value[s].set(Math.cos(n.ang),Math.cos(n.ang*.62)),Di.uCol.value[s].set(l,c,u).multiplyScalar(n.k*i.pool);let f=h*1.6,d=Math.tan(n.ang)*f;a.visible=n.k>.01,a.position.copy(Ls),a.quaternion.setFromUnitVectors(vx,or),a.scale.set(d,f,d),a.material.uniforms.uCol.value.set(l,c,u),a.material.uniforms.uK.value=n.k*i.haze,o.visible=n.k>.01,o.position.copy(Ls),o.scale.setScalar(i.flare*(.55+.6*n.k)),o.material.color.setRGB(.55+.45*l,.55+.45*c,.55+.45*u).multiplyScalar(Math.min(1,.25+.75*n.k))});for(let n=Fi;n<gx;n++){let s=i.glows&&i.glows[n-Fi],r=zt.glows[n];r.visible=!!s&&s.k>.01,r.visible&&(r.position.set(s.x,s.z||1,s.y),r.scale.setScalar(s.r),r.material.color.setRGB(s.col[0],s.col[1],s.col[2]).multiplyScalar(s.k))}Di.uFlash.value=i.flash*.2,ft.intensity=ql*i.sun,Kn.intensity=Xl*i.sun+i.flash*.9}async function yx(i,e={}){if(!Ve||!st)throw new Error("the 3D arena has not started");let t=window.LFArenaKit,n=t?t.QUALITY[e.quality||t.quality()]:null;zp=null;try{await st.set(i,{W:e.W||400,H:e.H||st.H,quality:n,assets:window.LFArenaAssets&&LFArenaAssets.assets||{}})}catch(r){throw zp=String(r&&r.message||r),im(),r}let s=nr({hemi:Kn,sun:ft,scene:_t,renderer:Ve,LIT:Xt},i.lighting,Za);ql=s.sun,Xl=s.hemi,bo.copy(Kn.color),xo.copy(ft.color),st.group.visible=!0,st.bake.visible=!1,ci=!0;try{st.live.traverse(r=>{r.frustumCulled=!1}),await Ve.compileAsync(st.group,tn,_t),st.live.traverse(r=>{r.frustumCulled=!r.isPoints&&r.name!=="pools"&&!(r.parent&&r.parent.userData.asset)})}catch{}e.W&&e.H&&(Xt.board.value.set(e.W,e.H),em(sm(e.W,e.H)));try{nm()}catch{}return rm()}var ui={map:{value:null},mat:{value:new Je},on:{value:0},size:{value:new Ue(2048,2048)}},po=null,tx=-1,Ns=[],qp=new Float32Array(7),nT=`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`,iT=`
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
`,nx=new WeakSet;function sT(i){if(!i||!i.isMeshStandardMaterial||nx.has(i))return i;nx.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfRS:ui.map,uLfRSM:ui.mat,uLfRSOn:ui.on,uLfRSSize:ui.size}),n.vertexShader=`uniform mat4 uLfRSM; varying vec4 vLfS;
`+n.vertexShader.replace("#include <shadowmap_vertex>",nT+"#include <shadowmap_vertex>"),n.fragmentShader=iT+n.fragmentShader.replace("#include <lights_fragment_begin>",`float lfRS = lfRoomShadow();
`+mt.lights_fragment_begin.replace("? getShadow( spotShadowMap[ i ]","? lfRS * getShadow( spotShadowMap[ i ]"))},i.customProgramCacheKey=()=>t+"|roomshade",i}var rT={[kn]:Kt,[Kt]:kn,[Ot]:Ot},kp={};function ix(i,e){let t=i.side+"|"+i.shadowSide+"|"+e;return kp[t]||(kp[t]=e?new yt({colorWrite:!1,side:i.shadowSide!=null?i.shadowSide:rT[i.side]}):Object.assign(new yt({colorWrite:!1,depthWrite:!1,side:i.side}),{shadowSide:i.shadowSide})),kp[t]}function aT(){st.version!==tx&&(tx=st.version,Ns=[],qp.fill(NaN),st.live.traverse(i=>{if(!(!i.isMesh||!i.castShadow)){for(let e=i;e;e=e.parent)if(e.userData.moves)return;Ns.push(i),i.castShadow=!1}}))}function _x(i,e,t){let n=[],s=[];for(let a of _t.children)a!==st.group&&a!==t&&!a.isLight&&a!==ft.target&&a.visible&&(n.push(a),a.visible=!1);st.bake.visible&&(n.push(st.bake),st.bake.visible=!1);let r=new Set(Ns);st.live.traverse(a=>{(a.isMesh||a.isPoints||a.isSprite)&&a.visible&&!r.has(a)&&(n.push(a),a.visible=!1)});for(let a of Ns)s.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(o=>ix(o,e)):ix(a.material,e);try{i()}finally{for(let a of n)a.visible=!0;for(let[a,o]of s)a.material=o}}function nm(){if(aT(),!Ns.length||!ft.castShadow){ui.on.value=0;return}ft.shadow.updateMatrices(ft);let i=ft.position,e=ft.target.position,t=[i.x,i.y,i.z,e.x,e.y,e.z,ft.angle];if(t.every((o,l)=>Math.abs(o-qp[l])<.001))return;qp.set(t);let n=ft.shadow.mapSize.x;if(!po||po.width!==n){po&&po.dispose();let o=new pi(n,n,$n);o.format=Si,o.compareFunction=Sl,o.minFilter=o.magFilter=gt,po=new pn(n,n,{depthTexture:o}),ui.map.value=o,ui.size.value.set(n,n)}ui.mat.value.copy(ft.shadow.matrix);let s=Ve.getRenderTarget(),r=Ve.shadowMap.autoUpdate,a=st.live.visible;Ve.shadowMap.autoUpdate=!1,st.live.visible=!0,Fs(!1);try{_x(()=>{Ve.setRenderTarget(po),Ve.clear(),Ve.render(_t,ft.shadow.camera)},!0)}finally{Ve.setRenderTarget(s),Ve.shadowMap.autoUpdate=r,st.live.visible=a}ui.on.value=1}var ht={tex:null,rt:null,mesh:null,key:new Float64Array(40).fill(NaN),prev:new Float64Array(40).fill(NaN),cur:new Float64Array(40),on:!1,n:0,hid:[],ok:!0};function oT(){let i=new pt;i.setAttribute("position",new je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new xt({uniforms:{uC:{value:null},uD:{value:null}},depthTest:!0,depthWrite:!0,depthFunc:ga,blending:ws,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uC; uniform sampler2D uD;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }`});return ht.mesh=new fe(i,e),ht.mesh.frustumCulled=!1,ht.mesh.renderOrder=-1e9,ht.mesh.visible=!1,ht.mesh.name="room:still",ht.mesh}var lT=i=>{for(let e=i;e;e=e.parent)if(e.userData.moves)return!0;return!1};function Fs(i){if(ht.on!==i)if(ht.on=i,ht.mesh.visible=i,i){ht.hid=[];for(let e of st.live.children)e.visible&&!lT(e)&&(e.visible=!1,ht.hid.push(e))}else{for(let e of ht.hid)e.visible=!0;ht.hid=[]}}function cT(i,e,t){if(!i||!ci||!ht.ok)return Fs(!1);let n=ht.cur,s=ft.position,r=ft.target.position;n.set(tn.projectionMatrix.elements,0),n.set(tn.matrixWorldInverse.elements,16),n[32]=e,n[33]=t,n[34]=st.version,n[35]=ft.castShadow?1:0,n[36]=s.x+3*s.y+7*s.z,n[37]=r.x+3*r.y+7*r.z,n[38]=ft.angle,n[39]=Ve.toneMappingExposure;let a=(o,l)=>{for(let c=0;c<40;c++)if(!(Math.abs(o[c]-l[c])<1e-6))return!1;return!0};if(!a(n,ht.key)){let o=a(n,ht.prev);if(ht.prev.set(n),!o)return Fs(!1);try{hT(e,t),ht.key.set(n)}catch(l){return ht.ok=!1,console.warn("[arena] the room is drawn live:",l),Fs(!1)}}Fs(!0)}function uT(){!Ve||jp.isOpen()||(Fs(!1),ht.key.fill(NaN),ht.prev.fill(NaN),ht.tex&&(ht.tex.dispose(),ht.rt.depthTexture.dispose(),ht.rt.dispose(),ht.tex=ht.rt=null,ht.mesh.material.uniforms.uC.value=ht.mesh.material.uniforms.uD.value=null),Ve.setRenderTarget(null),Ve.setSize(1,1,!1),Ve.clear(),Ve.getContext().flush())}function hT(i,e){(!ht.tex||ht.tex.image.width!==i||ht.tex.image.height!==e)&&(ht.tex&&ht.tex.dispose(),ht.rt&&ht.rt.dispose(),ht.tex=new Jo(i,e),ht.rt=new pn(i,e,{format:Ga,depthTexture:new pi(i,e,$n)}),ht.mesh.material.uniforms.uC.value=ht.tex,ht.mesh.material.uniforms.uD.value=ht.rt.depthTexture),Fs(!1);let t=_t.children.map(r=>[r,r.visible]),n=[],s=Li.intensity;for(let r of _t.children)r!==st.group&&!r.isLight&&r!==ft.target&&(r.visible=!1);st.live.traverse(r=>{r!==st.live&&r.visible&&r.userData.moves&&(n.push(r),r.visible=!1)}),Li.intensity=0;try{Ve.setRenderTarget(null),Ve.render(_t,tn),Ve.copyFramebufferToTexture(ht.tex),Ve.setRenderTarget(ht.rt),Ve.render(_t,tn)}finally{Ve.setRenderTarget(null),Li.intensity=s;for(let[r,a]of t)r.visible=a;for(let r of n)r.visible=!0}ht.n++}function fT(i){if(!st||!st.spec)return;if(!i)return im();let e=nr({hemi:Kn,sun:ft,scene:_t,renderer:Ve,LIT:Xt},st.spec.lighting,Za);ql=e.sun,Xl=e.hemi,bo.copy(Kn.color),xo.copy(ft.color),st.group.visible=!0,st.bake.visible=!1,ci=!0}function im(){if(!st)return;st.group.visible=!1,ci=!1;let i=nr({hemi:Kn,sun:ft,scene:_t,renderer:Ve,LIT:Xt},null,Za);ql=i.sun,Xl=i.hemi,bo.copy(Kn.color),xo.copy(ft.color)}function sm(i,e){return{x:-120,y:-230,w:i+240,h:e+330}}var ts=null;function dT(i){if(!ci)return null;let{W:e,H:t}=i,n=i.k||2,s=Math.max(16,Math.round(e*n)),r=Math.max(16,Math.round(t*n));Math.abs(st.H-t)>.01&&st.resize(t),Fs(!1),i.lamp&&Xt.lamp.value.set(i.lamp[0],i.lamp[2],i.lamp[1]),Xt.board.value.set(e,t),em(sm(e,t)),ts=ts||new On(-1,1,1,-1,1,3e3),Object.assign(ts,{left:-e/2,right:e/2,top:t/2,bottom:-t/2}),ts.updateProjectionMatrix(),ts.position.set(e/2,1500,t/2),ts.up.set(0,0,-1),ts.lookAt(e/2,0,t/2),ts.updateMatrixWorld();let a=i.eye||(p=>p&&[p.eye.x,p.eye.y,p.eye.z])(window.LFArenaKit&&LFArenaKit.camFor(t));a&&vh.value.set(a[0],a[2],a[1]),nm();let o=_t.children.map(p=>[p,p.visible]);for(let p of _t.children)p!==st.group&&!p.isLight&&p!==ft.target&&(p.visible=!1);st.live.visible=!1,st.bake.visible=!0;let l=Ve.domElement,c=l.width,u=l.height,h=document.createElement("canvas"),f=Ve.autoClear,d=en.position.clone(),g=en.scale.clone(),b=ui.on.value;h.width=s,h.height=r,ui.on.value=0;try{if(Ve.setSize(s,r,!1),Ve.render(_t,ts),Ns.length&&ft.castShadow){st.live.visible=!0,en.visible=!0,en.scale.set(e,t,1),en.position.set(e/2,.05,t/2);for(let p of Ns)p.castShadow=!0;Ve.autoClear=!1;try{_x(()=>Ve.render(_t,ts),!1,en)}finally{for(let p of Ns)p.castShadow=!1}}h.getContext("2d").drawImage(l,0,0)}finally{Ve.autoClear=f,Ve.setSize(c,u,!1),ui.on.value=b,en.position.copy(d),en.scale.copy(g);for(let[p,m]of o)p.visible=m;st.live.visible=!0,st.bake.visible=!1,st.rest()}return h}function rm(){return st?{on:ci,id:st.spec&&st.spec.id,H:st.H,stats:st.stats(),painted:st.painted,ground:st.ground,around:st.around,errors:st.errors.slice(),err:zp,made:st.made.map(i=>i.kind+":"+(i.obj.name||"")),shadows:{baked:Ns.length,live:(()=>{let i=0;return st.live.traverse(e=>{e.isMesh&&e.castShadow&&i++}),i})(),map:ui.on.value===1},still:{on:ht.on,drawn:ht.n,live:st.live.children.filter(i=>i.visible).length},light:ci?{sun:+ft.intensity.toFixed(2),hemi:+Kn.intensity.toFixed(2),exposure:Ve.toneMappingExposure,sunK:Xt.k.value}:null}:null}function Mx(i){if(!Yr||jp.isOpen()&&!i.lab)return!1;let[e,t]=i.px,n=Ve.domElement;if((n.width!==e||n.height!==t)&&Ve.setSize(e,t,!1),i.aim?i.aim(tn):KA(i.cam),vh.value.setFromMatrixPosition(tn.matrixWorld),i.light){let a=i.light;Xt.lamp.value.set(a.lamp[0],a.lamp[2],a.lamp[1]),Xt.board.value.set(a.board[0],a.board[1])}if(ci&&i.light){let a=i.light.board;Math.abs(st.H-a[1])>.01&&st.resize(a[1])}if(em(ci&&i.light?sm(i.light.board[0],i.light.board[1]):i.floor),i.mood){let a=i.mood;mo.setRGB(a[0],a[1],a[2],He),Kn.color.copy(bo).lerp(mo,a[3]),ft.color.copy(xo).lerp(mo,a[3]*.6),Lp=!0}else Lp&&(Kn.color.copy(bo),ft.color.copy(xo),Lp=!1);if(tT(i.club,i.floor),i.blast){let a=i.blast;Li.position.set(a[0],a[2],a[1]),Li.intensity=a[3],Li.distance=a[4],a[5]?Li.color.setRGB(a[5][0],a[5][1],a[5][2]):Li.color.setHex(16756838)}else Li.intensity=0;for(Ph=performance.now(),jl.value=Ph/1e3,mx.value.set(e,t,0),px.value=1.4*(n.clientWidth?e/n.clientWidth:1);Gp.length;)Gp.shift()();let s=ci&&i.light?{x:0,y:0,w:i.light.board[0],h:i.light.board[1]}:i.floor;if(Ds.scale.set(s.w,s.h,1),Ds.position.set(s.x+s.w/2,0,s.y+s.h/2),en.scale.set(s.w,s.h,1),en.position.set(s.x+s.w/2,.05,s.y+s.h/2),ci){let a=Ph/1e3,o=Dp?Math.min(.1,a-Dp):0;Dp=a,st.update(a,o,t/2),nm()}if(ci?cT(i.still,e,t):Fs(!1),ht.on){let a=i.floor;en.scale.set(a.w,a.h,1),en.position.set(a.x+a.w/2,.05,a.y+a.h/2)}let r=li.stamp=(li.stamp||0)+1;Jp.set(i.things);for(let a of i.things){let o=li.get(a.key);if(o&&o.name!==a.m&&(_t.remove(o.hold),o=null),!o){if(o=Nh(a.m),!o)continue;li.set(a.key,o)}if(o.seen=r,o.hold.visible=!0,o.made){o.made.pose?o.made.pose(o,a):(o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(0,-(a.yaw||0),0),o.hold.scale.setScalar(a.s||1));continue}o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(a.pitch||0,-(a.yaw||0),-(a.roll||0),"YXZ"),a.sc?o.hold.scale.set(a.sc[0],a.sc[1],a.sc[2]):o.hold.scale.setScalar(a.s||1),Lh[a.m]&&Lh[a.m](o,a.pose||{},a);let l=a.seamCol||Dh[a.m]||Dh.crawler;for(let c of o.mats){c.m.color.copy(c.color),a.tint&&a.tint[3]>0&&c.m.color.lerp(mo.setRGB(a.tint[0],a.tint[1],a.tint[2],He),a.tint[3]),c.emissive&&(c.m.emissive.copy(c.emissive),a.glow&&c.m.emissive.add(mo.setRGB(a.glow[0],a.glow[1],a.glow[2],He))),c.m.emissiveIntensity=c.ei*(a.light==null?1:a.light)*(c.o.userData.lk==null?1:c.o.userData.lk),c.m.userData.eat&&Qg(c.m.userData.eat,a,tb()),c.m.userData.seam&&c.m.userData.seam.value.setRGB(l[0],l[1],l[2],He).multiplyScalar(a.seam==null?.55:a.seam);let u=a.alpha==null?1:a.alpha,h=c.tr||u<1;h!==c.m.transparent&&(c.m.transparent=h,c.m.needsUpdate=!0),c.m.opacity=c.op*u}}for(let[a,o]of li)o.seen!==r&&(_t.remove(o.hold),li.delete(a));return Jr&&(rx=Jr.draw(i.fx,i.floor)),Ve.render(_t,tn),!0}var mo=new Be;function pT(i,e,t=0){let n=new R(i,t,e).project(tn),s=Ve.domElement;return{x:(n.x+1)/2*s.width,y:(1-n.y)/2*s.height}}function mT(i){let e=ns[i];return e?e.size:[1,1,1]}function gT(i){return!!(ns[i]||Ni[i])}var wx=new R,bT=new R,Sx=new R;function xT(i){let e=li.get(i),t=e&&ns[e.name];if(!t||!t.top)return null;e.hold.updateMatrixWorld(!0);let n=wx.copy(t.top).applyMatrix4(e.root.matrixWorld),s=bT.setFromMatrixPosition(e.hold.matrixWorld),r=Sx.setFromMatrixPosition(tn.matrixWorld).sub(s).normalize(),a=n.x,o=n.z,l=n.y;return n.sub(s).normalize().dot(r)>-.15?{x:a,y:o,z:l}:null}function vT(i){let e=li.get(i),t=e&&e.cannon;return!t||!t.build?null:(e.hold.updateMatrixWorld(!0),{building:t.build.visible,whole:t.whole.visible,parts:t.parts.map((n,s)=>{let r=wx.setFromMatrixPosition(n.matrixWorld);return{name:Is[s],x:r.x,y:r.z,z:r.y,lk:n.children[0].userData.lk}})})}var oi=new R;function yT(i){let e=li.get(i),t=e&&e.cs;if(!t)return null;e.hold.updateMatrixWorld(!0);let n=Vp.copy(e.root.matrixWorld).multiply(Xp),s=a=>(oi.copy(a).applyMatrix4(n),[oi.x,oi.z,oi.y]),r=e.mats.find(a=>a.m.userData.fill);return{feet:t.foot.map(s),tips:t.tips.map(s),down:t.down.slice(),walking:t.w,air:t.air,fill:r?r.m.userData.fill.value:null,yaw:t.yaw,sac:t.sac,bands:Kl.crawler.plates.map(a=>{let o=e.bones[a.bone];return o?(o.bone.updateMatrixWorld(!0),oi.setFromMatrixPosition(o.bone.matrixWorld),[oi.x,oi.z,oi.y]):null})}}function _T(i){let e=li.get(i),t=e&&e.cs;if(!t||t.fx==null)return null;let n=e.hold.position,s=oi.set(0,12,-66).applyQuaternion(e.hold.quaternion).multiplyScalar(t.s).add(n);return{x:n.x,y:n.z,z:n.y,yaw:t.yaw,pitch:t.pit,roll:t.rol,ground:t.ground,up:t.up,jaw:[s.x,s.z,s.y],speed:Math.hypot(t.fxV||0,t.fyV||0)}}var Ps=null,ai=null,jr=null,sx={},MT=new Je().makeScale(1e-4,1e-4,1e-4),wT=new Je;function ST(i){Ps||(Ps=new on,Ps.environment=Bp,Ps.environmentIntensity=_t.environmentIntensity,Ps.add(new js(15923199,9076856,.72)),jr=new Ti(16774890,2.3,0,1,0,0),Ps.add(jr,jr.target),ai=new On(-1,1,1,-1,1,5e3));let e=sx[i.m]||(sx[i.m]=Nh(i.m,!1));if(e.hold.parent!==Ps&&Ps.add(e.hold),e.cs=null,Lh[i.m]&&Lh[i.m](e,Object.assign({snap:!0,time:0},i.pose||{}),null),i.m==="crawler"&&i.part&&i.part!=="all"){let m=_=>_==="sac"||/^P\d$/.test(_),v=Kl.crawler.ped;for(let _ of Object.keys(e.bones))_!=="root"&&m(_)!==(i.part==="abd")&&lx(e.bones,_,Br(wT.copy(MT),v))}for(let m of e.mats)m.m.userData.seam&&m.m.userData.seam.value.setRGB(...Dh[i.m]||Dh.crawler,He).multiplyScalar(i.seam==null?.55:i.seam),m.m.userData.fill&&i.fill!=null&&(m.m.userData.fill.value=i.fill);let t=(i.el==null?50:i.el)*Math.PI/180,n=(i.az||0)*Math.PI/180,s=i.at||[0,0,0],r=(m,v,_)=>new R(m,_,-v),a=r(...s),o=r(Math.sin(n)*Math.cos(t),-Math.cos(n)*Math.cos(t),Math.sin(t)),[l,c]=i.px,u=i.span||160;ai.left=-u/2,ai.right=u/2,ai.top=u*c/l/2,ai.bottom=-u*c/l/2,ai.position.copy(a).addScaledVector(o,1500),ai.up.set(0,1,0),ai.lookAt(a),ai.updateProjectionMatrix(),ai.updateMatrixWorld();let h=new R().setFromMatrixColumn(ai.matrixWorld,0);jr.position.copy(a).addScaledVector(h,-700).addScaledVector(new R(0,1,0),1100).addScaledVector(o,350),jr.target.position.copy(a),jr.updateMatrixWorld(),jr.target.updateMatrixWorld();let f=Ve.domElement,d=[f.width,f.height],g=Ve.getClearAlpha();Ve.setSize(l,c,!1),Ve.setClearColor(0,0),e.hold.updateMatrixWorld(!0),Ve.render(Ps,ai);let b=document.createElement("canvas");return b.width=l,b.height=c,b.getContext("2d").drawImage(f,0,0),Ve.setSize(d[0],d[1],!1),Ve.setClearColor(0,g),{cv:b,where:(m,v,_)=>{let x=r(m,v,_).project(ai);return[(x.x+1)/2*l,(1-x.y)/2*c]}}}function AT(){return{ready:Yr,warmed:ox,floorPic:!!(Ds&&Ds.material.map),error:Ih&&String(Ih),models:Object.keys(ns),live:li.size,calls:Ve?Ve.info.render.calls:0,programs:Ve&&Ve.info.programs?Ve.info.programs.length:0,tris:Ve?Ve.info.render.triangles:0,things:[...li.values()].map(i=>i.name),fx:rx,fxHalf:Jr?Jr.half:null,club:zt.on?zt.spots.map(i=>+i.intensity.toFixed(2)):null,room:rm()}}var TT=Rb({b64:Fh,rubber:()=>Qp(new ut({vertexColors:!0,roughness:.34}))});window.LFArena3D={cases:TT,kit:Fb({b64:Fh}),labPicture:Cb,start:H2,add:W2,draw:Mx,nap:uT,project:pT,info:AT,size:mT,tip:xT,has:gT,lightMask:ZA,parts:vT,legs:yT,seen:_T,ground:(i,e)=>Jp.at(i,e),bits:oA,portrait:ST,rig:i=>Kl[i]||null,cannonParts:Is,figure:PA,wear:DA,fx:!0,lab:jp,room:{set:yx,show:fT,clear:im,bake:dT,info:rm,get on(){return ci},get built(){return!!(st&&st.spec)},get dbg(){return{ROOM:st,scene:_t,hemi:Kn,sun:ft,R:Ve,LIT:Xt}}},get ready(){return Yr},get error(){return Ih},get sunK(){return Xt.k.value},set sunK(i){Xt.k.value=i},set lite(i){Wp=!!i},get lite(){return!!(Ht&&Ht.lite)&&Wp},set shadows(i){ft&&(ft.castShadow=!!i)},get shadows(){return!!(ft&&ft.castShadow)},set still(i){ht.ok=!!i},get still(){return ht.ok}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
