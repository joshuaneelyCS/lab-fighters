/* Bad Chemistry's 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js 0.187.0 (MIT, notice at the end). Don't edit: rebuild. */
(()=>{var o0=0,Af=1,l0=2;var Tf=0,Er=1,c0=2,Da=3,Un=0,jt=1,Ot=2,_s=0,Fa=1,Ms=2,Ef=3,Rf=4,gn=5;var Yt=100,h0=101,u0=102,f0=103,d0=104,Rr=200,kt=201,p0=202,m0=203,Cf=204,fn=205,g0=206,b0=207,x0=208,v0=209,y0=210,_0=211,M0=212,w0=213,S0=214,Rc=0,da=1,Cc=2,pa=3,Pc=4,Ic=5,Lc=6,Dc=7,sh=0,A0=1,T0=2,ni=0,Pf=1,If=2,Lf=3,Df=4,Ff=5,Nf=6,zi=7,ff="attached",E0="detached",Uf=300,Cr=301,Na=302,rh=303,ah=304,Tn=1e3,on=1001,ma=1002,tn=1003,oh=1004;var Pr=1005;var xt=1006,Ua=1007;var dn=1008;var On=1009,Of=1010,kf=1011,Oa=1012,lh=1013,Jn=1014,ii=1015,Cn=1016,ch=1017,hh=1018,Ir=1020,Bf=35902,zf=35899,Gf=1021,Vf=1022,Zn=1023,Mi=1026,ws=1027,ka=1028,uh=1029,Xs=1030,fh=1031;var dh=1033,dl=33776,pl=33777,ml=33778,gl=33779,ph=35840,mh=35841,gh=35842,bh=35843,xh=36196,vh=37492,yh=37496,_h=37488,Mh=37489,bl=37490,wh=37491,Sh=37808,Ah=37809,Th=37810,Eh=37811,Rh=37812,Ch=37813,Ph=37814,Ih=37815,Lh=37816,Dh=37817,Fh=37818,Nh=37819,Uh=37820,Oh=37821,kh=36492,Bh=36494,zh=36495,Gh=36283,Vh=36284,xl=36285,Hh=36286,Wh=2200,qh=2201,R0=2202,gr=2300,br=2301,Tc=2302,df=2303,fr=2400,dr=2401,No=2402,Xh=2500,C0=2501,Hf=0,vl=1,Ba=2,P0=3200,Wf=3201;var yl=0,I0=1,Jt="",qe="srgb",Vn="srgb-linear",Uo="linear",Ut="srgb";var Ec=7680;var L0=519,D0=512,F0=513,N0=514,_l=515,U0=516,O0=517,qf=518,Xf=519,jf=35044,Ss=35048;var Kf="300 es",hi=2e3,ga=2001;function Rx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=ba("canvas");return i.style.display="block",i}var dm={},xa=null;function Oo(...i){let e="THREE."+i.shift();xa?xa("log",e,...i):console.log(e,...i)}function B0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=B0(i);let e="THREE."+i.shift();if(xa)xa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=B0(i);let e="THREE."+i.shift();if(xa)xa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mr(...i){let e=i.join(" ");e in dm||(dm[e]=!0,at(...i))}function z0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var G0={[Rc]:Rc,[Cc]:Lc,[Pc]:Pc,[pa]:Ic,[da]:da,[Lc]:Cc,[Dc]:Dc,[Ic]:pa},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pm=1234567,Io=Math.PI/180,xr=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Yf(i,e){return(i%e+e)%e}function Px(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ix(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function Lx(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function Dx(i,e=1){return e-Math.abs(Yf(i,e*2)-e)}function Fx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ux(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ox(i,e){return i+Math.random()*(e-i)}function kx(i){return i*(.5-Math.random())}function Bx(i){i!==void 0&&(pm=i);let e=pm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zx(i){return i*Io}function Gx(i){return i*xr}function Vx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $f(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kh={DEG2RAD:Io,RAD2DEG:xr,generateUUID:Ai,clamp:_t,euclideanModulo:Yf,mapLinear:Px,inverseLerp:Ix,lerp:Lo,damp:Lx,pingpong:Dx,smoothstep:Fx,smootherstep:Nx,randInt:Ux,randFloat:Ox,randFloatSpread:kx,seededRandom:Bx,degToRad:zx,radToDeg:Gx,isPowerOfTwo:Vx,ceilPowerOfTwo:Hx,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:Wx,normalize:$f,denormalize:Zf},sd=class sd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sd.prototype.isVector2=!0;var Ue=sd,Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*b;g<0&&(f=-f,d=-d,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);m=Math.sin(m*v)/_,o=Math.sin(o*v)/_,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rd=class rd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rd.prototype.isVector3=!0;var R=rd,Ou=new R,mm=new Pt,ad=class ad{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],b=s[0],g=s[3],m=s[6],v=s[1],_=s[4],x=s[7],w=s[2],S=s[5],y=s[8];return r[0]=a*b+o*v+l*w,r[3]=a*g+o*_+l*S,r[6]=a*m+o*x+l*y,r[1]=c*b+h*v+u*w,r[4]=c*g+h*_+u*S,r[7]=c*m+h*x+u*y,r[2]=f*b+d*v+p*w,r[5]=f*g+d*_+p*S,r[8]=f*m+d*x+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ad.prototype.isMatrix3=!0;var pt=ad,ku=new pt,gm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jt?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:e,whitePoint:n,transfer:Uo,toXYZ:gm,fromXYZ:bm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:gm,fromXYZ:bm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var St=qx();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,Fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kr===void 0&&(Kr=ba("canvas")),Kr.width=e.width,Kr.height=e.height;let s=Kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xx=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bu(s[a].image)):r.push(Bu(s[a]))}else r=Bu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var jx=0,zu=new R,Wt=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=xt,a=dn,o=Zn,l=On,c=i.DEFAULT_ANISOTROPY,h=Jt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Ai(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Uf;Wt.DEFAULT_ANISOTROPY=1;var od=class od{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,w=(m+1)/2,S=(h+f)/4,y=(u+b)/4,M=(p+g)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=y/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;var ot=od,Nc=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ih=class ih{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,b,g)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ih().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f+b*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kx,e,Yx)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ns.crossVectors(n,Qn),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ns.crossVectors(n,Qn)),Ns.normalize(),Jl.crossVectors(Qn,Ns),s[0]=Ns.x,s[4]=Jl.x,s[8]=Qn.x,s[1]=Ns.y,s[5]=Jl.y,s[9]=Qn.y,s[2]=Ns.z,s[6]=Jl.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],b=n[6],g=n[10],m=n[14],v=n[3],_=n[7],x=n[11],w=n[15],S=s[0],y=s[4],M=s[8],I=s[12],A=s[1],L=s[5],N=s[9],F=s[13],E=s[2],U=s[6],K=s[10],z=s[14],X=s[3],V=s[7],G=s[11],ne=s[15];return r[0]=a*S+o*A+l*E+c*X,r[4]=a*y+o*L+l*U+c*V,r[8]=a*M+o*N+l*K+c*G,r[12]=a*I+o*F+l*z+c*ne,r[1]=h*S+u*A+f*E+d*X,r[5]=h*y+u*L+f*U+d*V,r[9]=h*M+u*N+f*K+d*G,r[13]=h*I+u*F+f*z+d*ne,r[2]=p*S+b*A+g*E+m*X,r[6]=p*y+b*L+g*U+m*V,r[10]=p*M+b*N+g*K+m*G,r[14]=p*I+b*F+g*z+m*ne,r[3]=v*S+_*A+x*E+w*X,r[7]=v*y+_*L+x*U+w*V,r[11]=v*M+_*N+x*K+w*G,r[15]=v*I+_*F+x*z+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],b=e[7],g=e[11],m=e[15],v=l*d-c*f,_=o*d-c*u,x=o*f-l*u,w=a*d-c*h,S=a*f-l*h,y=a*u-o*h;return t*(b*v-g*_+m*x)-n*(p*v-g*w+m*S)+s*(p*_-b*w+m*y)-r*(p*x-b*S+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],b=e[13],g=e[14],m=e[15],v=t*o-n*a,_=t*l-s*a,x=t*c-r*a,w=n*l-s*o,S=n*c-r*o,y=s*c-r*l,M=h*b-u*p,I=h*g-f*p,A=h*m-d*p,L=u*g-f*b,N=u*m-d*b,F=f*m-d*g,E=v*F-_*N+x*L+w*A-S*I+y*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/E;return e[0]=(o*F-l*N+c*L)*U,e[1]=(s*N-n*F-r*L)*U,e[2]=(b*y-g*S+m*w)*U,e[3]=(f*S-u*y-d*w)*U,e[4]=(l*A-a*F-c*I)*U,e[5]=(t*F-s*A+r*I)*U,e[6]=(g*x-p*y-m*_)*U,e[7]=(h*y-f*x+d*_)*U,e[8]=(a*N-o*A+c*M)*U,e[9]=(n*A-t*N-r*M)*U,e[10]=(p*S-b*x+m*v)*U,e[11]=(u*x-h*S-d*v)*U,e[12]=(o*I-a*L-l*M)*U,e[13]=(t*L-n*I+s*M)*U,e[14]=(b*_-p*w-g*v)*U,e[15]=(h*w-u*_+f*v)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,b=a*h,g=a*u,m=o*u,v=l*c,_=l*h,x=l*u,w=n.x,S=n.y,y=n.z;return s[0]=(1-(b+m))*w,s[1]=(d+x)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+_)*y,s[9]=(g-v)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ga)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===hi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===ga)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ih.prototype.isMatrix4=!0;var $e=ih,Yr=new R,xi=new $e,Kx=new R(0,0,0),Yx=new R(1,1,1),Ns=new R,Jl=new R,Qn=new R,xm=new $e,vm=new Pt,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vm.setFromEuler(this),this.setFromQuaternion(vm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jx=0,ym=new R,Jr=new Pt,is=new $e,Zl=new R,xo=new R,Zx=new R,$x=new Pt,_m=new R(1,0,0),Mm=new R(0,1,0),wm=new R(0,0,1),Sm={type:"added"},Qx={type:"removed"},Zr={type:"childadded",child:null},Gu={type:"childremoved",child:null},Rt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new un,n=new Pt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new pt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(Mm,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,t){return ym.copy(e).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(Mm,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zl.copy(e):Zl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(xo,Zl,this.up):is.lookAt(Zl,xo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(is),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sm),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qx),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sm),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,Zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,$x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new R(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var it=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ev={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Yf(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vu(a,r,e+1/3),this.g=Vu(a,r,e),this.b=Vu(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=qe){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=V0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return St.workingToColorSpace(Fn.copy(this),e),Math.round(_t(Fn.r*255,0,255))*65536+Math.round(_t(Fn.g*255,0,255))*256+Math.round(_t(Fn.b*255,0,255))}getHexString(e=qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=qe){St.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL($l);let n=Lo(Us.h,$l.h,t),s=Lo(Us.s,$l.s,t),r=Lo(Us.l,$l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ge;Ge.NAMES=V0;var sn=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new R,ss=new R,Hu=new R,rs=new R,$r=new R,Qr=new R,Am=new R,Wu=new R,qu=new R,Xu=new R,ju=new ot,Ku=new ot,Yu=new ot,cs=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),ss.subVectors(n,t),Hu.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(ss),l=vi.dot(Hu),c=ss.dot(ss),h=ss.dot(Hu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ju.setScalar(0),Ku.setScalar(0),Yu.setScalar(0),ju.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,n),Yu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ju,r.x),a.addScaledVector(Ku,r.y),a.addScaledVector(Yu,r.z),a}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),ss.subVectors(e,t),vi.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),vi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$r.subVectors(s,n),Qr.subVectors(r,n),Wu.subVectors(e,n);let l=$r.dot(Wu),c=Qr.dot(Wu);if(l<=0&&c<=0)return t.copy(n);qu.subVectors(e,s);let h=$r.dot(qu),u=Qr.dot(qu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector($r,a);Xu.subVectors(e,r);let d=$r.dot(Xu),p=Qr.dot(Xu);if(p>=0&&d<=p)return t.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Qr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Am.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Am,o);let m=1/(g+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector($r,a).addScaledVector(Qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vo),ec.subVectors(this.max,vo),ea.subVectors(e.a,vo),ta.subVectors(e.b,vo),na.subVectors(e.c,vo),Os.subVectors(ta,ea),ks.subVectors(na,ta),lr.subVectors(ea,na);let t=[0,-Os.z,Os.y,0,-ks.z,ks.y,0,-lr.z,lr.y,Os.z,0,-Os.x,ks.z,0,-ks.x,lr.z,0,-lr.x,-Os.y,Os.x,0,-ks.y,ks.x,0,-lr.y,lr.x,0];return!Ju(t,ea,ta,na,ec)||(t=[1,0,0,0,1,0,0,0,1],!Ju(t,ea,ta,na,ec))?!1:(tc.crossVectors(Os,ks),t=[tc.x,tc.y,tc.z],Ju(t,ea,ta,na,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new R,new R,new R,new R,new R,new R,new R,new R],yi=new R,Ql=new pn,ea=new R,ta=new R,na=new R,Os=new R,ks=new R,lr=new R,vo=new R,ec=new R,tc=new R,cr=new R;function Ju(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cr.fromArray(i,r);let o=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hs=tv();function tv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function nv(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),hs.floatView[0]=i;let e=hs.uint32View[0],t=e>>23&511;return hs.baseTable[t]+((e&8388607)>>hs.shiftTable[t])}function iv(i){let e=i>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[e]+(i&1023)]+hs.exponentTable[e],hs.floatView[0]}var ya=class{static toHalfFloat(e){return nv(e)}static fromHalfFloat(e){return iv(e)}},cn=new R,nc=new Ue,sv=0,Je=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jf,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.array)}};var zo=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},rv=new pn,yo=new R,Zu=new R,jn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Zu)),this.expandByPoint(yo.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},av=0,ci=new $e,$u=new Rt,ia=new R,ei=new pn,_o=new pn,Mn=new R,dt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?Go:zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return $u.lookAt(e),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(ei.min,_o.min),ei.expandByPoint(Mn),Mn.addVectors(ei.max,_o.max),ei.expandByPoint(Mn)):(ei.expandByPoint(_o.min),ei.expandByPoint(_o.max))}ei.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),Mn.add(ia)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new R,l[I]=new R;let h=new R,u=new R,f=new R,d=new Ue,p=new Ue,b=new Ue,g=new R,m=new R;function v(I,A,L){c[I]=c[A]=c[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),b.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),b.sub(d);let N=1/(p.x*b.y-b.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(N),o[I].add(g),o[A].add(g),o[L].add(g),l[I].add(m),l[A].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,A=_.length;I<A;++I){let L=_[I],N=L.start,F=L.count;for(let E=N,U=N+F;E<U;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let x=new R,w=new R,S=new R,y=new R;function M(I){S.fromBufferAttribute(s,I),y.copy(S);let A=o[I];x.copy(A),x.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(y,A);let N=w.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,N)}for(let I=0,A=n.count;I<A;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Je(f,h,u)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jf,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new R,Gs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.data.array)}},Qu=new R,ov=new R,lv=new pt,_i=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qu.subVectors(n,t).cross(ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lv.getNormalMatrix(e),s=this.coplanarPoint(Qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cv=0,En=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Fa,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=fn,this.blendEquation=Yt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ec,this.stencilZFail=Ec,this.stencilZPass=Ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_a=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sa,Mo=new R,ra=new R,aa=new R,oa=new Ue,wo=new Ue,H0=new $e,ic=new R,So=new R,sc=new R,Em=new Ue,ef=new Ue,Rm=new Ue,Vo=class extends Rt{constructor(e=new _a){if(super(),this.isSprite=!0,this.type="Sprite",sa===void 0){sa=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yr(t,5);sa.setIndex([0,1,2,0,2,3]),sa.setAttribute("position",new Gs(n,3,0,!1)),sa.setAttribute("uv",new Gs(n,2,3,!1))}this.geometry=sa,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ra.setFromMatrixScale(this.matrixWorld),H0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-aa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;rc(ic.set(-.5,-.5,0),aa,a,ra,s,r),rc(So.set(.5,-.5,0),aa,a,ra,s,r),rc(sc.set(.5,.5,0),aa,a,ra,s,r),Em.set(0,0),ef.set(1,0),Rm.set(1,1);let o=e.ray.intersectTriangle(ic,So,sc,!1,Mo);if(o===null&&(rc(So.set(-.5,.5,0),aa,a,ra,s,r),ef.set(0,1),o=e.ray.intersectTriangle(ic,sc,So,!1,Mo),o===null))return;let l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:cs.getInterpolation(Mo,ic,So,sc,Em,ef,Rm,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function rc(i,e,t,n,s,r){oa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*oa.x-s*oa.y,wo.y=s*oa.x+r*oa.y):wo.copy(oa),i.copy(e),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(H0)}var os=new R,tf=new R,ac=new R,oc=new R,_r=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tf.copy(e).add(t).multiplyScalar(.5),ac.copy(t).sub(e).normalize(),oc.copy(this.origin).sub(tf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ac),o=oc.dot(this.direction),l=-oc.dot(ac),c=oc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tf).addScaledVector(ac,f),d}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,_=n.z-a.z,x=Math.abs(l),w=Math.abs(c),S=Math.abs(h),y,M,I,A,L,N,F,E,U,K,z,X;if(x>=w&&x>=S?(I=l,N=u,U=p,X=m,l>=0?(y=c,M=h,A=f,L=d,F=b,E=g,K=v,z=_):(y=h,M=c,A=d,L=f,F=g,E=b,K=_,z=v)):w>=S?(I=c,N=f,U=b,X=v,c>=0?(y=h,M=l,A=d,L=u,F=g,E=p,K=_,z=m):(y=l,M=h,A=u,L=d,F=p,E=g,K=m,z=_)):(I=h,N=d,U=g,X=_,h>=0?(y=l,M=c,A=u,L=f,F=p,E=b,K=m,z=v):(y=c,M=l,A=f,L=u,F=b,E=p,K=v,z=m)),I===0)return null;let V=y/I,G=M/I,ne=1/I,H=A-V*N,q=L-G*N,j=F-V*U,Y=E-G*U,ee=K-V*X,me=z-G*X,Z=ee*Y-me*j,W=H*me-q*ee,pe=j*q-Y*H;if(s){if(Z<0||W<0||pe<0)return null}else if((Z<0||W<0||pe<0)&&(Z>0||W>0||pe>0))return null;let Te=Z+W+pe;if(Te===0)return null;let Le=ne*(Z*N+W*U+pe*X);return(Te>0?Le<0:Le>0)?null:this.at(Le/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cm=new $e,hr=new _r,lc=new jn,Pm=new R,cc=new R,hc=new R,uc=new R,nf=new R,fc=new R,Im=new R,dc=new R,ue=class extends Rt{constructor(e=new dt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(nf.fromBufferAttribute(u,e),a?fc.addScaledVector(nf,h):fc.addScaledVector(nf.sub(t),h))}t.add(fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(lc.containsPoint(hr.origin)===!1&&(hr.intersectSphere(lc,Pm)===null||hr.origin.distanceToSquared(Pm)>(e.far-e.near)**2))&&(Cm.copy(r).invert(),hr.copy(e.ray).applyMatrix4(Cm),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,w=_;x<w;x+=3){let S=o.getX(x),y=o.getX(x+1),M=o.getX(x+2);s=pc(this,m,e,n,c,h,u,S,y,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),x=o.getX(g+2);s=pc(this,a,e,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,w=_;x<w;x+=3){let S=x,y=x+1,M=x+2;s=pc(this,m,e,n,c,h,u,S,y,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let v=g,_=g+1,x=g+2;s=pc(this,a,e,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hv(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Un,o),l===null)return null;dc.copy(o),dc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(dc);return c<t.near||c>t.far?null:{distance:c,point:dc.clone(),object:i}}function pc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,cc),i.getVertexPosition(l,hc),i.getVertexPosition(c,uc);let h=hv(i,e,t,n,cc,hc,uc,Im);if(h){let u=new R;cs.getBarycoord(Im,cc,hc,uc,u),s&&(h.uv=cs.getInterpolatedAttribute(s,o,l,c,u,new Ue)),r&&(h.uv1=cs.getInterpolatedAttribute(r,o,l,c,u,new Ue)),a&&(h.normal=cs.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};cs.getNormal(cc,hc,uc,f.normal),h.face=f,h.barycoord=u}return h}var Ao=new ot,Lm=new ot,Dm=new ot,uv=new ot,Fm=new $e,mc=new R,sf=new jn,Nm=new $e,rf=new _r,Ho=class extends ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ff,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sf.copy(this.boundingSphere),sf.applyMatrix4(s),e.ray.intersectsSphere(sf)!==!1&&(Nm.copy(s).invert(),rf.copy(e.ray).applyMatrix4(Nm),!(this.boundingBox!==null&&rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ff?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E0?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lm.fromBufferAttribute(s.attributes.skinIndex,e),Dm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ao.copy(t),t.set(0,0,0,0)):(Ao.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Dm.getComponent(r);if(a!==0){let o=Lm.getComponent(r);Fm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(uv.copy(Ao).applyMatrix4(Fm),a)}}return t.isVector4&&(t.w=Ao.w),t.applyMatrix4(this.bindMatrixInverse)}},Ma=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tn,h=tn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Um=new $e,fv=new $e,Wo=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:fv;Um.multiplyMatrices(o,t[r]),Um.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,Zn,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(at("Skeleton: No bone found with UUID:",r),a=new Ma),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Hn=class extends Je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new $e,Om=new $e,gc=[],km=new pn,dv=new $e,To=new ue,Eo=new jn,fs=class extends ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),km.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(km)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),Eo.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,la),Om.multiplyMatrices(n,la),To.matrixWorld=Om,To.raycast(e,gc);for(let a=0,o=gc.length;a<o;a++){let l=gc[a];l.instanceId=r,l.object=this,t.push(l)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,ka,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new jn,pv=new Ue(.5,.5),bc=new R,Vs=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],b=r[9],g=r[10],m=r[11],v=r[12],_=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,m-p,w-v).normalize(),s[1].setComponents(c+a,d+h,m+p,w+v).normalize(),s[2].setComponents(c+o,d+u,m+b,w+_).normalize(),s[3].setComponents(c-o,d-u,m-b,w-_).normalize(),n)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,d-f,m-g,w-x).normalize();else if(s[4].setComponents(c-l,d-f,m-g,w-x).normalize(),t===hi)s[5].setComponents(c+l,d+f,m+g,w+x).normalize();else if(t===ga)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=pv.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bm=new $e,Oc=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(Bm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wa=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kc=new R,Bc=new R,zm=new $e,Ro=new _r,xc=new jn,af=new R,Gm=new R,Mr=class extends Rt{constructor(e=new dt,t=new wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kc.fromBufferAttribute(t,s-1),Bc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kc.distanceTo(Bc);e.setAttribute("lineDistance",new Lt(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;zm.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(zm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,g=p-1;b<g;b+=c){let m=h.getX(b),v=h.getX(b+1),_=vc(this,e,Ro,l,m,v,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(d),m=vc(this,e,Ro,l,b,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=d,g=p-1;b<g;b+=c){let m=vc(this,e,Ro,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=vc(this,e,Ro,l,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(kc.fromBufferAttribute(o,s),Bc.fromBufferAttribute(o,r),t.distanceSqToSegment(kc,Bc,af,Gm)>n)return;af.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(af);if(!(c<e.near||c>e.far))return{distance:c,point:Gm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vm=new R,Hm=new R,qo=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vm.fromBufferAttribute(t,s),Hm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vm.distanceTo(Hm);e.setAttribute("lineDistance",new Lt(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sa=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new $e,pf=new _r,yc=new jn,_c=new R,ds=class extends Rt{constructor(e=new dt,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;Wm.copy(s).invert(),pf.copy(e.ray).applyMatrix4(Wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,b=d;p<b;p++){let g=c.getX(p);_c.fromBufferAttribute(u,g),qm(_c,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,b=d;p<b;p++)_c.fromBufferAttribute(u,p),qm(_c,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qm(i,e,t,n,s,r,a){let o=pf.distanceSqToPoint(i);if(o<t){let l=new R;pf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=tn,this.minFilter=tn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this}};var Ko=class extends Wt{constructor(e=[],t=Cr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Wt{constructor(e,t,n=Jn,s,r,a,o=tn,l=tn,c,h=Mi,u=1){if(h!==Mi&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yo=class extends fi{constructor(e,t=Jn,n=Cr,s,r,a=tn,o=tn,l,c=Mi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function p(b,g,m,v,_,x,w,S,y,M,I){let A=x/y,L=w/M,N=x/2,F=w/2,E=S/2,U=y+1,K=M+1,z=0,X=0,V=new R;for(let G=0;G<K;G++){let ne=G*L-F;for(let H=0;H<U;H++){let q=H*A-N;V[b]=q*v,V[g]=ne*_,V[m]=E,c.push(V.x,V.y,V.z),V[b]=0,V[g]=0,V[m]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(H/y),u.push(1-G/M),z+=1}}for(let G=0;G<M;G++)for(let ne=0;ne<y;ne++){let H=f+ne+U*G,q=f+ne+U*(G+1),j=f+(ne+1)+U*(G+1),Y=f+(ne+1)+U*G;l.push(H,q,Y),l.push(q,j,Y),X+=6}o.addGroup(d,X,I),d+=X,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zo=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,b=s+1,g=new R,m=new R;for(let v=0;v<=p;v++){let _=0,x=0,w=0,S=0;if(v<=n){let I=v/n,A=I*Math.PI/2;x=-h-e*Math.cos(A),w=e*Math.sin(A),S=-e*Math.cos(A),_=I*u}else if(v<=n+r){let I=(v-n)/r;x=-h+I*t,w=e,S=0,_=u+I*f}else{let I=(v-n-r)/n,A=I*Math.PI/2;x=h+e*Math.sin(A),w=e*Math.cos(A),S=e*Math.sin(A),_=u+f+I*u}let y=Math.max(0,Math.min(1,_/d)),M=0;v===0?M=.5/s:v===p&&(M=-.5/s);for(let I=0;I<=s;I++){let A=I/s,L=A*Math.PI*2,N=Math.sin(L),F=Math.cos(L);m.x=-w*F,m.y=x,m.z=w*N,o.push(m.x,m.y,m.z),g.set(-w*F,S,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+M,y)}if(v>0){let I=(v-1)*b;for(let A=0;A<s;A++){let L=I+A,N=I+A+1,F=v*b+A,E=v*b+A+1;a.push(L,N,F),a.push(N,E,F)}}}this.setIndex(a),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ct=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,b=[],g=n/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(d,2));function v(){let x=new R,w=new R,S=0,y=(t-e)/n;for(let M=0;M<=r;M++){let I=[],A=M/r,L=A*(t-e)+e;for(let N=0;N<=s;N++){let F=N/s,E=F*l+o,U=Math.sin(E),K=Math.cos(E);w.x=L*U,w.y=-A*n+g,w.z=L*K,u.push(w.x,w.y,w.z),x.set(U,y,K).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-A),I.push(p++)}b.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let A=b[I][M],L=b[I+1][M],N=b[I+1][M+1],F=b[I][M+1];(e>0||I!==0)&&(h.push(A,L,F),S+=3),(t>0||I!==r-1)&&(h.push(L,N,F),S+=3)}c.addGroup(m,S,0),m+=S}function _(x){let w=p,S=new Ue,y=new R,M=0,I=x===!0?e:t,A=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let E=N/s*l+o,U=Math.cos(E),K=Math.sin(E);y.x=I*K,y.y=g*A,y.z=I*U,u.push(y.x,y.y,y.z),f.push(0,A,0),S.x=U*.5+.5,S.y=K*.5*A+.5,d.push(S.x,S.y),p++}for(let N=0;N<s;N++){let F=w+N,E=L+N;x===!0?h.push(E,E+1,F):h.push(E+1,E,F),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class i extends Ct{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ue:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,l=new $e;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Xm=new R,jm=new R,of=new Qf,lf=new Qf,cf=new Qf,Gc=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jm.subVectors(s[0],s[1]).add(s[0]),c=jm);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),of.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,b,g),lf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,b,g),cf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(of.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),cf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(of.calc(l),lf.calc(l),cf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Km(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function mv(i,e){let t=1-i;return t*t*e}function gv(i,e){return 2*(1-i)*i*e}function bv(i,e){return i*i*e}function Do(i,e,t,n){return mv(i,e)+gv(i,t)+bv(i,n)}function xv(i,e){let t=1-i;return t*t*t*e}function vv(i,e){let t=1-i;return 3*t*t*i*e}function yv(i,e){return 3*(1-i)*i*i*e}function _v(i,e){return i*i*i*e}function Fo(i,e,t,n,s){return xv(i,e)+vv(i,t)+yv(i,n)+_v(i,s)}var $o=class extends ti{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fo(e,s.x,r.x,a.x,o.x),Fo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends ti{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fo(e,s.x,r.x,a.x,o.x),Fo(e,s.y,r.y,a.y,o.y),Fo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends ti{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends ti{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends ti{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends ti{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y),Do(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Km(o,l.x,c.x,h.x,u.x),Km(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},mf=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:Gc,CubicBezierCurve:$o,CubicBezierCurve3:Vc,EllipseCurve:Ta,LineCurve:Qo,LineCurve3:Hc,QuadraticBezierCurve:el,QuadraticBezierCurve3:Wc,SplineCurve:tl}),qc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},nl=class extends qc{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qo(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new el(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new $o(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ta(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ea=class extends nl{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new nl().fromJSON(s))}return this}};function Mv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=W0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ev(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return il(r,a,t,o,l,c,0),a}function W0(i,e,t,n,s){let r;if(s===kv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ym(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ym(a/n|0,i[a],i[a+1],r);return r&&Ra(r,r.next)&&(rl(r),r=r.next),r}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ra(t,t.next)||en(t.prev,t,t.next)===0)){if(rl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function il(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sv(i,n,s,r):wv(i)){e.push(l.i,i.i,c.i),rl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Av(wr(i),e),il(i,e,t,n,s,r,2)):a===2&&Tv(i,e,t,n,s,r):il(wr(i),e,t,n,s,r,1);break}}}function wv(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Co(s,o,r,l,a,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),b=Math.max(o,l,c),g=Math.max(h,u,f),m=gf(d,p,e,t,n),v=gf(b,g,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=v;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Co(o,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=b&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Co(o,h,l,u,c,f,x.x,x.y)&&en(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Co(o,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=b&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Co(o,h,l,u,c,f,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Av(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ra(n,s)&&X0(n,t,t.next,s)&&sl(n,s)&&sl(s,n)&&(e.push(n.i,t.i,s.i),rl(t),rl(t.next),t=i=s),t=t.next}while(t!==i);return wr(t)}function Tv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nv(a,o)){let l=j0(a,o);a=wr(a,a.next),l=wr(l,l.next),il(a,e,t,n,s,r,0),il(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ev(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=W0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fv(c))}s.sort(Rv);for(let r=0;r<s.length;r++)t=Cv(s[r],t);return t}function Rv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cv(i,e){let t=Pv(i,e);if(!t)return e;let n=j0(t,i);return wr(n,n.next),wr(t,t.next)}function Pv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ra(i,t))return t;do{if(Ra(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&q0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);sl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Iv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Iv(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function Lv(i,e,t,n){let s=i;do s.z===0&&(s.z=gf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dv(s)}function Dv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function q0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Co(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&q0(i,e,t,n,s,r,a,o)}function Nv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Uv(i,e)&&(sl(i,e)&&sl(e,i)&&Ov(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Ra(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ra(i,e){return i.x===e.x&&i.y===e.y}function X0(i,e,t,n){let s=wc(en(i,e,t)),r=wc(en(i,e,n)),a=wc(en(t,n,i)),o=wc(en(t,n,e));return!!(s!==r&&a!==o||s===0&&Mc(i,t,e)||r===0&&Mc(i,n,e)||a===0&&Mc(t,i,n)||o===0&&Mc(t,e,n))}function Mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wc(i){return i>0?1:i<0?-1:0}function Uv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&X0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sl(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function Ov(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function j0(i,e){let t=bf(i.i,i.x,i.y),n=bf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ym(i,e,t,n){let s=bf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xf=class{static triangulate(e,t,n=2){return Mv(e,t,n)}},pr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jm(e),Zm(n,e);let a=e.length;t.forEach(Jm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zm(n,t[l]);let o=xf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var al=class i extends dt{constructor(e=new Ea([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Bv,_,x=!1,w,S,y,M;if(m){_=m.getSpacedPoints(h),x=!0,f=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ie),S=new R,y=new R,M=new R}f||(g=0,d=0,p=0,b=0);let I=o.extractPoints(c),A=I.shape,L=I.holes;if(!pr.isClockWise(A)){A=A.reverse();for(let ie=0,xe=L.length;ie<xe;ie++){let he=L[ie];pr.isClockWise(he)&&(L[ie]=he.reverse())}}function F(ie){let he=10000000000000001e-36,ve=ie[0];for(let P=1;P<=ie.length;P++){let J=P%ie.length,se=ie[J],_e=se.x-ve.x,Me=se.y-ve.y,Ee=_e*_e+Me*Me,B=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(ve.x),Math.abs(ve.y)),oe=he*B*B;if(Ee<=oe){ie.splice(J,1),P--;continue}ve=se}}F(A),L.forEach(F);let E=L.length,U=A;for(let ie=0;ie<E;ie++){let xe=L[ie];A=A.concat(xe)}function K(ie,xe,he){return xe||ut("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(xe,he)}let z=A.length;function X(ie,xe,he){let ve,P,J,se=ie.x-xe.x,_e=ie.y-xe.y,Me=he.x-ie.x,Ee=he.y-ie.y,B=se*se+_e*_e,oe=se*Ee-_e*Me;if(Math.abs(oe)>Number.EPSILON){let be=Math.sqrt(B),Fe=Math.sqrt(Me*Me+Ee*Ee),$=xe.x-_e/be,ze=xe.y+se/be,De=he.x-Ee/Fe,Ne=he.y+Me/Fe,D=((De-$)*Ee-(Ne-ze)*Me)/(se*Ee-_e*Me);ve=$+se*D-ie.x,P=ze+_e*D-ie.y;let T=ve*ve+P*P;if(T<=2)return new Ue(ve,P);J=Math.sqrt(T/2)}else{let be=!1;se>Number.EPSILON?Me>Number.EPSILON&&(be=!0):se<-Number.EPSILON?Me<-Number.EPSILON&&(be=!0):Math.sign(_e)===Math.sign(Ee)&&(be=!0),be?(ve=-_e,P=se,J=Math.sqrt(B)):(ve=se,P=_e,J=Math.sqrt(B/2))}return new Ue(ve/J,P/J)}let V=[];for(let ie=0,xe=U.length,he=xe-1,ve=ie+1;ie<xe;ie++,he++,ve++)he===xe&&(he=0),ve===xe&&(ve=0),V[ie]=X(U[ie],U[he],U[ve]);let G=[],ne,H=V.concat();for(let ie=0,xe=E;ie<xe;ie++){let he=L[ie];ne=[];for(let ve=0,P=he.length,J=P-1,se=ve+1;ve<P;ve++,J++,se++)J===P&&(J=0),se===P&&(se=0),ne[ve]=X(he[ve],he[J],he[se]);G.push(ne),H=H.concat(ne)}let q;if(g===0)q=pr.triangulateShape(U,L);else{let ie=[],xe=[];for(let he=0;he<g;he++){let ve=he/g,P=d*Math.cos(ve*Math.PI/2),J=p*Math.sin(ve*Math.PI/2)+b;for(let se=0,_e=U.length;se<_e;se++){let Me=K(U[se],V[se],J);W(Me.x,Me.y,-P),ve===0&&ie.push(Me)}for(let se=0,_e=E;se<_e;se++){let Me=L[se];ne=G[se];let Ee=[];for(let B=0,oe=Me.length;B<oe;B++){let be=K(Me[B],ne[B],J);W(be.x,be.y,-P),ve===0&&Ee.push(be)}ve===0&&xe.push(Ee)}}q=pr.triangulateShape(ie,xe)}let j=q.length,Y=p+b;for(let ie=0;ie<z;ie++){let xe=f?K(A[ie],H[ie],Y):A[ie];x?(y.copy(w.normals[0]).multiplyScalar(xe.x),S.copy(w.binormals[0]).multiplyScalar(xe.y),M.copy(_[0]).add(y).add(S),W(M.x,M.y,M.z)):W(xe.x,xe.y,0)}for(let ie=1;ie<=h;ie++)for(let xe=0;xe<z;xe++){let he=f?K(A[xe],H[xe],Y):A[xe];x?(y.copy(w.normals[ie]).multiplyScalar(he.x),S.copy(w.binormals[ie]).multiplyScalar(he.y),M.copy(_[ie]).add(y).add(S),W(M.x,M.y,M.z)):W(he.x,he.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let xe=ie/g,he=d*Math.cos(xe*Math.PI/2),ve=p*Math.sin(xe*Math.PI/2)+b;for(let P=0,J=U.length;P<J;P++){let se=K(U[P],V[P],ve);W(se.x,se.y,u+he)}for(let P=0,J=L.length;P<J;P++){let se=L[P];ne=G[P];for(let _e=0,Me=se.length;_e<Me;_e++){let Ee=K(se[_e],ne[_e],ve);x?W(Ee.x,Ee.y+_[h-1].y,_[h-1].x+he):W(Ee.x,Ee.y,u+he)}}}ee(),me();function ee(){let ie=s.length/3;if(f){let xe=0,he=z*xe;for(let ve=0;ve<j;ve++){let P=q[ve];pe(P[2]+he,P[1]+he,P[0]+he)}xe=h+g*2,he=z*xe;for(let ve=0;ve<j;ve++){let P=q[ve];pe(P[0]+he,P[1]+he,P[2]+he)}}else{for(let xe=0;xe<j;xe++){let he=q[xe];pe(he[2],he[1],he[0])}for(let xe=0;xe<j;xe++){let he=q[xe];pe(he[0]+z*h,he[1]+z*h,he[2]+z*h)}}n.addGroup(ie,s.length/3-ie,0)}function me(){let ie=s.length/3,xe=0;Z(U,xe),xe+=U.length;for(let he=0,ve=L.length;he<ve;he++){let P=L[he];Z(P,xe),xe+=P.length}n.addGroup(ie,s.length/3-ie,1)}function Z(ie,xe){let he=ie.length;for(;--he>=0;){let ve=he,P=he-1;P<0&&(P=ie.length-1);for(let J=0,se=h+g*2;J<se;J++){let _e=z*J,Me=z*(J+1),Ee=xe+ve+_e,B=xe+P+_e,oe=xe+P+Me,be=xe+ve+Me;Te(Ee,B,oe,be)}}}function W(ie,xe,he){l.push(ie),l.push(xe),l.push(he)}function pe(ie,xe,he){Le(ie),Le(xe),Le(he);let ve=s.length/3,P=v.generateTopUV(n,s,ve-3,ve-2,ve-1);Ce(P[0]),Ce(P[1]),Ce(P[2])}function Te(ie,xe,he,ve){Le(ie),Le(xe),Le(ve),Le(xe),Le(he),Le(ve);let P=s.length/3,J=v.generateSideWallUV(n,s,P-6,P-3,P-2,P-1);Ce(J[0]),Ce(J[1]),Ce(J[3]),Ce(J[1]),Ce(J[2]),Ce(J[3])}function Le(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Ce(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mf[s.type]().fromJSON(s)),new i(n,e.options)}},Bv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ue(r,a),new Ue(o,l),new Ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ue(a,1-l),new Ue(c,1-u),new Ue(f,1-p),new Ue(b,1-m)]:[new Ue(o,1-l),new Ue(h,1-u),new Ue(d,1-p),new Ue(g,1-m)]}};function zv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ca=class i extends dt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,f=new Ue,d=new R,p=new R,b=new R,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let v=0;v<=t;v++){let _=n+v*h*s,x=Math.sin(_),w=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*x,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),o.push(f.x,f.y);let y=l[3*S+0]*x,M=l[3*S+1],I=l[3*S+0]*w;c.push(y,M,I)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let x=_+v*e.length,w=x,S=x+e.length,y=x+e.length+1,M=x+1;r.push(w,S,M),r.push(y,M,S)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var wt=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let v=m*f-a;for(let _=0;_<c;_++){let x=_*u-r;p.push(x,-v,0),b.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,x=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;d.push(_,x,S),d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(b,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rn=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,f=new R,d=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,x=a+_*o,w=e*Math.cos(x),S=Math.sqrt(e*e-w*w),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let I=M/t,A=s+I*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(I+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],x=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(_,x,S),(m!==n-1||l<Math.PI)&&d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(b,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,d=new R,p=new R;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,v=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,x=(s+1)*b+g;l.push(m,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Sr=class extends En{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($m(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($m(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function $m(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var K0={clone:Lr,merge:kn},Vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vv,this.fragmentShader=Hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xc=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lt=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ol=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=sh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hs=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Wv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function qv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dr:r=e,o=2*t-n;break;case No:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dr:a=e,l=2*n-t;break;case No:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),b=p*p,g=b*p,m=-f*g+2*f*b-f*p,v=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*b+.5*p,x=d*g-d*b;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[c+w]+_*a[l+w]+x*a[u+w];return r}},ll=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Yc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jc=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=d*f+p*2,v=u[m],_=u[m+1],x=e*f+p*2,w=h[x],S=h[x+1],y=jv(n,t,v,w,s);r[p]=Y0(y,b,_,S,g)}return r}};function Y0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Y0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Po(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case df:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return df}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Po(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Po(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ut("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[f+p]||b!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function e0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function t0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=br;var ps=class extends Kn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=gr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="color";var ms=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="number";var Zc=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(r,0,a,c-o,a,c,l);return r}},gs=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Kn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=gr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Ws.prototype.ValueTypeName="vector";var Ar=class{constructor(e="",t=-1,n=[],s=Xh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Yv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Wv(l);l=Qm(l,1,h),c=Qm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ms(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return cl;case"quaternion":return gs;case"bool":case"boolean":return ps;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Yv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kv(i.type);if(i.times===void 0){let n=[],s=[];qv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Po(i.settings)&&(t.settings={inTangents:zs(i.settings.inTangents,Float32Array),outTangents:zs(i.settings.outTangents,Float32Array)}),t}var Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(n0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!n0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function n0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $c=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},J0=new $c,ki=class{constructor(e){this.manager=e!==void 0?e:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},vf=class extends Error{constructor(e,t){super(e),this.response=t}},Pa=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&at("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,b=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{b+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let S=0,y=h.length;S<y;S++){let M=h[S];M.onProgress&&M.onProgress(w)}m.enqueue(x),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new vf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ui.add(`file:${e}`,c);let h=ls[e];delete ls[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),c;delete ls[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=new WeakMap,Qc=class extends ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ca.get(a);u===void 0&&(u=[],ca.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ba("img");function l(){h(),t&&t(this);let u=ca.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ca.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ui.remove(`image:${e}`);let f=ca.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}ca.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var hl=class extends ki{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,a=new Qc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Tr=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qs=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hf=new $e,i0=new R,s0=new R,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sc=new R,Ac=new Pt,Ni=new R,xs=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sc,Ac,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,Ac,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sc,Ac,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,Ac,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new R,r0=new Ue,a0=new Ue,an=class extends xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,r0,a0),t.subVectors(a0,r0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends Ia{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Si=class extends Tr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_f=class extends Ia{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Yn=class extends Tr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nn=class extends xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mf=class extends Ia{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ys=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var uf=new WeakMap,ul=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&at("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&at("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{uf.has(a)===!0?(s&&s(uf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),uf.set(l,c),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ha=-90,ua=1,La=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(ha,ua,e,t);s.layers=this.layers,this.add(s);let r=new an(ha,ua,e,t);r.layers=this.layers,this.add(r);let a=new an(ha,ua,e,t);a.layers=this.layers,this.add(a);let o=new an(ha,ua,e,t);o.layers=this.layers,this.add(o);let l=new an(ha,ua,e,t);l.layers=this.layers,this.add(l);let c=new an(ha,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eh=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var th=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Pt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Pt.multiplyQuaternionsFlat(e,a,e,t,e,n),Pt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},td="\\[\\]\\.:\\/",Jv=new RegExp("["+td+"]","g"),nd="[^"+td+"]",Zv="[^"+td.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",nd),Qv=/(WCOD+)?/.source.replace("WCOD",Zv),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),ny=new RegExp("^"+$v+Qv+ey+ty+"$"),iy=["material","materials","bones","map"],wf=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jv,"")}static parseTrackName(e){let t=ny.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=wf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:fr,endingEnd:fr};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=qh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case C0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Xh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===R0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Wh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=dr,s.endingEnd=dr):(e?s.endingStart=this.zeroSlopeAtStart?dr:fr:s.endingStart=No,t?s.endingEnd=this.zeroSlopeAtEnd?dr:fr:s.endingEnd=No)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},sy=new Float32Array(1),fl=class extends wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;p=new th(Bt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ll(new Float32Array(2),new Float32Array(2),1,sy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ar.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Xh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new nh(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ar.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ld=class ld{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ld.prototype.isMatrix2=!0;var Sf=ld;function id(i,e,t,n){let s=ry(n);switch(t){case Gf:return i*e;case ka:return i*e/s.components*s.byteLength;case uh:return i*e/s.components*s.byteLength;case Xs:return i*e*2/s.components*s.byteLength;case fh:return i*e*2/s.components*s.byteLength;case Vf:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case dh:return i*e*4/s.components*s.byteLength;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:case bh:return Math.max(i,16)*Math.max(e,8)/4;case ph:case gh:return Math.max(i,8)*Math.max(e,8)/2;case xh:case vh:case _h:case Mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yh:case bl:case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kh:case Bh:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gh:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xl:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ry(i){switch(i){case On:case Of:return{byteLength:1,components:1};case Oa:case kf:case Cn:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case Jn:case lh:case ii:return{byteLength:4,components:1};case Bf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function oy(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],b=u[d];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let b=u[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cy=`#ifdef USE_ALPHAHASH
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
#endif`,uy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,py=`#ifdef USE_AOMAP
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
#endif`,my=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gy=`#ifdef USE_BATCHING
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
#endif`,by=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_y=`#ifdef USE_IRIDESCENCE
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Iy=`#define PI 3.141592653589793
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
} // validated`,Ly=`vec3 transformedNormal = objectNormal;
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
#endif`,Dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,By=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ky=`#ifdef USE_GRADIENTMAP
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
}`,Yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$y=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qy=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
}`,a1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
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
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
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
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,w_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,L_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,F_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,O_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:ly,alphahash_pars_fragment:cy,alphamap_fragment:hy,alphamap_pars_fragment:uy,alphatest_fragment:fy,alphatest_pars_fragment:dy,aomap_fragment:py,aomap_pars_fragment:my,batching_pars_vertex:gy,batching_vertex:by,begin_vertex:xy,beginnormal_vertex:vy,bsdfs:yy,iridescence_fragment:_y,bumpmap_pars_fragment:My,clipping_planes_fragment:wy,clipping_planes_pars_fragment:Sy,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:Ty,color_fragment:Ey,color_pars_fragment:Ry,color_pars_vertex:Cy,color_vertex:Py,common:Iy,defaultnormal_vertex:Ly,displacementmap_pars_vertex:Dy,displacementmap_vertex:Fy,emissivemap_fragment:Ny,emissivemap_pars_fragment:Uy,colorspace_fragment:Oy,colorspace_pars_fragment:ky,envmap_fragment:By,envmap_common_pars_fragment:zy,envmap_pars_fragment:Gy,envmap_pars_vertex:Vy,envmap_physical_pars_fragment:Qy,envmap_vertex:Hy,fog_vertex:Wy,fog_pars_vertex:qy,fog_fragment:Xy,fog_pars_fragment:jy,gradientmap_pars_fragment:Ky,lightmap_pars_fragment:Yy,lights_lambert_fragment:Jy,lights_lambert_pars_fragment:Zy,lights_pars_begin:$y,lights_toon_fragment:e1,lights_toon_pars_fragment:t1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:s1,lights_physical_pars_fragment:r1,lights_fragment_begin:a1,lights_fragment_maps:o1,lights_fragment_end:l1,lightprobes_pars_fragment:c1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:b1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:v1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:M1,morphtarget_pars_vertex:w1,morphtarget_vertex:S1,normal_fragment_begin:A1,normal_fragment_maps:T1,normal_pars_fragment:E1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:F1,opaque_fragment:N1,packing:U1,premultiplied_alpha_fragment:O1,project_vertex:k1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:W1,shadowmap_vertex:q1,shadowmask_pars_fragment:X1,skinbase_vertex:j1,skinning_pars_vertex:K1,skinning_vertex:Y1,skinnormal_vertex:J1,specularmap_fragment:Z1,specularmap_pars_fragment:$1,tonemapping_fragment:Q1,tonemapping_pars_fragment:e_,transmission_fragment:t_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:a_,background_vert:o_,background_frag:l_,backgroundCube_vert:c_,backgroundCube_frag:h_,cube_vert:u_,cube_frag:f_,depth_vert:d_,depth_frag:p_,distance_vert:m_,distance_frag:g_,equirect_vert:b_,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:y_,meshbasic_vert:__,meshbasic_frag:M_,meshlambert_vert:w_,meshlambert_frag:S_,meshmatcap_vert:A_,meshmatcap_frag:T_,meshnormal_vert:E_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:P_,meshphysical_vert:I_,meshphysical_frag:L_,meshtoon_vert:D_,meshtoon_frag:F_,points_vert:N_,points_frag:U_,shadow_vert:O_,shadow_frag:k_,sprite_vert:B_,sprite_frag:z_},Ye={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Vi={basic:{uniforms:kn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:kn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:kn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:kn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:kn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:kn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:kn([Ye.points,Ye.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:kn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:kn([Ye.common,Ye.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:kn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:kn([Ye.sprite,Ye.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:kn([Ye.common,Ye.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:kn([Ye.lights,Ye.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Vi.physical={uniforms:kn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Yh={r:0,b:0,g:0},G_=new $e,vg=new pt;vg.set(-1,0,0,0,1,0,0,0,1);function V_(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let x=v.backgroundBlurriness>0;_=e.get(_,x)}return _}function p(v){let _=!1,x=d(v);x===null?g(a,o):x&&x.isColor&&(g(x,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,_){let x=d(_);x&&x.isCubeTexture?(c===void 0&&(c=new ue(new Mt(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Lr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vg),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Ut,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ue(new wt(2,2),new gt({name:"BackgroundMaterial",uniforms:Lr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,_){v.getRGB(Yh,ed(i)),t.buffers.color.setClear(Yh.r,Yh.g,Yh.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:b,dispose:m}}function H_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,N,F,E,U){let K=!1,z=u(L,E,F,N);r!==z&&(r=z,c(r.object)),K=d(L,E,F,U),K&&p(L,E,F,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(L,N,F,E),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,F,E){let U=E.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let z=L.isInstancedMesh===!0?L.id:0,X=K[z];X===void 0&&(X={},K[z]=X);let V=X[F.id];V===void 0&&(V={},X[F.id]=V);let G=V[U];return G===void 0&&(G=f(l()),V[U]=G),G}function f(L){let N=[],F=[],E=[];for(let U=0;U<t;U++)N[U]=0,F[U]=0,E[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:E,object:L,attributes:{},index:null}}function d(L,N,F,E){let U=r.attributes,K=N.attributes,z=0,X=F.getAttributes();for(let V in X)if(X[V].location>=0){let ne=U[V],H=K[V];if(H===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),ne===void 0||ne.attribute!==H||H&&ne.data!==H.data)return!0;z++}return r.attributesNum!==z||r.index!==E}function p(L,N,F,E){let U={},K=N.attributes,z=0,X=F.getAttributes();for(let V in X)if(X[V].location>=0){let ne=K[V];ne===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));let H={};H.attribute=ne,ne&&ne.data&&(H.data=ne.data),U[V]=H,z++}r.attributes=U,r.attributesNum=z,r.index=E}function b(){let L=r.newAttributes;for(let N=0,F=L.length;N<F;N++)L[N]=0}function g(L){m(L,0)}function m(L,N){let F=r.newAttributes,E=r.enabledAttributes,U=r.attributeDivisors;F[L]=1,E[L]===0&&(i.enableVertexAttribArray(L),E[L]=1),U[L]!==N&&(i.vertexAttribDivisor(L,N),U[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let F=0,E=N.length;F<E;F++)N[F]!==L[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function _(L,N,F,E,U,K,z){z===!0?i.vertexAttribIPointer(L,N,F,U,K):i.vertexAttribPointer(L,N,F,E,U,K)}function x(L,N,F,E){b();let U=E.attributes,K=F.getAttributes(),z=N.defaultAttributeValues;for(let X in K){let V=K[X];if(V.location>=0){let G=U[X];if(G===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){let ne=G.normalized,H=G.itemSize,q=e.get(G);if(q===void 0)continue;let j=q.buffer,Y=q.type,ee=q.bytesPerElement,me=Y===i.INT||Y===i.UNSIGNED_INT||G.gpuType===lh;if(G.isInterleavedBufferAttribute){let Z=G.data,W=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,pe=G.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let Te=0;Te<V.locationSize;Te++)m(V.location+Te,Z.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Te=0;Te<V.locationSize;Te++)g(V.location+Te);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Te=0;Te<V.locationSize;Te++)_(V.location+Te,H/V.locationSize,Y,ne,W*ee,(pe+H/V.locationSize*Te)*ee,me)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z,G.meshPerAttribute);L.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<V.locationSize;Z++)g(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Z=0;Z<V.locationSize;Z++)_(V.location+Z,H/V.locationSize,Y,ne,H*ee,H/V.locationSize*Z*ee,me)}}else if(z!==void 0){let ne=z[X];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}v()}function w(){I();for(let L in n){let N=n[L];for(let F in N){let E=N[F];for(let U in E){let K=E[U];for(let z in K)h(K[z].object),delete K[z];delete E[U]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let F in N){let E=N[F];for(let U in E){let K=E[U];for(let z in K)h(K[z].object),delete K[z];delete E[U]}}delete n[L.id]}function y(L){for(let N in n){let F=n[N];for(let E in F){let U=F[E];if(U[L.id]===void 0)continue;let K=U[L.id];for(let z in K)h(K[z].object),delete K[z];delete U[L.id]}}}function M(L){for(let N in n){let F=n[N],E=L.isInstancedMesh===!0?L.id:0,U=F[E];if(U!==void 0){for(let K in U){let z=U[K];for(let X in z)h(z[X].object),delete z[X];delete U[K]}delete F[E],Object.keys(F).length===0&&delete n[N]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function W_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Zn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==On&&y!==ii&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,maxSamples:w,samples:S}}function X_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _i,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,x=m.clippingState||null;l.value=x,x=h(p,f,_,d);for(let w=0;w!==_;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==b;++_,x+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Sl=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:_s});r.uniforms.tEquirect.value=t;let a=new ue(s,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=xt),new La(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Z0=256,j_=3,K_=20,yg=256,_g=16,Y_=3,J_=new R,Z_=new Ge,Hi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new La(1,10,null),this._boxMesh=new ue(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=J_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Z_));let g=new La(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Z0,Jf(e))}_fromTexture(e,t){e.mapping===Cr||e.mapping===Na?this._setSize(e.image.length===0?Z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$0(e,!1,!1),n=Math.log2(e)-j_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Cr||e.mapping===Na?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$_(),this._integrationMaterial=Q_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_g);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Y_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function $0(i,e,t){return new Sl(i,{minFilter:dn,generateMipmaps:e,type:Cn,colorSpace:Vn,depthBuffer:t})}function Al(i,e,t){return new gt({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:jt,blending:_s,depthTest:!1,depthWrite:!1})}function $_(){return Al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yg}u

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
	`)}function Q_(){return Al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_g}},`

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
	`)}function eM(){return Al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function Q0(){return Al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eg(){return Al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===rh||d===ah)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let b=new Sl(p.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===rh||d===ah,b=d===Cr||d===Na;if(p||b){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Hi(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new Hi(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===rh?f.mapping=Cr:d===ah&&(f.mapping=Na),f}function l(f){let d=0,p=6;for(let b=0;b<p;b++)f[b]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function nM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function iM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?Go:zo,x=new _(Math.ceil(v/3)*6,1),w=x.array;if(b!==null){let y=b.array;m=b.version;for(let M=0,I=0;M<v;M+=3){let A=y[M+0],L=y[M+1],N=y[M+2];w[I++]=A,w[I++]=L,w[I++]=L,w[I++]=N,w[I++]=N,w[I++]=A}}else{m=g.version;for(let y=0,M=0;y<v;y+=3){let I=y+0,A=y+1,L=y+2;w[M++]=I,w[M++]=A,w[M++]=A,w[M++]=L,w[M++]=L,w[M++]=I}}x.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,x)}function f(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function sM(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let b=0;for(let g=0;g<d;g++)b+=f[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function aM(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let x=o.attributes.position.count*_,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),y=new ko(S,x,w,u);y.type=ii,y.needsUpdate=!0;let M=_*4;for(let A=0;A<u;A++){let L=g[A],N=m[A],F=v[A],E=x*w*4*A;for(let U=0;U<L.count;U++){let K=U*M;d===!0&&(s.fromBufferAttribute(L,U),S[E+K+0]=s.x,S[E+K+1]=s.y,S[E+K+2]=s.z,S[E+K+3]=0),p===!0&&(s.fromBufferAttribute(N,U),S[E+K+4]=s.x,S[E+K+5]=s.y,S[E+K+6]=s.z,S[E+K+7]=0),b===!0&&(s.fromBufferAttribute(F,U),S[E+K+8]=s.x,S[E+K+9]=s.y,S[E+K+10]=s.z,S[E+K+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Ue(x,w)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function oM(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var lM={[Pf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Df]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[zi]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function cM(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dt;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new Xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,u),d=new Nn(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,v=null,_=[],x=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let y=0;y<_.length;y++){let M=_[y];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){_=w,x=_.length>0&&_[0].isRenderPass===!0;let S=a.width,y=a.height;_.length>0&&o===null&&(o=new hn(S,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(S,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(I=>I.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new fi(S,y),r===!0&&(c.format=ws,c.type=Ir)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let I=0;I<_.length;I++){let A=_[I];A.setSize&&A.setSize(S,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,S){if(g||w.toneMapping===ni&&_.length===0)return!1;if(v=S,S!==null){let y=S.width,M=S.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return x===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ni,!0},this.hasRenderPass=function(){return x},this.end=function(w,S){w.toneMapping=m,g=!0;let y=a,M=o;for(let I=0;I<_.length;I++){let A=_[I];A.enabled!==!1&&(A.render(w,M,y,S),A.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(p!==w.outputColorSpace||b!==w.toneMapping){p=w.outputColorSpace,b=w.toneMapping,u.defines={},St.getTransfer(p)===Ut&&(u.defines.SRGB_TRANSFER="");let I=lM[b];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Mg=new Wt,wg=new fi(1,1),Sg=new Yo(1),Ag=new ko,Tg=new Uc,Eg=new Ko,tg=[],ng=[],ig=new Float32Array(16),sg=new Float32Array(9),rg=new Float32Array(4);function Ga(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tg[s];if(r===void 0&&(r=new Float32Array(s),tg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zh(i,e){let t=ng[e];t===void 0&&(t=new Int32Array(e),ng[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function pM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;rg.set(n),i.uniformMatrix2fv(this.addr,!1,rg),xn(t,n)}}function mM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;sg.set(n),i.uniformMatrix3fv(this.addr,!1,sg),xn(t,n)}}function gM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;ig.set(n),i.uniformMatrix4fv(this.addr,!1,ig),xn(t,n)}}function bM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function $h(i){return i.version===0&&(i.compareFunction=Xf,i.needsUpdate=!0),i}function AM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$h(wg):r=Mg,t.setTexture2D(e||r,s)}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tg,s)}function EM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$h(Sg):r=Eg,t.setTextureCube(e||r,s)}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ag,s)}function CM(i){switch(i){case 5126:return hM;case 35664:return uM;case 35665:return fM;case 35666:return dM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return bM;case 35667:case 35671:return xM;case 35668:case 35672:return vM;case 35669:case 35673:return yM;case 5125:return _M;case 36294:return MM;case 36295:return wM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return RM}}function PM(i,e){i.uniform1fv(this.addr,e)}function IM(i,e){let t=Ga(e,this.size,2);i.uniform2fv(this.addr,t)}function LM(i,e){let t=Ga(e,this.size,3);i.uniform3fv(this.addr,t)}function DM(i,e){let t=Ga(e,this.size,4);i.uniform4fv(this.addr,t)}function FM(i,e){let t=Ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function NM(i,e){let t=Ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function UM(i,e){let t=Ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function OM(i,e){i.uniform1iv(this.addr,e)}function kM(i,e){i.uniform2iv(this.addr,e)}function BM(i,e){i.uniform3iv(this.addr,e)}function zM(i,e){i.uniform4iv(this.addr,e)}function GM(i,e){i.uniform1uiv(this.addr,e)}function VM(i,e){i.uniform2uiv(this.addr,e)}function HM(i,e){i.uniform3uiv(this.addr,e)}function WM(i,e){i.uniform4uiv(this.addr,e)}function qM(i,e,t){let n=this.cache,s=e.length,r=Zh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$h(wg):a=Mg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function XM(i,e,t){let n=this.cache,s=e.length,r=Zh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tg,r[a])}function jM(i,e,t){let n=this.cache,s=e.length,r=Zh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$h(Sg):a=Eg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function KM(i,e,t){let n=this.cache,s=e.length,r=Zh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ag,r[a])}function YM(i){switch(i){case 5126:return PM;case 35664:return IM;case 35665:return LM;case 35666:return DM;case 35674:return FM;case 35675:return NM;case 35676:return UM;case 5124:case 35670:return OM;case 35667:case 35671:return kM;case 35668:case 35672:return BM;case 35669:case 35673:return zM;case 5125:return GM;case 36294:return VM;case 36295:return HM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return KM}}var ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=CM(t.type)}},fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=YM(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cd=/(\w+)(\])?(\[|\.)?/g;function ag(i,e){i.seq.push(e),i.map[e.id]=e}function JM(i,e,t){let n=i.name,s=n.length;for(cd.lastIndex=0;;){let r=cd.exec(n),a=cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ag(t,c===void 0?new ud(o,i,e):new fd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new dd(o),ag(t,u)),t=u}}}var za=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);JM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function og(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ZM=37297,$M=0;function QM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lg=new pt;function ew(i){St._getMatrix(lg,St.workingColorSpace,i);let e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Uo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+QM(i.getShaderSource(e),o)}else return r}function tw(i,e){let t=ew(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nw={[Pf]:"Linear",[If]:"Reinhard",[Lf]:"Cineon",[Df]:"ACESFilmic",[Nf]:"AgX",[zi]:"Neutral",[Ff]:"Custom"};function iw(i,e){let t=nw[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jh=new R;function sw(){St.getLuminanceCoefficients(Jh);let i=Jh.x.toFixed(4),e=Jh.y.toFixed(4),t=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function aw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ow(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wl(i){return i!==""}function hg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ug(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(i){return i.replace(lw,cw)}function cw(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}var hw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(i){return i.replace(hw,uw)}function uw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var fw={[Er]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function dw(i){return fw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pw={[Na]:"ENVMAP_MODE_REFRACTION"};function mw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gw={[sh]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[T0]:"ENVMAP_BLENDING_ADD"};function bw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gw[i.combine]||"ENVMAP_BLENDING_NONE"}function xw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mw(t),u=bw(t),f=rw(t),d=aw(r),p=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wl).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wl).join(`
`),g.length>0&&(g+=`
`)):(b=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),g=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ft.tonemapping_pars_fragment:"",t.toneMapping!==ni?iw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,tw("linearToOutputTexel",t.outputColorSpace),sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wl).join(`
`)),a=pd(a),a=hg(a,t),a=ug(a,t),o=pd(o),o=hg(o,t),o=ug(o,t),a=fg(a),o=fg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+b+a,_=m+g+o,x=og(s,s.VERTEX_SHADER,v),w=og(s,s.FRAGMENT_SHADER,_);s.attachShader(p,x),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(w)||"",E=L.trim(),U=N.trim(),K=F.trim(),z=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,w);else{let V=cg(s,x,"vertex"),G=cg(s,w,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+E+`
`+V+`
`+G)}else E!==""?at("WebGLProgram: Program Info Log:",E):(U===""||K==="")&&(X=!1);X&&(A.diagnostics={runnable:z,programLog:E,vertexShader:{log:U,prefix:b},fragmentShader:{log:K,prefix:g}})}s.deleteShader(x),s.deleteShader(w),y=new za(s,p),M=ow(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,ZM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$M++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}var vw=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=vw++,this.code=e,this.usedTimes=0}};function yw(i){return i===Xs||i===bl||i===xl}function _w(i,e,t,n,s,r){let a=new Bo,o=new md,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,I,A,L,N){let F=A.fog,E=L.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||U,K),X=f[y.type],V=n.precision;y.precision!==null&&(V=n.getMaxPrecision(y.precision),V!==y.precision&&at("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let G=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ne=G!==void 0?G.length:0,H=0;E.morphAttributes.position!==void 0&&(H=1),E.morphAttributes.normal!==void 0&&(H=2),E.morphAttributes.color!==void 0&&(H=3);let q,j,Y,ee;if(X){let Be=Vi[X];q=Be.vertexShader,j=Be.fragmentShader}else{q=y.vertexShader,j=y.fragmentShader;let Be=o.getVertexShaderStage(y),mt=o.getFragmentShaderStage(y);o.update(y,Be,mt),Y=Be.id,ee=mt.id}let me=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),W=L.isInstancedMesh===!0,pe=L.isBatchedMesh===!0,Te=!!y.map,Le=!!y.matcap,Ce=!!z,ie=Ce&&z.isPMREMTexture===!0,xe=!!y.aoMap,he=!!y.lightMap,ve=!!y.bumpMap&&y.wireframe===!1,P=!!y.normalMap,J=!!y.displacementMap,se=!!y.emissiveMap,_e=!!y.metalnessMap,Me=!!y.roughnessMap,Ee=y.anisotropy>0,B=y.clearcoat>0,oe=y.diffuseRoughness>0,be=y.dispersion>0,Fe=y.retroreflectivity>0,$=y.iridescence>0,ze=y.sheen>0,De=y.transmission>0,Ne=Ee&&!!y.anisotropyMap,D=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,Q=B&&!!y.clearcoatRoughnessMap,we=oe&&!!y.diffuseRoughnessMap,ge=$&&!!y.iridescenceMap,Ie=$&&!!y.iridescenceThicknessMap,Oe=ze&&!!y.sheenColorMap,le=ze&&!!y.sheenRoughnessMap,Se=!!y.specularMap,Re=!!y.specularColorMap,k=!!y.specularIntensityMap,ae=De&&!!y.transmissionMap,O=De&&!!y.thicknessMap,re=!!y.gradientMap,de=!!y.alphaMap,Ae=y.alphaTest>0,ke=!!y.alphaHash,je=!!y.extensions,Pe=ni;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let Xe=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ke={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:j,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:pe,batchingColor:pe&&L._colorsTexture!==null,instancing:W,instancingColor:W&&L.instanceColor!==null,instancingMorph:W&&L.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Te,matcap:Le,envMap:Ce,envMapMode:Ce&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?Xe.length-1:null,envMapSize:ie?Xe[0].width:null,aoMap:xe,lightMap:he,bumpMap:ve,normalMap:P,displacementMap:J,emissiveMap:se,normalMapObjectSpace:P&&y.normalMapType===I0,normalMapTangentSpace:P&&y.normalMapType===yl,packedNormalMap:P&&y.normalMapType===yl&&yw(y.normalMap.format),metalnessMap:_e,roughnessMap:Me,anisotropy:Ee,anisotropyMap:Ne,clearcoat:B,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:oe,diffuseRoughnessMap:we,dispersion:be,retroreflection:Fe,iridescence:$,iridescenceMap:ge,iridescenceThicknessMap:Ie,sheen:ze,sheenColorMap:Oe,sheenRoughnessMap:le,specularMap:Se,specularColorMap:Re,specularIntensityMap:k,transmission:De,transmissionMap:ae,thicknessMap:O,gradientMap:re,opaque:y.transparent===!1&&y.blending===Fa&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:Ae,alphaHash:ke,combine:y.combine,mapUv:Te&&d(y.map.channel),aoMapUv:xe&&d(y.aoMap.channel),lightMapUv:he&&d(y.lightMap.channel),bumpMapUv:ve&&d(y.bumpMap.channel),normalMapUv:P&&d(y.normalMap.channel),displacementMapUv:J&&d(y.displacementMap.channel),emissiveMapUv:se&&d(y.emissiveMap.channel),metalnessMapUv:_e&&d(y.metalnessMap.channel),roughnessMapUv:Me&&d(y.roughnessMap.channel),anisotropyMapUv:Ne&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(y.sheenRoughnessMap.channel),specularMapUv:Se&&d(y.specularMap.channel),specularColorMapUv:Re&&d(y.specularColorMap.channel),specularIntensityMapUv:k&&d(y.specularIntensityMap.channel),transmissionMapUv:ae&&d(y.transmissionMap.channel),thicknessMapUv:O&&d(y.thicknessMap.channel),alphaMapUv:de&&d(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(P||Ee),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!E.attributes.uv&&(Te||de),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&P===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:H,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Te&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:se&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function b(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(M,y),m(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function m(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=f[y.type],I;if(M){let A=Vi[M];I=K0.clone(A.uniforms)}else I=y.uniforms;return I}function _(y,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new xw(i,M,y,s),c.push(I),h.set(M,I)),I}function x(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:S}}function Mw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ww(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,b,g,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=g,v.group=m),e++,v}function l(f,d,p,b,g,m,v){v.reversedDepth===!0&&(g=-g);let _=o(f,d,p,b,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,b,g,m){let v=o(f,d,p,b,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||ww),n.length>1&&n.sort(d||pg),s.length>1&&s.sort(d||pg)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Sw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new mg,i.set(n,[a])):s>=r.length?(a=new mg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Aw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ge};break;case"SpotLight":t={position:new R,direction:new R,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Tw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ew=0;function Rw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cw(i){let e=new Aw,t=Tw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new $e,a=new $e;function o(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,b=0,g=0,m=0,v=0,_=0,x=0,w=0,S=0,y=0,M=0,I=0,A=0;c.sort(Rw);for(let N=0,F=c.length;N<F;N++){let E=c[N],U=E.color,K=E.intensity,z=E.distance,X=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Xs?X=E.shadow.map.texture:X=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=U.r*K,u+=U.g*K,f+=U.b*K;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],K);A++}else if(E.isSunLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,ne=t.get(E);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=ne,n.sunShadowMap[p]=X;let H=G.getViewportCount();for(let q=0;q<H;q++)n.sunShadowMatrix[b+q]=G.getMatrix(q),n.sunShadowCascade[b+q]=G._cascadeData[q];b+=H,p++}n.sun[d]=V,d++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,ne=t.get(E);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize=G.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=E.shadow.matrix,w++}n.directional[g]=V,g++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(U).multiplyScalar(K),V.distance=z,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[v]=V;let G=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,G.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[v]=G.matrix,E.castShadow){let ne=t.get(E);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize=G.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=X,y++}v++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(U).multiplyScalar(K),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[_]=V,_++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let G=E.shadow,ne=t.get(E);ne.shadowIntensity=G.intensity,ne.shadowBias=G.bias,ne.shadowNormalBias=G.normalBias,ne.shadowRadius=G.radius,ne.shadowMapSize=G.mapSize,ne.shadowCameraNear=G.camera.near,ne.shadowCameraFar=G.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=V,m++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(K),V.groundColor.copy(E.groundColor).multiplyScalar(K),n.hemi[x]=V,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==_||L.hemiLength!==x||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,L.sunLength=d,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=_,L.hemiLength=x,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=A,n.version=Ew++)}function l(c,h){let u=0,f=0,d=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let x=c[v];if(x.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(x.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function gg(i){let e=new Cw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gg(i),e.set(s,[o])):r>=a.length?(o=new gg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lw=`uniform sampler2D shadow_pass;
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
}`,Dw=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Fw=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],bg=new $e,Ml=new R,hd=new R;function Nw(i,e,t){let n=new Vs,s=new Ue,r=new Ue,a=new ot,o=new Hs,l=new jc,c={},h=t.maxTextureSize,u={[Un]:jt,[jt]:Un,[Ot]:Ot},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Iw,fragmentShader:Lw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ue(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(S,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===c0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_s),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=m!==this.type;F&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(U=>U.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,U=S.length;E<U;E++){let K=S[E],z=K.shadow;if(z===void 0){at("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Da){if(K.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new hn(s.x,s.y,{format:Xs,type:Cn,minFilter:xt,magFilter:xt,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new fi(s.x,s.y,ii),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=Mi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn}else K.isPointLight?(z.map=new Sl(s.x),z.map.depthTexture=new Yo(s.x,Jn)):(z.map=new hn(s.x,s.y),z.map.depthTexture=new fi(s.x,s.y,Jn)),z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=Mi,this.type===Er?(z.map.depthTexture.compareFunction=V?qf:_l,z.map.depthTexture.minFilter=xt,z.map.depthTexture.magFilter=xt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();K.isPointLight!==!0&&z.updateMatrices(K,M);let ne=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let H=0;H<G;H++){let q=z.getCamera(H);if(K.isPointLight){let j=z.camera,Y=z.matrix,ee=K.distance||j.far;ee!==j.far&&(j.far=ee,j.updateProjectionMatrix()),Ml.setFromMatrixPosition(K.matrixWorld),j.position.copy(Ml),hd.copy(j.position),hd.add(Dw[H]),j.up.copy(Fw[H]),j.lookAt(hd),j.updateMatrixWorld(),Y.makeTranslation(-Ml.x,-Ml.y,-Ml.z),bg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(bg,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,H),i.clear();else{H===0&&(i.setRenderTarget(z.map),i.clear());let j=z.getViewport(H);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}n=z.getFrustum(H),x(y,M,q,K,ne,this.type)}z.isPointLightShadow!==!0&&this.type===Da&&v(z,M),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,A,L)};function v(S,y){let M=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:Xs,type:Cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,M,d,b,null)}function _(S,y,M,I){let A=null,L=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=A.uuid,F=y.uuid,E=c[N];E===void 0&&(E={},c[N]=E);let U=E[F];U===void 0&&(U=A.clone(),E[F]=U,y.addEventListener("dispose",w)),A=U}if(A.visible=y.visible,A.wireframe=y.wireframe,I===Da?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=M}return A}function x(S,y,M,I,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Da)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let E=e.update(S),U=S.material;if(Array.isArray(U)){let K=E.groups;for(let z=0,X=K.length;z<X;z++){let V=K[z],G=U[V.materialIndex];if(G&&G.visible){let ne=_(S,G,I,L);S.onBeforeShadow(i,S,y,M,E,ne,V),i.renderBufferDirect(M,null,E,ne,S,V),S.onAfterShadow(i,S,y,M,E,ne,V)}}}else if(U.visible){let K=_(S,U,I,L);S.onBeforeShadow(i,S,y,M,E,K,null),i.renderBufferDirect(M,null,E,K,S,null),S.onAfterShadow(i,S,y,M,E,K,null)}}let F=S.children;for(let E=0,U=F.length;E<U;E++)x(F[E],y,M,I,A,L)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let I=c[M],A=S.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Uw(i,e){function t(){let k=!1,ae=new ot,O=null,re=new ot(0,0,0,0);return{setMask:function(de){O!==de&&!k&&(i.colorMask(de,de,de,de),O=de)},setLocked:function(de){k=de},setClear:function(de,Ae,ke,je,Pe){Pe===!0&&(de*=je,Ae*=je,ke*=je),ae.set(de,Ae,ke,je),re.equals(ae)===!1&&(i.clearColor(de,Ae,ke,je),re.copy(ae))},reset:function(){k=!1,O=null,re.set(-1,0,0,0)}}}function n(){let k=!1,ae=!1,O=null,re=null,de=null;return{setReversed:function(Ae){if(ae!==Ae){let ke=e.get("EXT_clip_control");Ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ae=Ae;let je=de;de=null,this.setClear(je)}},getReversed:function(){return ae},setTest:function(Ae){Ae?Z(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Ae){O!==Ae&&!k&&(i.depthMask(Ae),O=Ae)},setFunc:function(Ae){if(ae&&(Ae=G0[Ae]),re!==Ae){switch(Ae){case Rc:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case Cc:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Lc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=Ae}},setLocked:function(Ae){k=Ae},setClear:function(Ae){de!==Ae&&(de=Ae,ae&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){k=!1,O=null,re=null,de=null,ae=!1}}}function s(){let k=!1,ae=null,O=null,re=null,de=null,Ae=null,ke=null,je=null,Pe=null;return{setTest:function(Xe){k||(Xe?Z(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(Xe){ae!==Xe&&!k&&(i.stencilMask(Xe),ae=Xe)},setFunc:function(Xe,Ke,Be){(O!==Xe||re!==Ke||de!==Be)&&(i.stencilFunc(Xe,Ke,Be),O=Xe,re=Ke,de=Be)},setOp:function(Xe,Ke,Be){(Ae!==Xe||ke!==Ke||je!==Be)&&(i.stencilOp(Xe,Ke,Be),Ae=Xe,ke=Ke,je=Be)},setLocked:function(Xe){k=Xe},setClear:function(Xe){Pe!==Xe&&(i.clearStencil(Xe),Pe=Xe)},reset:function(){k=!1,ae=null,O=null,re=null,de=null,Ae=null,ke=null,je=null,Pe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],b=null,g=!1,m=null,v=null,_=null,x=null,w=null,S=null,y=null,M=new Ge(0,0,0),I=0,A=!1,L=null,N=null,F=null,E=null,U=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=X>=2);let G=null,ne={},H=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),j=new ot().fromArray(H),Y=new ot().fromArray(q);function ee(k,ae,O,re){let de=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(k,Ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<O;ke++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ae+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return Ae}let me={};me[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(pa),ve(!1),P(Af),Z(i.CULL_FACE),xe(_s);function Z(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function W(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function pe(k,ae){return f[k]!==ae?(i.bindFramebuffer(k,ae),f[k]=ae,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Te(k,ae){let O=p,re=!1;if(k){O=d.get(ae),O===void 0&&(O=[],d.set(ae,O));let de=k.textures;if(O.length!==de.length||O[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,ke=de.length;Ae<ke;Ae++)O[Ae]=i.COLOR_ATTACHMENT0+Ae;O.length=de.length,re=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,re=!0);re&&i.drawBuffers(O)}function Le(k){return b!==k?(i.useProgram(k),b=k,!0):!1}let Ce={[Yt]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};Ce[f0]=i.MIN,Ce[d0]=i.MAX;let ie={[Rr]:i.ZERO,[kt]:i.ONE,[p0]:i.SRC_COLOR,[Cf]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[g0]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[fn]:i.ONE_MINUS_SRC_ALPHA,[v0]:i.ONE_MINUS_DST_COLOR,[b0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[M0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(k,ae,O,re,de,Ae,ke,je,Pe,Xe){if(k===_s){g===!0&&(W(i.BLEND),g=!1);return}if(g===!1&&(Z(i.BLEND),g=!0),k!==gn){if(k!==m||Xe!==A){if((v!==Yt||w!==Yt)&&(i.blendEquation(i.FUNC_ADD),v=Yt,w=Yt),Xe)switch(k){case Fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",k);break}else switch(k){case Fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ef:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",k);break}_=null,x=null,S=null,y=null,M.set(0,0,0),I=0,m=k,A=Xe}return}de=de||ae,Ae=Ae||O,ke=ke||re,(ae!==v||de!==w)&&(i.blendEquationSeparate(Ce[ae],Ce[de]),v=ae,w=de),(O!==_||re!==x||Ae!==S||ke!==y)&&(i.blendFuncSeparate(ie[O],ie[re],ie[Ae],ie[ke]),_=O,x=re,S=Ae,y=ke),(je.equals(M)===!1||Pe!==I)&&(i.blendColor(je.r,je.g,je.b,Pe),M.copy(je),I=Pe),m=k,A=!1}function he(k,ae){k.side===Ot?W(i.CULL_FACE):Z(i.CULL_FACE);let O=k.side===jt;ae&&(O=!O),ve(O),k.blending===Fa&&k.transparent===!1?xe(_s):xe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let re=k.stencilWrite;o.setTest(re),re&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(k){L!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),L=k)}function P(k){k!==o0?(Z(i.CULL_FACE),k!==N&&(k===Af?i.cullFace(i.BACK):k===l0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),N=k}function J(k){k!==F&&(z&&i.lineWidth(k),F=k)}function se(k,ae,O){k?(Z(i.POLYGON_OFFSET_FILL),(E!==ae||U!==O)&&(E=ae,U=O,a.getReversed()&&(ae=-ae,O=-O),i.polygonOffset(ae,O))):W(i.POLYGON_OFFSET_FILL)}function _e(k){k?Z(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Me(k){k===void 0&&(k=i.TEXTURE0+K-1),G!==k&&(i.activeTexture(k),G=k)}function Ee(k,ae,O){O===void 0&&(G===null?O=i.TEXTURE0+K-1:O=G);let re=ne[O];re===void 0&&(re={type:void 0,texture:void 0},ne[O]=re),(re.type!==k||re.texture!==ae)&&(G!==O&&(i.activeTexture(O),G=O),i.bindTexture(k,ae||me[k]),re.type=k,re.texture=ae)}function B(){let k=ne[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(k){ut("WebGLState:",k)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(k){ut("WebGLState:",k)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(k){ut("WebGLState:",k)}}function $(){try{i.texSubImage3D(...arguments)}catch(k){ut("WebGLState:",k)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ut("WebGLState:",k)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ut("WebGLState:",k)}}function Ne(){try{i.texStorage2D(...arguments)}catch(k){ut("WebGLState:",k)}}function D(){try{i.texStorage3D(...arguments)}catch(k){ut("WebGLState:",k)}}function T(){try{i.texImage2D(...arguments)}catch(k){ut("WebGLState:",k)}}function Q(){try{i.texImage3D(...arguments)}catch(k){ut("WebGLState:",k)}}function we(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function ge(k,ae){u[k]!==ae&&(i.pixelStorei(k,ae),u[k]=ae)}function Ie(k){j.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),j.copy(k))}function Oe(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function le(k,ae){let O=c.get(ae);O===void 0&&(O=new WeakMap,c.set(ae,O));let re=O.get(k);re===void 0&&(re=i.getUniformBlockIndex(ae,k.name),i.uniformBlockBinding(ae,re,re),O.set(k,re))}function Se(k,ae,O){let de=c.get(ae).get(k);l[de]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,O),l[de]=O)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,ne={},f={},l={},d=new WeakMap,p=[],b=null,g=!1,m=null,v=null,_=null,x=null,w=null,S=null,y=null,M=new Ge(0,0,0),I=0,A=!1,L=null,N=null,F=null,E=null,U=null,j.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:W,bindFramebuffer:pe,drawBuffers:Te,useProgram:Le,setBlending:xe,setMaterial:he,setFlipSided:ve,setCullFace:P,setLineWidth:J,setPolygonOffset:se,setScissorTest:_e,activeTexture:Me,bindTexture:Ee,unbindTexture:B,compressedTexImage2D:oe,compressedTexImage3D:be,texImage2D:T,texImage3D:Q,pixelStorei:ge,getParameter:we,updateUBOMapping:le,uniformBlockBinding:Se,texStorage2D:Ne,texStorage3D:D,texSubImage2D:Fe,texSubImage3D:$,compressedTexSubImage2D:ze,compressedTexSubImage3D:De,scissor:Ie,viewport:Oe,reset:Re}}function Ow(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,b=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return g?new OffscreenCanvas(D,T):ba("canvas")}function v(D,T,Q){let we=1,ge=Ne(D);if((ge.width>Q||ge.height>Q)&&(we=Q/Math.max(ge.width,ge.height)),we<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ie=Math.floor(we*ge.width),Oe=Math.floor(we*ge.height);f===void 0&&(f=m(Ie,Oe));let le=T?m(Ie,Oe):f;return le.width=Ie,le.height=Oe,le.getContext("2d").drawImage(D,0,0,Ie,Oe),at("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ie+"x"+Oe+")."),le}else return"data"in D&&at("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function _(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,T,Q,we,ge,Ie=!1){if(D!==null){if(i[D]!==void 0)return i[D];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Oe;we&&(Oe=e.get("EXT_texture_norm16"),Oe||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===i.RED&&(Q===i.FLOAT&&(le=i.R32F),Q===i.HALF_FLOAT&&(le=i.R16F),Q===i.UNSIGNED_BYTE&&(le=i.R8),Q===i.UNSIGNED_SHORT&&Oe&&(le=Oe.R16_EXT),Q===i.SHORT&&Oe&&(le=Oe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(le=i.R8UI),Q===i.UNSIGNED_SHORT&&(le=i.R16UI),Q===i.UNSIGNED_INT&&(le=i.R32UI),Q===i.BYTE&&(le=i.R8I),Q===i.SHORT&&(le=i.R16I),Q===i.INT&&(le=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(le=i.RG32F),Q===i.HALF_FLOAT&&(le=i.RG16F),Q===i.UNSIGNED_BYTE&&(le=i.RG8),Q===i.UNSIGNED_SHORT&&Oe&&(le=Oe.RG16_EXT),Q===i.SHORT&&Oe&&(le=Oe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(le=i.RG8UI),Q===i.UNSIGNED_SHORT&&(le=i.RG16UI),Q===i.UNSIGNED_INT&&(le=i.RG32UI),Q===i.BYTE&&(le=i.RG8I),Q===i.SHORT&&(le=i.RG16I),Q===i.INT&&(le=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Q===i.UNSIGNED_INT&&(le=i.RGB32UI),Q===i.BYTE&&(le=i.RGB8I),Q===i.SHORT&&(le=i.RGB16I),Q===i.INT&&(le=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Q===i.UNSIGNED_INT&&(le=i.RGBA32UI),Q===i.BYTE&&(le=i.RGBA8I),Q===i.SHORT&&(le=i.RGBA16I),Q===i.INT&&(le=i.RGBA32I)),T===i.RGB&&(Q===i.UNSIGNED_SHORT&&Oe&&(le=Oe.RGB16_EXT),Q===i.SHORT&&Oe&&(le=Oe.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),T===i.RGBA){let Se=Ie?Uo:St.getTransfer(ge);Q===i.FLOAT&&(le=i.RGBA32F),Q===i.HALF_FLOAT&&(le=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(le=Se===Ut?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Oe&&(le=Oe.RGBA16_EXT),Q===i.SHORT&&Oe&&(le=Oe.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(D,T){let Q;return D?T===null||T===Jn||T===Ir?Q=i.DEPTH24_STENCIL8:T===ii?Q=i.DEPTH32F_STENCIL8:T===Oa&&(Q=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Jn||T===Ir?Q=i.DEPTH_COMPONENT24:T===ii?Q=i.DEPTH_COMPONENT32F:T===Oa&&(Q=i.DEPTH_COMPONENT16),Q}function M(D,T){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==xt?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function I(D){let T=new WeakRef(D);n.get(D).__ref=T,p.add(T),b.register(D,T,T)}function A(D){let T=n.get(D).__ref;T!==void 0&&(p.delete(T),b.unregister(T))}function L(D){F(D.target)}function N(D){E(D.target)}function F(D){D.removeEventListener("dispose",L),A(D),K(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function E(D){D.removeEventListener("dispose",N),A(D),X(D)}function U(){for(let D of p){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?E(T):F(T))}p.clear(),u.clear()}function K(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Q=D.source,we=d.get(Q);if(we){let ge=we[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&z(D),Object.keys(we).length===0&&d.delete(Q)}n.remove(D)}function z(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Q=D.source,we=d.get(Q);delete we[T.__cacheKey],a.memory.textures--}function X(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&F(Q),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(T.__webglFramebuffer[ge]))for(let Ie=0;Ie<T.__webglFramebuffer[ge].length;Ie++)i.deleteFramebuffer(T.__webglFramebuffer[ge][Ie]);else i.deleteFramebuffer(T.__webglFramebuffer[ge]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ge])}else{if(Array.isArray(T.__webglFramebuffer))for(let ge=0;ge<T.__webglFramebuffer.length;ge++)i.deleteFramebuffer(T.__webglFramebuffer[ge]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ge=0;ge<T.__webglColorRenderbuffer.length;ge++)T.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ge]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let we=D.textures;for(let ge=0,Ie=we.length;ge<Ie;ge++){let Oe=n.get(we[ge]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(we[ge])}n.remove(D)}let V=0;function G(){V=0}function ne(){return V}function H(D){V=D}function q(){let D=V;return D>=s.maxTextures&&at("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function j(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Y(D,T){let Q=n.get(D);if(D.isVideoTexture&&ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let we=D.image;if(we===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{he(Q,D,T);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function ee(D,T){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){he(Q,D,T);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function me(D,T){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){he(Q,D,T);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function Z(D,T){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){ve(Q,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let W={[Tn]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},pe={[tn]:i.NEAREST,[oh]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},Te={[D0]:i.NEVER,[Xf]:i.ALWAYS,[F0]:i.LESS,[_l]:i.LEQUAL,[N0]:i.EQUAL,[qf]:i.GEQUAL,[U0]:i.GREATER,[O0]:i.NOTEQUAL};function Le(D,T){if(T.type===ii&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xt||T.magFilter===Ua||T.magFilter===Pr||T.magFilter===dn||T.minFilter===xt||T.minFilter===Ua||T.minFilter===Pr||T.minFilter===dn)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,W[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,pe[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,pe[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Pr&&T.minFilter!==dn||T.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(D,T){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",L),I(T));let we=T.source,ge=d.get(we);ge===void 0&&(ge={},d.set(we,ge));let Ie=j(T);if(Ie!==D.__cacheKey){ge[Ie]===void 0&&(ge[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ge[Ie].usedTimes++;let Oe=ge[D.__cacheKey];Oe!==void 0&&(ge[D.__cacheKey].usedTimes--,Oe.usedTimes===0&&z(T)),D.__cacheKey=Ie,D.__webglTexture=ge[Ie].texture}return Q}function ie(D,T,Q){return Math.floor(Math.floor(D/Q)/T)}function xe(D,T,Q,we){let Ie=D.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Q,we,T.data);else{Ie.sort((k,ae)=>k.start-ae.start);let Oe=0;for(let k=1;k<Ie.length;k++){let ae=Ie[Oe],O=Ie[k],re=ae.start+ae.count,de=ie(O.start,T.width,4),Ae=ie(ae.start,T.width,4);O.start<=re+1&&de===Ae&&ie(O.start+O.count-1,T.width,4)===de?ae.count=Math.max(ae.count,O.start+O.count-ae.start):(++Oe,Ie[Oe]=O)}Ie.length=Oe+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let k=0,ae=Ie.length;k<ae;k++){let O=Ie[k],re=Math.floor(O.start/4),de=Math.ceil(O.count/4),Ae=re%T.width,ke=Math.floor(re/T.width),je=de,Pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Ae,ke,je,Pe,Q,we,T.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function he(D,T,Q){let we=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(we=i.TEXTURE_3D);let ge=Ce(D,T),Ie=T.source;t.bindTexture(we,D.__webglTexture,i.TEXTURE0+Q);let Oe=n.get(Ie);if(Ie.version!==Oe.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Pe=St.getPrimaries(St.workingColorSpace),Xe=T.colorSpace===Jt?null:St.getPrimaries(T.colorSpace),Ke=T.colorSpace===Jt||Pe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Se=v(T.image,!1,s.maxTextureSize);Se=De(T,Se);let Re=r.convert(T.format,T.colorSpace),k=r.convert(T.type),ae=S(T.internalFormat,Re,k,T.normalized,T.colorSpace,T.isVideoTexture);Le(we,T);let O,re=T.mipmaps,de=T.isVideoTexture!==!0,Ae=Oe.__version===void 0||ge===!0,ke=Ie.dataReady,je=M(T,Se);if(T.isDepthTexture)ae=y(T.format===ws,T.type),Ae&&(de?t.texStorage2D(i.TEXTURE_2D,1,ae,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,ae,Se.width,Se.height,0,Re,k,null));else if(T.isDataTexture)if(re.length>0){de&&Ae&&t.texStorage2D(i.TEXTURE_2D,je,ae,re[0].width,re[0].height);for(let Pe=0,Xe=re.length;Pe<Xe;Pe++)O=re[Pe],de?ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,O.width,O.height,Re,k,O.data):t.texImage2D(i.TEXTURE_2D,Pe,ae,O.width,O.height,0,Re,k,O.data);T.generateMipmaps=!1}else de?(Ae&&t.texStorage2D(i.TEXTURE_2D,je,ae,Se.width,Se.height),ke&&xe(T,Se,Re,k)):t.texImage2D(i.TEXTURE_2D,0,ae,Se.width,Se.height,0,Re,k,Se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ae,re[0].width,re[0].height,Se.depth);for(let Pe=0,Xe=re.length;Pe<Xe;Pe++)if(O=re[Pe],T.format!==Zn)if(Re!==null)if(de){if(ke)if(T.layerUpdates.size>0){let Ke=id(O.width,O.height,T.format,T.type);for(let Be of T.layerUpdates){let mt=O.data.subarray(Be*Ke/O.data.BYTES_PER_ELEMENT,(Be+1)*Ke/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,Be,O.width,O.height,1,Re,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,O.width,O.height,Se.depth,Re,O.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,ae,O.width,O.height,Se.depth,0,O.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,O.width,O.height,Se.depth,Re,k,O.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,ae,O.width,O.height,Se.depth,0,Re,k,O.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&Ae&&t.texStorage2D(i.TEXTURE_2D,je,ae,re[0].width,re[0].height);for(let Pe=0,Xe=re.length;Pe<Xe;Pe++)O=re[Pe],T.format!==Zn?Re!==null?de?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,O.width,O.height,Re,O.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,ae,O.width,O.height,0,O.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,O.width,O.height,Re,k,O.data):t.texImage2D(i.TEXTURE_2D,Pe,ae,O.width,O.height,0,Re,k,O.data)}else if(T.isDataArrayTexture)if(de){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ae,Se.width,Se.height,Se.depth),ke)if(T.layerUpdates.size>0){let Pe=id(Se.width,Se.height,T.format,T.type);for(let Xe of T.layerUpdates){let Ke=Se.data.subarray(Xe*Pe/Se.data.BYTES_PER_ELEMENT,(Xe+1)*Pe/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,Se.width,Se.height,1,Re,k,Ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Re,k,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,Se.width,Se.height,Se.depth,0,Re,k,Se.data);else if(T.isData3DTexture)de?(Ae&&t.texStorage3D(i.TEXTURE_3D,je,ae,Se.width,Se.height,Se.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Re,k,Se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,Se.width,Se.height,Se.depth,0,Re,k,Se.data);else if(T.isFramebufferTexture){if(Ae)if(de)t.texStorage2D(i.TEXTURE_2D,je,ae,Se.width,Se.height);else{let Pe=Se.width,Xe=Se.height;for(let Ke=0;Ke<je;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,ae,Pe,Xe,0,Re,k,null),Pe>>=1,Xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Pe=i.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),Se.parentNode!==Pe){Pe.appendChild(Se),u.add(T),Pe.onpaint=Xe=>{let Ke=Xe.changedElements;for(let Be of u)Ke.includes(Be.image)&&(Be.needsUpdate=!0)},Pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Se);else{let Ke=i.RGBA,Be=i.RGBA,mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Be,mt,Se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(de&&Ae){let Pe=Ne(re[0]);t.texStorage2D(i.TEXTURE_2D,je,ae,Pe.width,Pe.height)}for(let Pe=0,Xe=re.length;Pe<Xe;Pe++)O=re[Pe],de?ke&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Re,k,O):t.texImage2D(i.TEXTURE_2D,Pe,ae,Re,k,O);T.generateMipmaps=!1}else if(de){if(Ae){let Pe=Ne(Se);t.texStorage2D(i.TEXTURE_2D,je,ae,Pe.width,Pe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,k,Se)}else t.texImage2D(i.TEXTURE_2D,0,ae,Re,k,Se);_(T)&&T.mipmapsAutoUpdate===!0&&x(we),Oe.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ve(D,T,Q){if(T.image.length!==6)return;let we=Ce(D,T),ge=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let Ie=n.get(ge);if(ge.version!==Ie.__version||we===!0){t.activeTexture(i.TEXTURE0+Q);let Oe=St.getPrimaries(St.workingColorSpace),le=T.colorSpace===Jt?null:St.getPrimaries(T.colorSpace),Se=T.colorSpace===Jt||Oe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Be=0;Be<6;Be++)!Re&&!k?ae[Be]=v(T.image[Be],!0,s.maxCubemapSize):ae[Be]=k?T.image[Be].image:T.image[Be],ae[Be]=De(T,ae[Be]);let O=ae[0],re=r.convert(T.format,T.colorSpace),de=r.convert(T.type),Ae=S(T.internalFormat,re,de,T.normalized,T.colorSpace),ke=T.isVideoTexture!==!0,je=Ie.__version===void 0||we===!0,Pe=ge.dataReady,Xe=M(T,O);Le(i.TEXTURE_CUBE_MAP,T);let Ke;if(T.isDepthTexture){if(Ae=y(T.format===ws,T.type),je)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,O.width,O.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ae,O.width,O.height,0,re,de,null)}else if(Re){ke&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Ae,O.width,O.height);for(let Be=0;Be<6;Be++){Ke=ae[Be].mipmaps;for(let mt=0;mt<Ke.length;mt++){let Dt=Ke[mt];T.format!==Zn?re!==null?ke?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,0,0,Dt.width,Dt.height,re,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,Ae,Dt.width,Dt.height,0,Dt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,0,0,Dt.width,Dt.height,re,de,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt,Ae,Dt.width,Dt.height,0,re,de,Dt.data)}}}else{if(Ke=T.mipmaps,ke&&je){Ke.length>0&&Xe++;let Be=Ne(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Ae,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(k){ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ae[Be].width,ae[Be].height,re,de,ae[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ae,ae[Be].width,ae[Be].height,0,re,de,ae[Be].data);for(let mt=0;mt<Ke.length;mt++){let yn=Ke[mt].image[Be].image;ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,0,0,yn.width,yn.height,re,de,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,Ae,yn.width,yn.height,0,re,de,yn.data)}}else{ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,re,de,ae[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ae,re,de,ae[Be]);for(let mt=0;mt<Ke.length;mt++){let Dt=Ke[mt];ke?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,0,0,re,de,Dt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,mt+1,Ae,re,de,Dt.image[Be])}}}_(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Ie.__version=ge.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function P(D,T,Q,we,ge,Ie){let Oe=r.convert(Q.format,Q.colorSpace),le=r.convert(Q.type),Se=S(Q.internalFormat,Oe,le,Q.normalized,Q.colorSpace),Re=n.get(T),k=n.get(Q);if(k.__renderTarget=T,!Re.__hasExternalTextures){let ae=Math.max(1,T.width>>Ie),O=Math.max(1,T.height>>Ie);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ie,Se,ae,O,T.depth,0,Oe,le,null):t.texImage2D(ge,Ie,Se,ae,O,0,Oe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),$(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ge,k.__webglTexture,0,Fe(T)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,ge,k.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(D,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let we=T.depthTexture,ge=we&&we.isDepthTexture?we.type:null,Ie=y(T.stencilBuffer,ge),Oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),Ie,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),Ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,D)}else{let we=T.textures;for(let ge=0;ge<we.length;ge++){let Ie=we[ge],Oe=r.convert(Ie.format,Ie.colorSpace),le=r.convert(Ie.type),Se=S(Ie.internalFormat,Oe,le,Ie.normalized,Ie.colorSpace);$(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(T),Se,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(T),Se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(D,T,Q){let we=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(T.depthTexture);ge.__renderTarget=T;let Ie=we?T.depthTexture.image[0]:T.depthTexture.image;(!ge.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),we?Z(T.depthTexture,0):Y(T.depthTexture,0);let Oe=ge.__webglTexture,le=Fe(T),Se=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Re=T.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)$(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,Se,Oe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Re,Se,Oe,0);else if(T.depthTexture.format===ws)$(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,Se,Oe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Re,Se,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(D){let T=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let we=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),we){let ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,we.removeEventListener("dispose",ge)};we.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=we}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let we=0;we<6;we++)se(T.__webglFramebuffer[we],D,we);else D.texture.mipmaps.length>0?se(T.__webglFramebuffer[0],D,0):se(T.__webglFramebuffer,D,0);else if(Q){T.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[we]),T.__webglDepthbuffer[we]===void 0)T.__webglDepthbuffer[we]=i.createRenderbuffer(),J(T.__webglDepthbuffer[we],D,!1);else{let ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Ie)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,D,!1);else{let ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(D,T,Q){let we=n.get(D);T!==void 0&&P(we.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&_e(D)}function Ee(D){let T=D.texture,Q=n.get(D),we=n.get(T);D.addEventListener("dispose",N),I(D);let ge=D.textures,Ie=D.isWebGLCubeRenderTarget===!0,Oe=ge.length>1;if(Oe||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=T.version,a.memory.textures++),Ie){Q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){Q.__webglFramebuffer[le]=[];for(let Se=0;Se<T.mipmaps.length;Se++)Q.__webglFramebuffer[le][Se]=i.createFramebuffer()}else Q.__webglFramebuffer[le]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)Q.__webglFramebuffer[le]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let le=0,Se=ge.length;le<Se;le++){let Re=n.get(ge[le]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&$(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let le=0;le<ge.length;le++){let Se=ge[le];Q.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);let Re=r.convert(Se.format,Se.colorSpace),k=r.convert(Se.type),ae=S(Se.internalFormat,Re,k,Se.normalized,Se.colorSpace,D.isXRRenderTarget===!0),O=Fe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,ae,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,Q.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),J(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),Le(i.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)P(Q.__webglFramebuffer[le][Se],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se);else P(Q.__webglFramebuffer[le],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);_(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let le=0,Se=ge.length;le<Se;le++){let Re=ge[le],k=n.get(Re),ae=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,k.__webglTexture),Le(ae,Re),P(Q.__webglFramebuffer,D,Re,i.COLOR_ATTACHMENT0+le,ae,0),_(Re)&&x(ae)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,we.__webglTexture),Le(le,T),T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)P(Q.__webglFramebuffer[Se],D,T,i.COLOR_ATTACHMENT0,le,Se);else P(Q.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,le,0);_(T)?x(le):T.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&_e(D)}function B(D){let T=D.textures;for(let Q=0,we=T.length;Q<we;Q++){let ge=T[Q];if(_(ge)&&ge.mipmapsAutoUpdate===!0){let Ie=w(D),Oe=n.get(ge).__webglTexture;t.bindTexture(Ie,Oe),x(Ie),t.unbindTexture()}}}let oe=[];function be(D){if(D.samples>0){if($(D)===!1){let T=D.textures,Q=D.width,we=D.height,ge=i.COLOR_BUFFER_BIT,Ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(D),le=T.length>1;if(le)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Re]);let k=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Q,we,0,0,Q,we,ge,i.NEAREST),l===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&oe.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Re]);let k=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Fe(D){return Math.min(s.maxSamples,D.samples)}function $(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ze(D){let T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function De(D,T){let Q=D.colorSpace,we=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Vn&&Q!==Jt&&(St.getTransfer(Q)===Ut?(we!==Zn||ge!==On)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",Q)),T}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=G,this.getTextureUnits=ne,this.setTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=me,this.setTextureCube=Z,this.rebindTextures=Me,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=P,this.useMultisampledRTT=$,this.dispose=U}function kw(i,e){function t(n,s=Jt){let r,a=St.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Of)return i.BYTE;if(n===kf)return i.SHORT;if(n===Oa)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Gf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===Zn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===uh)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===dl||n===pl||n===ml||n===gl)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ph||n===mh||n===gh||n===bh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xh||n===vh||n===yh||n===_h||n===Mh||n===bl||n===wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xh||n===vh)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_h)return r.COMPRESSED_R11_EAC;if(n===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bl)return r.COMPRESSED_RG11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sh||n===Ah||n===Th||n===Eh||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Fh||n===Nh||n===Uh||n===Oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ph)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ih)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oh)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kh||n===Bh||n===zh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kh)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===Vh||n===xl||n===Hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zw=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:Bw,fragmentShader:zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",g=new bd,m={},v=t.getContextAttributes(),_=null,x=null,w=[],S=[],y=new Ue,M=null,I=null,A=new an;A.viewport=new ot;let L=new an;L.viewport=new ot;let N=[A,L],F=new eh,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=w[j];return Y===void 0&&(Y=new va,w[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=w[j];return Y===void 0&&(Y=new va,w[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=w[j];return Y===void 0&&(Y=new va,w[j]=Y),Y.getHandSpace()};function K(j){let Y=S.indexOf(j.inputSource);if(Y===-1)return;let ee=w[Y];ee!==void 0&&(ee.update(j.inputSource,j.frame,c||a),ee.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let j=0;j<w.length;j++){let Y=S[j];Y!==null&&(S[j]=null,w[j].disconnect(Y))}E=null,U=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,x=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,me=null,Z=null;v.depth&&(Z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?ws:Mi,me=v.stencil?Ir:Jn);let W={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(W),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new hn(f.textureWidth,f.textureHeight,{format:Zn,type:On,depthTexture:new fi(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new hn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(j){for(let Y=0;Y<j.removed.length;Y++){let ee=j.removed[Y],me=S.indexOf(ee);me>=0&&(S[me]=null,w[me].disconnect(ee))}for(let Y=0;Y<j.added.length;Y++){let ee=j.added[Y],me=S.indexOf(ee);if(me===-1){for(let W=0;W<w.length;W++)if(W>=S.length){S.push(ee),me=W;break}else if(S[W]===null){S[W]=ee,me=W;break}if(me===-1)break}let Z=w[me];Z&&Z.connect(ee)}}function V(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Y=j.near,ee=j.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),F.near=L.near=A.near=Y,F.far=L.far=A.far=ee,(E!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),E=F.near,U=F.far),F.layers.mask=j.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let me=j.parent,Z=F.cameras;V(F,me);for(let W=0;W<Z.length;W++)V(Z[W],me);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),G(j,F,me)};function G(j,Y,ee){ee===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(j){return m[j]};let ne=null;function H(j,Y){if(h=Y.getViewerPose(c||a),p=Y,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let me=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let Te=0;Te<ee.length;Te++){let Le=ee[Te],Ce=null;if(d!==null)Ce=d.getViewport(Le);else{let xe=u.getViewSubImage(f,Le);Ce=xe.viewport,Te===0&&(e.setRenderTargetTextures(x,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(x))}let ie=N[Te];ie===void 0&&(ie=new an,ie.layers.enable(Te),ie.viewport=new ot,N[Te]=ie),ie.matrix.fromArray(Le.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Le.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Te===0&&(F.matrix.copy(ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(ie)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Te=u.getDepthInformation(ee[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,s.renderState)}if(Z&&Z.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<ee.length;Te++){let Le=ee[Te].camera;if(Le){let Ce=m[Le];Ce||(Ce=new Jo,m[Le]=Ce);let ie=u.getCameraImage(Le);Ce.sourceTexture=ie}}}}for(let ee=0;ee<w.length;ee++){let me=S[ee],Z=w[ee];me!==null&&Z!==void 0&&Z.update(me,Y,c||a)}ne&&ne(j,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}let q=new xg;q.setAnimationLoop(H),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}},Gw=new $e,Rg=new pt;Rg.set(-1,0,0,0,1,0,0,0,1);function Vw(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ed(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,x=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hw(i,e,t,n){let s={},r={};function a(v,_){let x=_.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,_){let x=s[v.id];x===void 0&&(p(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let _=i.createBuffer(),x=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,y=x.length;S<y;S++){let M=x[S];if(Array.isArray(M))for(let I=0,A=M.length;I<A;I++)h(M[I],S,I,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,x,w){if(f(v,_,x,w)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let I=0;I<y.length;I++){let A=y[I],L=b(A,!0);u(A,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,_,x){typeof v=="number"||typeof v=="boolean"?_[x]=v:v.isMatrix3?(_[x]=v.elements[0],_[x+1]=v.elements[1],_[x+2]=v.elements[2],_[x+3]=0,_[x+4]=v.elements[3],_[x+5]=v.elements[4],_[x+6]=v.elements[5],_[x+7]=0,_[x+8]=v.elements[6],_[x+9]=v.elements[7],_[x+10]=v.elements[8],_[x+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-x),x):v.toArray(_,x)}function f(v,_,x,w){let S=v.value,y=_+"_"+x;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);let M=w[y],I=!1;for(let A=0;A<S.length;A++)d(S[A],M,A)===!0&&(I=!0);return I}return d(S,w,y)}function d(v,_,x){if(_[x]===void 0)return typeof v=="number"||typeof v=="boolean"?_[x]=v:ArrayBuffer.isView(v)?_[x]=v.slice():_[x]=v.clone(),!0;{let w=_[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let _=v.uniforms,x=0,w=16;for(let y=0,M=_.length;y<M;y++){let I=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,L=I.length;A<L;A++){let N=I[A],F=Array.isArray(N.value)?N.value:[N.value],E=Array.isArray(_[y])||Array.isArray(N.value),U=x;for(let z=0,X=F.length;z<X;z++){let V=F[z],G=b(V,E),ne=x%w,H=ne%G.boundary,q=ne+H;x+=H,q!==0&&w-q<G.storage&&(x+=w-q),z===0&&(U=x),x+=G.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((x-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let S=x%w;return S>0&&(x+=w-S),v.__size=x,v.__cache={},this}function b(v,_){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):at("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let _=v.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ww=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function qw(){return Gi===null&&(Gi=new ui(Ww,16,16,Xs,Cn),Gi.name="DFG_LUT",Gi.minFilter=xt,Gi.magFilter=xt,Gi.wrapS=on,Gi.wrapT=on,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var js=class{constructor(e={}){let{canvas:t=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,g=new Set([dh,fh,uh]),m=new Set([On,Jn,Oa,Ir,ch,hh]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,S=null,y=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,F=null,E=null,U=null;this._outputColorSpace=qe;let K=0,z=0,X=null,V=-1,G=null,ne=new ot,H=new ot,q=null,j=new Ge(0),Y=0,ee=t.width,me=t.height,Z=1,W=null,pe=null,Te=new ot(0,0,ee,me),Le=new ot(0,0,ee,me),Ce=!1,ie=new Vs,xe=new Oc,he=!1,ve=!1,P=new $e,J=new R,se=new ot,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ee(){return X===null?Z:1}let B=n;function oe(C,te){return t.getContext(C,te)}let be,Fe,$,ze,De,Ne,D,T,Q,we,ge,Ie,Oe,le,Se,Re,k,ae,O,re,de,Ae,ke;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Be,!1),B===null){let te="webgl2";if(B=oe(te,C),B===null)throw oe(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(C){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ut("WebGLRenderer: "+C.message),C}function je(){be=new nM(B),be.init(),de=new kw(B,be),Fe=new q_(B,be,e,de),$=new Uw(B,be),Fe.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),F=B.createFramebuffer(),E=B.createFramebuffer(),U=B.createFramebuffer(),ze=new rM(B),De=new Mw,Ne=new Ow(B,be,$,De,Fe,de,ze),D=new tM(A),T=new oy(B),Ae=new H_(B,T),Q=new iM(B,T,ze,Ae),we=new oM(B,Q,T,Ae,ze),ae=new aM(B,Fe,Ne),Se=new X_(De),ge=new _w(A,D,be,Fe,Ae,Se),Ie=new Vw(A,De),Oe=new Sw,le=new Pw(be),k=new V_(A,D,$,we,p,l),Re=new Nw(A,we,Fe),ke=new Hw(B,ze,Fe,$),O=new W_(B,be,ze),re=new sM(B,be,ze),ze.programs=ge.programs,A.capabilities=Fe,A.extensions=be,A.properties=De,A.renderLists=Oe,A.shadowMap=Re,A.state=$,A.info=ze}b!==On&&(I=new cM(b,t.width,t.height,o,s,r));let Pe=new xd(A,B);this.xr=Pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(ee,me,!1))},this.getSize=function(C){return C.set(ee,me)},this.setSize=function(C,te,ye=!0){if(Pe.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=C,me=te,t.width=Math.floor(C*Z),t.height=Math.floor(te*Z),ye===!0&&(t.style.width=C+"px",t.style.height=te+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,te)},this.getDrawingBufferSize=function(C){return C.set(ee*Z,me*Z).floor()},this.setDrawingBufferSize=function(C,te,ye){ee=C,me=te,Z=ye,t.width=Math.floor(C*ye),t.height=Math.floor(te*ye),this.setViewport(0,0,C,te)},this.setEffects=function(C){if(b===On){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let te=0;te<C.length;te++)if(C[te].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(Te)},this.setViewport=function(C,te,ye,ce){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,te,ye,ce),$.viewport(ne.copy(Te).multiplyScalar(Ee()).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,te,ye,ce){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,te,ye,ce),$.scissor(H.copy(Le).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){$.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){pe=C},this.getClearColor=function(C){return C.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(C=!0,te=!0,ye=!0){let ce=0;if(C){let fe=!1;if(X!==null){let We=X.texture.format;fe=g.has(We)}if(fe){let We=X.texture.type,et=m.has(We),He=k.getClearColor(),Ze=k.getClearAlpha(),rt=He.r,bt=He.g,Tt=He.b;et?(v[0]=rt,v[1]=bt,v[2]=Tt,v[3]=Ze,B.clearBufferuiv(B.COLOR,0,v)):(_[0]=rt,_[1]=bt,_[2]=Tt,_[3]=Ze,B.clearBufferiv(B.COLOR,0,_))}else ce|=B.COLOR_BUFFER_BIT}te&&(ce|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(ce|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&B.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),k.dispose(),Oe.dispose(),le.dispose(),Ne.dispose(),De.dispose(),D.dispose(),we.dispose(),Q.dispose(),Ae.dispose(),ke.dispose(),ge.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Xl),Pe.removeEventListener("sessionend",jl),ts.stop()};function Xe(C){C.preventDefault(),Oo("WebGLRenderer: Context Lost."),L=!0}function Ke(){Oo("WebGLRenderer: Context Restored."),L=!1;let C=ze.autoReset,te=Re.enabled,ye=Re.autoUpdate,ce=Re.needsUpdate,fe=Re.type;je(),ze.autoReset=C,Re.enabled=te,Re.autoUpdate=ye,Re.needsUpdate=ce,Re.type=fe}function Be(C){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function mt(C){let te=C.target;te.removeEventListener("dispose",mt),Dt(te)}function Dt(C){yn(C),De.remove(C)}function yn(C){let te=De.get(C).programs;te!==void 0&&(te.forEach(function(ye){ge.releaseProgram(ye)}),C.isShaderMaterial&&ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,te,ye,ce,fe,We){te===null&&(te=_e);let et=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,He=Ax(C,te,ye,ce,fe);$.setMaterial(ce,et);let Ze=ye.index,rt=1;if(ce.wireframe===!0){if(Ze=Q.getWireframeAttribute(ye),Ze===void 0)return;rt=2}let bt=ye.drawRange,Tt=ye.attributes.position,tt=bt.start*rt,Et=(bt.start+bt.count)*rt;We!==null&&(tt=Math.max(tt,We.start*rt),Et=Math.min(Et,(We.start+We.count)*rt)),Ze!==null?(tt=Math.max(tt,0),Et=Math.min(Et,Ze.count)):Tt!=null&&(tt=Math.max(tt,0),Et=Math.min(Et,Tt.count));let ln=Et-tt;if(ln<0||ln===1/0)return;Ae.setup(fe,ce,He,ye,Ze);let Ht,Gt=O;if(Ze!==null&&(Ht=T.get(Ze),Gt=re,Gt.setIndex(Ht)),fe.isMesh)ce.wireframe===!0?($.setLineWidth(ce.wireframeLinewidth*Ee()),Gt.setMode(B.LINES)):Gt.setMode(B.TRIANGLES);else if(fe.isLine){let In=ce.linewidth;In===void 0&&(In=1),$.setLineWidth(In*Ee()),fe.isLineSegments?Gt.setMode(B.LINES):fe.isLineLoop?Gt.setMode(B.LINE_LOOP):Gt.setMode(B.LINE_STRIP)}else fe.isPoints?Gt.setMode(B.POINTS):fe.isSprite&&Gt.setMode(B.TRIANGLES);if(fe.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Gt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let In=fe._multiDrawStarts,nt=fe._multiDrawCounts,zn=fe._multiDrawCount,Ft=Ze?T.get(Ze).bytesPerElement:1,ar=De.get(ce).currentProgram.getUniforms();for(let Ln=0;Ln<zn;Ln++)ar.setValue(B,"_gl_DrawID",Ln),Gt.render(In[Ln]/Ft,nt[Ln])}else if(fe.isInstancedMesh)Gt.renderInstances(tt,ln,fe.count);else if(ye.isInstancedBufferGeometry){let In=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,nt=Math.min(ye.instanceCount,In);Gt.renderInstances(tt,ln,nt)}else Gt.render(tt,ln)};function rr(C,te,ye,ce){N!==null&&C.isNodeMaterial&&N.setObject(ce,C),he===!0&&Se.setState(C,ye,!1),C.transparent===!0&&C.side===Ot&&C.forceSinglePass===!1?(C.side=jt,C.needsUpdate=!0,bo(C,te,ce),C.side=Un,C.needsUpdate=!0,bo(C,te,ce),C.side=Ot):bo(C,te,ce)}this.compile=function(C,te,ye=null){ye===null&&(ye=C),N!==null&&N.renderStart(C,te,ye),S=le.get(ye),S.init(te),M.push(S),ye.traverseVisible(function(fe){fe.isLight&&fe.layers.test(te.layers)&&(S.pushLight(fe),fe.castShadow&&S.pushShadow(fe))}),C!==ye&&C.traverseVisible(function(fe){fe.isLight&&fe.layers.test(te.layers)&&(S.pushLight(fe),fe.castShadow&&S.pushShadow(fe))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),ve=this.localClippingEnabled,he=Se.init(this.clippingPlanes,ve),he===!0&&Se.setGlobalState(this.clippingPlanes,te),N!==null&&Re.render(S.state.shadowsArray,ye,te);let ce=new Set;return C.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let We=fe.material;if(We)if(Array.isArray(We))for(let et=0;et<We.length;et++){let He=We[et];rr(He,ye,te,fe),ce.add(He)}else rr(We,ye,te,fe),ce.add(We)}),S=M.pop(),N!==null&&N.renderEnd(),ce},this.compileAsync=function(C,te,ye=null){let ce=this.compile(C,te,ye);return new Promise(fe=>{function We(){if(ce.forEach(function(et){let Ze=De.get(et).currentProgram;(Ze===void 0||Ze.isReady())&&ce.delete(et)}),ce.size===0){fe(C);return}setTimeout(We,10)}be.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let Fi=null;function Uu(C){Fi&&Fi(C)}function Xl(){ts.stop()}function jl(){ts.start()}let ts=new xg;ts.setAnimationLoop(Uu),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(C){Fi=C,Pe.setAnimationLoop(C),C===null?ts.stop():ts.start()},Pe.addEventListener("sessionstart",Xl),Pe.addEventListener("sessionend",jl),this.render=function(C,te){if(te!==void 0&&te.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(C,te);let ye=Pe.enabled===!0&&Pe.isPresenting===!0,ce=I!==null&&(X===null||ye)&&I.begin(A,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(te),te=Pe.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,te,X),S=le.get(C,M.length),S.init(te),S.state.textureUnits=Ne.getTextureUnits(),M.push(S),P.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?xe.setFromArrayCamera(te):ie.setFromProjectionMatrix(P,hi,te.reversedDepth),ve=this.localClippingEnabled,he=Se.init(this.clippingPlanes,ve),w=Oe.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let et=A.xr.getDepthSensingMesh();et!==null&&go(et,te,-1/0,A.sortObjects)}go(C,te,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(W,pe),Me=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Me&&k.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),he===!0&&Se.beginShadows();let fe=S.state.shadowsArray;if(Re.render(fe,C,te),he===!0&&Se.endShadows(),(ce&&I.hasRenderPass())===!1){let et=w.opaque,He=w.transmissive;if(S.setupLights(),te.isArrayCamera){let Ze=te.cameras;if(He.length>0)for(let rt=0,bt=Ze.length;rt<bt;rt++){let Tt=Ze[rt];am(et,He,C,Tt)}Me&&k.render(C);for(let rt=0,bt=Ze.length;rt<bt;rt++){let Tt=Ze[rt];rm(w,C,Tt,Tt.viewport)}}else He.length>0&&am(et,He,C,te),Me&&k.render(C),rm(w,C,te)}X!==null&&z===0&&(Ne.updateMultisampleRenderTarget(X),Ne.updateRenderTargetMipmap(X)),ce&&I.end(A),C.isScene===!0&&C.onAfterRender(A,C,te),Ae.resetDefaultState(),V=-1,G=null,M.pop(),M.length>0?(S=M[M.length-1],Ne.setTextureUnits(S.state.textureUnits),he===!0&&Se.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,N!==null&&N.renderEnd()};function go(C,te,ye,ce){if(C.visible===!1)return;if(C.layers.test(te.layers)){if(C.isGroup)ye=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(te);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let et=te.isArrayCamera?xe:ie;if(!C.frustumCulled||C.intersectsFrustum(et)){ce&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(P);let He=we.update(C),Ze=C.material;Ze.visible&&w.push(C,He,Ze,ye,se.z,null,te)}}else if(C.isMesh||C.isLine||C.isPoints){let et=te.isArrayCamera?xe:ie;if(!C.frustumCulled||C.intersectsFrustum(et)){let He=we.update(C),Ze=C.material;if(ce&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),se.copy(He.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(P)),Array.isArray(Ze)){let rt=He.groups;for(let bt=0,Tt=rt.length;bt<Tt;bt++){let tt=rt[bt],Et=Ze[tt.materialIndex];Et&&Et.visible&&w.push(C,He,Et,ye,se.z,tt,te)}}else Ze.visible&&w.push(C,He,Ze,ye,se.z,null,te)}}}let We=C.children;for(let et=0,He=We.length;et<He;et++)go(We[et],te,ye,ce)}function rm(C,te,ye,ce){let{opaque:fe,transmissive:We,transparent:et}=C;S.setupLightsView(ye),he===!0&&Se.setGlobalState(A.clippingPlanes,ye),ce&&$.viewport(ne.copy(ce)),fe.length>0&&Kl(fe,te,ye),We.length>0&&Kl(We,te,ye),et.length>0&&Kl(et,te,ye),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function am(C,te,ye,ce){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ce.id]===void 0){let tt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ce.id]=new hn(1,1,{generateMipmaps:!0,type:tt?Cn:On,minFilter:dn,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let We=S.state.transmissionRenderTarget[ce.id],et=ce.viewport||ne;We.setSize(et.z*A.transmissionResolutionScale,et.w*A.transmissionResolutionScale);let He=A.getRenderTarget(),Ze=A.getActiveCubeFace(),rt=A.getActiveMipmapLevel();A.setRenderTarget(We),A.getClearColor(j),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),Me&&k.render(ye);let bt=A.toneMapping;A.toneMapping=ni;let Tt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),S.setupLightsView(ce),he===!0&&Se.setGlobalState(A.clippingPlanes,ce),Kl(C,ye,ce),Ne.updateMultisampleRenderTarget(We),Ne.updateRenderTargetMipmap(We),be.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Et=0,ln=te.length;Et<ln;Et++){let Ht=te[Et],{object:Gt,geometry:In,material:nt,group:zn}=Ht;if(nt.side===Ot&&Gt.layers.test(ce.layers)){let Ft=nt.side;nt.side=jt,nt.needsUpdate=!0,om(Gt,ye,ce,In,nt,zn),nt.side=Ft,nt.needsUpdate=!0,tt=!0}}tt===!0&&(Ne.updateMultisampleRenderTarget(We),Ne.updateRenderTargetMipmap(We))}A.setRenderTarget(He,Ze,rt),A.setClearColor(j,Y),Tt!==void 0&&(ce.viewport=Tt),A.toneMapping=bt}function Kl(C,te,ye){let ce=te.isScene===!0?te.overrideMaterial:null;for(let fe=0,We=C.length;fe<We;fe++){let et=C[fe],{object:He,geometry:Ze,group:rt}=et,bt=et.material;bt.allowOverride===!0&&ce!==null&&(bt=ce),He.layers.test(ye.layers)&&om(He,te,ye,Ze,bt,rt)}}function om(C,te,ye,ce,fe,We){N!==null&&fe.isNodeMaterial&&N.setObject(C,fe),C.onBeforeRender(A,te,ye,ce,fe,We),C.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),fe.onBeforeRender(A,te,ye,ce,C,We),fe.transparent===!0&&fe.side===Ot&&fe.forceSinglePass===!1?(fe.side=jt,fe.needsUpdate=!0,A.renderBufferDirect(ye,te,ce,fe,C,We),fe.side=Un,fe.needsUpdate=!0,A.renderBufferDirect(ye,te,ce,fe,C,We),fe.side=Ot):A.renderBufferDirect(ye,te,ce,fe,C,We),C.onAfterRender(A,te,ye,ce,fe,We)}function lm(C){let te=0;for(let ye of C)ye.texture!==null&&te++;return te}function bo(C,te,ye){te.isScene!==!0&&(te=_e);let ce=De.get(C),fe=S.state.lights,We=S.state.shadowsArray,et=fe.state.version,He=ge.getParameters(C,fe.state,We,te,ye,S.state.lightProbeGridArray),Ze=ge.getProgramCacheKey(He),rt=ce.programs;ce.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?te.environment:null,ce.fog=te.fog;let bt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ce.envMap=D.get(C.envMap||ce.environment,bt),ce.envMapRotation=ce.environment!==null&&C.envMap===null?te.environmentRotation:C.envMapRotation,rt===void 0&&(C.addEventListener("dispose",mt),rt=new Map,ce.programs=rt,ce.programVariants=new Map);let Tt=rt.get(Ze);if(Tt!==void 0){if(ce.currentProgram===Tt&&ce.lightsStateVersion===et)return hm(C,He),Tt}else He.uniforms=ge.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,ye,He),C.onBeforeCompile(He,A),Tt=ge.acquireProgram(He,Ze),rt.set(Ze,Tt),ce.uniforms=He.uniforms;let tt=ce.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(tt.clippingPlanes=Se.uniform),hm(C,He),ce.needsLights=Ex(C),ce.lightsStateVersion=et,ce.needsLights&&(tt.ambientLightColor.value=fe.state.ambient,tt.lightProbe.value=fe.state.probe,tt.sunLights.value=fe.state.sun,tt.sunLightShadows.value=fe.state.sunShadow,tt.directionalLights.value=fe.state.directional,tt.directionalLightShadows.value=fe.state.directionalShadow,tt.spotLights.value=fe.state.spot,tt.spotLightShadows.value=fe.state.spotShadow,tt.rectAreaLights.value=fe.state.rectArea,tt.ltc_1.value=fe.state.rectAreaLTC1,tt.ltc_2.value=fe.state.rectAreaLTC2,tt.pointLights.value=fe.state.point,tt.pointLightShadows.value=fe.state.pointShadow,tt.hemisphereLights.value=fe.state.hemi,tt.sunShadowMatrix.value=fe.state.sunShadowMatrix,tt.sunShadowCascade.value=fe.state.sunShadowCascade,tt.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,tt.spotLightMatrix.value=fe.state.spotLightMatrix,tt.spotLightMap.value=fe.state.spotLightMap,tt.pointShadowMatrix.value=fe.state.pointShadowMatrix),ce.numLightProbeGrids=lm(S.state.lightProbeGridArray),ce.currentProgram=Tt,ce.uniformsList=null,Tt}function Sx(C,te,ye,ce,fe){let We=De.get(C),et=We.currentProgram.id+","+ce+","+fe,He=We.programVariants.get(et);return He===void 0?(He=bo(C,te,ye),We.programVariants.set(et,He)):(We.currentProgram=He,We.uniformsList=null,We.outputColorSpace=ce,We.toneMapping=fe),He}function cm(C){if(C.uniformsList===null){let te=C.currentProgram.getUniforms();C.uniformsList=za.seqWithValue(te.seq,C.uniforms)}return C.uniformsList}function hm(C,te){let ye=De.get(C);ye.outputColorSpace=te.outputColorSpace,ye.batching=te.batching,ye.batchingColor=te.batchingColor,ye.instancing=te.instancing,ye.instancingColor=te.instancingColor,ye.instancingMorph=te.instancingMorph,ye.skinning=te.skinning,ye.morphTargets=te.morphTargets,ye.morphNormals=te.morphNormals,ye.morphColors=te.morphColors,ye.morphTargetsCount=te.morphTargetsCount,ye.numClippingPlanes=te.numClippingPlanes,ye.numIntersection=te.numClipIntersection,ye.vertexAlphas=te.vertexAlphas,ye.vertexTangents=te.vertexTangents,ye.toneMapping=te.toneMapping}function Ax(C,te,ye,ce,fe){te.isScene!==!0&&(te=_e),Ne.resetTextureUnits();let We=te.fog,et=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?te.environment:null,He=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:St.workingColorSpace,Ze=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,rt=D.get(ce.envMap||et,Ze),bt=ce.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,Tt=!!ye.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),tt=!!ye.morphAttributes.position,Et=!!ye.morphAttributes.normal,ln=!!ye.morphAttributes.color,Ht=ni;ce.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ht=A.toneMapping);let Gt=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,In=Gt!==void 0?Gt.length:0,nt=De.get(ce),zn=S.state.lights;if(he===!0&&(ve===!0||C!==G)){let Qt=C===G&&ce.id===V;Se.setState(ce,C,Qt)}let Ft=!1,ar=!1;ce.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==zn.state.version||fe.isBatchedMesh&&nt.batching===!1||!fe.isBatchedMesh&&nt.batching===!0||fe.isBatchedMesh&&nt.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&nt.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&nt.instancing===!1||!fe.isInstancedMesh&&nt.instancing===!0||fe.isSkinnedMesh&&nt.skinning===!1||!fe.isSkinnedMesh&&nt.skinning===!0||fe.isInstancedMesh&&nt.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&nt.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&nt.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&nt.instancingMorph===!1&&fe.morphTexture!==null||nt.envMap!==rt||ce.fog===!0&&nt.fog!==We||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Se.numPlanes||nt.numIntersection!==Se.numIntersection)||nt.vertexAlphas!==bt||nt.vertexTangents!==Tt||nt.morphTargets!==tt||nt.morphNormals!==Et||nt.morphColors!==ln||nt.morphTargetsCount!==In||nt.numLightProbeGrids!==lm(S.state.lightProbeGridArray)?Ft=!0:(nt.outputColorSpace!==He||nt.toneMapping!==Ht)&&(ar=!0):(Ft=!0,nt.__version=ce.version);let Ln=nt.currentProgram;(Ft===!0||ar===!0)&&(Ln=ar===!0?Sx(ce,te,fe,He,Ht):bo(ce,te,fe),N&&ce.isNodeMaterial&&N.onUpdateProgram(ce,Ln,nt));let Yl=!1,Fs=!1,or=!1,It=Ln.getUniforms(),An=nt.uniforms;if($.useProgram(Ln.program)&&(Yl=!0,Fs=!0,or=!0),ce.id!==V&&(V=ce.id,Fs=!0),Yl||G!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(B,"projectionMatrix",C.projectionMatrix),It.setValue(B,"viewMatrix",C.matrixWorldInverse);let _n=It.map.cameraPosition;_n!==void 0&&_n.setValue(B,J.setFromMatrixPosition(C.matrixWorld)),Fe.logarithmicDepthBuffer&&It.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&It.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,Fs=!0,or=!0)}if(nt.needsLights&&(zn.state.sunShadowMap.length>0&&It.setValue(B,"sunShadowMap",zn.state.sunShadowMap,Ne),zn.state.directionalShadowMap.length>0&&It.setValue(B,"directionalShadowMap",zn.state.directionalShadowMap,Ne),zn.state.spotShadowMap.length>0&&It.setValue(B,"spotShadowMap",zn.state.spotShadowMap,Ne),zn.state.pointShadowMap.length>0&&It.setValue(B,"pointShadowMap",zn.state.pointShadowMap,Ne)),fe.isSkinnedMesh){It.setOptional(B,fe,"bindMatrix"),It.setOptional(B,fe,"bindMatrixInverse");let Qt=fe.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),It.setValue(B,"boneTexture",Qt.boneTexture,Ne))}fe.isBatchedMesh&&(It.setOptional(B,fe,"batchingTexture"),It.setValue(B,"batchingTexture",fe._matricesTexture,Ne),It.setOptional(B,fe,"batchingIdTexture"),It.setValue(B,"batchingIdTexture",fe._indirectTexture,Ne),It.setOptional(B,fe,"batchingColorTexture"),fe._colorsTexture!==null&&It.setValue(B,"batchingColorTexture",fe._colorsTexture,Ne));let bi=ye.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&ae.update(fe,ye,Ln),(Fs||nt.receiveShadow!==fe.receiveShadow)&&(nt.receiveShadow=fe.receiveShadow,It.setValue(B,"receiveShadow",fe.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&te.environment!==null&&(An.envMapIntensity.value=te.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=qw()),Fs){if(It.setValue(B,"toneMappingExposure",A.toneMappingExposure),nt.needsLights&&Tx(An,or),We&&ce.fog===!0&&Ie.refreshFogUniforms(An,We),Ie.refreshMaterialUniforms(An,ce,Z,me,S.state.transmissionRenderTarget[C.id]),nt.needsLights&&nt.numLightProbeGrids>0){let Qt=x,_n=0;for(let ns of S.state.lightProbeGridArray)ns.texture!==null&&(Qt.textures[_n]=ns.texture,Qt.min[_n]=ns.boundingBox.min,Qt.max[_n]=ns.boundingBox.max,Qt.resolution[_n]=ns.resolution,_n++);for(let ns in Qt)Qt[ns].length=_n;An.probesSH.value=Qt.textures,An.probesMin.value=Qt.min,An.probesMax.value=Qt.max,An.probesResolution.value=Qt.resolution}za.upload(B,cm(nt),An,Ne)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(za.upload(B,cm(nt),An,Ne),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&It.setValue(B,"center",fe.center),It.setValue(B,"modelViewMatrix",fe.modelViewMatrix),It.setValue(B,"normalMatrix",fe.normalMatrix),It.setValue(B,"modelMatrix",fe.matrixWorld),ce.uniformsGroups!==void 0){let Qt=ce.uniformsGroups;for(let _n=0,ns=Qt.length;_n<ns;_n++){let fm=Qt[_n];ke.update(fm,Ln),ke.bind(fm,Ln)}}return Ln}function Tx(C,te){C.ambientLightColor.needsUpdate=te,C.lightProbe.needsUpdate=te,C.sunLights.needsUpdate=te,C.sunLightShadows.needsUpdate=te,C.directionalLights.needsUpdate=te,C.directionalLightShadows.needsUpdate=te,C.pointLights.needsUpdate=te,C.pointLightShadows.needsUpdate=te,C.spotLights.needsUpdate=te,C.spotLightShadows.needsUpdate=te,C.rectAreaLights.needsUpdate=te,C.hemisphereLights.needsUpdate=te}function Ex(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,te,ye){let ce=De.get(C);ce.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),De.get(C.texture).__webglTexture=te,De.get(C.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ye,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,te){let ye=De.get(C);ye.__webglFramebuffer=te,ye.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(C,te=0,ye=0){X=C,K=te,z=ye;let ce=null,fe=!1,We=!1;if(C){let He=De.get(C);if(He.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(B.FRAMEBUFFER,He.__webglFramebuffer),ne.copy(C.viewport),H.copy(C.scissor),q=C.scissorTest,$.viewport(ne),$.scissor(H),$.setScissorTest(q),V=-1;return}else if(He.__webglFramebuffer===void 0)Ne.setupRenderTarget(C);else if(He.__hasExternalTextures)Ne.rebindTextures(C,De.get(C.texture).__webglTexture,De.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let bt=C.depthTexture;if(He.__boundDepthTexture!==bt){if(bt!==null&&De.has(bt)&&(C.width!==bt.image.width||C.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(We=!0);let rt=De.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(rt[te])?ce=rt[te][ye]:ce=rt[te],fe=!0):C.samples>0&&Ne.useMultisampledRTT(C)===!1?ce=De.get(C).__webglMultisampledFramebuffer:Array.isArray(rt)?ce=rt[ye]:ce=rt,ne.copy(C.viewport),H.copy(C.scissor),q=C.scissorTest}else ne.copy(Te).multiplyScalar(Z).floor(),H.copy(Le).multiplyScalar(Z).floor(),q=Ce;if(ye!==0&&(ce=F),$.bindFramebuffer(B.FRAMEBUFFER,ce)&&$.drawBuffers(C,ce),$.viewport(ne),$.scissor(H),$.setScissorTest(q),fe){let He=De.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+te,He.__webglTexture,ye)}else if(We){let He=te;for(let Ze=0;Ze<C.textures.length;Ze++){let rt=De.get(C.textures[Ze]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ze,rt.__webglTexture,ye,He)}}else if(C!==null&&ye!==0){let He=De.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,He.__webglTexture,ye)}V=-1};function um(C){let te=De.get(C);return(te.__readFormat!==C.format||te.__readType!==C.type)&&(te.__readFormat=C.format,te.__readType=C.type,te.__formatReadable=Fe.textureFormatReadable(C.format),te.__typeReadable=Fe.textureTypeReadable(C.type)),te}this.readRenderTargetPixels=function(C,te,ye,ce,fe,We,et,He=0){if(!(C&&C.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){$.bindFramebuffer(B.FRAMEBUFFER,Ze);try{let rt=C.textures[He],bt=rt.format,Tt=rt.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+He);let tt=um(rt);if(tt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=C.width-ce&&ye>=0&&ye<=C.height-fe&&B.readPixels(te,ye,ce,fe,de.convert(bt),de.convert(Tt),We)}finally{let rt=X!==null?De.get(X).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(C,te,ye,ce,fe,We,et,He=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=De.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(te>=0&&te<=C.width-ce&&ye>=0&&ye<=C.height-fe){$.bindFramebuffer(B.FRAMEBUFFER,Ze);let rt=C.textures[He],bt=rt.format,Tt=rt.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+He);let tt=um(rt);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.bufferData(B.PIXEL_PACK_BUFFER,We.byteLength,B.STREAM_READ),B.readPixels(te,ye,ce,fe,de.convert(bt),de.convert(Tt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ln=X!==null?De.get(X).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,ln);let Ht=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await z0(B,Ht,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,We),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Et),B.deleteSync(Ht),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,te=null,ye=0){let ce=Math.pow(2,-ye),fe=Math.floor(C.image.width*ce),We=Math.floor(C.image.height*ce),et=te!==null?te.x:0,He=te!==null?te.y:0;Ne.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,ye,0,0,et,He,fe,We),$.unbindTexture()},this.copyTextureToTexture=function(C,te,ye=null,ce=null,fe=0,We=0){let et,He,Ze,rt,bt,Tt,tt,Et,ln,Ht=C.isCompressedTexture?C.mipmaps[We]:C.image;if(ye!==null)et=ye.max.x-ye.min.x,He=ye.max.y-ye.min.y,Ze=ye.isBox3?ye.max.z-ye.min.z:1,rt=ye.min.x,bt=ye.min.y,Tt=ye.isBox3?ye.min.z:0;else{let It=Math.pow(2,-fe);et=Math.floor(Ht.width*It),He=Math.floor(Ht.height*It),C.isDataArrayTexture?Ze=Ht.depth:C.isData3DTexture?Ze=Math.floor(Ht.depth*It):Ze=1,rt=0,bt=0,Tt=0}ce!==null?(tt=ce.x,Et=ce.y,ln=ce.z):(tt=0,Et=0,ln=0);let Gt=de.convert(te.format),In=de.convert(te.type),nt;te.isData3DTexture?(Ne.setTexture3D(te,0),nt=B.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Ne.setTexture2DArray(te,0),nt=B.TEXTURE_2D_ARRAY):(Ne.setTexture2D(te,0),nt=B.TEXTURE_2D),$.activeTexture(B.TEXTURE0),$.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,te.flipY),$.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),$.pixelStorei(B.UNPACK_ALIGNMENT,te.unpackAlignment);let zn=$.getParameter(B.UNPACK_ROW_LENGTH),Ft=$.getParameter(B.UNPACK_IMAGE_HEIGHT),ar=$.getParameter(B.UNPACK_SKIP_PIXELS),Ln=$.getParameter(B.UNPACK_SKIP_ROWS),Yl=$.getParameter(B.UNPACK_SKIP_IMAGES);$.pixelStorei(B.UNPACK_ROW_LENGTH,Ht.width),$.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ht.height),$.pixelStorei(B.UNPACK_SKIP_PIXELS,rt),$.pixelStorei(B.UNPACK_SKIP_ROWS,bt),$.pixelStorei(B.UNPACK_SKIP_IMAGES,Tt);let Fs=C.isDataArrayTexture||C.isData3DTexture,or=te.isDataArrayTexture||te.isData3DTexture;if(C.isDepthTexture){let It=De.get(C),An=De.get(te),bi=De.get(It.__renderTarget),Qt=De.get(An.__renderTarget);$.bindFramebuffer(B.READ_FRAMEBUFFER,bi.__webglFramebuffer),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let _n=0;_n<Ze;_n++)Fs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(C).__webglTexture,fe,Tt+_n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(te).__webglTexture,We,ln+_n)),B.blitFramebuffer(rt,bt,rt+et,bt+He,tt,Et,tt+et,Et+He,B.DEPTH_BUFFER_BIT,B.NEAREST);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(fe!==0||C.isRenderTargetTexture||De.has(C)){let It=De.get(C),An=De.get(te);$.bindFramebuffer(B.READ_FRAMEBUFFER,E),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let bi=0;bi<Ze;bi++)Fs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.__webglTexture,fe,Tt+bi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,fe),or?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,An.__webglTexture,We,ln+bi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,An.__webglTexture,We),fe!==0?B.blitFramebuffer(rt,bt,rt+et,bt+He,tt,Et,tt+et,Et+He,B.COLOR_BUFFER_BIT,B.NEAREST):or?B.copyTexSubImage3D(nt,We,tt,Et,ln+bi,rt,bt,et,He):B.copyTexSubImage2D(nt,We,tt,Et,rt,bt,et,He);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else or?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(nt,We,tt,Et,ln,et,He,Ze,Gt,In,Ht.data):te.isCompressedArrayTexture?B.compressedTexSubImage3D(nt,We,tt,Et,ln,et,He,Ze,Gt,Ht.data):B.texSubImage3D(nt,We,tt,Et,ln,et,He,Ze,Gt,In,Ht):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,We,tt,Et,et,He,Gt,In,Ht.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,We,tt,Et,Ht.width,Ht.height,Gt,Ht.data):B.texSubImage2D(B.TEXTURE_2D,We,tt,Et,et,He,Gt,In,Ht);$.pixelStorei(B.UNPACK_ROW_LENGTH,zn),$.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ft),$.pixelStorei(B.UNPACK_SKIP_PIXELS,ar),$.pixelStorei(B.UNPACK_SKIP_ROWS,Ln),$.pixelStorei(B.UNPACK_SKIP_IMAGES,Yl),We===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&B.generateMipmap(nt),$.unbindTexture()},this.initRenderTarget=function(C){De.get(C).__webglFramebuffer===void 0&&Ne.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ne.setTextureCube(C,0):C.isData3DTexture?Ne.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ne.setTexture2DArray(C,0):Ne.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){K=0,z=0,X=null,$.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function Pg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let p=Cg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Cg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Je(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let b=h.getComponent(f,p);o.setComponent(f+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function vd(i,e){if(e===Hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ba||e===vl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ba)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Va(i){let e=new Map,t=new Map,n=i.clone();return Ig(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ig(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ig(i.children[n],e.children[n],t)}var Ti=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Qh(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qh(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vs.extractUrlBase(e);a=vs.resolveURL(c,this.path)}else a=vs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Pa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ug){try{a[At.KHR_BINARY_GLTF]=new Gd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Kd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case At.KHR_MATERIALS_UNLIT:a[u]=new Sd;break;case At.KHR_DRACO_MESH_COMPRESSION:a[u]=new Vd(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[u]=new Hd;break;case At.KHR_MESH_QUANTIZATION:a[u]=new Wd;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Xw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wd=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Vn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yn(h),c.distance=u;break;case"spot":c=new Si(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Sd=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,qe))}return Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Fd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qe)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Qh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},zd=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let b=new $e,g=new R,m=new Pt,v=new R(1,1,1),_=new fs(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),_.setMatrixAt(w,b.compose(g,m,v));let x=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];_.instanceColor=new Hn(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){let y=_.geometry;x=new dt,x.name=y.name;for(let M in y.attributes)x.setAttribute(M,y.attributes[M]);for(let M in y.morphAttributes)x.morphAttributes[M]=y.morphAttributes[M];y.index!==null&&x.setIndex(y.index),x.morphTargetsRelative=y.morphTargetsRelative;for(let M of y.groups)x.addGroup(M.start,M.count,M.materialIndex);y.boundingBox!==null&&(x.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(x.boundingSphere=y.boundingSphere.clone()),x.drawRange.start=y.drawRange.start,x.drawRange.count=y.drawRange.count,x.userData=Object.assign({},y.userData),_.geometry=x}let S=l[w];x.setAttribute(w,new Hn(S.array,S.itemSize,S.normalized))}Rt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ug="glTF",Tl=12,Lg={JSON:1313821514,BIN:5130562},Gd=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Tl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Tl,r=new DataView(e,Tl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Lg.JSON){let c=new Uint8Array(e,Tl+a,o);this.content=n.decode(c)}else if(l===Lg.BIN){let c=Tl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Xd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Xd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ha[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let b=d.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(d)},o,c,Vn,f)})})}},Hd=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Wd=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},eu=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,b=p-c,g=-2*d+3*f,m=d-f,v=1-g,_=m-f+u;for(let x=0;x!==o;x++){let w=a[b+x+o],S=a[b+x+l]*h,y=a[p+x+o],M=a[p+x]*h;r[x]=v*w+_*S+g*y+m*M}return r}},jw=new Pt,qd=class extends eu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return jw.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dg={9728:tn,9729:xt,9984:oh,9985:Ua,9986:Pr,9987:dn},Fg={33071:on,33648:ma,10497:Tn},yd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kw={CUBICSPLINE:void 0,LINEAR:br,STEP:gr},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Un})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Jw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Zw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $w(i){let e,t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Md(t.attributes):e=i.indices+":"+Md(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Md(i.targets[n]);return e}function Md(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eS=new $e,Kd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new hl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ul(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Dr(r,o,s),Wi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=yd[s.type],o=Ha[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Je(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=yd[s.type],c=Ha[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,g;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(v);_||(b=new c(o,m*d,s.count*d/h),_=new yr(b,d/h),t.cache.add(v,_)),g=new Gs(_,l,f%d/h,p)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),g=new Je(b,l,p);if(s.sparse!==void 0){let m=yd.SCALAR,v=Ha[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,w=new v(a[1],_,s.sparse.count*m),S=new c(a[2],x,s.sparse.count*l);o!==null&&(g=new Je(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,M=w.length;y<M;y++){let I=w[y];if(g.setX(I,S[y*l]),l>=2&&g.setY(I,S[y*l+1]),l>=3&&g.setZ(I,S[y*l+2]),l>=4&&g.setW(I,S[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Dg[f.magFilter]||xt,h.minFilter=Dg[f.minFilter]||dn,h.wrapS=Fg[f.wrapS]||Tn,h.wrapT=Fg[f.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Wt(g);m.needsUpdate=!0,d(m)}),t.load(vs.resolveURL(f,r.path),b,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Wi(f,a),f.userData.mimeType=a.mimeType||Qw(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Sa,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new wa,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return lt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){let u=s[At.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Vn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,qe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ot);let h=r.alphaMode||_d.OPAQUE;if(h===_d.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===_d.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==vt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==vt){let u=r.emissiveFactor;o.emissive=new Ge().setRGB(u[0],u[1],u[2],Vn)}return r.emissiveTexture!==void 0&&a!==vt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,qe)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ng(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=$w(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ng(new dt,c,t),c.mode===di.TRIANGLE_STRIP?f=f.then(d=>vd(d,vl)):c.mode===di.TRIANGLE_FAN&&(f=f.then(d=>vd(d,Ba))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Yw(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let b=h[d],g=a[d],m,v=c[d];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new Ho(b,v):new ue(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===di.LINES)m=new qo(b,v);else if(g.mode===di.LINE_STRIP)m=new Mr(b,v);else if(g.mode===di.LINE_LOOP)m=new Xo(b,v);else if(g.mode===di.POINTS)m=new ds(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Zw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Wi(m,r),g.extensions&&Dr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let f=new it;r.extensions&&Dr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(Kh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Nn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],b=d.target,g=b.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let _=0,x=f.length;_<x;_++){let w=f[_],S=d[_],y=p[_],M=b[_],I=g[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,S,y,M,I);if(A)for(let L=0;L<A.length;L++)m.push(A[L])}let v=new Ar(r,void 0,m);return Wi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,eS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new R().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ma:c.length>1?h=new it:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Wi(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&Dr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Va(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof En||f instanceof Wt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ks[r.path]===Ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ks[r.path]){case Ks.weights:h=ms;break;case Ks.rotation:h=gs;break;case Ks.translation:case Ks.scale:h=Ws;break;default:n.itemSize===1?h=ms:h=Ws;break}let u=s.interpolation!==void 0?Kw[s.interpolation]:br,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let b=new h(l[d]+"."+Ks[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gs?qd:eu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tS(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let h=jd(Ha[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,l=new R;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let b=jd(Ha[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ng(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Xd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return St.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Wi(i,e),tS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Jw(i,e.targets,t):i})}var tu=class extends sn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mt;e.deleteAttribute("uv");let t=new lt({side:jt}),n=new lt,s=new Yn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new fs(e,n,6),o=new Rt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ue(e,Wa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ue(e,Wa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ue(e,Wa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ue(e,Wa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ue(e,Wa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ue(e,Wa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Wa(i){return new ol({color:0,emissive:16777215,emissiveIntensity:i})}var nS=16,iS=8;var nu={beam:0,bolt:1,spill:2,trail:3},Jd=`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`,Yd={transparent:!0,depthWrite:!1,depthTest:!0,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,blendSrcAlpha:kt,blendDstAlpha:fn},iu=1400,sS=`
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
}`,rS=`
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
}`,As=2600,aS=`
attribute vec4 aL; attribute vec4 aK; attribute vec4 aP;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
void main() { vL = aL; vK = aK; vP = aP; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,oS=`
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
}`,Og=1600,lS=.3086,cS=`
uniform vec4 uRect;
attribute vec4 iC; attribute vec4 iW;
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { vUv = position.xy; vW = iW; vKind = iC.w;
  vec2 b = iC.xy + position.xy * iC.z * 1.5;
  gl_Position = vec4((b - uRect.xy) / uRect.zw * 2.0 - 1.0, 0.0, 1.0); }`,hS=`
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { float f = max(0.0, 1.0 - dot(vUv, vUv)); f *= f * vW.x;
  gl_FragColor = vKind < 0.5 ? vec4(f, 0.0, f * vW.y, f * vW.z) : vec4(0.0, f, 0.0, 0.0); }`,uS=`
uniform vec4 uBox;
varying vec3 vW;
void main() { vW = vec3(uBox.x + position.x * uBox.z, 0.09, uBox.y + position.y * uBox.w); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fS=`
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
}`.replace(/LQT/g,lS.toFixed(4));function kg(i,e,t,n,s){let r=new it;r.name="fx",e.add(r);let a=s,o=new ys;o.setAttribute("position",new Je(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let l=["iA","iB","iC","iD"].map(oe=>{let be=new Hn(new Float32Array(iu*4),4);return be.setUsage(Ss),o.setAttribute(oe,be),be});o.instanceCount=0;let c=new gt(Object.assign({uniforms:{uTime:a},vertexShader:sS,fragmentShader:rS,side:Ot},Yd)),h=new ue(o,c);h.frustumCulled=!1,h.renderOrder=6,h.name="fx:quads";let u=c,f=new ue(new ys,u);f.frustumCulled=!1,f.renderOrder=-.4,f.name="fx:flats",f.geometry.setAttribute("position",o.attributes.position),f.geometry.setIndex(o.index);let d=["iA","iB","iC","iD"].map(oe=>{let be=new Hn(new Float32Array(iu*4),4);return be.setUsage(Ss),f.geometry.setAttribute(oe,be),be});f.geometry.instanceCount=0;let p=new dt,b=new Float32Array(As*4*3),g=new Float32Array(As*4*4),m=new Float32Array(As*4*4),v=new Float32Array(As*4*4),_=[["position",b,3],["aL",g,4],["aK",m,4],["aP",v,4]].map(([oe,be,Fe])=>{let $=new Je(be,Fe);return $.setUsage(Ss),p.setAttribute(oe,$),$}),x=As*4>65535?new Uint32Array(As*6):new Uint16Array(As*6);for(let oe=0;oe<As;oe++){let be=oe*4,Fe=oe*6;x[Fe]=be,x[Fe+1]=be+1,x[Fe+2]=be+2,x[Fe+3]=be+1,x[Fe+4]=be+3,x[Fe+5]=be+2}p.setIndex(new Je(x,1)),p.setDrawRange(0,0);let w=new gt(Object.assign({uniforms:{uTime:a},vertexShader:aS,fragmentShader:oS,side:Ot},Yd)),S=new ue(p,w);S.frustumCulled=!1,S.renderOrder=5,S.name="fx:ribbons";let y=new dt,M=new Float32Array(600*4*3),I=new Float32Array(600*16),A=new Float32Array(600*16),L=new Float32Array(600*16),N=[["position",M,3],["aL",I,4],["aK",A,4],["aP",L,4]].map(([oe,be,Fe])=>{let $=new Je(be,Fe);return $.setUsage(Ss),y.setAttribute(oe,$),$});y.setIndex(new Je(x.slice(0,600*6),1)),y.setDrawRange(0,0);let F=new ue(y,w);F.frustumCulled=!1,F.renderOrder=-.45,F.name="fx:spill";let E=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),U=new hn(320,640,{type:E?Cn:On,depthBuffer:!1,stencilBuffer:!1,magFilter:xt,minFilter:xt,generateMipmaps:!1,wrapS:on,wrapT:on}),K=new ys;K.setAttribute("position",o.attributes.position),K.setIndex(o.index);let z=["iC","iW"].map(oe=>{let be=new Hn(new Float32Array(Og*4),4);return be.setUsage(Ss),K.setAttribute(oe,be),be});K.instanceCount=0;let X={value:new ot(0,0,1,1)},V=new gt({uniforms:{uRect:X},vertexShader:cS,fragmentShader:hS,depthTest:!1,depthWrite:!1,transparent:!0,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:kt,blendSrcAlpha:kt,blendDstAlpha:kt}),G=new ue(K,V);G.frustumCulled=!1;let ne=new sn;ne.add(G);let H=new dt;H.setAttribute("position",new Je(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),H.setIndex([0,2,1,0,3,2]);let q={value:new ot(0,0,1,1)},j=new gt(Object.assign({uniforms:{uField:{value:U.texture},uRect:X,uBox:q,uTime:a,uLamp:n},vertexShader:uS,fragmentShader:fS},Yd));j.side=Ot;let Y=new ue(H,j);Y.frustumCulled=!1,Y.renderOrder=-.5,Y.name="fx:liquid",r.add(Y,F,f,S,h);for(let oe of r.children)oe.visible=!1;let ee=new R,me=new R,Z=new R,W=new R,pe=new R,Te=new R,Le=new R,Ce=new R,ie=new R(0,1,0),xe=0,he=0;function ve(oe,be,Fe,$,ze,De,Ne,D,T){if(be<2)return;let Q=$?M:b,we=$?I:g,ge=$?A:m,Ie=$?L:v,Oe=$?600:As,le=0;for(let O=1;O<be;O++)le+=Math.hypot(oe[O*3]-oe[O*3-3],oe[O*3+1]-oe[O*3-2],oe[O*3+2]-oe[O*3-1]);if(le<.001)return;let Se=0,Re=null,k=null,ae=0;for(let O=0;O<be;O++){Le.set(oe[O*3],oe[O*3+1],oe[O*3+2]);let re=Math.max(0,O-1),de=Math.min(be-1,O+1);me.set(oe[re*3],oe[re*3+1],oe[re*3+2]),Z.set(oe[de*3],oe[de*3+1],oe[de*3+2]),W.subVectors(Z,me).normalize(),Te.copy($?ie:Ce.subVectors(ee,Le).normalize()),pe.crossVectors(W,Te),pe.lengthSq()<1e-8&&pe.set(1,0,0),pe.normalize();let Ae=1;if(O>0&&O<be-1){Ce.set(oe[O*3]-me.x,oe[O*3+1]-me.y,oe[O*3+2]-me.z).normalize();let Dt=Ce.cross(Te).normalize();Ae=1/Math.max(.35,Math.abs(Dt.dot(pe)))}O>0&&(Se+=Math.hypot(oe[O*3]-oe[O*3-3],oe[O*3+1]-oe[O*3-2],oe[O*3+2]-oe[O*3-1]));let ke=Se;O===0&&(Le.addScaledVector(W,-Fe),ke=-Fe),O===be-1&&(Le.addScaledVector(W,Fe),ke=le+Fe);let je=Le.x-pe.x*Fe*Ae,Pe=Le.y-pe.y*Fe*Ae,Xe=Le.z-pe.z*Fe*Ae,Ke=Le.x+pe.x*Fe*Ae,Be=Le.y+pe.y*Fe*Ae,mt=Le.z+pe.z*Fe*Ae;if(O>0){let Dt=$?he:xe;if(Dt>=Oe)return;let yn=Dt*4,rr=(Fi,Uu,Xl,jl,ts,go)=>{Q[(yn+Fi)*3]=Uu,Q[(yn+Fi)*3+1]=Xl,Q[(yn+Fi)*3+2]=jl,we.set([ts,go,le,Fe],(yn+Fi)*4),ge.set([ze,De[0],De[1],De[2]],(yn+Fi)*4),Ie.set([Ne,D,T,0],(yn+Fi)*4)};rr(0,Re[0],Re[1],Re[2],ae,-Fe),rr(1,k[0],k[1],k[2],ae,Fe),rr(2,je,Pe,Xe,ke,-Fe),rr(3,Ke,Be,mt,ke,Fe),$?he++:xe++}Re=[je,Pe,Xe],k=[Ke,Be,mt],ae=ke}}let P=new Float32Array(210);function J(oe,be,Fe,$,ze,De){ze[De*3]=oe[0],ze[De*3+1]=oe[1],ze[De*3+2]=oe[2];let Ne=1<<$;for(let D=1;D<=Ne;D++){let T=D/Ne;ze[(De+D)*3]=oe[0]+(be[0]-oe[0])*T,ze[(De+D)*3+1]=oe[1]+(be[1]-oe[1])*T,ze[(De+D)*3+2]=oe[2]+(be[2]-oe[2])*T}for(let D=Ne;D>1;D>>=1)for(let T=D/2;T<Ne;T+=D){let Q=T-D/2,we=T+D/2,ge=Math.hypot(ze[(De+we)*3]-ze[(De+Q)*3],ze[(De+we)*3+1]-ze[(De+Q)*3+1],ze[(De+we)*3+2]-ze[(De+Q)*3+2]);for(let Ie=0;Ie<3;Ie++)ze[(De+T)*3+Ie]=(ze[(De+Q)*3+Ie]+ze[(De+we)*3+Ie])/2+(Math.random()*2-1)*ge*Fe*(Ie===1?.5:1)}return Ne+1}function se(oe){let be=[oe.a[0],oe.a[2],oe.a[1]],Fe=[oe.b[0],oe.b[2],oe.b[1]],$=Math.hypot(Fe[0]-be[0],Fe[1]-be[1],Fe[2]-be[2]);if($<.5)return;let ze=$>60?5:$>25?4:$>8?3:2,De=J(be,Fe,.34,ze,P,0),Ne=oe.w||1,D=oe.c,T=oe.a2==null?1:oe.a2;ve(P,De,2.2+Ne*1.9,!1,nu.bolt,D,T,0,oe.seed||0);let Q=Math.random()<(oe.fork==null?.6:oe.fork)*Math.min(1,$/30)?1+(Math.random()<.4?1:0):0;for(let we=0;we<Q;we++){let ge=1+Math.floor(Math.random()*(De-2)),Ie=[P[ge*3],P[ge*3+1],P[ge*3+2]],Oe=$*(.2+Math.random()*.25),le=Fe[0]-be[0],Se=Fe[2]-be[2],Re=Math.atan2(Se,le)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6),k=[Ie[0]+Math.cos(Re)*Oe,Math.max(.3,Ie[1]+(Math.random()-.5)*Oe*.4),Ie[2]+Math.sin(Re)*Oe],ae=new Float32Array(60),O=J(Ie,k,.38,Math.max(2,ze-2),ae,0);ve(ae,O,1.6+Ne*1.2,!1,nu.bolt,D,T*.7,0,(oe.seed||0)+we+1)}}let _e=new Float32Array(192);function Me(oe,be){xe=0,he=0,ee.setFromMatrixPosition(t.matrixWorld);let Fe=0,$=0,ze=oe&&oe.q,De=oe&&oe.nq||0,[Ne,D,T,Q]=l.map(Re=>Re.array),[we,ge,Ie,Oe]=d.map(Re=>Re.array);for(let Re=0;Re<De;Re++){let k=Re*nS,ae=ze[k+8]>19.5;if(ae?$>=iu:Fe>=iu)continue;let O=(ae?$++:Fe++)*4,re=ae?we:Ne,de=ae?ge:D,Ae=ae?Ie:T,ke=ae?Oe:Q;re[O]=ze[k],re[O+1]=ze[k+2]+(ae?.12:0),re[O+2]=ze[k+1],re[O+3]=ze[k+3],de[O]=ze[k+4],de[O+1]=ze[k+5],de[O+2]=ze[k+6],de[O+3]=ze[k+7],Ae[O]=ze[k+8],Ae[O+1]=ze[k+9],Ae[O+2]=ze[k+10],Ae[O+3]=ze[k+11],ke[O]=ze[k+12],ke[O+1]=ze[k+14],ke[O+2]=ze[k+13],ke[O+3]=ze[k+15]}for(let[Re,k,ae]of[[l,Fe,o],[d,$,f.geometry]])if(ae.instanceCount=k,k)for(let O of Re)O.clearUpdateRanges(),O.addUpdateRange(0,k*4),O.needsUpdate=!0;h.visible=Fe>0,f.visible=$>0;for(let Re of oe&&oe.rb||[]){let k=Re.pts.length/3|0,ae=0;for(let O=0;O<k&&ae<64;O++){let re=Re.pts[O*3],de=Re.pts[O*3+2]+(Re.k===nu.spill?.14:0),Ae=Re.pts[O*3+1];ae&&Math.abs(re-_e[ae*3-3])+Math.abs(de-_e[ae*3-2])+Math.abs(Ae-_e[ae*3-1])<.05||(_e[ae*3]=re,_e[ae*3+1]=de,_e[ae*3+2]=Ae,ae++)}ve(_e,ae,Re.w,Re.k===nu.spill,Re.k,Re.c,Re.a==null?1:Re.a,Re.heat||0,Re.seed||0)}for(let Re of oe&&oe.bolts||[])se(Re);for(let[Re,k,ae,O]of[[_,xe,p,S],[N,he,y,F]])if(ae.setDrawRange(0,k*6),O.visible=k>0,k)for(let re of Re)re.clearUpdateRanges(),re.addUpdateRange(0,k*4*re.itemSize),re.needsUpdate=!0;let le=oe&&oe.lq,Se=oe?Math.min(Og,oe.nl||0):0;if(Y.visible=Se>0,Se){let[Re,k]=z.map(Xe=>Xe.array),ae=1/0,O=1/0,re=-1/0,de=-1/0;for(let Xe=0;Xe<Se;Xe++){let Ke=Xe*iS,Be=Xe*4,mt=le[Ke+2],Dt=le[Ke+3]>.5?2.2:1.6;Re[Be]=le[Ke],Re[Be+1]=le[Ke+1],Re[Be+2]=mt,Re[Be+3]=le[Ke+3],k[Be]=le[Ke+4],k[Be+1]=le[Ke+5],k[Be+2]=le[Ke+6],k[Be+3]=le[Ke+7],ae=Math.min(ae,le[Ke]-mt*Dt),re=Math.max(re,le[Ke]+mt*Dt),O=Math.min(O,le[Ke+1]-mt*Dt),de=Math.max(de,le[Ke+1]+mt*Dt)}K.instanceCount=Se;for(let Xe of z)Xe.clearUpdateRanges(),Xe.addUpdateRange(0,Se*4),Xe.needsUpdate=!0;X.value.set(be.x,be.y,be.w,be.h);let Ae=Math.round(Ee(be.w/1.25,64,512)),ke=Math.round(Ee(be.h/1.25,64,1024));(U.width!==Ae||U.height!==ke)&&U.setSize(Ae,ke);let je=i.getRenderTarget(),Pe=i.autoClear;i.setRenderTarget(U),i.autoClear=!0,i.render(ne,t),i.setRenderTarget(je),i.autoClear=Pe,q.value.set(Math.max(be.x,ae),Math.max(be.y,O),Math.min(be.x+be.w,re)-Math.max(be.x,ae),Math.min(be.y+be.h,de)-Math.max(be.y,O)),(q.value.z<=0||q.value.w<=0)&&(Y.visible=!1)}return{quads:Fe,flats:$,ribbons:xe,spill:he,liquids:Se}}let Ee=(oe,be,Fe)=>oe<be?be:oe>Fe?Fe:oe;async function B(oe){for(let be of r.children)be.visible=!0;o.instanceCount=1,f.geometry.instanceCount=1,K.instanceCount=1,p.setDrawRange(0,6),y.setDrawRange(0,6);try{i.compile(ne,t),await i.compileAsync(r,t,e);let be=i.getRenderTarget();i.setRenderTarget(U),i.render(ne,t),i.setRenderTarget(be),oe&&await oe()}catch{}o.instanceCount=0,f.geometry.instanceCount=0,K.instanceCount=0,p.setDrawRange(0,0),y.setDrawRange(0,0);for(let be of r.children)be.visible=!1}return{draw:Me,warm:B,group:r,half:E}}var Nt={duty:.56,lift:8,reach:19,ease:9,pace:[1.9,1.85,70],spring:13,turn:11,tilt:15},Bg=[[0,66,7],[-9,57,9],[9,57,9],[-19,50,13],[19,50,13],[-12,36,6],[12,36,6],[0,22,5],[-14,14,6],[14,14,6],[0,-2,5],[-14,-14,6],[14,-14,6],[-30,42,13],[30,42,13],[-33,5,13],[33,5,13],[-36,-26,15],[32,-24,15]],zg=[[0,-34,2],[-21,-52,5],[21,-52,5],[0,-58,0],[0,-84,9]],dS=[[0,33,-15],[-6,33,-15],[6,33,-15],[-12,31,-14],[12,31,-14],[-13,17,-12],[13,17,-12]],pS=[[0,-4],[0,-4],[1,0],[1,0],[0,3],[-3,9.5]],mS=9,gS=1/60,Gg=i=>i-Math.round(i/(2*Math.PI))*2*Math.PI,Ei=(i,e,t)=>Math.min(t,Math.max(e,i)),vn=Array.from({length:12},()=>new $e),Ur=Array.from({length:8},()=>new R),su=new un,Fr=new $e,Zd=new $e,ru=new Pt,oR=new Pt,bS=new R,xS=new R,Pn=new R,au=new R,qa=new R,Vg=new R,vS=new R;function Hg(i,e,t,n){let s=Math.atan2(t.y-e.y,t.x-e.x),r=Math.cos(s),a=Math.sin(s),o=n.H.set(e.x+i.coxa*Math.cos(i.tilt)*r,e.y+i.coxa*Math.cos(i.tilt)*a,e.z+i.coxa*Math.sin(i.tilt)),l=(t.x-o.x)*r+(t.y-o.y)*a,c=t.z-o.z,h=Math.min(Math.max(Math.hypot(l,c),Math.abs(i.femur-i.tibia)+.01),i.femur+i.tibia-.01),u=Math.atan2(c,l)+Math.acos(Math.max(-1,Math.min(1,(i.femur*i.femur+h*h-i.tibia*i.tibia)/(2*i.femur*h)))),f=n.K.set(o.x+i.femur*Math.cos(u)*r,o.y+i.femur*Math.cos(u)*a,o.z+i.femur*Math.sin(u));return n.psi=s,n.a0=i.tilt,n.a1=u,n.a2=Math.atan2(t.z-f.z,(t.x-f.x)*r+(t.y-f.y)*a),n}function Xa(i,e,t,n){return vn[11].makeRotationY(-n),i.makeRotationZ(t).multiply(vn[11]).setPosition(e.x,e.y,e.z)}function Nr(i,e){return Ur[5].set(e[0],e[1],e[2]).applyMatrix4(i.setPosition(0,0,0)),i.setPosition(e[0]-Ur[5].x,e[1]-Ur[5].y,e[2]-Ur[5].z)}function yS(i){if(i.rest)return i;let e={H:new R,K:new R};return i.rest=i.legs.map(t=>{let n={coxa:t.coxa??i.coxa,tilt:t.tilt??i.tilt,femur:t.femur??i.femur,tibia:t.tibia??i.tibia},s=new R(...t.socket),r=new R(...t.foot),a=Hg(n,s,r,e),o=[Xa(new $e,s,a.psi,a.a0),Xa(new $e,a.H,a.psi,a.a1),Xa(new $e,a.K,a.psi,a.a2)].map(c=>c.invert()),l=t.side==="R"?1:0;return{P:n,S:s,F:r,inv:o,sx:l?1:-1,pair:t.pair,off:(t.pair+l)%2*.5+(2-t.pair)*.012,k:i.legs.indexOf(t)}}),i.rest.forEach(t=>{t.near=i.rest.filter(n=>n!==t&&(n.pair===t.pair||n.sx===t.sx&&Math.abs(n.pair-t.pair)===1)).map(n=>n.k)}),i.lift=i.gait&&i.gait.lift||Nt.lift,i.reach=i.gait&&i.gait.reach||Nt.reach,i}function $d(i,e,t,n,s,r){let a=e+"V",o=e+"T",l=e+"U";if(i[o]==null){i[e]=i[o]=t,i[a]=i[l]=0;return}if(!(n>0)){t!==i[o]&&(i[o]=t);return}let c=(t-i[o])/n;Math.abs(c)>r&&(c=i[l]);let h=i[e]-(t-c*n),u=i[a]-c+s*h,f=Math.exp(-s*n);i[e]=t+(h+u*n)*f,i[a]=c+(i[a]-c-s*u*n)*f,i[o]=t,i[l]=c}function El(i,e,t,n,s){let r=e+"V";if(i[e]==null){i[e]=t,i[r]=0;return}let a=i[e]-t,o=i[r]+s*a,l=Math.exp(-s*n);i[e]=t+(a+o*n)*l,i[r]=(i[r]-s*o*n)*l}function Wg({time:i,setBone:e,rig:t,ground:n}){let s=u=>({t:null,ph:0,w:0,air:0,eat:0,nod:0,hy:0,roll:0,lunge:0,sa:0,sav:0,go:0,dip:0,dipV:0,up:0,vz:0,sol:{H:new R,K:new R},foot:u.rest.map(f=>f.F.clone()),tips:u.rest.map(()=>new R),down:u.rest.map(()=>!0),at:u.rest.map(()=>new R),from:u.rest.map(()=>new R),to:u.rest.map(()=>new R),sw:u.rest.map(()=>!1),q:u.rest.map(()=>0),base:0}),r=(u,f,d)=>Math.max(d,n.at(u,f)),a=(u,f,d)=>Math.max(d,n.soft(u,f));function o(u,f,d,p,b,g,m,v){for(let _=0;_<7;_++){let x=_*.13,w=f.x+(p.x-f.x)*x,S=f.y+(p.y-f.y)*x*.3,y=f.z+(p.z-f.z)*x,M=-7,I=null;if(S-M*d.y<r(w-M*d.x,y-M*d.z,b))I=M;else for(let A=M+1.5;A<=9;A+=1.5)if(S-A*d.y<r(w-A*d.x,y-A*d.z,b)){let L=A-1.5,N=A;for(let F=0;F<4;F++){let E=(L+N)/2;S-E*d.y<r(w-E*d.x,y-E*d.z,b)?N=E:L=E}I=N;break}if(I!=null){u.set(w-I*d.x,S-I*d.y,y-I*d.z);let A=r(u.x,u.z,b);if((I===M||u.y<A&&A-u.y<1.2)&&(u.y=A),_===6||u.distanceTo(f)<13&&c(g,vS.set(u.x-m,u.y,u.z-v))<1)return!0}}return u.set(f.x,r(f.x,f.z,b),f.z),!1}function l(u,f,d,p,b,g){let m=p.sc?p.sc[2]:p.s||1,v=p.z||0,_=!!d.air&&v>0,x=f.fxT!=null&&Math.hypot(p.x-f.fxT,p.y-f.fyT)>45&&!(b>0&&Math.hypot(p.x-f.fxT,p.y-f.fyT)/b<160);if(f.fxT==null||x||d.snap){for(let Ce of["fx","fy","yaw","z","pit","rol","tip"])f[Ce]=f[Ce+"T"]=null;f.far=!0}let w=p.yaw||0;f.yawT!=null&&(w=f.yawT+Gg(w-f.yawT)),d.air?(f.fx=f.fxT=p.x,f.fy=f.fyT=p.y,f.yaw=f.yawT=w,f.fxV=f.fyV=f.yawV=f.fxU=f.fyU=f.yawU=0):($d(f,"fx",p.x,b,Nt.spring,190),$d(f,"fy",p.y,b,Nt.spring,190),$d(f,"yaw",w,b,Nt.turn,9));let S=f.fx,y=f.fy,M=Math.cos(f.yaw),I=Math.sin(f.yaw),A=46*m,L=34*m,N=34*m,F=Math.max(.35,Math.cos(f.pit||0)),E=Ei((f.fxV||0)*I-(f.fyV||0)*M,0,80)*.08,U=!_&&n.any,K=(Ce,ie)=>U?a(S+I*Ce+M*ie,y-M*Ce+I*ie,v):v,z=K(0,0),X=Ce=>Math.max(Ce,z-mS),V=X(K(A*F+E,0)),G=X(K(-L*F,0)),ne=X(K(0,-N)),H=X(K(0,N)),q=U?Math.max(G+(V-G)*L/(A+L),z*.8+.1*(ne+H)):v;El(f,"pit",U?Math.asin(Ei((V-G)/(A+L),-.86,.86)):0,b,Nt.tilt),El(f,"rol",U?Math.asin(Ei((ne-H)/(2*N),-.34,.34)):0,b,Nt.tilt);let j=f.z;f.z==null||_||v>0&&d.air?(f.z=q,f.zV=0,f.fall=!1):f.fall||q<f.z-5?(f.fall=!0,f.zV=Math.min(0,f.zV)-620*b,f.z+=f.zV*b,f.z<=q+.2&&(f.z=q,f.fall=!1,f.dipV-=Math.min(70,-f.zV*.45),f.zV=0)):El(f,"z",q,b,Nt.tilt),f.dipV+=(-260*f.dip-20*f.dipV)*b,f.dip+=f.dipV*b;let Y=0,ee=f.sac||1,me=9.5*Math.max(0,f.lunge),Z=Ce=>ru.setFromEuler(su.set(Ce,-f.yaw,-f.rol,"YXZ")),W=(Ce,ie,xe)=>(Pn.set(Ce[0]*m*ie,Ce[2]*m,-(g.ped[1]*(1-ie)+(Ce[1]+(Ce[1]>50?me:0))*ie)*m).applyQuaternion(ru),r(S+Pn.x,y+Pn.z,v)-(f.z+xe+Pn.y));if(U){Z(f.pit);let Ce=0,ie=0;for(let xe of Bg)xe[1]>40&&(Ce=Math.max(Ce,W(xe,1,0)));for(let xe of zg)ie=Math.max(ie,W(xe,ee,0));El(f,"tip",Ei((Math.min(Ce,22)-Math.min(ie,22))/(95*m),-.45,.6),b,Nt.tilt*1.3)}else El(f,"tip",0,b,Nt.tilt);if(Z(Ei(f.pit+f.tip,-.75,1.12)),U){for(let Ce of Bg)Y=Math.max(Y,W(Ce,1,0));for(let Ce of zg)Y=Math.max(Y,W(Ce,ee,0));Y=Math.min(Y,24)}f.up=d.snap||f.far?Y:Y>f.up?f.up+(Y-f.up)*(1-Math.exp(-b*45)):f.up+(Y-f.up)*(1-Math.exp(-b*9)),f.up<Y-1&&(f.up=Y-1);let pe=u.hold,Te=d.jit||[0,0];pe.position.set(S+Te[0],f.z+f.up+f.dip,y+Te[1]),pe.quaternion.copy(ru),p.sc?pe.scale.set(p.sc[0],p.sc[1],p.sc[2]):pe.scale.setScalar(m),Fr.compose(pe.position,pe.quaternion,pe.scale).multiply(vn[10].set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)),Zd.copy(Fr).invert();let Le=d.nod||0;if(U){let Ce=f.eat,ie=.1*Ce+.17*Math.max(0,f.lunge),xe=g.neck,he=-.75;for(let ve=-.75;ve<.76;ve+=.125){let P=ve+ie,J=xe[1]+33*Math.cos(P)-15*Math.sin(P)+me,se=xe[2]-15*Math.cos(P)-33*Math.sin(P),_e=!1;for(let Me=-11;Me<12&&!_e;Me+=5.5)Pn.set(Me,J,se).applyMatrix4(Fr),_e=r(Pn.x,Pn.z,v)>Pn.y;if(_e)break;he=ve}Le=Ce>.05&&he<.7?he+.06:Math.min(Le,he)}return f.nodT=Le,f.base=v,f.s=m,f.ground=q,j}let c=(u,f)=>{qa.copy(f).applyMatrix4(Zd);let d=Math.hypot(qa.x-u.S.x,qa.y-u.S.y)-u.P.coxa*Math.cos(u.P.tilt);return Math.hypot(d,qa.z-u.S.z)/(u.P.femur+u.P.tibia)};function h(u,f,d,p){let b=u.s,g=u.base,m=bS.set(0,1,0).applyQuaternion(ru),v=u.fxV||0,_=u.fyV||0,x=Math.hypot(v,_),w=Math.abs(u.yawV||0)*9,S=x+w+Math.abs(u.zV||0)*.4,y=S>5,M=Nt.pace[0]+Nt.pace[1]*Math.min(1.25,S/Nt.pace[2]),I=y?M*d:0;u.ph=(u.ph+I)%1,u.go+=((y?1:0)-u.go)*(1-Math.exp(-d*12)),u.pace=M;let A=u.eat,L=x>.1?Math.min(x/M,25):0,N=-1,F=0;p.rest.forEach((E,U)=>{let K=pS[U],z=u.go,X=au.set(E.F.x+E.sx*(K[0]*z+3*A),E.F.y+K[1]*z+(E.pair===0?6*A:0),0).applyMatrix4(Fr),V=((u.ph-E.off)%1+1)%1,G=u.at[U],ne=X.x,H=X.z;if(u.far){u.sw[U]=!1,qa.copy(E.S).applyMatrix4(Fr),o(G,X.addScaledVector(xS.set(v,0,_),x>.1?L/x*(V<Nt.duty?Nt.duty/2-V:0):0),m,Vg.copy(qa),g,E,X.x-ne,X.z-H);return}let q=r(G.x,G.z,g),j=!u.sw[U]&&G.y>q+5;!u.sw[U]&&G.y>q?G.y=Math.max(q,G.y-70*d):!u.sw[U]&&q>G.y+.5&&q<G.y+4&&(G.y=q);let Y=G.distanceTo(X),ee=Y>(u.fall?4:9.5)||!u.sw[U]&&c(E,G)>1.005-.1*Math.min(1,Math.abs(u.yawV||0)/3),me=y&&(V>=Nt.duty&&V<Nt.duty+2*I||ee&&V>Nt.duty-.12&&V<Nt.duty);if(u.sw[U]||(me||j||ee&&(u.fall||E.near.every(Z=>!u.sw[Z])||(Y>13||c(E,G)>1.08)&&u.sw.filter(Boolean).length<(u.eat>.3||u.zV>8?4:3))?(u.sw[U]=!0,u.q[U]=me?Ei((V-Nt.duty)/(1-Nt.duty),0,.5):0,u.own=u.own||[],u.own[U]=!me,u.from[U].copy(G),u.to[U].copy(G)):!y&&Y>1.4&&Y>F&&E.near.every(Z=>!u.sw[Z])&&(N=U,F=Y)),u.sw[U]){u.q[U]+=y&&!u.own[U]?I/(1-Nt.duty):d*(u.fall||u.eat>.3?8:6);let Z=Math.min(1,u.q[U]),W=y?(1-Z)*(u.own[U]?.15:(1-Nt.duty)/M)+Nt.duty/2/M:0,pe=Ei((u.yawV||0)*W,-.55,.55),Te=X.x-u.fx,Le=X.z-u.fy;Pn.set(X.x+v*W-Le*pe,X.y,X.z+_*W+Te*pe),o(au,Pn,m,Vg.copy(E.S).applyMatrix4(Fr),g,E,Pn.x-ne,Pn.z-H),(Z<.85||au.distanceTo(u.to[U])>6)&&u.to[U].lerp(au,Z<.05?1:1-Math.exp(-d*28));let Ce=Z*Z*(3-2*Z),ie=Math.sin(Math.PI*Z),xe=u.to[U],he=u.from[U],ve=Nt.lift*b*Math.pow(ie,.85)+.12*Math.abs(xe.y-he.y)*ie;G.lerpVectors(he,xe,Ce).addScaledVector(m,ve);let P=r(G.x,G.z,g);if(G.y<P+.6*ie&&(G.y=P+.6*ie),Z>=1){u.sw[U]=!1,G.copy(xe);let J=r(G.x,G.z,g);G.y<J&&(G.y=J)}}else if(u.eat>.05&&c(E,G)>1.1){G.lerp(Pn.set(ne,G.y,H),1-Math.exp(-d*16));let Z=r(G.x,G.z,g);G.y=Z>G.y?Z:Math.max(Z,G.y-90*d)}u.down[U]=!u.sw[U]}),N>=0&&(u.sw[N]=!0,u.q[N]=0,u.own=u.own||[],u.own[N]=!0,u.from[N].copy(u.at[N]),u.to[N].copy(u.at[N])),u.far=!1}return function(f,d,p){let b=yS(t()),g=f.bones,m=d.time!=null?d.time:i.value,v=d.clock!=null?d.clock:m,_=d.seed||0,x=f.cs||(f.cs=s(b)),w=x.t==null?0:Ei(v-x.t,0,.1);v-x.t>.45&&(x.fxT=null),x.t=v;let S=!p||!!d.snap,y=d.snap?1:1-Math.exp(-w*Nt.ease),M=d.walk!=null&&!d.air;x.w+=((M?1:0)-x.w)*y,x.air+=((d.air?1:0)-x.air)*(d.snap?1:1-Math.exp(-w*16));let I=(d.chew||0)>0||(d.nod||0)>.2;if(x.eat+=((I?1:0)-x.eat)*y,x.hy+=((d.yaw||0)-x.hy)*y,x.roll+=((d.roll||0)-x.roll)*y,x.lunge+=((d.lunge||0)-x.lunge)*(d.snap?1:1-Math.exp(-w*34)),S)x.ph=d.walk||0,x.go=x.w,p&&(f.hold.rotation.y=-(p.yaw||0));else{x.air>.5&&!d.air&&(x.far=!0);let he=Math.max(1,Math.ceil(w/gS-.01)),ve=x.was,P=ve&&!d.air&&!x.far&&Math.hypot(p.x-ve.x,p.y-ve.y)<45?ve:null;for(let J=1;J<=he;J++){let se=J/he,_e=J<he&&P?Object.assign(x.mid||(x.mid={}),p,{x:P.x+(p.x-P.x)*se,y:P.y+(p.y-P.y)*se,yaw:P.yaw+Gg((p.yaw||0)-P.yaw)*se}):p;l(f,x,d,_e,w/he,b),h(x,d,w/he,b)}x.was=Object.assign(ve||{},{x:p.x,y:p.y,yaw:p.yaw||0})}{let he=S?d.nod||0:x.nodT||0;x.nod+=(he-x.nod)*(d.snap?1:1-Math.exp(-w*(he<x.nod?34:12))),!S&&n.any&&x.nod>he+.07&&(x.nod=he+.07)}let A=x.go*(1-x.air),L=x.air,N=x.eat,F=x.ph*2*Math.PI,E=m,U=x.lunge,K=Ei(((d.swell||1)-1)/.85,0,1),z=Math.sin(E*(2.1+2.6*K)+_*3.7),X=A*(.55*Math.cos(2*F+.4)-3.4)+(1-A)*.35*z+L*2.5*Math.sin(v*9+_),V=Nr(vn[0].makeRotationFromEuler(su.set(-.1*N-.05*U+A*.012*Math.sin(2*F),A*.035*Math.sin(F)+L*.12*Math.sin(v*7+_),A*.032*Math.sin(F+1.2),"ZXY")),b.body);V.elements[12]+=A*1.1*Math.sin(F+.5),V.elements[13]+=5*U,V.elements[14]+=X-1.5*N,e(g,"body",V);let G=Ei(.06*(x.yawV||0),-.35,.35)*(1-L),ne=vn[1],H=()=>{ne.copy(V).multiply(Nr(vn[2].makeRotationFromEuler(su.set(-x.nod-.12*U,-x.roll,-x.hy-G-A*.03*Math.sin(F+1.2),"ZXY")),b.neck)),U&&ne.multiply(vn[2].makeTranslation(0,4.5*U,-1.5*U))};if(H(),!S&&!d.air&&n.any&&w>0)for(let he=0,ve=b.neck;he<4;he++){let P=0;for(let[J,se,_e]of dS)Pn.set(ve[0]+J,ve[1]+se,ve[2]+_e).applyMatrix4(ne).applyMatrix4(Fr),P=Math.max(P,r(Pn.x,Pn.z,x.base)-Pn.y);if(P<1)break;x.nod=Math.max(-.9,x.nod-Math.min(.2,(P-.8)/(36*x.s))),H()}e(g,"head",ne);let q=Math.max(d.chew||0,.7*Math.pow(Math.max(0,Math.sin(v*2.3+_*5.1)),14));for(let[he,ve]of[["JL",-1],["JR",1]]){let P=b.jaw,J=ve*(.3*q-.12);e(g,he,vn[3].copy(ne).multiply(Nr(vn[4].makeRotationZ(J),[ve*P[0],P[1],P[2]])))}if(!S&&w>0){let he=Ei(.085*(x.yawV||0),-.4,.4)*(1-L);for(let ve=0,P=Math.ceil(w/.009),J=w/P;ve<P;ve++)x.sav+=(110*(he-x.sa)-11*x.sav)*J,x.sa+=x.sav*J}let j=x.sa+A*-.05*Math.sin(F-.7)+(1-A)*.025*Math.sin(v*1.1+_)+L*.15*Math.sin(v*6+_+1),Y=vn[5].copy(V).multiply(Nr(vn[6].makeRotationFromEuler(su.set(A*.02*Math.cos(2*F-.8)-.04*K+.08*N,0,j,"ZXY")),b.ped)),ee=(1+(b.grow??1)*((d.swell||1)-1))*(1+(.012+.02*K)*z),me=1+.85*(ee-1);e(g,"sac",vn[7].copy(Y).multiply(Nr(vn[8].makeScale(ee,ee,me),b.ped))),x.sac=ee;let Z=Math.pow(ee,.88),W=Math.pow(ee,.45),pe=Math.pow(me,.75);for(let he of b.plates){let ve=he.c,P=b.ped[0]+(ve[0]-b.ped[0])*ee,J=b.ped[1]+(ve[1]-b.ped[1])*ee,se=b.ped[2]+(ve[2]-b.ped[2])*me;vn[9].makeScale(Z,W,pe).setPosition(P-Z*ve[0],J-W*ve[1],se-pe*ve[2]),e(g,he.bone,vn[10].copy(Y).multiply(vn[9]))}let Te=Ur[0],Le=Ur[1],Ce=Ur[2],ie=x.sol,xe=Math.min(b.reach,(d.stride||60)*.28);b.rest.forEach((he,ve)=>{let P=he.F,J=he.pair===0?1:0,se=v*16+ve*1.9+_;if(S){let Ee=((x.ph-he.off)%1+1)%1,B=(Ee-Nt.duty)/(1-Nt.duty),oe=x.w;Le.set(P.x+he.sx*N*(J?5:2),P.y+N*(J?7:-1),0),Ee<Nt.duty?Le.y+=oe*xe*(1-2*Ee/Nt.duty):(Le.y-=oe*xe*Math.cos(Math.PI*B),Le.z+=oe*b.lift*Math.pow(Math.sin(Math.PI*B),.8)),x.down[ve]=Ee<Nt.duty}else Le.copy(x.at[ve]).applyMatrix4(Zd);L>.001&&Le.lerp(Ce.set(P.x-he.sx*10,P.y+8*Math.sin(se),8+6*Math.cos(se)),L),x.foot[ve].copy(Le),L>=.5&&(x.down[ve]=!1),Te.copy(he.S).applyMatrix4(V),Hg(he.P,Te,Le,ie);let _e=b.legs[ve].bones;e(g,_e[0],Xa(vn[3],Te,ie.psi,ie.a0).multiply(he.inv[0])),e(g,_e[1],Xa(vn[3],ie.H,ie.psi,ie.a1).multiply(he.inv[1])),e(g,_e[2],Xa(vn[3],ie.K,ie.psi,ie.a2).multiply(he.inv[2]));let Me=Math.cos(ie.a2);x.tips[ve].set(ie.K.x+he.P.tibia*Me*Math.cos(ie.psi),ie.K.y+he.P.tibia*Me*Math.sin(ie.psi),ie.K.z+he.P.tibia*Math.sin(ie.a2))});for(let he of f.mats)he.m.userData.fill&&(he.m.userData.fill.value=K)}}var ja=24,ou=3,Xg=.15,Qd=.9,jg=(i,e)=>.62*Math.sin(47*i+1.4*Math.sin(39*e))*Math.sin(51*e+1.7*Math.sin(33*i))+.38*Math.sin(121*i+2*Math.sin(87*e))*Math.sin(133*e+1.1),_S=`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`,qg=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},MS=(i,e,t)=>Math.min(1,Math.max(0,2*i-.5+.5*Math.sin(17*e+2*Math.sin(9*t))*Math.sin(21*t+1.3*Math.sin(14*e))+.12*jg(e,t))),wS=`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;function SS(i,e,t,n,s){if(!e&&!t)return 0;let r=jg(n,s),a=t>0?1-MS(t,n,s):1;for(let o=0;o<e;o++){let l=i[o],c=Math.hypot(n-l.x,s-l.y);c<l.z*ou&&(a*=(1-l.w*(1-qg(.4,1,c/l.z+.2*r)))*(1-Xg*Math.min(1,2*l.w)*(1-qg(.2,1,c/l.z/ou+.05*r))))}return 1-a}var lu=`
#define LF_BITES ${ja}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, how much it has been gnawed at all
${_S}${wS}
float lfCut(vec2 p, out float wet) {  // how much of the rock is gone here, and how wet with acid
  float g = lfRag(p), gone = uEat.y > 0.0 ? lfPatch(uEat.y, p) : 0.0, left = 1.0 - gone; wet = 0.8 * gone * (0.7 + 0.3 * g);
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uEat.x) break;
    float d = distance(p, uBite[i].xy) / uBite[i].z;
    if (d > ${ou.toFixed(1)}) continue;
    float q = d + 0.2 * g;
    left *= (1.0 - uBite[i].w * (1.0 - smoothstep(0.4, 1.0, q))) * (1.0 - ${Xg.toFixed(3)} * min(1.0, 2.0 * uBite[i].w) * (1.0 - smoothstep(0.2, 1.0, d / ${ou.toFixed(1)} + 0.05 * g)));
    wet = max(wet, uWet[i] * (1.0 - smoothstep(0.75, 1.45, q)));
  }
  return 1.0 - left;
}
`,Kg=()=>({uBite:{value:Array.from({length:ja},()=>new ot)},uWet:{value:new Array(ja).fill(0)},uEat:{value:new ot}});function Yg(i){return i.userData.eat=Kg(),i.onBeforeCompile=function(e){Object.assign(e.uniforms,this.userData.eat),e.vertexShader=`varying vec3 vRock;
`+lu+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),e.fragmentShader=`varying vec3 vRock;
`+lu+`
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
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`)},i.customProgramCacheKey=()=>"stone",i}function Jg(i){let e=new Hs({depthPacking:Wf});return e.side=i.side,e.onBeforeCompile=t=>{Object.assign(t.uniforms,i.userData.eat),t.vertexShader=`varying vec3 vRock;
`+lu+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),t.fragmentShader=`varying vec3 vRock;
`+lu+t.fragmentShader.replace("void main() {",`void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${Qd.toFixed(2)}) discard; }`)},e.customProgramCacheKey=()=>"stone-depth",e}var Zg=Kg;function $g(i,e,t){let n=e.bites,s=n?Math.min(ja,n.length):0,r=e.sc[0],a=e.sc[2];for(let o=0;o<s;o++){let l=n[o];i.uBite.value[o].set(l[0]/r,l[1]/a,l[2]/Math.abs(r),l[3]),i.uWet.value[o]=l[4]||0}i.uEat.value.set(s,e.melt||0,t,1)}var Ys=null;function Qg(i){let e=null;if(i.traverse(m=>{m.isMesh&&!e&&(e=m)}),!e)return;let t=e.geometry.attributes.position.array,n=e.geometry.index.array,s=1/86,r=9,a=-9,o=9,l=-9,c=0;for(let m=0;m<t.length;m+=3)r=Math.min(r,t[m]),a=Math.max(a,t[m]),o=Math.min(o,t[m+2]),l=Math.max(l,t[m+2]),c=Math.max(c,t[m+1]);let h=8,u=Math.ceil((a-r)/s)+1+2*h,f=Math.ceil((l-o)/s)+1+2*h;r-=h*s,o-=h*s;let d=new Float32Array(u*f),p=(m,v,_)=>{let x=Math.round((m-r)/s)+u*Math.round((_-o)/s);v>d[x]&&(d[x]=v)};for(let m=0;m<n.length;m+=3){let v=n[m]*3,_=n[m+1]*3,x=n[m+2]*3,w=Math.max(1,Math.ceil(Math.max(Math.hypot(t[v]-t[_],t[v+2]-t[_+2]),Math.hypot(t[v]-t[x],t[v+2]-t[x+2]))/s*1.5));for(let S=0;S<=w;S++)for(let y=0;y<=w-S;y++){let M=w-S-y;p((t[v]*S+t[_]*y+t[x]*M)/w,(t[v+1]*S+t[_+1]*y+t[x+1]*M)/w,(t[v+2]*S+t[_+2]*y+t[x+2]*M)/w)}}let b=d.slice(),g=4;for(let m=0;m<2;m++)for(let[v,_]of[[1,0],[0,1]]){let x=new Float32Array(u*f);for(let w=0;w<f;w++)for(let S=0;S<u;S++){let y=0;for(let M=-g;M<=g;M++){let I=S+M*v,A=w+M*_;I>=0&&A>=0&&I<u&&A<f&&(y+=b[A*u+I])}x[w*u+S]=y/(2*g+1)}b=x}Ys={NX:u,NZ:f,x0:r,z0:o,cell:s,h:d,b,top:c}}var eb=()=>Ys?Ys.top:.339;function AS(i,e,t){let n=Ys,s=(e-n.x0)/n.cell,r=(t-n.z0)/n.cell,a=Math.floor(s),o=Math.floor(r);if(a<0||o<0||a>=n.NX-1||o>=n.NZ-1)return 0;let l=s-a,c=r-o,h=o*n.NX+a;return(i[h]*(1-l)+i[h+1]*l)*(1-c)+(i[h+n.NX]*(1-l)+i[h+n.NX+1]*l)*c}function tb(){let i=[],e=0,t=(n,s,r)=>{let a=0;for(let o=0;o<e;o++){let l=i[o],c=(n-l.x)/l.sx,h=(s-l.y)/l.sz;if(Math.abs(c)>.6||Math.abs(h)>.42)continue;let u=AS(r?Ys.b:Ys.h,c,h);if(!(u<=0)){if(l.n||l.melt){let f=SS(l.B,l.n,l.melt,c,h);u=f>Qd?0:Math.min(u,Ys.top*(1-f))}a=Math.max(a,u*l.sy+l.z)}}return a};return{set(n){if(e=0,!!Ys){for(let s of n)if(s.m==="ridge"){let r=i[e]||(i[e]={B:Array.from({length:ja},()=>new ot)});e++,r.x=s.x,r.y=s.y,r.z=s.z||0,r.sx=s.sc[0],r.sy=s.sc[1],r.sz=s.sc[2],r.melt=s.melt||0,r.n=s.bites?Math.min(ja,s.bites.length):0;for(let a=0;a<r.n;a++){let o=s.bites[a];r.B[a].set(o[0]/r.sx,o[1]/r.sz,o[2]/Math.abs(r.sx),o[3])}}}},at:(n,s)=>e?t(n,s,!1):0,soft:(n,s)=>e?t(n,s,!0):0,get any(){return e>0}}}var qt={mask:{value:null},lamp:{value:new R(-200,650,300)},board:{value:new Ue(400,800)},k:{value:.7}},ep=`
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
  vLfW = (modelMatrix * lw).xyz; }`,nb=new WeakSet;function cu(i){if(!i||!i.isMeshStandardMaterial||nb.has(i))return i;nb.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfMask:qt.mask,uLfLamp:qt.lamp,uLfBoard:qt.board,uLfK:qt.k}),n.vertexShader=`varying vec3 vLfW;
`+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+tp),n.fragmentShader=ep+n.fragmentShader.replace("#include <opaque_fragment>",`{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t+"|sunlit",i}var ib=i=>i.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(cu)}),np=1.3;ft.tonemapping_fragment.includes("lf_l")||(ft.tonemapping_fragment+=`
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${np.toFixed(2)})); }`);var Ka={hemi:{sky:15923199,ground:9076856,k:.72},sun:{col:16774890,k:2.3},env:.85,exposure:1.1},TS=new R,ES=new R,RS=new R;function hu(i,e){let t=e.deg*Math.PI/180,n=Math.sin(t),s=Math.cos(t),r=e.eye,a=i.matrixWorld.makeBasis(TS.set(1,0,0),ES.set(0,n,-s),RS.set(0,s,n)).setPosition(r.x,r.z,r.y);i.matrixWorldInverse.copy(a).invert();let o=Math.hypot(r.x-e.W/2,r.y-e.H/2,r.z),l=o*.2,c=o*3,h=e.F;i.projectionMatrix.makePerspective(-l*e.cx/h,l*(e.cw-e.cx)/h,l*e.cy/h,l*(e.cy-e.ch)/h,l,c),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var sb=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var w=0,_=0;_<m.length;++_)v[w++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,w)}function l(m,v,_,x,w,S,y){var M=m.exports.sbrk,I=x+3&-4,A=M(I*w),L=M(S.length),N=new Uint8Array(m.exports.memory.buffer);N.set(S,L);var F=v(A,x,w,L,S.length);if(F==0&&y&&y(A,I,w),_.set(N.subarray(A,A+x*w)),M(A-M(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),w=u.length;w<m;++w)u[w]=d(x);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function b(m,v,_,x,w){for(var S=u[0],y=1;y<u.length;++y)u[y].pending<S.pending&&(S=u[y]);return new Promise(function(M,I){var A=new Uint8Array(_),L=++f;S.pending+=m,S.requests[L]={resolve:M,reject:I},S.object.postMessage({id:L,count:m,size:v,source:A,mode:x,filter:w},[A.buffer])})}function g(m){var v=m.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,_,x,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,_,x,r.exports[c[w]])},decodeIndexBuffer:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,_,x)},decodeIndexSequence:function(m,v,_,x){l(r,r.exports.meshopt_decodeIndexSequence,m,v,_,x)},decodeGltfBuffer:function(m,v,_,x,w,S){l(r,r.exports[h[w]],m,v,_,x,r.exports[c[S]])},decodeGltfBufferAsync:function(m,v,_,x,w){return u.length>0?b(m,v,_,h[x],c[w]):a.then(function(){var S=new Uint8Array(m*v);return l(r,r.exports[h[x]],S,m,v,_,r.exports[c[w]]),S})}}})();var ip=Math.PI/180;function CS(i){let e=atob(String(i).replace(/^data:[^,]*,/,"")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var uu=null;function PS(){return uu||(uu=new Ti,uu.setMeshoptDecoder(sb)),uu}var Ts=class extends Error{};function IS(i,e=[]){let t=new Set,n=new Map,s=0,r=0,a=0,o=!1,l=0;return i.traverse(c=>{if(c.isBone&&l++,!c.isMesh)return;a++,c.isSkinnedMesh&&(o=!0);let h=c.geometry,u=h.index?h.index.count:h.attributes.position?h.attributes.position.count:0;s+=Math.floor(u/3),r+=h.attributes.position?h.attributes.position.count:0;for(let f of[].concat(c.material))if(f){t.add(f);for(let d of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){let p=f[d],b=p&&p.image;b&&!n.has(p)&&n.set(p,[b.width||0,b.height||0])}}}),{tris:s,verts:r,meshes:a,materials:t.size,textures:[...n.values()],skinned:o,bones:l,clips:e.map(c=>c.name)}}function sp(i){i.updateMatrixWorld(!0);let e=new pn,t=new pn;return i.traverse(n=>{!n.isMesh||!n.geometry.attributes.position||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),e.union(t))}),e}var LS=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap","displacementMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap","specularIntensityMap","specularColorMap","iridescenceMap","iridescenceThicknessMap","anisotropyMap","envMap"],qi=i=>i==null?"":Math.round(i*20)/20;function DS(i){return!i||!i.isMeshStandardMaterial||LS.some(e=>i[e])||i.userData.lfOwn?null:[i.type,qi(i.roughness),qi(i.metalness),i.emissive?i.emissive.getHexString():"",qi(i.emissiveIntensity),i.transparent?qi(i.opacity):1,i.side,i.alphaTest,i.depthWrite,i.flatShading,qi(i.transmission),qi(i.clearcoat),qi(i.iridescence),qi(i.sheen),qi(i.ior),qi(i.thickness)].join("|")}function FS(i,e,t,n,s){let r=i.index,a=new dt;for(let o of["position","normal","uv","color"]){let l=i.attributes[o];if(!l)continue;let c=o==="color"?3:l.itemSize,h=new Float32Array(t*c);for(let u=0;u<t;u++){let f=u%3,d=e+u+(s?f===1?1:f===2?-1:0:0),p=r?r.getX(d):d;h[u*c]=l.getX(p),c>1&&(h[u*c+1]=l.getY(p)),c>2&&(h[u*c+2]=l.getZ(p))}a.setAttribute(o,new Je(h,c))}return a.applyMatrix4(n),a}function ap(i,e={}){i.updateMatrixWorld(!0);let t=new $e().copy(i.matrixWorld).invert(),n=new Set(e.moving||[]),s=h=>{for(let u=h;u&&u!==i;u=u.parent)if(n.has(u.name)||n.has(u.uuid))return!0;return!1},r=[];i.traverse(h=>{h.isMesh&&!h.isSkinnedMesh&&!h.isInstancedMesh&&!h.morphTargetInfluences&&h.geometry&&h.geometry.attributes.position&&!(e.skip&&e.skip(h))&&!s(h)&&r.push(h)});let a=new Map,o=0;for(let h of r){let u=h.geometry,f=[].concat(h.material),d=new $e().multiplyMatrices(t,h.matrixWorld),p=d.determinant()<0,b=Array.isArray(h.material)&&u.groups.length?u.groups:[{start:0,count:u.index?u.index.count:u.attributes.position.count,materialIndex:0}];o+=b.length;for(let g of b){let m=f[g.materialIndex];if(!m)continue;let v=e.colors?DS(m):null,_=(v?"c:"+v:"m:"+m.uuid)+"|"+h.castShadow+"|"+h.receiveShadow+"|"+h.renderOrder+"|"+h.visible;a.has(_)||a.set(_,{pieces:[],mats:new Set,src:new Set,colors:!!v,mesh:h,m});let x=a.get(_);x.pieces.push({x:h,gr:g,M:d,flip:p,m}),x.mats.add(m),x.src.add(h)}}let l=0,c=new Set;for(let h of a.values()){if(h.pieces.length===1&&!Array.isArray(h.pieces[0].x.material)&&h.mats.size===1){l++;continue}let u=h.pieces.map(g=>{let m=FS(g.x.geometry,Math.min(g.gr.start,1/0),Math.min(g.gr.count,(g.x.geometry.index?g.x.geometry.index.count:g.x.geometry.attributes.position.count)-g.gr.start),g.M,g.flip),v=m.attributes.position.count;if(m.attributes.normal||m.computeVertexNormals(),m.attributes.uv||m.setAttribute("uv",new Je(new Float32Array(v*2),2)),h.colors){let _=m.attributes.color?m.attributes.color.array:new Float32Array(v*3).fill(1),x=g.m.color;for(let w=0;w<v;w++)_[w*3]*=x.r,_[w*3+1]*=x.g,_[w*3+2]*=x.b;m.setAttribute("color",new Je(_,3))}else m.attributes.color&&!h.m.vertexColors&&m.deleteAttribute("color");return m}),f=new Set(u.flatMap(g=>Object.keys(g.attributes)));for(let g of u)for(let m of f)g.attributes[m]||g.setAttribute(m,new Je(new Float32Array(g.attributes.position.count*(m==="uv"?2:3)).fill(m==="color"?1:0),m==="uv"?2:3));let d=Pg(u,!1);for(let g of u)g.dispose();if(!d){l+=h.pieces.length;continue}let p=h.m;h.colors&&(p=h.m.clone(),p.color.setRGB(1,1,1),p.vertexColors=!0,p.name="merged:"+[...h.mats].map(g=>g.name).filter(Boolean).slice(0,4).join("+"),e.keep&&e.keep(p));let b=new ue(d,p);b.castShadow=h.mesh.castShadow,b.receiveShadow=h.mesh.receiveShadow,b.renderOrder=h.mesh.renderOrder,b.visible=h.mesh.visible,b.name="merged:"+(h.mesh.name||"mesh"),i.add(b),e.keep&&e.keep(d);for(let g of h.src)c.add(g);l++}for(let h of c){let u=h.parent;if(u){for(let f of[...h.children])u.attach(f);u.remove(h),e.drop&&e.drop(h)}}return{before:o,after:l}}function NS(i,e={}){let t=new it;t.name="asset:"+(e.id||"?");let n=new it;n.add(i),t.add(n);let s=e.rotate||[0,0,0];n.quaternion.setFromEuler(new un(s[0]*ip,s[1]*ip,s[2]*ip,"XYZ"));let r=sp(t);if(r.isEmpty()||![r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].every(isFinite))throw new Ts(`${e.id||"model"}: has no geometry to measure (empty, or its points are not numbers)`);let a=r.getSize(new R),o=e.fit||{axis:"max",size:40},l={height:a.y,width:a.x,depth:a.z,max:Math.max(a.x,a.y,a.z)}[o.axis]||Math.max(a.x,a.y,a.z);if(!(l>1e-6))throw new Ts(`${e.id||"model"}: is flat along ${o.axis}: it can't be scaled to a ${o.axis} of ${o.size}`);let c=(o.size||40)/l;n.scale.setScalar(c),r=sp(t);let h=r.getCenter(new R),u=e.pivot||"bottom-center",f=u==="origin"?new R:new R(h.x,u==="center"?h.y:r.min.y,h.z);e.ground!==!1&&u!=="center"&&(f.y=r.min.y),n.position.sub(f);let d=e.offset||[0,0,0];n.position.add(new R(d[0],d[1],d[2])),r=sp(t);let p=r.getSize(new R);return{hold:t,size:[p.x,p.y,p.z],scale:c,native:[a.x,a.y,a.z]}}function US(i,e){let t=i&&i.image,n=t&&(t.width||0),s=t&&(t.height||0);if(!t||Math.max(n,s)<=e||typeof document>"u")return i;let r=e/Math.max(n,s),a=document.createElement("canvas");a.width=Math.max(1,Math.round(n*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(t,0,0,a.width,a.height);let o=new rn(a);return o.colorSpace=i.colorSpace,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.channel=i.channel,o.offset.copy(i.offset),o.repeat.copy(i.repeat),o.rotation=i.rotation,o.center.copy(i.center),o}function OS(i,e={}){let t=e.tex||1024,n=new Set;i.traverse(s=>{if(s.isMesh){s.castShadow=e.shadows!==!1,s.receiveShadow=!0,s.isSkinnedMesh&&(s.frustumCulled=!1);for(let r of[].concat(s.material))if(!(!r||n.has(r))){n.add(r);for(let a of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"])r[a]&&(r[a]=US(r[a],t));r.map&&(r.map.colorSpace=qe),r.emissiveMap&&(r.emissiveMap.colorSpace=qe),e.lit&&e.lit(r)}}})}async function rb(i,e,t={}){let n=typeof e=="string"?CS(e):e instanceof ArrayBuffer?e:e&&e.buffer?e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength):null;if(!n||n.byteLength<20)throw new Ts(`${i.id||"model"}: no model data`);let s=new Uint8Array(n,0,4);if(!(s[0]===103&&s[1]===108&&s[2]===84&&s[3]===70)&&s[0]!==123)throw new Ts(`${i.id||"model"}: not a GLB or glTF file (it starts ${[...s].map(h=>h.toString(16).padStart(2,"0")).join(" ")})`);let a;try{a=await PS().parseAsync(n,t.path||"")}catch(h){throw new Ts(`${i.id||"model"}: could not be read as glTF: ${h&&h.message||h}`)}let o=a.scene||a.scenes&&a.scenes[0];if(!o)throw new Ts(`${i.id||"model"}: the file has no scene`);let l=IS(o,a.animations||[]);if(!l.meshes)throw new Ts(`${i.id||"model"}: has no meshes`);if(t.merge!==!1&&!l.skinned){let h=new Set((a.animations||[]).flatMap(u=>u.tracks.map(f=>f.name.split(".")[0])));i.anim&&i.anim.node&&o.traverse(u=>{(u.name===i.anim.node||u.name&&u.name.split(".")[0]===i.anim.node)&&h.add(u.name)}),l.drawsMerged=ap(o,{colors:!0,moving:[...h]})}OS(o,t);let c=NS(o,i);return{meta:i,root:c.hold,size:c.size,scale:c.scale,stats:l,clips:a.animations||[]}}function ab(i,e={}){let t=i.stats.skinned,n=t?Va(i.root):i.root.clone(!0);n.userData.asset=i.meta.id;let s=i.meta.anim,r={obj:n,tick:null,mixer:null};if(!s||e.anim===!1)return r;if(s.clip){let a=i.clips.find(o=>o.name===s.clip);if(a){let o=new fl(n),l=o.clipAction(a);l.setLoop(s.loop===!1?Wh:qh,1/0),l.timeScale=s.speed||1,l.play(),r.mixer=o,r.tick=(c,h)=>o.update(h)}}else if(s.type){let a=n;s.node&&n.traverse(d=>{(d.name===s.node||d.name&&d.name.split(".")[0]===s.node)&&(a=a===n?d:a)});let o=s.axis||"y",l=s.speed==null?1:s.speed,c=s.amp==null?2:s.amp,h=a.position.clone(),u=a.rotation.clone(),f=[];a.traverse(d=>{if(d.isMesh)for(let p of[].concat(d.material))p&&p.emissive&&f.push([p,p.emissiveIntensity])}),s.type==="spin"?r.tick=d=>{a.rotation[o]=u[o]+d*l}:s.type==="bob"?r.tick=d=>{a.position[o]=h[o]+Math.sin(d*l*2*Math.PI)*c}:s.type==="pulse"?r.tick=d=>{let p=.55+.45*Math.sin(d*l*2*Math.PI);for(let[b,g]of f)b.emissiveIntensity=g*p}:s.type==="blink"&&(r.tick=d=>{let p=d*l%1<.5;for(let[b,g]of f)b.emissiveIntensity=p?g:g*.08})}return r}var Js=new Map,kS=3;function ob(i){if(!i||typeof Image>"u")return Promise.resolve(null);let e=i.src||i.id+"|"+String(i.img).length+String(i.img).slice(-40),t=Js.get(e);if(t)return Js.delete(e),Js.set(e,t),t;t=(i.img?Promise.resolve(i.img):new Promise((n,s)=>{let r=document.createElement("script");r.src=i.src,r.async=!0,r.onload=()=>{let a=window.LFFloorPics||{},o=a[i.id];delete a[i.id],r.remove(),o?n(o):s(new Error(i.src+" has no picture"))},r.onerror=()=>{r.remove(),s(new Error("could not load "+i.src))},document.head.appendChild(r)})).then(n=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error(i.id+": not a picture")),a.src=n})).catch(n=>(console.warn("[arena] floor:",String(n&&n.message||n)),Js.delete(e),null)),Js.set(e,t);for(let n of Js.keys()){if(Js.size<=kS)break;Js.delete(n)}return t}var lb=new Map,rp=new Map;function op(i){return rp.has(i)||rp.set(i,new Promise(e=>{if(typeof Image>"u")return e(null);let t=new Image;t.onload=()=>{lb.set(i,t),e(t)},t.onerror=()=>e(null),t.src=i})),rp.get(i)}function lp(i){if(typeof Image>"u")return null;let e=lb.get(i),t=new rn(e||document.createElement("canvas"));return t.colorSpace=qe,e||op(i).then(n=>{n&&(t.image=n,t.needsUpdate=!0)}),t}var{PI:BS,cos:cp,sin:hp,min:zS,max:up,abs:GS,hypot:_R}=Math,pi=BS*2;function fu(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var dp=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function fp(i,e,t,n,s,r=1){let a=18+(s()*10|0),o=[];for(let l=0;l<a;l++){let c=l/a*pi,h=l%2?1+s()*s()*.9:.55+s()*.25;o.push([e+cp(c)*n*h,t+hp(c)*n*h*r])}i.beginPath();for(let l=0;l<a;l++){let c=o[l],h=o[(l+1)%a],u=[(c[0]+h[0])/2,(c[1]+h[1])/2];l?i.quadraticCurveTo(c[0],c[1],u[0],u[1]):i.moveTo(u[0],u[1])}i.quadraticCurveTo(o[0][0],o[0][1],(o[0][0]+o[1][0])/2,(o[0][1]+o[1][1])/2),i.fill();for(let l=0;l<26;l++){let c=s()*pi,h=1+s()*s()*2.2,u=n*(.2-h*.05)*(.3+s());u>.04&&(i.beginPath(),i.arc(e+cp(c)*n*h,t+hp(c)*n*h*r,u,0,pi),i.fill())}for(let l=0;l<46;l++){let c=s()*pi,h=1+s()*2.6;i.globalAlpha=.35+s()*.5,i.beginPath(),i.arc(e+cp(c)*n*h,t+hp(c)*n*h*r,.06+s()*.13,0,pi),i.fill()}i.globalAlpha=1}function Rl(i,e,t,n,s,r,a,o,l,c={}){let h=c.step||.22,u=Math.round(r/h),f=c.dry==null?1:c.dry,d=c.rag==null?.12:c.rag;i.lineCap="butt";let p=0;for(let b=0;b<u;b++){let g=(b+.5)/u,m=zS(g,1-g)*2,v=up(0,1-m*3.2);if(p=p*.8+(l()-.5)*.4,l()<.02*f+v*.42*f)continue;let _=up(0,d*(.25+p+l()*.5+v*l()*2)),x=1-up(0,d*(.3-p+l()*.6+v*l()*3)),w=(g-.5)*r,S=M=>[e+(n-e)*M+a*w,t+(s-t)*M+o*w],y=l()<(.1+v*.5)*f?(()=>{let M=_+(x-_)*(.3+l()*.6),I=.03+l()*.14;return[[_,M],[M+I,x]]})():[[_,x]];i.lineWidth=h*(1.15+l()*.5),i.globalAlpha=.86+l()*.14;for(let[M,I]of y)if(I>M){let A=S(M),L=S(I);i.beginPath(),i.moveTo(A[0],A[1]),i.lineTo(L[0],L[1]),i.stroke()}}i.globalAlpha=1}var du=(i,e)=>{i.fillStyle=e,i.strokeStyle=e};function Ya(i,e,t,n,s,r){let a=dp(Math.round(i*t),Math.round(e*t)),o=a.getContext("2d"),l=fu(s);o.scale(a.width/i,a.height/e);let c=1.3,h=11,u=c,f=e-c,d=f-u;o.fillStyle="#17171d",o.fillRect(0,0,i,e);for(let x=0;x<500;x++)o.fillStyle=`rgba(${l()<.6?"120,122,140":"0,0,0"},${.04+l()*.12})`,o.fillRect(l()*i,u+l()*d,.3+l()*5,.12+l()*.2);o.save(),o.beginPath(),o.rect(h,u,i-h*2,d),o.clip();let p=d*1.05,b=21,g=11.5,m=Math.round((i-h*2+p)/(b+g)),v=(i-h*2+p)/m;for(let x=0;x<m;x++){let w=h-p*.45+(x+.5)*v+(l()-.5)*3,S=b*(.88+l()*.26),y=n[[0,1,2,3,1,2,3][x%7]%n.length];du(o,y);let M=l()<.5,I=[w-p*.56,f+d*.06],A=[w+p*.56,u-d*.06],L=M?[I,A]:[A,I];Rl(o,L[0][0],L[0][1],L[1][0],L[1][1],S,1,0,l,{rag:.1}),Rl(o,L[0][0],L[0][1],L[1][0],L[1][1],S*.7,1,0,l,{rag:.03,dry:.25});for(let N of[-1,1])for(let F=0;F<4;F++)if(l()<.75){let E=N*(S/2+.6+l()*3.6),U=l()*.5,K=U+.2+l()*.4;o.lineWidth=.14+l()*.32,o.globalAlpha=.75,o.beginPath(),o.moveTo(I[0]+(A[0]-I[0])*U+E,I[1]+(A[1]-I[1])*U),o.lineTo(I[0]+(A[0]-I[0])*K+E,I[1]+(A[1]-I[1])*K),o.stroke()}o.globalAlpha=1;for(let N=0;N<12;N++)o.beginPath(),o.arc(w+(l()-.5)*(S+13),u+l()*d,.1+l()*l()*.55,0,pi),o.fill()}o.restore();for(let x=0;x<260;x++)o.fillStyle=`rgba(20,20,26,${.25+l()*.5})`,o.fillRect(h+l()*(i-h*2),u+l()*d,.15+l()*.9,.1+l()*.22);let _=(x,w,S,y,M)=>{let I=o.createLinearGradient(0,w,0,w+y);I.addColorStop(0,M?"#a5a8b8":"#4d4f5b"),I.addColorStop(.45,"#6b6d7b"),I.addColorStop(1,M?"#3a3b45":"#8d90a0"),o.fillStyle=I,o.fillRect(x,w,S,y)};_(0,0,i,c,!r),_(0,e-c,i,c,r);for(let[x,w]of[[0,1],[i-h,-1]]){let S=o.createLinearGradient(x,0,x+h,e);S.addColorStop(0,"#63656f"),S.addColorStop(.5,"#4b4d57"),S.addColorStop(1,"#3a3b44"),o.fillStyle=S,o.fillRect(x,0,h,e),o.strokeStyle="#8f92a2",o.lineWidth=.35,o.strokeRect(x+.4,.4,h-.8,e-.8),o.fillStyle="#0f0f14",o.fillRect(w>0?x+h-.4:x,0,.5,e);for(let y of[e*.27,e*.73])o.fillStyle="#1d1e24",o.beginPath(),o.arc(x+h/2,y,1.75,0,pi),o.fill(),o.fillStyle="#9598a8",o.beginPath(),o.arc(x+h/2,y,1.3,0,pi),o.fill(),o.fillStyle="#c9ccda",o.beginPath(),o.arc(x+h/2-.3,y-.35,.6,0,pi),o.fill();for(let y=0;y<18;y++){o.strokeStyle=`rgba(${l()<.5?"190,194,210":"15,15,20"},${.15+l()*.25})`,o.lineWidth=.12;let M=x+l()*h,I=l()*e;o.beginPath(),o.moveTo(M,I),o.lineTo(M+(l()-.5)*5,I+(l()-.5)*2),o.stroke()}}return a}function pu(i,e,t,n,s,r){let a=dp(Math.round(i*t),Math.round(e*t)),o=a.getContext("2d"),l=fu(r),c=e/2,h=3.5,u=10,f=i/u,d=f*.76;o.scale(a.width/i,a.height/e);for(let p=0;p<u;p++){let b=d*(.94+l()*.12),g=(p+.5)*f+(l()-.5)*1.6,m=g-b/2,v=g+b/2,_=h*.62,x=c+(l()-.5)*.5;du(o,n),o.save(),o.beginPath(),o.moveTo(m+_,x-h),o.lineTo(v+_,x-h),o.lineTo(v-_,x+h),o.lineTo(m-_,x+h),o.closePath(),o.clip(),Rl(o,m-_,x,v+_,x+(l()-.5)*.5,h*1.12,0,1,l,{step:.14,rag:.05,dry:1.1}),Rl(o,m-_,x,v+_,x,h*.68,0,1,l,{step:.14,rag:.01,dry:.15}),o.restore();let w=[0,1,0,2,0,1,1,0,2,0][p%10];if(w){let S=m+b*(.2+l()*.6);fp(o,S,x+h*.3,1.1+l()*.8,l,.8);for(let y=0;y<w+1;y++){let M=S+(l()-.5)*3.2,I=.8+l()*l()*4.2,A=.35+l()*.4;o.lineCap="round",o.lineWidth=A,o.beginPath(),o.moveTo(M,x+h*.3),o.lineTo(M,x+h/2+I),o.stroke(),o.beginPath(),o.arc(M,x+h/2+I,A*.8,0,pi),o.fill()}}for(let S=0;S<30;S++){let y=m-3+l()*(b+6),M=(l()+l()-1)*e*.46;o.globalAlpha=.55+l()*.45,o.beginPath(),o.arc(y,x+M,.1+l()*l()*.55*(1-GS(M)/e),0,pi),o.fill()}if(o.globalAlpha=1,s&&p<u-1){du(o,s);let S=(p+1)*f;fp(o,S,c+(l()-.5),1.15+l()*.5,l)}}return a}function mu(i,e,t,n,s,r,a){let o=dp(t,n),l=o.getContext("2d"),c=fu(a),h=r==="orm";l.scale(t/i,n/e),l.fillStyle=h?"rgb(0,112,150)":"#42454f",l.fillRect(0,0,i,e);for(let d=0;d<420;d++){let p=c(),b=c()*i,g=c()*e,m=2+c()*26;l.fillStyle=h?`rgba(0,${p<.5?78:175},150,.35)`:`rgba(${p<.4?"150,156,172":"18,19,25"},${.04+c()*.14})`,l.fillRect(b,g,.12+c()*.5,m)}for(let d=0;d<30;d++){let p=c()*i,b=c()*e,g=2+c()*7,m=l.createRadialGradient(p,b,0,p,b,g);m.addColorStop(0,h?"rgba(0,200,90,.5)":"rgba(16,15,21,.5)"),m.addColorStop(1,h?"rgba(0,200,90,0)":"rgba(16,15,21,0)"),l.fillStyle=m,l.fillRect(p-g,b-g,g*2,g*2)}let u=13,f=[2,1,0,2,3,1,2,0,1,3,2,0,1];for(let d=0;d<u;d++){let p=i*(.5+(c()+c()-1)*.36),b=(d+.15+c()*.7)*e/u,g=2.6+c()*2.7,m=1.1+c()*.9,v=s[f[d%f.length]%s.length],_=h?"rgb(0,138,0)":v,x=1+(c()*1e6|0),w=c()<.5;for(let S of[-i,0,i])for(let y of[-e,0,e]){let M=fu(x),I=p+S,A=b+y;if(I<-22||I>i+22||A<-40||A>e+40)continue;let L=g*3.4,N=l.createRadialGradient(I,A,0,I,A,L),F=h?"#008a00":v;N.addColorStop(0,F+(h?"90":"78")),N.addColorStop(1,F+"00"),l.fillStyle=N,l.fillRect(I-L,A-L,L*2,L*2),du(l,_),fp(l,I,A,g,M,m),w&&Rl(l,I-1,A-g*m*1.3,I+(M()-.5)*3,A+g*m*2.6,g*1.9,1,0,M,{rag:.4});for(let E=0;E<4;E++){let U=I+(M()-.5)*g*1.9,K=(3+M()*8)*m,z=.45+M()*.55;l.lineCap="round",l.lineWidth=z,l.beginPath(),l.moveTo(U,A),l.lineTo(U,A+K),l.stroke(),l.beginPath(),l.arc(U,A+K,z*.75,0,pi),l.fill()}}}return o}var Ja=Math.PI/180,pp={blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:kt,blendSrcAlpha:Rr,blendDstAlpha:kt},qn=i=>new Ge().setStyle(i||"#ffffff",qe),Za=i=>{let e=qn(i);return[e.r,e.g,e.b]};function xp(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var bu=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Ki=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function Wn(i,e,t){let n=qn(i),s=qn(e);return"#"+n.lerp(s,t).getHexString(qe)}var mp=new Map;function ji(i,e,t={}){if(mp.has(i))return mp.get(i);let n=e(),s=new rn(n);return s.colorSpace=t.data?Jt:qe,s.wrapS=s.wrapT=t.clamp?on:Tn,s.minFilter=t.clamp?xt:dn,s.magFilter=xt,s.generateMipmaps=!t.clamp,s.anisotropy=8,mp.set(i,s),s}function VS(i,e,t,n){let s=i.getImageData(0,0,e,e),r=s.data,a=xp(n);for(let o=0;o<r.length;o+=4){let l=(a()-.5)*255*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function er(i,e,t,n,s){let r=e/t.rep,a=n==="h",o=xp(s),l=(d,p)=>a?`rgb(${p*255|0},${p*255|0},${p*255|0})`:d;i.fillStyle=l(t.base,.8),i.fillRect(0,0,e,e);let c=(d,p,b,g)=>{i.fillStyle=l(t.seam,.25);for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r-p*r/2,0,p*r,e),i.fillRect(0,m*r-p*r/2,e,p*r);if(!a&&g){i.fillStyle="rgba(255,255,255,.55)";for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r+p*r/2,0,.5*r,e),i.fillRect(0,m*r+p*r/2,e,.5*r)}},h=(d,p)=>{for(let b=0;b<=t.rep+.01;b+=d)for(let g=0;g<=t.rep+.01;g+=d)i.fillStyle=l(t.bolt||t.seam,.55),i.beginPath(),i.arc(b*r,g*r,p*r,0,7),i.fill(),i.fillStyle=l("#f4f6f8",.95),i.beginPath(),i.arc(b*r-.3*r,g*r-.3*r,p*.45*r,0,7),i.fill()},u=(d,p,b,g,m)=>{let v=t.rep/d,_=[];for(let x=0;x<d;x++)for(let w=0;w<d;w++){let S=7+(o()*3|0),y=[];for(let M=0;M<S;M++)y.push(v*b*(.8+o()*.28));_.push({cx:(w+.5+(o()-.5)*p)*v,cy:(x+.5+(o()-.5)*p)*v,k:S,rr:y,a0:o()*6.3,v:o()})}for(let x of _)for(let w of[-t.rep,0,t.rep])for(let S of[-t.rep,0,t.rep]){let y=x.cx+w,M=x.cy+S;if(!(y<-v||y>t.rep+v||M<-v||M>t.rep+v)){i.beginPath();for(let I=0;I<x.k;I++){let A=x.a0+I/x.k*Math.PI*2;i.lineTo((y+Math.cos(A)*x.rr[I])*r,(M+Math.sin(A)*x.rr[I])*r)}i.closePath(),i.fillStyle=g(x),i.fill(),m&&(i.strokeStyle=m,i.lineWidth=1.3*r,i.stroke())}}},f=n==="e";if(t.gen==="rock")i.fillStyle=f?"#fff":l(t.joint,.2),i.fillRect(0,0,e,e),u(5,.7,.56,d=>f?"#000":l(Wn(t.base,t.tint,d.v),.78+d.v*.18));else if(t.gen==="lava"){if(f?(i.fillStyle="#9a9a9a",i.fillRect(0,0,e,e)):(i.fillStyle=l(t.joint,.15),i.fillRect(0,0,e,e)),!a)for(let d=0;d<90;d++){let p=o()*e,b=o()*e,g=(3+o()*9)*r,m=i.createRadialGradient(p,b,0,p,b,g);m.addColorStop(0,f?"rgba(255,255,255,.9)":t.seam),m.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(255,192,77,0)"),i.fillStyle=m,i.fillRect(p-g,b-g,g*2,g*2)}u(4,.6,.47,d=>f?"#000":l(Wn(t.base,t.tint,d.v),.85),f?"rgba(90,90,90,.9)":a?null:"rgba(255,110,30,.45)")}else if(t.gen==="concrete"){let d=t.rep/2;for(let p=0;p<2;p++)for(let b=0;b<2;b++)i.fillStyle=l(Wn(t.base,t.tint,o()),.8+o()*.04),i.fillRect(p*d*r,b*d*r,d*r,d*r);if(!a)for(let p=0;p<6;p++){let b=o()*e,g=o()*e,m=(8+o()*22)*r,v=i.createRadialGradient(b,g,0,b,g,m);v.addColorStop(0,`rgba(60,58,52,${.05+o()*.06})`),v.addColorStop(1,"rgba(60,58,52,0)"),i.fillStyle=v,i.fillRect(b-m,g-m,m*2,m*2)}i.fillStyle=l(t.joint,.4),i.fillRect(d*r-.5*r,0,r,e),i.fillRect(0,d*r-.5*r,e,r),c(t.rep,1.4,t.seam,!1)}else if(t.gen==="marble"){let d=t.rep/2;for(let p=0;p<2;p++)for(let b=0;b<2;b++)i.fillStyle=l(Wn(t.base,t.tint,o()),.86),i.fillRect(p*d*r,b*d*r,d*r,d*r);if(!a)for(let p=0;p<9;p++){let b=o()*t.rep,g=o()*t.rep,m=o()*6.3,v=30+o()*60,_=b+Math.cos(m)*v,x=g+Math.sin(m)*v,w=[b+(o()-.5)*30,g+(o()-.5)*30],S=.25+o()*.7;for(let y of[-t.rep,0,t.rep])for(let M of[-t.rep,0,t.rep])i.strokeStyle=t.vein||t.seam,i.globalAlpha=.12+o()*.2,i.lineWidth=S*r,i.beginPath(),i.moveTo((b+y)*r,(g+M)*r),i.quadraticCurveTo((w[0]+y)*r,(w[1]+M)*r,(_+y)*r,(x+M)*r),i.stroke();i.globalAlpha=1}i.fillStyle=l(t.joint,.5),i.fillRect(d*r-.3*r,0,.6*r,e),i.fillRect(0,d*r-.3*r,e,.6*r),c(t.rep,.8,t.seam,!1)}else if(t.gen==="parquet"){let b=Math.round(t.rep/10);for(let g=0;g<b;g++){let m=(o()*4|0)*10;for(let v=-40;v<t.rep+40;v+=40){let _=v+m,x=o();for(let w of[0,_+40>t.rep?-t.rep:0]){if(w===0&&_>=t.rep)continue;let S=(_+w)*r,y=g*10*r,M=40*r,I=10*r;if(i.fillStyle=l(Wn(t.base,t.tint,x),.8+x*.06),i.fillRect(S,y,M,I),!a)for(let A=0;A<4;A++)i.fillStyle=`rgba(40,22,10,${.06+o()*.08})`,i.fillRect(S,y+(1+o()*8)*r,M,(.3+o()*.5)*r);i.fillStyle=l(t.joint,.3),i.fillRect(S-.35*r,y,.7*r,I)}}i.fillStyle=l(t.joint,.3),i.fillRect(0,g*10*r-.35*r,e,.7*r)}}else if(t.gen==="wainscot"){let d=e*.6;if(i.fillStyle=l(t.base,.7),i.fillRect(0,0,e,d),!a){i.fillStyle="rgba(255,225,170,.09)";for(let b=0,g=7*r;g<d;b++,g+=14*r)for(let m=0;m<e;m+=16*r){let v=m+(b%2?8*r:0),_=3.2*r;i.beginPath(),i.moveTo(v,g-_*1.4),i.lineTo(v+_,g),i.lineTo(v,g+_*1.4),i.lineTo(v-_,g),i.closePath(),i.fill()}}i.fillStyle=l(t.tint,.85),i.fillRect(0,d,e,e-d);let p=e/2;for(let b=0;b<2;b++)i.strokeStyle=l(t.seam,.4),i.lineWidth=2.2*r,i.strokeRect(b*p+p*.1,d+(e-d)*.16,p*.8,(e-d)*.58);i.fillStyle=l(t.trim||"#d4ac5c",1),i.fillRect(0,d-2.2*r,e,3.2*r),i.fillStyle=l(t.seam,.3),i.fillRect(0,e-6*r,e,6*r)}else if(t.gen==="tiles"){let d=t.rep/2;for(let p=0;p<2;p++)for(let b=0;b<2;b++)i.fillStyle=l(Wn(t.base,t.tint,o()*.8),.82+o()*.04),i.fillRect(p*d*r,b*d*r,d*r,d*r);if(!a)for(let p=0;p<14;p++){i.strokeStyle=`rgba(90,100,115,${.03+o()*.05})`,i.lineWidth=(.3+o()*.6)*r,i.beginPath();let b=o()*e,g=o()*e,m=o()*6.3,v=(4+o()*18)*r;i.moveTo(b,g),i.lineTo(b+Math.cos(m)*v,g+Math.sin(m)*v),i.stroke()}i.fillStyle=l(t.joint,.55),i.fillRect(d*r-.4*r,0,.8*r,e),i.fillRect(0,d*r-.4*r,e,.8*r),c(t.rep,1.6,t.seam,!0),h(t.rep,2.5)}else if(t.gen==="tread"){for(let p=0;p<t.rep;p+=10)for(let b=0;b<t.rep;b+=10){let g=(b+p)/10%2?.6:-.6;i.save(),i.translate((b+10/2)*r,(p+10/2)*r),i.rotate(g),i.fillStyle=l(t.joint,.45),i.beginPath(),i.ellipse(.5*r,.6*r,4.2*r,1.1*r,0,0,7),i.fill(),i.fillStyle=l(Wn(t.base,"#ffffff",.35),1),i.beginPath(),i.ellipse(0,0,4.2*r,1.1*r,0,0,7),i.fill(),i.restore()}c(t.rep,1.8,t.seam,!0),h(t.rep/2,1.8)}else if(t.gen==="hex"){let b=t.rep/7,g=t.rep/4,m=g/3,v=(_,x)=>{i.beginPath();for(let w=0;w<6;w++){let S=Math.PI/6+w*Math.PI/3;i.lineTo((_+Math.cos(S)*m*.94*(b/(Math.sqrt(3)*m)))*r,(x+Math.sin(S)*m*.94)*r)}i.closePath()};i.fillStyle=l(t.joint,.35),i.fillRect(0,0,e,e);for(let _=-1;_<=8;_++)for(let x=-1;x<=7;x++){let w=x*b+(_%2?b/2:0),S=_*g/2*1;v(w,S),i.fillStyle=l(Wn(t.base,t.tint,o()*.9),.85),i.fill()}}else if(t.gen==="panels"){for(let d=0;d<3;d++){let p=o()*(t.rep-30),b=o()*(t.rep-20);i.strokeStyle=l(t.joint,.55),i.lineWidth=.8*r,i.strokeRect(p*r,b*r,(14+o()*16)*r,(10+o()*10)*r)}i.fillStyle=l(Wn(t.base,t.tint,.5),.8),i.fillRect(t.rep/2*r,0,t.rep/2*r,t.rep/2*r),i.fillRect(0,t.rep/2*r,t.rep/2*r,t.rep/2*r),i.fillStyle=l(t.joint,.5),i.fillRect(t.rep/2*r-.4*r,0,.8*r,e),i.fillRect(0,t.rep/2*r-.4*r,e,.8*r),c(t.rep,1.8,t.seam,!0)}else if(t.gen==="wall"){i.fillStyle=l(t.seam,.3);for(let d=0;d<=t.rep;d+=t.rep/2)i.fillRect(d*r-.7*r,0,1.4*r,e);i.fillRect(0,e*.62,e,1.2*r)}n==="col"&&t.grain&&VS(i,e,t.grain,s+7)}function HS(i,e=2.2){let t=i.width,n=i.getContext("2d"),s=n.getImageData(0,0,t,t).data,r=n.createImageData(t,t),a=r.data,o=(c,h)=>s[((h+t)%t*t+(c+t)%t)*4]/255;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=o(h+1,c-1)+2*o(h+1,c)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h-1,c)+o(h-1,c+1)),f=o(h-1,c+1)+2*o(h,c+1)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h,c-1)+o(h+1,c-1)),d=-u*e,p=f*e,b=1,g=Math.hypot(d,p,b);d/=g,p/=g,b/=g;let m=(c*t+h)*4;a[m]=(d*.5+.5)*255,a[m+1]=(p*.5+.5)*255,a[m+2]=(b*.5+.5)*255,a[m+3]=255}let l=Ki(t,t);return l.getContext("2d").putImageData(r,0,0),l}function cb(i,e){let t=i.tex,n=e.tex,s="floor|"+JSON.stringify(t)+"|"+n,r=bu(s),a=ji(s,()=>{let c=Ki(n,n);return er(c.getContext("2d"),n,t,"col",r),c}),o=e.normals?ji(s+"|n",()=>{let c=Math.min(512,n),h=Ki(c,c);return er(h.getContext("2d"),c,t,"h",r),HS(h)},{data:!0}):null,l=i.glow?ji(s+"|e",()=>{let c=Math.min(512,n),h=Ki(c,c);return er(h.getContext("2d"),c,t,"e",r),h}):null;return{map:a,normal:o,glow:l}}function WS(i){return i?ji("mask|"+i,()=>{let n=Ki(128,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.filter="blur(2.5px)",s.fillStyle="#fff";for(let[r,a]of[[.04,.36],[.53,.3]])for(let o=0;o<3;o++)for(let l=0;l<2;l++){let h=a/3,u=.02+l*(.21+.035),f=r+o*h,d=.42;s.beginPath(),s.moveTo((u+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.lineTo((u+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.closePath(),s.fill()}return n},{data:!0,clamp:!0}):null}function qS(i,e,t){let s=Ki(512,512),r=s.getContext("2d"),a=xp(t);r.fillStyle=e,r.strokeStyle=e,r.lineCap="round",r.lineJoin="round",r.shadowColor=e,r.shadowBlur=10;let o=(l,c,h)=>{for(let u=0;u<h;u++){let f=l+(a()-.5)*120,d=20+a()*70;r.lineWidth=5+a()*6,r.beginPath(),r.moveTo(f,c),r.lineTo(f,c+d),r.stroke(),r.beginPath(),r.arc(f,c+d,r.lineWidth*.7,0,7),r.fill()}};if(i==="splat"){r.beginPath();for(let l=0;l<=26;l++){let c=l/26*Math.PI*2,h=95+(l%2?40:0)*a()+a()*30;r.lineTo(256+Math.cos(c)*h,256+Math.sin(c)*h)}r.closePath(),r.fill();for(let l=0;l<22;l++){let c=a()*6.3,h=150+a()*90,u=4+a()*16;r.beginPath(),r.arc(256+Math.cos(c)*h,256+Math.sin(c)*h,u,0,7),r.fill()}for(let l=0;l<6;l++){let c=a()*6.3;r.lineWidth=8+a()*10,r.beginPath(),r.moveTo(256+Math.cos(c)*110,256+Math.sin(c)*110),r.lineTo(256+Math.cos(c)*(170+a()*60),256+Math.sin(c)*(170+a()*60)),r.stroke()}}else if(i==="crown")r.lineWidth=26,r.beginPath(),r.moveTo(90,330),r.lineTo(70,150),r.lineTo(180,240),r.lineTo(256,110),r.lineTo(332,240),r.lineTo(442,150),r.lineTo(422,330),r.closePath(),r.stroke(),r.lineWidth=22,r.beginPath(),r.moveTo(100,380),r.lineTo(412,380),r.stroke(),o(256,392,4);else if(i==="slashes"){for(let l=0;l<3;l++)r.lineWidth=l===2?22:42,r.beginPath(),r.moveTo(60+l*70,440),r.lineTo(300+l*70,90),r.stroke();o(160,440,3)}else if(i==="arrow")r.beginPath(),r.moveTo(256,50),r.lineTo(440,250),r.lineTo(330,250),r.lineTo(330,460),r.lineTo(182,460),r.lineTo(182,250),r.lineTo(72,250),r.closePath(),r.fill();else if(i==="hazard")r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.moveTo(256,30),r.lineTo(490,450),r.lineTo(22,450),r.closePath(),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(256,92),r.lineTo(436,418),r.lineTo(76,418),r.closePath(),r.fill(),r.fillStyle="#141a24",r.fillRect(236,180,40,150),r.beginPath(),r.arc(256,372,24,0,7),r.fill();else if(i==="trefoil"){r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,240,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.arc(256,256,220,0,7),r.fill(),r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,34,0,7),r.fill();for(let l=0;l<3;l++){let c=-Math.PI/2+l*Math.PI*2/3;r.beginPath(),r.moveTo(256+Math.cos(c-.52)*60,256+Math.sin(c-.52)*60),r.arc(256,256,190,c-.52,c+.52),r.arc(256,256,60,c+.52,c-.52,!0),r.fill()}}r.globalCompositeOperation="destination-out",r.shadowBlur=0;for(let l=0;l<900;l++)r.fillStyle=`rgba(0,0,0,${.15+a()*.5})`,r.fillRect(a()*512,a()*512,1+a()*3,1+a()*3);return s}function XS(i){let t=Math.round(i.w*8),n=Math.round(i.h*8),s=Ki(t,n),r=s.getContext("2d");r.fillStyle=i.bg||"#141a24",r.fillRect(0,0,t,n);let a=(o,l=900)=>`${l} ${o}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;if(r.textAlign="center",r.textBaseline="middle",i.art==="logo")r.strokeStyle="rgba(255,255,255,.18)",r.lineWidth=6,r.strokeRect(10,10,t-20,n-20),r.font=a(n*.56),r.lineWidth=n*.08,r.strokeStyle="#ffffff",r.fillStyle=i.col,r.strokeText("BAD CHEMISTRY",t/2,n*.54),r.fillText("BAD CHEMISTRY",t/2,n*.54);else if(i.art==="neon"){r.font=a(n*.62),r.shadowColor=i.col,r.shadowBlur=n*.18,r.fillStyle="#ffffff";for(let o=0;o<3;o++)r.fillText(i.text,t/2,n*.54);r.shadowBlur=0,r.strokeStyle=i.col,r.lineWidth=6,r.strokeRect(14,14,t-28,n-28)}else r.font=a(n*.6),r.fillStyle=i.col,r.fillText(i.text||i.name||"",t/2,n*.54);return s}function gu(i,e,t,n,s,r){let a=new dt,o=[[i,t],[e,t],[e,n],[i,n]];return a.setAttribute("position",new Je(new Float32Array(o.flatMap(([l,c])=>[l,s,c])),3)),a.setAttribute("normal",new Je(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),a.setAttribute("uv",new Je(new Float32Array(o.flatMap(([l,c])=>r(l,c))),2)),a.setIndex([0,3,1,1,3,2]),a}function Or(i,e,t,n,s,r,a){let o=new ue(new Mt(e-i,r-s,n-t),a);return o.position.set((i+e)/2,(s+r)/2,(t+n)/2),o}var jS=new $e,hb=new Pt,KS=new R,YS=new R,JS=new un;function Zs(i,e,t){let n=new fs(i,e,Math.max(1,t.length));return t.forEach((s,r)=>{hb.setFromEuler(JS.set(0,-(s[6]||0)*Ja,0)),n.setMatrixAt(r,jS.compose(KS.set(s[0],s[2],s[1]),hb,YS.set(s[3],s[4],s[5])))}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n}var ZS=`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`,$S=`varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`,QS=`attribute vec3 color; attribute vec4 tube; varying vec3 vC; varying vec4 vT;
void main() { vC = color; vT = tube; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,e2=`varying vec3 vC; varying vec4 vT; uniform float uK;
void main() { float d = length(vec2(max(0.0, abs(vT.x) - vT.z), vT.y)), r = d / vT.w; if (r > 1.0) discard;
  float a = (0.95 * exp(-d * d * 0.12) + 0.5 * exp(-d * 0.3)) * (1.0 - r * r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;function t2(i){let e=[],t=[],n=[],s=[];i.forEach(([a,o,l,c,h,u,f],d)=>{let p=Za(c);for(let[b,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let m=b*(h+f),v=g*f;e.push(a+(u?v:m),l,o+(u?m:v)),t.push(...p),n.push(m,v,h,f)}s.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let r=new dt;return r.setAttribute("position",new Je(new Float32Array(e),3)),r.setAttribute("color",new Je(new Float32Array(t),3)),r.setAttribute("tube",new Je(new Float32Array(n),4)),r.setIndex(s),r}var Xi=2,n2="varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",i2=`uniform sampler2D uL; uniform vec4 uR; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb; gl_FragColor = vec4(e * (0.3 + 0.5 * e), 0.0); }`;function s2(i,e,t){let n=Math.ceil(t.w/Xi),s=Math.ceil(t.h/Xi),r=new Float32Array(n*s*3);for(let[c,h,,u,f,,d=0,p=0]of i){let b=Za(u),g=Math.max(0,Math.floor((c-d-f-t.x)/Xi)),m=Math.min(n-1,Math.ceil((c+d+f-t.x)/Xi)),v=Math.max(0,Math.floor((h-p-f-t.y)/Xi)),_=Math.min(s-1,Math.ceil((h+p+f-t.y)/Xi));for(let x=v;x<=_;x++)for(let w=g;w<=m;w++){let S=Math.max(0,Math.abs(t.x+(w+.5)*Xi-c)-d)/f,y=Math.max(0,Math.abs(t.y+(x+.5)*Xi-h)-p)/f,M=S*S+y*y;if(M>=1)continue;let I=1-Math.sqrt(M),A=(.45*(1-M)*(1-M)+.55*I*I*I)*e,L=(x*n+w)*3;r[L]+=b[0]*A,r[L+1]+=b[1]*A,r[L+2]+=b[2]*A}}let a=new Uint16Array(n*s*4),o=ya.toHalfFloat(1);for(let c=0;c<n*s;c++){for(let h=0;h<3;h++)a[c*4+h]=ya.toHalfFloat(1-Math.exp(-r[c*3+h]));a[c*4+3]=o}let l=new ui(a,n,s,Zn,Cn);return l.colorSpace=Jt,l.minFilter=l.magFilter=xt,l.wrapS=l.wrapT=on,l.generateMipmaps=!1,l.needsUpdate=!0,{tex:l,size:[n*Xi,s*Xi]}}function ub(i,e){let t=[],n=[],s=[];i.forEach(([a,o,l,c],h)=>{t.push(a,e,l,o,e,l,o,e,c,a,e,c),n.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(h*4,h*4+3,h*4+1,h*4+1,h*4+3,h*4+2)});let r=new dt;return r.setAttribute("position",new Je(new Float32Array(t),3)),r.setAttribute("normal",new Je(new Float32Array(n),3)),r.setIndex(s),r}var kr=.6,r2=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1/np).toFixed(4)}); }`)},xu={value:new R(200,1700,560)},$s=10,gp=320,a2=`
uniform vec3 uLfEye; uniform sampler2D uLfPool; uniform vec4 uLfPoolR; uniform vec3 uLfWash; uniform vec4 uLfFl;   // uLfFl: gloss, the floor's average paleness, its length, how strongly the pools light it
uniform int uLfN; uniform vec3 uLfA[${$s}]; uniform vec3 uLfB[${$s}]; uniform vec3 uLfC[${$s}]; uniform vec4 uLfS[${$s}];   // each lamp: its two ends, its colour, how tight its core and its halo are, how strong its halo is and how much it lights the floor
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
  for (int i = 0; i < ${$s}; i++) {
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
`,o2=`{
  vec2 o = min(vLfW.xz, vec2(400.0, uLfFl.z) - vLfW.xz);      // a little darker right against the walls, where less light gets in
  gl_FragColor.rgb = (gl_FragColor.rgb + lfFloor(diffuseColor.rgb, vLfW)) * (1.0 - 0.42 * exp(-max(0.0, min(o.x, o.y)) / 5.0));
}
#include <tonemapping_fragment>`,Cl=(i,e)=>({onBeforeCompile:t=>{e&&r2(t),Object.assign(t.uniforms,i),t.fragmentShader=t.fragmentShader.replace("void main() {",a2+"void main() {").replace("#include <tonemapping_fragment>",o2)},customProgramCacheKey:()=>"floorlit|"+!!e}),bp=2.4,l2=`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
void main() {
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vP = position * vS; vN = normal; vT = instanceColor;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,c2=`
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
}`;function fb(i={}){let e=new it;e.name="room";let t=new it;t.name="room:bake";let n=new it;n.name="room:live",e.add(t,n);let s={value:1},r=new WeakSet,a=P=>{if(!P||!P.isMeshStandardMaterial||r.has(P))return P;r.add(P);let J=P.onBeforeCompile,se=P.customProgramCacheKey();return P.onBeforeCompile=(_e,Me)=>{J.call(P,_e,Me),_e.uniforms.uLfDim=s,_e.uniforms.uLfDimH=M.uLfFl,_e.fragmentShader=_e.fragmentShader.replace("void main() {",`uniform float uLfDim; uniform vec4 uLfDimH;
void main() {`).replace("#include <opaque_fragment>",`{
  vec2 o = max(-vLfW.xz, vLfW.xz - vec2(400.0, uLfDimH.z));      // how far past the playfield
  outgoingLight = totalEmissiveRadiance + (outgoingLight - totalEmissiveRadiance) * mix(1.0, uLfDim, smoothstep(11.0, 17.0, max(o.x, o.y)));
}
#include <opaque_fragment>`)},P.customProgramCacheKey=()=>se+"|dim",P},o=P=>(i.lit||(J=>J))(a(P)),l=new Map,c=null,h=null,u=null,f=400,d=800,p=null,b=[],g=[],m=null,v=null,_=null,x=[],w=0,S=new ui(new Uint8Array([0,0,0,255]),1,1);S.needsUpdate=!0;let y=()=>Array.from({length:$s},()=>new R),M={uLfEye:xu,uLfPool:{value:S},uLfPoolR:{value:new ot(0,0,1,1)},uLfWash:{value:new R},uLfFl:{value:new ot(.3,.1,800,1)},uLfN:{value:0},uLfA:{value:y()},uLfB:{value:y()},uLfC:{value:y()},uLfS:{value:Array.from({length:$s},()=>new ot)}},I=[],A=P=>(I.push(P),P),L=()=>(typeof i.env=="function"?i.env():i.env)||null,N=(P,J={})=>o(A(new lt(Object.assign({color:qn(P.col||P.base||"#cccccc"),roughness:P.rough==null?.6:P.rough,metalness:P.metal==null?.1:P.metal},P.env!=null&&L()?{envMap:L(),envMapIntensity:P.env}:{},J)))),F=(P,J,se=!0)=>(J.castShadow=se&&p.shadows,J.receiveShadow=!0,P.add(J),J),E=(P,J)=>A(new vt({color:qn(P).multiplyScalar(J),toneMapped:!1}));function U(){for(let P of[t,n])for(;P.children.length;)P.remove(P.children[0]);for(let P of I.splice(0))P.dispose&&P.dispose();b=[],g=[],v=_=h=null,M.uLfPool.value=S}function K(){let P=u.floor,J=P.env==null?.38:P.env,se,_e;if(P.layout&&c){let T=h=A(new rn(c)),Q=i.fit(d);T.colorSpace=qe,T.minFilter=dn,T.magFilter=xt,T.anisotropy=8,se=N({base:"#ffffff",rough:P.rough,metal:P.metal,env:J},Object.assign({map:T,color:new Ge(kr,kr,kr)},Cl(M,!0))),_e=(we,ge)=>[Q.u[0]+(Q.u[1]-Q.u[0])*we/f,1-(Q.v[0]+(Q.v[1]-Q.v[0])*ge/d)]}else{let{map:T,normal:Q}=cb(P,p),we=P.tex.rep;se=N({base:"#ffffff",rough:P.rough,metal:P.metal,env:J},Object.assign({map:T,normalMap:Q},Cl(M))),Q&&se.normalScale.set(.9,.9),_e=(ge,Ie)=>[ge/we,-(Ie-d/2)/we]}let Me=new ue(A(gu(0,f,0,d,0,_e)),se);Me.receiveShadow=!0,Me.name="floor",t.add(Me);let Ee=u.markings;if(Ee.ends==="spray")return X(Ee,J);if(!Ee.ends&&!Ee.center&&!(Ee.drains||[]).length)return;let B=2,oe=Math.round(f*B),be=Math.round(d*B),Fe=Ki(oe,be),$=Fe.getContext("2d");$.scale(B,B);let ze=12;for(let[T,Q]of[[0,!0],[d-ze,!1]])if(Ee.ends==="hazard"){$.save(),$.beginPath(),$.rect(0,T,f,ze),$.clip(),$.fillStyle="#20262e",$.fillRect(0,T,f,ze),$.fillStyle=Ee.endCol;for(let we=-24;we<f+24;we+=16)$.beginPath(),$.moveTo(we,T+ze),$.lineTo(we+8,T+ze),$.lineTo(we+17,T),$.lineTo(we+9,T),$.closePath(),$.fill();$.restore(),$.fillStyle="rgba(255,255,255,.25)",$.fillRect(0,Q?T+ze-.6:T,f,.6)}else Ee.ends==="line"&&($.fillStyle=Ee.endCol,$.fillRect(0,Q?T+ze-2:T,f,2));if(Ee.center){let T=d/2;if($.save(),$.shadowColor=Ee.centerCol,$.shadowBlur=5,$.fillStyle=Ee.centerCol,Ee.center==="dashed")for(let Q=4;Q<f-4;Q+=20)$.fillRect(Q,T-.9,13,1.8);else $.fillRect(0,T-.9,f,1.8);$.restore(),$.fillStyle="rgba(60,70,84,.35)";for(let Q of[2,f-6])$.fillRect(Q,T-2.5,4,5)}for(let[T,Q]of Ee.drains||[]){let we=T*f,ge=Q*d,Ie=13;$.fillStyle="#3d4550",$.beginPath(),$.arc(we,ge,Ie,0,7),$.fill(),$.fillStyle="#9aa4ae",$.beginPath(),$.arc(we,ge,Ie-1.6,0,7),$.fill(),$.fillStyle="#2b323b";for(let Oe=-3;Oe<=3;Oe++){let le=Math.sqrt(Math.max(0,(Ie-3.5)**2-(Oe*2.6)**2));$.fillRect(we-le,ge+Oe*2.6-.8,le*2,1.6)}}let De=new rn(Fe);De.colorSpace=qe,De.anisotropy=8,A(De);let Ne=N({base:"#ffffff",rough:P.rough,metal:P.metal*.5,env:P.env==null?.38:P.env},Object.assign({map:De,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Cl(M))),D=new ue(A(gu(0,f,0,d,.05,(T,Q)=>[T/f,1-Q/d])),Ne);D.receiveShadow=!0,D.renderOrder=1,D.name="markings",t.add(D)}let z=16;function X(P,J){let se=Math.min(4.8,p.tex/214),_e=(Me,Ee,B,oe,be)=>{let Fe=ji(["spray",Me,P.id,se,Math.round(B)].join("|"),oe,{clamp:!0}),$=N({base:"#ffffff",rough:.72,metal:.04,env:J},Object.assign({map:Fe,color:new Ge(kr,kr,kr),transparent:!!be,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Cl(M,!0))),ze=new ue(A(gu(0,f,Ee,Ee+B,.05,(De,Ne)=>[De/f,1-(Ne-Ee)/B])),$);ze.receiveShadow=!0,ze.renderOrder=1,ze.name="markings",t.add(ze)};_e("far",0,z,()=>Ya(f,z,se,P.sprays,11,!1)),_e("near",d-z,z,()=>Ya(f,z,se,P.sprays,29,!0)),P.center&&_e("mid",d/2-8,16,()=>pu(f,16,se,P.centerCol,P.dots,7),!0)}function V(P,J){let se=P.art||{},_e=P.size,Me;if(se.art==="image"?Me=se.img?lp(se.img):null:Me=ji("decal|"+P.decal,()=>qS(se.art,se.col,bu(P.decal)),{clamp:!0}),!Me)return null;let[Ee,B,oe]=xe(P),be=P.on==="wall",Fe=A(new wt(_e,_e)),$=new ue(Fe,N({base:"#ffffff",rough:.7,metal:0},Object.assign({map:Me,transparent:!0,opacity:P.opacity,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-J*.01,polygonOffsetUnits:-2},P.on==="floor"?Cl(M):{})));return be?($.position.set(Ee,oe||60,B+.3),$.rotation.set(0,-(P.yaw||0)*Ja,-P.rot*Ja)):($.position.set(Ee,.08+J*.002,B),$.rotation.set(-Math.PI/2,0,-P.rot*Ja)),$.receiveShadow=!0,$.renderOrder=2,$.name="decal:"+P.decal,$}let G=[],ne=[],H=[];function q(){let P=u.curb,J=ie().curb,se=N({col:P.top,rough:P.rough,metal:P.metal}),_e=N(P),Me=[_e,_e,se,_e,_e,_e],Ee=[[-J.side,0,-J.far,d+J.near,0,J.h],[f,f+J.side,-J.far,d+J.near,0,J.h],[0,f,-J.far,0,0,J.h],[0,f,d,d+J.near,0,J.hNear]];for(let B of Ee){let oe=Or(...B,Me);oe.name="curb",F(n,oe)}}function j(){let P=u.railing,J=ie().curb,se=u.lighting,_e=u.lights,Me=_e.corner,Ee=O=>_e.tubes[O%_e.tubes.length],B={},oe=[],be=[],Fe=[],$=[],ze=[],De=(O,re,de,Ae,ke,je)=>{(B[Ae]=B[Ae]||[]).push([O,re,de+.6,je?3:ke,1.2,je?ke:3]),ne.push([O,re,de+1.3,Ae,ke/2,je,15]),G.push([O,re,de+1,Ae,78,0,je?0:ke/2,je?ke/2:0])};if(P.style==="pipes")return Y(P,J,_e,se);let Ne=P.h,D=J.h,T=-J.side+4,Q=f+J.side-4,we=-J.far+4,ge=d+J.near-4,Ie=Math.max(2,Math.round((d+J.far+J.near)/P.spacing)),Oe=(ge-we)/Ie;for(let O=1;O<Ie;O++){let re=we+O*Oe;oe.push([T,re,D+(Ne+3)/2,4.5,Ne+3,4.5],[Q,re,D+(Ne+3)/2,4.5,Ne+3,4.5])}let le=4;for(let O=1;O<le;O++){let re=f*O/le;oe.push([re,we,D+(Ne+3)/2,4.5,Ne+3,4.5]),oe.push([re,ge,J.hNear+(Ne*.7+3)/2,4.5,Ne*.7+3,4.5])}for(let[O,re,de,Ae]of[[T,we,D,Ne+8],[Q,we,D,Ne+8],[T,ge,J.hNear,Ne*.7+8],[Q,ge,J.hNear,Ne*.7+8]])be.push([O,re,de+Ae/2,9,Ae,9]);let Se=[we,...Array.from({length:Ie-1},(O,re)=>we+(re+1)*Oe),ge],Re=[T,...Array.from({length:le-1},(O,re)=>f*(re+1)/le),Q],k=(O,re)=>[(O+re)/2,Math.abs(re-O)];for(let O=0;O<Se.length-1;O++){let[re,de]=k(Se[O],Se[O+1]);for(let Ae of[T,Q])Fe.push([Ae,re,D+Ne/2,bp,Ne,de-4.5]),$.push(Ee(O)),ze.push([Ae,re,D+Ne*.5,1.4,1.4,de],[Ae,re,D+Ne,2.2,2.2,de]);for(let Ae of[-J.side+9.5,f+J.side-9.5])De(Ae,re,J.h,Ee(O),de*_e.fill,1)}for(let O=0;O<Re.length-1;O++){let[re,de]=k(Re[O],Re[O+1]);Fe.push([re,we,D+Ne/2,de-4.5,Ne,bp]),$.push(Ee(O)),ze.push([re,we,D+Ne*.5,de,1.4,1.4],[re,we,D+Ne,de,2.2,2.2]),Fe.push([re,ge,J.hNear+Ne*.35,de-4.5,Ne*.7,bp]),$.push(Ee(O)),ze.push([re,ge,J.hNear+Ne*.35,de,1.4,1.4],[re,ge,J.hNear+Ne*.7,de,2.2,2.2]),De(re,-J.far+9,J.h,Ee(O),de*_e.fill,0),De(re,d+J.near-9,J.hNear,Ee(O),de*_e.fill,0)}for(let[O,re,,,de]of be)G.push([O+(O<f/2?5:-5),re+(re<d/2?5:-5),(re<d/2?D:J.hNear)+de*.72,Me,30,26]);let ae=A(new Mt(1,1,1));{let O=N({col:P.post,rough:.35,metal:P.style==="bars"?.3:.7});F(n,Zs(ae,O,oe)).name="rail:posts",F(n,Zs(ae,O,be)).name="rail:corners";let re=be.map(([de,Ae,ke,,je])=>[de+(de<f/2?4.6:-4.6),Ae+(Ae<d/2?4.6:-4.6),ke+je*.22,1.2,je*.3,1.2]);if(F(n,Zs(ae,E(Me,1.6*Math.max(.6,se.glow)),re),!1).name="rail:corner-lamps",P.style==="glass"){let de=Math.min(1.15,(se.key.k+se.hemi.k)/3),Ae=A(new gt({uniforms:{uCol:{value:qn(P.glass)},uSky:{value:qn(se.hemi.sky)},uG:{value:new ot(de,.75+.35*se.glow,5.4,_e.fill)}},vertexShader:l2,fragmentShader:c2,transparent:!0,depthWrite:!1,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,blendSrcAlpha:Rr,blendDstAlpha:kt})),ke=Zs(ae,Ae,Fe);$.forEach((Pe,Xe)=>ke.setColorAt(Xe,qn(Pe))),ke.renderOrder=3,ke.name="rail:glass",n.add(ke);let je=Fe.map(Pe=>[Pe[0],Pe[1],Pe[2]+Pe[4]/2-.9,Pe[3],1.8,Pe[5]]);F(n,Zs(ae,A(new vt({colorWrite:!1,depthWrite:!1})),je)).name="rail:glass-shadow"}else P.style==="bars"&&(F(n,Zs(ae,O,ze)).name="rail:bars")}for(let[O,re]of Object.entries(B))F(n,Zs(ae,E(Wn(O,"#ffffff",.42),1.25),re),!1).name="curb:lights";if(_e.mid){let O=_e.mid.length,re=f/O,de=d/2,Ae={b:_e.tubes[0],p:_e.tubes[1%_e.tubes.length]};[..._e.mid].forEach((Pe,Xe)=>{let Ke=(Xe+.5)*re,Be=re/2-.9;H.push([Ke,de,.3,Ae[Pe],Be,0,13]),G.push([Ke,de,1,Wn(Ae[Pe],"#000000",.35),34,0,Be,0]);let mt=new ue(A(ub([[Ke-Be,Ke+Be,de-.85,de+.85]],.25)),E(Wn(Ae[Pe],"#ffffff",.5),1.15));mt.renderOrder=3,mt.name="mid:line",t.add(mt)});let ke=N({col:"#1b2029",rough:.4,metal:.6}),je=Ee(1);for(let Pe of[-5,f+5])F(n,Or(Pe-5,Pe+5,de-10,de+10,J.h,J.h+5,ke)).name="mid:end",ne.push([Pe,de,J.h+6.2,je,5.5,1,15]);F(n,Zs(ae,E(Wn(je,"#ffffff",.42),1.25),[-5,f+5].map(Pe=>[Pe,de,J.h+5.3,3,1.2,12])),!1).name="curb:lights"}}function Y(P,J,se,_e){let Me=P.r,Ee=-J.side/2,B=f+J.side/2,oe=-J.far/2,be=d+J.near/2,Fe=J.h+1.4+Me,$=2*Math.PI*Me,ze=400,De=se.corner,Ne=["pipe",Me,(P.sprays||[]).join()].join("|"),D=(O,re)=>ji(Ne+"|"+O,()=>mu($,ze,192,Math.min(1536,p.tex*1.5),P.sprays,O,5),{data:re}),T=D("orm",!0),Q=N({col:"#ffffff",rough:1,metal:1},{map:D("col"),roughnessMap:T,metalnessMap:T}),we=N({col:P.post,rough:.36,metal:.72}),ge=N({col:Wn(P.post,"#000000",.62),rough:.5,metal:.6}),Ie=(O,re,de,Ae,ke,je,Pe,Xe=!0)=>{let Ke=new ue(A(O),re);return Ke.position.set(de,ke,Ae),je&&Ke.rotation.set(...je),Ke.name=Pe,F(n,Ke,Xe)},Oe=[Math.PI/2,0,0],le=(O,re,de)=>new Mt(O,de,re),Se={},Re=O=>Se[O]=Se[O]||E(Wn(O,"#ffffff",.4),1.25),k=Math.max(3,Math.round((d+J.far+J.near)/P.spacing)),ae=(be-oe)/k;for(let[O,re]of[[Ee,1],[B,-1]]){let de=be-oe,Ae=new Ct(Me,Me,de,22,1,!0),ke=Ae.attributes.uv;for(let je=0;je<ke.count;je++)ke.setY(je,ke.getY(je)*de/ze+(re>0?0:.47));Ie(Ae,Q,O,(oe+be)/2,Fe,Oe,"rail:pipe");for(let je=1;je<k;je++){let Pe=oe+je*ae,Xe=se.tubes[(je-1)%se.tubes.length],Ke=re*.3,Be=Me+2.1;Ie(le(J.side-.6,17,3.4),ge,O,Pe,J.h+1.7,null,"rail:clamp"),Ie(new Ct(Me+1.2,Me+1.2,21,22),ge,O,Pe,Fe,Oe,"rail:clamp");for(let yn of[-9.4,9.4])Ie(new Ct(Me+2.4,Me+2.4,3.2,22),we,O,Pe+yn,Fe,Oe,"rail:clamp"),Ie(new Ct(1.1,1.1,1.2,8),ge,O,Pe+yn,Fe+Me+2.7,null,"rail:clamp");Ie(le(5.8,15.4,1.8),we,O+Math.sin(Ke)*(Be-.5),Pe,Fe+Math.cos(Ke)*(Be-.5),[0,0,-Ke],"rail:clamp");let mt=O+Math.sin(Ke)*(Be+.6),Dt=Fe+Math.cos(Ke)*(Be+.6);Ie(le(2.5,12.6,1.3),Re(Xe),mt,Pe,Dt,[0,0,-Ke],"rail:lamps",!1),ne.push([mt,Pe,Dt+1,Xe,6.3,1,11]),G.push([O+re*5,Pe,1,Xe,66,0,0,7])}}for(let[O,re]of[[Ee,oe],[B,oe],[Ee,be],[B,be]]){let de=re<d/2,Ae=de?J.h:J.hNear,ke=de?P.h:P.h*.7,je=Ae+ke,Pe=O<f/2?1:-1,Xe=de?.62:.3;Ie(le(J.side+2,J.side+2,3),ge,O,re,Ae+1.5,null,"rail:post"),Ie(new Ct(Me+1.5,Me+2.2,ke,22),we,O,re,Ae+ke/2,null,"rail:post"),Ie(new Rn(Me+1.5,22,8,0,2*Math.PI,0,Math.PI/2),we,O,re,je,null,"rail:post"),Ie(new mn(5.2,2.3,10,24),we,O,re-1,je+5.4,[-Math.PI/2+Xe,0,0],"rail:post"),Ie(new mn(Me+2.1,.95,8,28),Re(De),O,re,Ae+ke*.66,[Math.PI/2,0,0],"rail:lamps",!1),G.push([O+Pe*4,re+(de?6:-6),Ae+ke*.66,De,44,30])}for(let[O,re]of[[oe,1],[be,0]]){let de=re?J.h:J.hNear,Ae=re?1:-1;Ie(le(f-4,5.6,5),we,f/2,O-Ae*1.6,de+2.5,null,"rail:beam"),Ie(le(f-4,1.6,1.4),ge,f/2,O+Ae*4.4,de+.7,null,"rail:beam");for(let ke of[9,f-9]){Ie(le(15,7.2,6.4),ge,ke,O-Ae*1.6,de+3.2,null,"rail:beam");for(let je of[-4,4])Ie(new Ct(1.1,1.1,1,8),we,ke+je,O-Ae*1.6,de+6.8,null,"rail:beam")}}}function ee(){let P=u.deck,{map:J,normal:se,glow:_e}=cb(P,p),Me=P.tex.rep,Ee=ie().curb,B=ie().wallY-10,oe=d+320,be=-420,Fe=f+420,$=N({base:"#ffffff",rough:P.rough,metal:P.metal,env:P.env==null?.38:P.env},_e?{map:J,normalMap:se,emissive:qn(P.glow.col),emissiveMap:_e,emissiveIntensity:P.glow.k}:{map:J,normalMap:se});_e&&g.push(De=>{$.emissiveIntensity=P.glow.k*(.84+.16*Math.sin(De*1.3))});let ze=(De,Ne)=>[De/Me,-Ne/Me];for(let[De,Ne,D,T]of[[be,-Ee.side,B,oe],[f+Ee.side,Fe,B,oe],[-Ee.side,f+Ee.side,B,-Ee.far],[-Ee.side,f+Ee.side,d+Ee.near,oe]]){let Q=new ue(A(gu(De,Ne,D,T,0,ze)),$);Q.receiveShadow=!0,Q.name="deck",n.add(Q)}_e&&($.userData.breathes=!0)}function me(){let P=u.walls;if(!P.col)return;let J=ie().wallY,se=ie().benchY,_e=ie().benchZ,Me=P.gen||"wall",Ee={gen:Me,rep:160,base:P.col,tint:P.tint||P.col,joint:P.seam,seam:P.seam,trim:P.trim,grain:.03},B="wall|"+JSON.stringify(Ee)+p.tex,oe=ji(B,()=>{let $=Math.min(512,p.tex),ze=Ki($,$);return er(ze.getContext("2d"),$,Ee,"col",3),ze}),be=N({base:"#ffffff",rough:Me==="rock"?.92:.75,metal:.05},{map:oe});P.lit&&(be.emissive=qn(P.seam),be.emissiveIntensity=1.3,be.emissiveMap=ji(B+"|e",()=>{let $=Math.min(512,p.tex),ze=Ki($,$);return er(ze.getContext("2d"),$,Ee,"e",3),ze}));let Fe=new ue(A(new wt(f+840,P.h)),be);if(Fe.position.set(f/2,P.h/2,J),Fe.receiveShadow=!0,Fe.name="wall",oe.repeat.set((f+840)/160,Me==="wainscot"?1:P.h/160),be.emissiveMap&&be.emissiveMap.repeat.copy(oe.repeat),n.add(Fe),P.trim){let $=P.glow||P.id==="dark-panels"?E(P.trim,1.3*Math.max(.6,u.lighting.glow)):N({col:P.trim,rough:.4,metal:.6});F(n,Or(-420,f+420,J,J+3,0,8,$),!1).name="wall:trim",P.trimTop!==!1&&P.h>125&&(F(n,Or(-420,f+420,J,J+2,118,121,$),!1).name="wall:trim")}F(n,Or(-90,f+90,se-24,se+22,0,_e-3,N({col:P.bench,rough:.6,metal:.05}))).name="bench",F(n,Or(-94,f+94,se-27,se+25,_e-3,_e,N({col:P.benchTop,rough:.35,metal:.4}))).name="bench:top"}async function Z(P){x=[];let J=u.props.slice(0,p.maxProps);await Promise.all([...new Set(J.map(se=>se.asset))].map(async se=>{let _e=J.find(B=>B.asset===se).meta,Me=se+"|"+JSON.stringify(_e)+"|"+p.tex;if(l.has(Me))return;let Ee=P&&P[se]&&P[se].glb;if(!Ee){x.push(`${se}: no model data in the asset pack`);return}try{l.set(Me,await rb(_e,Ee,{tex:p.tex,shadows:p.shadows,lit:o}))}catch(B){x.push(String(B&&B.message||B))}}))}function W(){let P=0;u.props.slice(0,p.maxProps).forEach((J,se)=>{let _e=l.get(J.asset+"|"+JSON.stringify(J.meta)+"|"+p.tex);if(!_e)return;let Me=p.anim&&J.anim!==!1&&!!J.meta.anim&&P<ie().animated,Ee=ab(_e,{anim:Me});Ee.tick&&(P++,g.push(Ee.tick),Ee.obj.userData.moves=!0);let[B,oe,be]=xe(J),Fe=J.scale||1;Ee.obj.position.set(B,be,oe),Ee.obj.rotation.set(0,-(J.yaw||0)*Ja,0),Ee.obj.scale.setScalar(Fe),Ee.obj.traverse($=>{$.isMesh&&($.castShadow=p.shadows)}),Ee.obj.name="prop:"+J.asset,Ee.obj.userData.prop=se,n.add(Ee.obj),b.push({kind:"prop",i:se,id:J.id,obj:Ee.obj,size:_e.size.map($=>$*Fe)})})}function pe(){u.banners.forEach((P,J)=>{let se=P.art||{},_e=P.scale||1,Me=(se.w||100)*_e,Ee=(se.h||30)*_e,B=se.art==="image"?se.img?lp(se.img):null:ji("banner|"+P.banner,()=>XS(Object.assign({name:P.banner},se)),{clamp:!0});if(!B)return;let[oe,be,Fe]=xe(P),$=new it,ze=se.art==="neon",De=new ue(A(new wt(Me,Ee)),N({base:"#ffffff",rough:.55,metal:0},ze?{map:B,emissive:qn("#ffffff"),emissiveMap:B,emissiveIntensity:.9*Math.max(.7,u.lighting.glow)}:{map:B}));if(De.position.z=.8,$.add(De),P.slot&&P.slot.startsWith("rail"))De.material.side=Ot;else{let Ne=Or(-Me/2-2,Me/2+2,-.8,.4,-Ee/2-2,Ee/2+2,N({col:"#2a313b",rough:.4,metal:.6}));Ne.position.set(0,0,0),Ne.rotation.set(0,0,0),$.add(Ne),Ne.castShadow=p.shadows}$.position.set(oe,Fe,be),$.rotation.y=-(P.yaw||0)*Ja,$.name="banner:"+P.banner,n.add($),b.push({kind:"banner",i:J,id:P.id,obj:$})})}function Te(){u.decals.forEach((P,J)=>{let se=V(P,J);if(!se)return;let[_e,Me]=xe(P);(P.on==="floor"&&_e>-4&&_e<f+4&&Me>-4&&Me<d+4?t:n).add(se),b.push({kind:"decal",i:J,id:P.id,obj:se})})}function Le(){let P=u.lights,J=u.floor,se=i.cam&&i.cam(d),_e=se?se.eye:{x:f/2,y:d*.7,z:1700},Me=(_e.z+gp)/_e.z,Ee=De=>{let Ne=De*.5*(1/gp+1/_e.z);return 1/(Ne*Ne)},B=(De,Ne,D)=>De.set(_e.x+(Ne*f-_e.x)*Me,gp,_e.y+(D*d-_e.y)*Me),oe=P.over.slice(0,$s);oe.forEach((De,Ne)=>{B(M.uLfA.value[Ne],De.at[0],De.at[1]),B(M.uLfB.value[Ne],De.at[0],De.at[1]+De.len);let D=Za(De.col);M.uLfC.value[Ne].set(D[0]*De.k,D[1]*De.k,D[2]*De.k),M.uLfS.value[Ne].set(Ee(De.w),Ee(De.halo),De.soft,De.lit/Math.max(.05,De.k))}),M.uLfN.value=oe.length,s.value=u.lighting.room==null?1:u.lighting.room;let be=P.wash?Za(P.wash[0]):[0,0,0],Fe=P.wash?P.wash[1]:0;M.uLfWash.value.set(be[0]*Fe,be[1]*Fe,be[2]*Fe);let $=Za(J.tex.base),ze=($[0]*.2126+$[1]*.7152+$[2]*.0722)*(J.layout&&c?kr:1);M.uLfFl.value.set(J.gloss==null?.3:J.gloss,Math.max(.004,ze),d,1)}function Ce(){let P=u.lighting;if(Le(),p.glows&&G.length){let J=A(new dt),se=[],_e=[],Me=[];for(let[Ee,B,oe,be,,Fe]of G.filter($=>$[5])){se.push(Ee,oe,B);let $=Za(be);_e.push($[0],$[1],$[2]),Me.push(Fe)}J.setAttribute("position",new Je(new Float32Array(se),3)),J.setAttribute("color",new Je(new Float32Array(_e),3)),J.setAttribute("size",new Je(new Float32Array(Me),1)),v=new ds(J,A(new gt(Object.assign({uniforms:{uHalf:{value:500},uK:{value:P.glow}},vertexShader:ZS,fragmentShader:$S,transparent:!0,depthWrite:!1},pp)))),v.frustumCulled=!1,v.renderOrder=6,v.name="glows",n.add(v);for(let[Ee,B]of[[n,ne],[t,H]])if(B.length){let oe=new ue(A(t2(B)),A(new gt(Object.assign({uniforms:{uK:{value:P.glow}},vertexShader:QS,fragmentShader:e2,transparent:!0,depthWrite:!1,side:Ot},pp))));oe.frustumCulled=!1,oe.renderOrder=5,oe.name="glows:tubes",Ee.add(oe)}}if(p.pools&&P.pools>0&&G.length){let J=ie().curb,se=-J.side-120,_e=f+J.side+120,Me=ie().wallY,Ee=d+J.near+120,B=s2(G,P.pools,{x:se,y:Me,w:_e-se,h:Ee-Me});A(B.tex);let oe={uL:{value:B.tex},uR:{value:new ot(se,Me,B.size[0],B.size[1])}};M.uLfPool.value=B.tex,M.uLfPoolR.value.copy(oe.uR.value);let be=A(new gt(Object.assign({uniforms:oe,vertexShader:n2,fragmentShader:i2,transparent:!0,depthWrite:!1},pp)));_=new ue(A(ub([[se,0,Me,Ee],[f,_e,Me,Ee],[0,f,Me,0],[0,f,d,Ee]],.2)),be),_.frustumCulled=!1,_.renderOrder=4,_.name="pools",n.add(_)}}let ie=()=>typeof i.world=="function"?i.world():i.world,xe=P=>{let J=P.at||[0,0,0],se=P.from||"far";return[J[0],se==="near"?d+J[1]:se==="mid"?d/2+J[1]:J[1],J[2]||0]};function he(){U(),G.length=ne.length=H.length=0,w++,K(),q(),j(),ee(),me(),ap(n,{keep:A,drop:P=>P.geometry.dispose()});for(let P of n.children)P.material&&P.material.userData&&P.material.userData.breathes&&(P.userData.moves=!0);Te(),pe(),W(),Ce(),m=ve()}function ve(){let P={calls:0,tris:0,bakeCalls:0,props:0,decals:0,banners:0,lamps:G.length,animated:g.length},J=(se,_e)=>se.traverse(Me=>{if(!(Me.isMesh||Me.isPoints)||!Me.visible)return;let Ee=Me.geometry,B=(Ee.index?Ee.index.count:Ee.attributes.position.count)/(Me.isPoints?1:3),oe=Me.isInstancedMesh?Me.count:1,be=Array.isArray(Me.material)?Math.max(1,Ee.groups.length):1;_e==="live"?(P.calls+=be,P.tris+=(Me.isPoints?0:B*oe)|0):P.bakeCalls+=be});J(n,"live"),J(t,"bake");for(let se of b)P[se.kind+"s"]++;return P}return{group:e,bake:t,live:n,get spec(){return u},get H(){return d},get made(){return b},get errors(){return x},get version(){return w},async set(P,J={}){let se=P.floor.layout?await ob(P.floor.layout):null;return u=P,c=se,f=J.W||400,d=J.H||d,p=J.quality||p||{shadows:!0,glows:!0,anim:!0,tex:1024,maxProps:14,pools:!0,normals:!0},await Promise.all([Z(J.assets||{}),...[...P.decals,...P.banners].map(_e=>_e.art&&_e.art.art==="image"&&_e.art.img).filter(Boolean).map(op)]),he(),m},resize(P){return u&&Math.abs(P-d)>.01&&(d=P,he()),m},rebuild(){return u&&he(),m},update(P,J,se){for(let _e of g)_e(P,J);v&&se&&(v.material.uniforms.uHalf.value=se)},stats(){return m},get painted(){return c?[c.naturalWidth,c.naturalHeight]:null},rest(){h&&h.dispose()},lamps:()=>G.slice(),dispose(){U(),l.clear()},at:xe}}function Qs(i,e,t){let{hemi:n,sun:s,scene:r,renderer:a,LIT:o}=i;if(!e)return n.color.setHex(t.hemi.sky,qe),n.groundColor.setHex(t.hemi.ground,qe),n.intensity=t.hemi.k,s.color.setHex(t.sun.col,qe),s.intensity=t.sun.k,r.environmentIntensity=t.env,a.toneMappingExposure=t.exposure,{sun:t.sun.k,hemi:t.hemi.k};if(n.color.copy(qn(e.hemi.sky)),n.groundColor.copy(qn(e.hemi.ground)),n.intensity=e.hemi.k,e.tint&&n.color.lerp(qn(e.tint),.3),s.color.copy(qn(e.key.col)),s.intensity=e.key.k,r.environmentIntensity=e.env,a.toneMappingExposure=e.exposure,o){let l=e.sun&&WS(e.sun.mask);l?(o.mask.value=l,o.k.value=e.sun.k):(Qs.dark||(Qs.dark=new ui(new Uint8Array([0,0,0,255]),1,1),Qs.dark.needsUpdate=!0),o.mask.value=Qs.dark,o.k.value=0)}return{sun:e.key.k,hemi:e.hemi.k}}var vp=Math.PI/180,Ri=(i,e,t)=>Math.max(e,Math.min(t,i)),h2=i=>1-Math.pow(1-i,3);function db(i){let e={open:!1,host:null,cv:null,home:null,W:400,H:800,spec:null,mode:"orbit",bcam:null,on:{},things:null,lamp:[-200,300,650],raf:0,last:0,t:0,frames:0,dpr:1,inset:[0,0],fly:null,frameMs:[]},t=new an(40,1,2,9e3),n={tx:200,tz:400,th:0,ph:.9,d:1400,vth:0,vph:0},s={ph:[.06,1.36],d:[160,3600]};function r(){let H=t.aspect||.5,q=Math.tan(t.fov*vp/2),j=q*H;return Ri(290/Math.max(.05,Math.min(j,q*1.25)),600,2600)}function a(){let H={tx:e.W/2,tz:e.H*.47,th:0,ph:.84,d:r()};if(!e.host)return H;let q=Object.assign({},n),[j,Y]=E(),ee=new R,me=e.inset[0]*e.dpr+6*e.dpr,Z=Y-e.inset[1]*e.dpr-6*e.dpr,W=[[e.W/2,e.H+40,0],[e.W/2,-175,40],[-30,e.H,0],[e.W+30,e.H,0]],pe=Math.min(H.d,900);for(let Te=0;Te<60&&(Object.assign(n,H,{d:pe}),o(),!W.every(([Ce,ie,xe])=>{ee.set(Ce,xe,ie).project(t);let he=(ee.x+1)/2*j,ve=(1-ee.y)/2*Y;return ee.z<1&&ve>me&&ve<Z&&he>-.01*j&&he<1.01*j}));Te++)pe*=1.04;return Object.assign(n,q),o(),Object.assign(H,{d:Ri(pe,s.d[0],s.d[1])})}function o(){let H=Math.sin(n.ph),q=Math.cos(n.ph);t.position.set(n.tx+n.d*H*Math.sin(n.th),n.d*q,n.tz+n.d*H*Math.cos(n.th)),t.up.set(0,1,0),t.lookAt(n.tx,0,n.tz),t.near=Math.max(2,n.d*.03),t.far=n.d*5+4e3;let[j,Y]=E(),ee=Math.round((e.inset[1]-e.inset[0])/2)*e.dpr;t.aspect=j/Y,ee?t.setViewOffset(j,Y+2*Math.abs(ee),0,ee>0?2*ee:0,j,Y):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}function l(H){if(e.mode==="battle"&&e.bcam&&!e.fly){hu(H,e.bcam);return}o(),H.matrixWorld.copy(t.matrixWorld),H.matrixWorldInverse.copy(t.matrixWorldInverse),H.projectionMatrix.copy(t.projectionMatrix),H.projectionMatrixInverse.copy(t.projectionMatrixInverse)}function c(H){let q=H.deg*vp,j=H.eye,Y=j.z/Math.cos(q);return{tx:j.x,tz:j.y-Y*Math.sin(q),th:0,ph:q,d:Y}}function h(H,q,j){e.fly={from:{tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},to:H,t0:performance.now(),ms:Math.max(1,q),then:j},n.vth=n.vph=0;let Y=((H.th-n.th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;e.fly.to=Object.assign({},H,{th:n.th+Y})}function u(H){if(e.fly){let q=e.fly,j=Ri((performance.now()-q.t0)/q.ms,0,1),Y=h2(j);for(let ee of["tx","tz","th","ph","d"])n[ee]=q.from[ee]+(q.to[ee]-q.from[ee])*Y;j>=1&&(e.fly=null,q.then&&q.then());return}if(!e.drag&&Math.abs(n.vth)+Math.abs(n.vph)>1e-4){n.th+=n.vth*H,n.ph=Ri(n.ph+n.vph*H,s.ph[0],s.ph[1]);let q=Math.exp(-H*4.2);n.vth*=q,n.vph*=q}}function f(){n.ph=Ri(n.ph,s.ph[0],s.ph[1]),n.d=Ri(n.d,s.d[0],s.d[1]),n.tx=Ri(n.tx,-260,e.W+260),n.tz=Ri(n.tz,-260,e.H+280)}let d=new Map,p=null,b=H=>{let q=e.host.getBoundingClientRect();return{x:H.clientX-q.left,y:H.clientY-q.top}};function g(){let[H,q]=[...d.values()];return{mid:{x:(H.x+q.x)/2,y:(H.y+q.y)/2},dist:Math.hypot(H.x-q.x,H.y-q.y)}}function m(H){if(!e.open||H.button>0&&H.pointerType==="mouse"&&H.button!==2)return;let q=b(H);d.set(H.pointerId,q);try{e.host.setPointerCapture(H.pointerId)}catch{}e.fly&&e.mode==="orbit"&&(e.fly=null),d.size===1?(p={kind:H.button===2||H.shiftKey?"pan":"orbit",start:q,last:q,t:performance.now(),moved:!1},n.vth=n.vph=0,e.drag=!0):d.size===2&&(p=Object.assign({kind:"pinch",moved:!0},g()))}function v(H){if(!d.has(H.pointerId)||!p)return;let q=b(H);if(d.set(H.pointerId,q),p.kind==="pinch"&&d.size>=2){if(e.mode!=="orbit")return;let W=g();W.dist>1&&p.dist>1&&(n.d=Ri(n.d*p.dist/W.dist,s.d[0],s.d[1])),x(W.mid.x-p.mid.x,W.mid.y-p.mid.y),p.mid=W.mid,p.dist=W.dist,f();return}let j=q.x-p.last.x,Y=q.y-p.last.y,ee=Math.max(1,performance.now()-p.t)/1e3;if(!p.moved&&Math.hypot(q.x-p.start.x,q.y-p.start.y)>7&&(p.moved=!0),p.last=q,p.t=performance.now(),!p.moved||e.mode!=="orbit")return;if(p.kind==="pan"){x(j,Y),f();return}let me=e.host.clientHeight||600,Z=2*Math.PI/me;n.th-=j*Z*.9,n.ph=Ri(n.ph-Y*Z*.7,s.ph[0],s.ph[1]),n.vth=-j*Z*.9/ee*.55,n.vph=-Y*Z*.7/ee*.55}function _(H){if(!d.has(H.pointerId))return;d.delete(H.pointerId);try{e.host.releasePointerCapture(H.pointerId)}catch{}if(p&&p.kind==="pinch"){if(d.size===1){let[j]=[...d.values()];p={kind:"orbit",start:j,last:j,t:performance.now(),moved:!0}}else d.size||(p=null,e.drag=!1);return}let q=p;p=null,e.drag=!1,q&&performance.now()-q.t>90&&(n.vth=n.vph=0)}function x(H,q){let j=e.host.clientHeight||600,Y=2*n.d*Math.tan(t.fov*vp/2)/j,ee=Math.cos(n.th),me=-Math.sin(n.th),Z=-Math.sin(n.th),W=-Math.cos(n.th),pe=1/Math.max(.35,Math.cos(n.ph));n.tx-=(ee*H-Z*q*pe)*Y,n.tz-=(me*H-W*q*pe)*Y}function w(H){!e.open||e.mode!=="orbit"||(H.preventDefault(),e.fly=null,n.d=Ri(n.d*Math.exp(H.deltaY*(H.ctrlKey?.01:.0012)),s.d[0],s.d[1]))}let S=H=>H.preventDefault(),y=new R,M=new R;function I(H,q,j=0){if(!e.open||!e.cv)return null;let Y=i.eye,ee=e.host.getBoundingClientRect(),me=e.cv.getBoundingClientRect(),Z=(H+ee.left-me.left)/me.width*2-1,W=-((q+ee.top-me.top)/me.height*2-1);if(y.setFromMatrixPosition(Y.matrixWorld),M.set(Z,W,.5).applyMatrix4(Y.projectionMatrixInverse).applyMatrix4(Y.matrixWorld).sub(y).normalize(),Math.abs(M.y)<1e-5)return null;let pe=(j-y.y)/M.y;return pe<=0?null:{x:y.x+M.x*pe,y:y.z+M.z*pe,z:j}}function A(H,q,j=0){let Y=new R(H,j,q).project(i.eye),ee=e.host.getBoundingClientRect(),me=e.cv.getBoundingClientRect();return{x:(Y.x+1)/2*me.width+me.left-ee.left,y:(1-Y.y)/2*me.height+me.top-ee.top,front:Y.z<1}}let L=new Map;function N(H,q,j,Y){if(H!=="markings"&&H!=="railing")return;let ee=(H==="markings"?q.markings:q.railings)[j];if(!ee||ee.ends!=="spray"&&ee.style!=="pipes")return null;let me=document.createElement("canvas");me.width=me.height=Y;let Z=me.getContext("2d");if(Z.fillStyle="#4b4c56",Z.fillRect(0,0,Y,Y),H==="markings"){let pe=Y/110,Te=24*pe;Z.drawImage(Ya(110,16,pe*1.5,ee.sprays,11,!1),0,Y*.05,Y,Te),Z.drawImage(Ya(110,16,pe*1.5,ee.sprays,29,!0),0,Y*.95-Te,Y,Te);let Le=pu(400,16,3,ee.centerCol,ee.dots,7),Ce=Le.width*.2;Z.drawImage(Le,Ce*.95,0,Ce,Le.height,0,Y/2-Y*.1,Y,Y*.2)}else{let W=mu(34,90,180,360,ee.sprays,"col",5),pe=Y*.24,Te=Y*.5;Z.fillStyle="#1b1c23",Z.fillRect(0,Y*.66,Y,Y*.2),Z.save(),Z.translate(0,pe+Te),Z.rotate(-Math.PI/2),Z.drawImage(W,45,0,90,360,0,0,Te,Y),Z.restore();let Le=(Ce,ie,xe,he,ve)=>{Z.fillStyle=ve,Z.fillRect(Ce,xe,ie,he);let P=Z.createLinearGradient(0,xe,0,xe+he);P.addColorStop(0,"rgba(0,0,0,.45)"),P.addColorStop(.28,"rgba(255,255,255,.34)"),P.addColorStop(.5,"rgba(0,0,0,.05)"),P.addColorStop(1,"rgba(0,0,0,.72)"),Z.fillStyle=P,Z.fillRect(Ce,xe,ie,he)};Le(0,Y,pe,Te,"rgba(0,0,0,0)"),Le(Y*.3,Y*.4,pe-Y*.03,Te+Y*.06,"#33353e");for(let Ce of[.27,.65])Le(Y*Ce,Y*.08,pe-Y*.06,Te+Y*.12,ee.post);Z.save(),Z.shadowColor=q.lights.spray.tubes[0],Z.shadowBlur=Y*.09,Z.fillStyle="#c9f8ff";for(let Ce=0;Ce<2;Ce++)Z.fillRect(Y*.385,pe+Te*.34,Y*.23,Y*.085);Z.restore()}return me.toDataURL("image/png")}function F(H,q,j=160){let Y=H+"|"+q+"|"+j;if(L.has(Y))return L.get(Y);let ee=window.LFArenaKit;if(!ee)return null;let me=N(H,ee.CATALOG,q,j);if(me!==void 0)return me&&L.set(Y,me),me;let Z=H==="floor"?ee.CATALOG.floors[q]:H==="deck"?ee.CATALOG.decks[q]:H==="walls"?ee.CATALOG.walls[q]:null;if(!Z||H==="walls"&&!Z.col)return null;if(Z.thumb)return L.set(Y,Z.thumb),Z.thumb;let W=document.createElement("canvas");W.width=W.height=j;let pe=W.getContext("2d");H==="walls"?er(pe,j,{gen:Z.gen||"wall",rep:160,base:Z.col,tint:Z.tint||Z.col,joint:Z.seam,seam:Z.seam,grain:.03},"col",3):er(pe,j,Object.assign({},Z.tex,{rep:Z.tex.rep*.75}),"col",bu(q));let Te=W.toDataURL("image/png");return L.set(Y,Te),Te}function E(){let H=Math.max(16,Math.round((e.cv&&e.cv.clientWidth||e.host.clientWidth||360)*e.dpr)),q=Math.max(16,Math.round((e.cv&&e.cv.clientHeight||e.host.clientHeight||640)*e.dpr));return[H,q]}function U(){let H=performance.now(),q=[];try{q=e.things?e.things()||[]:[]}catch{q=[]}i.draw({lab:!0,aim:l,px:E(),floor:{x:0,y:0,w:e.W,h:e.H},things:q,light:{lamp:typeof e.lamp=="function"?e.lamp():e.lamp,board:[e.W,e.H]},fx:null}),e.frames++,e.frameMs.push(performance.now()-H),e.frameMs.length>120&&e.frameMs.shift()}function K(H){if(!e.open)return;e.raf=requestAnimationFrame(K);let q=e.last?Math.min(.05,(H-e.last)/1e3):0;e.last=H,e.t+=q,u(q),f(),U()}async function z(H,q={}){e.open&&V();let j=i.R();if(!j)throw new Error("the 3D arena has not started");return e.host=H,e.cv=j.domElement,e.home={parent:e.cv.parentNode,next:e.cv.nextSibling,style:e.cv.getAttribute("style")},e.W=q.W||400,e.H=q.H||800,e.things=q.things||null,e.on=q.on||{},e.lamp=q.lamp||e.lamp,e.dpr=Math.min(2,Math.max(1,q.dpr||window.devicePixelRatio||1)),e.mode="orbit",e.bcam=null,e.fly=null,e.frames=0,e.frameMs=[],H.appendChild(e.cv),e.cv.removeAttribute("style"),e.floorVis=[i.floor().visible,i.shade().visible],i.floor().visible=!1,i.shade().visible=!1,e.open=!0,H.addEventListener("pointerdown",m),H.addEventListener("pointermove",v),H.addEventListener("pointerup",_),H.addEventListener("pointercancel",_),H.addEventListener("wheel",w,{passive:!1}),H.addEventListener("contextmenu",S),q.spec&&await X(q.spec),Object.assign(n,a(),q.from||{}),e.last=0,e.raf=requestAnimationFrame(K),U(),ne()}async function X(H){e.spec=H;let q=await i.set(H,{W:e.W,H:e.H}),j=i.room();return j&&e.open&&(j.bake.visible=!0),q}function V(){if(!e.open)return;e.open=!1,cancelAnimationFrame(e.raf),e.raf=0;let H=e.host;H.removeEventListener("pointerdown",m),H.removeEventListener("pointermove",v),H.removeEventListener("pointerup",_),H.removeEventListener("pointercancel",_),H.removeEventListener("wheel",w),H.removeEventListener("contextmenu",S),d.clear(),p=null,e.drag=!1,i.floor().visible=e.floorVis?e.floorVis[0]:!0,i.shade().visible=e.floorVis?e.floorVis[1]:!0;let q=i.room();q&&(q.bake.visible=!1),e.home&&e.home.parent&&(e.home.parent.insertBefore(e.cv,e.home.next&&e.home.next.parentNode===e.home.parent?e.home.next:null),e.home.style!=null&&e.cv.setAttribute("style",e.home.style)),e.host=null}function G(H,q){if(H==="battle"&&q){e.bcam=q;let j=c(q),Y=e.mode;e.mode="battle",Y==="orbit"&&(e.back={tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},h(j,650,()=>{e.on.view&&e.on.view("battle")}))}else e.mode==="battle"&&(Object.assign(n,c(e.bcam)),h(e.back||a(),650,()=>{e.on.view&&e.on.view("orbit")})),e.mode="orbit";return e.mode}function ne(){let H=e.frameMs.length?e.frameMs.reduce((q,j)=>q+j,0)/e.frameMs.length:0;return{open:e.open,view:e.mode,flying:!!e.fly,frames:e.frames,ms:+H.toFixed(2),cam:{tx:+n.tx.toFixed(1),tz:+n.tz.toFixed(1),th:+n.th.toFixed(3),ph:+n.ph.toFixed(3),d:+n.d.toFixed(1)},px:e.cv?[e.cv.width,e.cv.height]:null}}return{open:z,close:V,set:X,view:G,info:ne,thumb:F,floorAt:I,project:A,draw:U,home(H=600){e.mode="orbit",h(a(),H)},firstView:()=>a(),fly(H,q=600){h(Object.assign({},n,H),q)},inset(H,q){e.inset=[H||0,q||0]},isOpen:()=>e.open,get orbit(){return Object.assign({},n)},set orbit(H){Object.assign(n,H),f()},get mode(){return e.mode}}}var Pl=new R;function mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Pl.copy(e),Pl[n]=0,Pl.normalize();let c=.5*a/(a+o),h=1-Pl.angleTo(i)/l;return Math.sign(Pl[t])===1?h*c:o/(a+o)+c+c*(1-h)}var vu=class i extends Mt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new R,c=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,b=new R,g=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:b.set(1,0,0),d[v+0]=mi(b,c,"z","y",r,n),d[v+1]=1-mi(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),d[v+0]=1-mi(b,c,"z","y",r,n),d[v+1]=1-mi(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),d[v+0]=1-mi(b,c,"x","z",r,e),d[v+1]=mi(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),d[v+0]=1-mi(b,c,"x","z",r,e),d[v+1]=1-mi(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),d[v+0]=1-mi(b,c,"x","y",r,e),d[v+1]=1-mi(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),d[v+0]=mi(b,c,"x","y",r,e),d[v+1]=1-mi(b,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var yp=i=>()=>(i=(i*9301+49297)%233280)/233280,Qa=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function Il(i,e,t){let n=new rn(i);return n.colorSpace=e?qe:Jt,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Tn,n.repeat.set(t,t)),n}function _p(i=3){let[t,n]=Qa(512),[s,r]=Qa(512),a=yp(i*977+11);n.fillStyle="#b9bdc4",n.fillRect(0,0,512,512),r.fillStyle="rgb(128,128,128)",r.fillRect(0,0,512,512);for(let o=0;o<260;o++){let l=a()*512,c=a()*512,h=14+a()*70,u=a()>.5,f=n.createRadialGradient(l,c,0,l,c,h),d=u?"255,255,255":"12,18,24";f.addColorStop(0,`rgba(${d},${.05+.07*a()})`),f.addColorStop(1,`rgba(${d},0)`),n.fillStyle=f,n.fillRect(l-h,c-h,h*2,h*2);let p=r.createRadialGradient(l,c,0,l,c,h);p.addColorStop(0,`rgba(${u?"70,70,70":"215,215,215"},.16)`),p.addColorStop(1,"rgba(128,128,128,0)"),r.fillStyle=p,r.fillRect(l-h,c-h,h*2,h*2)}for(let o=0;o<900;o++){let l=a()*512,c=a()*512,h=30+a()*160;n.fillStyle=`rgba(${a()>.5?"255,255,255":"0,6,12"},${.02+.05*a()})`,n.fillRect(c,l,h,1)}for(let o=0;o<70;o++){let l=a()*512,c=a()*512,h=a()*6.28,u=8+a()*52;n.strokeStyle=`rgba(255,255,255,${.1+.24*a()})`,n.lineWidth=.6+a(),n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(h)*u,c+Math.sin(h)*u),n.stroke(),r.strokeStyle="rgba(40,40,40,.5)",r.lineWidth=1,r.beginPath(),r.moveTo(l,c),r.lineTo(l+Math.cos(h)*u,c+Math.sin(h)*u),r.stroke()}for(let o=0;o<60;o++)n.fillStyle=`rgba(8,12,16,${.18+.3*a()})`,n.beginPath(),n.ellipse(a()*512,a()*512,1+a()*4,.8+a()*2,a()*3,0,7),n.fill();return{map:Il(t,!0,1),rough:Il(s,!1,1)}}function yu(i,e=1,t={}){let n=i.width,s=i.height,[r,a]=Qa(n,s),o=yp(e*613+5),l=n/100,c=a.createLinearGradient(0,0,0,s);c.addColorStop(0,t.top||"#0d3a37"),c.addColorStop(.55,t.mid||"#0a2e2e"),c.addColorStop(1,t.low||"#051c1e"),a.fillStyle=c,a.fillRect(0,0,n,s);for(let p=0;p<5;p++){a.fillStyle=`rgba(${o()>.5?"20,70,66":"2,12,14"},.4)`;let b=o()*n;a.fillRect(b,0,(3+o()*9)*l,s)}let h=(p,b,g,m)=>{a.fillStyle="rgba(40,96,92,.5)",a.fillRect(p,g,b-p,1.3*l),a.fillStyle="rgba(0,8,9,.6)",a.fillRect(p,g+1.3*l,b-p,2*l);for(let v=p+2*l;v<b-5*l;v+=(6+o()*5)*l){let _=(3.4+o()*2.6)*l,x=(8+o()*9)*l,w=m||(o()<.55?"214,26,150":o()<.5?"96,30,190":"40,190,170");a.fillStyle="rgba(70,130,126,.3)",a.fillRect(v,g-x,_,x),a.fillRect(v+_*.3,g-x*1.28,_*.4,x*.3),a.fillStyle=`rgba(${w},${.42+.3*o()})`,a.fillRect(v,g-x*(.4+.3*o()),_,x*.45)}};for(let p of t.shelves||[[-.05,.24,.34],[.78,1.06,.5],[-.05,.2,.62]])h(p[0]*n,p[1]*n,p[2]*s);let u=(p,b,g,m,v)=>{a.save(),a.translate(p*n,b*s),a.rotate(m),a.fillStyle=`rgba(${v},.85)`,a.fillRect(-g*l/2,-.8*l,g*l,1.6*l),a.restore()};for(let p of t.lamps||[[.1,.16,13,-.06,"255,30,170"],[.9,.24,12,-.5,"214,22,140"]])u(...p);let f=i.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high";let d=r;for(let p of t.soft||[5,9]){let[b,g]=Qa(Math.max(4,Math.round(n/p)),Math.max(4,Math.round(s/p)));g.imageSmoothingQuality="high",g.drawImage(d,0,0,b.width,b.height);let[m,v]=Qa(n,s);v.imageSmoothingQuality="high",v.drawImage(b,0,0,n,s),p!==(t.soft||[5,9])[0]&&(v.globalAlpha=.5),d=m}return f.drawImage(d,0,0),f.globalAlpha=.4,f.drawImage(r,0,0),f.globalAlpha=.55,f.drawImage(d,0,0),f.globalAlpha=1,i}function $a(i,e,t){let n=(a,o,l,c)=>{let h=i.createRadialGradient(a,o,l*.35,a,o,l);h.addColorStop(0,`rgba(${t},${c})`),h.addColorStop(1,`rgba(${t},0)`),i.fillStyle=h,i.fillRect(a-l,o-l,l*2,l*2)},s=(a,o,l=.34)=>{for(let c=0;c+1<a.length;c++){let[h,u]=a[c],[f,d]=a[c+1],p=Math.hypot(f-h,d-u),b=Math.max(1,Math.round(p/(o*.28)));for(let g=0;g<=b;g++)n(h+(f-h)*g/b,u+(d-u)*g/b,o*(.92+.16*e()),l)}for(let c=0;c<a.length*9;c++){let h=a[Math.floor(e()*a.length)],u=e()*6.28,f=o*(1+2.6*e()*e());i.fillStyle=`rgba(${t},${.25+.4*e()})`,i.beginPath(),i.arc(h[0]+Math.cos(u)*f,h[1]+Math.sin(u)*f,.5+e()*o*.1,0,7),i.fill()}};return{dot:n,line:s,drip:(a,o,l,c)=>{s([[a,o],[a,o+l]],c,.4),n(a,o+l,c*1.5,.8)}}}var tr=(i,e,t,n,s,r,a=28)=>Array.from({length:a+1},(o,l)=>{let c=s+(r-s)*l/a;return[i+Math.cos(c)*t,e+Math.sin(c)*n]}),pb={skull(i,e){let t=$a(i,e,"150,214,208");t.line([...tr(128,96,74,66,Math.PI*.86,Math.PI*2.14),[186,142],[170,158],[166,184]],9),t.line([[62,122],[70,142],[86,158],[90,184]],9),t.line([[90,184],[104,176],[116,188],[128,177],[141,189],[153,177],[166,184]],8);for(let n of[99,157])t.line([[n-15,86],[n+15,116]],7),t.line([[n+15,86],[n-15,116]],7);t.line([[122,140],[128,130],[134,140]],5);for(let[n,s]of[[91,34],[109,18],[129,46],[147,20],[166,30]])t.drip(n,186,s,4)},anarchy(i,e){let t=$a(i,e,"255,22,150");t.line(tr(128,128,78,74,.2,Math.PI*2+.05,44),8),t.line([[74,204],[134,36],[176,208]],10),t.line([[50,150],[204,120]],8),t.drip(92,190,40,4),t.drip(168,196,26,4)},bolt(i,e){let t=$a(i,e,"196,120,255");t.line(tr(128,124,82,80,.5,Math.PI*2+.2,44),7),t.line([[152,40],[98,132],[140,128],[104,214]],11),t.drip(104,212,24,4),t.drip(184,182,30,4)},trefoil(i,e){let t=$a(i,e,"196,255,40");for(let n of[-Math.PI/2,Math.PI/6,Math.PI*5/6])for(let s of[44,60,76])t.line(tr(128,124,s,s,n-.46,n+.46,14),9);t.line(tr(128,124,9,9,0,Math.PI*2,10),10),t.drip(88,178,34,4),t.drip(170,176,22,4),t.drip(128,60,18,3)},eye(i,e){let t=$a(i,e,"90,130,255");t.line(tr(128,150,92,78,Math.PI*1.14,Math.PI*1.86),8),t.line(tr(128,96,92,78,Math.PI*.14,Math.PI*.86),8);for(let n of[8,18,27])t.line(tr(128,123,n,n,0,Math.PI*2,18),8);t.drip(104,160,44,4),t.drip(146,162,26,4)},x(i,e){let t=$a(i,e,"236,240,255");for(let n of[-9,0,9])t.line([[58+n,40],[198+n,214]],10),t.line([[198+n,40],[58+n,214]],10);for(let[n,s]of[[60,30],[76,14],[190,34],[206,18]])t.drip(n,214,s,4)}};function mb(i){let[e,t]=Qa(256);pb[i]&&pb[i](t,yp(i.length*331+7));let n=Il(e,!0);return n.minFilter=xt,n.generateMipmaps=!1,n}var gi=100,Kt=54,to=4,Ci=17.5,u2=5.5,io=47.6,_u=250,Br=[1,.06,.62],Mu=[.22,.95,.86],Gr=(i,e=1)=>new Ge().setRGB(i[0],i[1],i[2],qe).multiplyScalar(e),wu="varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",no=(i,e,t)=>new gt({transparent:!0,depthWrite:!1,blending:Ms,uniforms:{uC:{value:Gr(i)},uK:{value:e}},vertexShader:wu,fragmentShader:`uniform vec3 uC; uniform float uK; varying vec2 vUv; varying vec3 vP; void main() { vec2 p = vUv * 2.0 - 1.0; float a; ${t} gl_FragColor = vec4(uC * a * uK, a * uK * 0.4); }`}),f2="a = max(0.0, 1.0 - length(p)); a = a * a;",d2="vec2 q = vec2(max(0.0, abs(p.x) - 0.62) / 0.38, p.y); a = max(0.0, 1.0 - length(q)); a = a * a * a;",p2=i=>new gt({transparent:!0,depthWrite:!1,side:Ot,uniforms:{uPulse:i,uDim:{value:1},uLong:{value:1},uSeed:{value:0}},vertexShader:wu,fragmentShader:`uniform float uPulse, uDim, uLong, uSeed; varying vec2 vUv;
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
}`}),m2=i=>new gt({transparent:!0,depthWrite:!1,blending:Ms,uniforms:{uSweep:i,uDim:{value:1}},vertexShader:wu,fragmentShader:`uniform float uSweep, uDim; varying vec2 vUv;
float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
void main() {
  float s = vUv.x + (vUv.y - 0.5) * 0.42;
  float a = band(s, 0.07, 0.2, 0.012) * 0.030 + band(s, 0.225, 0.25, 0.008) * 0.024 + band(s, 0.8, 0.86, 0.012) * 0.016;
  a *= smoothstep(0.0, 0.5, vUv.y) * (1.0 - 0.4 * vUv.y);
  float w = mix(-0.5, 1.5, uSweep), on = step(0.001, uSweep) * step(uSweep, 0.999);
  float sw = (band(s, w, w + 0.14, 0.05) * 0.10 + band(s, w + 0.18, w + 0.21, 0.015) * 0.12) * on;
  gl_FragColor = vec4(vec3(0.72, 1.0, 0.97) * (a + sw) * uDim, 0.0);
}`}),g2=i=>new gt({transparent:!0,depthWrite:!1,side:Ot,blending:Ms,uniforms:{uHit:i,uTall:{value:1},uDim:{value:1}},vertexShader:wu,fragmentShader:`uniform vec4 uHit; uniform float uTall, uDim; varying vec2 vUv; varying vec3 vP;
void main() {
  vec3 c = vec3(0.10, 0.50, 0.47) * (0.10 + 0.34 * pow(vUv.y, 3.0)) + vec3(0.55, 0.03, 0.34) * 0.16 * pow(1.0 - vUv.y, 4.0);
  c += vec3(0.5, 0.9, 0.88) * 0.05 * (smoothstep(0.30, 0.34, vUv.x + vUv.y * 0.2) - smoothstep(0.46, 0.5, vUv.x + vUv.y * 0.2));
  float age = uHit.z, r = distance(vP.xy, uHit.xy);          // a ring running out through the glass from where it was struck
  float ring = exp(-pow((r - 4.0 - age * 62.0) / (2.2 + age * 7.0), 2.0)) * exp(-age * 6.0) + exp(-r * r / 60.0) * exp(-age * 11.0);
  c += vec3(0.62, 1.0, 0.97) * ring * uHit.w * 1.5;
  gl_FragColor = vec4(c * uDim, 0.0);
}`}),zr=null;function b2(){if(zr)return zr;let i=_p(3),e=_p(8),t=(n,s)=>new lt(Object.assign({color:new Ge(n),metalness:.82,roughness:.8,map:i.map,roughnessMap:i.rough,bumpMap:i.rough,bumpScale:.35,envMapIntensity:1},s));return zr={gun:t(11776688),dark:t(3817543,{roughness:.74}),bolt:t(10133672,{roughness:.5}),hole:new lt({color:461067,roughness:.9}),disc:t(12434877,{map:e.map,roughnessMap:e.rough,bumpMap:e.rough,roughness:.66}),plate:new lt({color:658447,metalness:.3,roughness:.62,roughnessMap:i.rough,envMapIntensity:.5}),slash:new lt({color:Gr(Br,.4),emissive:Gr(Br,.3),roughness:.5,metalness:.1}),trash:[i,e]}}function gb(){if(zr){for(let i of zr.trash)i.map.dispose(),i.rough.dispose();for(let i of Object.values(zr))i.dispose&&i.dispose();zr=null}}function bb(i,e=.012){let t=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;if(!s)return i;for(let r=0;r<t.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=t.getX(r),h=t.getY(r),u=t.getZ(r);s.setXY(r,(l>=a?c:u)*e+.31,(o>l&&o>a?u:h)*e+.17)}return i}var eo=(i,e,t,n,s)=>{let r=new ue(bb(new vu(i,e,t,3,n)),s);return r.castShadow=!1,r.receiveShadow=!0,r};function Mp(i,e,t,n){let s=new Ea(i.map(a=>new Ue(a[0],a[1]))),r=new al(s,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:6});return new ue(bb(r),n)}function wp(i,e,t,n,s=1.15){let r=new it,a=new ue(new Ct(s,s*1.12,.7,20),i.bolt),o=new ue(new Ct(s*.5,s*.5,.2,6),i.hole),l=new ue(new mn(s*1.3,.2,6,22),i.hole);return a.rotation.x=o.rotation.x=Math.PI/2,o.position.z=.32,l.position.z=-.3,r.add(a,o,l),r.position.set(e,t,n),r}function x2(i,e,t){let n=new it,s=new it,r=(u,f)=>new Ue(u,f),a=new ue(new Ca([r(.01,0),r(e,0),r(e*1.01,.3),r(e*1.01,t*.26),r(e*.985,t*.33),r(e*.95,t*.34)],72),i.disc),o=new ue(new Ca([r(e*.95,t*.5),r(e*.985,t*.5),r(e*.99,t*.56),r(e*.99,t*.9),r(e*.965,t*.985),r(e*.93,t),r(e*.86,t),r(e*.845,t*.975),r(e*.82,t*.975),r(e*.805,t),r(.01,t)],72),i.disc),l=new ue(new Ct(e*.972,e*.972,t*.18,72,1,!0),new vt({color:Gr(Br,1.05)}));l.position.y=t*.42;let c=new ue(new Ct(e*1.02,e*1.02,t*.9,72,1,!0),no(Br,.5,"a = max(0.0, 1.0 - abs(p.y)); a = a * a * a;"));c.position.y=t*.42,c.renderOrder=4,s.add(o);for(let u=0;u<12;u++){let f=u/12*Math.PI*2,d=new ue(new Mt(u?.9:2.6,t*.22,.5),u?i.hole:i.slash);d.position.set(Math.sin(f)*e*.985,t*.73,Math.cos(f)*e*.985),d.rotation.y=f,s.add(d)}for(let u=0;u<6;u++){let f=(u+.5)/6*Math.PI*2,d=new ue(new Ct(.75,.85,.45,12),i.bolt);d.position.set(Math.sin(f)*e*.7,t+.15,Math.cos(f)*e*.7),s.add(d)}let h=new ue(new wt(e*3.6,e*3.6),no(Br,.34,"a = smoothstep(1.0, 0.5, length(p)); a *= a;"));return h.rotation.x=-Math.PI/2,h.position.y=.08,h.renderOrder=1,n.add(a,l,s,c,h),n.traverse(u=>{u.isMesh&&u.material.isMeshStandardMaterial&&(u.castShadow=u.receiveShadow=!0)}),n.userData={turn:s,top:t,r:e,ring:l,light:u=>{l.material.color.copy(Gr(Br,1.05*u)),c.material.uniforms.uK.value=.5*u,h.material.uniforms.uK.value=.34*u}},n}function xb(i,e){let t=b2(),n=e.tall,s=new sn,r=new it,a=e.dim==null?1:e.dim,o={sweep:{value:0},pulseL:{value:0},pulseR:{value:0}};s.environment=i,s.environmentIntensity=.95*(.55+.45*a),s.add(r);let l=[],c=W=>(l.push(W),W),h=Ci,u=n-u2,f=u-h,d=document.createElement("canvas");d.width=240,d.height=Math.round(240*f*1.22/(gi*1.3)),yu(d,e.seed||1);let p=c(Il(d,!0)),b=new ue(new wt(gi*1.3,f*1.22),c(new vt({map:p,color:new Ge().setScalar(.7+.3*a)})));b.position.set(0,h+f/2,-Kt-2),r.add(b);let g=new ue(new wt(gi*1.1,f),c(no(Mu,.16*a,"a = max(0.0, 1.0 - length(vec2(p.x * 0.9, (1.0 - p.y) * 0.62))); a *= a;")));g.position.set(0,h+f/2,-Kt-1),r.add(g);let m=new ue(new wt(gi-3,f),c(new vt({color:135183,transparent:!0,opacity:.34,depthWrite:!1})));if(m.position.set(0,h+f/2,-Kt-1.5),r.add(m),e.tag){let W=c(mb(e.tag)),pe=new ue(new wt(36,36),c(new vt({map:W,transparent:!0,opacity:.3,depthWrite:!1})));pe.position.set(e.tagAt?e.tagAt[0]:17,h+f*(e.tagAt?e.tagAt[1]:.74),-Kt-.6),pe.renderOrder=1,r.add(pe)}let v=new ue(new wt(gi,f),c(new Sr({color:2056,opacity:.34,depthWrite:!1})));v.position.set(0,h+f/2,-Kt-.4),v.receiveShadow=!0,v.renderOrder=2,r.add(v);let _=new ue(new wt(gi,Kt+2),c(new lt({color:2304302,metalness:.55,roughness:.5,map:t.gun.map,roughnessMap:t.gun.roughnessMap,envMapIntensity:.9})));_.rotation.x=-Math.PI/2,_.position.set(0,h,-Kt/2),_.receiveShadow=!0,r.add(_);let x=new ue(new wt(64,Kt*.7),c(no(Mu,.2*a,f2)));x.rotation.x=-Math.PI/2,x.position.set(0,h+.05,-Kt*.5),x.renderOrder=1,r.add(x);let w=new ue(new wt(gi,Kt+2),c(new vt({color:662042,transparent:!0,opacity:.8})));w.rotation.x=Math.PI/2,w.position.set(0,u,-Kt/2),r.add(w);let S=u-3.6,y=-Kt*.42,M=new it,I=new ue(new Zo(1.25,42,8,20),c(new vt({color:Gr([.5,1,.94],2.6*(.45+.55*a))})));I.rotation.z=Math.PI/2;let A=eo(52,2.2,5.4,1,t.dark);A.position.y=2.1,M.add(I,A);for(let W of[-1,1]){let pe=new ue(new Ct(1.7,1.7,2.6,24),t.gun);pe.rotation.z=Math.PI/2,pe.position.x=W*22.6,M.add(pe)}let L=new ue(new wt(74,22),c(no(Mu,.62*a,d2)));L.position.z=3,L.renderOrder=6,M.add(L),M.position.set(0,S,y),r.add(M);let N=[],F=(W,pe,Te,Le,Ce,ie,xe,he)=>{let ve=c(p2(xe));ve.uniforms.uDim.value=he*(.6+.4*a),ve.uniforms.uLong.value=pe,ve.uniforms.uSeed.value=N.length+(e.seed||1);let P=new ue(new wt(W,pe),ve);return P.position.set(Te,Le,Ce),P.rotation.z=ie||0,P.renderOrder=5,r.add(P),N.push(P),P},E=(h+n-3)/2,U=n-3-h;F(3,U,-48.3,E,-.6,Math.PI,o.pulseL,1),F(3,U,48.3,E,-.6,0,o.pulseR,1),F(1.9,U,-48.6,E,-Kt,Math.PI,o.pulseL,.5),F(1.9,U,48.6,E,-Kt,0,o.pulseR,.5),F(2.2,84,0,n-2.1,-.6,Math.PI/2,{value:0},.6),F(1.6,92,0,n-4,-Kt,Math.PI/2,{value:0},.45);let K=new ue(new wt(76,1),c(no(Br,.75*a,"a = exp(-p.y * p.y * 7.0) * (smoothstep(0.1, 0.8, abs(p.x)) * 0.85 + 0.15) * smoothstep(1.0, 0.94, abs(p.x));")));K.position.set(0,n-1.4,-.2),K.renderOrder=6,r.add(K);let z=[-1,1].map(W=>{let pe={value:new ot(0,0,9,0)},Te=new ue(new wt(Kt,f),c(g2(pe)));Te.material.uniforms.uDim.value=a,Te.rotation.y=W>0?-Math.PI/2:Math.PI/2,Te.position.set(W*io,h+f/2,-Kt/2),Te.renderOrder=4,r.add(Te);let Le=new ue(new wt(Kt,1.4),c(new vt({color:Gr(Mu,.3*a),transparent:!0,opacity:.5,side:Ot,depthWrite:!1})));return Le.rotation.y=Te.rotation.y,Le.position.set(W*48.4,h+.7,-Kt/2),r.add(Le),{s:W,hit:pe}}),X=new ue(new wt(94,U),c(m2(o.sweep)));X.position.set(0,E,0),X.renderOrder=8,r.add(X);let V=eo(98,Ci,12,1.2,t.dark);V.position.set(0,Ci/2,-5.2),r.add(V);let G=eo(82,2.3,4,.7,t.gun);G.position.set(0,Ci-1.1,.2);let ne=eo(82,3,4,.8,t.gun);ne.position.set(0,1.5,.2),r.add(G,ne);let H=eo(81,Ci-5.4,1.4,.4,t.plate);H.position.set(0,(Ci+.8)/2,.7),r.add(H);for(let W=0;W<3;W++){let pe=Mp([[0,0],[2.6,0],[5.6,5.8],[3,5.8]],.2,.08,t.slash);pe.position.set(26.2+W*4.1,(Ci+.8)/2-2.9,1.5),r.add(pe)}for(let W of[-1,1]){let pe=Mp([[0,.4],[2.6,-1.4],[9,-1.4],[9,Ci-3],[6.6,Ci+1.4],[0,Ci+1.4]].map(Ce=>[W*(-51+Ce[0])*-1,Ce[1]]),5,.55,t.gun);pe.position.z=-2.6,r.add(pe);let Te=Mp([[0,0],[0,-8.6],[4.2,-8.6],[5.4,-5.6],[8.8,-4.6],[9.8,0],[2.4,0]].map((Ce,ie)=>[W*(51-Ce[0]-(ie===0?1.8:0)),n+1+Ce[1]]),4.4,.5,t.gun);Te.position.z=-2.2,r.add(Te),r.add(wp(t,W*46.6,4.6,3.2),wp(t,W*46.6,Ci-4.2,3.2),wp(t,W*48,n-3,2.9,1.05));let Le=eo(4.6,4.6,3,.8,t.dark);Le.position.set(W*47,n-6,-Kt+1),r.add(Le)}let q=(e.pedestals||[]).map(W=>{let pe=x2(t,W.r,W.h);return pe.position.set(W.x,h,W.z),pe.userData.light(.55+.45*a),r.add(pe),pe}),j=new Si(16774376,2.5*a,0,.42,.6,0);j.position.set(-74,n+96,150),j.target.position.set(0,h+f*.36,-Kt/2),s.add(j,j.target),e.shadows&&(j.castShadow=!0,j.shadow.mapSize.set(768,768),j.shadow.camera.near=60,j.shadow.camera.far=420,j.shadow.bias=-6e-4,j.shadow.normalBias=.25);let Y=new Yn(7337444,1.15*a,150,.5);Y.position.set(0,S-3,y);let ee=new Yn(16722600,.85*a,90,.4);ee.position.set(34,h+6,-6);let me=new qs(13627114,1839152,.42*(.4+.6*a));return s.add(Y,ee,me),{scene:s,group:r,peds:q,lights:{key:j,cy:Y,mg:ee,hemi:me},tall:n,floor:h,roof:u,uniforms:o,camera:v2(n),sweep(W){o.sweep.value=W},struck(W,pe,Te,Le,Ce){let ie=z[W>0?1:0],xe=Le>=0&&Le<1.2;ie.hit.value.set((W>0?1:-1)*(Te+Kt/2),pe-(h+f/2),xe?Le:9,xe?Ce:0),(W>0?o.pulseR:o.pulseL).value=xe?Ce*Math.exp(-Le*7):0},drop(){for(let W of l)W.dispose();r.traverse(W=>{W.geometry&&W.geometry.dispose()}),j.shadow&&j.shadow.map&&j.shadow.map.dispose()}}}function v2(i){let e=new xs,t=0,n=i*.54,s=_u*.5,r=_u+Kt+60,a=s/_u;return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeTranslation(t,n,_u),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.makePerspective((-gi/2-to-t)*a,(gi/2+to-t)*a,(i+to-n)*a,(-to-n)*a,s,r),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}var vb="#b02bff",Sp=[],$n=(...i)=>`uV[${Sp.push(i)-1}]`,yb=i=>{let e=Math.max(...i),t=e-Math.min(...i),[n,s,r]=i;return[t?((e===n?(s-r)/t:e===s?2+(r-n)/t:4+(n-s)/t)+6)%6:0,e?t/e:0,e]},y2=(i,e,t)=>[5,3,1].map(n=>{let s=(n+i)%6;return t-t*e*Math.max(0,Math.min(s,4-s,1))});function _2(i){let e=s=>yb([1,3,5].map(r=>parseInt(s.slice(r,r+2),16)/255)),t=e(vb),n=e(i||vb);return Sp.map(s=>{let r=yb(s);return new R(...y2((r[0]+n[0]-t[0]+6)%6,Math.min(1,r[1]*n[1]/t[1]),r[2]*n[2]/t[2]))})}var M2=`float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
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
  vec4 c = vec4(${$n(.46,.06,.82)} * exp(-near * 3.4) * 0.34 * lit, 0.0) * smoothstep(1.8, 1.2, d);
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
      vec3 v = mix(${$n(.2,.012,.42)}, ${$n(.53,.055,.9)}, smoothstep(0.05, 0.95, deep * (0.62 + 0.55 * sw)));
      v = mix(v, ${$n(.8,.24,1)}, 0.55 * exp(-down * 0.9) + 0.40 * exp(-y * 0.55) * deep);                    // brighter under its surface and in its foot
      v += ${$n(.42,.1,.6)} * 0.55 * pow(sw, 3.0) * deep;
      v += ${$n(.62,.2,.9)} * 0.42 * g1(x, -0.70, 0.10) * smoothstep(0.0, 1.0, down) + ${$n(.4,.08,.66)} * 0.30 * g1(x, 0.74, 0.06);   // light caught down its sides
      vec3 b = bubbles(p, 0.62, 0.42, 0.115, 3.0, 0.30 + 0.35 * uBusy) + bubbles(p + vec2(0.17, 0.0), 0.40, 0.66, 0.055, 9.0, 0.26 + 0.4 * uBusy) + bubbles(p, 0.95, 0.30, 0.17, 21.0, 0.13);
      v = mix(v, v * 0.75 + ${$n(.06,0,.12)}, min(1.0, b.y) * 0.5) + ${$n(.86,.52,1)} * b.x * 0.62 + vec3(1.0, 0.92, 1.0) * b.z * 0.85;
      t = over(vec4(v, 1.0) * inside * under, t);
      float wet = clamp((y - (top - oval)) / max(0.001, 2.0 * oval), 0.0, 1.0);
      vec3 sc = mix(${$n(.93,.5,1)}, ${$n(.62,.16,.92)}, wet) + vec3(0.5, 0.4, 0.5) * g1(x, -0.3, 0.16) * 0.8;
      t = over(vec4(sc, 1.0) * surf, t);
      t.rgb += ${$n(1,.72,1)} * inside * exp(-pow((y - (top - oval)) / 0.035, 2.0)) * 0.55;                 // the bright line of its near edge
      t.rgb += ${$n(.5,.1,.8)} * inside * (1.0 - under) * exp(-max(0.0, y - top) * 1.3) * 0.16;               // and its glow on the glass over it
    }
    // ---------- the glass over it: bright where it turns away, long reflections of the lab's lamps ----------
    float turn = pow(r, 14.0), wob = 0.02 * sin(y * 0.55) + 0.012 * sin(y * 1.7 + 1.0);
    vec3 tint = mix(vec3(0.62, 0.95, 0.93), ${$n(.86,.62,1)}, lit);
    float walls = turn * 0.50 + g1(r, 0.885, 0.022) * 0.34 + g1(r, 0.985, 0.02) * 0.30;
    float lamp = g1(x + wob, -0.56, 0.085) * (0.30 + 0.34 * smoothstep(0.35, 0.8, n2(vec2(2.0, y * 0.33)))) + g1(x + wob, -0.40, 0.022) * 0.16 + g1(x - wob, 0.60, 0.035) * 0.22 * (0.4 + 0.6 * n2(vec2(7.0, y * 0.5)));
    lamp *= smoothstep(0.25, 1.4, y) * smoothstep(0.0, 1.2, lip);
    lamp += 0.85 * exp(-pow((x + 0.42) / 0.17, 2.0) - pow((y - 0.52) / 0.10, 2.0));                                  // a glint on its round foot
    t.rgb += tint * walls + vec3(0.95, 0.98, 1.0) * lamp; t.a = min(1.0, t.a + walls * 0.6 + lamp * 0.5);
    t.rgb += vec3(0.80, 1.0, 0.98) * (exp(-pow((lip - 0.10) / 0.06, 2.0)) * 0.8 + exp(-pow((lip - 0.34) / 0.05, 2.0)) * 0.22) * smoothstep(1.2, 0.5, r * 0.8);   // its lip
    c = over(t * glass, c);
  }
  gl_FragColor = vec4(min(c.rgb, vec3(1.0)), min(1.0, c.a + dot(c.rgb, vec3(0.3)) * 0.2));
}`;function _b(i){let e={uV:{value:_2(i)},uLen:{value:30},uLevel:{value:0},uTilt:{value:0},uTime:{value:0},uBusy:{value:0},uPx:{value:.03},uBox:{value:new ot(-1.8,-1,1.8,31)}},t=new gt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,vertexShader:"uniform vec4 uBox; varying vec2 p; void main() { p = mix(uBox.xy, uBox.zw, uv); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uLen, uLevel, uTilt, uTime, uBusy, uPx; uniform vec3 uV[${Sp.length}]; varying vec2 p;
`+M2}),n=new sn,s=new Nn(-.5,.5,.5,-.5,-1,1),r=new ue(new wt(1,1),t);return r.frustumCulled=!1,n.add(r),{scene:n,cam:s,u:e,drop(){t.dispose(),r.geometry.dispose()}}}var w2=["index","middle","ring","pinky","thumb"],so=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},Mb=[.97,.58,.12].map(i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function wb(i,e){let t=i.n,n=so(i.pos,Uint16Array),s=so(i.nrm,Int8Array),r=so(i.ao,Uint8Array),a=so(i.dig,Uint8Array),o=so(i.wt,Uint8Array),l=so(i.idx,Uint16Array).slice(),c=new Float32Array(t*3),h=new Float32Array(t*3),u=new Float32Array(t*3),f=new Float32Array(t);for(let F=0;F<t;F++){for(let E=0;E<3;E++){let U=E?1:-1;c[F*3+E]=U*(i.lo[E]+n[F*3+E]/65535*(i.hi[E]-i.lo[E])),h[F*3+E]=U*s[F*3+E]/127,u[F*3+E]=Mb[E]*(.42+.58*r[F]/255)}f[F]=o[F]/255}for(let F=0;F<l.length;F+=3){let E=l[F+1];l[F+1]=l[F+2],l[F+2]=E}let d=i.digits.map(F=>{let E=K=>[-K[0],K[1],K[2]];return{name:F.name,B:E(F.B),u:E(F.u),n:E(F.n),lat:E(F.lat),L:F.L,r:F.r}}),p=new dt,b=new Float32Array(c),g=new Float32Array(h);p.setAttribute("position",new Je(b,3)),p.setAttribute("normal",new Je(g,3)),p.setAttribute("color",new Je(u,3)),p.setIndex(new Je(l,1));let m=9,v=-9,_=9,x=-9;for(let F=0;F<t;F++)if(c[F*3+1]<.5){let E=c[F*3],U=c[F*3+2];m=Math.min(m,E),v=Math.max(v,E),_=Math.min(_,U),x=Math.max(x,U)}let w={x:(m+v)/2,z:(_+x)/2,rx:(v-m)/2,rz:(x-_)/2},S=new ue(p,e);S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0;let y=[0,0,0,0,0,0];function M(F,E,U,K,z,X,V,G,ne){let H=F.B,q=F.u,j=K-H[0],Y=z-H[1],ee=X-H[2],me=j*q[0]+Y*q[1]+ee*q[2];if(me<=0||Math.abs(E)<1e-4){y[0]=K,y[1]=z,y[2]=X,y[3]=V,y[4]=G,y[5]=ne;return}let Z=j*U[0]+Y*U[1]+ee*U[2],W=F.L/E,pe=me/W,Te=Math.cos(pe),Le=Math.sin(pe),Ce=(W-Z)*Le,ie=W-(W-Z)*Te;y[0]=H[0]+j-me*q[0]-Z*U[0]+Ce*q[0]+ie*U[0],y[1]=H[1]+Y-me*q[1]-Z*U[1]+Ce*q[1]+ie*U[1],y[2]=H[2]+ee-me*q[2]-Z*U[2]+Ce*q[2]+ie*U[2];let xe=V*q[0]+G*q[1]+ne*q[2],he=V*U[0]+G*U[1]+ne*U[2],ve=xe*Te-he*Le-xe,P=xe*Le+he*Te-he;y[3]=V+ve*q[0]+P*U[0],y[4]=G+ve*q[1]+P*U[1],y[5]=ne+ve*q[2]+P*U[2]}let I=new Float32Array(10).fill(9);function A(F,E){let U=!0;for(let K=0;K<5;K++)(Math.abs(I[K]-F[K])>1e-4||Math.abs(I[K+5]-E[K])>1e-4)&&(U=!1);if(!U){for(let K=0;K<5;K++)I[K]=F[K],I[K+5]=E[K];for(let K=0,z=0;K<t;K++,z+=3){let X=a[K];if(X>4)continue;let V=d[X],G=c[z],ne=c[z+1],H=c[z+2],q=f[K];M(V,E[X],V.lat,G,ne,H,h[z],h[z+1],h[z+2]),M(V,F[X],V.n,y[0],y[1],y[2],y[3],y[4],y[5]),b[z]=G+(y[0]-G)*q,b[z+1]=ne+(y[1]-ne)*q,b[z+2]=H+(y[2]-H)*q,g[z]=h[z]+(y[3]-h[z])*q,g[z+1]=h[z+1]+(y[4]-h[z+1])*q,g[z+2]=h[z+2]+(y[5]-h[z+2])*q}p.attributes.position.needsUpdate=!0,p.attributes.normal.needsUpdate=!0}}function L(F,E,U,K){let z=d[F],X=K*z.L,V=z.B[0]+z.u[0]*X,G=z.B[1]+z.u[1]*X,ne=z.B[2]+z.u[2]*X;return M(z,U,z.lat,V,G,ne,0,0,1),M(z,E,z.n,y[0],y[1],y[2],0,0,1),[y[0],y[1],y[2]]}function N(F,E,U,K=.35){return d.map((z,X)=>{let V=ne=>{let H=1e9;for(let q=.3;q<=1.001;q+=.1){let j=L(X,ne,U[X],q);H=Math.min(H,Math.hypot(j[0]-F[0],j[1]-F[1],j[2]-F[2]))}return H-E-z.r*.82+K},G=-.4;for(;G<2.4&&V(G)>0;)G+=.02;return Math.min(G,2.4)})}return{mesh:S,digits:d,names:w2,wrist:w,pose:A,along:L,grip:N,tris:l.length/3}}var Vr=26,Es=28;function Sb(i,e){let t=(Vr+1)*(Es+1),n=new dt,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=[];for(let m=0;m<Vr;m++)for(let v=0;v<Es;v++){let _=m*(Es+1)+v,x=_+Es+1;o.push(_,x,_+1,x,x+1,_+1)}for(let m=0;m<=Vr;m++)for(let v=0;v<=Es;v++){let _=(m*(Es+1)+v)*3,x=m/Vr,w=.42+.58*Math.min(1,.45+x*1.2);for(let S=0;S<3;S++)a[_+S]=Mb[S]*w}n.setAttribute("position",new Je(s,3)),n.setAttribute("normal",new Je(r,3)),n.setAttribute("color",new Je(a,3)),n.setIndex(o);let l=new ue(n,e);l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0;let c=[0,1,2,3].map(()=>new R),h=new R,u=new R,f=new R,d=new R,p=new R,b=i.wrist;function g(m,v,_,x,w){let S=u.set(0,1,0).applyQuaternion(_).clone(),y=v.clone().addScaledVector(new R(b.x,0,b.z).applyQuaternion(_),x),M=Math.max(4,y.distanceTo(m));c[0].copy(m),c[1].copy(m).y+=M*.45,c[3].copy(y).addScaledVector(S,.5*x),c[2].copy(y).addScaledVector(S,-M*.42);let I=Math.min(1.35,Math.max(.72,Math.sqrt(w/M))),A=new R(1,0,0).applyQuaternion(_),L=0;for(let N=0;N<=Vr;N++){let F=N/Vr,E=1-F,U=E*E*E,K=3*E*E*F,z=3*E*F*F,X=F*F*F;h.set(0,0,0).addScaledVector(c[0],U).addScaledVector(c[1],K).addScaledVector(c[2],z).addScaledVector(c[3],X),p.set(0,0,0).addScaledVector(c[0],-3*E*E).addScaledVector(c[1],3*E*E-6*E*F).addScaledVector(c[2],6*E*F-3*F*F).addScaledVector(c[3],3*F*F);let V=p.length()||1;p.divideScalar(V),f.copy(A).addScaledVector(p,-A.dot(p)).normalize(),d.crossVectors(f,p).normalize();let G=Math.sin(Math.PI*Math.min(1,F*1.04)),ne=1+(I-1)*G,H=1.28*E*E*E*E,q=(b.rx*.985*(1-.1*G)*ne+H)*x,j=(b.rz*.985*(1-.02*G)*ne+(b.rx-b.rz)*.7*E*E+H)*x,Y=N?(q-L)/(V/Vr):-.3;L=q;for(let ee=0;ee<=Es;ee++){let me=ee/Es*Math.PI*2,Z=Math.cos(me),W=Math.sin(me),pe=(N*(Es+1)+ee)*3,Te=Z/q,Le=W/j,Ce=Math.hypot(Te,Le),ie=Te/Ce,xe=Le/Ce;s[pe]=h.x+f.x*Z*q+d.x*W*j,s[pe+1]=h.y+f.y*Z*q+d.y*W*j,s[pe+2]=h.z+f.z*Z*q+d.z*W*j,r[pe]=f.x*ie+d.x*xe-p.x*Y,r[pe+1]=f.y*ie+d.y*xe-p.y*Y,r[pe+2]=f.z*ie+d.z*xe-p.z*Y}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}return{mesh:l,pose:g}}function S2(i){let n=()=>{let g=document.createElement("canvas");return g.width=1024,g.height=512,g},s=n(),r=n(),a=s.getContext("2d",{willReadFrequently:!0}),o=r.getContext("2d");a.fillStyle="#241f2b",a.fillRect(0,0,1024,512),i&&a.drawImage(i,0,0,1024,512);let l=a.getImageData(0,0,1024,512),c=o.createImageData(1024,512),h=l.data,u=c.data,f=83;for(let g=0,m=0;g<512;g++)for(let v=0;v<1024;v++,m+=4){let _=h[m],x=h[m+1],w=h[m+2],S=(_*.3+x*.59+w*.11)/255,y=g<f,M=S>.5||_+x+w<12,I=M?0:Math.min(1,Math.max(0,(_-w-8)/60)),A=M?1:.82+1.5*Math.min(.24,S);if(y){let L=M?1:.7+2.2*S;h[m]=112*L,h[m+1]=116*L,h[m+2]=126*L}else h[m]=122*A+62*I,h[m+1]=22*A+46*I,h[m+2]=196*A;h[m+3]=255,u[m]=0,u[m+1]=y?96:84+120*I,u[m+2]=y?225:0,u[m+3]=255}a.putImageData(l,0,0),o.putImageData(c,0,0);let d=512,p=246;a.fillStyle=a.strokeStyle="#12071c",a.lineCap="round",a.lineJoin="round";for(let g of[-1,1])a.save(),a.translate(d+g*33,p-44),a.rotate(.05),a.beginPath(),a.ellipse(0,0,14.5,35,0,0,7),a.fill(),a.restore();a.lineWidth=12,a.beginPath(),a.moveTo(d-86,p+10),a.bezierCurveTo(d-58,p+84,d+58,p+84,d+86,p+10),a.stroke(),a.lineWidth=9;for(let g of[-1,1])a.beginPath(),a.moveTo(d+g*98,p+15),a.quadraticCurveTo(d+g*88,p+4,d+g*74,p+2),a.stroke();let b=(g,m)=>{let v=new rn(g);return v.colorSpace=m?qe:Jt,v.flipY=!1,v.wrapS=Tn,v.anisotropy=8,v};return{map:b(s,!0),rough:b(r,!1)}}var Yi=18,Ji=18,A2=1.05,T2=.125;function E2(){let i=(Yi+1)*(Ji+1),e=new dt,t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*3),r=[];for(let c=0;c<Yi;c++)for(let h=0;h<Ji;h++){let u=c*(Ji+1)+h,f=u+Ji+1;r.push(u,u+1,f,f,u+1,f+1)}let a=(c,h)=>Math.abs(Math.cos(1.5*(h/Ji*Math.PI*2-c/Yi*11)));for(let c=0;c<=Yi;c++)for(let h=0;h<=Ji;h++){let u=(c*(Ji+1)+h)*3,f=.35+.65*a(c,h),d=c>Yi-2?1.15:1;s[u]=.8*f*d,s[u+1]=.64*f*f*d,s[u+2]=.42*f*f*d}for(let[c,h]of[["position",t],["normal",n],["color",s]])e.setAttribute(c,new Je(h,3));e.setIndex(r);let o=new ue(e,new lt({vertexColors:!0,roughness:.85,metalness:0}));o.frustumCulled=!1,o.castShadow=!0;function l(c,h){let u=0,f=1.18,d=0,p=A2/Yi;for(let b=0;b<=Yi;b++){let g=b/Yi,m=g*(.45+.55*g),v=c*m,_=h*m,x=Math.sin(v),w=Math.sin(_),S=Math.sqrt(Math.max(.02,1-x*x*.98-w*w*.98))*(Math.abs(v)>1.57?-1:1),y=Math.hypot(x,S,w);b&&(u+=x/y*p,f+=S/y*p,d+=w/y*p);let M=[x/y,S/y,w/y],I=[M[1],-M[0],0],A=Math.hypot(I[0],I[1])||1;I[0]/=A,I[1]/=A;let L=[M[1]*0-M[2]*I[1],M[2]*I[0]-M[0]*0,M[0]*I[1]-M[1]*I[0]];for(let N=0;N<=Ji;N++){let F=N/Ji*Math.PI*2,E=Math.cos(F),U=Math.sin(F),K=T2*(.8+.2*a(b,N))*(b===Yi?.12:b>Yi-3?1.12:1),z=(b*(Ji+1)+N)*3,X=I[0]*E+L[0]*U,V=I[1]*E+L[1]*U,G=I[2]*E+L[2]*U;t[z]=u+X*K,t[z+1]=f+V*K,t[z+2]=d+G*K,n[z]=X,n[z+1]=V,n[z+2]=G}}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0}return{mesh:o,pose:l}}function Ab(i){let e=null;i.scene.updateMatrixWorld(!0),i.scene.traverse(d=>{d.isMesh&&!e&&(e=d)});let t=S2(e.material.map&&e.material.map.image),n=new it,s=new it,r=new Xt({map:t.map,roughnessMap:t.rough,metalnessMap:t.rough,roughness:1,metalness:1,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:1,emissive:new Ge(.16,.01,.24),emissiveMap:t.map,emissiveIntensity:1.5}),a=e.geometry.clone(),o=a.attributes.position,l=a.attributes.normal,c=new R,h=new R;for(let d=0;d<o.count;d++){c.fromBufferAttribute(o,d);let p=c.length(),b=c.y/p,g=Math.min(1,Math.max(0,(.87-b)/.05));g&&(h.fromBufferAttribute(l,d).multiplyScalar(1-g).addScaledVector(c,g/p).normalize(),c.multiplyScalar(1+(1/p-1)*g),o.setXYZ(d,c.x,c.y,c.z),l.setXYZ(d,h.x,h.y,h.z))}let u=new ue(a,r);e.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.castShadow=u.receiveShadow=!0;let f=E2();return f.pose(.9,0),n.add(u,f.mesh),s.add(n),{group:s,spin:n,ball:u,fuse:f,drop(){t.map.dispose(),t.rough.dispose(),r.dispose(),a.dispose(),f.mesh.material.dispose(),e.material.map&&e.material.map.dispose()}}}var $i=4,Qe={let:1.1,wall:1.46,off:1.54,catch:2.2},ro=1.7,nr=10.6,Ll=135,oo={x:-17,z:-25,r:17.5,h:6.2},R2=15,Dl=[.6,15.2,0],Hr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Fl=(i,e,t)=>i+(e-i)*t,Nl=[[0,-.6,15,5,34,1,0],[.22,-.7,15.1,5,34,1,0],[.8,-3,8.8,18,25,1.03,0],[.95,-3.2,8,19,25,1.04,0],[1.1,-.2,15.2,4,47,.5,.2],[1.24,2.6,18,-15,60,-.22,.8],[1.38,3.9,18,-26,62,-.3,1],[1.72,-.6,14,1,48,.12,.6],[2,4,18.4,-13,50,-.14,1],[2.2,1.8,16.4,-7,45,.16,.8],[2.38,-3.2,11.2,16,34,1,0],[2.64,-1.2,14.8,6,34,1,0],[3.1,-.6,15,5,34,1,0]];function C2(i){let e=Nl.length,t=r=>Nl[(r%e+e)%e][0]+$i*Math.floor(r/e),n=r=>Nl[(r%e+e)%e][i],s=Nl.map((r,a)=>{let o=(n(a)-n(a-1))/(t(a)-t(a-1)),l=(n(a+1)-n(a))/(t(a+1)-t(a));return o*l<=0?0:2*o*l/(o+l)*1.12});return r=>{r=(r%$i+$i)%$i;let a=e-1;for(;a>0&&Nl[a][0]>r;)a--;let o=t(a),l=t(a+1),c=l-o,h=(r-o)/c,u=s[a]*c,f=s[(a+1)%e]*c,d=h*h,p=d*h;return(2*p-3*d+1)*n(a)+(p-2*d+h)*u+(3*d-2*p)*n(a+1)+(p-d)*f}}var ao=[1,2,3,4,5,6].map(C2),Zi=(i,e,t,n,s)=>{let r=i-e;return r<0||r>s?0:Math.sin(r*t*Math.PI*2)*Math.exp(-r*n)*(1-Hr(s*.6,s,r))};function Ap(i){let e=wb(i.hand,i.rubber),t=Sb(e,i.rubber),n=Ab(i.bomb),s=new it,r=new it;e.mesh.scale.setScalar(ro),r.add(e.mesh),s.add(r,t.mesh,n.group);let a=nr/ro,o=3.1;Dl[2]=o+a*.93;let l=[.12,.1,.1,.12,.1],c=e.grip(Dl,a,[0,0,0,0,0]),h=i.floor+oo.h,u=new R(oo.x,h+.6,oo.z),f=new Pt,d=new un,p=new R,b=new R;function g(W){let pe=ao[0](W)+1.7*Zi(W,Qe.let+.16,3.1,4.6,.8)*.5+1.5*Zi(W,Qe.catch+.22,3,3.6,1.3),Te=ao[1](W)+1.6*Zi(W,Qe.catch+.2,3.4,3.8,1.3)+.35*Math.sin(W/$i*Math.PI*4),Le=ao[2](W)+5*Zi(W,Qe.catch+.24,2.9,3.2,1.4)+.8*Math.sin(W/$i*Math.PI*4+1),Ce=ao[3](W);return{x:oo.x+pe,y:h+Te,z:oo.z,lean:Le*Math.PI/180,yaw:Ce*Math.PI/180}}let m=(W,pe)=>pe.setFromEuler(d.set(.06,W.yaw,0,"YXZ")).premultiply(v.setFromAxisAngle(_,W.lean)),v=new Pt,_=new R(0,0,1),x=(W,pe)=>{let Te=g(W);return m(Te,w),pe.set(Dl[0],Dl[1],Dl[2]).multiplyScalar(ro).applyQuaternion(w).add(S.set(Te.x,Te.y,Te.z))},w=new Pt,S=new R,y=x(Qe.let,new R),M=x(Qe.catch,new R),I=io-nr,A=Qe.catch-Qe.let,L=(M.y-y.y)/A+Ll*A/2,N=(I-y.x)/(Qe.wall-Qe.let),F=(I-M.x)/(Qe.catch-Qe.off),E=Qe.off-Qe.wall,U=E*F/(F+N),K=N*U*2/Math.PI;function z(W,pe){let Te=W-Qe.let,Le=y.y+L*Te-Ll*Te*Te/2,Ce=Fl(y.z,M.z,Hr(0,1,Te/A)),ie=W<Qe.wall?y.x+N*Te:W<Qe.off?I+K*(W-Qe.wall<U?Math.sin((W-Qe.wall)/U*Math.PI/2):Math.cos((W-Qe.wall-U)/(E-U)*Math.PI/2)):I-F*(W-Qe.off);return pe.set(ie,Le,Ce)}let X={y:y.y+L*(Qe.wall-Qe.let)-Ll*(Qe.wall-Qe.let)**2/2,z:Fl(y.z,M.z,Hr(0,1,(Qe.wall-Qe.let)/A))},V=-.7;function G(W){let pe=g(W).lean,Te=g(Qe.let).lean+V,Le=g(Qe.catch).lean+V+Math.PI*2;if(W<=Qe.let||W>=Qe.catch)return pe+V;if(W<Qe.wall)return Fl(Te,.02,1-(1-(W-Qe.let)/(Qe.wall-Qe.let))**1.15);if(W<Qe.off)return Fl(.02,.2,(W-Qe.wall)/E);let Ce=(W-Qe.off)/(Qe.catch-Qe.off);return Fl(.2,Le,Ce*(1.08-.08*Ce))}let ne=[0,0,0,0,0],H=[0,0,0,0,0],q=[0,.012,.028,.045,-.012],j=[.14,.02,-.12,-.2,.16],Y={t:0,ball:new R,held:!0,curl:ne,squash:1,lean:0};function ee(W){W=(W%$i+$i)%$i;let pe=g(W);m(pe,f),r.position.set(pe.x,pe.y,pe.z),r.quaternion.copy(f),t.pose(u,r.position,f,ro,R2);let Te=(x(W+.02,p).x-x(W-.02,b).x)/.04,Le=.1*Zi(W,Qe.catch+.12,6,7,.7)+.16*Zi(W,Qe.let+.1,5,6,.6);for(let Me=0;Me<5;Me++){let Ee=ao[4](W-q[Me]),B=l[Me],oe=(1-Math.min(1,Math.max(0,Ee)))*Math.max(-.35,Math.min(.5,-Te*.0016)),be=Me<4?Hr(0,.11,W-3.3-(3-Me)*.085)*(1-Hr(.12,.2,W-3.3-(3-Me)*.085)):0;ne[Me]=B+(c[Me]-B)*Ee+oe*(Me===4?.4:1)+Le*(Me===4?.5:1)-.42*be,H[Me]=j[Me]*ao[5](W-q[Me])}e.pose(ne,H);let Ce=W>Qe.let&&W<Qe.catch,ie=Y.ball;Ce?z(W,ie):x(W,ie);let xe=1,he=0;if(W>=Qe.wall&&W<=Qe.off)xe=Math.max(.5,(io-ie.x)/nr);else if(W>Qe.off&&W<Qe.off+.5&&Ce)xe=1+.13*Math.sin((W-Qe.off)*Math.PI*2*7.5)*Math.exp(-(W-Qe.off)*8);else if(W>Qe.let&&W<Qe.wall)xe=1+.07*Hr(Qe.let,Qe.let+.08,W)*(1-Hr(Qe.wall-.06,Qe.wall,W)),he=Math.atan2(L-Ll*(W-Qe.let),N);else if(W>=Qe.catch){let Me=W-Qe.catch;xe=1-.2*Math.sin(Math.min(1,Me/.16)*Math.PI)*(Me<.16?1:0)+.07*Zi(W,Qe.catch+.16,6,7,.7),he=.5}let ve=1/Math.sqrt(xe),P=G(W);n.group.position.copy(ie),n.group.rotation.set(0,0,he),n.group.scale.set(nr*xe,nr*ve,nr*ve),n.spin.rotation.set(0,.16,P-he,"ZYX");let J=(G(W-.03)-G(W-.06))/.03,se=Math.abs(J)>30?0:J,_e=Math.max(-1.1,Math.min(1.1,se*.085));return n.fuse.pose(.85+_e+.5*Zi(W,Qe.wall+.02,5,5,.6)+.55*Zi(W,Qe.catch+.03,4.2,4.5,1.1),.25+.3*Zi(W,Qe.catch+.05,3.4,4,1.2)),i.struck(1,X.y,X.z,W-Qe.wall,1),Y.t=W,Y.held=!Ce,Y.squash=xe,Y.lean=pe.lean,Y}function me(W){ee(W);let pe=[1e9,-1e9,1e9,-1e9,-1e9];s.updateMatrixWorld(!0);for(let Te of[e.mesh,t.mesh]){let Le=Te.geometry.attributes.position;for(let Ce=0;Ce<Le.count;Ce+=3)p.fromBufferAttribute(Le,Ce).applyMatrix4(Te.matrixWorld),pe[0]=Math.min(pe[0],p.x),pe[1]=Math.max(pe[1],p.x),pe[2]=Math.min(pe[2],p.z),pe[3]=Math.max(pe[3],p.z),pe[4]=Math.max(pe[4],p.y)}return pe}function Z(W){ee(W);let pe=[];for(let Te=0;Te<5;Te++){let Le=1e9;for(let Ce=.2;Ce<=1.001;Ce+=.1){let ie=e.along(Te,ne[Te],H[Te],Ce);p.set(ie[0],ie[1],ie[2]).multiplyScalar(ro).applyQuaternion(r.quaternion).add(r.position),Le=Math.min(Le,p.distanceTo(Y.ball))}pe.push(Le-nr-e.digits[Te].r*ro*.82)}return pe}return{group:s,loop:$i,at:ee,gaps:Z,reach:me,marks:Qe,r:nr,seat:W=>x(W,new R).toArray(),fly:W=>z(W,new R).toArray(),speed:{out:[N,L],back:[-F,L-Ll*A]},shut:c,drop(){n.drop(),e.mesh.geometry.dispose()}}}Ap.pedestals=[oo,{x:26,z:-25,r:14,h:5.2}];var Ep=14,P2=17,Rp={x:0,z:-27,r:25,h:7},I2=Math.PI*2,Tp=(i,e,t)=>{let n=Math.abs((i-e+1.5)%1-.5),s=Math.min(1,Math.max(0,1-n/t));return s*s*(3-2*s)},L2=i=>{let e=i/Ep;return[Tp(e,.2,.13),Tp(e,.5,.14),Tp(e,.8,.13)]},D2=`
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
`;function Su(i){let e=new it,t={value:new ot},n={value:0},s=i.floor+Rp.h,r=s+(i.roof-s)*.46,a=Math.min(P2,(i.roof-s)*.27),o=new Xt({color:328713,metalness:.25,roughness:.13,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});o.onBeforeCompile=u=>{u.uniforms.uForm=t,u.uniforms.uTurn=n,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+D2).replace("#include <beginnormal_vertex>",`vec3 lfN = normalize(position), lfT = normalize(abs(lfN.y) < 0.9 ? cross(vec3(0.0, 1.0, 0.0), lfN) : cross(vec3(1.0, 0.0, 0.0), lfN)), lfB = cross(lfN, lfT);
        vec3 lf0 = lfP(lfN), objectNormal = normalize(cross(lfP(normalize(lfN + lfT * 0.02)) - lf0, lfP(normalize(lfN + lfB * 0.02)) - lf0));`).replace("#include <begin_vertex>","vec3 transformed = lf0;"),u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`float lfE = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6); outgoingLight += vec3(0.62, 0.50, 1.0) * lfE * 1.15; // the light behind it, round its edge
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"case:mystery";let l=new ue(new Rn(1,96,72),o);l.scale.setScalar(a),l.position.set(0,r,Rp.z),l.frustumCulled=!1,e.add(l);let c=new gt({transparent:!0,depthWrite:!1,blending:Ms,uniforms:{uK:{value:1},uW:{value:0}},vertexShader:"varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 p; uniform float uK, uW; void main() { float d = length(p), a = atan(p.y, p.x), s = 0.86 + 0.09 * sin(a * 3.0 + uW) * sin(a * 2.0 - uW * 2.0) + 0.04 * sin(a * 5.0 + uW * 3.0), e = smoothstep(1.0, 0.0, d / s); gl_FragColor = vec4((vec3(0.42, 0.20, 1.0) * e * e * 0.85 + vec3(0.95, 0.92, 1.0) * pow(e, 5.0) * 1.5) * uK, 1.0); }"}),h=new ue(new wt(a*6.4,a*6.4),c);return h.position.set(0,r,-Kt+1.5),h.renderOrder=2,e.add(h),{group:e,loop:Ep,at(u){let f=u/Ep,d=f*I2,[p,b,g]=L2(u);t.value.set(p,b,g,0),n.value=d,l.rotation.set(.16*Math.sin(d*2),.5*Math.sin(d)+p*.15,.12*Math.sin(d*3)),l.position.y=r+a*.07*Math.sin(d*4);let m=1+.02*Math.sin(d*6);l.scale.set(a*m,a/m,a*m),c.uniforms.uK.value=.85+.15*Math.sin(d*5),c.uniforms.uW.value=d},drop(){l.geometry.dispose(),h.geometry.dispose(),o.dispose(),c.dispose()}}}Su.pedestals=[Rp];Su.shadows=!1;var F2={catch:Ap,mystery:Su},Cp={one:[{x:0,z:-26,r:26,h:6.6}],two:[{x:-22,z:-26,r:18.5,h:6},{x:22,z:-26,r:17,h:6}]},Tb=/float depth = texture2D\( shadowMap, shadowCoord\.xy \)\.r;[\s\S]*?#endif/;if(!Tb.test(ft.shadowmap_pars_fragment))throw new Error("three has changed its plain shadows: tools/arena3d/cases/index.mjs");ft.shadowmap_pars_fragment=ft.shadowmap_pars_fragment.replace(Tb,`vec2 lfP = shadowCoord.xy * shadowMapSize - 0.5, lfB = floor( lfP ), lfF = lfP - lfB; vec4 lfX = vec4( 1.0 - lfF.x, 1.0, 1.0, lfF.x ), lfY = vec4( 1.0 - lfF.y, 1.0, 1.0, lfF.y ); shadow = 0.0;
				for ( int j = 0; j < 4; j ++ ) for ( int i = 0; i < 4; i ++ ) shadow += lfX[ i ] * lfY[ j ] * step( shadowCoord.z, texture2D( shadowMap, ( lfB + vec2( float( i ), float( j ) ) - 0.5 ) / shadowMapSize ).r ) / 9.0;`);function N2(i){let e=new sn,t=(r,a,o,l,c,h,u,f)=>{let d=new ue(new Mt(h,u,f),new vt({color:new Ge(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new ue(new Rn(40,16,12),new vt({color:new Ge(1779497),side:jt}))),t(16774894,26,-14,17,19,9,5.5,.2),t(15266559,5,19,9,18,3,13,.2),t(8387824,8,0,21,-4,20,1.8,.2),t(14674672,1.7,0,24,8,34,16,.2),t(16722598,4.5,21,-7,4,1.6,12,.2),t(16722598,2.4,-20,-9,2,1.4,9,.2),t(10134700,1.5,0,2,27,36,12,.2),t(1583148,1,0,-20,0,30,.4,30);let n=new Hi(i),s=n.fromScene(e,.015).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}function Eb({rubber:i,b64:e}){return async function(n){let s=new js({canvas:n.canvas,alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});s.setPixelRatio(1),s.outputColorSpace=qe,s.toneMapping=zi,s.toneMappingExposure=1.08,s.setClearColor(0,0),s.autoClear=!1,s.shadowMap.enabled=!0,s.shadowMap.type=Tf;let r=!1,a=null,o=null,l=1,c=0,h=0,u=N2(s),f=_b(n.liquid),d=Object.assign(i(),{emissiveIntensity:.07,clearcoatRoughness:.09,roughness:.4,envMapIntensity:1}),p=await new Ti().parseAsync(e(n.models.bomb),""),b=n.cases.map((A,L)=>({c:A,i:L,t:0,box:null,stage:null,ex:null,on:!1,drawn:0})),g=new gt({name:"case:lay",uniforms:{uPic:{value:null},uPart:{value:new Ue(1,1)}},depthTest:!1,depthWrite:!1,transparent:!0,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uPic; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(uPic, vUv * uPart); gl_FragColor.a = min(1.0, gl_FragColor.a); float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(l), gl_FragColor.rgb, 0.83));
#ifdef TONE_MAPPING
gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);
#endif
#include <colorspace_fragment>
}`}),m=new sn,v=new Nn(-.5,.5,.5,-.5,-1,1),_=new ue(new wt(1,1),g);_.frustumCulled=!1,m.add(_);function x(A,L){let N=A.c,F=F2[N.exhibit];A.stage&&(A.ex&&A.ex.drop(),A.stage.drop()),A.stage=xb(u,{tall:L,tag:N.tag,tagAt:N.tagAt,seed:A.i+2,dim:F?1:N.dim==null?.72:N.dim,shadows:!!F&&F.shadows!==!1,pedestals:F?F.pedestals||Cp.one:Cp[N.pedestals]||Cp.one}),A.ex=F?F({floor:A.stage.floor,roof:A.stage.roof,wall:io,wide:gi,rubber:d,hand:n.hand,bomb:p,struck:A.stage.struck}):null,A.ex&&A.stage.group.add(A.ex.group)}function w(A){o=A,l=n.pixels||2;let L=n.canvas,N=Math.round(A.w*l),F=Math.round(A.h*l);(L.width!==N||L.height!==F)&&s.setSize(N,F,!1);let E=1,U=1;b.forEach((X,V)=>{let G=A.cases[V],ne=G.w/gi,H=to*ne,q=G.h/ne;(!X.stage||Math.abs(X.stage.tall-q)>.05)&&x(X,q);let j=Math.round((G.x-H)*l),Y=Math.round((G.y-H)*l),ee=Math.round((G.w+2*H)*l),me=Math.round((G.h+2*H)*l);X.box={x:j,y:Y,w:ee,h:me,top:G.y-H,bottom:G.y+G.h+H,glass:[G.y+7*ne,G.y+G.h-22*ne]},E=Math.max(E,ee),U=Math.max(U,me)}),(!a||a.width!==E||a.height!==U)&&(a&&a.dispose(),a=new hn(E,U,{type:Cn,samples:4,minFilter:xt,magFilter:xt,generateMipmaps:!1}),g.uniforms.uPic.value=a.texture);let K=A.tube,z=K.w/2;f.r=z,f.u.uLen.value=K.h/z,f.u.uPx.value=.75/(z*l)}async function S(){s.setRenderTarget(a);for(let A of b)s.compileAsync&&await s.compileAsync(A.stage.scene,A.stage.camera);s.setRenderTarget(null)}function y(A){let L=A.box,N=A.stage;if(A.drawn++,A.ex)A.ex.at(A.t%A.ex.loop);else{N.peds.forEach((U,K)=>{U.userData.turn.rotation.y=A.t*(K?-.24:.24)+A.i});let E=(A.t+3.4*A.i+2.6)%7.5;N.sweep(E<2.2?E/2.2:0)}a.viewport.set(0,0,L.w,L.h),a.scissor.set(0,0,L.w,L.h),a.scissorTest=!0,s.setRenderTarget(a),s.clear(!0,!0,!1),s.render(N.scene,N.camera),h+=s.info.render.calls,s.setRenderTarget(null);let F=n.canvas.height-L.y-L.h;s.setViewport(L.x,F,L.w,L.h),s.setScissor(L.x,F,L.w,L.h),s.setScissorTest(!0),g.uniforms.uPart.value.set(L.w/a.width,L.h/a.height),s.render(m,v)}let M=0;function I(A){if(r||!o)return;let L=M?Math.min(.05,Math.max(0,(A.now-M)/1e3)):0;M=A.now,c++,h=0,s.setRenderTarget(null),s.setScissorTest(!1),s.setViewport(0,0,n.canvas.width,n.canvas.height),s.clear(!0,!1,!1);for(let z of b)z.on=z.box.glass[1]>A.top&&z.box.glass[0]<A.bottom,z.on&&!A.hold&&(z.t+=L),z.box.bottom>A.top-(A.spare||0)&&z.box.top<A.bottom+(A.spare||0)&&y(z);let N=o.tube,F=f.r,E=.8*F,U=Math.max(N.y-E,A.top-(A.spare||0)),K=Math.min(N.y+N.h+E,A.bottom+(A.spare||0));if(K>U){let z=Math.round((N.x-E)*l),X=Math.round((N.x+N.w+E)*l),V=Math.round(U*l),G=Math.round(K*l),ne=(N.x+F)*l,H=(N.y+N.h)*l,q=f.u;q.uBox.value.set((z-ne)/(F*l),(H-G)/(F*l),(X-ne)/(F*l),(H-V)/(F*l)),q.uLevel.value=A.level*N.h/F,q.uTilt.value=A.tilt||0,q.uBusy.value=A.busy||0,q.uTime.value=A.now/1e3%600,s.setViewport(z,n.canvas.height-G,X-z,G-V),s.setScissor(z,n.canvas.height-G,X-z,G-V),s.setScissorTest(!0),s.render(f.scene,f.cam)}s.setScissorTest(!1)}return{layout:w,ready:S,draw:I,units:b,rest(){M=0},info:()=>({frames:c,calls:h,programs:s.info.programs.length,textures:s.info.memory.textures,cases:b.map(A=>({id:A.c.id,t:A.t,on:A.on,drawn:A.drawn,exhibit:A.ex?A.c.exhibit:null}))}),close(){if(!r){r=!0;for(let A of b)A.ex&&A.ex.drop(),A.stage&&A.stage.drop();a&&a.dispose(),f.drop(),u.dispose(),g.dispose(),d.dispose(),gb(),s.setSize(1,1,!1),s.dispose(),setTimeout(()=>s.forceContextLoss(),120)}}}}}var Rb=(i,e)=>yu(i,5,e);var Bn={at:[0,3.7,12],to:[0,1.75,0],fov:41,over:1.2,w:964,h:2096},Au=.46,Pp=Math.atan2(Bn.at[1]-Bn.to[1],Bn.at[2]),Lb=Math.tan(Bn.fov*Math.PI/360),Cb=.5+Math.tan(Math.atan2(Bn.at[1],Bn.at[2])-Pp)/Lb/2,U2=Bn.at[2]*Math.cos(Pp)+Bn.at[1]*Math.sin(Pp),O2={small:2.1,large:2.45,advanced:2.15},Pb=900;function k2(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t={};e.globalCompositeOperation="lighter";let n=(c,h,u,f,d,p)=>{t[c]=[(h+1)/1024,(u+1)/1024,(f-2)/1024,(d-2)/1024],e.save(),e.beginPath(),e.rect(h,u,f,d),e.clip(),e.translate(h+f/2,u+d/2),p(f/2,d/2),e.restore()},s=c=>h=>{let u=e.createRadialGradient(0,0,0,0,0,h);for(let[f,d]of c)u.addColorStop(f,`rgba(255,255,255,${d})`);e.fillStyle=u,e.fillRect(-h,-h,2*h,2*h)};n("halo",512,0,256,256,s([[0,.85],[.1,.6],[.3,.25],[.6,.07],[1,0]])),n("core",768,0,256,256,s([[0,1],[.18,.82],[.45,.25],[1,0]])),n("ring",512,256,256,256,s([[0,0],[.66,0],[.84,.8],[.9,.5],[1,0]])),n("bokeh",768,256,128,128,s([[0,.3],[.7,.36],[.87,.44],[.96,.12],[1,0]])),n("spark",896,256,128,128,s([[0,1],[.14,.9],[.4,.26],[1,0]])),n("puff",768,384,128,128,s([[0,.5],[.45,.24],[1,0]])),n("soft",896,384,128,128,s([[0,1],[.35,.72],[.7,.24],[1,0]])),n("star",256,512,128,128,c=>{s([[0,.8],[.3,.2],[.6,0]])(c);let h=e.createRadialGradient(0,0,0,0,0,c);h.addColorStop(0,"#fff"),h.addColorStop(.5,"rgba(255,255,255,.4)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath();for(let u=0;u<8;u++){let f=Math.PI/4*u,d=u%2?.1*c:c;e.lineTo(Math.cos(f)*d,Math.sin(f)*d)}e.closePath(),e.fill()});let r=(c,h)=>(u,f)=>{e.globalCompositeOperation="source-over";let d=e.createLinearGradient(-u,0,u,0);for(let[b,g]of h)d.addColorStop(b,`rgba(255,255,255,${g})`);e.fillStyle=d,e.fillRect(-u,-f,2*u,2*f),e.globalCompositeOperation="destination-in";let p=e.createLinearGradient(0,-f,0,f);for(let[b,g]of c)p.addColorStop(b,`rgba(0,0,0,${g})`);e.fillStyle=p,e.fillRect(-u,-f,2*u,2*f)};n("beam",0,512,256,512,(c,h)=>{e.globalCompositeOperation="source-over";for(let u=-h;u<h;u++){let f=(u+h)/(2*h),d=c*(.97-.42*f),p=Math.pow(f,1.25),b=e.createLinearGradient(-d,0,d,0);b.addColorStop(0,"rgba(255,255,255,0)"),b.addColorStop(.25,`rgba(255,255,255,${.35*p})`),b.addColorStop(.5,`rgba(255,255,255,${.9*p})`),b.addColorStop(.75,`rgba(255,255,255,${.35*p})`),b.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=b,e.fillRect(-d,u,2*d,1)}}),n("flare",256,896,768,128,r([[0,0],[.42,.05],[.5,1],[.58,.05],[1,0]],[[0,0],[.3,.3],[.5,1],[.7,.3],[1,0]]));let a=7919,o=()=>(a=a*16807%2147483647)/2147483647;n("rays",0,0,512,512,()=>{for(let c=0;c<17;c++){let h=(c+o()*.7)*2*Math.PI/17,u=.05+.13*o()**2,f=250*(.55+.45*o()),d=.3+.7*o(),p=e.createRadialGradient(0,0,0,0,0,f);p.addColorStop(0,`rgba(255,255,255,${.12*d})`),p.addColorStop(.3,`rgba(255,255,255,${.07*d})`),p.addColorStop(.65,`rgba(255,255,255,${.025*d})`),p.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=p;for(let b=1;b<=9;b++){let g=u*b/9;e.beginPath(),e.moveTo(0,0),e.arc(0,0,f,h-g,h+g),e.closePath(),e.fill()}}});let l=new rn(i);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=dn,l.magFilter=xt,{t:l,at:t}}var Tu=class{constructor(e,t){let n=this.g=new ys,s=(r,a)=>{let o=new Hn(new Float32Array(Pb*a),a);return o.setUsage(Ss),n.setAttribute(r,o),o};n.setAttribute("position",new Je(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,2,1,0,3,2]),this.box=s("aBox",4),this.uv=s("aUv",4),this.ink=s("aInk",4),this.how=s("aHow",3),this.n=0,this.m=new gt({name:"kit:lights",uniforms:{uMap:{value:e.t},uView:t},depthTest:!1,depthWrite:!1,transparent:!0,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,vertexShader:"attribute vec4 aBox, aUv, aInk; attribute vec3 aHow; uniform vec2 uView; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float s = sin(aHow.x), c = cos(aHow.x); vec2 p = position.xy * aBox.zw; p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + aBox.xy; vUv = aUv.xy + (position.xy + 0.5) * aUv.zw; vInk = aInk; vHow = aHow.yz; gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float t = texture2D(uMap, vUv).a; vec3 c = mix(vInk.rgb, vec3(1.0), vHow.y * smoothstep(0.45, 1.0, t)); float a = t * vInk.a; gl_FragColor = vec4(c * a, a * (1.0 - vHow.x)); }"}),this.mesh=new ue(n,this.m),this.mesh.frustumCulled=!1,this.map=e,n.instanceCount=0}put(e,t,n,s,r,a){let o=this.n;if(o>=Pb||!(a.a>.003))return;this.n++;let l=a.c,c=this.map.at[e];this.box.setXYZW(o,t,n,s,r),this.uv.setXYZW(o,c[0],c[1],c[2],c[3]),this.ink.setXYZW(o,l[0],l[1],l[2],Math.min(1,a.a)),this.how.setXYZ(o,a.rot||0,a.add==null?1:a.add,a.hot==null?1:a.hot)}flush(){this.g.instanceCount=this.n;for(let e of[this.box,this.uv,this.ink,this.how])e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.mesh.visible=this.n>0,this.n=0}};function B2(i){let e=new sn,t=(r,a,o,l,c,h,u,f)=>{let d=new ue(new Mt(h,u,f),new vt({color:new Ge(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new ue(new Rn(40,16,12),new vt({color:new Ge(1317444),side:jt}))),t(16777215,9,-7,15,16,12,7,.2),t(14674175,3,10,8,18,7,10,.2),t(3593983,7,-20,4,2,3,18,.2),t(16727988,6,20,4,2,3,18,.2),t(10116095,5,0,8,-20,16,16,.2),t(2780671,1.2,0,-14,8,30,12,.2);let n=new Hi(i),s=n.fromScene(e,.02).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}var Ib=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>(n.decode?n.decode().catch(()=>{}):Promise.resolve()).then(()=>e(n)),n.onerror=()=>t(new Error("a picture of the room")),n.src=i});function Db({b64:i}){return async function(t){let n=new js({canvas:t.canvas,alpha:!1,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=qe,n.toneMapping=zi,n.toneMappingExposure=1,n.autoClear=!1,n.setClearColor(198170,1);let s=t.models,r=B2(n),a=k2(),o={value:new Ue(1,1)},l=new Nn(-1,1,1,-1,-1,1),c=new Ti,h=new an(Bn.fov,1,1,60);h.position.fromArray(Bn.at),h.lookAt(new R().fromArray(Bn.to));let u=ee=>{let me=new Wt(ee);return me.generateMipmaps=!1,me.minFilter=me.magFilter=xt,me.needsUpdate=!0,me},f=new gt({name:"kit:room",depthTest:!1,depthWrite:!1,uniforms:{uA:{value:u(await Ib(s.room))},uB:{value:null},uPart:{value:new ot(0,0,1,1)},uLit:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uA, uB; uniform vec4 uPart; uniform float uLit, uDim; varying vec2 vUv; void main() { vec2 p = uPart.xy + vUv * uPart.zw; vec3 c = mix(texture2D(uA, p).rgb, texture2D(uB, p).rgb, uLit); vec2 e = smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), p) * smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), 1.0 - p); gl_FragColor = vec4(c * uDim * e.x * e.y + vec3(0.012, 0.022, 0.09) * (1.0 - e.x * e.y), 1.0); }"}),d=()=>{let ee=new ue(new wt(1,1),null);return ee.frustumCulled=!1,ee},p=new sn,b=new sn,g=d();g.material=f,g.renderOrder=-1,p.add(g);let m=new Tu(a,o),v=new Tu(a,o);p.add(m.mesh),b.add(v.mesh);let _=new sn,x=new it,w=new Bi(16777215,1.5),S=new Bi(3791103,2.2),y=new Bi(16731072,1.8),M=new Bi(10116095,2.4),I=new Yn(16777215,0,9,1.6);_.environment=r,_.environmentIntensity=.62,w.position.set(-2,6,8),S.position.set(-7,2.5,-1.5),y.position.set(7,2.5,-1.5),M.position.set(0,5,-8),_.add(x,w,S,y,M,I);let A={},L=null,N=!1,F=1,E=1,U=1,K=null,z=0,X=new R,V={};async function G(ee){if(A[ee])return A[ee];let[me,Z]=await Promise.all([c.parseAsync(i(s[ee]),""),Ib(s.lit[ee])]),W=me.scene,pe=W.getObjectByName("LidHinge"),Te=O2[ee],Le={w:0,h:0},Ce=new Set;W.traverse(ve=>{if(!ve.isMesh)return;ve.geometry.computeBoundingBox();let P=ve.geometry.boundingBox,J=ve.getWorldPosition(X).y;Le.w=Math.max(Le.w,P.max.x-P.min.x),Le.h=Math.max(Le.h,J+P.max.y);let se=ve.material;se.envMapIntensity=1,se.roughness=1,Ce.add(se)});let ie=Te/Le.w,xe=new it;return xe.scale.setScalar(ie),xe.add(W),A[ee]={tier:ee,fit:xe,lid:pe,k:ie,w:Te,h:Le.h*ie,glow:[...Ce],lit:u(Z),hinge:pe.position.clone(),fwd:ee==="small"}}async function ne(ee){let me=await G(ee);if(!N){for(let Z in A)Z!==ee&&H(Z);L!==me&&(L&&x.remove(L.fit),L=me,x.add(me.fit),f.uniforms.uB.value=me.lit),I.intensity=1,n.setViewport(0,0,4,4),n.compileAsync&&await Promise.all([n.compileAsync(_,h),n.compileAsync(p,l),n.compileAsync(b,l)]);for(let Z of[f.uniforms.uA.value,me.lit,a.t])n.initTexture(Z);me.fit.traverse(Z=>{if(Z.isMesh)for(let W of["map","normalMap","roughnessMap","emissiveMap"])Z.material[W]&&n.initTexture(Z.material[W])})}}function H(ee){let me=A[ee];delete A[ee],x.remove(me.fit),me.lit.dispose(),me.fit.traverse(Z=>{if(Z.isMesh){Z.geometry.dispose();for(let W of["map","normalMap","roughnessMap","metalnessMap","emissiveMap"])Z.material[W]&&Z.material[W].dispose();Z.material.dispose()}})}function q(ee,me,Z){ee===F&&me===E&&Z===U||(F=ee,E=me,U=Z,n.setPixelRatio(1),n.setSize(Math.round(ee*Z),Math.round(me*Z),!1),o.value.set(ee,me))}function j(ee){let me=F/E<Au?E*1:Math.min(F/Au,E*1.35),Z=me*ee.zoom,W=Z*Au,pe=E*(Cb+(ee.up||0))+(ee.y||0),Te=pe-Z*Cb,Le=F/2-W/2+(ee.x||0);K={full:Z,fw:W,top:Te,left:Le},h.aspect=Au,h.fov=Bn.fov,h.setViewOffset(W,Z,-Le,-Te,F,E),h.updateProjectionMatrix(),h.updateMatrixWorld();let Ce=Z*Bn.over*Bn.w/Bn.h,ie=Z*Bn.over,xe=Le+W/2-Ce/2,he=Te+Z/2-ie/2;f.uniforms.uPart.value.set(-xe/Ce,1-(E-he)/ie,F/Ce,E/ie);let ve=ee.case,P=L;x.visible=ve.a>0,x.position.set(ve.x||0,ve.lift||0,0),x.rotation.set(ve.pitch||0,ve.yaw||0,ve.roll||0,"YXZ"),x.scale.set(ve.sx||1,ve.sy||1,ve.sx||1),P.lid.rotation.x=(P.fwd?1:-1)*ve.lid*Math.PI/180,x.updateMatrixWorld(!0);let J=P.hinge,se=(Ee,B,oe,be)=>{P.fit.localToWorld(X.set(B,oe,be));let Fe=X.project(h);V[Ee]={x:(Fe.x+1)/2*F,y:(1-Fe.y)/2*E}},_e=P.fwd?[0,.25,0]:[0,J.y*.9,0];se("mouth",..._e),se("foot",0,0,0),se("mid",0,P.h/P.k*.5,0),se("left",-P.w/P.k/2,.02,0),se("right",P.w/P.k/2,.02,0),P.fit.localToWorld(I.position.set(0,P.fwd?.26:J.y*.82,P.fwd?.1:.02)),V.w=V.right.x-V.left.x,V.unit=Z/(2*U2*Lb),X.setFromMatrixPosition(P.lid.matrixWorld);let Me=1/0;for(let Ee of[0,.27,.62])for(let B of[0,.18,.37]){if(P.fwd?Ee>.12:Ee>.63||B>.19)continue;P.lid.localToWorld(X.set(0,B,Ee));let oe=X.project(h);Me=Math.min(Me,(1-oe.y)/2*E)}V.top={x:F/2,y:Math.min(Me,V.mid.y)}}function Y(ee){if(N||!L||!K)return;let me=L;z=0,f.uniforms.uLit.value=Math.min(1,ee.lit||0),f.uniforms.uDim.value=ee.dim==null?1:ee.dim,I.color.setRGB(ee.color[0],ee.color[1],ee.color[2],qe),I.intensity=(ee.inside||0)*16;let Z=(ee.open||0)*.8;for(let W of me.glow)W.emissiveIntensity=ee.seams==null?1:ee.seams,W.emissive.setRGB(1-Z*(1-ee.color[0]),1-Z*(1-ee.color[1]),1-Z*(1-ee.color[2]),qe);m.flush(),v.flush(),n.setRenderTarget(null),n.setViewport(0,0,t.canvas.width,t.canvas.height),n.toneMapping=ni,n.clear(!0,!0,!1),n.render(p,l),z+=n.info.render.calls,x.visible&&(n.toneMapping=zi,n.render(_,h),z+=n.info.render.calls,n.toneMapping=ni),n.render(b,l),z+=n.info.render.calls}return{use:ne,size:q,pose:j,draw:Y,at:ee=>V[ee],get w(){return V.w},get unit(){return V.unit},put:(ee,me,Z,W,pe,Te,Le)=>(ee?v:m).put(me,Z,W,pe,Te,Le),tier:()=>L&&L.tier,info:()=>({calls:z,tier:L&&L.tier,programs:n.info.programs.length,textures:n.info.memory.textures,size:[t.canvas.width,t.canvas.height],where:{...V}}),rest(){F=E=1,n.setSize(1,1,!1)},close(){if(!N){N=!0;for(let ee in A)H(ee);r.dispose(),a.t.dispose(),f.uniforms.uA.value.dispose();for(let ee of[m,v])ee.g.dispose(),ee.m.dispose();f.dispose(),n.setSize(1,1,!1),n.dispose(),setTimeout(()=>n.forceContextLoss(),120)}}}}}var qp=new $e().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),z2=qp.clone().invert(),Wl={value:0},Ve=null,kp=null,Pu=null,Xr=!1,yt=new sn,$t=new xs;$t.matrixAutoUpdate=!1;$t.matrixWorldAutoUpdate=!1;var es={},ai=new Map,Pi=null,Is=null,Zt=null,ht=null,Xn=null,po=null,mo=null,Ip=!1,ql={},jr=null,sx=null,st=null,oi=!1,Bp=null,Lp=0;function zl(i,e){if(e&&e.image===i&&e.w===i.width&&e.h===i.height)return e.needsUpdate=!0,e;e&&e.dispose();let t=new rn(i);return t.colorSpace=qe,t.minFilter=xt,t.magFilter=xt,t.generateMipmaps=!1,t.wrapS=t.wrapT=on,t.anisotropy=Ve.capabilities.getMaxAnisotropy(),t.w=i.width,t.h=i.height,t}function G2(){Is=new ue(new wt(1,1),new vt({colorWrite:!1,depthWrite:!0})),Is.rotation.x=-Math.PI/2,Is.renderOrder=-2,Zt=new ue(new wt(1,1),new Sr({color:1845809,opacity:.3,depthWrite:!1})),Zt.rotation.x=-Math.PI/2,Zt.position.y=.05,Zt.receiveShadow=!0,Zt.renderOrder=-1,Zt.material.polygonOffset=!0,Zt.material.polygonOffsetFactor=-1,Zt.material.polygonOffsetUnits=-1,Zt.material.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLfMask:qt.mask,uLfLamp:qt.lamp,uLfBoard:qt.board,uLfK:qt.k}),i.vertexShader=`varying vec3 vLfW;
`+i.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+tp),i.fragmentShader=ep+i.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )")},Zt.material.customProgramCacheKey=()=>"shade|sunlit",yt.add(Is,Zt,aT()),Xn=new qs(15923199,9076856,.72),po=Xn.color.clone(),yt.add(Xn),Pi=new Yn(16756838,0,150,0),yt.add(Pi),ht=new Si(16774890,2.3,0,1,0,0),mo=ht.color.clone(),ht.castShadow=!0,ht.shadow.mapSize.set(2048,2048),ht.shadow.camera.near=100,ht.shadow.camera.far=3e3,ht.shadow.bias=-4e-4,ht.shadow.normalBias=.6,ht.shadow.radius=2.5,yt.add(ht,ht.target),qt.mask.value=new ui(new Uint8Array([0,0,0,255]),1,1),qt.mask.value.needsUpdate=!0,kp=new Hi(Ve).fromScene(new tu,.04).texture,yt.environment=kp,yt.environmentIntensity=.85,jr=kg(Ve,yt,$t,qt.lamp,Wl),QA(),st=fb({lit:i=>iT(cu(i)),env:()=>yt.environment,fit:i=>LFArenaKit.layoutFit(i),cam:i=>LFArenaKit.camFor(i),world:()=>Object.assign({animated:window.LFArenaKit?LFArenaKit.BUDGET.animated:8},window.LFArenaKit&&LFArenaKit.WORLD)}),st.group.visible=!1,st.bake.visible=!1,yt.add(st.group)}var Xp=db({R:()=>Ve,scene:yt,eye:$t,room:()=>st,draw:i=>_x(i),set:(i,e)=>vx(i,e),floor:()=>Is,shade:()=>Zt,sunTarget:()=>ht&&ht.target});function Du(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function V2(i,e){try{Ve=new js({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),Ve.setPixelRatio(1),Ve.outputColorSpace=qe,Ve.toneMapping=zi,Ve.toneMappingExposure=1.1,Ve.shadowMap.enabled=!0,Ve.shadowMap.type=Er,Ve.setClearColor(0,0),G2(),ql={crawler:e.crawlerRig};let t=new Ti;await Promise.all(Object.entries(e).filter(([n,s])=>typeof s=="string").map(([n,s])=>t.parseAsync(Du(s),"").then(r=>{es[n]=rx(n,r.scene)}))),Xr=!0,(!navigator.webdriver||/[?&]a3\b/.test(location.search))&&setTimeout($2,200)}catch(t){throw Pu=t,Xr=!1,t}}async function H2(i,e){if(es[i])return!0;if(!Ve)return!1;let t=await new Ti().parseAsync(Du(e),"");return es[i]||(es[i]=rx(i,t.scene),Xr&&Kp(i)),!0}function rx(i,e){let t=null,n=[];e.updateMatrixWorld(!0);let s=new pn().setFromObject(e),r=s.getSize(new R);e.traverse(a=>{if(a.isMesh&&!a.isSkinnedMesh){let o=a.geometry.attributes.position,l=new R;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).applyMatrix4(a.matrixWorld),(!t||l.y>t.y)&&(t=l.clone())}}),e.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material;i==="bear"?(o.transparent=!0,o.opacity=.9,o.side=Un,o.roughness=.14,o.depthWrite=!0,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Ge(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
float rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;
diffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);`)},o.customProgramCacheKey=()=>"jelly"):a.geometry.attributes._em&&(o.side=Ot,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Ge(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uSeam * vEm;`)},o.customProgramCacheKey=()=>"seam"),Zb[i]&&(a.material=Zb[i](a.material)),Jb[i]&&n.push(a)});for(let a of n)a.add(qA(a.geometry,Jb[i]));return i==="cannon"&&X2(e),i==="bomb"&&K2(e),i==="egg"&&J2(e),i==="ridge"&&Qg(e),{root:e,size:[r.x,r.y,r.z],top:t}}var Cs=["plinthL","plinthR","deck","hoseL","hoseR","pillar","turret","coil","sleeve","muzzle"],W2={coil:"turret",sleeve:"coil",muzzle:"sleeve"};function q2(i,e,t){return e<3.6?i<0?0:1:Math.abs(i)>8.8&&e<21?i<0?3:4:e<7.5?2:e>11&&t<-2.8?t<-25.5?9:t<-16?8:7:e<12.5?5:6}function X2(i){let e=null;if(i.traverse(f=>{f.isMesh&&!e&&(e=f)}),!e)return;let t=e.geometry,n=t.attributes.position,s=t.index,r=s?s.count:n.count,a=f=>s?s.getX(f):f,o=Cs.map(()=>[]),l=Cs.map(()=>[1e9,1e9,1e9]),c=Cs.map(()=>[-1e9,-1e9,-1e9]);for(let f=0;f+2<r;f+=3){let d=[a(f),a(f+1),a(f+2)],p=[0,1,2].map(g=>d.reduce((m,v)=>m+n.getComponent(v,g),0)/3),b=q2(p[0],p[1],p[2]);o[b].push(...d);for(let g of d)for(let m=0;m<3;m++){let v=n.getComponent(g,m);v<l[b][m]&&(l[b][m]=v),v>c[b][m]&&(c[b][m]=v)}}let h=new it;h.name="cannon:build",h.visible=!1,h.position.copy(e.position),h.quaternion.copy(e.quaternion),h.scale.copy(e.scale),e.parent.add(h),e.name="cannon:whole";let u=Cs.map((f,d)=>{let p=new dt;for(let[v,_]of Object.entries(t.attributes))p.setAttribute(v,_);p.setIndex(o[d]);let b=o[d].length?[0,1,2].map(v=>(l[d][v]+c[d][v])/2):[0,0,0],g=new ue(p,e.material);g.name="cannon:part",g.position.set(-b[0],-b[1],-b[2]),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1;let m=new Rt;return m.name="cannon:"+f,m.userData.mid=b,m.add(g),m});Cs.forEach((f,d)=>{let p=Cs.indexOf(W2[f]),b=u[d],g=b.userData.mid,m=p>=0?u[p].userData.mid:[0,0,0];b.userData.rest=[g[0]-m[0],g[1]-m[1],g[2]-m[2]],(p>=0?u[p]:h).add(b)})}function j2(i,e){let t=i.cannon;if(!t){let s=r=>{let a=null;return i.root.traverse(o=>{o.name===r&&!a&&(a=o)}),a};t=i.cannon={whole:s("cannon:whole"),build:s("cannon:build"),parts:Cs.map(r=>s("cannon:"+r))}}if(!t.whole||!t.build)return;let n=Array.isArray(e.build);t.whole.visible=!n,t.build.visible=n,n&&t.parts.forEach((s,r)=>{if(!s)return;let a=e.build[r]||[],o=s.userData.rest;s.position.set(o[0]+(a[0]||0),o[1]+(a[1]||0),o[2]+(a[2]||0)),s.rotation.set(0,-(a[3]||0),0),s.children[0].userData.lk=a[4]==null?1:a[4]})}var Fb=9;function K2(i){let e=[];i.traverse(r=>{r.isMesh&&e.push(r)}),i.updateMatrixWorld(!0);let t=new pn().setFromObject(i),n=t.getCenter(new R),s=[];for(let r=0;r<Fb;r++){let a=1-2*(r+.5)/Fb,o=Math.sqrt(1-a*a),l=r*2.39996+.6*Math.sin(r*12.9898);s.push(new R(Math.cos(l)*o,a,Math.sin(l)*o).normalize())}for(let r of e){let a=r.geometry,o=a.attributes.position,l=a.index,c=l?l.count:o.count,h=w=>l?l.getX(w):w,u=r.worldToLocal(n.clone()),f=new R,d=new R,p=new R,b=0;for(let w=0;w<o.count;w++)b=Math.max(b,f.fromBufferAttribute(o,w).distanceTo(u));let g=s.map(()=>[]),m=s.map(()=>new R);for(let w=0;w+2<c;w+=3){let S=[h(w),h(w+1),h(w+2)];d.set(0,0,0);for(let I of S)d.add(f.fromBufferAttribute(o,I));d.divideScalar(3),p.copy(d).sub(u).normalize();let y=0,M=-2;s.forEach((I,A)=>{let L=I.dot(p);L>M&&(M=L,y=A)}),g[y].push(...S),m[y].add(d)}let v=r.material,_=v.clone();_.side=Ot,_.onBeforeCompile=v.onBeforeCompile,_.customProgramCacheKey=v.customProgramCacheKey;let x=new it;x.name="bomb:burst",x.visible=!1,x.position.copy(r.position),x.quaternion.copy(r.quaternion),x.scale.copy(r.scale),r.parent.add(x),s.forEach((w,S)=>{if(!g[S].length)return;let y=new dt;for(let[N,F]of Object.entries(a.attributes))y.setAttribute(N,F);y.setIndex(g[S]);let M=m[S].divideScalar(g[S].length/3),I=new ue(y,_);I.name="bomb:piece",I.position.set(-M.x,-M.y,-M.z),I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1;let A=new Rt;A.name="bomb:bit",A.position.copy(M),A.add(I);let L=new R(w.z,.6,-w.x).normalize();A.userData={mid:[M.x,M.y,M.z],way:[w.x,w.y,w.z],rad:b,axis:[L.x,L.y,L.z],spin:2.2+1.6*(S*.618%1)},x.add(A)})}}var Y2=.065;function J2(i){let e=null,t=null;if(i.traverse(X=>{X.isMesh&&(X.geometry.attributes._shard?e=X:t=X)}),!e)return;let n=e.geometry,s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=n.attributes._shard,l=n.index,c=s.count,h=0;for(let X=0;X<c;X++)h=Math.max(h,Math.round(o.getX(X))+1);let u=[],f=[],d=[],p=[],b=new R,g=new R,m=(X,V,G,ne)=>(u.push(X.x,X.y,X.z),f.push(V.x,V.y,V.z),d.push(G[0],G[1]),p.push(ne),p.length-1);for(let X=0;X<c;X++)m(b.fromBufferAttribute(s,X),g.fromBufferAttribute(r,X),[a.getX(X),a.getY(X)],0);for(let X=0;X<c;X++)g.fromBufferAttribute(r,X),m(b.fromBufferAttribute(s,X).addScaledVector(g,-Y2),g.negate(),[a.getX(X),a.getY(X)],1);let v=new Map,_=[];for(let X=0;X<c;X++){let V=[o.getX(X),s.getX(X).toFixed(4),s.getY(X).toFixed(4),s.getZ(X).toFixed(4)].join();v.has(V)||v.set(V,X),_.push(v.get(V))}let x=Array.from({length:h},()=>[]),w=new Map;for(let X=0;X<l.count;X+=3){let V=[l.getX(X),l.getX(X+1),l.getX(X+2)],G=Math.round(o.getX(V[0]));x[G].push(...V);for(let ne=0;ne<3;ne++){let H=_[V[ne]],q=_[V[(ne+1)%3]],j=Math.min(H,q)+":"+Math.max(H,q);w.has(j)?w.set(j,null):w.set(j,[V[ne],V[(ne+1)%3],G])}}let S=[].concat(...x),y=new R,M=new R,I=new R;for(let X of x)for(let V=0,G=X.length;V<G;V+=3)X.push(X[V]+c,X[V+2]+c,X[V+1]+c);for(let X of w.values()){if(!X)continue;let[V,G,ne]=X;y.fromArray(u,V*3),M.fromArray(u,G*3),I.fromArray(u,(V+c)*3),g.copy(I).sub(y).cross(b.copy(M).sub(y)).normalize();let H=[V,G,G+c,V+c].map(q=>m(b.fromArray(u,q*3),g,[d[q*2],d[q*2+1]],.5));x[ne].push(H[0],H[2],H[1],H[0],H[3],H[2])}let A={position:new Je(new Float32Array(u),3),normal:new Je(new Float32Array(f),3),uv:new Je(new Float32Array(d),2),_in:new Je(new Float32Array(p),1)},L=X=>{let V=new dt;for(let[G,ne]of Object.entries(A))V.setAttribute(G,ne);return V.setIndex(X),V},N=(X,V,G)=>{let ne=new ue(L(G),e.material);return ne.name=V,ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,X.add(ne),ne},F=new Rt,E=new it;F.name="egg:body",E.name="egg:bits",E.visible=!1,N(F,"egg:whole",S),F.add(E),x.forEach((X,V)=>{let G=new R;for(let Y=0;Y<X.length;Y++)G.add(b.fromArray(u,X[Y]*3));G.divideScalar(X.length);let ne=new Rt,H=G.clone().normalize();ne.name="egg:bit",ne.position.copy(G),N(ne,"egg:piece",X).position.copy(G).negate();let q=Y=>{let ee=new Pt().setFromUnitVectors(H,qr.set(0,Y,0)),me=0;for(let Z of X)me=Math.min(me,b.fromArray(u,Z*3).sub(G).applyQuaternion(ee).y);return-me},j=0;for(let Y of X)j=Math.max(j,b.fromArray(u,Y*3).distanceTo(G));ne.userData={k:V,mid:G.toArray(),way:H.toArray(),dome:q(1),bowl:q(-1),r:j},E.add(ne)});let U=N(E,"egg:core",S);U.geometry=U.geometry.clone();{let X=U.geometry.attributes.position;for(let V=0;V<X.count;V++)X.setXYZ(V,X.getX(V)*.84,X.getY(V)*.84,X.getZ(V)*.84);U.geometry.attributes._in.array.fill(2)}U.castShadow=U.receiveShadow=!1;let K=X=>{let V=Math.sin(X),G=Math.cos(X),ne=0,H=0;for(let q=0;q<c;q++){let j=u[q*3+1]*G+u[q*3+2]*V;j<ne&&(ne=j,H=-u[q*3+1]*V+u[q*3+2]*G)}return[-ne,H]};F.userData={low:Array.from({length:33},(X,V)=>K(-V/32*Math.PI/2))};let z=e.parent;z.remove(e),z.add(F),t&&(t.name="egg:goo")}function Fu(i,e=!0){if(Di[i]){let o=Di[i].make(),l=new Rt;return ib(o),l.add(o),e&&yt.add(l),{name:i,hold:l,root:o,mats:[],seen:0,made:Di[i]}}let t=es[i];if(!t)return null;let n=Va(t.root),s=[];n.traverse(o=>{if(!o.isMesh)return;let l=o.material,c=l.clone();c.onBeforeCompile=l.onBeforeCompile,c.customProgramCacheKey=l.customProgramCacheKey,(l.userData.seam!==void 0||o.geometry.attributes._em)&&(c.userData={seam:{value:new Ge(0,0,0)}}),l.userData.fill&&(c.userData.fill={value:0}),l.userData.egg&&(c.userData.egg=fx()),l.userData.eat&&(c.userData.eat=Zg(),o.customDepthMaterial=Jg(c)),cu(c),o.material=c,s.push({m:c,o,color:c.color.clone(),emissive:c.emissive?c.emissive.clone():null,ei:c.emissiveIntensity==null?1:c.emissiveIntensity,tr:c.transparent,op:c.opacity})});let r=new Rt;r.add(n);let a={name:i,hold:r,root:n,mats:s,bones:null,seen:0,morph:null};return n.traverse(o=>{o.morphTargetDictionary&&!a.morph&&(a.morph=o)}),i==="crawler"&&(a.bones=Q2(n)),e&&yt.add(r),a}var ax=!1,Cu=-1e9,zp=[];function Nb(i){for(let e of i)yt.add(e.hold),e.hold.traverse(t=>{t.frustumCulled=!1});Ve.setScissorTest(!0),Ve.setScissor(0,0,1,1),Ve.setViewport(0,0,1,1),Ve.render(yt,$t),Ve.setScissorTest(!1),Ve.setViewport(0,0,Ve.domElement.width,Ve.domElement.height);for(let e of i)yt.remove(e.hold)}function Gl(i){return performance.now()-Cu>300?(Nb(i),Promise.resolve()):new Promise(e=>{let t=!1,n=()=>{t||(t=!0,Nb(i),e())};zp.push(n),setTimeout(n,300)})}var Z2=i=>new Promise(e=>setTimeout(e,i)),jp=[];async function Kp(i){let e=document.createElement("canvas");e.width=e.height=4;try{let t=Fu(i,!1);if(!t)return;jp.push(t);let n=t.root.userData||{};t.root.traverse(a=>{(a.name==="bomb:burst"||a.name==="egg:bits")&&(a.visible=!0)}),n.face?n.face.map=n.top.map=zl(e,null):n.top&&(n.top.map=zl(e,null));let s=new Set;t.hold.traverse(a=>{if(a.isMesh)for(let o of[].concat(a.material))s.add(o)});for(let a of s)for(let o of["map","emissiveMap","metalnessMap","roughnessMap","normalMap","bumpMap","aoMap","alphaMap"])a[o]&&a[o].isTexture&&Ve.initTexture(a[o]);let r=[...s].map(a=>a.transparent);for(let a of[!1,!0]){for(let o of s)o.transparent=a,o.needsUpdate=!0;await Ve.compileAsync(t.hold,$t,yt),await Gl([t]),await Z2(30)}if([...s].forEach((a,o)=>{a.transparent=r[o],a.needsUpdate=!0}),n.holo){let a=n.mesh;a.material=n.holo,await Ve.compileAsync(t.hold,$t,yt),await Gl([t]),a.material=n.solid}}catch{}}async function $2(){for(let i of[...Object.keys(es),...Object.keys(Di)])await Kp(i);try{for(let i of[zt.pool,zt.beams[0],zt.glows[0]])await Ve.compileAsync(i,$t,yt)}catch{}try{await Gl(jp)}catch{}jr&&await jr.warm(()=>Gl([])),ax=!0}function Q2(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t={};return i.traverse(n=>{if(!n.isBone)return;let s=n.parent.matrixWorld.clone().premultiply(e);t[n.name]={bone:n,rest:n.matrix.clone(),par:s,parInv:s.clone().invert()},n.matrixAutoUpdate=!1}),t}var Gp=new $e,Ub=new $e,eA=new Pt,qr=new R,tA=new un;function ox(i,e,t){let n=i[e];n&&(Gp.copy(qp).multiply(t).multiply(z2),Ub.copy(n.parInv).multiply(Gp).multiply(n.par),n.bone.matrix.copy(Ub).multiply(n.rest),n.bone.matrixWorldNeedsUpdate=!0)}var Yp=tb(),nA=Wg({time:Wl,setBone:ox,rig:()=>ql.crawler,ground:Yp});function iA(i,e,t){let n=i.root;if(e.track){let o=i.last;if(i.last={x:t.x,y:t.y},i.q=i.q||new Pt,o){let l=t.x-o.x,c=t.y-o.y,h=Math.hypot(l,c);h>1e-6&&h<80&&i.q.premultiply(eA.setFromAxisAngle(new R(c/h,0,-l/h),h/(t.s||1)))}n.quaternion.copy(i.q)}else i.last=null,qr.set(Math.cos(e.dir||0),0,Math.sin(e.dir||0)),n.quaternion.setFromAxisAngle(new R(0,1,0).cross(qr).normalize(),e.roll||0);let s=e.sq||0;if(s>0&&e.n){let o=Math.atan2(e.n[1],e.n[0]);i.squash=i.squash||new Rt,n.parent!==i.squash&&(i.hold.remove(n),i.squash.add(n),i.hold.add(i.squash)),i.squash.matrixAutoUpdate=!1;let l=new $e().makeRotationY(-o),c=new $e().makeRotationY(o);i.squash.matrix.copy(l).multiply(new $e().makeScale(1-.32*s,1+.16*s,1+.16*s)).multiply(c)}else i.squash&&i.squash.matrix.identity();let r=i.bits;r||(r=i.bits={whole:[],burst:[],bits:[],on:null},n.traverse(o=>{o.name==="bomb:burst"?r.burst.push(o):o.name==="bomb:bit"?r.bits.push(o):o.isMesh&&o.name!=="bomb:piece"&&r.whole.push(o)}));let a=e.burst!=null;if(a!==r.on){r.on=a;for(let o of r.whole)o.visible=!a;for(let o of r.burst)o.visible=a}if(a)for(let o of r.bits){let l=o.userData,c=e.burst;o.position.set(l.mid[0]+l.way[0]*l.rad*c,l.mid[1]+l.way[1]*l.rad*c,l.mid[2]+l.way[2]*l.rad*c),o.quaternion.setFromAxisAngle(qr.set(l.axis[0],l.axis[1],l.axis[2]),c*l.spin),o.scale.setScalar(e.bits==null?1:Math.max(.001,e.bits))}}var lo=24,co=new R,Ob=new R,kb=new Pt,Ul=new Pt,Eu=new Pt,sA=new R,PC=new $e,Ol=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function rA(i,e){let t=i.egg;if(!t){let b=g=>{let m=null;return i.root.traverse(v=>{v.name==="egg:"+g&&!m&&(m=v)}),m};t=i.egg={body:b("body"),whole:b("whole"),core:b("core"),goo:b("goo"),pieces:b("bits")},t.bits=t.pieces.children.filter(g=>g.name==="egg:bit")}let n=e.out!=null,s=e.seed||0,r=e.lean||0,a=t.body.userData.low,o=Math.min(31.999,r/(Math.PI/2)*32),l=o|0,c=o-l,h=a[l][0]+(a[l+1][0]-a[l][0])*c,u=a[l][1]+(a[l+1][1]-a[l][1])*c,f=t.body.quaternion.setFromAxisAngle(co.set(1,0,0),-r).multiply(kb.setFromAxisAngle(co.set(0,1,0),e.spin||0));t.body.position.set(0,h-.05-1.9*(1-(e.rise==null?1:e.rise)),0);let d=e.rock;if(d&&(d[0]||d[1])&&(Ul.setFromEuler(tA.set(-d[0],0,-d[1])),t.body.position.sub(co.set(0,0,u)).applyQuaternion(Ul).add(co),f.premultiply(Ul)),t.whole.visible=!n&&!(e.gap>0),t.pieces.visible=!t.whole.visible,t.core.visible=!n,t.goo){let b=e.goo==null?1:e.goo;t.goo.visible=b>.01,t.goo.scale.set(b,Math.max(.01,b*b),b)}let p=sA.set(0,.62,.78).normalize().applyQuaternion(Eu.copy(f).invert());for(let b of t.bits){let g=b.userData,m=g.k,v=co.fromArray(g.way),_=e.gap>0?Math.min(1,Math.max(0,((e.crack||0)-1.25*v.distanceTo(p)+.5)/.5))*e.gap:0;if(b.position.fromArray(g.mid).addScaledVector(v,_*(.1+.07*Ol(m,s+1))),b.quaternion.setFromAxisAngle(Ob.set(v.z,.3,-v.x).normalize(),_*.22*(Ol(m,s+2)-.5)),b.scale.setScalar(1),!n)continue;let x=e.out,w=co.fromArray(g.way).applyQuaternion(f),S=g.r>.62?.55:1,y=Ol(m,s+3),M=Ol(m,s+4),I=Ol(m,s+5),A=Math.hypot(w.x,w.z)||1,L=Math.atan2(w.x,w.z)+(I-.5)*.7,N=S*(1.5+1.1*y)*(.65+.35*A),F=(2.4+2.2*Math.max(0,w.y)+2*M)*S,E=Ob.copy(b.position).applyQuaternion(f).add(t.body.position),U=M<.36,K=U?g.bowl:g.dome,z=(F+Math.sqrt(F*F+2*lo*Math.max(.01,E.y-K)))/lo,X=.26*(lo*z-F),V=2*X/lo,G=x-z,ne=G<0?E.y+F*x-lo/2*x*x:G<V?K+X*G-lo/2*G*G:K,H=N*(1-Math.exp(-8*Math.min(x,z+V)))/(1-Math.exp(-8*(z+V))),q=kb.copy(f).multiply(b.quaternion),j=Ul.setFromAxisAngle(qr.set(Math.cos(L),.35*(y-.5),-Math.sin(L)).normalize(),Math.min(x,z)*(5+7*I)*S).multiply(q),Y=Eu.setFromUnitVectors(w,qr.set(0,U?-1:1,0)).multiply(q),ee=Math.min(1,Math.max(0,(x-.55*z)/(.45*z+.1))),me=ee*ee*(3-2*ee);if(b.quaternion.copy(j).slerp(Y,me),G>0){let W=.3*Math.exp(-G*6)*Math.sin(G*26+y*6);b.quaternion.premultiply(Ul.setFromAxisAngle(qr.set(Math.cos(L+1),0,-Math.sin(L+1)),W))}let Z=e.melt?Math.min(1,Math.max(0,e.melt*1.35-.35*y)):0;b.position.set(E.x+Math.sin(L)*H,ne-Z*(K*1.6+.12),E.z+Math.cos(L)*H),b.scale.setScalar((1-.16*Math.min(1,x/.3))*(1-.35*Z)),g.at=[b.position.x,b.position.y,b.position.z,x>z?1:0,Z],b.position.sub(t.body.position).applyQuaternion(Eu.copy(f).invert()),b.quaternion.premultiply(Eu)}for(let b of i.mats){let g=b.m.userData.egg;g&&(g.uEgg.value.set(e.glow||0,e.crack||0,e.flash||0,e.emb||0),g.uEgg2.value.set(n?1:0,e.cool||0,s,e.gap||0),g.uFrom.value.copy(p))}}function aA(i){let e=ai.get(i);return!e||!e.egg||!e.egg.pieces.visible?null:(e.hold.updateMatrixWorld(!0),e.egg.bits.map(t=>{let n=t.userData.at;return t.getWorldPosition(ri),[ri.x,ri.z,ri.y,n?n[3]:0,n?n[4]:0]}))}function oA(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.fist]=e.fist||0,s[n.spread]=e.spread||0,s[n.wig_s]=e.ws||0,s[n.wig_c]=e.wc||0}function lA(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.gape]=e.gape||0,s[n.gulp]=e.gulp||0}var Iu={crawler:nA,bomb:iA,hand:oA,cannon:j2,egg:rA,frog:lA},Dp={};function Ru(i){if(Dp[i])return Dp[i];let e=256,t=()=>{let b=document.createElement("canvas");return b.width=b.height=e,b},n=t(),s=t(),r=t(),a=n.getContext("2d"),o=s.getContext("2d"),l=r.getContext("2d"),c=e/2,h=i.length*7.31,u=()=>(h=(h*9301+49297)%233280)/233280,f=(b,g)=>{let m=Math.round(g*255);b.fillStyle=`rgb(${m},${m},${m})`},d=(b,g,m,v)=>{b.strokeStyle=v,b.lineWidth=m,b.beginPath(),b.arc(c,c,g,0,Math.PI*2),b.stroke()};if(i==="sockTop"||i==="capUnder"){let b=i==="sockTop"?[.62,.64,.67]:[.42,.45,.5];a.fillStyle=`rgb(${b.map(v=>Math.round(v*255)).join(",")})`,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.45),l.fillRect(0,0,e,e);for(let v=4;v<c;v+=1.6){let _=u();d(a,v,1.2,`rgba(${_>.5?"255,255,255":"20,24,30"},${.05+.08*u()})`),d(l,v,1.2,`rgba(${_>.5?"0,0,0":"255,255,255"},${.12*u()})`)}if(i==="sockTop"){let v=e*.235,_=a.createRadialGradient(c,c,0,c,c,v);_.addColorStop(0,"#050506"),_.addColorStop(.75,"#101114"),_.addColorStop(1,"#2b2e33"),a.fillStyle=_,a.beginPath(),a.arc(c,c,v,0,Math.PI*2),a.fill(),d(a,v+3,3,"rgba(235,240,245,.85)"),d(a,v+6,1.5,"rgba(20,22,26,.6)"),f(o,.15),o.beginPath(),o.arc(c,c,v,0,Math.PI*2),o.fill(),d(o,v+3,3,"rgb(200,200,200)"),f(l,.9),l.beginPath(),l.arc(c,c,v,0,Math.PI*2),l.fill(),d(l,v+3,3,"rgb(40,40,40)"),d(a,c*.86,4,"rgba(18,20,24,.45)"),d(o,c*.86,4,"rgb(70,70,70)")}else{for(let[v,_]of[[c*.92,7],[c*.55,6]])d(a,v,_,"rgba(255,255,255,.22)"),d(a,v+_*.6,2,"rgba(10,12,16,.45)"),d(o,v,_,"rgb(225,225,225)"),d(l,v,_,"rgb(70,70,70)");for(let v=0;v<4;v++){let _=v*Math.PI/2+Math.PI/4,x=Math.cos(_),w=Math.sin(_);for(let[S,y,M]of[[a,"rgba(255,255,255,.2)",9],[o,"rgb(225,225,225)",9],[l,"rgb(70,70,70)",9],[a,"rgba(10,12,16,.35)",2]])S.strokeStyle=y,S.lineWidth=M,S.lineCap="round",S.beginPath(),S.moveTo(c+x*c*.18,c+w*c*.18),S.lineTo(c+x*c*.88,c+w*c*.88),S.stroke()}for(let[v,_]of[[a,"rgba(255,255,255,.28)"],[o,"rgb(235,235,235)"],[l,"rgb(60,60,60)"]])v.fillStyle=_,v.beginPath(),v.arc(c,c,c*.2,0,Math.PI*2),v.fill();for(let v=0;v<4;v++){let _=v*Math.PI/2,x=a.createRadialGradient(c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,0,c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,c*.4);x.addColorStop(0,"rgba(60,48,36,.22)"),x.addColorStop(1,"rgba(60,48,36,0)"),a.fillStyle=x,a.fillRect(0,0,e,e)}}let g=i==="sockTop"?0:12,m=c*.8;for(let v=0;v<g;v++){let _=v/g*Math.PI*2,x=c+Math.cos(_)*m,w=c+Math.sin(_)*m,S=a.createRadialGradient(x-1.5,w-1.5,0,x,w,5);S.addColorStop(0,"#f4f6f8"),S.addColorStop(.6,"#9aa1a9"),S.addColorStop(1,"#3a3f45"),a.fillStyle=S,a.beginPath(),a.arc(x,w,5,0,Math.PI*2),a.fill(),f(o,.95),o.beginPath(),o.arc(x,w,5,0,Math.PI*2),o.fill(),f(l,.25),l.beginPath(),l.arc(x,w,5,0,Math.PI*2),l.fill()}for(let v=0;v<18;v++){let _=c*(.3+.62*u()),x=u()*6.28,w=.15+.4*u();a.strokeStyle=`rgba(255,255,255,${.08+.12*u()})`,a.lineWidth=1,a.beginPath(),a.arc(c,c,_,x,x+w),a.stroke()}}else if(i==="sockSide"){let b=a.createLinearGradient(0,0,0,e);b.addColorStop(0,"#9aa0a7"),b.addColorStop(.12,"#e8ecef"),b.addColorStop(.2,"#6d737a"),b.addColorStop(1,"#3c4147"),a.fillStyle=b,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.4),l.fillRect(0,0,e,e);for(let g=0;g<e;g+=4)a.fillStyle="rgba(255,255,255,.16)",a.fillRect(g,e*.22,1.5,e*.7),a.fillStyle="rgba(0,0,0,.22)",a.fillRect(g+2,e*.22,1.5,e*.7),f(o,.85),o.fillRect(g,e*.22,2,e*.7),f(o,.2),o.fillRect(g+2,e*.22,2,e*.7);a.fillStyle="rgba(20,22,26,.5)",a.fillRect(0,e*.92,e,e*.08),f(o,.3),o.fillRect(0,e*.92,e,e*.08)}else{a.fillStyle="#b9b6b1",a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.85),l.fillRect(0,0,e,e);let b=e*.3,g=a.createLinearGradient(0,0,0,b);g.addColorStop(0,"#ffffff"),g.addColorStop(1,"#dcdde3"),a.fillStyle=g,a.fillRect(0,0,e,b),f(l,.2),l.fillRect(0,0,e,b),f(o,.62),o.fillRect(0,0,e,b),a.fillStyle="#8d8a85",a.fillRect(0,b,e,e*.05),f(o,.3),o.fillRect(0,b,e,e*.05);for(let m=0;m<520;m++){let v=u()*e,_=b+e*.06+u()*(e-b-e*.06),x=1+u()*3.2,w=u();a.fillStyle=w>.55?`rgba(225,222,216,${.5+.4*u()})`:`rgba(96,92,86,${.4+.4*u()})`,a.beginPath(),a.ellipse(v,_,x,x*(.6+.4*u()),u()*3,0,Math.PI*2),a.fill(),f(o,w>.55?.7:.35),o.beginPath(),o.arc(v,_,x*.9,0,Math.PI*2),o.fill()}}let p=(b,g)=>{let m=new rn(b);return m.colorSpace=g?qe:Jt,m.anisotropy=4,m};return Dp[i]={map:p(n,!0),bump:p(s,!1),rough:p(r,!1)}}var Bb=20,zb=10;function Gb(i,e){let t=(i+1)*(e+1),n=new dt,s=[];n.setAttribute("position",new Je(new Float32Array(t*3),3)),n.setAttribute("normal",new Je(new Float32Array(t*3),3));for(let r=0;r<i;r++)for(let a=0;a<e;a++){let o=r*(e+1)+a,l=o+e+1;s.push(o,l,o+1,l,l+1,o+1)}return n.setIndex(s),n}var cA=[new R,new R,new R,new R],hA=new R,uA=new R,fA=new R,dA=new R,pA=new R,mA=new R;function Vb(i,e,t,n,s){let r=e.map((b,g)=>cA[g].set(b[0],b[2],b[1])),a=i.attributes.position.array,o=i.attributes.normal.array,l=(b,g)=>{let m=1-b;return g.set(0,0,0).addScaledVector(r[0],m*m*m).addScaledVector(r[1],3*m*m*b).addScaledVector(r[2],3*m*b*b).addScaledVector(r[3],b*b*b)},c=hA,h=uA,u=fA,f=dA,d=pA,p=mA;for(let b=0;b<=t;b++){let g=b/t;l(g,c),l(Math.min(1,g+.01),h),u.subVectors(h,c),g>=1&&(l(.99,h),u.subVectors(c,h)),u.lengthSq()<1e-12&&u.set(0,0,-1),u.normalize(),p.set(0,1,0),Math.abs(u.y)>.9&&p.set(1,0,0),f.crossVectors(u,p).normalize(),d.crossVectors(f,u).normalize();let m=s(g);for(let v=0;v<=n;v++){let _=v/n*Math.PI*2,x=Math.cos(_),w=Math.sin(_),S=(b*(n+1)+v)*3,y=f.x*x+d.x*w,M=f.y*x+d.y*w,I=f.z*x+d.z*w;o[S]=y,o[S+1]=M,o[S+2]=I,a[S]=c.x+y*m,a[S+1]=c.y+M*m,a[S+2]=c.z+I*m}}i.attributes.position.needsUpdate=!0,i.attributes.normal.needsUpdate=!0}var Hb=18,Wb=10;function gA(){let i=new Xt({color:new Ge().setRGB(1,.36,.6,qe),roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.06,sheen:.5,sheenRoughness:.4,sheenColor:new Ge().setRGB(1,.7,.85,qe),envMapIntensity:1.2});return i.emissive.setRGB(.55,.08,.22,qe),i.emissiveIntensity=.22,i}var Di={tongue:{make(){let i=new it,e=gA(),t=new ue(Gb(Hb,Wb),e);t.name="tongue:body";let n=new ue(new Rn(1,18,12),e);n.name="tongue:tip";for(let s of[t,n])s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s);return i.userData={body:t,tip:n},i},pose(i,e){let t=i.root.userData,n=e.r||2,s=e.pts[3];Vb(t.body.geometry,e.pts,Hb,Wb,r=>n*(1+.25*r)),t.tip.position.set(s[0],s[2],s[1]),t.tip.scale.set(e.tip||n*1.5,(e.tip||n*1.5)*.85,e.tip||n*1.5)}},arm:{make(){let i=Gb(Bb,zb),e=new ue(i,$p(new lt({color:new Ge().setRGB(.97,.58,.12,qe)})));return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e},pose(i,e){Vb(i.root.geometry,e.pts,Bb,zb,t=>e.r*(1.12-.22*t))}},socket:{make(){let i=new it,e=Ru("sockTop"),t=Ru("sockSide"),n=(c,h,u)=>new lt(Object.assign({color:16777215,map:c.map,bumpMap:c.bump,bumpScale:1.2,roughnessMap:c.rough,metalness:.72,roughness:h},u)),s=new ue(new Ct(8.5,10,3.2,40),[n(t,1,{}),n(e,1,{}),new lt({color:2764081})]);s.position.y=1.6;let r=new ue(new mn(8.2,1.15,12,40),new lt({color:new Ge().setRGB(.86,.88,.9,qe),metalness:.95,roughness:.16}));r.rotation.x=Math.PI/2,r.position.y=3.2;let a=new ue(new mn(3.9,.55,8,32),new lt({color:new Ge().setRGB(.09,.09,.1,qe),roughness:.55,metalness:0}));a.rotation.x=Math.PI/2,a.position.y=3.25;let o=new lt({color:new Ge().setRGB(.78,.8,.83,qe),metalness:.9,roughness:.26}),l=new Ct(.62,.62,.55,6);for(let c of[s,r,a])c.castShadow=c.receiveShadow=!0,i.add(c);for(let c=0;c<6;c++){let h=c/6*Math.PI*2+.26,u=new ue(l,o);u.position.set(Math.cos(h)*5.75,3.42,Math.sin(h)*5.75),u.rotation.y=h,u.castShadow=!0,i.add(u)}return i}},cap:{make(){let i=Ru("capEdge"),e=Ru("capUnder"),t=new lt({map:i.map,bumpMap:i.bump,bumpScale:1,roughnessMap:i.rough,roughness:1,metalness:0}),n=new lt({roughness:.5}),s=new lt({map:e.map,bumpMap:e.bump,bumpScale:1.4,roughnessMap:e.rough,roughness:1,metalness:.65}),r=new ue(new Ct(10,10,2.4,32),[t,n,s]);return r.castShadow=r.receiveShadow=!0,r.userData={top:n},r},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(e.pitch||0,-(e.yaw||0),0,"YXZ"),i.hold.scale.setScalar(Math.max(.001,e.s==null?1:e.s));let t=i.root.userData;e.top&&i.topKey!==e.topKey&&(t.top.map=zl(e.top,t.top.map),t.top.needsUpdate=!0,i.topKey=e.topKey)}},well:{make(){let i=new rn(xA());i.colorSpace=qe,i.anisotropy=4;let e=new Xt({map:i,emissive:new Ge(.42,.14,.85),emissiveIntensity:0,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.03}),t=new ue(new Rn(10,48,32),e);t.castShadow=t.receiveShadow=!0;let n=new it;n.position.y=10,n.rotation.y=-Math.PI/2,n.add(t);let s=new it;return s.add(n),s.userData={glass:e,spin:n},s},pose(i,e){let t=Math.max(.001,e.s==null?1:e.s),n=i.root.userData;i.hold.position.set(e.x,e.z||0,e.y),i.hold.scale.setScalar(t),i.hold.rotation.set(0,0,0);let s=i.rl==null?e.roll||0:i.rl,r=(e.roll||0)-s;if(i.rl=e.roll||0,r>1e-4&&r<200){let a=e.ra||0;qb.set(Math.sin(a),0,-Math.cos(a)),n.spin.quaternion.premultiply(bA.setFromAxisAngle(qb,r/10))}n.glass.emissiveIntensity=.05*Math.max(0,(e.light==null?1:e.light)-.6)}}},bA=new Pt,qb=new R;function xA(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d"),s=512*.5,r=256/2,a=40;return n.fillStyle="#050407",n.fillRect(0,0,512,256),n.fillStyle="#f4f3f1",n.beginPath(),n.ellipse(s,r,a,a*1.02,0,0,Math.PI*2),n.fill(),n.fillStyle="#060508",n.font='900 62px Exo, "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("8",s,r+3),t}var kl=[1,.68,.08],Vp=300,lx=`uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`,vA=`varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,yA=lx+`uniform vec3 uCol;
varying vec3 vW; varying vec2 vUv;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 d = vW.xz - uS[i].xz; float r = length(d);
    float fade = 1.0 - smoothstep(${(Vp*.3).toFixed(1)}, ${Vp.toFixed(1)}, r);   // dimmer farther off, and nothing at all by its reach
    float fall = fade / (1.0 + r * r / 2600.0);
    float beam = sirenBeam(d, uDir[i]) * smoothstep(5.0, 22.0, r);   // (out from under the lamp)
    float near = exp(-r * r / 900.0);                                 // the lamp's own light round its foot, all ways
    e += uCol * (beam * fall * 1.6 + near * 0.55 + fall * 0.08);
  }
  e *= smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);   // (fading out where the floor meets the side walls)
  e = vec3(1.0) - exp(-1.5 * e * uK);
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.42) * 0.6);            // where it is strongest it burns toward white, as bright light does
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.72);              // (its colour tints the floor)
}`,_A=`varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`,MA=`uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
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
}`,wA=`varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`,SA=`uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`,AA=lx+`uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`,Fp={blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,blendSrcAlpha:kt,blendDstAlpha:fn},TA=()=>bx.replace("gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);",`float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)
  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);`);Di.gate={make(){let i=new it,e=new it,t=(b,g,m)=>new Ge().setRGB(b,g,m,qe),n={uS:{value:[new R,new R]},uDir:{value:[new Ue(1,0),new Ue(1,0)]},uCol:{value:new R(...kl)},uK:{value:0},uColL:{value:new R(...new Ge().setRGB(...kl,qe).toArray())}},s=b=>(b.onBeforeCompile=g=>{Object.assign(g.uniforms,{uS:n.uS,uDir:n.uDir,uK:n.uK,uColL:n.uColL}),g.fragmentShader=AA+g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);`)},b.customProgramCacheKey=()=>"gate|siren",b),r=s(new lt({roughness:.92})),a=s(new lt({roughness:.6}));a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2;let o=s(new lt({color:t(.42,.43,.46),roughness:.92})),l=new lt({color:t(.2,.2,.21),roughness:.8}),c=new ue(new Mt(1,1,1),[o,o,a,l,r,r]);c.name="body";let h=s(new lt({color:t(.3,.33,.36),metalness:.55,roughness:.38})),u=[0,1].map(()=>new ue(new Mt(1,1,1),h));for(let b of[c,...u])b.castShadow=b.receiveShadow=!0,e.add(b);let f=[0,1].map(()=>{let b=new it;b.scale.setScalar(2.3);let g=new ue(new Ct(3.4,3.8,2.2,20),h);g.position.y=1.1,g.castShadow=!0;let m=new gt({uniforms:{uCol:{value:new R(...kl)},uAim:{value:new Ue(1,0)},uK:{value:0}},vertexShader:_A,fragmentShader:MA}),v=new ue(new Rn(3.2,24,12,0,Math.PI*2,0,Math.PI/2),m);v.position.y=4.2;let _=new ue(new Ct(3.2,3.2,2,24,1,!0),m);_.position.y=3.2;let x=new Rt;x.position.y=4;let w=[0,1].map(()=>{let S=new Aa(1,1,24,1,!0);S.translate(0,-.5,0);let y=new gt(Object.assign({uniforms:{uCol:{value:new R(...kl)},uK:{value:0},uTime:em},vertexShader:gx,fragmentShader:TA(),transparent:!0,depthWrite:!1,side:Un},Fp)),M=new ue(S,y);return M.frustumCulled=!1,M.renderOrder=5,M.position.y=4,M});return b.add(g,_,v,x,...w),b.userData={domeM:m,heart:x,beams:w},e.add(b),b}),d=[0,1].map(()=>{let b=new ue(new wt(1,1),new gt(Object.assign({uniforms:{uCol:{value:new R(...kl)},uK:{value:0},uFace:{value:0}},vertexShader:wA,fragmentShader:SA,transparent:!0,depthWrite:!1},Fp)));return b.renderOrder=6,b.frustumCulled=!1,i.add(b),b}),p=new ue(new wt(1,1),new gt(Object.assign({uniforms:n,vertexShader:vA,fragmentShader:yA,transparent:!0,depthWrite:!1},Fp)));return p.rotation.x=-Math.PI/2,p.renderOrder=4,p.frustumCulled=!1,i.add(e,p),i.userData={body:c,posts:u,sirens:f,halos:d,pool:p,SU:n,lift:e,face:r,top:a,side:o,dark:l,steel:h},i},pose(i,e){let t=i.root.userData,n=e.h,s=e.up==null?1:e.up,r=e.siren||0,a=e.flash||0,o=r*(1+.8*a);i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(1),t.lift.position.y=(s-1)*n,t.body.scale.set(e.w,n*1.45,e.d),t.body.position.set(0,n-n*1.45/2,-e.d/2),i.faceKey!==e.faceKey&&(t.face.map=zl(e.face,t.face.map),t.face.needsUpdate=!i.faceKey,i.faceKey=e.faceKey),(!t.top.map||t.top.map.image!==e.top)&&(t.top.map=zl(e.top,null),t.top.needsUpdate=!0),fo.setFromMatrixPosition($t.matrixWorld),t.posts.forEach((l,c)=>{let h=(c?1:-1)*(e.w/2-16),u=n+4;l.scale.set(11,u*1.4,e.d+2),l.position.set(h,u-u*1.4/2,-e.d/2);let f=t.sirens[c],d=f.userData,p=(e.spin||0)+c*1.7;f.position.set(h,u,-e.d/2),f.visible=s>.05,d.domeM.uniforms.uK.value=o,d.domeM.uniforms.uAim.value.set(Math.cos(p),Math.sin(p)),d.beams.forEach((v,_)=>{let x=p+_*Math.PI,w=66,S=Math.tan(.22)*w;sr.set(Math.cos(x),-.16,Math.sin(x)).normalize(),v.quaternion.setFromUnitVectors(xx,sr),v.scale.set(S,w,S),v.material.uniforms.uK.value=1.3*o,v.visible=o>.01}),f.updateMatrixWorld(),Ps.setFromMatrixPosition(d.heart.matrixWorld),t.SU.uS.value[c].copy(Ps),t.SU.uDir.value[c].set(Math.cos(p),Math.sin(p));let b=t.halos[c],g=sr.copy(fo).sub(Ps).setY(0).normalize(),m=Math.abs(Math.cos(p)*g.x+Math.sin(p)*g.z);b.visible=o>.01&&f.visible,b.position.set(h,u+4*f.scale.y+t.lift.position.y,-e.d/2),b.scale.setScalar(96*(.9+.1*Math.min(1,o))),b.material.uniforms.uK.value=o,b.material.uniforms.uFace.value=Math.pow(m,8)}),t.pool.visible=o>.01,t.pool.scale.set(e.w+60,Vp*2+20,1),t.pool.position.set(0,.12,-e.d/2),t.SU.uK.value=o}};var ir=20,Bl=5;Di.dais={make(){let i=new it,e=(u,f,d)=>new Ge().setRGB(u,f,d,qe),t=new lt({color:e(.27,.3,.34),metalness:.6,roughness:.34}),n=new lt({color:e(.5,.54,.58),metalness:.45,roughness:.32}),s=new vt({color:16777215,toneMapped:!1}),r=new vt({color:16777215,toneMapped:!1,transparent:!0,opacity:.55}),a=new ue(new Ct(ir,ir+1.6,Bl-1.2,48),t);a.position.y=(Bl-1.2)/2;let o=new ue(new Ct(ir-.9,ir-.4,1.2,48),n);o.position.y=Bl-.6;let l=new ue(new mn(ir-.95,.62,8,72),s);l.rotation.x=Math.PI/2,l.position.y=Bl;let c=new ue(new mn(ir*.6,.36,6,56),r);c.rotation.x=Math.PI/2,c.position.y=Bl+.02;let h=[];for(let u=0;u<10;u++){let f=(u+.5)/10*Math.PI*2,d=new ue(new Rn(.9,10,6),s);d.position.set(Math.cos(f)*(ir+.95),1.6,Math.sin(f)*(ir+.95)),h.push(d)}for(let u of[a,o])u.castShadow=u.receiveShadow=!0,i.add(u);return i.add(l,c,...h),i.userData={glow:s,soft:r,steel:t,deck:n,made:{skirt:t.color.clone(),deck:n.color.clone(),sm:t.metalness,sr:t.roughness,dm:n.metalness,dr:n.roughness},fin:null},i},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.col||[1,1,1],s=e.flash||0,r=e.fin||null,a=r?r.id||JSON.stringify(r):"";if(t.fin!==a){t.fin=a;let o=t.made;r?(t.steel.color.setStyle(r.skirt,qe),t.deck.color.setStyle(r.deck,qe),t.steel.metalness=r.metal,t.steel.roughness=r.rough,t.deck.metalness=r.metal*.8,t.deck.roughness=r.rough):(t.steel.color.copy(o.skirt),t.deck.color.copy(o.deck),t.steel.metalness=o.sm,t.steel.roughness=o.sr,t.deck.metalness=o.dm,t.deck.roughness=o.dr)}t.glow.color.setRGB(n[0],n[1],n[2],qe).lerp(uo.setRGB(1,1,1),s*.7).multiplyScalar(1+s),t.soft.color.setRGB(n[0],n[1],n[2],qe),t.soft.opacity=.45+.5*s}};var EA=(i,e,t,n)=>`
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
}`,Jp=new $e().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),RA=5,Vt=null,Hp=!0;function CA(i){if(Vt)return!0;let e=i.verts,t=i.buf,n=i.off,s=i.q,r=new Int16Array(t,n.pos,e*3),a=new Float32Array(e*3);for(let u=0;u<e*3;u++)a[u]=s.c[u%3]+Math.max(-1,r[u]/32767)*s.h[u%3];let o=new dt;o.setAttribute("position",new Je(a,3)),o.setAttribute("aN",new Je(new Int8Array(t,n.nrm,e*3),3,!0)),o.setAttribute("aT",new Je(new Uint16Array(t,n.at,e*2),2,!0)),o.setAttribute("aG",new Je(new Int8Array(t,n.tan,e*3),3,!0)),o.setAttribute("aB",new Je(new Uint8Array(t,n.bone,e*4),4,!1)),o.setAttribute("aW",new Je(new Uint8Array(t,n.w,e*4),4,!0)),o.setAttribute("aU",new Je(new Int8Array(t,n.uv,e*2),2,!0)),o.setIndex(new Je(new Uint16Array(t,n.idx,i.tris*3),1)),o.computeBoundingSphere();let l=null;if(i.lite){let u=i.lite,f=u.pts.length;l=new dt,l.userData={shadow:[0,u.shadow*3],body:[u.shadow*3,u.tris*3]};for(let d in o.attributes){let p=o.attributes[d],b=p.itemSize,g=new p.array.constructor(f*b);for(let m=0;m<f;m++)for(let v=0,_=u.pts[m]*b;v<b;v++)g[m*b+v]=p.array[_+v];l.setAttribute(d,new Je(g,b,p.normalized))}l.setIndex(new Je(u.idx,1)),l.boundingSphere=o.boundingSphere,l.setDrawRange(...l.userData.body)}let c={};for(let u of["col","nrm","orm","env"]){let f=c[u]=new Wt(i.pics[u]);f.flipY=!1,f.colorSpace=Jt,f.magFilter=xt,f.minFilter=u==="env"?xt:dn,f.generateMipmaps=u!=="env",f.needsUpdate=!0}let h=u=>u.replace(/\bvarying /g,"centroid varying ");return Vt={g:o,lite:l,tex:c,fs:h(i.fs),skin:i.skin,rest:i.rest,vs:h(EA(i.skin,i.head,i.headBone,i.wave)),head:i.head||null,q:s},Di.bot=PA,Xr&&Kp("bot"),!0}var PA={make(){let i={uB:{value:new Float32Array(Vt.rest)},uCol:{value:Vt.tex.col},uNrm:{value:Vt.tex.nrm},uOrm:{value:Vt.tex.orm},uEnv:{value:Vt.tex.env},uSoft:{value:.2},uLit:{value:1},uKey:{value:new R},uKeyD:{value:new R(0,0,1)},uGlow:{value:.1},uTint:{value:new R},uTa:{value:0},uRim:{value:new R},uFlash:{value:0},uSuit:{value:new R(1,1,1)},uSa:{value:0},uFin:{value:0},uFab:Sn.fab,uT:{value:-1},uClock:{value:0},uGl:{value:new ot},uOut:{value:5.5},uTall:{value:1},uBl:{value:new Ue(1,0)}},e=new ue(Vt.lite||Vt.g,cx(i));e.matrixAutoUpdate=!1,e.matrix.copy(Jp),e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1,e.onBeforeShadow=(s,r,a,o,l)=>{l===Vt.lite&&l.setDrawRange(...l.userData.shadow)},e.onAfterShadow=(s,r,a,o,l)=>{l===Vt.lite&&l.setDrawRange(...l.userData.body)};let t=new Hs;t.onBeforeCompile=s=>{s.uniforms.uB=i.uB,s.vertexShader=`attribute vec3 aN;
${Vt.skin}
`+s.vertexShader.replace("#include <begin_vertex>",`
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`)},t.customProgramCacheKey=()=>"lf-bot-depth",e.customDepthMaterial=t;let n=new it;return n.add(e),n.userData={U:i,mesh:e,solid:e.material,holo:IA(i)},n},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,-(e.yaw||0),0),i.hold.scale.setScalar(e.s||1),Vt.lite&&(i.root.userData.mesh.geometry=!Hp||Ve.domElement.height/2*$t.projectionMatrix.elements[5]*(e.s||1)/wx.setFromMatrixPosition($t.matrixWorld).distanceTo(i.hold.position)>RA?Vt.g:Vt.lite);let t=i.root.userData.U,n=(u,f,d)=>{let p=f||d;u.value.set(p[0],p[1],p[2])};e.bones&&t.uB.value.set(e.bones),t.uGlow.value=e.glow==null?.1:e.glow,t.uFlash.value=e.flash||0,n(t.uTint,e.tint,[0,0,0]),t.uTa.value=e.tint?1:0,n(t.uRim,e.rim,[0,0,0]);let s=i.root.userData,r=e.suit&&e.suit.fin===4,a=r&&Sn.on&&e.burst||null,o=a?Sn.tex:Vt.tex;n(t.uSuit,e.suit&&e.suit.col,[1,1,1]),t.uSa.value=e.suit?1:0,t.uFin.value=!e.suit||r&&!a?0:e.suit.fin;let l=e.suit&&e.suit.fin===5&&e.burst||null,c=s.mesh,h=e.suit&&e.suit.fin===5?s.holo:s.solid;if(c.material!==h&&(c.material=h,c.castShadow=h===s.solid),l&&l.g?t.uGl.value.fromArray(l.g):t.uGl.value.set(0,0,0,0),t.uCol.value=o.col,t.uNrm.value=o.nrm,t.uOrm.value=o.orm,t.uT.value=a?a.t:l?l.t:-1,t.uClock.value=a?a.clock:l?l.clock:0,t.uTall.value=Ve.domElement.height,t.uBl.value.set(1,e.flash||0),a&&!s.worn&&i.root.add(...s.worn=Sn.put(i.root)),s.worn)for(let u of s.worn)u.visible=!!a}},cx=i=>new gt({uniforms:i,vertexShader:Vt.vs,fragmentShader:Vt.fs}),IA=i=>new gt({uniforms:i,vertexShader:Vt.vs,fragmentShader:Vt.fs,transparent:!0,side:Ot,depthWrite:!0,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,blendSrcAlpha:kt,blendDstAlpha:fn}),Sn={on:!1,fab:{value:null},tex:{},gear:null,spray:null,mat:null,put(i){let e=i.userData.U,t=Sn.tex,n=i.children[0],s=new ue(Sn.gear,cx({...e,uCol:{value:t.gcol},uNrm:{value:t.gnrm},uOrm:{value:t.gorm}})),r=new ds(Sn.spray,new gt({uniforms:e,...Sn.mat}));s.castShadow=!0,s.receiveShadow=!1,s.customDepthMaterial=n.customDepthMaterial,r.renderOrder=3;for(let a of[s,r])a.matrixAutoUpdate=!1,a.matrix.copy(Jp),a.frustumCulled=!1;return[s,r]}};async function LA(i){if(Sn.on||!Vt)return;for(let[n,s]of Object.entries(i.pics)){let r=new Wt(s);r.flipY=!1,r.colorSpace=Jt,r.magFilter=xt,r.minFilter=dn,r.generateMipmaps=!0,r.anisotropy=4,n==="fab"?(r.wrapS=r.wrapT=Tn,Sn.fab.value=r):Sn.tex[n]=r,r.needsUpdate=!0}let e=Vt.q,t=(n,s,r)=>{let a=new dt,o=n.n,l=n.stride,c=0;for(let[h,u]of s){let f=new Float32Array(o*u);for(let d=0;d<o;d++)for(let p=0;p<u;p++)f[d*u+p]=r&&h==="aP"?e.c[p]+n.buf[d*l+c+p]*e.h[p]:n.buf[d*l+c+p];c+=u,a.setAttribute(h==="aP"?"position":h,new Je(f,u))}return n.idx&&a.setIndex(new Je(n.idx,1)),a};Sn.gear=t(i.gear,i.gearAt,!0),Sn.spray=t(i.spray,i.sprayAt),Sn.mat={transparent:!0,depthWrite:!1,blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:fn,fragmentShader:i.fs,vertexShader:`attribute vec3 aN; uniform float uTall;
${Vt.skin}
${i.wave}
${i.vs}
void main() {
  vec3 p = position, n = aN; lfSkin(p, n); float size = lfDrop(position, p, n) * 1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  vS.z = size * length(modelViewMatrix[0].xyz) * projectionMatrix[1][1] * uTall / gl_Position.w; gl_PointSize = vS.z = size > 0.0 ? max(vS.z, 1.5) : 0.0; if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`};try{for(let s of[Sn.fab.value,...Object.values(Sn.tex)])Ve.initTexture(s);let n=Fu("bot",!1);n.root.add(...Sn.put(n.root)),n.hold.scale.setScalar(.001),jp.push(n),await Ve.compileAsync(n.hold,$t,yt),await Gl([n])}catch{}Sn.on=!0}var Xb={w:44,d:12.7,top:17,dj:12.85,deck:10.5,dz:-.35,pr:5.5},wn=(i,e,t)=>new Ge().setRGB(i,e,t,qe),Zp=(i,e,t)=>i.color.setRGB(e[0],e[1],e[2],qe).multiplyScalar(t);function hx(i){let t=document.createElement("canvas");t.width=t.height=128,i(t.getContext("2d"),128/2);let n=new rn(t);return n.colorSpace=qe,n}var jb=null,Kb=null;function DA(){return jb||(jb=hx((i,e)=>{i.fillStyle="#0c0c10",i.fillRect(0,0,e*2,e*2);for(let t=e*.38;t<e-1;t+=1.5)i.strokeStyle=`rgba(165,172,190,${.06+.1*Math.abs(Math.sin(t*.43))})`,i.lineWidth=.7,i.beginPath(),i.arc(e,e,t,0,Math.PI*2),i.stroke()}))}function Yb(){return Kb||(Kb=hx((i,e)=>{i.fillStyle="#fff",i.fillRect(0,0,e*2,e*2),i.fillStyle="#26262e",i.fillRect(e*.15,e*.82,e*1.7,e*.36),i.beginPath(),i.arc(e,e,e*.12,0,Math.PI*2),i.fill()}))}function ux(i,e,t){let n=e?e.id||JSON.stringify(e):"";if(i.fin!==n){if(i.fin=n,!i.made){i.made={};for(let[s,r]of Object.entries(t))r&&(i.made[s]={c:r.color.clone(),m:r.metalness,r:r.roughness})}for(let[s,r]of Object.entries(t)){if(!r)continue;let a=i.made[s];e&&e[s]?(r.color.setStyle(e[s],qe),r.metalness=s==="trim"?Math.max(.6,e.metal):e.metal,r.roughness=s==="trim"?Math.min(.32,e.rough):e.rough):(r.color.copy(a.c),r.metalness=a.m,r.roughness=a.r)}}}Di.djdesk={make(){let i=new it,e=Xb,t={recs:[],eq:[],led:[],neon:[]},n=new lt({color:wn(.1,.11,.14),metalness:.35,roughness:.42}),s=new lt({color:wn(.2,.22,.27),metalness:.55,roughness:.32}),r=new lt({color:wn(.74,.77,.81),metalness:.85,roughness:.26}),a=new lt({color:16777215,map:DA(),metalness:.25,roughness:.28}),o=new lt({color:16777215,map:Yb(),emissive:16777215,emissiveMap:Yb(),emissiveIntensity:.45,roughness:.4}),l=new vt({color:16777215,toneMapped:!1}),c=new vt({color:wn(.25,.95,1),toneMapped:!1}),h=(b,g,m,v,_)=>(b.position.set(g,m,v),_&&(b.castShadow=!0),b.receiveShadow=!0,i.add(b),b),u=e.top-1.4;h(new ue(new Mt(e.w,u,e.d),n),0,u/2,0,!0),h(new ue(new Mt(e.w+1.6,1.4,e.d+1.4),s),0,e.top-.7,0,!0),h(new ue(new Mt(e.w-3,.9,.5),l),0,u-1.4,e.d/2+.26),h(new ue(new Mt(e.w-3,.7,.5),c),0,1.6,e.d/2+.26);for(let b=0;b<7;b++){let g=new vt({color:new Ge().setHSL(.52+b/6*.36,1,.58,qe),toneMapped:!1}),m=h(new ue(new Mt(3,1,.5),g),(b-3)*5,4,e.d/2+.26);t.eq.push(m)}for(let b of[-1,1]){let g=b*e.deck,m=e.dz,v=e.top;h(new ue(new Mt(e.pr*2+2.6,1,e.pr*2+1.6),s),g,v+.5,m,!1),h(new ue(new Ct(e.pr,e.pr,1,40),r),g,v+1.5,m,!1);let _=new it;_.position.set(g,v+2,m);let x=new ue(new Ct(e.pr-.3,e.pr-.3,.4,40),a);x.position.y=.2,x.receiveShadow=!0;let w=new ue(new Ct(1.75,1.75,.46,24),o);w.position.y=.22,_.add(x,w),i.add(_),t.recs.push(_);let S=h(new ue(new Mt(.55,.5,e.pr*1.5),r),g+b*(e.pr+.4),v+2.6,m-.6,!1);S.rotation.y=b*.32,h(new ue(new Ct(.9,.9,1.4,12),r),g+b*(e.pr+.8),v+1.8,m-e.pr*.75,!1)}let f=h(new ue(new Mt(7.2,1.4,e.pr*2+.6),s),0,e.top+.7,e.dz,!1);f.receiveShadow=!0;let d=new lt({color:wn(.85,.87,.9),metalness:.6,roughness:.3});for(let b of[-2,2])for(let g of[-4,-2.2,-.4])h(new ue(new Ct(.62,.7,.9,10),d),b,e.top+1.85,e.dz+g,!1);for(let b of[-1.1,1.1])for(let g=0;g<5;g++){let m=new vt({color:g<3?wn(.3,1,.45):g<4?wn(1,.85,.2):wn(1,.25,.3),toneMapped:!1});t.led.push(h(new ue(new Mt(.75,.3,.6),m),b,e.top+1.5,e.dz+3.4-g*.85,!1))}t.fader=h(new ue(new Mt(1.8,.9,1),d),0,e.top+1.85,e.dz+4.6,!1),t.wings=[];for(let b of[-1,1]){let g=new it;g.position.x=b*e.w/2,g.visible=!1,i.add(g);let m=[[new Mt(1,u,e.d),n,u/2,0,!0],[new Mt(1,1.4,e.d+1.4),s,e.top-.7,0,!0],[new Mt(1,.9,.5),l,u-1.4,e.d/2+.26],[new Mt(1,.7,.5),c,1.6,e.d/2+.26]];for(let[v,_,x,w,S]of m){let y=new ue(v,_);y.position.set(b*.5,x,w),y.receiveShadow=!0,S&&(y.castShadow=!0),g.add(y)}t.wings.push(g)}{let b=new it;b.visible=!1,i.add(b),t.lap=b;let g=new lt({color:wn(.16,.17,.2),metalness:.7,roughness:.3}),m=new ue(new Mt(8,.5,5.6),g);m.position.set(0,e.top+.25,.3),b.add(m);let v=new it;v.position.set(0,e.top+.5,-2.4),v.rotation.x=-.32,b.add(v);let _=new ue(new Mt(8,5.4,.35),g);_.position.set(0,2.7,0),_.castShadow=!0,v.add(_);let x=new vt({color:wn(.04,.07,.16),toneMapped:!1}),w=new ue(new wt(7.2,4.6),x);w.position.set(0,2.75,.19),v.add(w),t.lapBars=[];for(let S=0;S<9;S++){let y=new vt({color:new Ge().setHSL(.5+S/8*.35,1,.6,qe),toneMapped:!1}),M=new ue(new wt(.55,1),y);M.position.set(-3.1+S*.775,1,.2),v.add(M),t.lapBars.push(M)}}let p=new lt({color:wn(.45,1,.2),emissive:wn(.35,1,.1),emissiveIntensity:.6,transparent:!0,opacity:.82,roughness:.08,metalness:0});return t.flask=h(new ue(new Ct(.9,3,5,16),p),-e.w/2+3.2,e.top+2.5,-3.2,!1),h(new ue(new Ct(.85,.9,2.4,12),p),-e.w/2+3.2,e.top+6.2,-3.2,!1),Object.assign(t,{neon:l,glass:p,body:n,plate:s,steel:r,fin:""}),i.userData=t,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0,s=e.e==null?.7:e.e,r=e.b||0,a=e.col||[1,.25,.8];ux(t,e.fin||null,{body:t.body,plate:t.plate,trim:t.steel}),t.recs.forEach((h,u)=>{h.rotation.y=-(e.sec||0)*3.49+(u?.9:0)+(u===1&&e.sc||0)}),t.eq.forEach((h,u)=>{let f=Math.max(.08,Math.min(1,s*(.62+.38*Math.sin(r*3.1+u*1.9))+n*.35-Math.abs(u-3)*.05));h.scale.y=1+f*9,h.position.y=2.4+h.scale.y/2});let o=Math.min(1,s*.75+n*.4);t.led.forEach((h,u)=>{h.visible=u%5<Math.round(o*5+(u>=5?-.4:0))}),t.fader.position.x=2.3*Math.sin(r*Math.PI/8),Zp(t.neon,a,.75+.8*n),t.glass.emissiveIntensity=.45+.6*n;let l=e.wing||0;for(let h of t.wings)h.visible=l>0,l>0&&(h.scale.x=l);t.lap.visible=l>=8,l>=8&&(t.lap.position.x=Xb.w/2+l*.55,t.lapBars.forEach((h,u)=>{let f=Math.max(.1,Math.min(1,s*(.55+.45*Math.sin(r*2.7+u*1.3))+n*.3));h.scale.y=.4+f*3.6,h.position.y=.5+h.scale.y/2}));let c=t.recs[0].children[1].material;c.color.setRGB(a[0],a[1],a[2],qe),c.emissive.setRGB(a[0],a[1],a[2],qe)}};Di.speaker={make(){let i=new it,e=24,t=42,n=16,s={},r=new lt({color:wn(.085,.09,.11),metalness:.2,roughness:.58}),a=new lt({color:wn(.04,.04,.05),roughness:.7}),o=new lt({color:wn(.17,.18,.21),metalness:.35,roughness:.38,side:Ot}),l=new lt({color:wn(.62,.65,.7),metalness:.85,roughness:.28}),c=new vt({color:16777215,toneMapped:!1}),h=new ue(new Mt(e,t,n),r);h.position.y=t/2,h.castShadow=h.receiveShadow=!0,i.add(h);let u=(p,b,g)=>{let m=new it;m.position.set(0,p,n/2);let v=new ue(new mn(b,b*.11,8,32),a);m.add(v);let _=new ue(new mn(b*1.13,b*.06,6,32),l);m.add(_);let x=new it,w=new ue(new Ct(b*.92,b*.3,b*.42,28,1,!0),o);w.rotation.x=Math.PI/2,w.position.z=-b*.21;let S=new ue(new Rn(b*.3,14,7,0,Math.PI*2,0,Math.PI/2),a);return S.rotation.x=Math.PI/2,S.position.z=-b*.42,x.add(w,S),m.add(x),i.add(m),g&&(s.pump=x),m};u(14,8.4,!0),u(33.5,3.4,!1),Object.assign(s,{ring:c,cab:r,trim:l,fin:""});let f=new ue(new mn(10.4,.45,6,40),c);f.position.set(0,14,n/2+.3),i.add(f);let d=new ue(new Mt(e-3,.7,.5),c);return d.position.set(0,t-2,n/2+.26),i.add(d),i.userData=s,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0;ux(t,e.fin||null,{body:t.cab,trim:t.trim}),t.pump.position.z=n*1.6,Zp(t.ring,e.col||[.25,.95,1],.35+1.25*n)}};var Np=new $e,FA=new $e,NA=new R,UA=new Pt,OA=new R,kA=new R(0,1,0);Di.phones={make(){let i=Vt&&Vt.head||{c:[.06,2.24,39.11],r:11.16},e=i.r+.7,t=new it,n=new it,s=new lt({color:wn(.07,.07,.09),metalness:.45,roughness:.3}),r=new lt({color:wn(.16,.16,.19),roughness:.8}),a=new vt({color:16777215,toneMapped:!1}),o=new ue(new mn(e,1.05,8,30,Math.PI),s);o.rotation.x=Math.PI/2,n.add(o);for(let l of[-1,1]){let c=new ue(new Ct(4.3,4.3,3.4,24),s);c.rotation.z=Math.PI/2,c.position.set(l*(e+1.2),0,-1.2);let h=new ue(new mn(3.3,1.1,8,20),r);h.rotation.y=Math.PI/2,h.position.set(l*(e-.6),0,-1.2);let u=new ue(new mn(2.9,.42,6,24),a);u.rotation.y=Math.PI/2,u.position.set(l*(e+2.95),0,-1.2);for(let f of[c,h,u])n.add(f);c.castShadow=!0}return n.position.set(i.c[0],i.c[1],i.c[2]),t.add(n),t.userData={ring:a},t},pose(i,e){Np.compose(NA.set(e.x,e.z||0,e.y),UA.setFromAxisAngle(kA,-(e.yaw||0)),OA.setScalar(e.s||1)).multiply(Jp),e.at&&Np.multiply(FA.fromArray(e.at)),i.hold.matrixAutoUpdate=!1,i.hold.matrix.copy(Np),i.hold.matrixWorldNeedsUpdate=!0,Zp(i.root.userData.ring,e.col||[1,.25,.8],.6+.9*(e.k||0))}};var Lu={crawler:[.55,.95,.12],bear:[.5,.88,1]};function Nu(i,e){let t=new Xt({vertexColors:i.vertexColors,map:i.map,color:i.color.clone(),roughness:i.roughness,metalness:i.metalness,emissive:i.emissive?i.emissive.clone():new Ge(0,0,0),emissiveMap:i.emissiveMap,normalMap:i.normalMap,side:i.side,name:i.name});return Object.assign(t,e)}function $p(i){let e=Nu(i,{roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,sheen:.6,sheenRoughness:.35});return e.color.multiply(new Ge(1,.72,.4)),e.sheenColor.setRGB(1,.62,.25,qe),e.emissive.setRGB(.95,.28,.02,qe),e.emissiveIntensity=.16,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`)},e.customProgramCacheKey=()=>"rubber",e}function BA(i){let e=Nu(i,{roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.15});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float _lip;
varying float vLip;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLip = _lip;`),t.fragmentShader=`varying float vLip;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.02, 0.07), clamp(vLip, 0.0, 1.0) * 0.92);`)},e.customProgramCacheKey=()=>"frogskin",e}var zA=4;function GA(i){let e=Nu(i,{roughness:.07,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.6,flatShading:!0,iridescence:.3,iridescenceIOR:1.3,iridescenceThicknessRange:[200,400]});return e.emissive.setRGB(.9,.95,1,qe),e.emissiveIntensity=.05,e.onBeforeCompile=t=>{t.uniforms.uTime=Wl,t.vertexShader=`varying vec3 vSalt;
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
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${zA.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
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
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`)},e.customProgramCacheKey=()=>"salt",e}function VA(i){let e=new Xt({map:i.map,normalMap:i.normalMap,normalScale:i.normalScale.clone(),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:i.roughness,metalness:i.metalness,emissiveMap:i.emissiveMap,emissive:new Ge(0,0,0),name:i.name,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.15});return e.emissiveMap&&(e.emissiveMap.colorSpace=Jt),e.userData.seam={value:new Ge(0,0,0)},e.userData.fill={value:0},e.onBeforeCompile=function(t){t.uniforms.uSeam=this.userData.seam,t.uniforms.uFill=this.userData.fill,t.fragmentShader=`uniform vec3 uSeam;
uniform float uFill;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`)},e.customProgramCacheKey=()=>"acid",e}var fx=()=>({uEgg:{value:new ot},uEgg2:{value:new ot},uFrom:{value:new R(0,1,0)}});function HA(i){let e=new Xt({map:i.map,normalMap:i.normalMap,normalScale:new Ue(.55,.55),roughness:.42,metalness:0,emissiveMap:i.emissiveMap,emissive:new Ge(0,0,0),name:i.name,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});e.emissiveMap&&(e.emissiveMap.colorSpace=Jt);for(let t of[e.map,e.normalMap,e.emissiveMap])t&&(t.wrapS=Tn);return e.userData.egg=fx(),e.onBeforeCompile=function(t){Object.assign(t.uniforms,this.userData.egg),t.uniforms.uTime=Wl,t.vertexShader=`attribute float _in;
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
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`)},e.customProgramCacheKey=()=>"eggshell",e}function WA(i){let e=Nu(i,{roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});return e.color.setRGB(.03,.26,.03),e.emissive.setRGB(.12,.5,.02),e.emissiveIntensity=.5,e}var Jb={},dx={value:3},px={value:new R(1,1,0)};function qA(i,[e,t,n]){let s=new vt({color:new Ge().setRGB(e,t,n,qe),side:jt});s.onBeforeCompile=a=>{a.uniforms.uEdge=dx,a.uniforms.uRes=px,a.vertexShader=`uniform float uEdge;
uniform vec3 uRes;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`)},s.customProgramCacheKey=()=>"edge";let r=new ue(i,s);return r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.name="edge",r}var Zb={hand:$p,star:GA,bear:i=>Object.assign(i,{roughness:.06,envMapIntensity:1.5}),crawler:VA,egg:i=>i.name==="goo"?WA(i):HA(i),ridge:Yg,frog:BA},IC=new R,LC=new R,DC=new R,XA=new R,FC=new $e;function jA(i){hu($t,i)}var KA=new R,YA=new R;function Qp(i){let e=qt.lamp.value,t=XA.set(i.x+i.w/2,0,i.y+i.h/2),n=KA.copy(t).sub(e).normalize(),s=0;for(let r of[i.x,i.x+i.w])for(let a of[i.y,i.y+i.h])for(let o of[0,60])s=Math.max(s,n.angleTo(YA.set(r,o,a).sub(e)));ht.position.copy(e),ht.target.position.copy(t),ht.angle=Math.min(1.45,s+.04),ht.target.updateMatrixWorld(),ht.updateMatrixWorld()}var $b=new Map;function JA(i){let e=$b.get(i);e||(e=new Wt(i),e.flipY=!1,e.colorSpace=Jt,e.minFilter=e.magFilter=xt,e.generateMipmaps=!1,e.wrapS=e.wrapT=on,e.needsUpdate=!0,Ve&&Ve.initTexture(e),$b.set(i,e)),qt.mask.value=e}var Li=4,mx=8,Up={blending:gn,blendEquation:Yt,blendSrc:kt,blendDst:kt,blendSrcAlpha:Rr,blendDstAlpha:kt},em={value:0},Ii={uPos:{value:[]},uDir:{value:[]},uCol:{value:[]},uCos:{value:[]},uFlash:{value:0}};for(let i=0;i<Li;i++)Ii.uPos.value.push(new R),Ii.uDir.value.push(new R(0,-1,0)),Ii.uCol.value.push(new R),Ii.uCos.value.push(new Ue(.99,1));var zt={spots:[],beams:[],pool:null,glows:[],on:!1},Vl=Ka.sun.k,Hl=Ka.hemi.k,ZA=`varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,$A=`uniform vec3 uPos[${Li}]; uniform vec3 uDir[${Li}]; uniform vec3 uCol[${Li}]; uniform vec2 uCos[${Li}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${Li}; i++) {
    vec3 l = uPos[i] - vW; l /= length(l);
    float s = smoothstep(uCos[i].x, uCos[i].y, dot(-l, uDir[i]));   // inside its cone, softening toward its edge
    e += uCol[i] * (s * sqrt(s)) * max(l.y, 0.0);                   // brightest where the floor faces the lamp
  }
  e = vec3(1.0) - exp(-1.3 * e);                                      // light on light adds up, but never past white
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.38) * 0.35);           // where it's strongest it burns a little toward white
  e += uFlash * vec3(0.86, 0.9, 1.0);
  gl_FragColor = vec4(e, 0.0);
}`,gx=`varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
void main() {
  vT = -position.y;                   // 0 at the lamp, 1 at the cone's far end
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 v = viewMatrix * w; vV = v.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * v;
}`,bx=`uniform vec3 uCol; uniform float uK; uniform float uTime;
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
}`;function Qb(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";let n=t.createRadialGradient(64,64,0,64,64,64);if([[0,255],[.06,235],[.16,120],[.32,44],[.6,10],[1,0]].forEach(([r,a])=>n.addColorStop(r,`rgb(${a},${a},${a})`)),t.fillStyle=n,t.fillRect(0,0,128,128),i){t.save(),t.translate(64,64),t.scale(1,.05);let r=t.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,"rgb(130,130,130)"),r.addColorStop(.5,"rgb(30,30,30)"),r.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128),t.restore()}let s=new rn(e);return s.colorSpace=Jt,s.minFilter=s.magFilter=xt,s.generateMipmaps=!1,s}function QA(){let i=Qb(!0),e=Qb(!1);for(let t=0;t<Li;t++){let n=new Si(16777215,0,0,.2,.5,0);yt.add(n,n.target),zt.spots.push(n);let s=new Aa(1,1,32,1,!0);s.translate(0,-.5,0);let r=new gt(Object.assign({uniforms:{uCol:{value:new R},uK:{value:0},uTime:em},vertexShader:gx,fragmentShader:bx,transparent:!0,depthWrite:!1,side:Un},Up)),a=new ue(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=5,yt.add(a),zt.beams.push(a)}zt.pool=new ue(new wt(1,1),new gt(Object.assign({uniforms:Ii,vertexShader:ZA,fragmentShader:$A,transparent:!0,depthWrite:!1},Up))),zt.pool.rotation.x=-Math.PI/2,zt.pool.visible=!1,zt.pool.renderOrder=4,zt.pool.frustumCulled=!1,yt.add(zt.pool);for(let t=0;t<mx;t++){let n=new Vo(new _a(Object.assign({map:t<Li?i:e,transparent:!0,depthWrite:!1,depthTest:t<Li,toneMapped:!1},Up)));n.visible=!1,n.renderOrder=6,n.frustumCulled=!1,yt.add(n),zt.glows.push(n)}}var fo=new R,Ps=new R,sr=new R,xx=new R(0,-1,0);function eT(i,e){if(!i){if(!zt.on)return;zt.on=!1,zt.pool.visible=!1;for(let n of zt.beams)n.visible=!1;for(let n of zt.glows)n.visible=!1;for(let n of zt.spots)n.intensity=0;ht.intensity=Vl,Xn.intensity=Hl,Ii.uFlash.value=0;return}zt.on=!0,em.value=performance.now()/1e3%600,fo.setFromMatrixPosition($t.matrixWorld),zt.pool.visible=!0,zt.pool.scale.set(e.w,e.h,1),zt.pool.position.set(e.x+e.w/2,.1,e.y+e.h/2);let t=1-i.Z/fo.y;i.spots.forEach((n,s)=>{let r=zt.spots[s],a=zt.beams[s],o=zt.glows[s],[l,c,h]=n.col;Ps.set(n.x,0,n.y).sub(fo).multiplyScalar(t).add(fo),r.position.copy(Ps),r.target.position.set(n.ax,0,n.ay),r.angle=n.ang,r.penumbra=.5,r.color.setRGB(l,c,h,qe),r.intensity=n.k*i.model,r.updateMatrixWorld(),r.target.updateMatrixWorld(),sr.copy(r.target.position).sub(Ps);let u=sr.length();sr.divideScalar(u),Ii.uPos.value[s].copy(Ps),Ii.uDir.value[s].copy(sr),Ii.uCos.value[s].set(Math.cos(n.ang),Math.cos(n.ang*.62)),Ii.uCol.value[s].set(l,c,h).multiplyScalar(n.k*i.pool);let f=u*1.6,d=Math.tan(n.ang)*f;a.visible=n.k>.01,a.position.copy(Ps),a.quaternion.setFromUnitVectors(xx,sr),a.scale.set(d,f,d),a.material.uniforms.uCol.value.set(l,c,h),a.material.uniforms.uK.value=n.k*i.haze,o.visible=n.k>.01,o.position.copy(Ps),o.scale.setScalar(i.flare*(.55+.6*n.k)),o.material.color.setRGB(.55+.45*l,.55+.45*c,.55+.45*h).multiplyScalar(Math.min(1,.25+.75*n.k))});for(let n=Li;n<mx;n++){let s=i.glows&&i.glows[n-Li],r=zt.glows[n];r.visible=!!s&&s.k>.01,r.visible&&(r.position.set(s.x,s.z||1,s.y),r.scale.setScalar(s.r),r.material.color.setRGB(s.col[0],s.col[1],s.col[2]).multiplyScalar(s.k))}Ii.uFlash.value=i.flash*.2,ht.intensity=Vl*i.sun,Xn.intensity=Hl*i.sun+i.flash*.9}async function vx(i,e={}){if(!Ve||!st)throw new Error("the 3D arena has not started");let t=window.LFArenaKit,n=t?t.QUALITY[e.quality||t.quality()]:null;Bp=null;try{await st.set(i,{W:e.W||400,H:e.H||st.H,quality:n,assets:window.LFArenaAssets&&LFArenaAssets.assets||{}})}catch(r){throw Bp=String(r&&r.message||r),nm(),r}let s=Qs({hemi:Xn,sun:ht,scene:yt,renderer:Ve,LIT:qt},i.lighting,Ka);Vl=s.sun,Hl=s.hemi,po.copy(Xn.color),mo.copy(ht.color),st.group.visible=!0,st.bake.visible=!1,oi=!0;try{st.live.traverse(r=>{r.frustumCulled=!1}),await Ve.compileAsync(st.group,$t,yt),st.live.traverse(r=>{r.frustumCulled=!r.isPoints&&r.name!=="pools"&&!(r.parent&&r.parent.userData.asset)})}catch{}e.W&&e.H&&(qt.board.value.set(e.W,e.H),Qp(im(e.W,e.H)));try{tm()}catch{}return sm()}var li={map:{value:null},mat:{value:new $e},on:{value:0},size:{value:new Ue(2048,2048)}},ho=null,ex=-1,Ds=[],Wp=new Float32Array(7),tT=`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`,nT=`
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
`,tx=new WeakSet;function iT(i){if(!i||!i.isMeshStandardMaterial||tx.has(i))return i;tx.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfRS:li.map,uLfRSM:li.mat,uLfRSOn:li.on,uLfRSSize:li.size}),n.vertexShader=`uniform mat4 uLfRSM; varying vec4 vLfS;
`+n.vertexShader.replace("#include <shadowmap_vertex>",tT+"#include <shadowmap_vertex>"),n.fragmentShader=nT+n.fragmentShader.replace("#include <lights_fragment_begin>",`float lfRS = lfRoomShadow();
`+ft.lights_fragment_begin.replace("? getShadow( spotShadowMap[ i ]","? lfRS * getShadow( spotShadowMap[ i ]"))},i.customProgramCacheKey=()=>t+"|roomshade",i}var sT={[Un]:jt,[jt]:Un,[Ot]:Ot},Op={};function nx(i,e){let t=i.side+"|"+i.shadowSide+"|"+e;return Op[t]||(Op[t]=e?new vt({colorWrite:!1,side:i.shadowSide!=null?i.shadowSide:sT[i.side]}):Object.assign(new vt({colorWrite:!1,depthWrite:!1,side:i.side}),{shadowSide:i.shadowSide})),Op[t]}function rT(){st.version!==ex&&(ex=st.version,Ds=[],Wp.fill(NaN),st.live.traverse(i=>{if(!(!i.isMesh||!i.castShadow)){for(let e=i;e;e=e.parent)if(e.userData.moves)return;Ds.push(i),i.castShadow=!1}}))}function yx(i,e,t){let n=[],s=[];for(let a of yt.children)a!==st.group&&a!==t&&!a.isLight&&a!==ht.target&&a.visible&&(n.push(a),a.visible=!1);st.bake.visible&&(n.push(st.bake),st.bake.visible=!1);let r=new Set(Ds);st.live.traverse(a=>{(a.isMesh||a.isPoints||a.isSprite)&&a.visible&&!r.has(a)&&(n.push(a),a.visible=!1)});for(let a of Ds)s.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(o=>nx(o,e)):nx(a.material,e);try{i()}finally{for(let a of n)a.visible=!0;for(let[a,o]of s)a.material=o}}function tm(){if(rT(),!Ds.length||!ht.castShadow){li.on.value=0;return}ht.shadow.updateMatrices(ht);let i=ht.position,e=ht.target.position,t=[i.x,i.y,i.z,e.x,e.y,e.z,ht.angle];if(t.every((o,l)=>Math.abs(o-Wp[l])<.001))return;Wp.set(t);let n=ht.shadow.mapSize.x;if(!ho||ho.width!==n){ho&&ho.dispose();let o=new fi(n,n,Jn);o.format=Mi,o.compareFunction=_l,o.minFilter=o.magFilter=xt,ho=new hn(n,n,{depthTexture:o}),li.map.value=o,li.size.value.set(n,n)}li.mat.value.copy(ht.shadow.matrix);let s=Ve.getRenderTarget(),r=Ve.shadowMap.autoUpdate,a=st.live.visible;Ve.shadowMap.autoUpdate=!1,st.live.visible=!0,Ls(!1);try{yx(()=>{Ve.setRenderTarget(ho),Ve.clear(),Ve.render(yt,ht.shadow.camera)},!0)}finally{Ve.setRenderTarget(s),Ve.shadowMap.autoUpdate=r,st.live.visible=a}li.on.value=1}var ct={tex:null,rt:null,mesh:null,key:new Float64Array(40).fill(NaN),prev:new Float64Array(40).fill(NaN),cur:new Float64Array(40),on:!1,n:0,hid:[],ok:!0};function aT(){let i=new dt;i.setAttribute("position",new Je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new gt({uniforms:{uC:{value:null},uD:{value:null}},depthTest:!0,depthWrite:!0,depthFunc:da,blending:_s,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uC; uniform sampler2D uD;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }`});return ct.mesh=new ue(i,e),ct.mesh.frustumCulled=!1,ct.mesh.renderOrder=-1e9,ct.mesh.visible=!1,ct.mesh.name="room:still",ct.mesh}var oT=i=>{for(let e=i;e;e=e.parent)if(e.userData.moves)return!0;return!1};function Ls(i){if(ct.on!==i)if(ct.on=i,ct.mesh.visible=i,i){ct.hid=[];for(let e of st.live.children)e.visible&&!oT(e)&&(e.visible=!1,ct.hid.push(e))}else{for(let e of ct.hid)e.visible=!0;ct.hid=[]}}function lT(i,e,t){if(!i||!oi||!ct.ok)return Ls(!1);let n=ct.cur,s=ht.position,r=ht.target.position;n.set($t.projectionMatrix.elements,0),n.set($t.matrixWorldInverse.elements,16),n[32]=e,n[33]=t,n[34]=st.version,n[35]=ht.castShadow?1:0,n[36]=s.x+3*s.y+7*s.z,n[37]=r.x+3*r.y+7*r.z,n[38]=ht.angle,n[39]=Ve.toneMappingExposure;let a=(o,l)=>{for(let c=0;c<40;c++)if(!(Math.abs(o[c]-l[c])<1e-6))return!1;return!0};if(!a(n,ct.key)){let o=a(n,ct.prev);if(ct.prev.set(n),!o)return Ls(!1);try{hT(e,t),ct.key.set(n)}catch(l){return ct.ok=!1,console.warn("[arena] the room is drawn live:",l),Ls(!1)}}Ls(!0)}function cT(){!Ve||Xp.isOpen()||(Ls(!1),ct.key.fill(NaN),ct.prev.fill(NaN),ct.tex&&(ct.tex.dispose(),ct.rt.depthTexture.dispose(),ct.rt.dispose(),ct.tex=ct.rt=null,ct.mesh.material.uniforms.uC.value=ct.mesh.material.uniforms.uD.value=null),Ve.setRenderTarget(null),Ve.setSize(1,1,!1),Ve.clear(),Ve.getContext().flush())}function hT(i,e){(!ct.tex||ct.tex.image.width!==i||ct.tex.image.height!==e)&&(ct.tex&&ct.tex.dispose(),ct.rt&&ct.rt.dispose(),ct.tex=new jo(i,e),ct.rt=new hn(i,e,{format:ka,depthTexture:new fi(i,e,Jn)}),ct.mesh.material.uniforms.uC.value=ct.tex,ct.mesh.material.uniforms.uD.value=ct.rt.depthTexture),Ls(!1);let t=yt.children.map(r=>[r,r.visible]),n=[],s=Pi.intensity;for(let r of yt.children)r!==st.group&&!r.isLight&&r!==ht.target&&(r.visible=!1);st.live.traverse(r=>{r!==st.live&&r.visible&&r.userData.moves&&(n.push(r),r.visible=!1)}),Pi.intensity=0;try{Ve.setRenderTarget(null),Ve.render(yt,$t),Ve.copyFramebufferToTexture(ct.tex),Ve.setRenderTarget(ct.rt),Ve.render(yt,$t)}finally{Ve.setRenderTarget(null),Pi.intensity=s;for(let[r,a]of t)r.visible=a;for(let r of n)r.visible=!0}ct.n++}function uT(i){if(!st||!st.spec)return;if(!i)return nm();let e=Qs({hemi:Xn,sun:ht,scene:yt,renderer:Ve,LIT:qt},st.spec.lighting,Ka);Vl=e.sun,Hl=e.hemi,po.copy(Xn.color),mo.copy(ht.color),st.group.visible=!0,st.bake.visible=!1,oi=!0}function nm(){if(!st)return;st.group.visible=!1,oi=!1;let i=Qs({hemi:Xn,sun:ht,scene:yt,renderer:Ve,LIT:qt},null,Ka);Vl=i.sun,Hl=i.hemi,po.copy(Xn.color),mo.copy(ht.color)}function im(i,e){return{x:-120,y:-230,w:i+240,h:e+330}}var Qi=null;function fT(i){if(!oi)return null;let{W:e,H:t}=i,n=i.k||2,s=Math.max(16,Math.round(e*n)),r=Math.max(16,Math.round(t*n));Math.abs(st.H-t)>.01&&st.resize(t),Ls(!1),i.lamp&&qt.lamp.value.set(i.lamp[0],i.lamp[2],i.lamp[1]),qt.board.value.set(e,t),Qp(im(e,t)),Qi=Qi||new Nn(-1,1,1,-1,1,3e3),Object.assign(Qi,{left:-e/2,right:e/2,top:t/2,bottom:-t/2}),Qi.updateProjectionMatrix(),Qi.position.set(e/2,1500,t/2),Qi.up.set(0,0,-1),Qi.lookAt(e/2,0,t/2),Qi.updateMatrixWorld();let a=i.eye||(g=>g&&[g.eye.x,g.eye.y,g.eye.z])(window.LFArenaKit&&LFArenaKit.camFor(t));a&&xu.value.set(a[0],a[2],a[1]),tm();let o=yt.children.map(g=>[g,g.visible]);for(let g of yt.children)g!==st.group&&!g.isLight&&g!==ht.target&&(g.visible=!1);st.live.visible=!1,st.bake.visible=!0;let l=Ve.domElement,c=l.width,h=l.height,u=document.createElement("canvas"),f=Ve.autoClear,d=Zt.position.clone(),p=Zt.scale.clone(),b=li.on.value;u.width=s,u.height=r,li.on.value=0;try{if(Ve.setSize(s,r,!1),Ve.render(yt,Qi),Ds.length&&ht.castShadow){st.live.visible=!0,Zt.visible=!0,Zt.scale.set(e,t,1),Zt.position.set(e/2,.05,t/2);for(let g of Ds)g.castShadow=!0;Ve.autoClear=!1;try{yx(()=>Ve.render(yt,Qi),!1,Zt)}finally{for(let g of Ds)g.castShadow=!1}}u.getContext("2d").drawImage(l,0,0)}finally{Ve.autoClear=f,Ve.setSize(c,h,!1),li.on.value=b,Zt.position.copy(d),Zt.scale.copy(p);for(let[g,m]of o)g.visible=m;st.live.visible=!0,st.bake.visible=!1,st.rest()}return u}function sm(){return st?{on:oi,id:st.spec&&st.spec.id,H:st.H,stats:st.stats(),painted:st.painted,errors:st.errors.slice(),err:Bp,made:st.made.map(i=>i.kind+":"+(i.obj.name||"")),shadows:{baked:Ds.length,live:(()=>{let i=0;return st.live.traverse(e=>{e.isMesh&&e.castShadow&&i++}),i})(),map:li.on.value===1},still:{on:ct.on,drawn:ct.n,live:st.live.children.filter(i=>i.visible).length},light:oi?{sun:+ht.intensity.toFixed(2),hemi:+Xn.intensity.toFixed(2),exposure:Ve.toneMappingExposure,sunK:qt.k.value}:null}:null}function _x(i){if(!Xr||Xp.isOpen()&&!i.lab)return!1;let[e,t]=i.px,n=Ve.domElement;if((n.width!==e||n.height!==t)&&Ve.setSize(e,t,!1),i.aim?i.aim($t):jA(i.cam),xu.value.setFromMatrixPosition($t.matrixWorld),i.light){let a=i.light;qt.lamp.value.set(a.lamp[0],a.lamp[2],a.lamp[1]),qt.board.value.set(a.board[0],a.board[1])}if(oi&&i.light){let a=i.light.board;Math.abs(st.H-a[1])>.01&&st.resize(a[1])}if(Qp(oi&&i.light?im(i.light.board[0],i.light.board[1]):i.floor),i.mood){let a=i.mood;uo.setRGB(a[0],a[1],a[2],qe),Xn.color.copy(po).lerp(uo,a[3]),ht.color.copy(mo).lerp(uo,a[3]*.6),Ip=!0}else Ip&&(Xn.color.copy(po),ht.color.copy(mo),Ip=!1);if(eT(i.club,i.floor),i.blast){let a=i.blast;Pi.position.set(a[0],a[2],a[1]),Pi.intensity=a[3],Pi.distance=a[4],a[5]?Pi.color.setRGB(a[5][0],a[5][1],a[5][2]):Pi.color.setHex(16756838)}else Pi.intensity=0;for(Cu=performance.now(),Wl.value=Cu/1e3,px.value.set(e,t,0),dx.value=1.4*(n.clientWidth?e/n.clientWidth:1);zp.length;)zp.shift()();let s=oi&&i.light?{x:0,y:0,w:i.light.board[0],h:i.light.board[1]}:i.floor;if(Is.scale.set(s.w,s.h,1),Is.position.set(s.x+s.w/2,0,s.y+s.h/2),Zt.scale.set(s.w,s.h,1),Zt.position.set(s.x+s.w/2,.05,s.y+s.h/2),oi){let a=Cu/1e3,o=Lp?Math.min(.1,a-Lp):0;Lp=a,st.update(a,o,t/2),tm()}if(oi?lT(i.still,e,t):Ls(!1),ct.on){let a=i.floor;Zt.scale.set(a.w,a.h,1),Zt.position.set(a.x+a.w/2,.05,a.y+a.h/2)}let r=ai.stamp=(ai.stamp||0)+1;Yp.set(i.things);for(let a of i.things){let o=ai.get(a.key);if(o&&o.name!==a.m&&(yt.remove(o.hold),o=null),!o){if(o=Fu(a.m),!o)continue;ai.set(a.key,o)}if(o.seen=r,o.hold.visible=!0,o.made){o.made.pose?o.made.pose(o,a):(o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(0,-(a.yaw||0),0),o.hold.scale.setScalar(a.s||1));continue}o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(a.pitch||0,-(a.yaw||0),-(a.roll||0),"YXZ"),a.sc?o.hold.scale.set(a.sc[0],a.sc[1],a.sc[2]):o.hold.scale.setScalar(a.s||1),Iu[a.m]&&Iu[a.m](o,a.pose||{},a);let l=a.seamCol||Lu[a.m]||Lu.crawler;for(let c of o.mats){c.m.color.copy(c.color),a.tint&&a.tint[3]>0&&c.m.color.lerp(uo.setRGB(a.tint[0],a.tint[1],a.tint[2],qe),a.tint[3]),c.emissive&&(c.m.emissive.copy(c.emissive),a.glow&&c.m.emissive.add(uo.setRGB(a.glow[0],a.glow[1],a.glow[2],qe))),c.m.emissiveIntensity=c.ei*(a.light==null?1:a.light)*(c.o.userData.lk==null?1:c.o.userData.lk),c.m.userData.eat&&$g(c.m.userData.eat,a,eb()),c.m.userData.seam&&c.m.userData.seam.value.setRGB(l[0],l[1],l[2],qe).multiplyScalar(a.seam==null?.55:a.seam);let h=a.alpha==null?1:a.alpha,u=c.tr||h<1;u!==c.m.transparent&&(c.m.transparent=u,c.m.needsUpdate=!0),c.m.opacity=c.op*h}}for(let[a,o]of ai)o.seen!==r&&(yt.remove(o.hold),ai.delete(a));return jr&&(sx=jr.draw(i.fx,i.floor)),Ve.render(yt,$t),!0}var uo=new Ge;function dT(i,e,t=0){let n=new R(i,t,e).project($t),s=Ve.domElement;return{x:(n.x+1)/2*s.width,y:(1-n.y)/2*s.height}}function pT(i){let e=es[i];return e?e.size:[1,1,1]}function mT(i){return!!(es[i]||Di[i])}var Mx=new R,gT=new R,wx=new R;function bT(i){let e=ai.get(i),t=e&&es[e.name];if(!t||!t.top)return null;e.hold.updateMatrixWorld(!0);let n=Mx.copy(t.top).applyMatrix4(e.root.matrixWorld),s=gT.setFromMatrixPosition(e.hold.matrixWorld),r=wx.setFromMatrixPosition($t.matrixWorld).sub(s).normalize(),a=n.x,o=n.z,l=n.y;return n.sub(s).normalize().dot(r)>-.15?{x:a,y:o,z:l}:null}function xT(i){let e=ai.get(i),t=e&&e.cannon;return!t||!t.build?null:(e.hold.updateMatrixWorld(!0),{building:t.build.visible,whole:t.whole.visible,parts:t.parts.map((n,s)=>{let r=Mx.setFromMatrixPosition(n.matrixWorld);return{name:Cs[s],x:r.x,y:r.z,z:r.y,lk:n.children[0].userData.lk}})})}var ri=new R;function vT(i){let e=ai.get(i),t=e&&e.cs;if(!t)return null;e.hold.updateMatrixWorld(!0);let n=Gp.copy(e.root.matrixWorld).multiply(qp),s=a=>(ri.copy(a).applyMatrix4(n),[ri.x,ri.z,ri.y]),r=e.mats.find(a=>a.m.userData.fill);return{feet:t.foot.map(s),tips:t.tips.map(s),down:t.down.slice(),walking:t.w,air:t.air,fill:r?r.m.userData.fill.value:null,yaw:t.yaw,sac:t.sac,bands:ql.crawler.plates.map(a=>{let o=e.bones[a.bone];return o?(o.bone.updateMatrixWorld(!0),ri.setFromMatrixPosition(o.bone.matrixWorld),[ri.x,ri.z,ri.y]):null})}}function yT(i){let e=ai.get(i),t=e&&e.cs;if(!t||t.fx==null)return null;let n=e.hold.position,s=ri.set(0,12,-66).applyQuaternion(e.hold.quaternion).multiplyScalar(t.s).add(n);return{x:n.x,y:n.z,z:n.y,yaw:t.yaw,pitch:t.pit,roll:t.rol,ground:t.ground,up:t.up,jaw:[s.x,s.z,s.y],speed:Math.hypot(t.fxV||0,t.fyV||0)}}var Rs=null,si=null,Wr=null,ix={},_T=new $e().makeScale(1e-4,1e-4,1e-4),MT=new $e;function wT(i){Rs||(Rs=new sn,Rs.environment=kp,Rs.environmentIntensity=yt.environmentIntensity,Rs.add(new qs(15923199,9076856,.72)),Wr=new Si(16774890,2.3,0,1,0,0),Rs.add(Wr,Wr.target),si=new Nn(-1,1,1,-1,1,5e3));let e=ix[i.m]||(ix[i.m]=Fu(i.m,!1));if(e.hold.parent!==Rs&&Rs.add(e.hold),e.cs=null,Iu[i.m]&&Iu[i.m](e,Object.assign({snap:!0,time:0},i.pose||{}),null),i.m==="crawler"&&i.part&&i.part!=="all"){let m=_=>_==="sac"||/^P\d$/.test(_),v=ql.crawler.ped;for(let _ of Object.keys(e.bones))_!=="root"&&m(_)!==(i.part==="abd")&&ox(e.bones,_,Nr(MT.copy(_T),v))}for(let m of e.mats)m.m.userData.seam&&m.m.userData.seam.value.setRGB(...Lu[i.m]||Lu.crawler,qe).multiplyScalar(i.seam==null?.55:i.seam),m.m.userData.fill&&i.fill!=null&&(m.m.userData.fill.value=i.fill);let t=(i.el==null?50:i.el)*Math.PI/180,n=(i.az||0)*Math.PI/180,s=i.at||[0,0,0],r=(m,v,_)=>new R(m,_,-v),a=r(...s),o=r(Math.sin(n)*Math.cos(t),-Math.cos(n)*Math.cos(t),Math.sin(t)),[l,c]=i.px,h=i.span||160;si.left=-h/2,si.right=h/2,si.top=h*c/l/2,si.bottom=-h*c/l/2,si.position.copy(a).addScaledVector(o,1500),si.up.set(0,1,0),si.lookAt(a),si.updateProjectionMatrix(),si.updateMatrixWorld();let u=new R().setFromMatrixColumn(si.matrixWorld,0);Wr.position.copy(a).addScaledVector(u,-700).addScaledVector(new R(0,1,0),1100).addScaledVector(o,350),Wr.target.position.copy(a),Wr.updateMatrixWorld(),Wr.target.updateMatrixWorld();let f=Ve.domElement,d=[f.width,f.height],p=Ve.getClearAlpha();Ve.setSize(l,c,!1),Ve.setClearColor(0,0),e.hold.updateMatrixWorld(!0),Ve.render(Rs,si);let b=document.createElement("canvas");return b.width=l,b.height=c,b.getContext("2d").drawImage(f,0,0),Ve.setSize(d[0],d[1],!1),Ve.setClearColor(0,p),{cv:b,where:(m,v,_)=>{let x=r(m,v,_).project(si);return[(x.x+1)/2*l,(1-x.y)/2*c]}}}function ST(){return{ready:Xr,warmed:ax,floorPic:!!(Is&&Is.material.map),error:Pu&&String(Pu),models:Object.keys(es),live:ai.size,calls:Ve?Ve.info.render.calls:0,programs:Ve&&Ve.info.programs?Ve.info.programs.length:0,tris:Ve?Ve.info.render.triangles:0,things:[...ai.values()].map(i=>i.name),fx:sx,fxHalf:jr?jr.half:null,club:zt.on?zt.spots.map(i=>+i.intensity.toFixed(2)):null,room:sm()}}var AT=Eb({b64:Du,rubber:()=>$p(new lt({vertexColors:!0,roughness:.34}))});window.LFArena3D={cases:AT,kit:Db({b64:Du}),labPicture:Rb,start:V2,add:H2,draw:_x,nap:cT,project:dT,info:ST,size:pT,tip:bT,has:mT,lightMask:JA,parts:xT,legs:vT,seen:yT,ground:(i,e)=>Yp.at(i,e),bits:aA,portrait:wT,rig:i=>ql[i]||null,cannonParts:Cs,figure:CA,wear:LA,fx:!0,lab:Xp,room:{set:vx,show:uT,clear:nm,bake:fT,info:sm,get on(){return oi},get built(){return!!(st&&st.spec)},get dbg(){return{ROOM:st,scene:yt,hemi:Xn,sun:ht,R:Ve,LIT:qt}}},get ready(){return Xr},get error(){return Pu},get sunK(){return qt.k.value},set sunK(i){qt.k.value=i},set lite(i){Hp=!!i},get lite(){return!!(Vt&&Vt.lite)&&Hp},set shadows(i){ht&&(ht.castShadow=!!i)},get shadows(){return!!(ht&&ht.castShadow)},set still(i){ct.ok=!!i},get still(){return ct.ok}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
