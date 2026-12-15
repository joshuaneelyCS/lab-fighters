/* Bad Chemistry's 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js 0.187.0 (MIT, notice at the end). Don't edit: rebuild. */
(()=>{var Qd=0,Gh=1,ep=2;var $s=1,tp=2,Zr=3,yn=0,jt=1,Ot=2,Yi=0,$r=1,Hh=2,Vh=3,Wh=4,yi=5;var Rn=100,np=101,ip=102,sp=103,rp=104,Qr=200,en=201,ap=202,op=203,qh=204,Zi=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,gl=0,Fr=1,bl=2,Nr=3,xl=4,vl=5,yl=6,_l=7,zl=0,bp=1,xp=2,_i=0,Xh=1,jh=2,Kh=3,Jh=4,Yh=5,Zh=6,ho=7,Lh="attached",vp="detached",$h=300,Qs=301,ea=302,Gl=303,Hl=304,Yn=1e3,qt=1001,Ur=1002,Ht=1003,Vl=1004;var er=1005;var wt=1006,ta=1007;var pn=1008;var _n=1009,Qh=1010,eu=1011,na=1012,Wl=1013,Fn=1014,Bn=1015,Cn=1016,ql=1017,Xl=1018,tr=1020,tu=35902,nu=35899,iu=1021,su=1022,Nn=1023,ri=1026,$i=1027,ia=1028,jl=1029,bs=1030,Kl=1031;var Jl=1033,uo=33776,fo=33777,po=33778,mo=33779,Yl=35840,Zl=35841,$l=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,go=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,bc=37819,xc=37820,vc=37821,yc=36492,_c=36494,Mc=36495,wc=36283,Sc=36284,bo=36285,Tc=36286,Ac=2200,Ec=2201,yp=2202,Bs=2300,zs=2301,pl=2302,Dh=2303,Us=2400,Os=2401,za=2402,Rc=2500,_p=2501,ru=0,xo=1,sa=2,Mp=3200,au=3201;var vo=0,wp=1,tn="",We="srgb",An="srgb-linear",Ga="linear",Rt="srgb";var ml=7680;var Sp=519,Tp=512,Ap=513,Ep=514,yo=515,Rp=516,Cp=517,ou=518,lu=519,cu=35044,nr=35048;var hu="300 es",Jn=2e3,Or=2001;function X0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=kr("canvas");return i.style.display="block",i}var ud={},Br=null;function Ha(...i){let e="THREE."+i.shift();Br?Br("log",e,...i):console.log(e,...i)}function Ip(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Ip(i);let e="THREE."+i.shift();if(Br)Br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Ip(i);let e="THREE."+i.shift();if(Br)Br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ks(...i){let e=i.join(" ");e in ud||(ud[e]=!0,$e(...i))}function Lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dp={[gl]:gl,[bl]:yl,[xl]:xl,[Nr]:vl,[Fr]:Fr,[yl]:bl,[_l]:_l,[vl]:Nr},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,ka=Math.PI/180,Gs=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function K0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function J0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ba(i,e,t){return(1-t)*i+t*e}function Y0(i,e,t,n){return Ba(i,e,1-Math.exp(-t*n))}function Z0(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function $0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tg(i,e){return i+Math.random()*(e-i)}function ng(i){return i*(.5-Math.random())}function ig(i){i!==void 0&&(fd=i);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sg(i){return i*ka}function rg(i){return i*Gs}function ag(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pu(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pc={DEG2RAD:ka,RAD2DEG:Gs,generateUUID:Mi,clamp:xt,euclideanModulo:uu,mapLinear:K0,inverseLerp:J0,lerp:Ba,damp:Y0,pingpong:Z0,smoothstep:$0,smootherstep:Q0,randInt:eg,randFloat:tg,randFloatSpread:ng,seededRandom:ig,degToRad:sg,radToDeg:rg,isPowerOfTwo:ag,ceilPowerOfTwo:og,floorPowerOfTwo:fu,setQuaternionFromProperEuler:lg,normalize:pu,denormalize:du},vu=class vu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var tt=vu,Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(u!==b||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+b*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yu=class yu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yu.prototype.isVector3=!0;var P=yu,oh=new P,dd=new Ct,_u=class _u{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],M=s[2],T=s[5],y=s[8];return r[0]=a*b+o*x+l*M,r[3]=a*m+o*_+l*T,r[6]=a*p+o*v+l*y,r[1]=c*b+h*x+u*M,r[4]=c*m+h*_+u*T,r[7]=c*p+h*v+u*y,r[2]=f*b+d*x+g*M,r[5]=f*m+d*_+g*T,r[8]=f*p+d*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(e,t)),this}rotate(e){return ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var ot=_u,lh=new ot,pd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var mt=cg();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=kr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,Hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ch(s[a].image)):r.push(ch(s[a]))}else r=ch(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var ug=0,hh=new P,Vt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qt,s=qt,r=wt,a=pn,o=Nn,l=_n,c=i.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Mi(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case qt:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case qt:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=$h;Vt.DEFAULT_ANISOTROPY=1;var Mu=class Mu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,M=(p+1)/2,T=(h+f)/4,y=(u+b)/4,w=(g+m)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=y/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mu.prototype.isVector4=!0;var ht=Mu,wl=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bl=class Bl{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,b,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,b=c*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,dg)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),os.crossVectors(n,Un),os.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),os.crossVectors(n,Un)),os.normalize(),zo.crossVectors(Un,os),s[0]=os.x,s[4]=zo.x,s[8]=Un.x,s[1]=os.y,s[5]=zo.y,s[9]=Un.y,s[2]=os.z,s[6]=zo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],M=n[15],T=s[0],y=s[4],w=s[8],D=s[12],C=s[1],F=s[5],U=s[9],W=s[13],I=s[2],H=s[6],te=s[10],$=s[14],G=s[3],B=s[7],V=s[11],L=s[15];return r[0]=a*T+o*C+l*I+c*G,r[4]=a*y+o*F+l*H+c*B,r[8]=a*w+o*U+l*te+c*V,r[12]=a*D+o*W+l*$+c*L,r[1]=h*T+u*C+f*I+d*G,r[5]=h*y+u*F+f*H+d*B,r[9]=h*w+u*U+f*te+d*V,r[13]=h*D+u*W+f*$+d*L,r[2]=g*T+b*C+m*I+p*G,r[6]=g*y+b*F+m*H+p*B,r[10]=g*w+b*U+m*te+p*V,r[14]=g*D+b*W+m*$+p*L,r[3]=x*T+_*C+v*I+M*G,r[7]=x*y+_*F+v*H+M*B,r[11]=x*w+_*U+v*te+M*V,r[15]=x*D+_*W+v*$+M*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15],x=l*d-c*f,_=o*d-c*u,v=o*f-l*u,M=a*d-c*h,T=a*f-l*h,y=a*u-o*h;return t*(b*x-m*_+p*v)-n*(g*x-m*M+p*T)+s*(g*_-b*M+p*y)-r*(g*v-b*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=t*o-n*a,_=t*l-s*a,v=t*c-r*a,M=n*l-s*o,T=n*c-r*o,y=s*c-r*l,w=h*b-u*g,D=h*m-f*g,C=h*p-d*g,F=u*m-f*b,U=u*p-d*b,W=f*p-d*m,I=x*W-_*U+v*F+M*C-T*D+y*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return e[0]=(o*W-l*U+c*F)*H,e[1]=(s*U-n*W-r*F)*H,e[2]=(b*y-m*T+p*M)*H,e[3]=(f*T-u*y-d*M)*H,e[4]=(l*C-a*W-c*D)*H,e[5]=(t*W-s*C+r*D)*H,e[6]=(m*v-g*y-p*_)*H,e[7]=(h*y-f*v+d*_)*H,e[8]=(a*U-o*C+c*w)*H,e[9]=(n*C-t*U-r*w)*H,e[10]=(g*T-b*v+p*x)*H,e[11]=(u*v-h*T-d*x)*H,e[12]=(o*D-a*F-l*w)*H,e[13]=(t*F-n*D+s*w)*H,e[14]=(b*_-g*M-m*x)*H,e[15]=(h*M-u*_+f*x)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,b=a*h,m=a*u,p=o*u,x=l*c,_=l*h,v=l*u,M=n.x,T=n.y,y=n.z;return s[0]=(1-(b+p))*M,s[1]=(d+v)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+_)*y,s[9]=(m-x)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,u=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===Jn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bl.prototype.isMatrix4=!0;var Ge=Bl,gr=new P,ti=new Ge,fg=new P(0,0,0),dg=new P(1,1,1),os=new P,zo=new P,Un=new P,gd=new Ge,bd=new Ct,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,xd=new P,br=new Ct,Di=new Ge,Go=new P,Aa=new P,mg=new P,gg=new Ct,vd=new P(1,0,0),yd=new P(0,1,0),_d=new P(0,0,1),Md={type:"added"},bg={type:"removed"},xr={type:"childadded",child:null},uh={type:"childremoved",child:null},Mt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new cn,n=new Ct,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ot}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Aa,Go,this.up):Di.lookAt(Go,Aa,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Di),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),xr.child=e,this.dispatchEvent(xr),xr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new P(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=uu(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fh(a,r,e+1/3),this.g=fh(a,r,e),this.b=fh(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=We){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=Fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return mt.workingToColorSpace(vn.copy(this),e),Math.round(xt(vn.r*255,0,255))*65536+Math.round(xt(vn.g*255,0,255))*256+Math.round(xt(vn.b*255,0,255))}getHexString(e=We){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=We){mt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==We?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Ho);let n=Ba(ls.h,Ho.h,t),s=Ba(ls.s,Ho.s,t),r=Ba(ls.l,Ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new De;De.NAMES=Fp;var gi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new P,Fi=new P,dh=new P,Ni=new P,vr=new P,yr=new P,wd=new P,ph=new P,mh=new P,gh=new P,bh=new ht,xh=new ht,vh=new ht,Bi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Fi.subVectors(n,t),dh.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Fi),l=ni.dot(dh),c=Fi.dot(Fi),h=Fi.dot(dh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bh.setScalar(0),xh.setScalar(0),vh.setScalar(0),bh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),vh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Fi.subVectors(e,t),ni.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ni.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),yr.subVectors(r,n),ph.subVectors(e,n);let l=vr.dot(ph),c=yr.dot(ph);if(l<=0&&c<=0)return t.copy(n);mh.subVectors(e,s);let h=vr.dot(mh),u=yr.dot(mh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(vr,a);gh.subVectors(e,r);let d=vr.dot(gh),g=yr.dot(gh);if(g>=0&&d<=g)return t.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(yr,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(wd,o);let p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(vr,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$t=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Wo.subVectors(this.max,Ea),_r.subVectors(e.a,Ea),Mr.subVectors(e.b,Ea),wr.subVectors(e.c,Ea),cs.subVectors(Mr,_r),hs.subVectors(wr,Mr),Ls.subVectors(_r,wr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ls.z,Ls.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ls.z,0,-Ls.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ls.y,Ls.x,0];return!yh(t,_r,Mr,wr,Wo)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,_r,Mr,wr,Wo))?!1:(qo.crossVectors(cs,hs),t=[qo.x,qo.y,qo.z],yh(t,_r,Mr,wr,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new P,new P,new P,new P,new P,new P,new P,new P],ii=new P,Vo=new $t,_r=new P,Mr=new P,wr=new P,cs=new P,hs=new P,Ls=new P,Ea=new P,Wo=new P,qo=new P,Ds=new P;function yh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zi=vg();function vg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function yg(i){Math.abs(i)>65504&&$e("DataUtils.toHalfFloat(): Value out of range."),i=xt(i,-65504,65504),zi.floatView[0]=i;let e=zi.uint32View[0],t=e>>23&511;return zi.baseTable[t]+((e&8388607)>>zi.shiftTable[t])}function _g(i){let e=i>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[e]+(i&1023)]+zi.exponentTable[e],zi.floatView[0]}var Gr=class{static toHalfFloat(e){return yg(e)}static fromHalfFloat(e){return _g(e)}},Jt=new P,Xo=new tt,Mg=0,et=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):du(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.array)}};var qa=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xa=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},wg=new $t,Ra=new P,_h=new P,In=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(_h)),this.expandByPoint(Ra.copy(e.center).sub(_h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sg=0,Kn=new Ge,Mh=new Mt,Sr=new P,On=new $t,Ca=new $t,on=new P,vt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X0(e)?Xa:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Mh.lookAt(e),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(On.min,Ca.min),On.expandByPoint(on),on.addVectors(On.max,Ca.max),On.expandByPoint(on)):(On.expandByPoint(Ca.min),On.expandByPoint(Ca.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(e,c),on.add(Sr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new P,l[D]=new P;let h=new P,u=new P,f=new P,d=new tt,g=new tt,b=new tt,m=new P,p=new P;function x(D,C,F){c[D]=c[C]=c[F]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),b.fromBufferAttribute(r,F),u.sub(h),f.sub(h),g.sub(d),b.sub(d);let U=1/(g.x*b.y-b.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(U),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(U),o[D].add(m),o[C].add(m),o[F].add(m),l[D].add(p),l[C].add(p),l[F].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,C=_.length;D<C;++D){let F=_[D],U=F.start,W=F.count;for(let I=U,H=U+W;I<H;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new P,M=new P,T=new P,y=new P;function w(D){T.fromBufferAttribute(s,D),y.copy(T);let C=o[D];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),M.crossVectors(y,C);let U=M.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,U)}for(let D=0,C=n.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new et(f,h,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new P,ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):du(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.data.array)}},wh=new P,Tg=new P,Ag=new ot,si=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wh.subVectors(n,t).cross(Tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eg=0,fn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=$r,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Zi,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hr=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,Pa=new P,Ar=new P,Er=new P,Rr=new tt,Ia=new tt,Np=new Ge,jo=new P,La=new P,Ko=new P,Td=new tt,Sh=new tt,Ad=new tt,ja=class extends Mt{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vs(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new ds(n,3,0,!1)),Tr.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),Np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Jo(jo.set(-.5,-.5,0),Er,a,Ar,s,r),Jo(La.set(.5,-.5,0),Er,a,Ar,s,r),Jo(Ko.set(.5,.5,0),Er,a,Ar,s,r),Td.set(0,0),Sh.set(1,0),Ad.set(1,1);let o=e.ray.intersectTriangle(jo,La,Ko,!1,Pa);if(o===null&&(Jo(La.set(-.5,.5,0),Er,a,Ar,s,r),Sh.set(0,1),o=e.ray.intersectTriangle(jo,Ko,La,!1,Pa),o===null))return;let l=e.ray.origin.distanceTo(Pa);l<e.near||l>e.far||t.push({distance:l,point:Pa.clone(),uv:Bi.getInterpolation(Pa,jo,La,Ko,Td,Sh,Ad,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Jo(i,e,t,n,s,r){Rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ia.x=r*Rr.x-s*Rr.y,Ia.y=s*Rr.x+r*Rr.y):Ia.copy(Rr),i.copy(e),i.x+=Ia.x,i.y+=Ia.y,i.applyMatrix4(Np)}var Oi=new P,Th=new P,Yo=new P,Zo=new P,Ws=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Th.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Zo.copy(this.origin).sub(Th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yo),o=Zo.dot(this.direction),l=-Zo.dot(Yo),c=Zo.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Th).addScaledVector(Yo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,_=n.z-a.z,v=Math.abs(l),M=Math.abs(c),T=Math.abs(h),y,w,D,C,F,U,W,I,H,te,$,G;if(v>=M&&v>=T?(D=l,U=u,H=g,G=p,l>=0?(y=c,w=h,C=f,F=d,W=b,I=m,te=x,$=_):(y=h,w=c,C=d,F=f,W=m,I=b,te=_,$=x)):M>=T?(D=c,U=f,H=b,G=x,c>=0?(y=h,w=l,C=d,F=u,W=m,I=g,te=_,$=p):(y=l,w=h,C=u,F=d,W=g,I=m,te=p,$=_)):(D=h,U=d,H=m,G=_,h>=0?(y=l,w=c,C=u,F=f,W=g,I=b,te=p,$=x):(y=c,w=l,C=f,F=u,W=b,I=g,te=x,$=p)),D===0)return null;let B=y/D,V=w/D,L=1/D,j=C-B*U,le=F-V*U,K=W-B*H,se=I-V*H,pe=te-B*G,Ae=$-V*G,fe=pe*se-Ae*K,Le=j*Ae-le*pe,it=K*le-se*j;if(s){if(fe<0||Le<0||it<0)return null}else if((fe<0||Le<0||it<0)&&(fe>0||Le>0||it>0))return null;let ke=fe+Le+it;if(ke===0)return null;let Xe=L*(fe*U+Le*H+it*G);return(ke>0?Xe<0:Xe>0)?null:this.at(Xe/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ed=new Ge,Fs=new Ws,$o=new In,Rd=new P,Qo=new P,el=new P,tl=new P,Ah=new P,nl=new P,Cd=new P,il=new P,ye=class extends Mt{constructor(e=new vt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ah.fromBufferAttribute(u,e),a?nl.addScaledVector(Ah,h):nl.addScaledVector(Ah.sub(t),h))}t.add(nl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!($o.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere($o,Rd)===null||Fs.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ed.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,M=_;v<M;v+=3){let T=o.getX(v),y=o.getX(v+1),w=o.getX(v+2);s=sl(this,p,e,n,c,h,u,T,y,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=sl(this,a,e,n,c,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,M=_;v<M;v+=3){let T=v,y=v+1,w=v+2;s=sl(this,p,e,n,c,h,u,T,y,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=m,_=m+1,v=m+2;s=sl(this,a,e,n,c,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Rg(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===yn,o),l===null)return null;il.copy(o),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Qo),i.getVertexPosition(l,el),i.getVertexPosition(c,tl);let h=Rg(i,e,t,n,Qo,el,tl,Cd);if(h){let u=new P;Bi.getBarycoord(Cd,Qo,el,tl,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,o,l,c,u,new tt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=Bi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Bi.getNormal(Qo,el,tl,f.normal),h.face=f,h.barycoord=u}return h}var Da=new ht,Pd=new ht,Id=new ht,Cg=new ht,Ld=new Ge,rl=new P,Eh=new In,Dd=new Ge,Rh=new Ws,Ka=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),e.ray.intersectsSphere(Eh)!==!1&&(Dd.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Dd),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pd.fromBufferAttribute(s.attributes.skinIndex,e),Id.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Da.copy(t),t.set(0,0,0,0)):(Da.set(t.x,t.y,t.z,1),t.set(0,0,0)),Da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Id.getComponent(r);if(a!==0){let o=Pd.getComponent(r);Ld.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Cg.copy(Da).applyMatrix4(Ld),a)}}return t.isVector4&&(t.w=Da.w),t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ht,h=Ht,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new Ge,Pg=new Ge,Ja=class i{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Pg;Fd.multiplyMatrices(o,t[r]),Fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zn(t,e,e,Nn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new Vr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},kn=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Ge,Nd=new Ge,al=[],Ud=new $t,Ig=new Ge,Fa=new ye,Na=new In,Hi=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Ud.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Na.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Nd.multiplyMatrices(n,Cr),Fa.matrixWorld=Nd,Fa.raycast(e,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(s*this.count),s,this.count,ia,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new In,Lg=new tt(.5,.5),ol=new P,ps=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],x=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,d-h,p-g,M-x).normalize(),s[1].setComponents(c+a,d+h,p+g,M+x).normalize(),s[2].setComponents(c+o,d+u,p+b,M+_).normalize(),s[3].setComponents(c-o,d-u,p-b,M-_).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,M-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,M-v).normalize(),t===Jn)s[5].setComponents(c+l,d+f,p+m,M+v).normalize();else if(t===Or)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=Lg.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new Ge,Tl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wr=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Al=new P,El=new P,kd=new Ge,Ua=new Ws,ll=new In,Ch=new P,Bd=new P,qs=class extends Mt{constructor(e=new vt,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Al.fromBufferAttribute(t,s-1),El.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Al.distanceTo(El);e.setAttribute("lineDistance",new Bt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;kd.copy(s).invert(),Ua.copy(e.ray).applyMatrix4(kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=c){let p=h.getX(b),x=h.getX(b+1),_=cl(this,e,Ua,l,p,x,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=cl(this,e,Ua,l,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=c){let p=cl(this,e,Ua,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=cl(this,e,Ua,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Al.fromBufferAttribute(o,s),El.fromBufferAttribute(o,r),t.distanceSqToSegment(Al,El,Ch,Bd)>n)return;Ch.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:Bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zd=new P,Gd=new P,Ya=class extends qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zd.fromBufferAttribute(t,s),Gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zd.distanceTo(Gd);e.setAttribute("lineDistance",new Bt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qr=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hd=new Ge,Fh=new Ws,hl=new In,ul=new P,Xs=class extends Mt{constructor(e=new vt,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Hd.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let m=c.getX(g);ul.fromBufferAttribute(u,m),Vd(ul,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)ul.fromBufferAttribute(u,g),Vd(ul,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vd(i,e,t,n,s,r,a){let o=Fh.distanceSqToPoint(i);if(o<t){let l=new P;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $a=class extends Vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ht,this.minFilter=Ht,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this}};var Qa=class extends Vt{constructor(e=[],t=Qs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},En=class extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends Vt{constructor(e,t,n=Fn,s,r,a,o=Ht,l=Ht,c,h=ri,u=1){if(h!==ri&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eo=class extends $n{constructor(e,t=Fn,n=Qs,s,r,a=Ht,o=Ht,l,c=ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(b,m,p,x,_,v,M,T,y,w,D){let C=v/y,F=M/w,U=v/2,W=M/2,I=T/2,H=y+1,te=w+1,$=0,G=0,B=new P;for(let V=0;V<te;V++){let L=V*F-W;for(let j=0;j<H;j++){let le=j*C-U;B[b]=le*x,B[m]=L*_,B[p]=I,c.push(B.x,B.y,B.z),B[b]=0,B[m]=0,B[p]=T>0?1:-1,h.push(B.x,B.y,B.z),u.push(j/y),u.push(1-V/w),$+=1}}for(let V=0;V<w;V++)for(let L=0;L<y;L++){let j=f+L+H*V,le=f+L+H*(V+1),K=f+(L+1)+H*(V+1),se=f+(L+1)+H*V;l.push(j,le,se),l.push(le,K,se),G+=6}o.addGroup(d,G,D),d+=G,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xt=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,b=[],m=n/2,p=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function x(){let v=new P,M=new P,T=0,y=(t-e)/n;for(let w=0;w<=r;w++){let D=[],C=w/r,F=C*(t-e)+e;for(let U=0;U<=s;U++){let W=U/s,I=W*l+o,H=Math.sin(I),te=Math.cos(I);M.x=F*H,M.y=-C*n+m,M.z=F*te,u.push(M.x,M.y,M.z),v.set(H,y,te).normalize(),f.push(v.x,v.y,v.z),d.push(W,1-C),D.push(g++)}b.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let C=b[D][w],F=b[D+1][w],U=b[D+1][w+1],W=b[D][w+1];(e>0||D!==0)&&(h.push(C,F,W),T+=3),(t>0||D!==r-1)&&(h.push(F,U,W),T+=3)}c.addGroup(p,T,0),p+=T}function _(v){let M=g,T=new tt,y=new P,w=0,D=v===!0?e:t,C=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),g++;let F=g;for(let U=0;U<=s;U++){let I=U/s*l+o,H=Math.cos(I),te=Math.sin(I);y.x=D*te,y.y=m*C,y.z=D*H,u.push(y.x,y.y,y.z),f.push(0,C,0),T.x=H*.5+.5,T.y=te*.5*C+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){let W=M+U,I=F+U;v===!0?h.push(I,I+1,W):h.push(I+1,I,W),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class i extends Xt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dn=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-x,0),b.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,v=x+c*(p+1),M=x+1+c*(p+1),T=x+1+c*p;d.push(_,v,T),d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(b,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,v=a+_*o,M=e*Math.cos(v),T=Math.sqrt(e*e-M*M),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let D=w/t,C=s+D*r;u.x=-T*Math.cos(C),u.y=M,u.z=T*Math.sin(C),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(D+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],v=h[p][x],M=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&d.push(_,v,T),(p!==n-1||l<Math.PI)&&d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(b,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new P,d=new P,g=new P;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let p=0;p<=s;p++){let x=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let p=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,_=(s+1)*(b-1)+m,v=(s+1)*b+m;l.push(p,x,v),l.push(x,_,v)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var no=class extends fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new De(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wd(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Up={clone:ir,merge:Mn},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qt=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var io=class extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ms=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ug(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Og(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Us,endingEnd:Us}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=e,o=2*t-n;break;case za:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Os:a=e,l=2*n-t;break;case za:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*b+.5*g,v=d*m-d*b;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+x*a[c+M]+_*a[l+M]+v*a[u+M];return r}},so=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Il=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ll=class extends bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[c+g],m=a[l+g],p=d*f+g*2,x=u[p],_=u[p+1],v=e*f+g*2,M=h[v],T=h[v+1],y=Bg(n,t,x,M,s);r[g]=Op(y,b,_,T,m)}return r}};function Op(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Op(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case zs:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case Dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&j0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zs;var Vi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Bs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="color";var Wi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="number";var Dl=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(r,0,a,c-o,a,c,l);return r}},qi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Bs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var Ks=class{constructor(e="",t=-1,n=[],s=Rc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Ug(l);l=qd(l,1,h),c=qd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function zg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return ro;case"quaternion":return qi;case"bool":case"boolean":return Vi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zg(i.type);if(i.times===void 0){let n=[],s=[];Og(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Oa(i.settings)&&(t.settings={inTangents:fs(i.settings.inTangents,Float32Array),outTangents:fs(i.settings.outTangents,Float32Array)}),t}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Fl,xi=class{constructor(e){this.manager=e!==void 0?e:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Nh=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ki[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{b+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let T=0,y=h.length;T<y;T++){let w=h[T];w.onProgress&&w.onProgress(M)}p.enqueue(v),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{mi.add(`file:${e}`,c);let h=ki[e];delete ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ki[e];if(h===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,Nl=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=mi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Pr.get(a);u===void 0&&(u=[],Pr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=kr("img");function l(){h(),t&&t(this);let u=Pr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),mi.remove(`image:${e}`);let f=Pr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ao=class extends xi{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,a=new Nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ph=new Ge,Jd=new P,Yd=new P,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fl=new P,dl=new Ct,pi=new P,Ys=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fl,dl,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fl,dl,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new P,Zd=new tt,$d=new tt,Zt=class extends Ys{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,$d),t.subVectors($d,Zd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uh=class extends Jr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ji=class extends Js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Oh=class extends Jr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Ki=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vi=class extends Ys{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kh=class extends Jr{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Zs=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ih=new WeakMap,lo=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=mi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Ih.has(a)===!0?(s&&s(Ih.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ih.set(l,c),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=-90,Lr=1,Yr=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Ir,Lr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ir,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ul=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ol=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ct.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ct.multiplyQuaternionsFlat(e,a,e,t,e,n),Ct.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},gu="\\[\\]\\.:\\/",Hg=new RegExp("["+gu+"]","g"),bu="[^"+gu+"]",Vg="[^"+gu.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",bu),qg=/(WCOD+)?/.source.replace("WCOD",Vg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),Kg=new RegExp("^"+Wg+qg+Xg+jg+"$"),Jg=["material","materials","bones","map"],Bh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Bh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Us,endingEnd:Us};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ec,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case _p:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Rc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===yp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Ac){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Os,s.endingEnd=Os):(e?s.endingStart=this.zeroSlopeAtStart?Os:Us:s.endingStart=za,t?s.endingEnd=this.zeroSlopeAtEnd?Os:Us:s.endingEnd=za)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Yg=new Float32Array(1),co=class extends ai{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;g=new Ol(It.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new so(new Float32Array(2),new Float32Array(2),1,Yg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ks.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Rc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new kl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ks.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var wu=class wu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wu.prototype.isMatrix2=!0;var zh=wu;function xu(i,e,t,n){let s=Zg(n);switch(t){case iu:return i*e;case ia:return i*e/s.components*s.byteLength;case jl:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case Kl:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case $l:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case go:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yc:case _c:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(i){switch(i){case _n:case Qh:return{byteLength:1,components:1};case na:case eu:case Cn:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case Fn:case Wl:case Bn:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function am(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let b=u[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tb=`#ifdef USE_ALPHAHASH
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
#endif`,nb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ab=`#ifdef USE_AOMAP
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
#endif`,ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lb=`#ifdef USE_BATCHING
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
#endif`,cb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ub=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,db=`#ifdef USE_IRIDESCENCE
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
#endif`,pb=`#ifdef USE_BUMPMAP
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
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wb=`#define PI 3.141592653589793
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
} // validated`,Sb=`vec3 transformedNormal = objectNormal;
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
#endif`,Tb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ob=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zb=`#ifdef USE_GRADIENTMAP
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
}`,Gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yb=`PhysicalMaterial material;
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
#endif`,Zb=`uniform sampler2D dfgLUT;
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
}`,$b=`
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
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,Av=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:eb,alphahash_pars_fragment:tb,alphamap_fragment:nb,alphamap_pars_fragment:ib,alphatest_fragment:sb,alphatest_pars_fragment:rb,aomap_fragment:ab,aomap_pars_fragment:ob,batching_pars_vertex:lb,batching_vertex:cb,begin_vertex:hb,beginnormal_vertex:ub,bsdfs:fb,iridescence_fragment:db,bumpmap_pars_fragment:pb,clipping_planes_fragment:mb,clipping_planes_pars_fragment:gb,clipping_planes_pars_vertex:bb,clipping_planes_vertex:xb,color_fragment:vb,color_pars_fragment:yb,color_pars_vertex:_b,color_vertex:Mb,common:wb,defaultnormal_vertex:Sb,displacementmap_pars_vertex:Tb,displacementmap_vertex:Ab,emissivemap_fragment:Eb,emissivemap_pars_fragment:Rb,colorspace_fragment:Cb,colorspace_pars_fragment:Pb,envmap_fragment:Ib,envmap_common_pars_fragment:Lb,envmap_pars_fragment:Db,envmap_pars_vertex:Fb,envmap_physical_pars_fragment:qb,envmap_vertex:Nb,fog_vertex:Ub,fog_pars_vertex:Ob,fog_fragment:kb,fog_pars_fragment:Bb,gradientmap_pars_fragment:zb,lightmap_pars_fragment:Gb,lights_lambert_fragment:Hb,lights_lambert_pars_fragment:Vb,lights_pars_begin:Wb,lights_toon_fragment:Xb,lights_toon_pars_fragment:jb,lights_phong_fragment:Kb,lights_phong_pars_fragment:Jb,lights_physical_fragment:Yb,lights_physical_pars_fragment:Zb,lights_fragment_begin:$b,lights_fragment_maps:Qb,lights_fragment_end:ex,lightprobes_pars_fragment:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:bx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:_x,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Ex,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Ox,shadowmask_pars_fragment:kx,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:Gx,skinnormal_vertex:Hx,specularmap_fragment:Vx,specularmap_pars_fragment:Wx,tonemapping_fragment:qx,tonemapping_pars_fragment:Xx,transmission_fragment:jx,transmission_pars_fragment:Kx,uv_pars_fragment:Jx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:$x,background_vert:Qx,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:av,distance_vert:ov,distance_frag:lv,equirect_vert:cv,equirect_frag:hv,linedashed_vert:uv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:bv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:_v,meshphong_frag:Mv,meshphysical_vert:wv,meshphysical_frag:Sv,meshtoon_vert:Tv,meshtoon_frag:Av,points_vert:Ev,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},Oe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Si={basic:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Mn([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Mn([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Mn([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Mn([Oe.lights,Oe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Si.physical={uniforms:Mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Ic={r:0,b:0,g:0},Dv=new Ge,om=new ot;om.set(-1,0,0,0,1,0,0,0,1);function Fv(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let v=x.backgroundBlurriness>0;_=e.get(_,v)}return _}function g(x){let _=!1,v=d(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,_){let v=d(_);v&&v.isCubeTexture?(c===void 0&&(c=new ye(new Tt(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:ir(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(om),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new dn(2,2),new Lt({name:"BackgroundMaterial",uniforms:ir(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Ic,mu(i)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,_,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:b,dispose:p}}function Nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(F,U,W,I,H){let te=!1,$=u(F,I,W,U);r!==$&&(r=$,c(r.object)),te=d(F,I,W,H),te&&g(F,I,W,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,v(F,U,W,I),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,U,W,I){let H=I.wireframe===!0,te=n[U.id];te===void 0&&(te={},n[U.id]=te);let $=F.isInstancedMesh===!0?F.id:0,G=te[$];G===void 0&&(G={},te[$]=G);let B=G[W.id];B===void 0&&(B={},G[W.id]=B);let V=B[H];return V===void 0&&(V=f(l()),B[H]=V),V}function f(F){let U=[],W=[],I=[];for(let H=0;H<t;H++)U[H]=0,W[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:I,object:F,attributes:{},index:null}}function d(F,U,W,I){let H=r.attributes,te=U.attributes,$=0,G=W.getAttributes();for(let B in G)if(G[B].location>=0){let L=H[B],j=te[B];if(j===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),L===void 0||L.attribute!==j||j&&L.data!==j.data)return!0;$++}return r.attributesNum!==$||r.index!==I}function g(F,U,W,I){let H={},te=U.attributes,$=0,G=W.getAttributes();for(let B in G)if(G[B].location>=0){let L=te[B];L===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(L=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(L=F.instanceColor));let j={};j.attribute=L,L&&L.data&&(j.data=L.data),H[B]=j,$++}r.attributes=H,r.attributesNum=$,r.index=I}function b(){let F=r.newAttributes;for(let U=0,W=F.length;U<W;U++)F[U]=0}function m(F){p(F,0)}function p(F,U){let W=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;W[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),H[F]!==U&&(i.vertexAttribDivisor(F,U),H[F]=U)}function x(){let F=r.newAttributes,U=r.enabledAttributes;for(let W=0,I=U.length;W<I;W++)U[W]!==F[W]&&(i.disableVertexAttribArray(W),U[W]=0)}function _(F,U,W,I,H,te,$){$===!0?i.vertexAttribIPointer(F,U,W,H,te):i.vertexAttribPointer(F,U,W,I,H,te)}function v(F,U,W,I){b();let H=I.attributes,te=W.getAttributes(),$=U.defaultAttributeValues;for(let G in te){let B=te[G];if(B.location>=0){let V=H[G];if(V===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(V=F.instanceColor)),V!==void 0){let L=V.normalized,j=V.itemSize,le=e.get(V);if(le===void 0)continue;let K=le.buffer,se=le.type,pe=le.bytesPerElement,Ae=se===i.INT||se===i.UNSIGNED_INT||V.gpuType===Wl;if(V.isInterleavedBufferAttribute){let fe=V.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,it=V.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ke=0;ke<B.locationSize;ke++)p(B.location+ke,fe.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ke=0;ke<B.locationSize;ke++)m(B.location+ke);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ke=0;ke<B.locationSize;ke++)_(B.location+ke,j/B.locationSize,se,L,Le*pe,(it+j/B.locationSize*ke)*pe,Ae)}else{if(V.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe,V.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let fe=0;fe<B.locationSize;fe++)_(B.location+fe,j/B.locationSize,se,L,j*pe,j/B.locationSize*fe*pe,Ae)}}else if($!==void 0){let L=$[G];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(B.location,L);break;case 3:i.vertexAttrib3fv(B.location,L);break;case 4:i.vertexAttrib4fv(B.location,L);break;default:i.vertexAttrib1fv(B.location,L)}}}}x()}function M(){D();for(let F in n){let U=n[F];for(let W in U){let I=U[W];for(let H in I){let te=I[H];for(let $ in te)h(te[$].object),delete te[$];delete I[H]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let U=n[F.id];for(let W in U){let I=U[W];for(let H in I){let te=I[H];for(let $ in te)h(te[$].object),delete te[$];delete I[H]}}delete n[F.id]}function y(F){for(let U in n){let W=n[U];for(let I in W){let H=W[I];if(H[F.id]===void 0)continue;let te=H[F.id];for(let $ in te)h(te[$].object),delete te[$];delete H[F.id]}}}function w(F){for(let U in n){let W=n[U],I=F.isInstancedMesh===!0?F.id:0,H=W[I];if(H!==void 0){for(let te in H){let $=H[te];for(let G in $)h($[G].object),delete $[G];delete H[te]}delete W[I],Object.keys(W).length===0&&delete n[U]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function Uv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ov(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Nn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==_n&&y!==Bn&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,maxSamples:M,samples:T}}function kv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let M=0;M!==_;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==b;++_,v+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var wo=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tt(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Yi});r.uniforms.tEquirect.value=t;let a=new ye(s,r),o=t.minFilter;return t.minFilter===pn&&(t.minFilter=wt),new Yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bp=256,Bv=3,zv=20,lm=256,cm=16,Gv=3,Hv=new P,Vv=new De,aa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new ye(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Vv));let m=new Yr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bp,fu(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===ea?this._setSize(e.image.length===0?Bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zp(e,!1,!1),n=Math.log2(e)-Bv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qs||e.mapping===ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wv(),this._integrationMaterial=qv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function zp(i,e,t){return new wo(i,{minFilter:pn,generateMipmaps:e,type:Cn,colorSpace:An,depthBuffer:t})}function So(i,e,t){return new Lt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:jt,blending:Yi,depthTest:!1,depthWrite:!1})}function Wv(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lm}u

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
	`)}function qv(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cm}},`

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
	`)}function Xv(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zv}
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
	`)}function Gp(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hp(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Gl||d===Hl)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new wo(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Gl||d===Hl,b=d===Qs||d===ea;if(g||b){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new aa(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new aa(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Gl?f.mapping=Qs:d===Hl&&(f.mapping=ea),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Kv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ks("WebGLRenderer: "+n+" extension not supported."),s}}}function Jv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,_=m.count>=65535?Xa:qa,v=new _(Math.ceil(x/3)*6,1),M=v.array;if(b!==null){let y=b.array;p=b.version;for(let w=0,D=0;w<x;w+=3){let C=y[w+0],F=y[w+1],U=y[w+2];M[D++]=C,M[D++]=F,M[D++]=F,M[D++]=U,M[D++]=U,M[D++]=C}}else{p=m.version;for(let y=0,w=0;y<x;y+=3){let D=y+0,C=y+1,F=y+2;M[w++]=D,M[w++]=C,M[w++]=C,M[w++]=F,M[w++]=F,M[w++]=D}}v.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Yv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $v(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let v=o.attributes.position.count*_,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*M*4*u),y=new Va(T,v,M,u);y.type=Bn,y.needsUpdate=!0;let w=_*4;for(let C=0;C<u;C++){let F=m[C],U=p[C],W=x[C],I=v*M*4*C;for(let H=0;H<F.count;H++){let te=H*w;d===!0&&(s.fromBufferAttribute(F,H),T[I+te+0]=s.x,T[I+te+1]=s.y,T[I+te+2]=s.z,T[I+te+3]=0),g===!0&&(s.fromBufferAttribute(U,H),T[I+te+4]=s.x,T[I+te+5]=s.y,T[I+te+6]=s.z,T[I+te+7]=0),b===!0&&(s.fromBufferAttribute(W,H),T[I+te+8]=s.x,T[I+te+9]=s.y,T[I+te+10]=s.z,T[I+te+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new tt(v,M)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ey={[Xh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function ty(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,u),d=new vi(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,x=null,_=[],v=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),l!==null&&l.setSize(M,T);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(M,T)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let T=a.width,y=a.height;_.length>0&&o===null&&(o=new ln(T,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(T,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&_.some(D=>D.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new $n(T,y),r===!0&&(c.format=$i,c.type=tr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let D=0;D<_.length;D++){let C=_[D];C.setSize&&C.setSize(T,y),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,T){if(m||M.toneMapping===_i&&_.length===0)return!1;if(x=T,T!==null){let y=T.width,w=T.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return v===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=_i,!0},this.hasRenderPass=function(){return v},this.end=function(M,T){M.toneMapping=p,m=!0;let y=a,w=o;for(let D=0;D<_.length;D++){let C=_[D];C.enabled!==!1&&(C.render(M,w,y,T),C.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(g!==M.outputColorSpace||b!==M.toneMapping){g=M.outputColorSpace,b=M.toneMapping,u.defines={},mt.getTransfer(g)===Rt&&(u.defines.SRGB_TRANSFER="");let D=ey[b];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(x),M.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var hm=new Vt,um=new $n(1,1),fm=new eo(1),dm=new Va,pm=new Sl,mm=new Qa,Vp=[],Wp=[],qp=new Float32Array(16),Xp=new Float32Array(9),jp=new Float32Array(4);function oa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Wp[e];t===void 0&&(t=new Int32Array(e),Wp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),sn(t,n)}}function oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),sn(t,n)}}function ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;qp.set(n),i.uniformMatrix4fv(this.addr,!1,qp),sn(t,n)}}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Nc(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(um):r=hm,t.setTexture2D(e||r,s)}function xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pm,s)}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(fm):r=mm,t.setTextureCube(e||r,s)}function yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dm,s)}function _y(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return fy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}}function My(i,e){i.uniform1fv(this.addr,e)}function wy(i,e){let t=oa(e,this.size,2);i.uniform2fv(this.addr,t)}function Sy(i,e){let t=oa(e,this.size,3);i.uniform3fv(this.addr,t)}function Ty(i,e){let t=oa(e,this.size,4);i.uniform4fv(this.addr,t)}function Ay(i,e){let t=oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ey(i,e){let t=oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ry(i,e){let t=oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cy(i,e){i.uniform1iv(this.addr,e)}function Py(i,e){i.uniform2iv(this.addr,e)}function Iy(i,e){i.uniform3iv(this.addr,e)}function Ly(i,e){i.uniform4iv(this.addr,e)}function Dy(i,e){i.uniform1uiv(this.addr,e)}function Fy(i,e){i.uniform2uiv(this.addr,e)}function Ny(i,e){i.uniform3uiv(this.addr,e)}function Uy(i,e){i.uniform4uiv(this.addr,e)}function Oy(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nc(um):a=hm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ky(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pm,r[a])}function By(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nc(fm):a=mm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zy(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dm,r[a])}function Gy(i){switch(i){case 5126:return My;case 35664:return wy;case 35665:return Sy;case 35666:return Ty;case 35674:return Ay;case 35675:return Ey;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Fy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}var Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_y(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gy(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function Kp(i,e){i.seq.push(e),i.map[e.id]=e}function Hy(i,e,t){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),a=Su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kp(t,c===void 0?new Au(o,i,e):new Eu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ru(o),Kp(t,u)),t=u}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vy=37297,Wy=0;function qy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yp=new ot;function Xy(i){mt._getMatrix(Yp,mt.workingColorSpace,i);let e=`mat3( ${Yp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qy(i.getShaderSource(e),o)}else return r}function jy(i,e){let t=Xy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[Xh]:"Linear",[jh]:"Reinhard",[Kh]:"Cineon",[Jh]:"ACESFilmic",[Zh]:"AgX",[ho]:"Neutral",[Yh]:"Custom"};function Jy(i,e){let t=Ky[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new P;function Yy(){mt.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function $y(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mo(i){return i!==""}function $p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(e_,t_)}function t_(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cu(t)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(i){return i.replace(n_,i_)}function i_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var s_={[$s]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function r_(i){return s_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a_={[ea]:"ENVMAP_MODE_REFRACTION"};function o_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l_={[zl]:"ENVMAP_BLENDING_MULTIPLY",[bp]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function c_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l_[i.combine]||"ENVMAP_BLENDING_NONE"}function h_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=r_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o_(t),u=c_(t),f=Zy(t),d=$y(r),g=s.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mo).join(`
`),m.length>0&&(m+=`
`)):(b=[tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),m=[tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?lt.tonemapping_pars_fragment:"",t.toneMapping!==_i?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,jy("linearToOutputTexel",t.outputColorSpace),Yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),a=Cu(a),a=$p(a,t),a=Qp(a,t),o=Cu(o),o=$p(o,t),o=Qp(o,t),a=em(a),o=em(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+b+a,_=p+m+o,v=Jp(s,s.VERTEX_SHADER,x),M=Jp(s,s.FRAGMENT_SHADER,_);s.attachShader(g,v),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(v)||"",W=s.getShaderInfoLog(M)||"",I=F.trim(),H=U.trim(),te=W.trim(),$=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,M);else{let B=Zp(s,v,"vertex"),V=Zp(s,M,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+B+`
`+V)}else I!==""?$e("WebGLProgram: Program Info Log:",I):(H===""||te==="")&&(G=!1);G&&(C.diagnostics={runnable:$,programLog:I,vertexShader:{log:H,prefix:b},fragmentShader:{log:te,prefix:m}})}s.deleteShader(v),s.deleteShader(M),y=new ra(s,g),w=Qy(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Vy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=M,this}var u_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}};function f_(i){return i===bs||i===go||i===bo}function d_(i,e,t,n,s,r){let a=new Wa,o=new Pu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,D,C,F,U){let W=C.fog,I=F.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=e.get(y.envMap||H,te),G=f[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,L=V!==void 0?V.length:0,j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let le,K,se,pe;if(G){let Re=Si[G];le=Re.vertexShader,K=Re.fragmentShader}else{le=y.vertexShader,K=y.fragmentShader;let Re=o.getVertexShaderStage(y),bt=o.getFragmentShaderStage(y);o.update(y,Re,bt),se=Re.id,pe=bt.id}let Ae=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Le=F.isInstancedMesh===!0,it=F.isBatchedMesh===!0,ke=!!y.map,Xe=!!y.matcap,Ve=!!$,Fe=Ve&&$.isPMREMTexture===!0,O=!!y.aoMap,X=!!y.lightMap,he=!!y.bumpMap&&y.wireframe===!1,oe=!!y.normalMap,Te=!!y.displacementMap,ve=!!y.emissiveMap,Ce=!!y.metalnessMap,Ye=!!y.roughnessMap,nt=y.anisotropy>0,N=y.clearcoat>0,q=y.diffuseRoughness>0,ge=y.dispersion>0,ue=y.retroreflectivity>0,ae=y.iridescence>0,Ne=y.sheen>0,xe=y.transmission>0,Se=nt&&!!y.anisotropyMap,E=N&&!!y.clearcoatMap,S=N&&!!y.clearcoatNormalMap,J=N&&!!y.clearcoatRoughnessMap,me=q&&!!y.diffuseRoughnessMap,ce=ae&&!!y.iridescenceMap,Me=ae&&!!y.iridescenceThicknessMap,Ee=Ne&&!!y.sheenColorMap,ie=Ne&&!!y.sheenRoughnessMap,Y=!!y.specularMap,Q=!!y.specularColorMap,R=!!y.specularIntensityMap,Z=xe&&!!y.transmissionMap,k=xe&&!!y.thicknessMap,de=!!y.gradientMap,be=!!y.alphaMap,_e=y.alphaTest>0,Ue=!!y.alphaHash,rt=!!y.extensions,we=_i;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(we=i.toneMapping);let He=Fe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Qe={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:K,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:it,batchingColor:it&&F._colorsTexture!==null,instancing:Le,instancingColor:Le&&F.instanceColor!==null,instancingMorph:Le&&F.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:Xe,envMap:Ve,envMapMode:Ve&&$.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?He.length-1:null,envMapSize:Fe?He[0].width:null,aoMap:O,lightMap:X,bumpMap:he,normalMap:oe,displacementMap:Te,emissiveMap:ve,normalMapObjectSpace:oe&&y.normalMapType===wp,normalMapTangentSpace:oe&&y.normalMapType===vo,packedNormalMap:oe&&y.normalMapType===vo&&f_(y.normalMap.format),metalnessMap:Ce,roughnessMap:Ye,anisotropy:nt,anisotropyMap:Se,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:q,diffuseRoughnessMap:me,dispersion:ge,retroreflection:ue,iridescence:ae,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:Ne,sheenColorMap:Ee,sheenRoughnessMap:ie,specularMap:Y,specularColorMap:Q,specularIntensityMap:R,transmission:xe,transmissionMap:Z,thicknessMap:k,gradientMap:de,opaque:y.transparent===!1&&y.blending===$r&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:_e,alphaHash:Ue,combine:y.combine,mapUv:ke&&d(y.map.channel),aoMapUv:O&&d(y.aoMap.channel),lightMapUv:X&&d(y.lightMap.channel),bumpMapUv:he&&d(y.bumpMap.channel),normalMapUv:oe&&d(y.normalMap.channel),displacementMapUv:Te&&d(y.displacementMap.channel),emissiveMapUv:ve&&d(y.emissiveMap.channel),metalnessMapUv:Ce&&d(y.metalnessMap.channel),roughnessMapUv:Ye&&d(y.roughnessMap.channel),anisotropyMapUv:Se&&d(y.anisotropyMap.channel),clearcoatMapUv:E&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(y.sheenRoughnessMap.channel),specularMapUv:Y&&d(y.specularMap.channel),specularColorMapUv:Q&&d(y.specularColorMap.channel),specularIntensityMapUv:R&&d(y.specularIntensityMap.channel),transmissionMapUv:Z&&d(y.transmissionMap.channel),thicknessMapUv:k&&d(y.thicknessMap.channel),alphaMapUv:be&&d(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(oe||nt),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(ke||be),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&oe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function b(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)w.push(D),w.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(w,y),p(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function p(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let w=f[y.type],D;if(w){let C=Si[w];D=Up.clone(C.uniforms)}else D=y.uniforms;return D}function _(y,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new h_(i,w,y,s),c.push(D),h.set(w,D)),D}function v(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:_,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:T}}function p_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function im(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,m,p){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=m,x.group=p),e++,x}function l(f,d,g,b,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(f,d,g,b,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(f,d,g,b,m,p){let x=o(f,d,g,b,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||m_),n.length>1&&n.sort(d||nm),s.length>1&&s.sort(d||nm)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function g_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new im,i.set(n,[a])):s>=r.length?(a=new im,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function b_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function x_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v_=0;function y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function __(i){let e=new b_,t=x_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ge,a=new Ge;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,_=0,v=0,M=0,T=0,y=0,w=0,D=0,C=0;c.sort(y_);for(let U=0,W=c.length;U<W;U++){let I=c[U],H=I.color,te=I.intensity,$=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*te,u+=H.g*te,f+=H.b*te;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],te);C++}else if(I.isSunLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,L=t.get(I);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=L,n.sunShadowMap[g]=G;let j=V.getViewportCount();for(let le=0;le<j;le++)n.sunShadowMatrix[b+le]=V.getMatrix(le),n.sunShadowCascade[b+le]=V._cascadeData[le];b+=j,g++}n.sun[d]=B,d++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,L=t.get(I);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=B,m++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(H).multiplyScalar(te),B.distance=$,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[x]=B;let V=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[x]=V.matrix,I.castShadow){let L=t.get(I);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=G,y++}x++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(H).multiplyScalar(te),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=B,_++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let V=I.shadow,L=t.get(I);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,n.pointShadow[p]=L,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=B,p++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(te),B.groundColor.copy(I.groundColor).multiplyScalar(te),n.hemi[v]=B,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==x||F.rectAreaLength!==_||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==M||F.numPointShadows!==T||F.numSpotShadows!==y||F.numSpotMaps!==w||F.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,F.sunLength=d,F.directionalLength=m,F.pointLength=p,F.spotLength=x,F.rectAreaLength=_,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=M,F.numPointShadows=T,F.numSpotShadows=y,F.numSpotMaps=w,F.numLightProbes=C,n.version=v_++)}function l(c,h){let u=0,f=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let v=c[x];if(v.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(v.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function sm(i){let e=new __(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function M_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sm(i),e.set(s,[o])):r>=a.length?(o=new sm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,T_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],A_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],rm=new Ge,_o=new P,Tu=new P;function E_(i,e,t){let n=new ps,s=new tt,r=new tt,a=new ht,o=new ms,l=new Cl,c={},h=t.maxTextureSize,u={[yn]:jt,[jt]:yn,[Ot]:Ot},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:w_,fragmentShader:S_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ye(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let p=this.type;this.render=function(T,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===tp&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=p!==this.type;W&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=T.length;I<H;I++){let te=T[I],$=te.shadow;if($===void 0){$e("WebGLShadowMap:",te,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let G=$.getFrameExtents();s.multiply(G),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,$.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=B,$.map===null||W===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Zr){if(te.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ln(s.x,s.y,{format:bs,type:Cn,minFilter:wt,magFilter:wt,generateMipmaps:!1}),$.map.texture.name=te.name+".shadowMap",$.map.depthTexture=new $n(s.x,s.y,Bn),$.map.depthTexture.name=te.name+".shadowMapDepth",$.map.depthTexture.format=ri,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ht,$.map.depthTexture.magFilter=Ht}else te.isPointLight?($.map=new wo(s.x),$.map.depthTexture=new eo(s.x,Fn)):($.map=new ln(s.x,s.y),$.map.depthTexture=new $n(s.x,s.y,Fn)),$.map.depthTexture.name=te.name+".shadowMap",$.map.depthTexture.format=ri,this.type===$s?($.map.depthTexture.compareFunction=B?ou:yo,$.map.depthTexture.minFilter=wt,$.map.depthTexture.magFilter=wt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ht,$.map.depthTexture.magFilter=Ht);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let V=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();te.isPointLight!==!0&&$.updateMatrices(te,w);let L=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let j=0;j<V;j++){let le=$.getCamera(j);if(te.isPointLight){let K=$.camera,se=$.matrix,pe=te.distance||K.far;pe!==K.far&&(K.far=pe,K.updateProjectionMatrix()),_o.setFromMatrixPosition(te.matrixWorld),K.position.copy(_o),Tu.copy(K.position),Tu.add(T_[j]),K.up.copy(A_[j]),K.lookAt(Tu),K.updateMatrixWorld(),se.makeTranslation(-_o.x,-_o.y,-_o.z),rm.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$._frustum.setFromProjectionMatrix(rm,K.coordinateSystem,K.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,j),i.clear();else{j===0&&(i.setRenderTarget($.map),i.clear());let K=$.getViewport(j);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}n=$.getFrustum(j),v(y,w,le,te,L,this.type)}$.isPointLightShadow!==!0&&this.type===Zr&&x($,w),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,F)};function x(T,y){let w=e.update(b);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(s.x,s.y,{format:bs,type:Cn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,w,f,b,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,w,d,b,null)}function _(T,y,w,D){let C=null,F=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)C=F;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=C.uuid,W=y.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let H=I[W];H===void 0&&(H=C.clone(),I[W]=H,y.addEventListener("dispose",M)),C=H}if(C.visible=y.visible,C.wireframe=y.wireframe,D===Zr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=w}return C}function v(T,y,w,D,C,F){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Zr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let I=e.update(T),H=T.material;if(Array.isArray(H)){let te=I.groups;for(let $=0,G=te.length;$<G;$++){let B=te[$],V=H[B.materialIndex];if(V&&V.visible){let L=_(T,V,D,F);T.onBeforeShadow(i,T,y,w,I,L,B),i.renderBufferDirect(w,null,I,L,T,B),T.onAfterShadow(i,T,y,w,I,L,B)}}}else if(H.visible){let te=_(T,H,D,F);T.onBeforeShadow(i,T,y,w,I,te,null),i.renderBufferDirect(w,null,I,te,T,null),T.onAfterShadow(i,T,y,w,I,te,null)}}let W=T.children;for(let I=0,H=W.length;I<H;I++)v(W[I],y,w,D,C,F)}function M(T){T.target.removeEventListener("dispose",M);for(let w in c){let D=c[w],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function R_(i,e){function t(){let R=!1,Z=new ht,k=null,de=new ht(0,0,0,0);return{setMask:function(be){k!==be&&!R&&(i.colorMask(be,be,be,be),k=be)},setLocked:function(be){R=be},setClear:function(be,_e,Ue,rt,we){we===!0&&(be*=rt,_e*=rt,Ue*=rt),Z.set(be,_e,Ue,rt),de.equals(Z)===!1&&(i.clearColor(be,_e,Ue,rt),de.copy(Z))},reset:function(){R=!1,k=null,de.set(-1,0,0,0)}}}function n(){let R=!1,Z=!1,k=null,de=null,be=null;return{setReversed:function(_e){if(Z!==_e){let Ue=e.get("EXT_clip_control");_e?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Z=_e;let rt=be;be=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(_e){_e?fe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(_e){k!==_e&&!R&&(i.depthMask(_e),k=_e)},setFunc:function(_e){if(Z&&(_e=Dp[_e]),de!==_e){switch(_e){case gl:i.depthFunc(i.NEVER);break;case Fr:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=_e}},setLocked:function(_e){R=_e},setClear:function(_e){be!==_e&&(be=_e,Z&&(_e=1-_e),i.clearDepth(_e))},reset:function(){R=!1,k=null,de=null,be=null,Z=!1}}}function s(){let R=!1,Z=null,k=null,de=null,be=null,_e=null,Ue=null,rt=null,we=null;return{setTest:function(He){R||(He?fe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(He){Z!==He&&!R&&(i.stencilMask(He),Z=He)},setFunc:function(He,Qe,Re){(k!==He||de!==Qe||be!==Re)&&(i.stencilFunc(He,Qe,Re),k=He,de=Qe,be=Re)},setOp:function(He,Qe,Re){(_e!==He||Ue!==Qe||rt!==Re)&&(i.stencilOp(He,Qe,Re),_e=He,Ue=Qe,rt=Re)},setLocked:function(He){R=He},setClear:function(He){we!==He&&(i.clearStencil(He),we=He)},reset:function(){R=!1,Z=null,k=null,de=null,be=null,_e=null,Ue=null,rt=null,we=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],b=null,m=!1,p=null,x=null,_=null,v=null,M=null,T=null,y=null,w=new De(0,0,0),D=0,C=!1,F=null,U=null,W=null,I=null,H=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),$=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),$=G>=2);let V=null,L={},j=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),K=new ht().fromArray(j),se=new ht().fromArray(le);function pe(R,Z,k,de){let be=new Uint8Array(4),_e=i.createTexture();i.bindTexture(R,_e),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<k;Ue++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Z+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return _e}let Ae={};Ae[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Nr),he(!1),oe(Gh),fe(i.CULL_FACE),O(Yi);function fe(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Le(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function it(R,Z){return f[R]!==Z?(i.bindFramebuffer(R,Z),f[R]=Z,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Z),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function ke(R,Z){let k=g,de=!1;if(R){k=d.get(Z),k===void 0&&(k=[],d.set(Z,k));let be=R.textures;if(k.length!==be.length||k[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ue=be.length;_e<Ue;_e++)k[_e]=i.COLOR_ATTACHMENT0+_e;k.length=be.length,de=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,de=!0);de&&i.drawBuffers(k)}function Xe(R){return b!==R?(i.useProgram(R),b=R,!0):!1}let Ve={[Rn]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};Ve[sp]=i.MIN,Ve[rp]=i.MAX;let Fe={[Qr]:i.ZERO,[en]:i.ONE,[ap]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[Zi]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(R,Z,k,de,be,_e,Ue,rt,we,He){if(R===Yi){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),R!==yi){if(R!==p||He!==C){if((x!==Rn||M!==Rn)&&(i.blendEquation(i.FUNC_ADD),x=Rn,M=Rn),He)switch(R){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",R);break}else switch(R){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",R);break}_=null,v=null,T=null,y=null,w.set(0,0,0),D=0,p=R,C=He}return}be=be||Z,_e=_e||k,Ue=Ue||de,(Z!==x||be!==M)&&(i.blendEquationSeparate(Ve[Z],Ve[be]),x=Z,M=be),(k!==_||de!==v||_e!==T||Ue!==y)&&(i.blendFuncSeparate(Fe[k],Fe[de],Fe[_e],Fe[Ue]),_=k,v=de,T=_e,y=Ue),(rt.equals(w)===!1||we!==D)&&(i.blendColor(rt.r,rt.g,rt.b,we),w.copy(rt),D=we),p=R,C=!1}function X(R,Z){R.side===Ot?Le(i.CULL_FACE):fe(i.CULL_FACE);let k=R.side===jt;Z&&(k=!k),he(k),R.blending===$r&&R.transparent===!1?O(Yi):O(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let de=R.stencilWrite;o.setTest(de),de&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ve(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function oe(R){R!==Qd?(fe(i.CULL_FACE),R!==U&&(R===Gh?i.cullFace(i.BACK):R===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),U=R}function Te(R){R!==W&&($&&i.lineWidth(R),W=R)}function ve(R,Z,k){R?(fe(i.POLYGON_OFFSET_FILL),(I!==Z||H!==k)&&(I=Z,H=k,a.getReversed()&&(Z=-Z,k=-k),i.polygonOffset(Z,k))):Le(i.POLYGON_OFFSET_FILL)}function Ce(R){R?fe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Ye(R){R===void 0&&(R=i.TEXTURE0+te-1),V!==R&&(i.activeTexture(R),V=R)}function nt(R,Z,k){k===void 0&&(V===null?k=i.TEXTURE0+te-1:k=V);let de=L[k];de===void 0&&(de={type:void 0,texture:void 0},L[k]=de),(de.type!==R||de.texture!==Z)&&(V!==k&&(i.activeTexture(k),V=k),i.bindTexture(R,Z||Ae[R]),de.type=R,de.texture=Z)}function N(){let R=L[V];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function ue(){try{i.texSubImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function ae(){try{i.texSubImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function Se(){try{i.texStorage2D(...arguments)}catch(R){at("WebGLState:",R)}}function E(){try{i.texStorage3D(...arguments)}catch(R){at("WebGLState:",R)}}function S(){try{i.texImage2D(...arguments)}catch(R){at("WebGLState:",R)}}function J(){try{i.texImage3D(...arguments)}catch(R){at("WebGLState:",R)}}function me(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function ce(R,Z){u[R]!==Z&&(i.pixelStorei(R,Z),u[R]=Z)}function Me(R){K.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),K.copy(R))}function Ee(R){se.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),se.copy(R))}function ie(R,Z){let k=c.get(Z);k===void 0&&(k=new WeakMap,c.set(Z,k));let de=k.get(R);de===void 0&&(de=i.getUniformBlockIndex(Z,R.name),i.uniformBlockBinding(Z,de,de),k.set(R,de))}function Y(R,Z,k){let be=c.get(Z).get(R);l[be]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,k),l[be]=k)}function Q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,L={},f={},l={},d=new WeakMap,g=[],b=null,m=!1,p=null,x=null,_=null,v=null,M=null,T=null,y=null,w=new De(0,0,0),D=0,C=!1,F=null,U=null,W=null,I=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:it,drawBuffers:ke,useProgram:Xe,setBlending:O,setMaterial:X,setFlipSided:he,setCullFace:oe,setLineWidth:Te,setPolygonOffset:ve,setScissorTest:Ce,activeTexture:Ye,bindTexture:nt,unbindTexture:N,compressedTexImage2D:q,compressedTexImage3D:ge,texImage2D:S,texImage3D:J,pixelStorei:ce,getParameter:me,updateUBOMapping:ie,uniformBlockBinding:Y,texStorage2D:Se,texStorage3D:E,texSubImage2D:ue,texSubImage3D:ae,compressedTexSubImage2D:Ne,compressedTexSubImage3D:xe,scissor:Me,viewport:Ee,reset:Q}}function C_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,S){return m?new OffscreenCanvas(E,S):kr("canvas")}function x(E,S,J){let me=1,ce=Se(E);if((ce.width>J||ce.height>J)&&(me=J/Math.max(ce.width,ce.height)),me<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Me=Math.floor(me*ce.width),Ee=Math.floor(me*ce.height);f===void 0&&(f=p(Me,Ee));let ie=S?p(Me,Ee):f;return ie.width=Me,ie.height=Ee,ie.getContext("2d").drawImage(E,0,0,Me,Ee),$e("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Ee+")."),ie}else return"data"in E&&$e("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),E;return E}function _(E){return E.generateMipmaps}function v(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,S,J,me,ce,Me=!1){if(E!==null){if(i[E]!==void 0)return i[E];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Ee;me&&(Ee=e.get("EXT_texture_norm16"),Ee||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===i.RED&&(J===i.FLOAT&&(ie=i.R32F),J===i.HALF_FLOAT&&(ie=i.R16F),J===i.UNSIGNED_BYTE&&(ie=i.R8),J===i.UNSIGNED_SHORT&&Ee&&(ie=Ee.R16_EXT),J===i.SHORT&&Ee&&(ie=Ee.R16_SNORM_EXT)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.R8UI),J===i.UNSIGNED_SHORT&&(ie=i.R16UI),J===i.UNSIGNED_INT&&(ie=i.R32UI),J===i.BYTE&&(ie=i.R8I),J===i.SHORT&&(ie=i.R16I),J===i.INT&&(ie=i.R32I)),S===i.RG&&(J===i.FLOAT&&(ie=i.RG32F),J===i.HALF_FLOAT&&(ie=i.RG16F),J===i.UNSIGNED_BYTE&&(ie=i.RG8),J===i.UNSIGNED_SHORT&&Ee&&(ie=Ee.RG16_EXT),J===i.SHORT&&Ee&&(ie=Ee.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RG8UI),J===i.UNSIGNED_SHORT&&(ie=i.RG16UI),J===i.UNSIGNED_INT&&(ie=i.RG32UI),J===i.BYTE&&(ie=i.RG8I),J===i.SHORT&&(ie=i.RG16I),J===i.INT&&(ie=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),J===i.UNSIGNED_INT&&(ie=i.RGB32UI),J===i.BYTE&&(ie=i.RGB8I),J===i.SHORT&&(ie=i.RGB16I),J===i.INT&&(ie=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),J===i.UNSIGNED_INT&&(ie=i.RGBA32UI),J===i.BYTE&&(ie=i.RGBA8I),J===i.SHORT&&(ie=i.RGBA16I),J===i.INT&&(ie=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_SHORT&&Ee&&(ie=Ee.RGB16_EXT),J===i.SHORT&&Ee&&(ie=Ee.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),S===i.RGBA){let Y=Me?Ga:mt.getTransfer(ce);J===i.FLOAT&&(ie=i.RGBA32F),J===i.HALF_FLOAT&&(ie=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ie=Y===Rt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ee&&(ie=Ee.RGBA16_EXT),J===i.SHORT&&Ee&&(ie=Ee.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(E,S){let J;return E?S===null||S===Fn||S===tr?J=i.DEPTH24_STENCIL8:S===Bn?J=i.DEPTH32F_STENCIL8:S===na&&(J=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fn||S===tr?J=i.DEPTH_COMPONENT24:S===Bn?J=i.DEPTH_COMPONENT32F:S===na&&(J=i.DEPTH_COMPONENT16),J}function w(E,S){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ht&&E.minFilter!==wt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function D(E){let S=new WeakRef(E);n.get(E).__ref=S,g.add(S),b.register(E,S,S)}function C(E){let S=n.get(E).__ref;S!==void 0&&(g.delete(S),b.unregister(S))}function F(E){W(E.target)}function U(E){I(E.target)}function W(E){E.removeEventListener("dispose",F),C(E),te(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function I(E){E.removeEventListener("dispose",U),C(E),G(E)}function H(){for(let E of g){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):W(S))}g.clear(),u.clear()}function te(E){let S=n.get(E);if(S.__webglInit===void 0)return;let J=E.source,me=d.get(J);if(me){let ce=me[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&$(E),Object.keys(me).length===0&&d.delete(J)}n.remove(E)}function $(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let J=E.source,me=d.get(J);delete me[S.__cacheKey],a.memory.textures--}function G(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=E.depthTexture;if(J&&J.renderTarget===E&&W(J),E.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let Me=0;Me<S.__webglFramebuffer[ce].length;Me++)i.deleteFramebuffer(S.__webglFramebuffer[ce][Me]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let me=E.textures;for(let ce=0,Me=me.length;ce<Me;ce++){let Ee=n.get(me[ce]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(me[ce])}n.remove(E)}let B=0;function V(){B=0}function L(){return B}function j(E){B=E}function le(){let E=B;return E>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function K(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function se(E,S){let J=n.get(E);if(E.isVideoTexture&&Ne(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&J.__version!==E.version){let me=E.image;if(me===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{X(J,E,S);return}}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function pe(E,S){let J=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){X(J,E,S);return}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function Ae(E,S){let J=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){X(J,E,S);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function fe(E,S){let J=n.get(E);if(E.version>0&&J.__version!==E.version){he(J,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let Le={[Yn]:i.REPEAT,[qt]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},it={[Ht]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},ke={[Tp]:i.NEVER,[lu]:i.ALWAYS,[Ap]:i.LESS,[yo]:i.LEQUAL,[Ep]:i.EQUAL,[ou]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function Xe(E,S){if(S.type===Bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===wt||S.magFilter===ta||S.magFilter===er||S.magFilter===pn||S.minFilter===wt||S.minFilter===ta||S.minFilter===er||S.minFilter===pn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Le[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Le[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Le[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ht||S.minFilter!==er&&S.minFilter!==pn||S.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ve(E,S){let J=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",F),D(S));let me=S.source,ce=d.get(me);ce===void 0&&(ce={},d.set(me,ce));let Me=K(S);if(Me!==E.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ce[Me].usedTimes++;let Ee=ce[E.__cacheKey];Ee!==void 0&&(ce[E.__cacheKey].usedTimes--,Ee.usedTimes===0&&$(S)),E.__cacheKey=Me,E.__webglTexture=ce[Me].texture}return J}function Fe(E,S,J){return Math.floor(Math.floor(E/J)/S)}function O(E,S,J,me){let Me=E.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,me,S.data);else{Me.sort((R,Z)=>R.start-Z.start);let Ee=0;for(let R=1;R<Me.length;R++){let Z=Me[Ee],k=Me[R],de=Z.start+Z.count,be=Fe(k.start,S.width,4),_e=Fe(Z.start,S.width,4);k.start<=de+1&&be===_e&&Fe(k.start+k.count-1,S.width,4)===be?Z.count=Math.max(Z.count,k.start+k.count-Z.start):(++Ee,Me[Ee]=k)}Me.length=Ee+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),Q=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let R=0,Z=Me.length;R<Z;R++){let k=Me[R],de=Math.floor(k.start/4),be=Math.ceil(k.count/4),_e=de%S.width,Ue=Math.floor(de/S.width),rt=be,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ue,rt,we,J,me,S.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function X(E,S,J){let me=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(me=i.TEXTURE_3D);let ce=Ve(E,S),Me=S.source;t.bindTexture(me,E.__webglTexture,i.TEXTURE0+J);let Ee=n.get(Me);if(Me.version!==Ee.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let we=mt.getPrimaries(mt.workingColorSpace),He=S.colorSpace===tn?null:mt.getPrimaries(S.colorSpace),Qe=S.colorSpace===tn||we===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=x(S.image,!1,s.maxTextureSize);Y=xe(S,Y);let Q=r.convert(S.format,S.colorSpace),R=r.convert(S.type),Z=T(S.internalFormat,Q,R,S.normalized,S.colorSpace,S.isVideoTexture);Xe(me,S);let k,de=S.mipmaps,be=S.isVideoTexture!==!0,_e=Ee.__version===void 0||ce===!0,Ue=Me.dataReady,rt=w(S,Y);if(S.isDepthTexture)Z=y(S.format===$i,S.type),_e&&(be?t.texStorage2D(i.TEXTURE_2D,1,Z,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,Z,Y.width,Y.height,0,Q,R,null));else if(S.isDataTexture)if(de.length>0){be&&_e&&t.texStorage2D(i.TEXTURE_2D,rt,Z,de[0].width,de[0].height);for(let we=0,He=de.length;we<He;we++)k=de[we],be?Ue&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,k.width,k.height,Q,R,k.data):t.texImage2D(i.TEXTURE_2D,we,Z,k.width,k.height,0,Q,R,k.data);S.generateMipmaps=!1}else be?(_e&&t.texStorage2D(i.TEXTURE_2D,rt,Z,Y.width,Y.height),Ue&&O(S,Y,Q,R)):t.texImage2D(i.TEXTURE_2D,0,Z,Y.width,Y.height,0,Q,R,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){be&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Z,de[0].width,de[0].height,Y.depth);for(let we=0,He=de.length;we<He;we++)if(k=de[we],S.format!==Nn)if(Q!==null)if(be){if(Ue)if(S.layerUpdates.size>0){let Qe=xu(k.width,k.height,S.format,S.type);for(let Re of S.layerUpdates){let bt=k.data.subarray(Re*Qe/k.data.BYTES_PER_ELEMENT,(Re+1)*Qe/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Re,k.width,k.height,1,Q,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,k.width,k.height,Y.depth,Q,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,Z,k.width,k.height,Y.depth,0,k.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,k.width,k.height,Y.depth,Q,R,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,Z,k.width,k.height,Y.depth,0,Q,R,k.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{be&&_e&&t.texStorage2D(i.TEXTURE_2D,rt,Z,de[0].width,de[0].height);for(let we=0,He=de.length;we<He;we++)k=de[we],S.format!==Nn?Q!==null?be?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,k.width,k.height,Q,k.data):t.compressedTexImage2D(i.TEXTURE_2D,we,Z,k.width,k.height,0,k.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ue&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,k.width,k.height,Q,R,k.data):t.texImage2D(i.TEXTURE_2D,we,Z,k.width,k.height,0,Q,R,k.data)}else if(S.isDataArrayTexture)if(be){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,Z,Y.width,Y.height,Y.depth),Ue)if(S.layerUpdates.size>0){let we=xu(Y.width,Y.height,S.format,S.type);for(let He of S.layerUpdates){let Qe=Y.data.subarray(He*we/Y.data.BYTES_PER_ELEMENT,(He+1)*we/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,Y.width,Y.height,1,Q,R,Qe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Q,R,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,Y.width,Y.height,Y.depth,0,Q,R,Y.data);else if(S.isData3DTexture)be?(_e&&t.texStorage3D(i.TEXTURE_3D,rt,Z,Y.width,Y.height,Y.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Q,R,Y.data)):t.texImage3D(i.TEXTURE_3D,0,Z,Y.width,Y.height,Y.depth,0,Q,R,Y.data);else if(S.isFramebufferTexture){if(_e)if(be)t.texStorage2D(i.TEXTURE_2D,rt,Z,Y.width,Y.height);else{let we=Y.width,He=Y.height;for(let Qe=0;Qe<rt;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,Z,we,He,0,Q,R,null),we>>=1,He>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),Y.parentNode!==we){we.appendChild(Y),u.add(S),we.onpaint=He=>{let Qe=He.changedElements;for(let Re of u)Qe.includes(Re.image)&&(Re.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let Qe=i.RGBA,Re=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qe,Re,bt,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(be&&_e){let we=Se(de[0]);t.texStorage2D(i.TEXTURE_2D,rt,Z,we.width,we.height)}for(let we=0,He=de.length;we<He;we++)k=de[we],be?Ue&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Q,R,k):t.texImage2D(i.TEXTURE_2D,we,Z,Q,R,k);S.generateMipmaps=!1}else if(be){if(_e){let we=Se(Y);t.texStorage2D(i.TEXTURE_2D,rt,Z,we.width,we.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,R,Y)}else t.texImage2D(i.TEXTURE_2D,0,Z,Q,R,Y);_(S)&&S.mipmapsAutoUpdate===!0&&v(me),Ee.__version=Me.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function he(E,S,J){if(S.image.length!==6)return;let me=Ve(E,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+J);let Me=n.get(ce);if(ce.version!==Me.__version||me===!0){t.activeTexture(i.TEXTURE0+J);let Ee=mt.getPrimaries(mt.workingColorSpace),ie=S.colorSpace===tn?null:mt.getPrimaries(S.colorSpace),Y=S.colorSpace===tn||Ee===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let Q=S.isCompressedTexture||S.image[0].isCompressedTexture,R=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let Re=0;Re<6;Re++)!Q&&!R?Z[Re]=x(S.image[Re],!0,s.maxCubemapSize):Z[Re]=R?S.image[Re].image:S.image[Re],Z[Re]=xe(S,Z[Re]);let k=Z[0],de=r.convert(S.format,S.colorSpace),be=r.convert(S.type),_e=T(S.internalFormat,de,be,S.normalized,S.colorSpace),Ue=S.isVideoTexture!==!0,rt=Me.__version===void 0||me===!0,we=ce.dataReady,He=w(S,k);Xe(i.TEXTURE_CUBE_MAP,S);let Qe;if(S.isDepthTexture){if(_e=y(S.format===$i,S.type),rt)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,k.width,k.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,k.width,k.height,0,de,be,null)}else if(Q){Ue&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,_e,k.width,k.height);for(let Re=0;Re<6;Re++){Qe=Z[Re].mipmaps;for(let bt=0;bt<Qe.length;bt++){let Pt=Qe[bt];S.format!==Nn?de!==null?Ue?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,0,0,Pt.width,Pt.height,de,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,_e,Pt.width,Pt.height,0,Pt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,0,0,Pt.width,Pt.height,de,be,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt,_e,Pt.width,Pt.height,0,de,be,Pt.data)}}}else{if(Qe=S.mipmaps,Ue&&rt){Qe.length>0&&He++;let Re=Se(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,_e,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(R){Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Z[Re].width,Z[Re].height,de,be,Z[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,Z[Re].width,Z[Re].height,0,de,be,Z[Re].data);for(let bt=0;bt<Qe.length;bt++){let wn=Qe[bt].image[Re].image;Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,0,0,wn.width,wn.height,de,be,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,_e,wn.width,wn.height,0,de,be,wn.data)}}else{Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,de,be,Z[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,de,be,Z[Re]);for(let bt=0;bt<Qe.length;bt++){let Pt=Qe[bt];Ue?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,0,0,de,be,Pt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,bt+1,_e,de,be,Pt.image[Re])}}}_(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Me.__version=ce.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function oe(E,S,J,me,ce,Me){let Ee=r.convert(J.format,J.colorSpace),ie=r.convert(J.type),Y=T(J.internalFormat,Ee,ie,J.normalized,J.colorSpace),Q=n.get(S),R=n.get(J);if(R.__renderTarget=S,!Q.__hasExternalTextures){let Z=Math.max(1,S.width>>Me),k=Math.max(1,S.height>>Me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,Y,Z,k,S.depth,0,Ee,ie,null):t.texImage2D(ce,Me,Y,Z,k,0,Ee,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ae(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ce,R.__webglTexture,0,ue(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ce,R.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(E,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let me=S.depthTexture,ce=me&&me.isDepthTexture?me.type:null,Me=y(S.stencilBuffer,ce),Ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(S),Me,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(S),Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,E)}else{let me=S.textures;for(let ce=0;ce<me.length;ce++){let Me=me[ce],Ee=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),Y=T(Me.internalFormat,Ee,ie,Me.normalized,Me.colorSpace);ae(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(S),Y,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(S),Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(E,S,J){let me=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(S.depthTexture);ce.__renderTarget=S;let Me=me?S.depthTexture.image[0]:S.depthTexture.image;(!ce.__webglTexture||Me.width!==S.width||Me.height!==S.height)&&(Me.width=S.width,Me.height=S.height,S.depthTexture.needsUpdate=!0),me?fe(S.depthTexture,0):se(S.depthTexture,0);let Ee=ce.__webglTexture,ie=ue(S),Y=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Q=S.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ri)ae(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,Ee,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,Ee,0);else if(S.depthTexture.format===$i)ae(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,Ee,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(E){let S=n.get(E),J=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let me=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),me){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,me.removeEventListener("dispose",ce)};me.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=me}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let me=0;me<6;me++)ve(S.__webglFramebuffer[me],E,me);else E.texture.mipmaps.length>0?ve(S.__webglFramebuffer[0],E,0):ve(S.__webglFramebuffer,E,0);else if(J){S.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[me]),S.__webglDepthbuffer[me]===void 0)S.__webglDepthbuffer[me]=i.createRenderbuffer(),Te(S.__webglDepthbuffer[me],E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=S.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Te(S.__webglDepthbuffer,E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(E,S,J){let me=n.get(E);S!==void 0&&oe(me.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ce(E)}function nt(E){let S=E.texture,J=n.get(E),me=n.get(S);E.addEventListener("dispose",U),D(E);let ce=E.textures,Me=E.isWebGLCubeRenderTarget===!0,Ee=ce.length>1;if(Ee||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=S.version,a.memory.textures++),Me){J.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){J.__webglFramebuffer[ie]=[];for(let Y=0;Y<S.mipmaps.length;Y++)J.__webglFramebuffer[ie][Y]=i.createFramebuffer()}else J.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)J.__webglFramebuffer[ie]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ie=0,Y=ce.length;ie<Y;ie++){let Q=n.get(ce[ie]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ae(E)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let Y=ce[ie];J.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ie]);let Q=r.convert(Y.format,Y.colorSpace),R=r.convert(Y.type),Z=T(Y.internalFormat,Q,R,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),k=ue(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,J.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(J.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)oe(J.__webglFramebuffer[ie][Y],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Y);else oe(J.__webglFramebuffer[ie],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ie=0,Y=ce.length;ie<Y;ie++){let Q=ce[ie],R=n.get(Q),Z=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,R.__webglTexture),Xe(Z,Q),oe(J.__webglFramebuffer,E,Q,i.COLOR_ATTACHMENT0+ie,Z,0),_(Q)&&v(Z)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,me.__webglTexture),Xe(ie,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)oe(J.__webglFramebuffer[Y],E,S,i.COLOR_ATTACHMENT0,ie,Y);else oe(J.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,ie,0);_(S)?v(ie):S.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Ce(E)}function N(E){let S=E.textures;for(let J=0,me=S.length;J<me;J++){let ce=S[J];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let Me=M(E),Ee=n.get(ce).__webglTexture;t.bindTexture(Me,Ee),v(Me),t.unbindTexture()}}}let q=[];function ge(E){if(E.samples>0){if(ae(E)===!1){let S=E.textures,J=E.width,me=E.height,ce=i.COLOR_BUFFER_BIT,Me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(E),ie=S.length>1;if(ie)for(let Q=0;Q<S.length;Q++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Q=0;Q<S.length;Q++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Q]);let R=n.get(S[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,J,me,0,0,J,me,ce,i.NEAREST),l===!0&&(q.length=0,q.push(i.COLOR_ATTACHMENT0+Q),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&q.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Q=0;Q<S.length;Q++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Q]);let R=n.get(S[Q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ue(E){return Math.min(s.maxSamples,E.samples)}function ae(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function xe(E,S){let J=E.colorSpace,me=E.format,ce=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||J!==An&&J!==tn&&(mt.getTransfer(J)===Rt?(me!==Nn||ce!==_n)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",J)),S}function Se(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=V,this.getTextureUnits=L,this.setTextureUnits=j,this.setTexture2D=se,this.setTexture2DArray=pe,this.setTexture3D=Ae,this.setTextureCube=fe,this.rebindTextures=Ye,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ae,this.dispose=H}function P_(i,e){function t(n,s=tn){let r,a=mt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===eu)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Nn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===ia)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===$l||n===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===go||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===bc||n===xc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===_c||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Sc||n===bo||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:I_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Lu,p={},x=t.getContextAttributes(),_=null,v=null,M=[],T=[],y=new tt,w=null,D=null,C=new Zt;C.viewport=new ht;let F=new Zt;F.viewport=new ht;let U=[C,F],W=new Ul,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=M[K];return se===void 0&&(se=new zr,M[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=M[K];return se===void 0&&(se=new zr,M[K]=se),se.getGripSpace()},this.getHand=function(K){let se=M[K];return se===void 0&&(se=new zr,M[K]=se),se.getHandSpace()};function te(K){let se=T.indexOf(K.inputSource);if(se===-1)return;let pe=M[se];pe!==void 0&&(pe.update(K.inputSource,K.frame,c||a),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",G);for(let K=0;K<M.length;K++){let se=T[K];se!==null&&(T[K]=null,M[K].disconnect(se))}I=null,H=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",$),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ae=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=x.stencil?$i:ri,Ae=x.stencil?tr:Fn);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ln(f.textureWidth,f.textureHeight,{format:Nn,type:_n,depthTexture:new $n(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ln(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(K){for(let se=0;se<K.removed.length;se++){let pe=K.removed[se],Ae=T.indexOf(pe);Ae>=0&&(T[Ae]=null,M[Ae].disconnect(pe))}for(let se=0;se<K.added.length;se++){let pe=K.added[se],Ae=T.indexOf(pe);if(Ae===-1){for(let Le=0;Le<M.length;Le++)if(Le>=T.length){T.push(pe),Ae=Le;break}else if(T[Le]===null){T[Le]=pe,Ae=Le;break}if(Ae===-1)break}let fe=M[Ae];fe&&fe.connect(pe)}}function B(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,pe=K.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),W.near=F.near=C.near=se,W.far=F.far=C.far=pe,(I!==W.near||H!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,H=W.far),W.layers.mask=K.layers.mask|6,C.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;let Ae=K.parent,fe=W.cameras;B(W,Ae);for(let Le=0;Le<fe.length;Le++)B(fe[Le],Ae);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),V(K,W,Ae)};function V(K,se,pe){pe===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(K){return p[K]};let L=null;function j(K,se){if(h=se.getViewerPose(c||a),g=se,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ae=!1;pe.length!==W.cameras.length&&(W.cameras.length=0,Ae=!0);for(let ke=0;ke<pe.length;ke++){let Xe=pe[ke],Ve=null;if(d!==null)Ve=d.getViewport(Xe);else{let O=u.getViewSubImage(f,Xe);Ve=O.viewport,ke===0&&(e.setRenderTargetTextures(v,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(v))}let Fe=U[ke];Fe===void 0&&(Fe=new Zt,Fe.layers.enable(ke),Fe.viewport=new ht,U[ke]=Fe),Fe.matrix.fromArray(Xe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Xe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ke===0&&(W.matrix.copy(Fe.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ae===!0&&W.cameras.push(Fe)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let ke=u.getDepthInformation(pe[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(fe&&fe.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let ke=0;ke<pe.length;ke++){let Xe=pe[ke].camera;if(Xe){let Ve=p[Xe];Ve||(Ve=new to,p[Xe]=Ve);let Fe=u.getCameraImage(Xe);Ve.sourceTexture=Fe}}}}for(let pe=0;pe<M.length;pe++){let Ae=T[pe],fe=M[pe];Ae!==null&&fe!==void 0&&fe.update(Ae,se,c||a)}L&&L(K,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let le=new am;le.setAnimationLoop(j),this.setAnimationLoop=function(K){L=K},this.dispose=function(){}}},D_=new Ge,gm=new ot;gm.set(-1,0,0,0,1,0,0,0,1);function F_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,e,t,n){let s={},r={};function a(x,_){let v=_.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,_){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(x,M);let T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let _=i.createBuffer(),v=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],v=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,y=v.length;T<y;T++){let w=v[T];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],T,D,M);else h(w,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,v,M){if(f(x,_,v,M)===!0){let T=x.__offset,y=x.value;if(Array.isArray(y)){let w=0;for(let D=0;D<y.length;D++){let C=y[D],F=b(C,!0);u(C,x.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function u(x,_,v){typeof x=="number"||typeof x=="boolean"?_[v]=x:x.isMatrix3?(_[v]=x.elements[0],_[v+1]=x.elements[1],_[v+2]=x.elements[2],_[v+3]=0,_[v+4]=x.elements[3],_[v+5]=x.elements[4],_[v+6]=x.elements[5],_[v+7]=0,_[v+8]=x.elements[6],_[v+9]=x.elements[7],_[v+10]=x.elements[8],_[v+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-v),v):x.toArray(_,v)}function f(x,_,v,M){let T=x.value,y=_+"_"+v;if(Array.isArray(T)){M[y]===void 0&&(M[y]=[]);let w=M[y],D=!1;for(let C=0;C<T.length;C++)d(T[C],w,C)===!0&&(D=!0);return D}return d(T,M,y)}function d(x,_,v){if(_[v]===void 0)return typeof x=="number"||typeof x=="boolean"?_[v]=x:ArrayBuffer.isView(x)?_[v]=x.slice():_[v]=x.clone(),!0;{let M=_[v];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return _[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function g(x){let _=x.uniforms,v=0,M=16;for(let y=0,w=_.length;y<w;y++){let D=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,F=D.length;C<F;C++){let U=D[C],W=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(_[y])||Array.isArray(U.value),H=v;for(let $=0,G=W.length;$<G;$++){let B=W[$],V=b(B,I),L=v%M,j=L%V.boundary,le=L+j;v+=j,le!==0&&M-le<V.storage&&(v+=M-le),$===0&&(H=v),v+=V.storage}let te=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new te((v-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let T=v%M;return T>0&&(v+=M-T),x.__size=v,x.__cache={},this}function b(x,_){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let _=x.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function O_(){return wi===null&&(wi=new Zn(U_,16,16,bs,Cn),wi.name="DFG_LUT",wi.minFilter=wt,wi.magFilter=wt,wi.wrapS=qt,wi.wrapT=qt,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Dc=class{constructor(e={}){let{canvas:t=Pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,m=new Set([Jl,Kl,jl]),p=new Set([_n,Fn,na,tr,ql,Xl]),x=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,T=null,y=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,U=null,W=null,I=null,H=null;this._outputColorSpace=We;let te=0,$=0,G=null,B=-1,V=null,L=new ht,j=new ht,le=null,K=new De(0),se=0,pe=t.width,Ae=t.height,fe=1,Le=null,it=null,ke=new ht(0,0,pe,Ae),Xe=new ht(0,0,pe,Ae),Ve=!1,Fe=new ps,O=new Tl,X=!1,he=!1,oe=new Ge,Te=new P,ve=new ht,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function nt(){return G===null?fe:1}let N=n;function q(A,z){return t.getContext(A,z)}let ge,ue,ae,Ne,xe,Se,E,S,J,me,ce,Me,Ee,ie,Y,Q,R,Z,k,de,be,_e,Ue;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Re,!1),N===null){let z="webgl2";if(N=q(z,A),N===null)throw q(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(A){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),at("WebGLRenderer: "+A.message),A}function rt(){ge=new Kv(N),ge.init(),be=new P_(N,ge),ue=new Ov(N,ge,e,be),ae=new R_(N,ge),ue.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),W=N.createFramebuffer(),I=N.createFramebuffer(),H=N.createFramebuffer(),Ne=new Zv(N),xe=new p_,Se=new C_(N,ge,ae,xe,ue,be,Ne),E=new jv(C),S=new Qg(N),_e=new Nv(N,S),J=new Jv(N,S,Ne,_e),me=new Qv(N,J,S,_e,Ne),Z=new $v(N,ue,Se),Y=new kv(xe),ce=new d_(C,E,ge,ue,_e,Y),Me=new F_(C,xe),Ee=new g_,ie=new M_(ge),R=new Fv(C,E,ae,me,g,l),Q=new E_(C,me,ue),Ue=new N_(N,Ne,ue,ae),k=new Uv(N,ge,Ne),de=new Yv(N,ge,Ne),Ne.programs=ce.programs,C.capabilities=ue,C.extensions=ge,C.properties=xe,C.renderLists=Ee,C.shadowMap=Q,C.state=ae,C.info=Ne}b!==_n&&(D=new ty(b,t.width,t.height,o,s,r));let we=new Du(C,N);this.xr=we,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(pe,Ae,!1))},this.getSize=function(A){return A.set(pe,Ae)},this.setSize=function(A,z,re=!0){if(we.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=A,Ae=z,t.width=Math.floor(A*fe),t.height=Math.floor(z*fe),re===!0&&(t.style.width=A+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(pe*fe,Ae*fe).floor()},this.setDrawingBufferSize=function(A,z,re){pe=A,Ae=z,fe=re,t.width=Math.floor(A*re),t.height=Math.floor(z*re),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(b===_n){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(ke)},this.setViewport=function(A,z,re,ee){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,z,re,ee),ae.viewport(L.copy(ke).multiplyScalar(nt()).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,z,re,ee){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,z,re,ee),ae.scissor(j.copy(Xe).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){ae.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,re=!0){let ee=0;if(A){let ne=!1;if(G!==null){let Ie=G.texture.format;ne=m.has(Ie)}if(ne){let Ie=G.texture.type,qe=p.has(Ie),Pe=R.getClearColor(),ze=R.getClearAlpha(),Ze=Pe.r,ct=Pe.g,yt=Pe.b;qe?(x[0]=Ze,x[1]=ct,x[2]=yt,x[3]=ze,N.clearBufferuiv(N.COLOR,0,x)):(_[0]=Ze,_[1]=ct,_[2]=yt,_[3]=ze,N.clearBufferiv(N.COLOR,0,_))}else ee|=N.COLOR_BUFFER_BIT}z&&(ee|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),R.dispose(),Ee.dispose(),ie.dispose(),Se.dispose(),xe.dispose(),E.dispose(),me.dispose(),J.dispose(),_e.dispose(),Ue.dispose(),ce.dispose(),we.dispose(),we.removeEventListener("sessionstart",Uo),we.removeEventListener("sessionend",Oo),Ii.stop()};function He(A){A.preventDefault(),Ha("WebGLRenderer: Context Lost."),F=!0}function Qe(){Ha("WebGLRenderer: Context Restored."),F=!1;let A=Ne.autoReset,z=Q.enabled,re=Q.autoUpdate,ee=Q.needsUpdate,ne=Q.type;rt(),Ne.autoReset=A,Q.enabled=z,Q.autoUpdate=re,Q.needsUpdate=ee,Q.type=ne}function Re(A){at("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){let z=A.target;z.removeEventListener("dispose",bt),Pt(z)}function Pt(A){wn(A),xe.remove(A)}function wn(A){let z=xe.get(A).programs;z!==void 0&&(z.forEach(function(re){ce.releaseProgram(re)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,re,ee,ne,Ie){z===null&&(z=Ce);let qe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Pe=V0(A,z,re,ee,ne);ae.setMaterial(ee,qe);let ze=re.index,Ze=1;if(ee.wireframe===!0){if(ze=J.getWireframeAttribute(re),ze===void 0)return;Ze=2}let ct=re.drawRange,yt=re.attributes.position,je=ct.start*Ze,_t=(ct.start+ct.count)*Ze;Ie!==null&&(je=Math.max(je,Ie.start*Ze),_t=Math.min(_t,(Ie.start+Ie.count)*Ze)),ze!==null?(je=Math.max(je,0),_t=Math.min(_t,ze.count)):yt!=null&&(je=Math.max(je,0),_t=Math.min(_t,yt.count));let Kt=_t-je;if(Kt<0||Kt===1/0)return;_e.setup(ne,ee,Pe,re,ze);let Ut,Ft=k;if(ze!==null&&(Ut=S.get(ze),Ft=de,Ft.setIndex(Ut)),ne.isMesh)ee.wireframe===!0?(ae.setLineWidth(ee.wireframeLinewidth*nt()),Ft.setMode(N.LINES)):Ft.setMode(N.TRIANGLES);else if(ne.isLine){let gn=ee.linewidth;gn===void 0&&(gn=1),ae.setLineWidth(gn*nt()),ne.isLineSegments?Ft.setMode(N.LINES):ne.isLineLoop?Ft.setMode(N.LINE_LOOP):Ft.setMode(N.LINE_STRIP)}else ne.isPoints?Ft.setMode(N.POINTS):ne.isSprite&&Ft.setMode(N.TRIANGLES);if(ne.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let gn=ne._multiDrawStarts,Ke=ne._multiDrawCounts,Sn=ne._multiDrawCount,At=ze?S.get(ze).bytesPerElement:1,Ps=xe.get(ee).currentProgram.getUniforms();for(let bn=0;bn<Sn;bn++)Ps.setValue(N,"_gl_DrawID",bn),Ft.render(gn[bn]/At,Ke[bn])}else if(ne.isInstancedMesh)Ft.renderInstances(je,Kt,ne.count);else if(re.isInstancedBufferGeometry){let gn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ke=Math.min(re.instanceCount,gn);Ft.renderInstances(je,Kt,Ke)}else Ft.render(je,Kt)};function Cs(A,z,re,ee){U!==null&&A.isNodeMaterial&&U.setObject(ee,A),X===!0&&Y.setState(A,re,!1),A.transparent===!0&&A.side===Ot&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,Ta(A,z,ee),A.side=yn,A.needsUpdate=!0,Ta(A,z,ee),A.side=Ot):Ta(A,z,ee)}this.compile=function(A,z,re=null){re===null&&(re=A),U!==null&&U.renderStart(A,z,re),T=ie.get(re),T.init(z),w.push(T),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(T.pushLight(ne),ne.castShadow&&T.pushShadow(ne))}),A!==re&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(T.pushLight(ne),ne.castShadow&&T.pushShadow(ne))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),he=this.localClippingEnabled,X=Y.init(this.clippingPlanes,he),X===!0&&Y.setGlobalState(this.clippingPlanes,z),U!==null&&Q.render(T.state.shadowsArray,re,z);let ee=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ie=ne.material;if(Ie)if(Array.isArray(Ie))for(let qe=0;qe<Ie.length;qe++){let Pe=Ie[qe];Cs(Pe,re,z,ne),ee.add(Pe)}else Cs(Ie,re,z,ne),ee.add(Ie)}),T=w.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(A,z,re=null){let ee=this.compile(A,z,re);return new Promise(ne=>{function Ie(){if(ee.forEach(function(qe){let ze=xe.get(qe).currentProgram;(ze===void 0||ze.isReady())&&ee.delete(qe)}),ee.size===0){ne(A);return}setTimeout(Ie,10)}ge.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let di=null;function ah(A){di&&di(A)}function Uo(){Ii.stop()}function Oo(){Ii.start()}let Ii=new am;Ii.setAnimationLoop(ah),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(A){di=A,we.setAnimationLoop(A),A===null?Ii.stop():Ii.start()},we.addEventListener("sessionstart",Uo),we.addEventListener("sessionend",Oo),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(A,z);let re=we.enabled===!0&&we.isPresenting===!0,ee=D!==null&&(G===null||re)&&D.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(z),z=we.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,G),T=ie.get(A,w.length),T.init(z),T.state.textureUnits=Se.getTextureUnits(),w.push(T),oe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?O.setFromArrayCamera(z):Fe.setFromProjectionMatrix(oe,Jn,z.reversedDepth),he=this.localClippingEnabled,X=Y.init(this.clippingPlanes,he),M=Ee.get(A,y.length),M.init(),y.push(M),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let qe=C.xr.getDepthSensingMesh();qe!==null&&Sa(qe,z,-1/0,C.sortObjects)}Sa(A,z,0,C.sortObjects),M.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&M.sort(Le,it),Ye=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ye&&R.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),X===!0&&Y.beginShadows();let ne=T.state.shadowsArray;if(Q.render(ne,A,z),X===!0&&Y.endShadows(),(ee&&D.hasRenderPass())===!1){let qe=M.opaque,Pe=M.transmissive;if(T.setupLights(),z.isArrayCamera){let ze=z.cameras;if(Pe.length>0)for(let Ze=0,ct=ze.length;Ze<ct;Ze++){let yt=ze[Ze];sd(qe,Pe,A,yt)}Ye&&R.render(A);for(let Ze=0,ct=ze.length;Ze<ct;Ze++){let yt=ze[Ze];id(M,A,yt,yt.viewport)}}else Pe.length>0&&sd(qe,Pe,A,z),Ye&&R.render(A),id(M,A,z)}G!==null&&$===0&&(Se.updateMultisampleRenderTarget(G),Se.updateRenderTargetMipmap(G)),ee&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),_e.resetDefaultState(),B=-1,V=null,w.pop(),w.length>0?(T=w[w.length-1],Se.setTextureUnits(T.state.textureUnits),X===!0&&Y.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,U!==null&&U.renderEnd()};function Sa(A,z,re,ee){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let qe=z.isArrayCamera?O:Fe;if(!A.frustumCulled||A.intersectsFrustum(qe)){ee&&ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let Pe=me.update(A),ze=A.material;ze.visible&&M.push(A,Pe,ze,re,ve.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let qe=z.isArrayCamera?O:Fe;if(!A.frustumCulled||A.intersectsFrustum(qe)){let Pe=me.update(A),ze=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ve.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ve.copy(Pe.boundingSphere.center)),ve.applyMatrix4(A.matrixWorld).applyMatrix4(oe)),Array.isArray(ze)){let Ze=Pe.groups;for(let ct=0,yt=Ze.length;ct<yt;ct++){let je=Ze[ct],_t=ze[je.materialIndex];_t&&_t.visible&&M.push(A,Pe,_t,re,ve.z,je,z)}}else ze.visible&&M.push(A,Pe,ze,re,ve.z,null,z)}}}let Ie=A.children;for(let qe=0,Pe=Ie.length;qe<Pe;qe++)Sa(Ie[qe],z,re,ee)}function id(A,z,re,ee){let{opaque:ne,transmissive:Ie,transparent:qe}=A;T.setupLightsView(re),X===!0&&Y.setGlobalState(C.clippingPlanes,re),ee&&ae.viewport(L.copy(ee)),ne.length>0&&ko(ne,z,re),Ie.length>0&&ko(Ie,z,re),qe.length>0&&ko(qe,z,re),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function sd(A,z,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ee.id]===void 0){let je=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ee.id]=new ln(1,1,{generateMipmaps:!0,type:je?Cn:_n,minFilter:pn,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ie=T.state.transmissionRenderTarget[ee.id],qe=ee.viewport||L;Ie.setSize(qe.z*C.transmissionResolutionScale,qe.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),ze=C.getActiveCubeFace(),Ze=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(K),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),Ye&&R.render(re);let ct=C.toneMapping;C.toneMapping=_i;let yt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),T.setupLightsView(ee),X===!0&&Y.setGlobalState(C.clippingPlanes,ee),ko(A,re,ee),Se.updateMultisampleRenderTarget(Ie),Se.updateRenderTargetMipmap(Ie),ge.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let _t=0,Kt=z.length;_t<Kt;_t++){let Ut=z[_t],{object:Ft,geometry:gn,material:Ke,group:Sn}=Ut;if(Ke.side===Ot&&Ft.layers.test(ee.layers)){let At=Ke.side;Ke.side=jt,Ke.needsUpdate=!0,rd(Ft,re,ee,gn,Ke,Sn),Ke.side=At,Ke.needsUpdate=!0,je=!0}}je===!0&&(Se.updateMultisampleRenderTarget(Ie),Se.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Pe,ze,Ze),C.setClearColor(K,se),yt!==void 0&&(ee.viewport=yt),C.toneMapping=ct}function ko(A,z,re){let ee=z.isScene===!0?z.overrideMaterial:null;for(let ne=0,Ie=A.length;ne<Ie;ne++){let qe=A[ne],{object:Pe,geometry:ze,group:Ze}=qe,ct=qe.material;ct.allowOverride===!0&&ee!==null&&(ct=ee),Pe.layers.test(re.layers)&&rd(Pe,z,re,ze,ct,Ze)}}function rd(A,z,re,ee,ne,Ie){U!==null&&ne.isNodeMaterial&&U.setObject(A,ne),A.onBeforeRender(C,z,re,ee,ne,Ie),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(C,z,re,ee,A,Ie),ne.transparent===!0&&ne.side===Ot&&ne.forceSinglePass===!1?(ne.side=jt,ne.needsUpdate=!0,C.renderBufferDirect(re,z,ee,ne,A,Ie),ne.side=yn,ne.needsUpdate=!0,C.renderBufferDirect(re,z,ee,ne,A,Ie),ne.side=Ot):C.renderBufferDirect(re,z,ee,ne,A,Ie),A.onAfterRender(C,z,re,ee,ne,Ie)}function ad(A){let z=0;for(let re of A)re.texture!==null&&z++;return z}function Ta(A,z,re){z.isScene!==!0&&(z=Ce);let ee=xe.get(A),ne=T.state.lights,Ie=T.state.shadowsArray,qe=ne.state.version,Pe=ce.getParameters(A,ne.state,Ie,z,re,T.state.lightProbeGridArray),ze=ce.getProgramCacheKey(Pe),Ze=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=E.get(A.envMap||ee.environment,ct),ee.envMapRotation=ee.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",bt),Ze=new Map,ee.programs=Ze,ee.programVariants=new Map);let yt=Ze.get(ze);if(yt!==void 0){if(ee.currentProgram===yt&&ee.lightsStateVersion===qe)return ld(A,Pe),yt}else Pe.uniforms=ce.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,re,Pe),A.onBeforeCompile(Pe,C),yt=ce.acquireProgram(Pe,ze),Ze.set(ze,yt),ee.uniforms=Pe.uniforms;let je=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=Y.uniform),ld(A,Pe),ee.needsLights=q0(A),ee.lightsStateVersion=qe,ee.needsLights&&(je.ambientLightColor.value=ne.state.ambient,je.lightProbe.value=ne.state.probe,je.sunLights.value=ne.state.sun,je.sunLightShadows.value=ne.state.sunShadow,je.directionalLights.value=ne.state.directional,je.directionalLightShadows.value=ne.state.directionalShadow,je.spotLights.value=ne.state.spot,je.spotLightShadows.value=ne.state.spotShadow,je.rectAreaLights.value=ne.state.rectArea,je.ltc_1.value=ne.state.rectAreaLTC1,je.ltc_2.value=ne.state.rectAreaLTC2,je.pointLights.value=ne.state.point,je.pointLightShadows.value=ne.state.pointShadow,je.hemisphereLights.value=ne.state.hemi,je.sunShadowMatrix.value=ne.state.sunShadowMatrix,je.sunShadowCascade.value=ne.state.sunShadowCascade,je.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,je.spotLightMatrix.value=ne.state.spotLightMatrix,je.spotLightMap.value=ne.state.spotLightMap,je.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=ad(T.state.lightProbeGridArray),ee.currentProgram=yt,ee.uniformsList=null,yt}function H0(A,z,re,ee,ne){let Ie=xe.get(A),qe=Ie.currentProgram.id+","+ee+","+ne,Pe=Ie.programVariants.get(qe);return Pe===void 0?(Pe=Ta(A,z,re),Ie.programVariants.set(qe,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=ee,Ie.toneMapping=ne),Pe}function od(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=ra.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function ld(A,z){let re=xe.get(A);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function V0(A,z,re,ee,ne){z.isScene!==!0&&(z=Ce),Se.resetTextureUnits();let Ie=z.fog,qe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?z.environment:null,Pe=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:mt.workingColorSpace,ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ze=E.get(ee.envMap||qe,ze),ct=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,yt=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),je=!!re.morphAttributes.position,_t=!!re.morphAttributes.normal,Kt=!!re.morphAttributes.color,Ut=_i;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ut=C.toneMapping);let Ft=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,gn=Ft!==void 0?Ft.length:0,Ke=xe.get(ee),Sn=T.state.lights;if(X===!0&&(he===!0||A!==V)){let Gt=A===V&&ee.id===B;Y.setState(ee,A,Gt)}let At=!1,Ps=!1;ee.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Sn.state.version||ne.isBatchedMesh&&Ke.batching===!1||!ne.isBatchedMesh&&Ke.batching===!0||ne.isBatchedMesh&&Ke.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ke.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ke.instancing===!1||!ne.isInstancedMesh&&Ke.instancing===!0||ne.isSkinnedMesh&&Ke.skinning===!1||!ne.isSkinnedMesh&&Ke.skinning===!0||ne.isInstancedMesh&&Ke.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ke.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ke.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ke.instancingMorph===!1&&ne.morphTexture!==null||Ke.envMap!==Ze||ee.fog===!0&&Ke.fog!==Ie||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Y.numPlanes||Ke.numIntersection!==Y.numIntersection)||Ke.vertexAlphas!==ct||Ke.vertexTangents!==yt||Ke.morphTargets!==je||Ke.morphNormals!==_t||Ke.morphColors!==Kt||Ke.morphTargetsCount!==gn||Ke.numLightProbeGrids!==ad(T.state.lightProbeGridArray)?At=!0:(Ke.outputColorSpace!==Pe||Ke.toneMapping!==Ut)&&(Ps=!0):(At=!0,Ke.__version=ee.version);let bn=Ke.currentProgram;(At===!0||Ps===!0)&&(bn=Ps===!0?H0(ee,z,ne,Pe,Ut):Ta(ee,z,ne),U&&ee.isNodeMaterial&&U.onUpdateProgram(ee,bn,Ke));let Bo=!1,as=!1,Is=!1,St=bn.getUniforms(),un=Ke.uniforms;if(ae.useProgram(bn.program)&&(Bo=!0,as=!0,Is=!0),ee.id!==B&&(B=ee.id,as=!0),Bo||V!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(N,"projectionMatrix",A.projectionMatrix),St.setValue(N,"viewMatrix",A.matrixWorldInverse);let an=St.map.cameraPosition;an!==void 0&&an.setValue(N,Te.setFromMatrixPosition(A.matrixWorld)),ue.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&St.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,as=!0,Is=!0)}if(Ke.needsLights&&(Sn.state.sunShadowMap.length>0&&St.setValue(N,"sunShadowMap",Sn.state.sunShadowMap,Se),Sn.state.directionalShadowMap.length>0&&St.setValue(N,"directionalShadowMap",Sn.state.directionalShadowMap,Se),Sn.state.spotShadowMap.length>0&&St.setValue(N,"spotShadowMap",Sn.state.spotShadowMap,Se),Sn.state.pointShadowMap.length>0&&St.setValue(N,"pointShadowMap",Sn.state.pointShadowMap,Se)),ne.isSkinnedMesh){St.setOptional(N,ne,"bindMatrix"),St.setOptional(N,ne,"bindMatrixInverse");let Gt=ne.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),St.setValue(N,"boneTexture",Gt.boneTexture,Se))}ne.isBatchedMesh&&(St.setOptional(N,ne,"batchingTexture"),St.setValue(N,"batchingTexture",ne._matricesTexture,Se),St.setOptional(N,ne,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",ne._indirectTexture,Se),St.setOptional(N,ne,"batchingColorTexture"),ne._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",ne._colorsTexture,Se));let ei=re.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&Z.update(ne,re,bn),(as||Ke.receiveShadow!==ne.receiveShadow)&&(Ke.receiveShadow=ne.receiveShadow,St.setValue(N,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=O_()),as){if(St.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ke.needsLights&&W0(un,Is),Ie&&ee.fog===!0&&Me.refreshFogUniforms(un,Ie),Me.refreshMaterialUniforms(un,ee,fe,Ae,T.state.transmissionRenderTarget[A.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Gt=v,an=0;for(let Li of T.state.lightProbeGridArray)Li.texture!==null&&(Gt.textures[an]=Li.texture,Gt.min[an]=Li.boundingBox.min,Gt.max[an]=Li.boundingBox.max,Gt.resolution[an]=Li.resolution,an++);for(let Li in Gt)Gt[Li].length=an;un.probesSH.value=Gt.textures,un.probesMin.value=Gt.min,un.probesMax.value=Gt.max,un.probesResolution.value=Gt.resolution}ra.upload(N,od(Ke),un,Se)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ra.upload(N,od(Ke),un,Se),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&St.setValue(N,"center",ne.center),St.setValue(N,"modelViewMatrix",ne.modelViewMatrix),St.setValue(N,"normalMatrix",ne.normalMatrix),St.setValue(N,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Gt=ee.uniformsGroups;for(let an=0,Li=Gt.length;an<Li;an++){let hd=Gt[an];Ue.update(hd,bn),Ue.bind(hd,bn)}}return bn}function W0(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function q0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,z,re){let ee=xe.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(A.texture).__webglTexture=z,xe.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let re=xe.get(A);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,re=0){G=A,te=z,$=re;let ee=null,ne=!1,Ie=!1;if(A){let Pe=xe.get(A);if(Pe.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(N.FRAMEBUFFER,Pe.__webglFramebuffer),L.copy(A.viewport),j.copy(A.scissor),le=A.scissorTest,ae.viewport(L),ae.scissor(j),ae.setScissorTest(le),B=-1;return}else if(Pe.__webglFramebuffer===void 0)Se.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Se.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Pe.__boundDepthTexture!==ct){if(ct!==null&&xe.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ie=!0);let Ze=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?ee=Ze[z][re]:ee=Ze[z],ne=!0):A.samples>0&&Se.useMultisampledRTT(A)===!1?ee=xe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[re]:ee=Ze,L.copy(A.viewport),j.copy(A.scissor),le=A.scissorTest}else L.copy(ke).multiplyScalar(fe).floor(),j.copy(Xe).multiplyScalar(fe).floor(),le=Ve;if(re!==0&&(ee=W),ae.bindFramebuffer(N.FRAMEBUFFER,ee)&&ae.drawBuffers(A,ee),ae.viewport(L),ae.scissor(j),ae.setScissorTest(le),ne){let Pe=xe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,re)}else if(Ie){let Pe=z;for(let ze=0;ze<A.textures.length;ze++){let Ze=xe.get(A.textures[ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ze,Ze.__webglTexture,re,Pe)}}else if(A!==null&&re!==0){let Pe=xe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pe.__webglTexture,re)}B=-1};function cd(A){let z=xe.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=ue.textureFormatReadable(A.format),z.__typeReadable=ue.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,re,ee,ne,Ie,qe,Pe=0){if(!(A&&A.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze){ae.bindFramebuffer(N.FRAMEBUFFER,ze);try{let Ze=A.textures[Pe],ct=Ze.format,yt=Ze.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe);let je=cd(Ze);if(je.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-ee&&re>=0&&re<=A.height-ne&&N.readPixels(z,re,ee,ne,be.convert(ct),be.convert(yt),Ie)}finally{let Ze=G!==null?xe.get(G).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,z,re,ee,ne,Ie,qe,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze)if(z>=0&&z<=A.width-ee&&re>=0&&re<=A.height-ne){ae.bindFramebuffer(N.FRAMEBUFFER,ze);let Ze=A.textures[Pe],ct=Ze.format,yt=Ze.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe);let je=cd(Ze);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(z,re,ee,ne,be.convert(ct),be.convert(yt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Kt=G!==null?xe.get(G).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,Kt);let Ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Lp(N,Ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(_t),N.deleteSync(Ut),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,re=0){let ee=Math.pow(2,-re),ne=Math.floor(A.image.width*ee),Ie=Math.floor(A.image.height*ee),qe=z!==null?z.x:0,Pe=z!==null?z.y:0;Se.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,re,0,0,qe,Pe,ne,Ie),ae.unbindTexture()},this.copyTextureToTexture=function(A,z,re=null,ee=null,ne=0,Ie=0){let qe,Pe,ze,Ze,ct,yt,je,_t,Kt,Ut=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(re!==null)qe=re.max.x-re.min.x,Pe=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,ct=re.min.y,yt=re.isBox3?re.min.z:0;else{let St=Math.pow(2,-ne);qe=Math.floor(Ut.width*St),Pe=Math.floor(Ut.height*St),A.isDataArrayTexture?ze=Ut.depth:A.isData3DTexture?ze=Math.floor(Ut.depth*St):ze=1,Ze=0,ct=0,yt=0}ee!==null?(je=ee.x,_t=ee.y,Kt=ee.z):(je=0,_t=0,Kt=0);let Ft=be.convert(z.format),gn=be.convert(z.type),Ke;z.isData3DTexture?(Se.setTexture3D(z,0),Ke=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Se.setTexture2DArray(z,0),Ke=N.TEXTURE_2D_ARRAY):(Se.setTexture2D(z,0),Ke=N.TEXTURE_2D),ae.activeTexture(N.TEXTURE0),ae.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),ae.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ae.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let Sn=ae.getParameter(N.UNPACK_ROW_LENGTH),At=ae.getParameter(N.UNPACK_IMAGE_HEIGHT),Ps=ae.getParameter(N.UNPACK_SKIP_PIXELS),bn=ae.getParameter(N.UNPACK_SKIP_ROWS),Bo=ae.getParameter(N.UNPACK_SKIP_IMAGES);ae.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),ae.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),ae.pixelStorei(N.UNPACK_SKIP_PIXELS,Ze),ae.pixelStorei(N.UNPACK_SKIP_ROWS,ct),ae.pixelStorei(N.UNPACK_SKIP_IMAGES,yt);let as=A.isDataArrayTexture||A.isData3DTexture,Is=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let St=xe.get(A),un=xe.get(z),ei=xe.get(St.__renderTarget),Gt=xe.get(un.__renderTarget);ae.bindFramebuffer(N.READ_FRAMEBUFFER,ei.__webglFramebuffer),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let an=0;an<ze;an++)as&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.get(A).__webglTexture,ne,yt+an),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.get(z).__webglTexture,Ie,Kt+an)),N.blitFramebuffer(Ze,ct,Ze+qe,ct+Pe,je,_t,je+qe,_t+Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||xe.has(A)){let St=xe.get(A),un=xe.get(z);ae.bindFramebuffer(N.READ_FRAMEBUFFER,I),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let ei=0;ei<ze;ei++)as?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,ne,yt+ei):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,ne),Is?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,Ie,Kt+ei):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,Ie),ne!==0?N.blitFramebuffer(Ze,ct,Ze+qe,ct+Pe,je,_t,je+qe,_t+Pe,N.COLOR_BUFFER_BIT,N.NEAREST):Is?N.copyTexSubImage3D(Ke,Ie,je,_t,Kt+ei,Ze,ct,qe,Pe):N.copyTexSubImage2D(Ke,Ie,je,_t,Ze,ct,qe,Pe);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Is?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ke,Ie,je,_t,Kt,qe,Pe,ze,Ft,gn,Ut.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ke,Ie,je,_t,Kt,qe,Pe,ze,Ft,Ut.data):N.texSubImage3D(Ke,Ie,je,_t,Kt,qe,Pe,ze,Ft,gn,Ut):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ie,je,_t,qe,Pe,Ft,gn,Ut.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ie,je,_t,Ut.width,Ut.height,Ft,Ut.data):N.texSubImage2D(N.TEXTURE_2D,Ie,je,_t,qe,Pe,Ft,gn,Ut);ae.pixelStorei(N.UNPACK_ROW_LENGTH,Sn),ae.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At),ae.pixelStorei(N.UNPACK_SKIP_PIXELS,Ps),ae.pixelStorei(N.UNPACK_SKIP_ROWS,bn),ae.pixelStorei(N.UNPACK_SKIP_IMAGES,Bo),Ie===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&N.generateMipmap(Ke),ae.unbindTexture()},this.initRenderTarget=function(A){xe.get(A).__webglFramebuffer===void 0&&Se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Se.setTextureCube(A,0):A.isData3DTexture?Se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Se.setTexture2DArray(A,0):Se.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){te=0,$=0,G=null,ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function xm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let g=bm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function bm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new et(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Fu(i,e){if(e===ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===sa||e===xo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===sa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function la(i){let e=new Map,t=new Map,n=i.clone();return vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vm(i.children[n],e.children[n],t)}var rr=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Uc(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uc(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ji.extractUrlBase(e);a=Ji.resolveURL(c,this.path)}else a=Ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sm){try{a[gt.KHR_BINARY_GLTF]=new nf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:a[u]=new Bu;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[u]=new sf(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[u]=new rf;break;case gt.KHR_MESH_QUANTIZATION:a[u]=new af;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function k_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ku=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],An);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new oo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ki(h),c.distance=u;break;case"spot":c=new ji(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Bu=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],An),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,We))}return Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],An)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],An),Promise.all(s)}},Ku=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],An),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,We)),Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qu=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ef=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Uc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},tf=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let b=new Ge,m=new P,p=new Ct,x=new P(1,1,1),_=new Hi(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(m,p,x));let v=null;for(let M in l)if(M==="_COLOR_0"){let T=l[M];_.instanceColor=new kn(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){let y=_.geometry;v=new vt,v.name=y.name;for(let w in y.attributes)v.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)v.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)v.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),_.geometry=v}let T=l[M];v.setAttribute(M,new kn(T.array,T.itemSize,T.normalized))}Mt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Sm="glTF",To=12,ym={JSON:1313821514,BIN:5130562},nf=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-To,r=new DataView(e,To),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ym.JSON){let c=new Uint8Array(e,To+a,o);this.content=n.decode(c)}else if(l===ym.BIN){let c=To+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=lf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=lf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ca[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let b=d.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}u(d)},o,c,An,f)})})}},rf=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},af=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Oc=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,b=g-c,m=-2*d+3*f,p=d-f,x=1-m,_=p-f+u;for(let v=0;v!==o;v++){let M=a[b+v+o],T=a[b+v+l]*h,y=a[g+v+o],w=a[g+v]*h;r[v]=x*M+_*T+m*y+p*w}return r}},B_=new Ct,of=class extends Oc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return B_.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_m={9728:Ht,9729:wt,9984:Vl,9985:ta,9986:er,9987:pn},Mm={33071:qt,33648:Ur,10497:Yn},Nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},z_={CUBICSPLINE:void 0,LINEAR:zs,STEP:Bs},Uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function G_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yn})),i.DefaultMaterial}function sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function H_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function V_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function W_(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ou(t.attributes):e=i.indices+":"+Ou(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ou(i.targets[n]);return e}function Ou(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var X_=new Ge,hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new k_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return sr(r,o,s),Ti(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ji.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Nu[s.type],o=ca[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new et(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Nu[s.type],c=ca[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(x);_||(b=new c(o,p*d,s.count*d/h),_=new Vs(b,d/h),t.cache.add(x,_)),m=new ds(_,l,f%d/h,g)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),m=new et(b,l,g);if(s.sparse!==void 0){let p=Nu.SCALAR,x=ca[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,M=new x(a[1],_,s.sparse.count*p),T=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=M.length;y<w;y++){let D=M[y];if(m.setX(D,T[y*l]),l>=2&&m.setY(D,T[y*l+1]),l>=3&&m.setZ(D,T[y*l+2]),l>=4&&m.setW(D,T[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=_m[f.magFilter]||wt,h.minFilter=_m[f.minFilter]||pn,h.wrapS=Mm[f.wrapS]||Yn,h.wrapT=Mm[f.wrapT]||Yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Vt(m);p.needsUpdate=!0,d(p)}),t.load(Ji.resolveURL(f,r.path),b,void 0,g)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Ti(f,a),f.userData.mimeType=a.mimeType||q_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new qr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Wr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ut}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let u=s[gt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],An),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,We)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ot);let h=r.alphaMode||Uu.OPAQUE;if(h===Uu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Uu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){let u=r.emissiveFactor;o.emissive=new De().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&a!==Nt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,We)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&sr(s,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return wm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=W_(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=wm(new vt,c,t),c.mode===Qn.TRIANGLE_STRIP?f=f.then(d=>Fu(d,xo)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(d=>Fu(d,sa))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?G_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let b=h[d],m=a[d],p,x=c[d];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&v?new Ka(b,x):new ye(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Qn.LINES)p=new Ya(b,x);else if(m.mode===Qn.LINE_STRIP)p=new qs(b,x);else if(m.mode===Qn.LINE_LOOP)p=new Za(b,x);else if(m.mode===Qn.POINTS)p=new Xs(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&V_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ti(p,r),m.extensions&&sr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&sr(s,u[0],r),u[0];let f=new ft;r.extensions&&sr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(Pc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Ge;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ja(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let _=0,v=f.length;_<v;_++){let M=f[_],T=d[_],y=g[_],w=b[_],D=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=n._createAnimationTracks(M,T,y,w,D);if(C)for(let F=0;F<C.length;F++)p.push(C[F])}let x=new Ks(r,void 0,p);return Ti(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,X_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new P().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Vr:c.length>1?h=new ft:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ti(h,r),r.extensions&&sr(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ft;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&sr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(la(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof fn||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}xs[r.path]===xs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(xs[r.path]){case xs.weights:h=Wi;break;case xs.rotation:h=qi;break;case xs.translation:case xs.scale:h=gs;break;default:n.itemSize===1?h=Wi:h=gs;break}let u=s.interpolation!==void 0?z_[s.interpolation]:zs,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let b=new h(l[d]+"."+xs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qi?of:Oc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function j_(i,e,t){let n=e.attributes,s=new $t;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let h=cf(ca[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=cf(ca[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function wm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=lf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Ti(i,e),j_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?H_(i,e.targets,t):i})}var kc=class extends gi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Tt;e.deleteAttribute("uv");let t=new ut({side:jt}),n=new ut,s=new Ki(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Hi(e,n,6),o=new Mt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ye(e,ha(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ye(e,ha(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ye(e,ha(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ye(e,ha(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ye(e,ha(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ye(e,ha(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ha(i){return new io({color:0,emissive:16777215,emissiveIntensity:i})}var K_=16,J_=8;var Bc={beam:0,bolt:1,spill:2,trail:3},ff=`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`,uf={transparent:!0,depthWrite:!1,depthTest:!0,blending:yi,blendEquation:Rn,blendSrc:en,blendDst:Zi,blendSrcAlpha:en,blendDstAlpha:Zi},zc=1400,Y_=`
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
}`,Z_=`
uniform float uTime;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
${ff}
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
}`,Qi=2600,$_=`
attribute vec4 aL; attribute vec4 aK; attribute vec4 aP;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
void main() { vL = aL; vK = aK; vP = aP; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,Q_=`
uniform float uTime;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
${ff}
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
}`,Tm=1600,eM=.3086,tM=`
uniform vec4 uRect;
attribute vec4 iC; attribute vec4 iW;
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { vUv = position.xy; vW = iW; vKind = iC.w;
  vec2 b = iC.xy + position.xy * iC.z * 1.5;
  gl_Position = vec4((b - uRect.xy) / uRect.zw * 2.0 - 1.0, 0.0, 1.0); }`,nM=`
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { float f = max(0.0, 1.0 - dot(vUv, vUv)); f *= f * vW.x;
  gl_FragColor = vKind < 0.5 ? vec4(f, 0.0, f * vW.y, f * vW.z) : vec4(0.0, f, 0.0, 0.0); }`,iM=`
uniform vec4 uBox;
varying vec3 vW;
void main() { vW = vec3(uBox.x + position.x * uBox.z, 0.09, uBox.y + position.y * uBox.w); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,sM=`
uniform sampler2D uField; uniform vec4 uRect; uniform float uTime; uniform vec3 uLamp;
varying vec3 vW;
${ff}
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
}`.replace(/LQT/g,eM.toFixed(4));function Am(i,e,t,n,s){let r=new ft;r.name="fx",e.add(r);let a=s,o=new Zs;o.setAttribute("position",new et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let l=["iA","iB","iC","iD"].map(q=>{let ge=new kn(new Float32Array(zc*4),4);return ge.setUsage(nr),o.setAttribute(q,ge),ge});o.instanceCount=0;let c=new Lt(Object.assign({uniforms:{uTime:a},vertexShader:Y_,fragmentShader:Z_,side:Ot},uf)),h=new ye(o,c);h.frustumCulled=!1,h.renderOrder=6,h.name="fx:quads";let u=c,f=new ye(new Zs,u);f.frustumCulled=!1,f.renderOrder=-.4,f.name="fx:flats",f.geometry.setAttribute("position",o.attributes.position),f.geometry.setIndex(o.index);let d=["iA","iB","iC","iD"].map(q=>{let ge=new kn(new Float32Array(zc*4),4);return ge.setUsage(nr),f.geometry.setAttribute(q,ge),ge});f.geometry.instanceCount=0;let g=new vt,b=new Float32Array(Qi*4*3),m=new Float32Array(Qi*4*4),p=new Float32Array(Qi*4*4),x=new Float32Array(Qi*4*4),_=[["position",b,3],["aL",m,4],["aK",p,4],["aP",x,4]].map(([q,ge,ue])=>{let ae=new et(ge,ue);return ae.setUsage(nr),g.setAttribute(q,ae),ae}),v=Qi*4>65535?new Uint32Array(Qi*6):new Uint16Array(Qi*6);for(let q=0;q<Qi;q++){let ge=q*4,ue=q*6;v[ue]=ge,v[ue+1]=ge+1,v[ue+2]=ge+2,v[ue+3]=ge+1,v[ue+4]=ge+3,v[ue+5]=ge+2}g.setIndex(new et(v,1)),g.setDrawRange(0,0);let M=new Lt(Object.assign({uniforms:{uTime:a},vertexShader:$_,fragmentShader:Q_,side:Ot},uf)),T=new ye(g,M);T.frustumCulled=!1,T.renderOrder=5,T.name="fx:ribbons";let y=new vt,w=new Float32Array(600*4*3),D=new Float32Array(600*16),C=new Float32Array(600*16),F=new Float32Array(600*16),U=[["position",w,3],["aL",D,4],["aK",C,4],["aP",F,4]].map(([q,ge,ue])=>{let ae=new et(ge,ue);return ae.setUsage(nr),y.setAttribute(q,ae),ae});y.setIndex(new et(v.slice(0,600*6),1)),y.setDrawRange(0,0);let W=new ye(y,M);W.frustumCulled=!1,W.renderOrder=-.45,W.name="fx:spill";let I=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),H=new ln(320,640,{type:I?Cn:_n,depthBuffer:!1,stencilBuffer:!1,magFilter:wt,minFilter:wt,generateMipmaps:!1,wrapS:qt,wrapT:qt}),te=new Zs;te.setAttribute("position",o.attributes.position),te.setIndex(o.index);let $=["iC","iW"].map(q=>{let ge=new kn(new Float32Array(Tm*4),4);return ge.setUsage(nr),te.setAttribute(q,ge),ge});te.instanceCount=0;let G={value:new ht(0,0,1,1)},B=new Lt({uniforms:{uRect:G},vertexShader:tM,fragmentShader:nM,depthTest:!1,depthWrite:!1,transparent:!0,blending:yi,blendEquation:Rn,blendSrc:en,blendDst:en,blendSrcAlpha:en,blendDstAlpha:en}),V=new ye(te,B);V.frustumCulled=!1;let L=new gi;L.add(V);let j=new vt;j.setAttribute("position",new et(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),j.setIndex([0,2,1,0,3,2]);let le={value:new ht(0,0,1,1)},K=new Lt(Object.assign({uniforms:{uField:{value:H.texture},uRect:G,uBox:le,uTime:a,uLamp:n},vertexShader:iM,fragmentShader:sM},uf));K.side=Ot;let se=new ye(j,K);se.frustumCulled=!1,se.renderOrder=-.5,se.name="fx:liquid",r.add(se,W,f,T,h);for(let q of r.children)q.visible=!1;let pe=new P,Ae=new P,fe=new P,Le=new P,it=new P,ke=new P,Xe=new P,Ve=new P,Fe=new P(0,1,0),O=0,X=0;function he(q,ge,ue,ae,Ne,xe,Se,E,S){if(ge<2)return;let J=ae?w:b,me=ae?D:m,ce=ae?C:p,Me=ae?F:x,Ee=ae?600:Qi,ie=0;for(let k=1;k<ge;k++)ie+=Math.hypot(q[k*3]-q[k*3-3],q[k*3+1]-q[k*3-2],q[k*3+2]-q[k*3-1]);if(ie<.001)return;let Y=0,Q=null,R=null,Z=0;for(let k=0;k<ge;k++){Xe.set(q[k*3],q[k*3+1],q[k*3+2]);let de=Math.max(0,k-1),be=Math.min(ge-1,k+1);Ae.set(q[de*3],q[de*3+1],q[de*3+2]),fe.set(q[be*3],q[be*3+1],q[be*3+2]),Le.subVectors(fe,Ae).normalize(),ke.copy(ae?Fe:Ve.subVectors(pe,Xe).normalize()),it.crossVectors(Le,ke),it.lengthSq()<1e-8&&it.set(1,0,0),it.normalize();let _e=1;if(k>0&&k<ge-1){Ve.set(q[k*3]-Ae.x,q[k*3+1]-Ae.y,q[k*3+2]-Ae.z).normalize();let Pt=Ve.cross(ke).normalize();_e=1/Math.max(.35,Math.abs(Pt.dot(it)))}k>0&&(Y+=Math.hypot(q[k*3]-q[k*3-3],q[k*3+1]-q[k*3-2],q[k*3+2]-q[k*3-1]));let Ue=Y;k===0&&(Xe.addScaledVector(Le,-ue),Ue=-ue),k===ge-1&&(Xe.addScaledVector(Le,ue),Ue=ie+ue);let rt=Xe.x-it.x*ue*_e,we=Xe.y-it.y*ue*_e,He=Xe.z-it.z*ue*_e,Qe=Xe.x+it.x*ue*_e,Re=Xe.y+it.y*ue*_e,bt=Xe.z+it.z*ue*_e;if(k>0){let Pt=ae?X:O;if(Pt>=Ee)return;let wn=Pt*4,Cs=(di,ah,Uo,Oo,Ii,Sa)=>{J[(wn+di)*3]=ah,J[(wn+di)*3+1]=Uo,J[(wn+di)*3+2]=Oo,me.set([Ii,Sa,ie,ue],(wn+di)*4),ce.set([Ne,xe[0],xe[1],xe[2]],(wn+di)*4),Me.set([Se,E,S,0],(wn+di)*4)};Cs(0,Q[0],Q[1],Q[2],Z,-ue),Cs(1,R[0],R[1],R[2],Z,ue),Cs(2,rt,we,He,Ue,-ue),Cs(3,Qe,Re,bt,Ue,ue),ae?X++:O++}Q=[rt,we,He],R=[Qe,Re,bt],Z=Ue}}let oe=new Float32Array(210);function Te(q,ge,ue,ae,Ne,xe){Ne[xe*3]=q[0],Ne[xe*3+1]=q[1],Ne[xe*3+2]=q[2];let Se=1<<ae;for(let E=1;E<=Se;E++){let S=E/Se;Ne[(xe+E)*3]=q[0]+(ge[0]-q[0])*S,Ne[(xe+E)*3+1]=q[1]+(ge[1]-q[1])*S,Ne[(xe+E)*3+2]=q[2]+(ge[2]-q[2])*S}for(let E=Se;E>1;E>>=1)for(let S=E/2;S<Se;S+=E){let J=S-E/2,me=S+E/2,ce=Math.hypot(Ne[(xe+me)*3]-Ne[(xe+J)*3],Ne[(xe+me)*3+1]-Ne[(xe+J)*3+1],Ne[(xe+me)*3+2]-Ne[(xe+J)*3+2]);for(let Me=0;Me<3;Me++)Ne[(xe+S)*3+Me]=(Ne[(xe+J)*3+Me]+Ne[(xe+me)*3+Me])/2+(Math.random()*2-1)*ce*ue*(Me===1?.5:1)}return Se+1}function ve(q){let ge=[q.a[0],q.a[2],q.a[1]],ue=[q.b[0],q.b[2],q.b[1]],ae=Math.hypot(ue[0]-ge[0],ue[1]-ge[1],ue[2]-ge[2]);if(ae<.5)return;let Ne=ae>60?5:ae>25?4:ae>8?3:2,xe=Te(ge,ue,.34,Ne,oe,0),Se=q.w||1,E=q.c,S=q.a2==null?1:q.a2;he(oe,xe,2.2+Se*1.9,!1,Bc.bolt,E,S,0,q.seed||0);let J=Math.random()<(q.fork==null?.6:q.fork)*Math.min(1,ae/30)?1+(Math.random()<.4?1:0):0;for(let me=0;me<J;me++){let ce=1+Math.floor(Math.random()*(xe-2)),Me=[oe[ce*3],oe[ce*3+1],oe[ce*3+2]],Ee=ae*(.2+Math.random()*.25),ie=ue[0]-ge[0],Y=ue[2]-ge[2],Q=Math.atan2(Y,ie)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6),R=[Me[0]+Math.cos(Q)*Ee,Math.max(.3,Me[1]+(Math.random()-.5)*Ee*.4),Me[2]+Math.sin(Q)*Ee],Z=new Float32Array(60),k=Te(Me,R,.38,Math.max(2,Ne-2),Z,0);he(Z,k,1.6+Se*1.2,!1,Bc.bolt,E,S*.7,0,(q.seed||0)+me+1)}}let Ce=new Float32Array(192);function Ye(q,ge){O=0,X=0,pe.setFromMatrixPosition(t.matrixWorld);let ue=0,ae=0,Ne=q&&q.q,xe=q&&q.nq||0,[Se,E,S,J]=l.map(Q=>Q.array),[me,ce,Me,Ee]=d.map(Q=>Q.array);for(let Q=0;Q<xe;Q++){let R=Q*K_,Z=Ne[R+8]>19.5;if(Z?ae>=zc:ue>=zc)continue;let k=(Z?ae++:ue++)*4,de=Z?me:Se,be=Z?ce:E,_e=Z?Me:S,Ue=Z?Ee:J;de[k]=Ne[R],de[k+1]=Ne[R+2]+(Z?.12:0),de[k+2]=Ne[R+1],de[k+3]=Ne[R+3],be[k]=Ne[R+4],be[k+1]=Ne[R+5],be[k+2]=Ne[R+6],be[k+3]=Ne[R+7],_e[k]=Ne[R+8],_e[k+1]=Ne[R+9],_e[k+2]=Ne[R+10],_e[k+3]=Ne[R+11],Ue[k]=Ne[R+12],Ue[k+1]=Ne[R+14],Ue[k+2]=Ne[R+13],Ue[k+3]=Ne[R+15]}for(let[Q,R,Z]of[[l,ue,o],[d,ae,f.geometry]])if(Z.instanceCount=R,R)for(let k of Q)k.clearUpdateRanges(),k.addUpdateRange(0,R*4),k.needsUpdate=!0;h.visible=ue>0,f.visible=ae>0;for(let Q of q&&q.rb||[]){let R=Q.pts.length/3|0,Z=0;for(let k=0;k<R&&Z<64;k++){let de=Q.pts[k*3],be=Q.pts[k*3+2]+(Q.k===Bc.spill?.14:0),_e=Q.pts[k*3+1];Z&&Math.abs(de-Ce[Z*3-3])+Math.abs(be-Ce[Z*3-2])+Math.abs(_e-Ce[Z*3-1])<.05||(Ce[Z*3]=de,Ce[Z*3+1]=be,Ce[Z*3+2]=_e,Z++)}he(Ce,Z,Q.w,Q.k===Bc.spill,Q.k,Q.c,Q.a==null?1:Q.a,Q.heat||0,Q.seed||0)}for(let Q of q&&q.bolts||[])ve(Q);for(let[Q,R,Z,k]of[[_,O,g,T],[U,X,y,W]])if(Z.setDrawRange(0,R*6),k.visible=R>0,R)for(let de of Q)de.clearUpdateRanges(),de.addUpdateRange(0,R*4*de.itemSize),de.needsUpdate=!0;let ie=q&&q.lq,Y=q?Math.min(Tm,q.nl||0):0;if(se.visible=Y>0,Y){let[Q,R]=$.map(He=>He.array),Z=1/0,k=1/0,de=-1/0,be=-1/0;for(let He=0;He<Y;He++){let Qe=He*J_,Re=He*4,bt=ie[Qe+2],Pt=ie[Qe+3]>.5?2.2:1.6;Q[Re]=ie[Qe],Q[Re+1]=ie[Qe+1],Q[Re+2]=bt,Q[Re+3]=ie[Qe+3],R[Re]=ie[Qe+4],R[Re+1]=ie[Qe+5],R[Re+2]=ie[Qe+6],R[Re+3]=ie[Qe+7],Z=Math.min(Z,ie[Qe]-bt*Pt),de=Math.max(de,ie[Qe]+bt*Pt),k=Math.min(k,ie[Qe+1]-bt*Pt),be=Math.max(be,ie[Qe+1]+bt*Pt)}te.instanceCount=Y;for(let He of $)He.clearUpdateRanges(),He.addUpdateRange(0,Y*4),He.needsUpdate=!0;G.value.set(ge.x,ge.y,ge.w,ge.h);let _e=Math.round(nt(ge.w/1.25,64,512)),Ue=Math.round(nt(ge.h/1.25,64,1024));(H.width!==_e||H.height!==Ue)&&H.setSize(_e,Ue);let rt=i.getRenderTarget(),we=i.autoClear;i.setRenderTarget(H),i.autoClear=!0,i.render(L,t),i.setRenderTarget(rt),i.autoClear=we,le.value.set(Math.max(ge.x,Z),Math.max(ge.y,k),Math.min(ge.x+ge.w,de)-Math.max(ge.x,Z),Math.min(ge.y+ge.h,be)-Math.max(ge.y,k)),(le.value.z<=0||le.value.w<=0)&&(se.visible=!1)}return{quads:ue,flats:ae,ribbons:O,spill:X,liquids:Y}}let nt=(q,ge,ue)=>q<ge?ge:q>ue?ue:q;async function N(q){for(let ge of r.children)ge.visible=!0;o.instanceCount=1,f.geometry.instanceCount=1,te.instanceCount=1,g.setDrawRange(0,6),y.setDrawRange(0,6);try{i.compile(L,t),await i.compileAsync(r,t,e);let ge=i.getRenderTarget();i.setRenderTarget(H),i.render(L,t),i.setRenderTarget(ge),q&&await q()}catch{}o.instanceCount=0,f.geometry.instanceCount=0,te.instanceCount=0,g.setDrawRange(0,0),y.setDrawRange(0,0);for(let ge of r.children)ge.visible=!1}return{draw:Ye,warm:N,group:r,half:I}}var Et={duty:.56,lift:8,reach:19,ease:9,pace:[1.9,1.85,70],spring:13,turn:11,tilt:15},Em=[[0,66,7],[-9,57,9],[9,57,9],[-19,50,13],[19,50,13],[-12,36,6],[12,36,6],[0,22,5],[-14,14,6],[14,14,6],[0,-2,5],[-14,-14,6],[14,-14,6],[-30,42,13],[30,42,13],[-33,5,13],[33,5,13],[-36,-26,15],[32,-24,15]],Rm=[[0,-34,2],[-21,-52,5],[21,-52,5],[0,-58,0],[0,-84,9]],rM=[[0,33,-15],[-6,33,-15],[6,33,-15],[-12,31,-14],[12,31,-14],[-13,17,-12],[13,17,-12]],aM=[[0,-4],[0,-4],[1,0],[1,0],[0,3],[-3,9.5]],oM=9,lM=1/60,Cm=i=>i-Math.round(i/(2*Math.PI))*2*Math.PI,oi=(i,e,t)=>Math.min(t,Math.max(e,i)),rn=Array.from({length:12},()=>new Ge),lr=Array.from({length:8},()=>new P),Gc=new cn,ar=new Ge,df=new Ge,Hc=new Ct,MA=new Ct,cM=new P,hM=new P,mn=new P,Vc=new P,ua=new P,Pm=new P,uM=new P;function Im(i,e,t,n){let s=Math.atan2(t.y-e.y,t.x-e.x),r=Math.cos(s),a=Math.sin(s),o=n.H.set(e.x+i.coxa*Math.cos(i.tilt)*r,e.y+i.coxa*Math.cos(i.tilt)*a,e.z+i.coxa*Math.sin(i.tilt)),l=(t.x-o.x)*r+(t.y-o.y)*a,c=t.z-o.z,h=Math.min(Math.max(Math.hypot(l,c),Math.abs(i.femur-i.tibia)+.01),i.femur+i.tibia-.01),u=Math.atan2(c,l)+Math.acos(Math.max(-1,Math.min(1,(i.femur*i.femur+h*h-i.tibia*i.tibia)/(2*i.femur*h)))),f=n.K.set(o.x+i.femur*Math.cos(u)*r,o.y+i.femur*Math.cos(u)*a,o.z+i.femur*Math.sin(u));return n.psi=s,n.a0=i.tilt,n.a1=u,n.a2=Math.atan2(t.z-f.z,(t.x-f.x)*r+(t.y-f.y)*a),n}function fa(i,e,t,n){return rn[11].makeRotationY(-n),i.makeRotationZ(t).multiply(rn[11]).setPosition(e.x,e.y,e.z)}function or(i,e){return lr[5].set(e[0],e[1],e[2]).applyMatrix4(i.setPosition(0,0,0)),i.setPosition(e[0]-lr[5].x,e[1]-lr[5].y,e[2]-lr[5].z)}function fM(i){if(i.rest)return i;let e={H:new P,K:new P};return i.rest=i.legs.map(t=>{let n={coxa:t.coxa??i.coxa,tilt:t.tilt??i.tilt,femur:t.femur??i.femur,tibia:t.tibia??i.tibia},s=new P(...t.socket),r=new P(...t.foot),a=Im(n,s,r,e),o=[fa(new Ge,s,a.psi,a.a0),fa(new Ge,a.H,a.psi,a.a1),fa(new Ge,a.K,a.psi,a.a2)].map(c=>c.invert()),l=t.side==="R"?1:0;return{P:n,S:s,F:r,inv:o,sx:l?1:-1,pair:t.pair,off:(t.pair+l)%2*.5+(2-t.pair)*.012,k:i.legs.indexOf(t)}}),i.rest.forEach(t=>{t.near=i.rest.filter(n=>n!==t&&(n.pair===t.pair||n.sx===t.sx&&Math.abs(n.pair-t.pair)===1)).map(n=>n.k)}),i.lift=i.gait&&i.gait.lift||Et.lift,i.reach=i.gait&&i.gait.reach||Et.reach,i}function pf(i,e,t,n,s,r){let a=e+"V",o=e+"T",l=e+"U";if(i[o]==null){i[e]=i[o]=t,i[a]=i[l]=0;return}if(!(n>0)){t!==i[o]&&(i[o]=t);return}let c=(t-i[o])/n;Math.abs(c)>r&&(c=i[l]);let h=i[e]-(t-c*n),u=i[a]-c+s*h,f=Math.exp(-s*n);i[e]=t+(h+u*n)*f,i[a]=c+(i[a]-c-s*u*n)*f,i[o]=t,i[l]=c}function Ao(i,e,t,n,s){let r=e+"V";if(i[e]==null){i[e]=t,i[r]=0;return}let a=i[e]-t,o=i[r]+s*a,l=Math.exp(-s*n);i[e]=t+(a+o*n)*l,i[r]=(i[r]-s*o*n)*l}function Lm({time:i,setBone:e,rig:t,ground:n}){let s=u=>({t:null,ph:0,w:0,air:0,eat:0,nod:0,hy:0,roll:0,lunge:0,sa:0,sav:0,go:0,dip:0,dipV:0,up:0,vz:0,sol:{H:new P,K:new P},foot:u.rest.map(f=>f.F.clone()),tips:u.rest.map(()=>new P),down:u.rest.map(()=>!0),at:u.rest.map(()=>new P),from:u.rest.map(()=>new P),to:u.rest.map(()=>new P),sw:u.rest.map(()=>!1),q:u.rest.map(()=>0),base:0}),r=(u,f,d)=>Math.max(d,n.at(u,f)),a=(u,f,d)=>Math.max(d,n.soft(u,f));function o(u,f,d,g,b,m,p,x){for(let _=0;_<7;_++){let v=_*.13,M=f.x+(g.x-f.x)*v,T=f.y+(g.y-f.y)*v*.3,y=f.z+(g.z-f.z)*v,w=-7,D=null;if(T-w*d.y<r(M-w*d.x,y-w*d.z,b))D=w;else for(let C=w+1.5;C<=9;C+=1.5)if(T-C*d.y<r(M-C*d.x,y-C*d.z,b)){let F=C-1.5,U=C;for(let W=0;W<4;W++){let I=(F+U)/2;T-I*d.y<r(M-I*d.x,y-I*d.z,b)?U=I:F=I}D=U;break}if(D!=null){u.set(M-D*d.x,T-D*d.y,y-D*d.z);let C=r(u.x,u.z,b);if((D===w||u.y<C&&C-u.y<1.2)&&(u.y=C),_===6||u.distanceTo(f)<13&&c(m,uM.set(u.x-p,u.y,u.z-x))<1)return!0}}return u.set(f.x,r(f.x,f.z,b),f.z),!1}function l(u,f,d,g,b,m){let p=g.sc?g.sc[2]:g.s||1,x=g.z||0,_=!!d.air&&x>0,v=f.fxT!=null&&Math.hypot(g.x-f.fxT,g.y-f.fyT)>45&&!(b>0&&Math.hypot(g.x-f.fxT,g.y-f.fyT)/b<160);if(f.fxT==null||v||d.snap){for(let Ve of["fx","fy","yaw","z","pit","rol","tip"])f[Ve]=f[Ve+"T"]=null;f.far=!0}let M=g.yaw||0;f.yawT!=null&&(M=f.yawT+Cm(M-f.yawT)),d.air?(f.fx=f.fxT=g.x,f.fy=f.fyT=g.y,f.yaw=f.yawT=M,f.fxV=f.fyV=f.yawV=f.fxU=f.fyU=f.yawU=0):(pf(f,"fx",g.x,b,Et.spring,190),pf(f,"fy",g.y,b,Et.spring,190),pf(f,"yaw",M,b,Et.turn,9));let T=f.fx,y=f.fy,w=Math.cos(f.yaw),D=Math.sin(f.yaw),C=46*p,F=34*p,U=34*p,W=Math.max(.35,Math.cos(f.pit||0)),I=oi((f.fxV||0)*D-(f.fyV||0)*w,0,80)*.08,H=!_&&n.any,te=(Ve,Fe)=>H?a(T+D*Ve+w*Fe,y-w*Ve+D*Fe,x):x,$=te(0,0),G=Ve=>Math.max(Ve,$-oM),B=G(te(C*W+I,0)),V=G(te(-F*W,0)),L=G(te(0,-U)),j=G(te(0,U)),le=H?Math.max(V+(B-V)*F/(C+F),$*.8+.1*(L+j)):x;Ao(f,"pit",H?Math.asin(oi((B-V)/(C+F),-.86,.86)):0,b,Et.tilt),Ao(f,"rol",H?Math.asin(oi((L-j)/(2*U),-.34,.34)):0,b,Et.tilt);let K=f.z;f.z==null||_||x>0&&d.air?(f.z=le,f.zV=0,f.fall=!1):f.fall||le<f.z-5?(f.fall=!0,f.zV=Math.min(0,f.zV)-620*b,f.z+=f.zV*b,f.z<=le+.2&&(f.z=le,f.fall=!1,f.dipV-=Math.min(70,-f.zV*.45),f.zV=0)):Ao(f,"z",le,b,Et.tilt),f.dipV+=(-260*f.dip-20*f.dipV)*b,f.dip+=f.dipV*b;let se=0,pe=f.sac||1,Ae=9.5*Math.max(0,f.lunge),fe=Ve=>Hc.setFromEuler(Gc.set(Ve,-f.yaw,-f.rol,"YXZ")),Le=(Ve,Fe,O)=>(mn.set(Ve[0]*p*Fe,Ve[2]*p,-(m.ped[1]*(1-Fe)+(Ve[1]+(Ve[1]>50?Ae:0))*Fe)*p).applyQuaternion(Hc),r(T+mn.x,y+mn.z,x)-(f.z+O+mn.y));if(H){fe(f.pit);let Ve=0,Fe=0;for(let O of Em)O[1]>40&&(Ve=Math.max(Ve,Le(O,1,0)));for(let O of Rm)Fe=Math.max(Fe,Le(O,pe,0));Ao(f,"tip",oi((Math.min(Ve,22)-Math.min(Fe,22))/(95*p),-.45,.6),b,Et.tilt*1.3)}else Ao(f,"tip",0,b,Et.tilt);if(fe(oi(f.pit+f.tip,-.75,1.12)),H){for(let Ve of Em)se=Math.max(se,Le(Ve,1,0));for(let Ve of Rm)se=Math.max(se,Le(Ve,pe,0));se=Math.min(se,24)}f.up=d.snap||f.far?se:se>f.up?f.up+(se-f.up)*(1-Math.exp(-b*45)):f.up+(se-f.up)*(1-Math.exp(-b*9)),f.up<se-1&&(f.up=se-1);let it=u.hold,ke=d.jit||[0,0];it.position.set(T+ke[0],f.z+f.up+f.dip,y+ke[1]),it.quaternion.copy(Hc),g.sc?it.scale.set(g.sc[0],g.sc[1],g.sc[2]):it.scale.setScalar(p),ar.compose(it.position,it.quaternion,it.scale).multiply(rn[10].set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)),df.copy(ar).invert();let Xe=d.nod||0;if(H){let Ve=f.eat,Fe=.1*Ve+.17*Math.max(0,f.lunge),O=m.neck,X=-.75;for(let he=-.75;he<.76;he+=.125){let oe=he+Fe,Te=O[1]+33*Math.cos(oe)-15*Math.sin(oe)+Ae,ve=O[2]-15*Math.cos(oe)-33*Math.sin(oe),Ce=!1;for(let Ye=-11;Ye<12&&!Ce;Ye+=5.5)mn.set(Ye,Te,ve).applyMatrix4(ar),Ce=r(mn.x,mn.z,x)>mn.y;if(Ce)break;X=he}Xe=Ve>.05&&X<.7?X+.06:Math.min(Xe,X)}return f.nodT=Xe,f.base=x,f.s=p,f.ground=le,K}let c=(u,f)=>{ua.copy(f).applyMatrix4(df);let d=Math.hypot(ua.x-u.S.x,ua.y-u.S.y)-u.P.coxa*Math.cos(u.P.tilt);return Math.hypot(d,ua.z-u.S.z)/(u.P.femur+u.P.tibia)};function h(u,f,d,g){let b=u.s,m=u.base,p=cM.set(0,1,0).applyQuaternion(Hc),x=u.fxV||0,_=u.fyV||0,v=Math.hypot(x,_),M=Math.abs(u.yawV||0)*9,T=v+M+Math.abs(u.zV||0)*.4,y=T>5,w=Et.pace[0]+Et.pace[1]*Math.min(1.25,T/Et.pace[2]),D=y?w*d:0;u.ph=(u.ph+D)%1,u.go+=((y?1:0)-u.go)*(1-Math.exp(-d*12)),u.pace=w;let C=u.eat,F=v>.1?Math.min(v/w,25):0,U=-1,W=0;g.rest.forEach((I,H)=>{let te=aM[H],$=u.go,G=Vc.set(I.F.x+I.sx*(te[0]*$+3*C),I.F.y+te[1]*$+(I.pair===0?6*C:0),0).applyMatrix4(ar),B=((u.ph-I.off)%1+1)%1,V=u.at[H],L=G.x,j=G.z;if(u.far){u.sw[H]=!1,ua.copy(I.S).applyMatrix4(ar),o(V,G.addScaledVector(hM.set(x,0,_),v>.1?F/v*(B<Et.duty?Et.duty/2-B:0):0),p,Pm.copy(ua),m,I,G.x-L,G.z-j);return}let le=r(V.x,V.z,m),K=!u.sw[H]&&V.y>le+5;!u.sw[H]&&V.y>le?V.y=Math.max(le,V.y-70*d):!u.sw[H]&&le>V.y+.5&&le<V.y+4&&(V.y=le);let se=V.distanceTo(G),pe=se>(u.fall?4:9.5)||!u.sw[H]&&c(I,V)>1.005-.1*Math.min(1,Math.abs(u.yawV||0)/3),Ae=y&&(B>=Et.duty&&B<Et.duty+2*D||pe&&B>Et.duty-.12&&B<Et.duty);if(u.sw[H]||(Ae||K||pe&&(u.fall||I.near.every(fe=>!u.sw[fe])||(se>13||c(I,V)>1.08)&&u.sw.filter(Boolean).length<(u.eat>.3||u.zV>8?4:3))?(u.sw[H]=!0,u.q[H]=Ae?oi((B-Et.duty)/(1-Et.duty),0,.5):0,u.own=u.own||[],u.own[H]=!Ae,u.from[H].copy(V),u.to[H].copy(V)):!y&&se>1.4&&se>W&&I.near.every(fe=>!u.sw[fe])&&(U=H,W=se)),u.sw[H]){u.q[H]+=y&&!u.own[H]?D/(1-Et.duty):d*(u.fall||u.eat>.3?8:6);let fe=Math.min(1,u.q[H]),Le=y?(1-fe)*(u.own[H]?.15:(1-Et.duty)/w)+Et.duty/2/w:0,it=oi((u.yawV||0)*Le,-.55,.55),ke=G.x-u.fx,Xe=G.z-u.fy;mn.set(G.x+x*Le-Xe*it,G.y,G.z+_*Le+ke*it),o(Vc,mn,p,Pm.copy(I.S).applyMatrix4(ar),m,I,mn.x-L,mn.z-j),(fe<.85||Vc.distanceTo(u.to[H])>6)&&u.to[H].lerp(Vc,fe<.05?1:1-Math.exp(-d*28));let Ve=fe*fe*(3-2*fe),Fe=Math.sin(Math.PI*fe),O=u.to[H],X=u.from[H],he=Et.lift*b*Math.pow(Fe,.85)+.12*Math.abs(O.y-X.y)*Fe;V.lerpVectors(X,O,Ve).addScaledVector(p,he);let oe=r(V.x,V.z,m);if(V.y<oe+.6*Fe&&(V.y=oe+.6*Fe),fe>=1){u.sw[H]=!1,V.copy(O);let Te=r(V.x,V.z,m);V.y<Te&&(V.y=Te)}}else if(u.eat>.05&&c(I,V)>1.1){V.lerp(mn.set(L,V.y,j),1-Math.exp(-d*16));let fe=r(V.x,V.z,m);V.y=fe>V.y?fe:Math.max(fe,V.y-90*d)}u.down[H]=!u.sw[H]}),U>=0&&(u.sw[U]=!0,u.q[U]=0,u.own=u.own||[],u.own[U]=!0,u.from[U].copy(u.at[U]),u.to[U].copy(u.at[U])),u.far=!1}return function(f,d,g){let b=fM(t()),m=f.bones,p=d.time!=null?d.time:i.value,x=d.clock!=null?d.clock:p,_=d.seed||0,v=f.cs||(f.cs=s(b)),M=v.t==null?0:oi(x-v.t,0,.1);x-v.t>.45&&(v.fxT=null),v.t=x;let T=!g||!!d.snap,y=d.snap?1:1-Math.exp(-M*Et.ease),w=d.walk!=null&&!d.air;v.w+=((w?1:0)-v.w)*y,v.air+=((d.air?1:0)-v.air)*(d.snap?1:1-Math.exp(-M*16));let D=(d.chew||0)>0||(d.nod||0)>.2;if(v.eat+=((D?1:0)-v.eat)*y,v.hy+=((d.yaw||0)-v.hy)*y,v.roll+=((d.roll||0)-v.roll)*y,v.lunge+=((d.lunge||0)-v.lunge)*(d.snap?1:1-Math.exp(-M*34)),T)v.ph=d.walk||0,v.go=v.w,g&&(f.hold.rotation.y=-(g.yaw||0));else{v.air>.5&&!d.air&&(v.far=!0);let X=Math.max(1,Math.ceil(M/lM-.01)),he=v.was,oe=he&&!d.air&&!v.far&&Math.hypot(g.x-he.x,g.y-he.y)<45?he:null;for(let Te=1;Te<=X;Te++){let ve=Te/X,Ce=Te<X&&oe?Object.assign(v.mid||(v.mid={}),g,{x:oe.x+(g.x-oe.x)*ve,y:oe.y+(g.y-oe.y)*ve,yaw:oe.yaw+Cm((g.yaw||0)-oe.yaw)*ve}):g;l(f,v,d,Ce,M/X,b),h(v,d,M/X,b)}v.was=Object.assign(he||{},{x:g.x,y:g.y,yaw:g.yaw||0})}{let X=T?d.nod||0:v.nodT||0;v.nod+=(X-v.nod)*(d.snap?1:1-Math.exp(-M*(X<v.nod?34:12))),!T&&n.any&&v.nod>X+.07&&(v.nod=X+.07)}let C=v.go*(1-v.air),F=v.air,U=v.eat,W=v.ph*2*Math.PI,I=p,H=v.lunge,te=oi(((d.swell||1)-1)/.85,0,1),$=Math.sin(I*(2.1+2.6*te)+_*3.7),G=C*(.55*Math.cos(2*W+.4)-3.4)+(1-C)*.35*$+F*2.5*Math.sin(x*9+_),B=or(rn[0].makeRotationFromEuler(Gc.set(-.1*U-.05*H+C*.012*Math.sin(2*W),C*.035*Math.sin(W)+F*.12*Math.sin(x*7+_),C*.032*Math.sin(W+1.2),"ZXY")),b.body);B.elements[12]+=C*1.1*Math.sin(W+.5),B.elements[13]+=5*H,B.elements[14]+=G-1.5*U,e(m,"body",B);let V=oi(.06*(v.yawV||0),-.35,.35)*(1-F),L=rn[1],j=()=>{L.copy(B).multiply(or(rn[2].makeRotationFromEuler(Gc.set(-v.nod-.12*H,-v.roll,-v.hy-V-C*.03*Math.sin(W+1.2),"ZXY")),b.neck)),H&&L.multiply(rn[2].makeTranslation(0,4.5*H,-1.5*H))};if(j(),!T&&!d.air&&n.any&&M>0)for(let X=0,he=b.neck;X<4;X++){let oe=0;for(let[Te,ve,Ce]of rM)mn.set(he[0]+Te,he[1]+ve,he[2]+Ce).applyMatrix4(L).applyMatrix4(ar),oe=Math.max(oe,r(mn.x,mn.z,v.base)-mn.y);if(oe<1)break;v.nod=Math.max(-.9,v.nod-Math.min(.2,(oe-.8)/(36*v.s))),j()}e(m,"head",L);let le=Math.max(d.chew||0,.7*Math.pow(Math.max(0,Math.sin(x*2.3+_*5.1)),14));for(let[X,he]of[["JL",-1],["JR",1]]){let oe=b.jaw,Te=he*(.3*le-.12);e(m,X,rn[3].copy(L).multiply(or(rn[4].makeRotationZ(Te),[he*oe[0],oe[1],oe[2]])))}if(!T&&M>0){let X=oi(.085*(v.yawV||0),-.4,.4)*(1-F);for(let he=0,oe=Math.ceil(M/.009),Te=M/oe;he<oe;he++)v.sav+=(110*(X-v.sa)-11*v.sav)*Te,v.sa+=v.sav*Te}let K=v.sa+C*-.05*Math.sin(W-.7)+(1-C)*.025*Math.sin(x*1.1+_)+F*.15*Math.sin(x*6+_+1),se=rn[5].copy(B).multiply(or(rn[6].makeRotationFromEuler(Gc.set(C*.02*Math.cos(2*W-.8)-.04*te+.08*U,0,K,"ZXY")),b.ped)),pe=(1+(b.grow??1)*((d.swell||1)-1))*(1+(.012+.02*te)*$),Ae=1+.85*(pe-1);e(m,"sac",rn[7].copy(se).multiply(or(rn[8].makeScale(pe,pe,Ae),b.ped))),v.sac=pe;let fe=Math.pow(pe,.88),Le=Math.pow(pe,.45),it=Math.pow(Ae,.75);for(let X of b.plates){let he=X.c,oe=b.ped[0]+(he[0]-b.ped[0])*pe,Te=b.ped[1]+(he[1]-b.ped[1])*pe,ve=b.ped[2]+(he[2]-b.ped[2])*Ae;rn[9].makeScale(fe,Le,it).setPosition(oe-fe*he[0],Te-Le*he[1],ve-it*he[2]),e(m,X.bone,rn[10].copy(se).multiply(rn[9]))}let ke=lr[0],Xe=lr[1],Ve=lr[2],Fe=v.sol,O=Math.min(b.reach,(d.stride||60)*.28);b.rest.forEach((X,he)=>{let oe=X.F,Te=X.pair===0?1:0,ve=x*16+he*1.9+_;if(T){let nt=((v.ph-X.off)%1+1)%1,N=(nt-Et.duty)/(1-Et.duty),q=v.w;Xe.set(oe.x+X.sx*U*(Te?5:2),oe.y+U*(Te?7:-1),0),nt<Et.duty?Xe.y+=q*O*(1-2*nt/Et.duty):(Xe.y-=q*O*Math.cos(Math.PI*N),Xe.z+=q*b.lift*Math.pow(Math.sin(Math.PI*N),.8)),v.down[he]=nt<Et.duty}else Xe.copy(v.at[he]).applyMatrix4(df);F>.001&&Xe.lerp(Ve.set(oe.x-X.sx*10,oe.y+8*Math.sin(ve),8+6*Math.cos(ve)),F),v.foot[he].copy(Xe),F>=.5&&(v.down[he]=!1),ke.copy(X.S).applyMatrix4(B),Im(X.P,ke,Xe,Fe);let Ce=b.legs[he].bones;e(m,Ce[0],fa(rn[3],ke,Fe.psi,Fe.a0).multiply(X.inv[0])),e(m,Ce[1],fa(rn[3],Fe.H,Fe.psi,Fe.a1).multiply(X.inv[1])),e(m,Ce[2],fa(rn[3],Fe.K,Fe.psi,Fe.a2).multiply(X.inv[2]));let Ye=Math.cos(Fe.a2);v.tips[he].set(Fe.K.x+X.P.tibia*Ye*Math.cos(Fe.psi),Fe.K.y+X.P.tibia*Ye*Math.sin(Fe.psi),Fe.K.z+X.P.tibia*Math.sin(Fe.a2))});for(let X of f.mats)X.m.userData.fill&&(X.m.userData.fill.value=te)}}var da=24,Wc=3,Fm=.15,mf=.9,Nm=(i,e)=>.62*Math.sin(47*i+1.4*Math.sin(39*e))*Math.sin(51*e+1.7*Math.sin(33*i))+.38*Math.sin(121*i+2*Math.sin(87*e))*Math.sin(133*e+1.1),dM=`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`,Dm=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},pM=(i,e,t)=>Math.min(1,Math.max(0,2*i-.5+.5*Math.sin(17*e+2*Math.sin(9*t))*Math.sin(21*t+1.3*Math.sin(14*e))+.12*Nm(e,t))),mM=`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;function gM(i,e,t,n,s){if(!e&&!t)return 0;let r=Nm(n,s),a=t>0?1-pM(t,n,s):1;for(let o=0;o<e;o++){let l=i[o],c=Math.hypot(n-l.x,s-l.y);c<l.z*Wc&&(a*=(1-l.w*(1-Dm(.4,1,c/l.z+.2*r)))*(1-Fm*Math.min(1,2*l.w)*(1-Dm(.2,1,c/l.z/Wc+.05*r))))}return 1-a}var qc=`
#define LF_BITES ${da}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, how much it has been gnawed at all
${dM}${mM}
float lfCut(vec2 p, out float wet) {  // how much of the rock is gone here, and how wet with acid
  float g = lfRag(p), gone = uEat.y > 0.0 ? lfPatch(uEat.y, p) : 0.0, left = 1.0 - gone; wet = 0.8 * gone * (0.7 + 0.3 * g);
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uEat.x) break;
    float d = distance(p, uBite[i].xy) / uBite[i].z;
    if (d > ${Wc.toFixed(1)}) continue;
    float q = d + 0.2 * g;
    left *= (1.0 - uBite[i].w * (1.0 - smoothstep(0.4, 1.0, q))) * (1.0 - ${Fm.toFixed(3)} * min(1.0, 2.0 * uBite[i].w) * (1.0 - smoothstep(0.2, 1.0, d / ${Wc.toFixed(1)} + 0.05 * g)));
    wet = max(wet, uWet[i] * (1.0 - smoothstep(0.75, 1.45, q)));
  }
  return 1.0 - left;
}
`,Um=()=>({uBite:{value:Array.from({length:da},()=>new ht)},uWet:{value:new Array(da).fill(0)},uEat:{value:new ht}});function Om(i){return i.userData.eat=Um(),i.onBeforeCompile=function(e){Object.assign(e.uniforms,this.userData.eat),e.vertexShader=`varying vec3 vRock;
`+qc+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),e.fragmentShader=`varying vec3 vRock;
`+qc+`
float lfHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lfFace = 0.0, lfWet = 0.0, lfGone = 0.0, lfLip = 0.0;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (uEat.x + uEat.y > 0.0) {
  lfGone = lfCut(vRock.xz, lfWet);
  if (lfGone > ${mf.toFixed(2)}) discard;                     // eaten right through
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
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`)},i.customProgramCacheKey=()=>"stone",i}function km(i){let e=new ms({depthPacking:au});return e.side=i.side,e.onBeforeCompile=t=>{Object.assign(t.uniforms,i.userData.eat),t.vertexShader=`varying vec3 vRock;
`+qc+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),t.fragmentShader=`varying vec3 vRock;
`+qc+t.fragmentShader.replace("void main() {",`void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${mf.toFixed(2)}) discard; }`)},e.customProgramCacheKey=()=>"stone-depth",e}var Bm=Um;function zm(i,e,t){let n=e.bites,s=n?Math.min(da,n.length):0,r=e.sc[0],a=e.sc[2];for(let o=0;o<s;o++){let l=n[o];i.uBite.value[o].set(l[0]/r,l[1]/a,l[2]/Math.abs(r),l[3]),i.uWet.value[o]=l[4]||0}i.uEat.value.set(s,e.melt||0,t,1)}var vs=null;function Gm(i){let e=null;if(i.traverse(p=>{p.isMesh&&!e&&(e=p)}),!e)return;let t=e.geometry.attributes.position.array,n=e.geometry.index.array,s=1/86,r=9,a=-9,o=9,l=-9,c=0;for(let p=0;p<t.length;p+=3)r=Math.min(r,t[p]),a=Math.max(a,t[p]),o=Math.min(o,t[p+2]),l=Math.max(l,t[p+2]),c=Math.max(c,t[p+1]);let h=8,u=Math.ceil((a-r)/s)+1+2*h,f=Math.ceil((l-o)/s)+1+2*h;r-=h*s,o-=h*s;let d=new Float32Array(u*f),g=(p,x,_)=>{let v=Math.round((p-r)/s)+u*Math.round((_-o)/s);x>d[v]&&(d[v]=x)};for(let p=0;p<n.length;p+=3){let x=n[p]*3,_=n[p+1]*3,v=n[p+2]*3,M=Math.max(1,Math.ceil(Math.max(Math.hypot(t[x]-t[_],t[x+2]-t[_+2]),Math.hypot(t[x]-t[v],t[x+2]-t[v+2]))/s*1.5));for(let T=0;T<=M;T++)for(let y=0;y<=M-T;y++){let w=M-T-y;g((t[x]*T+t[_]*y+t[v]*w)/M,(t[x+1]*T+t[_+1]*y+t[v+1]*w)/M,(t[x+2]*T+t[_+2]*y+t[v+2]*w)/M)}}let b=d.slice(),m=4;for(let p=0;p<2;p++)for(let[x,_]of[[1,0],[0,1]]){let v=new Float32Array(u*f);for(let M=0;M<f;M++)for(let T=0;T<u;T++){let y=0;for(let w=-m;w<=m;w++){let D=T+w*x,C=M+w*_;D>=0&&C>=0&&D<u&&C<f&&(y+=b[C*u+D])}v[M*u+T]=y/(2*m+1)}b=v}vs={NX:u,NZ:f,x0:r,z0:o,cell:s,h:d,b,top:c}}var Hm=()=>vs?vs.top:.339;function bM(i,e,t){let n=vs,s=(e-n.x0)/n.cell,r=(t-n.z0)/n.cell,a=Math.floor(s),o=Math.floor(r);if(a<0||o<0||a>=n.NX-1||o>=n.NZ-1)return 0;let l=s-a,c=r-o,h=o*n.NX+a;return(i[h]*(1-l)+i[h+1]*l)*(1-c)+(i[h+n.NX]*(1-l)+i[h+n.NX+1]*l)*c}function Vm(){let i=[],e=0,t=(n,s,r)=>{let a=0;for(let o=0;o<e;o++){let l=i[o],c=(n-l.x)/l.sx,h=(s-l.y)/l.sz;if(Math.abs(c)>.6||Math.abs(h)>.42)continue;let u=bM(r?vs.b:vs.h,c,h);if(!(u<=0)){if(l.n||l.melt){let f=gM(l.B,l.n,l.melt,c,h);u=f>mf?0:Math.min(u,vs.top*(1-f))}a=Math.max(a,u*l.sy+l.z)}}return a};return{set(n){if(e=0,!!vs){for(let s of n)if(s.m==="ridge"){let r=i[e]||(i[e]={B:Array.from({length:da},()=>new ht)});e++,r.x=s.x,r.y=s.y,r.z=s.z||0,r.sx=s.sc[0],r.sy=s.sc[1],r.sz=s.sc[2],r.melt=s.melt||0,r.n=s.bites?Math.min(da,s.bites.length):0;for(let a=0;a<r.n;a++){let o=s.bites[a];r.B[a].set(o[0]/r.sx,o[1]/r.sz,o[2]/Math.abs(r.sx),o[3])}}}},at:(n,s)=>e?t(n,s,!1):0,soft:(n,s)=>e?t(n,s,!0):0,get any(){return e>0}}}var kt={mask:{value:null},lamp:{value:new P(-200,650,300)},board:{value:new tt(400,800)},k:{value:.7}},gf=`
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
`,bf=`
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  lw = batchingMatrix * lw;
#endif
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  vLfW = (modelMatrix * lw).xyz; }`,Wm=new WeakSet;function Xc(i){if(!i||!i.isMeshStandardMaterial||Wm.has(i))return i;Wm.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfMask:kt.mask,uLfLamp:kt.lamp,uLfBoard:kt.board,uLfK:kt.k}),n.vertexShader=`varying vec3 vLfW;
`+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+bf),n.fragmentShader=gf+n.fragmentShader.replace("#include <opaque_fragment>",`{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t+"|sunlit",i}var qm=i=>i.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(Xc)}),xf=1.3;lt.tonemapping_fragment.includes("lf_l")||(lt.tonemapping_fragment+=`
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${xf.toFixed(2)})); }`);var pa={hemi:{sky:15923199,ground:9076856,k:.72},sun:{col:16774890,k:2.3},env:.85,exposure:1.1},xM=new P,vM=new P,yM=new P;function jc(i,e){let t=e.deg*Math.PI/180,n=Math.sin(t),s=Math.cos(t),r=e.eye,a=i.matrixWorld.makeBasis(xM.set(1,0,0),vM.set(0,n,-s),yM.set(0,s,n)).setPosition(r.x,r.z,r.y);i.matrixWorldInverse.copy(a).invert();let o=Math.hypot(r.x-e.W/2,r.y-e.H/2,r.z),l=o*.2,c=o*3,h=e.F;i.projectionMatrix.makePerspective(-l*e.cx/h,l*(e.cw-e.cx)/h,l*e.cy/h,l*(e.cy-e.ch)/h,l,c),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var Xm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),_=0;_<p.length;++_){var v=p.charCodeAt(_);x[_]=v>96?v-97:v>64?v-39:v+4}for(var M=0,_=0;_<p.length;++_)x[M++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,M)}function l(p,x,_,v,M,T,y){var w=p.exports.sbrk,D=v+3&-4,C=w(D*M),F=w(T.length),U=new Uint8Array(p.exports.memory.buffer);U.set(T,F);var W=x(C,v,M,F,T.length);if(W==0&&y&&y(C,D,M),_.set(U.subarray(C,C+v*M)),w(C-w(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(_){var v=_.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(_),M=u.length;M<p;++M)u[M]=d(v);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function b(p,x,_,v,M){for(var T=u[0],y=1;y<u.length;++y)u[y].pending<T.pending&&(T=u[y]);return new Promise(function(w,D){var C=new Uint8Array(_),F=++f;T.pending+=p,T.requests[F]={resolve:w,reject:D},T.object.postMessage({id:F,count:p,size:x,source:C,mode:v,filter:M},[C.buffer])})}function m(p){var x=p.data;self.ready.then(function(_){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],v,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(M){self.postMessage({id:x.id,count:x.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,_,v,M){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,_,v,r.exports[c[M]])},decodeIndexBuffer:function(p,x,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,_,v)},decodeIndexSequence:function(p,x,_,v){l(r,r.exports.meshopt_decodeIndexSequence,p,x,_,v)},decodeGltfBuffer:function(p,x,_,v,M,T){l(r,r.exports[h[M]],p,x,_,v,r.exports[c[T]])},decodeGltfBufferAsync:function(p,x,_,v,M){return u.length>0?b(p,x,_,h[v],c[M]):a.then(function(){var T=new Uint8Array(p*x);return l(r,r.exports[h[v]],T,p,x,_,r.exports[c[M]]),T})}}})();var vf=Math.PI/180;function _M(i){let e=atob(String(i).replace(/^data:[^,]*,/,"")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var Kc=null;function MM(){return Kc||(Kc=new rr,Kc.setMeshoptDecoder(Xm)),Kc}var es=class extends Error{};function wM(i,e=[]){let t=new Set,n=new Map,s=0,r=0,a=0,o=!1,l=0;return i.traverse(c=>{if(c.isBone&&l++,!c.isMesh)return;a++,c.isSkinnedMesh&&(o=!0);let h=c.geometry,u=h.index?h.index.count:h.attributes.position?h.attributes.position.count:0;s+=Math.floor(u/3),r+=h.attributes.position?h.attributes.position.count:0;for(let f of[].concat(c.material))if(f){t.add(f);for(let d of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){let g=f[d],b=g&&g.image;b&&!n.has(g)&&n.set(g,[b.width||0,b.height||0])}}}),{tris:s,verts:r,meshes:a,materials:t.size,textures:[...n.values()],skinned:o,bones:l,clips:e.map(c=>c.name)}}function yf(i){i.updateMatrixWorld(!0);let e=new $t,t=new $t;return i.traverse(n=>{!n.isMesh||!n.geometry.attributes.position||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),e.union(t))}),e}var SM=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap","displacementMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap","specularIntensityMap","specularColorMap","iridescenceMap","iridescenceThicknessMap","anisotropyMap","envMap"],Ai=i=>i==null?"":Math.round(i*20)/20;function TM(i){return!i||!i.isMeshStandardMaterial||SM.some(e=>i[e])||i.userData.lfOwn?null:[i.type,Ai(i.roughness),Ai(i.metalness),i.emissive?i.emissive.getHexString():"",Ai(i.emissiveIntensity),i.transparent?Ai(i.opacity):1,i.side,i.alphaTest,i.depthWrite,i.flatShading,Ai(i.transmission),Ai(i.clearcoat),Ai(i.iridescence),Ai(i.sheen),Ai(i.ior),Ai(i.thickness)].join("|")}function AM(i,e,t,n,s){let r=i.index,a=new vt;for(let o of["position","normal","uv","color"]){let l=i.attributes[o];if(!l)continue;let c=o==="color"?3:l.itemSize,h=new Float32Array(t*c);for(let u=0;u<t;u++){let f=u%3,d=e+u+(s?f===1?1:f===2?-1:0:0),g=r?r.getX(d):d;h[u*c]=l.getX(g),c>1&&(h[u*c+1]=l.getY(g)),c>2&&(h[u*c+2]=l.getZ(g))}a.setAttribute(o,new et(h,c))}return a.applyMatrix4(n),a}function Mf(i,e={}){i.updateMatrixWorld(!0);let t=new Ge().copy(i.matrixWorld).invert(),n=new Set(e.moving||[]),s=h=>{for(let u=h;u&&u!==i;u=u.parent)if(n.has(u.name)||n.has(u.uuid))return!0;return!1},r=[];i.traverse(h=>{h.isMesh&&!h.isSkinnedMesh&&!h.isInstancedMesh&&!h.morphTargetInfluences&&h.geometry&&h.geometry.attributes.position&&!(e.skip&&e.skip(h))&&!s(h)&&r.push(h)});let a=new Map,o=0;for(let h of r){let u=h.geometry,f=[].concat(h.material),d=new Ge().multiplyMatrices(t,h.matrixWorld),g=d.determinant()<0,b=Array.isArray(h.material)&&u.groups.length?u.groups:[{start:0,count:u.index?u.index.count:u.attributes.position.count,materialIndex:0}];o+=b.length;for(let m of b){let p=f[m.materialIndex];if(!p)continue;let x=e.colors?TM(p):null,_=(x?"c:"+x:"m:"+p.uuid)+"|"+h.castShadow+"|"+h.receiveShadow+"|"+h.renderOrder+"|"+h.visible;a.has(_)||a.set(_,{pieces:[],mats:new Set,src:new Set,colors:!!x,mesh:h,m:p});let v=a.get(_);v.pieces.push({x:h,gr:m,M:d,flip:g,m:p}),v.mats.add(p),v.src.add(h)}}let l=0,c=new Set;for(let h of a.values()){if(h.pieces.length===1&&!Array.isArray(h.pieces[0].x.material)&&h.mats.size===1){l++;continue}let u=h.pieces.map(m=>{let p=AM(m.x.geometry,Math.min(m.gr.start,1/0),Math.min(m.gr.count,(m.x.geometry.index?m.x.geometry.index.count:m.x.geometry.attributes.position.count)-m.gr.start),m.M,m.flip),x=p.attributes.position.count;if(p.attributes.normal||p.computeVertexNormals(),p.attributes.uv||p.setAttribute("uv",new et(new Float32Array(x*2),2)),h.colors){let _=p.attributes.color?p.attributes.color.array:new Float32Array(x*3).fill(1),v=m.m.color;for(let M=0;M<x;M++)_[M*3]*=v.r,_[M*3+1]*=v.g,_[M*3+2]*=v.b;p.setAttribute("color",new et(_,3))}else p.attributes.color&&!h.m.vertexColors&&p.deleteAttribute("color");return p}),f=new Set(u.flatMap(m=>Object.keys(m.attributes)));for(let m of u)for(let p of f)m.attributes[p]||m.setAttribute(p,new et(new Float32Array(m.attributes.position.count*(p==="uv"?2:3)).fill(p==="color"?1:0),p==="uv"?2:3));let d=xm(u,!1);for(let m of u)m.dispose();if(!d){l+=h.pieces.length;continue}let g=h.m;h.colors&&(g=h.m.clone(),g.color.setRGB(1,1,1),g.vertexColors=!0,g.name="merged:"+[...h.mats].map(m=>m.name).filter(Boolean).slice(0,4).join("+"),e.keep&&e.keep(g));let b=new ye(d,g);b.castShadow=h.mesh.castShadow,b.receiveShadow=h.mesh.receiveShadow,b.renderOrder=h.mesh.renderOrder,b.visible=h.mesh.visible,b.name="merged:"+(h.mesh.name||"mesh"),i.add(b),e.keep&&e.keep(d);for(let m of h.src)c.add(m);l++}for(let h of c){let u=h.parent;if(u){for(let f of[...h.children])u.attach(f);u.remove(h),e.drop&&e.drop(h)}}return{before:o,after:l}}function EM(i,e={}){let t=new ft;t.name="asset:"+(e.id||"?");let n=new ft;n.add(i),t.add(n);let s=e.rotate||[0,0,0];n.quaternion.setFromEuler(new cn(s[0]*vf,s[1]*vf,s[2]*vf,"XYZ"));let r=yf(t);if(r.isEmpty()||![r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].every(isFinite))throw new es(`${e.id||"model"}: has no geometry to measure (empty, or its points are not numbers)`);let a=r.getSize(new P),o=e.fit||{axis:"max",size:40},l={height:a.y,width:a.x,depth:a.z,max:Math.max(a.x,a.y,a.z)}[o.axis]||Math.max(a.x,a.y,a.z);if(!(l>1e-6))throw new es(`${e.id||"model"}: is flat along ${o.axis}: it can't be scaled to a ${o.axis} of ${o.size}`);let c=(o.size||40)/l;n.scale.setScalar(c),r=yf(t);let h=r.getCenter(new P),u=e.pivot||"bottom-center",f=u==="origin"?new P:new P(h.x,u==="center"?h.y:r.min.y,h.z);e.ground!==!1&&u!=="center"&&(f.y=r.min.y),n.position.sub(f);let d=e.offset||[0,0,0];n.position.add(new P(d[0],d[1],d[2])),r=yf(t);let g=r.getSize(new P);return{hold:t,size:[g.x,g.y,g.z],scale:c,native:[a.x,a.y,a.z]}}function RM(i,e){let t=i&&i.image,n=t&&(t.width||0),s=t&&(t.height||0);if(!t||Math.max(n,s)<=e||typeof document>"u")return i;let r=e/Math.max(n,s),a=document.createElement("canvas");a.width=Math.max(1,Math.round(n*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(t,0,0,a.width,a.height);let o=new En(a);return o.colorSpace=i.colorSpace,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.channel=i.channel,o.offset.copy(i.offset),o.repeat.copy(i.repeat),o.rotation=i.rotation,o.center.copy(i.center),o}function CM(i,e={}){let t=e.tex||1024,n=new Set;i.traverse(s=>{if(s.isMesh){s.castShadow=e.shadows!==!1,s.receiveShadow=!0,s.isSkinnedMesh&&(s.frustumCulled=!1);for(let r of[].concat(s.material))if(!(!r||n.has(r))){n.add(r);for(let a of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"])r[a]&&(r[a]=RM(r[a],t));r.map&&(r.map.colorSpace=We),r.emissiveMap&&(r.emissiveMap.colorSpace=We),e.lit&&e.lit(r)}}})}async function jm(i,e,t={}){let n=typeof e=="string"?_M(e):e instanceof ArrayBuffer?e:e&&e.buffer?e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength):null;if(!n||n.byteLength<20)throw new es(`${i.id||"model"}: no model data`);let s=new Uint8Array(n,0,4);if(!(s[0]===103&&s[1]===108&&s[2]===84&&s[3]===70)&&s[0]!==123)throw new es(`${i.id||"model"}: not a GLB or glTF file (it starts ${[...s].map(h=>h.toString(16).padStart(2,"0")).join(" ")})`);let a;try{a=await MM().parseAsync(n,t.path||"")}catch(h){throw new es(`${i.id||"model"}: could not be read as glTF: ${h&&h.message||h}`)}let o=a.scene||a.scenes&&a.scenes[0];if(!o)throw new es(`${i.id||"model"}: the file has no scene`);let l=wM(o,a.animations||[]);if(!l.meshes)throw new es(`${i.id||"model"}: has no meshes`);if(t.merge!==!1&&!l.skinned){let h=new Set((a.animations||[]).flatMap(u=>u.tracks.map(f=>f.name.split(".")[0])));i.anim&&i.anim.node&&o.traverse(u=>{(u.name===i.anim.node||u.name&&u.name.split(".")[0]===i.anim.node)&&h.add(u.name)}),l.drawsMerged=Mf(o,{colors:!0,moving:[...h]})}CM(o,t);let c=EM(o,i);return{meta:i,root:c.hold,size:c.size,scale:c.scale,stats:l,clips:a.animations||[]}}function Km(i,e={}){let t=i.stats.skinned,n=t?la(i.root):i.root.clone(!0);n.userData.asset=i.meta.id;let s=i.meta.anim,r={obj:n,tick:null,mixer:null};if(!s||e.anim===!1)return r;if(s.clip){let a=i.clips.find(o=>o.name===s.clip);if(a){let o=new co(n),l=o.clipAction(a);l.setLoop(s.loop===!1?Ac:Ec,1/0),l.timeScale=s.speed||1,l.play(),r.mixer=o,r.tick=(c,h)=>o.update(h)}}else if(s.type){let a=n;s.node&&n.traverse(d=>{(d.name===s.node||d.name&&d.name.split(".")[0]===s.node)&&(a=a===n?d:a)});let o=s.axis||"y",l=s.speed==null?1:s.speed,c=s.amp==null?2:s.amp,h=a.position.clone(),u=a.rotation.clone(),f=[];a.traverse(d=>{if(d.isMesh)for(let g of[].concat(d.material))g&&g.emissive&&f.push([g,g.emissiveIntensity])}),s.type==="spin"?r.tick=d=>{a.rotation[o]=u[o]+d*l}:s.type==="bob"?r.tick=d=>{a.position[o]=h[o]+Math.sin(d*l*2*Math.PI)*c}:s.type==="pulse"?r.tick=d=>{let g=.55+.45*Math.sin(d*l*2*Math.PI);for(let[b,m]of f)b.emissiveIntensity=m*g}:s.type==="blink"&&(r.tick=d=>{let g=d*l%1<.5;for(let[b,m]of f)b.emissiveIntensity=g?m:m*.08})}return r}var ys=new Map,PM=3;function Jm(i){if(!i||typeof Image>"u")return Promise.resolve(null);let e=i.src||i.id+"|"+String(i.img).length+String(i.img).slice(-40),t=ys.get(e);if(t)return ys.delete(e),ys.set(e,t),t;t=(i.img?Promise.resolve(i.img):new Promise((n,s)=>{let r=document.createElement("script");r.src=i.src,r.async=!0,r.onload=()=>{let a=window.LFFloorPics||{},o=a[i.id];delete a[i.id],r.remove(),o?n(o):s(new Error(i.src+" has no picture"))},r.onerror=()=>{r.remove(),s(new Error("could not load "+i.src))},document.head.appendChild(r)})).then(n=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error(i.id+": not a picture")),a.src=n})).catch(n=>(console.warn("[arena] floor:",String(n&&n.message||n)),ys.delete(e),null)),ys.set(e,t);for(let n of ys.keys()){if(ys.size<=PM)break;ys.delete(n)}return t}var Ym=new Map,_f=new Map;function wf(i){return _f.has(i)||_f.set(i,new Promise(e=>{if(typeof Image>"u")return e(null);let t=new Image;t.onload=()=>{Ym.set(i,t),e(t)},t.onerror=()=>e(null),t.src=i})),_f.get(i)}function Sf(i){if(typeof Image>"u")return null;let e=Ym.get(i),t=new En(e||document.createElement("canvas"));return t.colorSpace=We,e||wf(i).then(n=>{n&&(t.image=n,t.needsUpdate=!0)}),t}var ma=Math.PI/180,Tf={blending:yi,blendEquation:Rn,blendSrc:en,blendDst:en,blendSrcAlpha:Qr,blendDstAlpha:en},Gn=i=>new De().setStyle(i||"#ffffff",We),ga=i=>{let e=Gn(i);return[e.r,e.g,e.b]};function Cf(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var Zc=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Ri=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function zn(i,e,t){let n=Gn(i),s=Gn(e);return"#"+n.lerp(s,t).getHexString(We)}var Af=new Map;function ws(i,e,t={}){if(Af.has(i))return Af.get(i);let n=e(),s=new En(n);return s.colorSpace=t.data?tn:We,s.wrapS=s.wrapT=t.clamp?qt:Yn,s.minFilter=t.clamp?wt:pn,s.magFilter=wt,s.generateMipmaps=!t.clamp,s.anisotropy=8,Af.set(i,s),s}function IM(i,e,t,n){let s=i.getImageData(0,0,e,e),r=s.data,a=Cf(n);for(let o=0;o<r.length;o+=4){let l=(a()-.5)*255*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function Ts(i,e,t,n,s){let r=e/t.rep,a=n==="h",o=Cf(s),l=(d,g)=>a?`rgb(${g*255|0},${g*255|0},${g*255|0})`:d;i.fillStyle=l(t.base,.8),i.fillRect(0,0,e,e);let c=(d,g,b,m)=>{i.fillStyle=l(t.seam,.25);for(let p=0;p<=t.rep+.01;p+=d)i.fillRect(p*r-g*r/2,0,g*r,e),i.fillRect(0,p*r-g*r/2,e,g*r);if(!a&&m){i.fillStyle="rgba(255,255,255,.55)";for(let p=0;p<=t.rep+.01;p+=d)i.fillRect(p*r+g*r/2,0,.5*r,e),i.fillRect(0,p*r+g*r/2,e,.5*r)}},h=(d,g)=>{for(let b=0;b<=t.rep+.01;b+=d)for(let m=0;m<=t.rep+.01;m+=d)i.fillStyle=l(t.bolt||t.seam,.55),i.beginPath(),i.arc(b*r,m*r,g*r,0,7),i.fill(),i.fillStyle=l("#f4f6f8",.95),i.beginPath(),i.arc(b*r-.3*r,m*r-.3*r,g*.45*r,0,7),i.fill()},u=(d,g,b,m,p)=>{let x=t.rep/d,_=[];for(let v=0;v<d;v++)for(let M=0;M<d;M++){let T=7+(o()*3|0),y=[];for(let w=0;w<T;w++)y.push(x*b*(.8+o()*.28));_.push({cx:(M+.5+(o()-.5)*g)*x,cy:(v+.5+(o()-.5)*g)*x,k:T,rr:y,a0:o()*6.3,v:o()})}for(let v of _)for(let M of[-t.rep,0,t.rep])for(let T of[-t.rep,0,t.rep]){let y=v.cx+M,w=v.cy+T;if(!(y<-x||y>t.rep+x||w<-x||w>t.rep+x)){i.beginPath();for(let D=0;D<v.k;D++){let C=v.a0+D/v.k*Math.PI*2;i.lineTo((y+Math.cos(C)*v.rr[D])*r,(w+Math.sin(C)*v.rr[D])*r)}i.closePath(),i.fillStyle=m(v),i.fill(),p&&(i.strokeStyle=p,i.lineWidth=1.3*r,i.stroke())}}},f=n==="e";if(t.gen==="rock")i.fillStyle=f?"#fff":l(t.joint,.2),i.fillRect(0,0,e,e),u(5,.7,.56,d=>f?"#000":l(zn(t.base,t.tint,d.v),.78+d.v*.18));else if(t.gen==="lava"){if(f?(i.fillStyle="#9a9a9a",i.fillRect(0,0,e,e)):(i.fillStyle=l(t.joint,.15),i.fillRect(0,0,e,e)),!a)for(let d=0;d<90;d++){let g=o()*e,b=o()*e,m=(3+o()*9)*r,p=i.createRadialGradient(g,b,0,g,b,m);p.addColorStop(0,f?"rgba(255,255,255,.9)":t.seam),p.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(255,192,77,0)"),i.fillStyle=p,i.fillRect(g-m,b-m,m*2,m*2)}u(4,.6,.47,d=>f?"#000":l(zn(t.base,t.tint,d.v),.85),f?"rgba(90,90,90,.9)":a?null:"rgba(255,110,30,.45)")}else if(t.gen==="concrete"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(zn(t.base,t.tint,o()),.8+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<6;g++){let b=o()*e,m=o()*e,p=(8+o()*22)*r,x=i.createRadialGradient(b,m,0,b,m,p);x.addColorStop(0,`rgba(60,58,52,${.05+o()*.06})`),x.addColorStop(1,"rgba(60,58,52,0)"),i.fillStyle=x,i.fillRect(b-p,m-p,p*2,p*2)}i.fillStyle=l(t.joint,.4),i.fillRect(d*r-.5*r,0,r,e),i.fillRect(0,d*r-.5*r,e,r),c(t.rep,1.4,t.seam,!1)}else if(t.gen==="marble"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(zn(t.base,t.tint,o()),.86),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<9;g++){let b=o()*t.rep,m=o()*t.rep,p=o()*6.3,x=30+o()*60,_=b+Math.cos(p)*x,v=m+Math.sin(p)*x,M=[b+(o()-.5)*30,m+(o()-.5)*30],T=.25+o()*.7;for(let y of[-t.rep,0,t.rep])for(let w of[-t.rep,0,t.rep])i.strokeStyle=t.vein||t.seam,i.globalAlpha=.12+o()*.2,i.lineWidth=T*r,i.beginPath(),i.moveTo((b+y)*r,(m+w)*r),i.quadraticCurveTo((M[0]+y)*r,(M[1]+w)*r,(_+y)*r,(v+w)*r),i.stroke();i.globalAlpha=1}i.fillStyle=l(t.joint,.5),i.fillRect(d*r-.3*r,0,.6*r,e),i.fillRect(0,d*r-.3*r,e,.6*r),c(t.rep,.8,t.seam,!1)}else if(t.gen==="parquet"){let b=Math.round(t.rep/10);for(let m=0;m<b;m++){let p=(o()*4|0)*10;for(let x=-40;x<t.rep+40;x+=40){let _=x+p,v=o();for(let M of[0,_+40>t.rep?-t.rep:0]){if(M===0&&_>=t.rep)continue;let T=(_+M)*r,y=m*10*r,w=40*r,D=10*r;if(i.fillStyle=l(zn(t.base,t.tint,v),.8+v*.06),i.fillRect(T,y,w,D),!a)for(let C=0;C<4;C++)i.fillStyle=`rgba(40,22,10,${.06+o()*.08})`,i.fillRect(T,y+(1+o()*8)*r,w,(.3+o()*.5)*r);i.fillStyle=l(t.joint,.3),i.fillRect(T-.35*r,y,.7*r,D)}}i.fillStyle=l(t.joint,.3),i.fillRect(0,m*10*r-.35*r,e,.7*r)}}else if(t.gen==="wainscot"){let d=e*.6;if(i.fillStyle=l(t.base,.7),i.fillRect(0,0,e,d),!a){i.fillStyle="rgba(255,225,170,.09)";for(let b=0,m=7*r;m<d;b++,m+=14*r)for(let p=0;p<e;p+=16*r){let x=p+(b%2?8*r:0),_=3.2*r;i.beginPath(),i.moveTo(x,m-_*1.4),i.lineTo(x+_,m),i.lineTo(x,m+_*1.4),i.lineTo(x-_,m),i.closePath(),i.fill()}}i.fillStyle=l(t.tint,.85),i.fillRect(0,d,e,e-d);let g=e/2;for(let b=0;b<2;b++)i.strokeStyle=l(t.seam,.4),i.lineWidth=2.2*r,i.strokeRect(b*g+g*.1,d+(e-d)*.16,g*.8,(e-d)*.58);i.fillStyle=l(t.trim||"#d4ac5c",1),i.fillRect(0,d-2.2*r,e,3.2*r),i.fillStyle=l(t.seam,.3),i.fillRect(0,e-6*r,e,6*r)}else if(t.gen==="tiles"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(zn(t.base,t.tint,o()*.8),.82+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<14;g++){i.strokeStyle=`rgba(90,100,115,${.03+o()*.05})`,i.lineWidth=(.3+o()*.6)*r,i.beginPath();let b=o()*e,m=o()*e,p=o()*6.3,x=(4+o()*18)*r;i.moveTo(b,m),i.lineTo(b+Math.cos(p)*x,m+Math.sin(p)*x),i.stroke()}i.fillStyle=l(t.joint,.55),i.fillRect(d*r-.4*r,0,.8*r,e),i.fillRect(0,d*r-.4*r,e,.8*r),c(t.rep,1.6,t.seam,!0),h(t.rep,2.5)}else if(t.gen==="tread"){for(let g=0;g<t.rep;g+=10)for(let b=0;b<t.rep;b+=10){let m=(b+g)/10%2?.6:-.6;i.save(),i.translate((b+10/2)*r,(g+10/2)*r),i.rotate(m),i.fillStyle=l(t.joint,.45),i.beginPath(),i.ellipse(.5*r,.6*r,4.2*r,1.1*r,0,0,7),i.fill(),i.fillStyle=l(zn(t.base,"#ffffff",.35),1),i.beginPath(),i.ellipse(0,0,4.2*r,1.1*r,0,0,7),i.fill(),i.restore()}c(t.rep,1.8,t.seam,!0),h(t.rep/2,1.8)}else if(t.gen==="hex"){let b=t.rep/7,m=t.rep/4,p=m/3,x=(_,v)=>{i.beginPath();for(let M=0;M<6;M++){let T=Math.PI/6+M*Math.PI/3;i.lineTo((_+Math.cos(T)*p*.94*(b/(Math.sqrt(3)*p)))*r,(v+Math.sin(T)*p*.94)*r)}i.closePath()};i.fillStyle=l(t.joint,.35),i.fillRect(0,0,e,e);for(let _=-1;_<=8;_++)for(let v=-1;v<=7;v++){let M=v*b+(_%2?b/2:0),T=_*m/2*1;x(M,T),i.fillStyle=l(zn(t.base,t.tint,o()*.9),.85),i.fill()}}else if(t.gen==="panels"){for(let d=0;d<3;d++){let g=o()*(t.rep-30),b=o()*(t.rep-20);i.strokeStyle=l(t.joint,.55),i.lineWidth=.8*r,i.strokeRect(g*r,b*r,(14+o()*16)*r,(10+o()*10)*r)}i.fillStyle=l(zn(t.base,t.tint,.5),.8),i.fillRect(t.rep/2*r,0,t.rep/2*r,t.rep/2*r),i.fillRect(0,t.rep/2*r,t.rep/2*r,t.rep/2*r),i.fillStyle=l(t.joint,.5),i.fillRect(t.rep/2*r-.4*r,0,.8*r,e),i.fillRect(0,t.rep/2*r-.4*r,e,.8*r),c(t.rep,1.8,t.seam,!0)}else if(t.gen==="wall"){i.fillStyle=l(t.seam,.3);for(let d=0;d<=t.rep;d+=t.rep/2)i.fillRect(d*r-.7*r,0,1.4*r,e);i.fillRect(0,e*.62,e,1.2*r)}n==="col"&&t.grain&&IM(i,e,t.grain,s+7)}function LM(i,e=2.2){let t=i.width,n=i.getContext("2d"),s=n.getImageData(0,0,t,t).data,r=n.createImageData(t,t),a=r.data,o=(c,h)=>s[((h+t)%t*t+(c+t)%t)*4]/255;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=o(h+1,c-1)+2*o(h+1,c)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h-1,c)+o(h-1,c+1)),f=o(h-1,c+1)+2*o(h,c+1)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h,c-1)+o(h+1,c-1)),d=-u*e,g=f*e,b=1,m=Math.hypot(d,g,b);d/=m,g/=m,b/=m;let p=(c*t+h)*4;a[p]=(d*.5+.5)*255,a[p+1]=(g*.5+.5)*255,a[p+2]=(b*.5+.5)*255,a[p+3]=255}let l=Ri(t,t);return l.getContext("2d").putImageData(r,0,0),l}function Zm(i,e){let t=i.tex,n=e.tex,s="floor|"+JSON.stringify(t)+"|"+n,r=Zc(s),a=ws(s,()=>{let c=Ri(n,n);return Ts(c.getContext("2d"),n,t,"col",r),c}),o=e.normals?ws(s+"|n",()=>{let c=Math.min(512,n),h=Ri(c,c);return Ts(h.getContext("2d"),c,t,"h",r),LM(h)},{data:!0}):null,l=i.glow?ws(s+"|e",()=>{let c=Math.min(512,n),h=Ri(c,c);return Ts(h.getContext("2d"),c,t,"e",r),h}):null;return{map:a,normal:o,glow:l}}function DM(i){return i?ws("mask|"+i,()=>{let n=Ri(128,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.filter="blur(2.5px)",s.fillStyle="#fff";for(let[r,a]of[[.04,.36],[.53,.3]])for(let o=0;o<3;o++)for(let l=0;l<2;l++){let h=a/3,u=.02+l*(.21+.035),f=r+o*h,d=.42;s.beginPath(),s.moveTo((u+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.lineTo((u+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.closePath(),s.fill()}return n},{data:!0,clamp:!0}):null}function FM(i,e,t){let s=Ri(512,512),r=s.getContext("2d"),a=Cf(t);r.fillStyle=e,r.strokeStyle=e,r.lineCap="round",r.lineJoin="round",r.shadowColor=e,r.shadowBlur=10;let o=(l,c,h)=>{for(let u=0;u<h;u++){let f=l+(a()-.5)*120,d=20+a()*70;r.lineWidth=5+a()*6,r.beginPath(),r.moveTo(f,c),r.lineTo(f,c+d),r.stroke(),r.beginPath(),r.arc(f,c+d,r.lineWidth*.7,0,7),r.fill()}};if(i==="splat"){r.beginPath();for(let l=0;l<=26;l++){let c=l/26*Math.PI*2,h=95+(l%2?40:0)*a()+a()*30;r.lineTo(256+Math.cos(c)*h,256+Math.sin(c)*h)}r.closePath(),r.fill();for(let l=0;l<22;l++){let c=a()*6.3,h=150+a()*90,u=4+a()*16;r.beginPath(),r.arc(256+Math.cos(c)*h,256+Math.sin(c)*h,u,0,7),r.fill()}for(let l=0;l<6;l++){let c=a()*6.3;r.lineWidth=8+a()*10,r.beginPath(),r.moveTo(256+Math.cos(c)*110,256+Math.sin(c)*110),r.lineTo(256+Math.cos(c)*(170+a()*60),256+Math.sin(c)*(170+a()*60)),r.stroke()}}else if(i==="crown")r.lineWidth=26,r.beginPath(),r.moveTo(90,330),r.lineTo(70,150),r.lineTo(180,240),r.lineTo(256,110),r.lineTo(332,240),r.lineTo(442,150),r.lineTo(422,330),r.closePath(),r.stroke(),r.lineWidth=22,r.beginPath(),r.moveTo(100,380),r.lineTo(412,380),r.stroke(),o(256,392,4);else if(i==="slashes"){for(let l=0;l<3;l++)r.lineWidth=l===2?22:42,r.beginPath(),r.moveTo(60+l*70,440),r.lineTo(300+l*70,90),r.stroke();o(160,440,3)}else if(i==="arrow")r.beginPath(),r.moveTo(256,50),r.lineTo(440,250),r.lineTo(330,250),r.lineTo(330,460),r.lineTo(182,460),r.lineTo(182,250),r.lineTo(72,250),r.closePath(),r.fill();else if(i==="hazard")r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.moveTo(256,30),r.lineTo(490,450),r.lineTo(22,450),r.closePath(),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(256,92),r.lineTo(436,418),r.lineTo(76,418),r.closePath(),r.fill(),r.fillStyle="#141a24",r.fillRect(236,180,40,150),r.beginPath(),r.arc(256,372,24,0,7),r.fill();else if(i==="trefoil"){r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,240,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.arc(256,256,220,0,7),r.fill(),r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,34,0,7),r.fill();for(let l=0;l<3;l++){let c=-Math.PI/2+l*Math.PI*2/3;r.beginPath(),r.moveTo(256+Math.cos(c-.52)*60,256+Math.sin(c-.52)*60),r.arc(256,256,190,c-.52,c+.52),r.arc(256,256,60,c+.52,c-.52,!0),r.fill()}}r.globalCompositeOperation="destination-out",r.shadowBlur=0;for(let l=0;l<900;l++)r.fillStyle=`rgba(0,0,0,${.15+a()*.5})`,r.fillRect(a()*512,a()*512,1+a()*3,1+a()*3);return s}function NM(i){let t=Math.round(i.w*8),n=Math.round(i.h*8),s=Ri(t,n),r=s.getContext("2d");r.fillStyle=i.bg||"#141a24",r.fillRect(0,0,t,n);let a=(o,l=900)=>`${l} ${o}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;if(r.textAlign="center",r.textBaseline="middle",i.art==="logo")r.strokeStyle="rgba(255,255,255,.18)",r.lineWidth=6,r.strokeRect(10,10,t-20,n-20),r.font=a(n*.56),r.lineWidth=n*.08,r.strokeStyle="#ffffff",r.fillStyle=i.col,r.strokeText("BAD CHEMISTRY",t/2,n*.54),r.fillText("BAD CHEMISTRY",t/2,n*.54);else if(i.art==="neon"){r.font=a(n*.62),r.shadowColor=i.col,r.shadowBlur=n*.18,r.fillStyle="#ffffff";for(let o=0;o<3;o++)r.fillText(i.text,t/2,n*.54);r.shadowBlur=0,r.strokeStyle=i.col,r.lineWidth=6,r.strokeRect(14,14,t-28,n-28)}else r.font=a(n*.6),r.fillStyle=i.col,r.fillText(i.text||i.name||"",t/2,n*.54);return s}function Ef(i,e,t,n,s,r){let a=new vt,o=[[i,t],[e,t],[e,n],[i,n]];return a.setAttribute("position",new et(new Float32Array(o.flatMap(([l,c])=>[l,s,c])),3)),a.setAttribute("normal",new et(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),a.setAttribute("uv",new et(new Float32Array(o.flatMap(([l,c])=>r(l,c))),2)),a.setIndex([0,3,1,1,3,2]),a}function cr(i,e,t,n,s,r,a){let o=new ye(new Tt(e-i,r-s,n-t),a);return o.position.set((i+e)/2,(s+r)/2,(t+n)/2),o}var UM=new Ge,$m=new Ct,OM=new P,kM=new P,BM=new cn;function _s(i,e,t){let n=new Hi(i,e,Math.max(1,t.length));return t.forEach((s,r)=>{$m.setFromEuler(BM.set(0,-(s[6]||0)*ma,0)),n.setMatrixAt(r,UM.compose(OM.set(s[0],s[2],s[1]),$m,kM.set(s[3],s[4],s[5])))}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n}var zM=`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`,GM=`varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`,HM=`attribute vec3 color; attribute vec4 tube; varying vec3 vC; varying vec4 vT;
void main() { vC = color; vT = tube; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,VM=`varying vec3 vC; varying vec4 vT; uniform float uK;
void main() { float d = length(vec2(max(0.0, abs(vT.x) - vT.z), vT.y)), r = d / vT.w; if (r > 1.0) discard;
  float a = (0.95 * exp(-d * d * 0.12) + 0.5 * exp(-d * 0.3)) * (1.0 - r * r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;function WM(i){let e=[],t=[],n=[],s=[];i.forEach(([a,o,l,c,h,u,f],d)=>{let g=ga(c);for(let[b,m]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let p=b*(h+f),x=m*f;e.push(a+(u?x:p),l,o+(u?p:x)),t.push(...g),n.push(p,x,h,f)}s.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let r=new vt;return r.setAttribute("position",new et(new Float32Array(e),3)),r.setAttribute("color",new et(new Float32Array(t),3)),r.setAttribute("tube",new et(new Float32Array(n),4)),r.setIndex(s),r}var Ei=2,qM="varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",XM=`uniform sampler2D uL; uniform vec4 uR; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb; gl_FragColor = vec4(e * (0.3 + 0.5 * e), 0.0); }`;function jM(i,e,t){let n=Math.ceil(t.w/Ei),s=Math.ceil(t.h/Ei),r=new Float32Array(n*s*3);for(let[c,h,,u,f,,d=0,g=0]of i){let b=ga(u),m=Math.max(0,Math.floor((c-d-f-t.x)/Ei)),p=Math.min(n-1,Math.ceil((c+d+f-t.x)/Ei)),x=Math.max(0,Math.floor((h-g-f-t.y)/Ei)),_=Math.min(s-1,Math.ceil((h+g+f-t.y)/Ei));for(let v=x;v<=_;v++)for(let M=m;M<=p;M++){let T=Math.max(0,Math.abs(t.x+(M+.5)*Ei-c)-d)/f,y=Math.max(0,Math.abs(t.y+(v+.5)*Ei-h)-g)/f,w=T*T+y*y;if(w>=1)continue;let D=1-Math.sqrt(w),C=(.45*(1-w)*(1-w)+.55*D*D*D)*e,F=(v*n+M)*3;r[F]+=b[0]*C,r[F+1]+=b[1]*C,r[F+2]+=b[2]*C}}let a=new Uint16Array(n*s*4),o=Gr.toHalfFloat(1);for(let c=0;c<n*s;c++){for(let h=0;h<3;h++)a[c*4+h]=Gr.toHalfFloat(1-Math.exp(-r[c*3+h]));a[c*4+3]=o}let l=new Zn(a,n,s,Nn,Cn);return l.colorSpace=tn,l.minFilter=l.magFilter=wt,l.wrapS=l.wrapT=qt,l.generateMipmaps=!1,l.needsUpdate=!0,{tex:l,size:[n*Ei,s*Ei]}}function Qm(i,e){let t=[],n=[],s=[];i.forEach(([a,o,l,c],h)=>{t.push(a,e,l,o,e,l,o,e,c,a,e,c),n.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(h*4,h*4+3,h*4+1,h*4+1,h*4+3,h*4+2)});let r=new vt;return r.setAttribute("position",new et(new Float32Array(t),3)),r.setAttribute("normal",new et(new Float32Array(n),3)),r.setIndex(s),r}var Jc=.6,KM=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1/xf).toFixed(4)}); }`)},$c={value:new P(200,1700,560)},Ms=10,Rf=320,JM=`
uniform vec3 uLfEye; uniform sampler2D uLfPool; uniform vec4 uLfPoolR; uniform vec3 uLfWash; uniform vec4 uLfFl;   // uLfFl: gloss, the floor's average paleness, its length, how strongly the pools light it
uniform int uLfN; uniform vec3 uLfA[${Ms}]; uniform vec3 uLfB[${Ms}]; uniform vec3 uLfC[${Ms}]; uniform vec4 uLfS[${Ms}];   // each lamp: its two ends, its colour, how tight its core and its halo are, how strong its halo is and how much it lights the floor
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
  for (int i = 0; i < ${Ms}; i++) {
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
`,YM=`{
  vec2 o = min(vLfW.xz, vec2(400.0, uLfFl.z) - vLfW.xz);      // a little darker right against the walls, where less light gets in
  gl_FragColor.rgb = (gl_FragColor.rgb + lfFloor(diffuseColor.rgb, vLfW)) * (1.0 - 0.42 * exp(-max(0.0, min(o.x, o.y)) / 5.0));
}
#include <tonemapping_fragment>`,Yc=(i,e)=>({onBeforeCompile:t=>{e&&KM(t),Object.assign(t.uniforms,i),t.fragmentShader=t.fragmentShader.replace("void main() {",JM+"void main() {").replace("#include <tonemapping_fragment>",YM)},customProgramCacheKey:()=>"floorlit|"+!!e});function e0(i={}){let e=new ft;e.name="room";let t=new ft;t.name="room:bake";let n=new ft;n.name="room:live",e.add(t,n);let s={value:1},r=new WeakSet,a=O=>{if(!O||!O.isMeshStandardMaterial||r.has(O))return O;r.add(O);let X=O.onBeforeCompile,he=O.customProgramCacheKey();return O.onBeforeCompile=(oe,Te)=>{X.call(O,oe,Te),oe.uniforms.uLfDim=s,oe.uniforms.uLfDimH=w.uLfFl,oe.fragmentShader=oe.fragmentShader.replace("void main() {",`uniform float uLfDim; uniform vec4 uLfDimH;
void main() {`).replace("#include <opaque_fragment>",`{
  vec2 o = max(-vLfW.xz, vLfW.xz - vec2(400.0, uLfDimH.z));      // how far past the playfield
  outgoingLight = totalEmissiveRadiance + (outgoingLight - totalEmissiveRadiance) * mix(1.0, uLfDim, smoothstep(11.0, 17.0, max(o.x, o.y)));
}
#include <opaque_fragment>`)},O.customProgramCacheKey=()=>he+"|dim",O},o=O=>(i.lit||(X=>X))(a(O)),l=new Map,c=null,h=null,u=null,f=400,d=800,g=null,b=[],m=[],p=null,x=null,_=null,v=[],M=0,T=new Zn(new Uint8Array([0,0,0,255]),1,1);T.needsUpdate=!0;let y=()=>Array.from({length:Ms},()=>new P),w={uLfEye:$c,uLfPool:{value:T},uLfPoolR:{value:new ht(0,0,1,1)},uLfWash:{value:new P},uLfFl:{value:new ht(.3,.1,800,1)},uLfN:{value:0},uLfA:{value:y()},uLfB:{value:y()},uLfC:{value:y()},uLfS:{value:Array.from({length:Ms},()=>new ht)}},D=[],C=O=>(D.push(O),O),F=()=>(typeof i.env=="function"?i.env():i.env)||null,U=(O,X={})=>o(C(new ut(Object.assign({color:Gn(O.col||O.base||"#cccccc"),roughness:O.rough==null?.6:O.rough,metalness:O.metal==null?.1:O.metal},O.env!=null&&F()?{envMap:F(),envMapIntensity:O.env}:{},X)))),W=(O,X,he=!0)=>(X.castShadow=he&&g.shadows,X.receiveShadow=!0,O.add(X),X),I=(O,X)=>C(new Nt({color:Gn(O).multiplyScalar(X),toneMapped:!1}));function H(){for(let O of[t,n])for(;O.children.length;)O.remove(O.children[0]);for(let O of D.splice(0))O.dispose&&O.dispose();b=[],m=[],x=_=h=null,w.uLfPool.value=T}function te(){let O=u.floor,X=O.env==null?.38:O.env,he,oe;if(O.layout&&c){let xe=h=C(new En(c)),Se=i.fit(d);xe.colorSpace=We,xe.minFilter=pn,xe.magFilter=wt,xe.anisotropy=8,he=U({base:"#ffffff",rough:O.rough,metal:O.metal,env:X},Object.assign({map:xe,color:new De(Jc,Jc,Jc)},Yc(w,!0))),oe=(E,S)=>[Se.u[0]+(Se.u[1]-Se.u[0])*E/f,1-(Se.v[0]+(Se.v[1]-Se.v[0])*S/d)]}else{let{map:xe,normal:Se}=Zm(O,g),E=O.tex.rep;he=U({base:"#ffffff",rough:O.rough,metal:O.metal,env:X},Object.assign({map:xe,normalMap:Se},Yc(w))),Se&&he.normalScale.set(.9,.9),oe=(S,J)=>[S/E,-(J-d/2)/E]}let Te=new ye(C(Ef(0,f,0,d,0,oe)),he);Te.receiveShadow=!0,Te.name="floor",t.add(Te);let ve=u.markings;if(!ve.ends&&!ve.center&&!(ve.drains||[]).length)return;let Ce=2,Ye=Math.round(f*Ce),nt=Math.round(d*Ce),N=Ri(Ye,nt),q=N.getContext("2d");q.scale(Ce,Ce);let ge=12;for(let[xe,Se]of[[0,!0],[d-ge,!1]])if(ve.ends==="hazard"){q.save(),q.beginPath(),q.rect(0,xe,f,ge),q.clip(),q.fillStyle="#20262e",q.fillRect(0,xe,f,ge),q.fillStyle=ve.endCol;for(let E=-24;E<f+24;E+=16)q.beginPath(),q.moveTo(E,xe+ge),q.lineTo(E+8,xe+ge),q.lineTo(E+17,xe),q.lineTo(E+9,xe),q.closePath(),q.fill();q.restore(),q.fillStyle="rgba(255,255,255,.25)",q.fillRect(0,Se?xe+ge-.6:xe,f,.6)}else ve.ends==="line"&&(q.fillStyle=ve.endCol,q.fillRect(0,Se?xe+ge-2:xe,f,2));if(ve.center){let xe=d/2;if(q.save(),q.shadowColor=ve.centerCol,q.shadowBlur=5,q.fillStyle=ve.centerCol,ve.center==="dashed")for(let Se=4;Se<f-4;Se+=20)q.fillRect(Se,xe-.9,13,1.8);else q.fillRect(0,xe-.9,f,1.8);q.restore(),q.fillStyle="rgba(60,70,84,.35)";for(let Se of[2,f-6])q.fillRect(Se,xe-2.5,4,5)}for(let[xe,Se]of ve.drains||[]){let E=xe*f,S=Se*d,J=13;q.fillStyle="#3d4550",q.beginPath(),q.arc(E,S,J,0,7),q.fill(),q.fillStyle="#9aa4ae",q.beginPath(),q.arc(E,S,J-1.6,0,7),q.fill(),q.fillStyle="#2b323b";for(let me=-3;me<=3;me++){let ce=Math.sqrt(Math.max(0,(J-3.5)**2-(me*2.6)**2));q.fillRect(E-ce,S+me*2.6-.8,ce*2,1.6)}}let ue=new En(N);ue.colorSpace=We,ue.anisotropy=8,C(ue);let ae=U({base:"#ffffff",rough:O.rough,metal:O.metal*.5,env:O.env==null?.38:O.env},Object.assign({map:ue,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},Yc(w))),Ne=new ye(C(Ef(0,f,0,d,.05,(xe,Se)=>[xe/f,1-Se/d])),ae);Ne.receiveShadow=!0,Ne.renderOrder=1,Ne.name="markings",t.add(Ne)}function $(O,X){let he=O.art||{},oe=O.size,Te;if(he.art==="image"?Te=he.img?Sf(he.img):null:Te=ws("decal|"+O.decal,()=>FM(he.art,he.col,Zc(O.decal)),{clamp:!0}),!Te)return null;let[ve,Ce,Ye]=Xe(O),nt=O.on==="wall",N=C(new dn(oe,oe)),q=new ye(N,U({base:"#ffffff",rough:.7,metal:0},Object.assign({map:Te,transparent:!0,opacity:O.opacity,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-X*.01,polygonOffsetUnits:-2},O.on==="floor"?Yc(w):{})));return nt?(q.position.set(ve,Ye||60,Ce+.3),q.rotation.set(0,-(O.yaw||0)*ma,-O.rot*ma)):(q.position.set(ve,.08+X*.002,Ce),q.rotation.set(-Math.PI/2,0,-O.rot*ma)),q.receiveShadow=!0,q.renderOrder=2,q.name="decal:"+O.decal,q}let G=[],B=[],V=[];function L(){let O=u.curb,X=ke().curb,he=U({col:O.top,rough:O.rough,metal:O.metal}),oe=U(O),Te=[oe,oe,he,oe,oe,oe],ve=[[-X.side,0,-X.far,d+X.near,0,X.h],[f,f+X.side,-X.far,d+X.near,0,X.h],[0,f,-X.far,0,0,X.h],[0,f,d,d+X.near,0,X.hNear]];for(let Ce of ve){let Ye=cr(...Ce,Te);Ye.name="curb",W(n,Ye)}}function j(){let O=u.railing,X=ke().curb,he=u.lighting,oe=u.lights,Te=oe.corner,ve=Y=>oe.tubes[Y%oe.tubes.length],Ce={},Ye=[],nt=[],N=[],q=[],ge=(Y,Q,R,Z,k,de)=>{(Ce[Z]=Ce[Z]||[]).push([Y,Q,R+.6,de?3:k,1.2,de?k:3]),B.push([Y,Q,R+1.3,Z,k/2,de,15]),G.push([Y,Q,R+1,Z,78,0,de?0:k/2,de?k/2:0])},ue=O.h,ae=X.h,Ne=-X.side+4,xe=f+X.side-4,Se=-X.far+4,E=d+X.near-4,S=Math.max(2,Math.round((d+X.far+X.near)/O.spacing)),J=(E-Se)/S;for(let Y=1;Y<S;Y++){let Q=Se+Y*J;Ye.push([Ne,Q,ae+(ue+3)/2,4.5,ue+3,4.5],[xe,Q,ae+(ue+3)/2,4.5,ue+3,4.5])}let me=4;for(let Y=1;Y<me;Y++){let Q=f*Y/me;Ye.push([Q,Se,ae+(ue+3)/2,4.5,ue+3,4.5]),Ye.push([Q,E,X.hNear+(ue*.7+3)/2,4.5,ue*.7+3,4.5])}for(let[Y,Q,R,Z]of[[Ne,Se,ae,ue+8],[xe,Se,ae,ue+8],[Ne,E,X.hNear,ue*.7+8],[xe,E,X.hNear,ue*.7+8]])nt.push([Y,Q,R+Z/2,9,Z,9]);let ce=[Se,...Array.from({length:S-1},(Y,Q)=>Se+(Q+1)*J),E],Me=[Ne,...Array.from({length:me-1},(Y,Q)=>f*(Q+1)/me),xe],Ee=(Y,Q)=>[(Y+Q)/2,Math.abs(Q-Y)];for(let Y=0;Y<ce.length-1;Y++){let[Q,R]=Ee(ce[Y],ce[Y+1]);for(let Z of[Ne,xe])N.push([Z,Q,ae+1+(ue-2)/2,1.2,ue-2,R-4.5]),q.push([Z,Q,ae+ue*.5,1.4,1.4,R],[Z,Q,ae+ue,2.2,2.2,R]);for(let Z of[-X.side+9.5,f+X.side-9.5])ge(Z,Q,X.h,ve(Y),R*oe.fill,1)}for(let Y=0;Y<Me.length-1;Y++){let[Q,R]=Ee(Me[Y],Me[Y+1]);N.push([Q,Se,ae+1+(ue-2)/2,R-4.5,ue-2,1.2]),q.push([Q,Se,ae+ue*.5,R,1.4,1.4],[Q,Se,ae+ue,R,2.2,2.2]),N.push([Q,E,X.hNear+1+(ue*.7-2)/2,R-4.5,ue*.7-2,1.2]),q.push([Q,E,X.hNear+ue*.35,R,1.4,1.4],[Q,E,X.hNear+ue*.7,R,2.2,2.2]),ge(Q,-X.far+9,X.h,ve(Y),R*oe.fill,0),ge(Q,d+X.near-9,X.hNear,ve(Y),R*oe.fill,0)}for(let[Y,Q,,,R]of nt)G.push([Y+(Y<f/2?5:-5),Q+(Q<d/2?5:-5),(Q<d/2?ae:X.hNear)+R*.72,Te,30,26]);let ie=C(new Tt(1,1,1));{let Y=U({col:O.post,rough:.35,metal:O.style==="bars"?.3:.7});W(n,_s(ie,Y,Ye)).name="rail:posts",W(n,_s(ie,Y,nt)).name="rail:corners";let Q=nt.map(([R,Z,k,,de])=>[R+(R<f/2?4.6:-4.6),Z+(Z<d/2?4.6:-4.6),k+de*.22,1.2,de*.3,1.2]);if(W(n,_s(ie,I(Te,1.6*Math.max(.6,he.glow)),Q),!1).name="rail:corner-lamps",O.style==="glass"){let R=C(new ut({color:Gn(O.glass),roughness:.05,metalness:0,transparent:!0,opacity:O.glassA,depthWrite:!1,side:Ot})),Z=_s(ie,R,N);Z.renderOrder=3,Z.name="rail:glass",n.add(Z);let k=N.map(de=>[de[0],de[1],de[2]+de[4]/2+.9,Math.max(de[3],1.8),1.8,Math.max(de[5],1.8)]);W(n,_s(ie,Y,k)).name="rail:caps"}else O.style==="bars"&&(W(n,_s(ie,Y,q)).name="rail:bars")}for(let[Y,Q]of Object.entries(Ce))W(n,_s(ie,I(zn(Y,"#ffffff",.42),1.25),Q),!1).name="curb:lights";if(oe.mid){let Y=oe.mid.length,Q=f/Y,R=d/2,Z={b:oe.tubes[0],p:oe.tubes[1%oe.tubes.length]};[...oe.mid].forEach((be,_e)=>{let Ue=(_e+.5)*Q,rt=Q/2-.9;V.push([Ue,R,.3,Z[be],rt,0,13]),G.push([Ue,R,1,zn(Z[be],"#000000",.35),34,0,rt,0]);let we=new ye(C(Qm([[Ue-rt,Ue+rt,R-.85,R+.85]],.25)),I(zn(Z[be],"#ffffff",.5),1.15));we.renderOrder=3,we.name="mid:line",t.add(we)});let k=U({col:"#1b2029",rough:.4,metal:.6}),de=ve(1);for(let be of[-5,f+5])W(n,cr(be-5,be+5,R-10,R+10,X.h,X.h+5,k)).name="mid:end",B.push([be,R,X.h+6.2,de,5.5,1,15]);W(n,_s(ie,I(zn(de,"#ffffff",.42),1.25),[-5,f+5].map(be=>[be,R,X.h+5.3,3,1.2,12])),!1).name="curb:lights"}}function le(){let O=u.deck,{map:X,normal:he,glow:oe}=Zm(O,g),Te=O.tex.rep,ve=ke().curb,Ce=ke().wallY-10,Ye=d+320,nt=-420,N=f+420,q=U({base:"#ffffff",rough:O.rough,metal:O.metal,env:O.env==null?.38:O.env},oe?{map:X,normalMap:he,emissive:Gn(O.glow.col),emissiveMap:oe,emissiveIntensity:O.glow.k}:{map:X,normalMap:he});oe&&m.push(ue=>{q.emissiveIntensity=O.glow.k*(.84+.16*Math.sin(ue*1.3))});let ge=(ue,ae)=>[ue/Te,-ae/Te];for(let[ue,ae,Ne,xe]of[[nt,-ve.side,Ce,Ye],[f+ve.side,N,Ce,Ye],[-ve.side,f+ve.side,Ce,-ve.far],[-ve.side,f+ve.side,d+ve.near,Ye]]){let Se=new ye(C(Ef(ue,ae,Ne,xe,0,ge)),q);Se.receiveShadow=!0,Se.name="deck",n.add(Se)}oe&&(q.userData.breathes=!0)}function K(){let O=u.walls;if(!O.col)return;let X=ke().wallY,he=ke().benchY,oe=ke().benchZ,Te=O.gen||"wall",ve={gen:Te,rep:160,base:O.col,tint:O.tint||O.col,joint:O.seam,seam:O.seam,trim:O.trim,grain:.03},Ce="wall|"+JSON.stringify(ve)+g.tex,Ye=ws(Ce,()=>{let q=Math.min(512,g.tex),ge=Ri(q,q);return Ts(ge.getContext("2d"),q,ve,"col",3),ge}),nt=U({base:"#ffffff",rough:Te==="rock"?.92:.75,metal:.05},{map:Ye});O.lit&&(nt.emissive=Gn(O.seam),nt.emissiveIntensity=1.3,nt.emissiveMap=ws(Ce+"|e",()=>{let q=Math.min(512,g.tex),ge=Ri(q,q);return Ts(ge.getContext("2d"),q,ve,"e",3),ge}));let N=new ye(C(new dn(f+840,O.h)),nt);if(N.position.set(f/2,O.h/2,X),N.receiveShadow=!0,N.name="wall",Ye.repeat.set((f+840)/160,Te==="wainscot"?1:O.h/160),nt.emissiveMap&&nt.emissiveMap.repeat.copy(Ye.repeat),n.add(N),O.trim){let q=O.glow||O.id==="dark-panels"?I(O.trim,1.3*Math.max(.6,u.lighting.glow)):U({col:O.trim,rough:.4,metal:.6});W(n,cr(-420,f+420,X,X+3,0,8,q),!1).name="wall:trim",O.trimTop!==!1&&O.h>125&&(W(n,cr(-420,f+420,X,X+2,118,121,q),!1).name="wall:trim")}W(n,cr(-90,f+90,he-24,he+22,0,oe-3,U({col:O.bench,rough:.6,metal:.05}))).name="bench",W(n,cr(-94,f+94,he-27,he+25,oe-3,oe,U({col:O.benchTop,rough:.35,metal:.4}))).name="bench:top"}async function se(O){v=[];let X=u.props.slice(0,g.maxProps);await Promise.all([...new Set(X.map(he=>he.asset))].map(async he=>{let oe=X.find(Ce=>Ce.asset===he).meta,Te=he+"|"+JSON.stringify(oe)+"|"+g.tex;if(l.has(Te))return;let ve=O&&O[he]&&O[he].glb;if(!ve){v.push(`${he}: no model data in the asset pack`);return}try{l.set(Te,await jm(oe,ve,{tex:g.tex,shadows:g.shadows,lit:o}))}catch(Ce){v.push(String(Ce&&Ce.message||Ce))}}))}function pe(){let O=0;u.props.slice(0,g.maxProps).forEach((X,he)=>{let oe=l.get(X.asset+"|"+JSON.stringify(X.meta)+"|"+g.tex);if(!oe)return;let Te=g.anim&&X.anim!==!1&&!!X.meta.anim&&O<ke().animated,ve=Km(oe,{anim:Te});ve.tick&&(O++,m.push(ve.tick),ve.obj.userData.moves=!0);let[Ce,Ye,nt]=Xe(X),N=X.scale||1;ve.obj.position.set(Ce,nt,Ye),ve.obj.rotation.set(0,-(X.yaw||0)*ma,0),ve.obj.scale.setScalar(N),ve.obj.traverse(q=>{q.isMesh&&(q.castShadow=g.shadows)}),ve.obj.name="prop:"+X.asset,ve.obj.userData.prop=he,n.add(ve.obj),b.push({kind:"prop",i:he,id:X.id,obj:ve.obj,size:oe.size.map(q=>q*N)})})}function Ae(){u.banners.forEach((O,X)=>{let he=O.art||{},oe=O.scale||1,Te=(he.w||100)*oe,ve=(he.h||30)*oe,Ce=he.art==="image"?he.img?Sf(he.img):null:ws("banner|"+O.banner,()=>NM(Object.assign({name:O.banner},he)),{clamp:!0});if(!Ce)return;let[Ye,nt,N]=Xe(O),q=new ft,ge=he.art==="neon",ue=new ye(C(new dn(Te,ve)),U({base:"#ffffff",rough:.55,metal:0},ge?{map:Ce,emissive:Gn("#ffffff"),emissiveMap:Ce,emissiveIntensity:.9*Math.max(.7,u.lighting.glow)}:{map:Ce}));if(ue.position.z=.8,q.add(ue),O.slot&&O.slot.startsWith("rail"))ue.material.side=Ot;else{let ae=cr(-Te/2-2,Te/2+2,-.8,.4,-ve/2-2,ve/2+2,U({col:"#2a313b",rough:.4,metal:.6}));ae.position.set(0,0,0),ae.rotation.set(0,0,0),q.add(ae),ae.castShadow=g.shadows}q.position.set(Ye,N,nt),q.rotation.y=-(O.yaw||0)*ma,q.name="banner:"+O.banner,n.add(q),b.push({kind:"banner",i:X,id:O.id,obj:q})})}function fe(){u.decals.forEach((O,X)=>{let he=$(O,X);if(!he)return;let[oe,Te]=Xe(O);(O.on==="floor"&&oe>-4&&oe<f+4&&Te>-4&&Te<d+4?t:n).add(he),b.push({kind:"decal",i:X,id:O.id,obj:he})})}function Le(){let O=u.lights,X=u.floor,he=i.cam&&i.cam(d),oe=he?he.eye:{x:f/2,y:d*.7,z:1700},Te=(oe.z+Rf)/oe.z,ve=ue=>{let ae=ue*.5*(1/Rf+1/oe.z);return 1/(ae*ae)},Ce=(ue,ae,Ne)=>ue.set(oe.x+(ae*f-oe.x)*Te,Rf,oe.y+(Ne*d-oe.y)*Te),Ye=O.over.slice(0,Ms);Ye.forEach((ue,ae)=>{Ce(w.uLfA.value[ae],ue.at[0],ue.at[1]),Ce(w.uLfB.value[ae],ue.at[0],ue.at[1]+ue.len);let Ne=ga(ue.col);w.uLfC.value[ae].set(Ne[0]*ue.k,Ne[1]*ue.k,Ne[2]*ue.k),w.uLfS.value[ae].set(ve(ue.w),ve(ue.halo),ue.soft,ue.lit/Math.max(.05,ue.k))}),w.uLfN.value=Ye.length,s.value=u.lighting.room==null?1:u.lighting.room;let nt=O.wash?ga(O.wash[0]):[0,0,0],N=O.wash?O.wash[1]:0;w.uLfWash.value.set(nt[0]*N,nt[1]*N,nt[2]*N);let q=ga(X.tex.base),ge=(q[0]*.2126+q[1]*.7152+q[2]*.0722)*(X.layout&&c?Jc:1);w.uLfFl.value.set(X.gloss==null?.3:X.gloss,Math.max(.004,ge),d,1)}function it(){let O=u.lighting;if(Le(),g.glows&&G.length){let X=C(new vt),he=[],oe=[],Te=[];for(let[ve,Ce,Ye,nt,,N]of G.filter(q=>q[5])){he.push(ve,Ye,Ce);let q=ga(nt);oe.push(q[0],q[1],q[2]),Te.push(N)}X.setAttribute("position",new et(new Float32Array(he),3)),X.setAttribute("color",new et(new Float32Array(oe),3)),X.setAttribute("size",new et(new Float32Array(Te),1)),x=new Xs(X,C(new Lt(Object.assign({uniforms:{uHalf:{value:500},uK:{value:O.glow}},vertexShader:zM,fragmentShader:GM,transparent:!0,depthWrite:!1},Tf)))),x.frustumCulled=!1,x.renderOrder=6,x.name="glows",n.add(x);for(let[ve,Ce]of[[n,B],[t,V]])if(Ce.length){let Ye=new ye(C(WM(Ce)),C(new Lt(Object.assign({uniforms:{uK:{value:O.glow}},vertexShader:HM,fragmentShader:VM,transparent:!0,depthWrite:!1,side:Ot},Tf))));Ye.frustumCulled=!1,Ye.renderOrder=5,Ye.name="glows:tubes",ve.add(Ye)}}if(g.pools&&O.pools>0&&G.length){let X=ke().curb,he=-X.side-120,oe=f+X.side+120,Te=ke().wallY,ve=d+X.near+120,Ce=jM(G,O.pools,{x:he,y:Te,w:oe-he,h:ve-Te});C(Ce.tex);let Ye={uL:{value:Ce.tex},uR:{value:new ht(he,Te,Ce.size[0],Ce.size[1])}};w.uLfPool.value=Ce.tex,w.uLfPoolR.value.copy(Ye.uR.value);let nt=C(new Lt(Object.assign({uniforms:Ye,vertexShader:qM,fragmentShader:XM,transparent:!0,depthWrite:!1},Tf)));_=new ye(C(Qm([[he,0,Te,ve],[f,oe,Te,ve],[0,f,Te,0],[0,f,d,ve]],.2)),nt),_.frustumCulled=!1,_.renderOrder=4,_.name="pools",n.add(_)}}let ke=()=>typeof i.world=="function"?i.world():i.world,Xe=O=>{let X=O.at||[0,0,0],he=O.from||"far";return[X[0],he==="near"?d+X[1]:he==="mid"?d/2+X[1]:X[1],X[2]||0]};function Ve(){H(),G.length=B.length=V.length=0,M++,te(),L(),j(),le(),K(),Mf(n,{keep:C,drop:O=>O.geometry.dispose()});for(let O of n.children)O.material&&O.material.userData&&O.material.userData.breathes&&(O.userData.moves=!0);fe(),Ae(),pe(),it(),p=Fe()}function Fe(){let O={calls:0,tris:0,bakeCalls:0,props:0,decals:0,banners:0,lamps:G.length,animated:m.length},X=(he,oe)=>he.traverse(Te=>{if(!(Te.isMesh||Te.isPoints)||!Te.visible)return;let ve=Te.geometry,Ce=(ve.index?ve.index.count:ve.attributes.position.count)/(Te.isPoints?1:3),Ye=Te.isInstancedMesh?Te.count:1,nt=Array.isArray(Te.material)?Math.max(1,ve.groups.length):1;oe==="live"?(O.calls+=nt,O.tris+=(Te.isPoints?0:Ce*Ye)|0):O.bakeCalls+=nt});X(n,"live"),X(t,"bake");for(let he of b)O[he.kind+"s"]++;return O}return{group:e,bake:t,live:n,get spec(){return u},get H(){return d},get made(){return b},get errors(){return v},get version(){return M},async set(O,X={}){let he=O.floor.layout?await Jm(O.floor.layout):null;return u=O,c=he,f=X.W||400,d=X.H||d,g=X.quality||g||{shadows:!0,glows:!0,anim:!0,tex:1024,maxProps:14,pools:!0,normals:!0},await Promise.all([se(X.assets||{}),...[...O.decals,...O.banners].map(oe=>oe.art&&oe.art.art==="image"&&oe.art.img).filter(Boolean).map(wf)]),Ve(),p},resize(O){return u&&Math.abs(O-d)>.01&&(d=O,Ve()),p},rebuild(){return u&&Ve(),p},update(O,X,he){for(let oe of m)oe(O,X);x&&he&&(x.material.uniforms.uHalf.value=he)},stats(){return p},get painted(){return c?[c.naturalWidth,c.naturalHeight]:null},rest(){h&&h.dispose()},lamps:()=>G.slice(),dispose(){H(),l.clear()},at:Xe}}function Ss(i,e,t){let{hemi:n,sun:s,scene:r,renderer:a,LIT:o}=i;if(!e)return n.color.setHex(t.hemi.sky,We),n.groundColor.setHex(t.hemi.ground,We),n.intensity=t.hemi.k,s.color.setHex(t.sun.col,We),s.intensity=t.sun.k,r.environmentIntensity=t.env,a.toneMappingExposure=t.exposure,{sun:t.sun.k,hemi:t.hemi.k};if(n.color.copy(Gn(e.hemi.sky)),n.groundColor.copy(Gn(e.hemi.ground)),n.intensity=e.hemi.k,e.tint&&n.color.lerp(Gn(e.tint),.3),s.color.copy(Gn(e.key.col)),s.intensity=e.key.k,r.environmentIntensity=e.env,a.toneMappingExposure=e.exposure,o){let l=e.sun&&DM(e.sun.mask);l?(o.mask.value=l,o.k.value=e.sun.k):(Ss.dark||(Ss.dark=new Zn(new Uint8Array([0,0,0,255]),1,1),Ss.dark.needsUpdate=!0),o.mask.value=Ss.dark,o.k.value=0)}return{sun:e.key.k,hemi:e.hemi.k}}var Pf=Math.PI/180,li=(i,e,t)=>Math.max(e,Math.min(t,i)),ZM=i=>1-Math.pow(1-i,3);function t0(i){let e={open:!1,host:null,cv:null,home:null,W:400,H:800,spec:null,mode:"orbit",bcam:null,on:{},things:null,lamp:[-200,300,650],raf:0,last:0,t:0,frames:0,dpr:1,inset:[0,0],fly:null,frameMs:[]},t=new Zt(40,1,2,9e3),n={tx:200,tz:400,th:0,ph:.9,d:1400,vth:0,vph:0},s={ph:[.06,1.36],d:[160,3600]};function r(){let L=t.aspect||.5,j=Math.tan(t.fov*Pf/2),le=j*L;return li(290/Math.max(.05,Math.min(le,j*1.25)),600,2600)}function a(){let L={tx:e.W/2,tz:e.H*.47,th:0,ph:.84,d:r()};if(!e.host)return L;let j=Object.assign({},n),[le,K]=W(),se=new P,pe=e.inset[0]*e.dpr+6*e.dpr,Ae=K-e.inset[1]*e.dpr-6*e.dpr,fe=[[e.W/2,e.H+40,0],[e.W/2,-175,40],[-30,e.H,0],[e.W+30,e.H,0]],Le=Math.min(L.d,900);for(let it=0;it<60&&(Object.assign(n,L,{d:Le}),o(),!fe.every(([Xe,Ve,Fe])=>{se.set(Xe,Fe,Ve).project(t);let O=(se.x+1)/2*le,X=(1-se.y)/2*K;return se.z<1&&X>pe&&X<Ae&&O>-.01*le&&O<1.01*le}));it++)Le*=1.04;return Object.assign(n,j),o(),Object.assign(L,{d:li(Le,s.d[0],s.d[1])})}function o(){let L=Math.sin(n.ph),j=Math.cos(n.ph);t.position.set(n.tx+n.d*L*Math.sin(n.th),n.d*j,n.tz+n.d*L*Math.cos(n.th)),t.up.set(0,1,0),t.lookAt(n.tx,0,n.tz),t.near=Math.max(2,n.d*.03),t.far=n.d*5+4e3;let[le,K]=W(),se=Math.round((e.inset[1]-e.inset[0])/2)*e.dpr;t.aspect=le/K,se?t.setViewOffset(le,K+2*Math.abs(se),0,se>0?2*se:0,le,K):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}function l(L){if(e.mode==="battle"&&e.bcam&&!e.fly){jc(L,e.bcam);return}o(),L.matrixWorld.copy(t.matrixWorld),L.matrixWorldInverse.copy(t.matrixWorldInverse),L.projectionMatrix.copy(t.projectionMatrix),L.projectionMatrixInverse.copy(t.projectionMatrixInverse)}function c(L){let j=L.deg*Pf,le=L.eye,K=le.z/Math.cos(j);return{tx:le.x,tz:le.y-K*Math.sin(j),th:0,ph:j,d:K}}function h(L,j,le){e.fly={from:{tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},to:L,t0:performance.now(),ms:Math.max(1,j),then:le},n.vth=n.vph=0;let K=((L.th-n.th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;e.fly.to=Object.assign({},L,{th:n.th+K})}function u(L){if(e.fly){let j=e.fly,le=li((performance.now()-j.t0)/j.ms,0,1),K=ZM(le);for(let se of["tx","tz","th","ph","d"])n[se]=j.from[se]+(j.to[se]-j.from[se])*K;le>=1&&(e.fly=null,j.then&&j.then());return}if(!e.drag&&Math.abs(n.vth)+Math.abs(n.vph)>1e-4){n.th+=n.vth*L,n.ph=li(n.ph+n.vph*L,s.ph[0],s.ph[1]);let j=Math.exp(-L*4.2);n.vth*=j,n.vph*=j}}function f(){n.ph=li(n.ph,s.ph[0],s.ph[1]),n.d=li(n.d,s.d[0],s.d[1]),n.tx=li(n.tx,-260,e.W+260),n.tz=li(n.tz,-260,e.H+280)}let d=new Map,g=null,b=L=>{let j=e.host.getBoundingClientRect();return{x:L.clientX-j.left,y:L.clientY-j.top}};function m(){let[L,j]=[...d.values()];return{mid:{x:(L.x+j.x)/2,y:(L.y+j.y)/2},dist:Math.hypot(L.x-j.x,L.y-j.y)}}function p(L){if(!e.open||L.button>0&&L.pointerType==="mouse"&&L.button!==2)return;let j=b(L);d.set(L.pointerId,j);try{e.host.setPointerCapture(L.pointerId)}catch{}e.fly&&e.mode==="orbit"&&(e.fly=null),d.size===1?(g={kind:L.button===2||L.shiftKey?"pan":"orbit",start:j,last:j,t:performance.now(),moved:!1},n.vth=n.vph=0,e.drag=!0):d.size===2&&(g=Object.assign({kind:"pinch",moved:!0},m()))}function x(L){if(!d.has(L.pointerId)||!g)return;let j=b(L);if(d.set(L.pointerId,j),g.kind==="pinch"&&d.size>=2){if(e.mode!=="orbit")return;let fe=m();fe.dist>1&&g.dist>1&&(n.d=li(n.d*g.dist/fe.dist,s.d[0],s.d[1])),v(fe.mid.x-g.mid.x,fe.mid.y-g.mid.y),g.mid=fe.mid,g.dist=fe.dist,f();return}let le=j.x-g.last.x,K=j.y-g.last.y,se=Math.max(1,performance.now()-g.t)/1e3;if(!g.moved&&Math.hypot(j.x-g.start.x,j.y-g.start.y)>7&&(g.moved=!0),g.last=j,g.t=performance.now(),!g.moved||e.mode!=="orbit")return;if(g.kind==="pan"){v(le,K),f();return}let pe=e.host.clientHeight||600,Ae=2*Math.PI/pe;n.th-=le*Ae*.9,n.ph=li(n.ph-K*Ae*.7,s.ph[0],s.ph[1]),n.vth=-le*Ae*.9/se*.55,n.vph=-K*Ae*.7/se*.55}function _(L){if(!d.has(L.pointerId))return;d.delete(L.pointerId);try{e.host.releasePointerCapture(L.pointerId)}catch{}if(g&&g.kind==="pinch"){if(d.size===1){let[le]=[...d.values()];g={kind:"orbit",start:le,last:le,t:performance.now(),moved:!0}}else d.size||(g=null,e.drag=!1);return}let j=g;g=null,e.drag=!1,j&&performance.now()-j.t>90&&(n.vth=n.vph=0)}function v(L,j){let le=e.host.clientHeight||600,K=2*n.d*Math.tan(t.fov*Pf/2)/le,se=Math.cos(n.th),pe=-Math.sin(n.th),Ae=-Math.sin(n.th),fe=-Math.cos(n.th),Le=1/Math.max(.35,Math.cos(n.ph));n.tx-=(se*L-Ae*j*Le)*K,n.tz-=(pe*L-fe*j*Le)*K}function M(L){!e.open||e.mode!=="orbit"||(L.preventDefault(),e.fly=null,n.d=li(n.d*Math.exp(L.deltaY*(L.ctrlKey?.01:.0012)),s.d[0],s.d[1]))}let T=L=>L.preventDefault(),y=new P,w=new P;function D(L,j,le=0){if(!e.open||!e.cv)return null;let K=i.eye,se=e.host.getBoundingClientRect(),pe=e.cv.getBoundingClientRect(),Ae=(L+se.left-pe.left)/pe.width*2-1,fe=-((j+se.top-pe.top)/pe.height*2-1);if(y.setFromMatrixPosition(K.matrixWorld),w.set(Ae,fe,.5).applyMatrix4(K.projectionMatrixInverse).applyMatrix4(K.matrixWorld).sub(y).normalize(),Math.abs(w.y)<1e-5)return null;let Le=(le-y.y)/w.y;return Le<=0?null:{x:y.x+w.x*Le,y:y.z+w.z*Le,z:le}}function C(L,j,le=0){let K=new P(L,le,j).project(i.eye),se=e.host.getBoundingClientRect(),pe=e.cv.getBoundingClientRect();return{x:(K.x+1)/2*pe.width+pe.left-se.left,y:(1-K.y)/2*pe.height+pe.top-se.top,front:K.z<1}}let F=new Map;function U(L,j,le=160){let K=L+"|"+j+"|"+le;if(F.has(K))return F.get(K);let se=window.LFArenaKit;if(!se)return null;let pe=L==="floor"?se.CATALOG.floors[j]:L==="deck"?se.CATALOG.decks[j]:L==="walls"?se.CATALOG.walls[j]:null;if(!pe||L==="walls"&&!pe.col)return null;if(pe.thumb)return F.set(K,pe.thumb),pe.thumb;let Ae=document.createElement("canvas");Ae.width=Ae.height=le;let fe=Ae.getContext("2d");L==="walls"?Ts(fe,le,{gen:pe.gen||"wall",rep:160,base:pe.col,tint:pe.tint||pe.col,joint:pe.seam,seam:pe.seam,grain:.03},"col",3):Ts(fe,le,Object.assign({},pe.tex,{rep:pe.tex.rep*.75}),"col",Zc(j));let Le=Ae.toDataURL("image/png");return F.set(K,Le),Le}function W(){let L=Math.max(16,Math.round((e.cv&&e.cv.clientWidth||e.host.clientWidth||360)*e.dpr)),j=Math.max(16,Math.round((e.cv&&e.cv.clientHeight||e.host.clientHeight||640)*e.dpr));return[L,j]}function I(){let L=performance.now(),j=[];try{j=e.things?e.things()||[]:[]}catch{j=[]}i.draw({lab:!0,aim:l,px:W(),floor:{x:0,y:0,w:e.W,h:e.H},things:j,light:{lamp:typeof e.lamp=="function"?e.lamp():e.lamp,board:[e.W,e.H]},fx:null}),e.frames++,e.frameMs.push(performance.now()-L),e.frameMs.length>120&&e.frameMs.shift()}function H(L){if(!e.open)return;e.raf=requestAnimationFrame(H);let j=e.last?Math.min(.05,(L-e.last)/1e3):0;e.last=L,e.t+=j,u(j),f(),I()}async function te(L,j={}){e.open&&G();let le=i.R();if(!le)throw new Error("the 3D arena has not started");return e.host=L,e.cv=le.domElement,e.home={parent:e.cv.parentNode,next:e.cv.nextSibling,style:e.cv.getAttribute("style")},e.W=j.W||400,e.H=j.H||800,e.things=j.things||null,e.on=j.on||{},e.lamp=j.lamp||e.lamp,e.dpr=Math.min(2,Math.max(1,j.dpr||window.devicePixelRatio||1)),e.mode="orbit",e.bcam=null,e.fly=null,e.frames=0,e.frameMs=[],L.appendChild(e.cv),e.cv.removeAttribute("style"),e.floorVis=[i.floor().visible,i.shade().visible],i.floor().visible=!1,i.shade().visible=!1,e.open=!0,L.addEventListener("pointerdown",p),L.addEventListener("pointermove",x),L.addEventListener("pointerup",_),L.addEventListener("pointercancel",_),L.addEventListener("wheel",M,{passive:!1}),L.addEventListener("contextmenu",T),j.spec&&await $(j.spec),Object.assign(n,a(),j.from||{}),e.last=0,e.raf=requestAnimationFrame(H),I(),V()}async function $(L){e.spec=L;let j=await i.set(L,{W:e.W,H:e.H}),le=i.room();return le&&e.open&&(le.bake.visible=!0),j}function G(){if(!e.open)return;e.open=!1,cancelAnimationFrame(e.raf),e.raf=0;let L=e.host;L.removeEventListener("pointerdown",p),L.removeEventListener("pointermove",x),L.removeEventListener("pointerup",_),L.removeEventListener("pointercancel",_),L.removeEventListener("wheel",M),L.removeEventListener("contextmenu",T),d.clear(),g=null,e.drag=!1,i.floor().visible=e.floorVis?e.floorVis[0]:!0,i.shade().visible=e.floorVis?e.floorVis[1]:!0;let j=i.room();j&&(j.bake.visible=!1),e.home&&e.home.parent&&(e.home.parent.insertBefore(e.cv,e.home.next&&e.home.next.parentNode===e.home.parent?e.home.next:null),e.home.style!=null&&e.cv.setAttribute("style",e.home.style)),e.host=null}function B(L,j){if(L==="battle"&&j){e.bcam=j;let le=c(j),K=e.mode;e.mode="battle",K==="orbit"&&(e.back={tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},h(le,650,()=>{e.on.view&&e.on.view("battle")}))}else e.mode==="battle"&&(Object.assign(n,c(e.bcam)),h(e.back||a(),650,()=>{e.on.view&&e.on.view("orbit")})),e.mode="orbit";return e.mode}function V(){let L=e.frameMs.length?e.frameMs.reduce((j,le)=>j+le,0)/e.frameMs.length:0;return{open:e.open,view:e.mode,flying:!!e.fly,frames:e.frames,ms:+L.toFixed(2),cam:{tx:+n.tx.toFixed(1),tz:+n.tz.toFixed(1),th:+n.th.toFixed(3),ph:+n.ph.toFixed(3),d:+n.d.toFixed(1)},px:e.cv?[e.cv.width,e.cv.height]:null}}return{open:te,close:G,set:$,view:B,info:V,thumb:U,floorAt:D,project:C,draw:I,home(L=600){e.mode="orbit",h(a(),L)},firstView:()=>a(),fly(L,j=600){h(Object.assign({},n,L),j)},inset(L,j){e.inset=[L||0,j||0]},isOpen:()=>e.open,get orbit(){return Object.assign({},n)},set orbit(L){Object.assign(n,L),f()},get mode(){return e.mode}}}var qf=new Ge().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),$M=qf.clone().invert(),Fo={value:0},Be=null,kf=null,ih=null,dr=!1,pt=new gi,Yt=new Ys;Yt.matrixAutoUpdate=!1;Yt.matrixWorldAutoUpdate=!1;var Pi={},qn=new Map,ci=null,ss=null,zt=null,st=null,Pn=null,Ma=null,wa=null,If=!1,No={},pr=null,v0=null,Je=null,Xn=!1,Bf=null,Lf=0;function Io(i,e){if(e&&e.image===i&&e.w===i.width&&e.h===i.height)return e.needsUpdate=!0,e;e&&e.dispose();let t=new En(i);return t.colorSpace=We,t.minFilter=wt,t.magFilter=wt,t.generateMipmaps=!1,t.wrapS=t.wrapT=qt,t.anisotropy=Be.capabilities.getMaxAnisotropy(),t.w=i.width,t.h=i.height,t}function QM(){ss=new ye(new dn(1,1),new Nt({colorWrite:!1,depthWrite:!0})),ss.rotation.x=-Math.PI/2,ss.renderOrder=-2,zt=new ye(new dn(1,1),new no({color:1845809,opacity:.3,depthWrite:!1})),zt.rotation.x=-Math.PI/2,zt.position.y=.05,zt.receiveShadow=!0,zt.renderOrder=-1,zt.material.polygonOffset=!0,zt.material.polygonOffsetFactor=-1,zt.material.polygonOffsetUnits=-1,zt.material.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLfMask:kt.mask,uLfLamp:kt.lamp,uLfBoard:kt.board,uLfK:kt.k}),i.vertexShader=`varying vec3 vLfW;
`+i.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+bf),i.fragmentShader=gf+i.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )")},zt.material.customProgramCacheKey=()=>"shade|sunlit",pt.add(ss,zt,i1()),Pn=new Kr(15923199,9076856,.72),Ma=Pn.color.clone(),pt.add(Pn),ci=new Ki(16756838,0,150,0),pt.add(ci),st=new ji(16774890,2.3,0,1,0,0),wa=st.color.clone(),st.castShadow=!0,st.shadow.mapSize.set(2048,2048),st.shadow.camera.near=100,st.shadow.camera.far=3e3,st.shadow.bias=-4e-4,st.shadow.normalBias=.6,st.shadow.radius=2.5,pt.add(st,st.target),kt.mask.value=new Zn(new Uint8Array([0,0,0,255]),1,1),kt.mask.value.needsUpdate=!0,kf=new aa(Be).fromScene(new kc,.04).texture,pt.environment=kf,pt.environmentIntensity=.85,pr=Am(Be,pt,Yt,kt.lamp,Fo),Yw(),Je=e0({lit:i=>e1(Xc(i)),env:()=>pt.environment,fit:i=>LFArenaKit.layoutFit(i),cam:i=>LFArenaKit.camFor(i),world:()=>Object.assign({animated:window.LFArenaKit?LFArenaKit.BUDGET.animated:8},window.LFArenaKit&&LFArenaKit.WORLD)}),Je.group.visible=!1,Je.bake.visible=!1,pt.add(Je.group)}var y0=t0({R:()=>Be,scene:pt,eye:Yt,room:()=>Je,draw:i=>z0(i),set:(i,e)=>k0(i,e),floor:()=>ss,shade:()=>zt,sunTarget:()=>st&&st.target});function _0(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function ew(i,e){try{Be=new Dc({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),Be.setPixelRatio(1),Be.outputColorSpace=We,Be.toneMapping=ho,Be.toneMappingExposure=1.1,Be.shadowMap.enabled=!0,Be.shadowMap.type=$s,Be.setClearColor(0,0),QM(),No={crawler:e.crawlerRig};let t=new rr;await Promise.all(Object.entries(e).filter(([n,s])=>typeof s=="string").map(([n,s])=>t.parseAsync(_0(s),"").then(r=>{Pi[n]=M0(n,r.scene)}))),dr=!0,(!navigator.webdriver||/[?&]a3\b/.test(location.search))&&setTimeout(hw,200)}catch(t){throw ih=t,dr=!1,t}}async function tw(i,e){if(Pi[i])return!0;if(!Be)return!1;let t=await new rr().parseAsync(_0(e),"");return Pi[i]||(Pi[i]=M0(i,t.scene),dr&&jf(i)),!0}function M0(i,e){let t=null,n=[];e.updateMatrixWorld(!0);let s=new $t().setFromObject(e),r=s.getSize(new P);e.traverse(a=>{if(a.isMesh&&!a.isSkinnedMesh){let o=a.geometry.attributes.position,l=new P;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).applyMatrix4(a.matrixWorld),(!t||l.y>t.y)&&(t=l.clone())}}),e.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material;i==="bear"?(o.transparent=!0,o.opacity=.9,o.side=yn,o.roughness=.14,o.depthWrite=!0,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new De(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
float rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;
diffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);`)},o.customProgramCacheKey=()=>"jelly"):a.geometry.attributes._em&&(o.side=Ot,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new De(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uSeam * vEm;`)},o.customProgramCacheKey=()=>"seam"),f0[i]&&(a.material=f0[i](a.material)),u0[i]&&n.push(a)});for(let a of n)a.add(Hw(a.geometry,u0[i]));return i==="cannon"&&sw(e),i==="bomb"&&aw(e),i==="egg"&&lw(e),i==="ridge"&&Gm(e),{root:e,size:[r.x,r.y,r.z],top:t}}var ns=["plinthL","plinthR","deck","hoseL","hoseR","pillar","turret","coil","sleeve","muzzle"],nw={coil:"turret",sleeve:"coil",muzzle:"sleeve"};function iw(i,e,t){return e<3.6?i<0?0:1:Math.abs(i)>8.8&&e<21?i<0?3:4:e<7.5?2:e>11&&t<-2.8?t<-25.5?9:t<-16?8:7:e<12.5?5:6}function sw(i){let e=null;if(i.traverse(f=>{f.isMesh&&!e&&(e=f)}),!e)return;let t=e.geometry,n=t.attributes.position,s=t.index,r=s?s.count:n.count,a=f=>s?s.getX(f):f,o=ns.map(()=>[]),l=ns.map(()=>[1e9,1e9,1e9]),c=ns.map(()=>[-1e9,-1e9,-1e9]);for(let f=0;f+2<r;f+=3){let d=[a(f),a(f+1),a(f+2)],g=[0,1,2].map(m=>d.reduce((p,x)=>p+n.getComponent(x,m),0)/3),b=iw(g[0],g[1],g[2]);o[b].push(...d);for(let m of d)for(let p=0;p<3;p++){let x=n.getComponent(m,p);x<l[b][p]&&(l[b][p]=x),x>c[b][p]&&(c[b][p]=x)}}let h=new ft;h.name="cannon:build",h.visible=!1,h.position.copy(e.position),h.quaternion.copy(e.quaternion),h.scale.copy(e.scale),e.parent.add(h),e.name="cannon:whole";let u=ns.map((f,d)=>{let g=new vt;for(let[x,_]of Object.entries(t.attributes))g.setAttribute(x,_);g.setIndex(o[d]);let b=o[d].length?[0,1,2].map(x=>(l[d][x]+c[d][x])/2):[0,0,0],m=new ye(g,e.material);m.name="cannon:part",m.position.set(-b[0],-b[1],-b[2]),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1;let p=new Mt;return p.name="cannon:"+f,p.userData.mid=b,p.add(m),p});ns.forEach((f,d)=>{let g=ns.indexOf(nw[f]),b=u[d],m=b.userData.mid,p=g>=0?u[g].userData.mid:[0,0,0];b.userData.rest=[m[0]-p[0],m[1]-p[1],m[2]-p[2]],(g>=0?u[g]:h).add(b)})}function rw(i,e){let t=i.cannon;if(!t){let s=r=>{let a=null;return i.root.traverse(o=>{o.name===r&&!a&&(a=o)}),a};t=i.cannon={whole:s("cannon:whole"),build:s("cannon:build"),parts:ns.map(r=>s("cannon:"+r))}}if(!t.whole||!t.build)return;let n=Array.isArray(e.build);t.whole.visible=!n,t.build.visible=n,n&&t.parts.forEach((s,r)=>{if(!s)return;let a=e.build[r]||[],o=s.userData.rest;s.position.set(o[0]+(a[0]||0),o[1]+(a[1]||0),o[2]+(a[2]||0)),s.rotation.set(0,-(a[3]||0),0),s.children[0].userData.lk=a[4]==null?1:a[4]})}var n0=9;function aw(i){let e=[];i.traverse(r=>{r.isMesh&&e.push(r)}),i.updateMatrixWorld(!0);let t=new $t().setFromObject(i),n=t.getCenter(new P),s=[];for(let r=0;r<n0;r++){let a=1-2*(r+.5)/n0,o=Math.sqrt(1-a*a),l=r*2.39996+.6*Math.sin(r*12.9898);s.push(new P(Math.cos(l)*o,a,Math.sin(l)*o).normalize())}for(let r of e){let a=r.geometry,o=a.attributes.position,l=a.index,c=l?l.count:o.count,h=M=>l?l.getX(M):M,u=r.worldToLocal(n.clone()),f=new P,d=new P,g=new P,b=0;for(let M=0;M<o.count;M++)b=Math.max(b,f.fromBufferAttribute(o,M).distanceTo(u));let m=s.map(()=>[]),p=s.map(()=>new P);for(let M=0;M+2<c;M+=3){let T=[h(M),h(M+1),h(M+2)];d.set(0,0,0);for(let D of T)d.add(f.fromBufferAttribute(o,D));d.divideScalar(3),g.copy(d).sub(u).normalize();let y=0,w=-2;s.forEach((D,C)=>{let F=D.dot(g);F>w&&(w=F,y=C)}),m[y].push(...T),p[y].add(d)}let x=r.material,_=x.clone();_.side=Ot,_.onBeforeCompile=x.onBeforeCompile,_.customProgramCacheKey=x.customProgramCacheKey;let v=new ft;v.name="bomb:burst",v.visible=!1,v.position.copy(r.position),v.quaternion.copy(r.quaternion),v.scale.copy(r.scale),r.parent.add(v),s.forEach((M,T)=>{if(!m[T].length)return;let y=new vt;for(let[U,W]of Object.entries(a.attributes))y.setAttribute(U,W);y.setIndex(m[T]);let w=p[T].divideScalar(m[T].length/3),D=new ye(y,_);D.name="bomb:piece",D.position.set(-w.x,-w.y,-w.z),D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1;let C=new Mt;C.name="bomb:bit",C.position.copy(w),C.add(D);let F=new P(M.z,.6,-M.x).normalize();C.userData={mid:[w.x,w.y,w.z],way:[M.x,M.y,M.z],rad:b,axis:[F.x,F.y,F.z],spin:2.2+1.6*(T*.618%1)},v.add(C)})}}var ow=.065;function lw(i){let e=null,t=null;if(i.traverse(G=>{G.isMesh&&(G.geometry.attributes._shard?e=G:t=G)}),!e)return;let n=e.geometry,s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=n.attributes._shard,l=n.index,c=s.count,h=0;for(let G=0;G<c;G++)h=Math.max(h,Math.round(o.getX(G))+1);let u=[],f=[],d=[],g=[],b=new P,m=new P,p=(G,B,V,L)=>(u.push(G.x,G.y,G.z),f.push(B.x,B.y,B.z),d.push(V[0],V[1]),g.push(L),g.length-1);for(let G=0;G<c;G++)p(b.fromBufferAttribute(s,G),m.fromBufferAttribute(r,G),[a.getX(G),a.getY(G)],0);for(let G=0;G<c;G++)m.fromBufferAttribute(r,G),p(b.fromBufferAttribute(s,G).addScaledVector(m,-ow),m.negate(),[a.getX(G),a.getY(G)],1);let x=new Map,_=[];for(let G=0;G<c;G++){let B=[o.getX(G),s.getX(G).toFixed(4),s.getY(G).toFixed(4),s.getZ(G).toFixed(4)].join();x.has(B)||x.set(B,G),_.push(x.get(B))}let v=Array.from({length:h},()=>[]),M=new Map;for(let G=0;G<l.count;G+=3){let B=[l.getX(G),l.getX(G+1),l.getX(G+2)],V=Math.round(o.getX(B[0]));v[V].push(...B);for(let L=0;L<3;L++){let j=_[B[L]],le=_[B[(L+1)%3]],K=Math.min(j,le)+":"+Math.max(j,le);M.has(K)?M.set(K,null):M.set(K,[B[L],B[(L+1)%3],V])}}let T=[].concat(...v),y=new P,w=new P,D=new P;for(let G of v)for(let B=0,V=G.length;B<V;B+=3)G.push(G[B]+c,G[B+2]+c,G[B+1]+c);for(let G of M.values()){if(!G)continue;let[B,V,L]=G;y.fromArray(u,B*3),w.fromArray(u,V*3),D.fromArray(u,(B+c)*3),m.copy(D).sub(y).cross(b.copy(w).sub(y)).normalize();let j=[B,V,V+c,B+c].map(le=>p(b.fromArray(u,le*3),m,[d[le*2],d[le*2+1]],.5));v[L].push(j[0],j[2],j[1],j[0],j[3],j[2])}let C={position:new et(new Float32Array(u),3),normal:new et(new Float32Array(f),3),uv:new et(new Float32Array(d),2),_in:new et(new Float32Array(g),1)},F=G=>{let B=new vt;for(let[V,L]of Object.entries(C))B.setAttribute(V,L);return B.setIndex(G),B},U=(G,B,V)=>{let L=new ye(F(V),e.material);return L.name=B,L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,G.add(L),L},W=new Mt,I=new ft;W.name="egg:body",I.name="egg:bits",I.visible=!1,U(W,"egg:whole",T),W.add(I),v.forEach((G,B)=>{let V=new P;for(let se=0;se<G.length;se++)V.add(b.fromArray(u,G[se]*3));V.divideScalar(G.length);let L=new Mt,j=V.clone().normalize();L.name="egg:bit",L.position.copy(V),U(L,"egg:piece",G).position.copy(V).negate();let le=se=>{let pe=new Ct().setFromUnitVectors(j,fr.set(0,se,0)),Ae=0;for(let fe of G)Ae=Math.min(Ae,b.fromArray(u,fe*3).sub(V).applyQuaternion(pe).y);return-Ae},K=0;for(let se of G)K=Math.max(K,b.fromArray(u,se*3).distanceTo(V));L.userData={k:B,mid:V.toArray(),way:j.toArray(),dome:le(1),bowl:le(-1),r:K},I.add(L)});let H=U(I,"egg:core",T);H.geometry=H.geometry.clone();{let G=H.geometry.attributes.position;for(let B=0;B<G.count;B++)G.setXYZ(B,G.getX(B)*.84,G.getY(B)*.84,G.getZ(B)*.84);H.geometry.attributes._in.array.fill(2)}H.castShadow=H.receiveShadow=!1;let te=G=>{let B=Math.sin(G),V=Math.cos(G),L=0,j=0;for(let le=0;le<c;le++){let K=u[le*3+1]*V+u[le*3+2]*B;K<L&&(L=K,j=-u[le*3+1]*B+u[le*3+2]*V)}return[-L,j]};W.userData={low:Array.from({length:33},(G,B)=>te(-B/32*Math.PI/2))};let $=e.parent;$.remove(e),$.add(W),t&&(t.name="egg:goo")}function Xf(i,e=!0){if(fi[i]){let o=fi[i].make(),l=new Mt;return qm(o),l.add(o),e&&pt.add(l),{name:i,hold:l,root:o,mats:[],seen:0,made:fi[i]}}let t=Pi[i];if(!t)return null;let n=la(t.root),s=[];n.traverse(o=>{if(!o.isMesh)return;let l=o.material,c=l.clone();c.onBeforeCompile=l.onBeforeCompile,c.customProgramCacheKey=l.customProgramCacheKey,(l.userData.seam!==void 0||o.geometry.attributes._em)&&(c.userData={seam:{value:new De(0,0,0)}}),l.userData.fill&&(c.userData.fill={value:0}),l.userData.egg&&(c.userData.egg=I0()),l.userData.eat&&(c.userData.eat=Bm(),o.customDepthMaterial=km(c)),Xc(c),o.material=c,s.push({m:c,o,color:c.color.clone(),emissive:c.emissive?c.emissive.clone():null,ei:c.emissiveIntensity==null?1:c.emissiveIntensity,tr:c.transparent,op:c.opacity})});let r=new Mt;r.add(n);let a={name:i,hold:r,root:n,mats:s,bones:null,seen:0,morph:null};return n.traverse(o=>{o.morphTargetDictionary&&!a.morph&&(a.morph=o)}),i==="crawler"&&(a.bones=uw(n)),e&&pt.add(r),a}var w0=!1,nh=-1e9,zf=[];function i0(i){for(let e of i)pt.add(e.hold),e.hold.traverse(t=>{t.frustumCulled=!1});Be.setScissorTest(!0),Be.setScissor(0,0,1,1),Be.setViewport(0,0,1,1),Be.render(pt,Yt),Be.setScissorTest(!1),Be.setViewport(0,0,Be.domElement.width,Be.domElement.height);for(let e of i)pt.remove(e.hold)}function Gf(i){return performance.now()-nh>300?(i0(i),Promise.resolve()):new Promise(e=>{let t=!1,n=()=>{t||(t=!0,i0(i),e())};zf.push(n),setTimeout(n,300)})}var cw=i=>new Promise(e=>setTimeout(e,i)),S0=[];async function jf(i){let e=document.createElement("canvas");e.width=e.height=4;try{let t=Xf(i,!1);if(!t)return;S0.push(t);let n=t.root.userData||{};t.root.traverse(a=>{(a.name==="bomb:burst"||a.name==="egg:bits")&&(a.visible=!0)}),n.face?n.face.map=n.top.map=Io(e,null):n.top&&(n.top.map=Io(e,null));let s=new Set;t.hold.traverse(a=>{if(a.isMesh)for(let o of[].concat(a.material))s.add(o)});for(let a of s)for(let o of["map","emissiveMap","metalnessMap","roughnessMap","normalMap","bumpMap","aoMap","alphaMap"])a[o]&&a[o].isTexture&&Be.initTexture(a[o]);let r=[...s].map(a=>a.transparent);for(let a of[!1,!0]){for(let o of s)o.transparent=a,o.needsUpdate=!0;await Be.compileAsync(t.hold,Yt,pt),await Gf([t]),await cw(30)}[...s].forEach((a,o)=>{a.transparent=r[o],a.needsUpdate=!0})}catch{}}async function hw(){for(let i of[...Object.keys(Pi),...Object.keys(fi)])await jf(i);try{for(let i of[Dt.pool,Dt.beams[0],Dt.glows[0]])await Be.compileAsync(i,Yt,pt)}catch{}try{await Gf(S0)}catch{}pr&&await pr.warm(()=>Gf([])),w0=!0}function uw(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t={};return i.traverse(n=>{if(!n.isBone)return;let s=n.parent.matrixWorld.clone().premultiply(e);t[n.name]={bone:n,rest:n.matrix.clone(),par:s,parInv:s.clone().invert()},n.matrixAutoUpdate=!1}),t}var Hf=new Ge,s0=new Ge,fw=new Ct,fr=new P,dw=new cn;function T0(i,e,t){let n=i[e];n&&(Hf.copy(qf).multiply(t).multiply($M),s0.copy(n.parInv).multiply(Hf).multiply(n.par),n.bone.matrix.copy(s0).multiply(n.rest),n.bone.matrixWorldNeedsUpdate=!0)}var Kf=Vm(),pw=Lm({time:Fo,setBone:T0,rig:()=>No.crawler,ground:Kf});function mw(i,e,t){let n=i.root;if(e.track){let o=i.last;if(i.last={x:t.x,y:t.y},i.q=i.q||new Ct,o){let l=t.x-o.x,c=t.y-o.y,h=Math.hypot(l,c);h>1e-6&&h<80&&i.q.premultiply(fw.setFromAxisAngle(new P(c/h,0,-l/h),h/(t.s||1)))}n.quaternion.copy(i.q)}else i.last=null,fr.set(Math.cos(e.dir||0),0,Math.sin(e.dir||0)),n.quaternion.setFromAxisAngle(new P(0,1,0).cross(fr).normalize(),e.roll||0);let s=e.sq||0;if(s>0&&e.n){let o=Math.atan2(e.n[1],e.n[0]);i.squash=i.squash||new Mt,n.parent!==i.squash&&(i.hold.remove(n),i.squash.add(n),i.hold.add(i.squash)),i.squash.matrixAutoUpdate=!1;let l=new Ge().makeRotationY(-o),c=new Ge().makeRotationY(o);i.squash.matrix.copy(l).multiply(new Ge().makeScale(1-.32*s,1+.16*s,1+.16*s)).multiply(c)}else i.squash&&i.squash.matrix.identity();let r=i.bits;r||(r=i.bits={whole:[],burst:[],bits:[],on:null},n.traverse(o=>{o.name==="bomb:burst"?r.burst.push(o):o.name==="bomb:bit"?r.bits.push(o):o.isMesh&&o.name!=="bomb:piece"&&r.whole.push(o)}));let a=e.burst!=null;if(a!==r.on){r.on=a;for(let o of r.whole)o.visible=!a;for(let o of r.burst)o.visible=a}if(a)for(let o of r.bits){let l=o.userData,c=e.burst;o.position.set(l.mid[0]+l.way[0]*l.rad*c,l.mid[1]+l.way[1]*l.rad*c,l.mid[2]+l.way[2]*l.rad*c),o.quaternion.setFromAxisAngle(fr.set(l.axis[0],l.axis[1],l.axis[2]),c*l.spin),o.scale.setScalar(e.bits==null?1:Math.max(.001,e.bits))}}var ba=24,xa=new P,r0=new P,a0=new Ct,Eo=new Ct,Qc=new Ct,gw=new P,nE=new Ge,Ro=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function bw(i,e){let t=i.egg;if(!t){let b=m=>{let p=null;return i.root.traverse(x=>{x.name==="egg:"+m&&!p&&(p=x)}),p};t=i.egg={body:b("body"),whole:b("whole"),core:b("core"),goo:b("goo"),pieces:b("bits")},t.bits=t.pieces.children.filter(m=>m.name==="egg:bit")}let n=e.out!=null,s=e.seed||0,r=e.lean||0,a=t.body.userData.low,o=Math.min(31.999,r/(Math.PI/2)*32),l=o|0,c=o-l,h=a[l][0]+(a[l+1][0]-a[l][0])*c,u=a[l][1]+(a[l+1][1]-a[l][1])*c,f=t.body.quaternion.setFromAxisAngle(xa.set(1,0,0),-r).multiply(a0.setFromAxisAngle(xa.set(0,1,0),e.spin||0));t.body.position.set(0,h-.05-1.9*(1-(e.rise==null?1:e.rise)),0);let d=e.rock;if(d&&(d[0]||d[1])&&(Eo.setFromEuler(dw.set(-d[0],0,-d[1])),t.body.position.sub(xa.set(0,0,u)).applyQuaternion(Eo).add(xa),f.premultiply(Eo)),t.whole.visible=!n&&!(e.gap>0),t.pieces.visible=!t.whole.visible,t.core.visible=!n,t.goo){let b=e.goo==null?1:e.goo;t.goo.visible=b>.01,t.goo.scale.set(b,Math.max(.01,b*b),b)}let g=gw.set(0,.62,.78).normalize().applyQuaternion(Qc.copy(f).invert());for(let b of t.bits){let m=b.userData,p=m.k,x=xa.fromArray(m.way),_=e.gap>0?Math.min(1,Math.max(0,((e.crack||0)-1.25*x.distanceTo(g)+.5)/.5))*e.gap:0;if(b.position.fromArray(m.mid).addScaledVector(x,_*(.1+.07*Ro(p,s+1))),b.quaternion.setFromAxisAngle(r0.set(x.z,.3,-x.x).normalize(),_*.22*(Ro(p,s+2)-.5)),b.scale.setScalar(1),!n)continue;let v=e.out,M=xa.fromArray(m.way).applyQuaternion(f),T=m.r>.62?.55:1,y=Ro(p,s+3),w=Ro(p,s+4),D=Ro(p,s+5),C=Math.hypot(M.x,M.z)||1,F=Math.atan2(M.x,M.z)+(D-.5)*.7,U=T*(1.5+1.1*y)*(.65+.35*C),W=(2.4+2.2*Math.max(0,M.y)+2*w)*T,I=r0.copy(b.position).applyQuaternion(f).add(t.body.position),H=w<.36,te=H?m.bowl:m.dome,$=(W+Math.sqrt(W*W+2*ba*Math.max(.01,I.y-te)))/ba,G=.26*(ba*$-W),B=2*G/ba,V=v-$,L=V<0?I.y+W*v-ba/2*v*v:V<B?te+G*V-ba/2*V*V:te,j=U*(1-Math.exp(-8*Math.min(v,$+B)))/(1-Math.exp(-8*($+B))),le=a0.copy(f).multiply(b.quaternion),K=Eo.setFromAxisAngle(fr.set(Math.cos(F),.35*(y-.5),-Math.sin(F)).normalize(),Math.min(v,$)*(5+7*D)*T).multiply(le),se=Qc.setFromUnitVectors(M,fr.set(0,H?-1:1,0)).multiply(le),pe=Math.min(1,Math.max(0,(v-.55*$)/(.45*$+.1))),Ae=pe*pe*(3-2*pe);if(b.quaternion.copy(K).slerp(se,Ae),V>0){let Le=.3*Math.exp(-V*6)*Math.sin(V*26+y*6);b.quaternion.premultiply(Eo.setFromAxisAngle(fr.set(Math.cos(F+1),0,-Math.sin(F+1)),Le))}let fe=e.melt?Math.min(1,Math.max(0,e.melt*1.35-.35*y)):0;b.position.set(I.x+Math.sin(F)*j,L-fe*(te*1.6+.12),I.z+Math.cos(F)*j),b.scale.setScalar((1-.16*Math.min(1,v/.3))*(1-.35*fe)),m.at=[b.position.x,b.position.y,b.position.z,v>$?1:0,fe],b.position.sub(t.body.position).applyQuaternion(Qc.copy(f).invert()),b.quaternion.premultiply(Qc)}for(let b of i.mats){let m=b.m.userData.egg;m&&(m.uEgg.value.set(e.glow||0,e.crack||0,e.flash||0,e.emb||0),m.uEgg2.value.set(n?1:0,e.cool||0,s,e.gap||0),m.uFrom.value.copy(g))}}function xw(i){let e=qn.get(i);return!e||!e.egg||!e.egg.pieces.visible?null:(e.hold.updateMatrixWorld(!0),e.egg.bits.map(t=>{let n=t.userData.at;return t.getWorldPosition(Wn),[Wn.x,Wn.z,Wn.y,n?n[3]:0,n?n[4]:0]}))}function vw(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.fist]=e.fist||0,s[n.spread]=e.spread||0,s[n.wig_s]=e.ws||0,s[n.wig_c]=e.wc||0}var sh={crawler:pw,bomb:mw,hand:vw,cannon:rw,egg:bw},Df={};function eh(i){if(Df[i])return Df[i];let e=256,t=()=>{let b=document.createElement("canvas");return b.width=b.height=e,b},n=t(),s=t(),r=t(),a=n.getContext("2d"),o=s.getContext("2d"),l=r.getContext("2d"),c=e/2,h=i.length*7.31,u=()=>(h=(h*9301+49297)%233280)/233280,f=(b,m)=>{let p=Math.round(m*255);b.fillStyle=`rgb(${p},${p},${p})`},d=(b,m,p,x)=>{b.strokeStyle=x,b.lineWidth=p,b.beginPath(),b.arc(c,c,m,0,Math.PI*2),b.stroke()};if(i==="sockTop"||i==="capUnder"){let b=i==="sockTop"?[.62,.64,.67]:[.42,.45,.5];a.fillStyle=`rgb(${b.map(x=>Math.round(x*255)).join(",")})`,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.45),l.fillRect(0,0,e,e);for(let x=4;x<c;x+=1.6){let _=u();d(a,x,1.2,`rgba(${_>.5?"255,255,255":"20,24,30"},${.05+.08*u()})`),d(l,x,1.2,`rgba(${_>.5?"0,0,0":"255,255,255"},${.12*u()})`)}if(i==="sockTop"){let x=e*.235,_=a.createRadialGradient(c,c,0,c,c,x);_.addColorStop(0,"#050506"),_.addColorStop(.75,"#101114"),_.addColorStop(1,"#2b2e33"),a.fillStyle=_,a.beginPath(),a.arc(c,c,x,0,Math.PI*2),a.fill(),d(a,x+3,3,"rgba(235,240,245,.85)"),d(a,x+6,1.5,"rgba(20,22,26,.6)"),f(o,.15),o.beginPath(),o.arc(c,c,x,0,Math.PI*2),o.fill(),d(o,x+3,3,"rgb(200,200,200)"),f(l,.9),l.beginPath(),l.arc(c,c,x,0,Math.PI*2),l.fill(),d(l,x+3,3,"rgb(40,40,40)"),d(a,c*.86,4,"rgba(18,20,24,.45)"),d(o,c*.86,4,"rgb(70,70,70)")}else{for(let[x,_]of[[c*.92,7],[c*.55,6]])d(a,x,_,"rgba(255,255,255,.22)"),d(a,x+_*.6,2,"rgba(10,12,16,.45)"),d(o,x,_,"rgb(225,225,225)"),d(l,x,_,"rgb(70,70,70)");for(let x=0;x<4;x++){let _=x*Math.PI/2+Math.PI/4,v=Math.cos(_),M=Math.sin(_);for(let[T,y,w]of[[a,"rgba(255,255,255,.2)",9],[o,"rgb(225,225,225)",9],[l,"rgb(70,70,70)",9],[a,"rgba(10,12,16,.35)",2]])T.strokeStyle=y,T.lineWidth=w,T.lineCap="round",T.beginPath(),T.moveTo(c+v*c*.18,c+M*c*.18),T.lineTo(c+v*c*.88,c+M*c*.88),T.stroke()}for(let[x,_]of[[a,"rgba(255,255,255,.28)"],[o,"rgb(235,235,235)"],[l,"rgb(60,60,60)"]])x.fillStyle=_,x.beginPath(),x.arc(c,c,c*.2,0,Math.PI*2),x.fill();for(let x=0;x<4;x++){let _=x*Math.PI/2,v=a.createRadialGradient(c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,0,c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,c*.4);v.addColorStop(0,"rgba(60,48,36,.22)"),v.addColorStop(1,"rgba(60,48,36,0)"),a.fillStyle=v,a.fillRect(0,0,e,e)}}let m=i==="sockTop"?0:12,p=c*.8;for(let x=0;x<m;x++){let _=x/m*Math.PI*2,v=c+Math.cos(_)*p,M=c+Math.sin(_)*p,T=a.createRadialGradient(v-1.5,M-1.5,0,v,M,5);T.addColorStop(0,"#f4f6f8"),T.addColorStop(.6,"#9aa1a9"),T.addColorStop(1,"#3a3f45"),a.fillStyle=T,a.beginPath(),a.arc(v,M,5,0,Math.PI*2),a.fill(),f(o,.95),o.beginPath(),o.arc(v,M,5,0,Math.PI*2),o.fill(),f(l,.25),l.beginPath(),l.arc(v,M,5,0,Math.PI*2),l.fill()}for(let x=0;x<18;x++){let _=c*(.3+.62*u()),v=u()*6.28,M=.15+.4*u();a.strokeStyle=`rgba(255,255,255,${.08+.12*u()})`,a.lineWidth=1,a.beginPath(),a.arc(c,c,_,v,v+M),a.stroke()}}else if(i==="sockSide"){let b=a.createLinearGradient(0,0,0,e);b.addColorStop(0,"#9aa0a7"),b.addColorStop(.12,"#e8ecef"),b.addColorStop(.2,"#6d737a"),b.addColorStop(1,"#3c4147"),a.fillStyle=b,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.4),l.fillRect(0,0,e,e);for(let m=0;m<e;m+=4)a.fillStyle="rgba(255,255,255,.16)",a.fillRect(m,e*.22,1.5,e*.7),a.fillStyle="rgba(0,0,0,.22)",a.fillRect(m+2,e*.22,1.5,e*.7),f(o,.85),o.fillRect(m,e*.22,2,e*.7),f(o,.2),o.fillRect(m+2,e*.22,2,e*.7);a.fillStyle="rgba(20,22,26,.5)",a.fillRect(0,e*.92,e,e*.08),f(o,.3),o.fillRect(0,e*.92,e,e*.08)}else{a.fillStyle="#b9b6b1",a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.85),l.fillRect(0,0,e,e);let b=e*.3,m=a.createLinearGradient(0,0,0,b);m.addColorStop(0,"#ffffff"),m.addColorStop(1,"#dcdde3"),a.fillStyle=m,a.fillRect(0,0,e,b),f(l,.2),l.fillRect(0,0,e,b),f(o,.62),o.fillRect(0,0,e,b),a.fillStyle="#8d8a85",a.fillRect(0,b,e,e*.05),f(o,.3),o.fillRect(0,b,e,e*.05);for(let p=0;p<520;p++){let x=u()*e,_=b+e*.06+u()*(e-b-e*.06),v=1+u()*3.2,M=u();a.fillStyle=M>.55?`rgba(225,222,216,${.5+.4*u()})`:`rgba(96,92,86,${.4+.4*u()})`,a.beginPath(),a.ellipse(x,_,v,v*(.6+.4*u()),u()*3,0,Math.PI*2),a.fill(),f(o,M>.55?.7:.35),o.beginPath(),o.arc(x,_,v*.9,0,Math.PI*2),o.fill()}}let g=(b,m)=>{let p=new En(b);return p.colorSpace=m?We:tn,p.anisotropy=4,p};return Df[i]={map:g(n,!0),bump:g(s,!1),rough:g(r,!1)}}var th=20,hr=10,fi={arm:{make(){let i=(th+1)*(hr+1),e=new vt,t=[];e.setAttribute("position",new et(new Float32Array(i*3),3)),e.setAttribute("normal",new et(new Float32Array(i*3),3));for(let s=0;s<th;s++)for(let r=0;r<hr;r++){let a=s*(hr+1)+r,o=a+hr+1;t.push(a,o,a+1,o,o+1,a+1)}e.setIndex(t);let n=new ye(e,P0(new ut({color:new De().setRGB(.97,.58,.12,We)})));return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n},pose(i,e){let t=e.pts.map(d=>new P(d[0],d[2],d[1])),n=i.root.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=(d,g)=>{let b=1-d;return g.set(0,0,0).addScaledVector(t[0],b*b*b).addScaledVector(t[1],3*b*b*d).addScaledVector(t[2],3*b*d*d).addScaledVector(t[3],d*d*d)},o=new P,l=new P,c=new P,h=new P,u=new P,f=new P;for(let d=0;d<=th;d++){let g=d/th;a(g,o),a(Math.min(1,g+.01),l),c.subVectors(l,o),g>=1&&(a(.99,l),c.subVectors(o,l)),c.normalize(),f.set(0,1,0),Math.abs(c.y)>.9&&f.set(1,0,0),h.crossVectors(c,f).normalize(),u.crossVectors(h,c).normalize();let b=e.r*(1.12-.22*g);for(let m=0;m<=hr;m++){let p=m/hr*Math.PI*2,x=Math.cos(p),_=Math.sin(p),v=(d*(hr+1)+m)*3,M=h.x*x+u.x*_,T=h.y*x+u.y*_,y=h.z*x+u.z*_;r[v]=M,r[v+1]=T,r[v+2]=y,s[v]=o.x+M*b,s[v+1]=o.y+T*b,s[v+2]=o.z+y*b}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}},socket:{make(){let i=new ft,e=eh("sockTop"),t=eh("sockSide"),n=(c,h,u)=>new ut(Object.assign({color:16777215,map:c.map,bumpMap:c.bump,bumpScale:1.2,roughnessMap:c.rough,metalness:.72,roughness:h},u)),s=new ye(new Xt(8.5,10,3.2,40),[n(t,1,{}),n(e,1,{}),new ut({color:2764081})]);s.position.y=1.6;let r=new ye(new Ln(8.2,1.15,12,40),new ut({color:new De().setRGB(.86,.88,.9,We),metalness:.95,roughness:.16}));r.rotation.x=Math.PI/2,r.position.y=3.2;let a=new ye(new Ln(3.9,.55,8,32),new ut({color:new De().setRGB(.09,.09,.1,We),roughness:.55,metalness:0}));a.rotation.x=Math.PI/2,a.position.y=3.25;let o=new ut({color:new De().setRGB(.78,.8,.83,We),metalness:.9,roughness:.26}),l=new Xt(.62,.62,.55,6);for(let c of[s,r,a])c.castShadow=c.receiveShadow=!0,i.add(c);for(let c=0;c<6;c++){let h=c/6*Math.PI*2+.26,u=new ye(l,o);u.position.set(Math.cos(h)*5.75,3.42,Math.sin(h)*5.75),u.rotation.y=h,u.castShadow=!0,i.add(u)}return i}},cap:{make(){let i=eh("capEdge"),e=eh("capUnder"),t=new ut({map:i.map,bumpMap:i.bump,bumpScale:1,roughnessMap:i.rough,roughness:1,metalness:0}),n=new ut({roughness:.5}),s=new ut({map:e.map,bumpMap:e.bump,bumpScale:1.4,roughnessMap:e.rough,roughness:1,metalness:.65}),r=new ye(new Xt(10,10,2.4,32),[t,n,s]);return r.castShadow=r.receiveShadow=!0,r.userData={top:n},r},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(e.pitch||0,-(e.yaw||0),0,"YXZ"),i.hold.scale.setScalar(Math.max(.001,e.s==null?1:e.s));let t=i.root.userData;e.top&&i.topKey!==e.topKey&&(t.top.map=Io(e.top,t.top.map),t.top.needsUpdate=!0,i.topKey=e.topKey)}}},Co=[1,.68,.08],Vf=300,A0=`uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`,yw=`varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,_w=A0+`uniform vec3 uCol;
varying vec3 vW; varying vec2 vUv;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 d = vW.xz - uS[i].xz; float r = length(d);
    float fade = 1.0 - smoothstep(${(Vf*.3).toFixed(1)}, ${Vf.toFixed(1)}, r);   // dimmer farther off, and nothing at all by its reach
    float fall = fade / (1.0 + r * r / 2600.0);
    float beam = sirenBeam(d, uDir[i]) * smoothstep(5.0, 22.0, r);   // (out from under the lamp)
    float near = exp(-r * r / 900.0);                                 // the lamp's own light round its foot, all ways
    e += uCol * (beam * fall * 1.6 + near * 0.55 + fall * 0.08);
  }
  e *= smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);   // (fading out where the floor meets the side walls)
  e = vec3(1.0) - exp(-1.5 * e * uK);
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.42) * 0.6);            // where it is strongest it burns toward white, as bright light does
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.72);              // (its colour tints the floor)
}`,Mw=`varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`,ww=`uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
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
}`,Sw=`varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`,Tw=`uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`,Aw=A0+`uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`,Ff={blending:yi,blendEquation:Rn,blendSrc:en,blendDst:Zi,blendSrcAlpha:en,blendDstAlpha:Zi},Ew=()=>U0.replace("gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);",`float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)
  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);`);fi.gate={make(){let i=new ft,e=new ft,t=(b,m,p)=>new De().setRGB(b,m,p,We),n={uS:{value:[new P,new P]},uDir:{value:[new tt(1,0),new tt(1,0)]},uCol:{value:new P(...Co)},uK:{value:0},uColL:{value:new P(...new De().setRGB(...Co,We).toArray())}},s=b=>(b.onBeforeCompile=m=>{Object.assign(m.uniforms,{uS:n.uS,uDir:n.uDir,uK:n.uK,uColL:n.uColL}),m.fragmentShader=Aw+m.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);`)},b.customProgramCacheKey=()=>"gate|siren",b),r=s(new ut({roughness:.92})),a=s(new ut({roughness:.6}));a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2;let o=s(new ut({color:t(.42,.43,.46),roughness:.92})),l=new ut({color:t(.2,.2,.21),roughness:.8}),c=new ye(new Tt(1,1,1),[o,o,a,l,r,r]);c.name="body";let h=s(new ut({color:t(.3,.33,.36),metalness:.55,roughness:.38})),u=[0,1].map(()=>new ye(new Tt(1,1,1),h));for(let b of[c,...u])b.castShadow=b.receiveShadow=!0,e.add(b);let f=[0,1].map(()=>{let b=new ft;b.scale.setScalar(2.3);let m=new ye(new Xt(3.4,3.8,2.2,20),h);m.position.y=1.1,m.castShadow=!0;let p=new Lt({uniforms:{uCol:{value:new P(...Co)},uAim:{value:new tt(1,0)},uK:{value:0}},vertexShader:Mw,fragmentShader:ww}),x=new ye(new js(3.2,24,12,0,Math.PI*2,0,Math.PI/2),p);x.position.y=4.2;let _=new ye(new Xt(3.2,3.2,2,24,1,!0),p);_.position.y=3.2;let v=new Mt;v.position.y=4;let M=[0,1].map(()=>{let T=new Xr(1,1,24,1,!0);T.translate(0,-.5,0);let y=new Lt(Object.assign({uniforms:{uCol:{value:new P(...Co)},uK:{value:0},uTime:$f},vertexShader:N0,fragmentShader:Ew(),transparent:!0,depthWrite:!1,side:yn},Ff)),w=new ye(T,y);return w.frustumCulled=!1,w.renderOrder=5,w.position.y=4,w});return b.add(m,_,x,v,...M),b.userData={domeM:p,heart:v,beams:M},e.add(b),b}),d=[0,1].map(()=>{let b=new ye(new dn(1,1),new Lt(Object.assign({uniforms:{uCol:{value:new P(...Co)},uK:{value:0},uFace:{value:0}},vertexShader:Sw,fragmentShader:Tw,transparent:!0,depthWrite:!1},Ff)));return b.renderOrder=6,b.frustumCulled=!1,i.add(b),b}),g=new ye(new dn(1,1),new Lt(Object.assign({uniforms:n,vertexShader:yw,fragmentShader:_w,transparent:!0,depthWrite:!1},Ff)));return g.rotation.x=-Math.PI/2,g.renderOrder=4,g.frustumCulled=!1,i.add(e,g),i.userData={body:c,posts:u,sirens:f,halos:d,pool:g,SU:n,lift:e,face:r,top:a,side:o,dark:l,steel:h},i},pose(i,e){let t=i.root.userData,n=e.h,s=e.up==null?1:e.up,r=e.siren||0,a=e.flash||0,o=r*(1+.8*a);i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(1),t.lift.position.y=(s-1)*n,t.body.scale.set(e.w,n*1.45,e.d),t.body.position.set(0,n-n*1.45/2,-e.d/2),i.faceKey!==e.faceKey&&(t.face.map=Io(e.face,t.face.map),t.face.needsUpdate=!i.faceKey,i.faceKey=e.faceKey),(!t.top.map||t.top.map.image!==e.top)&&(t.top.map=Io(e.top,null),t.top.needsUpdate=!0),_a.setFromMatrixPosition(Yt.matrixWorld),t.posts.forEach((l,c)=>{let h=(c?1:-1)*(e.w/2-16),u=n+4;l.scale.set(11,u*1.4,e.d+2),l.position.set(h,u-u*1.4/2,-e.d/2);let f=t.sirens[c],d=f.userData,g=(e.spin||0)+c*1.7;f.position.set(h,u,-e.d/2),f.visible=s>.05,d.domeM.uniforms.uK.value=o,d.domeM.uniforms.uAim.value.set(Math.cos(g),Math.sin(g)),d.beams.forEach((x,_)=>{let v=g+_*Math.PI,M=66,T=Math.tan(.22)*M;Es.set(Math.cos(v),-.16,Math.sin(v)).normalize(),x.quaternion.setFromUnitVectors(O0,Es),x.scale.set(T,M,T),x.material.uniforms.uK.value=1.3*o,x.visible=o>.01}),f.updateMatrixWorld(),is.setFromMatrixPosition(d.heart.matrixWorld),t.SU.uS.value[c].copy(is),t.SU.uDir.value[c].set(Math.cos(g),Math.sin(g));let b=t.halos[c],m=Es.copy(_a).sub(is).setY(0).normalize(),p=Math.abs(Math.cos(g)*m.x+Math.sin(g)*m.z);b.visible=o>.01&&f.visible,b.position.set(h,u+4*f.scale.y+t.lift.position.y,-e.d/2),b.scale.setScalar(96*(.9+.1*Math.min(1,o))),b.material.uniforms.uK.value=o,b.material.uniforms.uFace.value=Math.pow(p,8)}),t.pool.visible=o>.01,t.pool.scale.set(e.w+60,Vf*2+20,1),t.pool.position.set(0,.12,-e.d/2),t.SU.uK.value=o}};var As=20,Po=5;fi.dais={make(){let i=new ft,e=(u,f,d)=>new De().setRGB(u,f,d,We),t=new ut({color:e(.27,.3,.34),metalness:.6,roughness:.34}),n=new ut({color:e(.5,.54,.58),metalness:.45,roughness:.32}),s=new Nt({color:16777215,toneMapped:!1}),r=new Nt({color:16777215,toneMapped:!1,transparent:!0,opacity:.55}),a=new ye(new Xt(As,As+1.6,Po-1.2,48),t);a.position.y=(Po-1.2)/2;let o=new ye(new Xt(As-.9,As-.4,1.2,48),n);o.position.y=Po-.6;let l=new ye(new Ln(As-.95,.62,8,72),s);l.rotation.x=Math.PI/2,l.position.y=Po;let c=new ye(new Ln(As*.6,.36,6,56),r);c.rotation.x=Math.PI/2,c.position.y=Po+.02;let h=[];for(let u=0;u<10;u++){let f=(u+.5)/10*Math.PI*2,d=new ye(new js(.9,10,6),s);d.position.set(Math.cos(f)*(As+.95),1.6,Math.sin(f)*(As+.95)),h.push(d)}for(let u of[a,o])u.castShadow=u.receiveShadow=!0,i.add(u);return i.add(l,c,...h),i.userData={glow:s,soft:r,steel:t,deck:n,made:{skirt:t.color.clone(),deck:n.color.clone(),sm:t.metalness,sr:t.roughness,dm:n.metalness,dr:n.roughness},fin:null},i},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.col||[1,1,1],s=e.flash||0,r=e.fin||null,a=r?r.id||JSON.stringify(r):"";if(t.fin!==a){t.fin=a;let o=t.made;r?(t.steel.color.setStyle(r.skirt,We),t.deck.color.setStyle(r.deck,We),t.steel.metalness=r.metal,t.steel.roughness=r.rough,t.deck.metalness=r.metal*.8,t.deck.roughness=r.rough):(t.steel.color.copy(o.skirt),t.deck.color.copy(o.deck),t.steel.metalness=o.sm,t.steel.roughness=o.sr,t.deck.metalness=o.dm,t.deck.roughness=o.dr)}t.glow.color.setRGB(n[0],n[1],n[2],We).lerp(ya.setRGB(1,1,1),s*.7).multiplyScalar(1+s),t.soft.color.setRGB(n[0],n[1],n[2],We),t.soft.opacity=.45+.5*s}};var Rw=(i,e,t)=>`
attribute vec3 aN; attribute vec2 aU; attribute vec2 aT; attribute vec3 aG;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH;
${i}
void main() {
  vec3 p = position, n = aN;
  lfSkin(p, n);
  vT = aT; vU = aU * 1.27;
  vN = normalize(normalMatrix * n); vG = normalMatrix * lfAlong(aG);
  vec4 e = modelViewMatrix * vec4(p, 1.0);
  vP = e.xyz; vH = vec4((modelViewMatrix * vec4(lfCarry(${t}, vec3(${e.c.map(n=>n.toFixed(4)).join(", ")})), 1.0)).xyz, ${e.r.toFixed(3)} * length(modelViewMatrix[0].xyz));
  gl_Position = projectionMatrix * e;
}`,E0=new Ge().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),Vn=null;function Cw(i){if(Vn)return!0;let e=i.verts,t=i.buf,n=i.off,s=i.q,r=new Int16Array(t,n.pos,e*3),a=new Float32Array(e*3);for(let h=0;h<e*3;h++)a[h]=s.c[h%3]+Math.max(-1,r[h]/32767)*s.h[h%3];let o=new vt;o.setAttribute("position",new et(a,3)),o.setAttribute("aN",new et(new Int8Array(t,n.nrm,e*3),3,!0)),o.setAttribute("aT",new et(new Uint16Array(t,n.at,e*2),2,!0)),o.setAttribute("aG",new et(new Int8Array(t,n.tan,e*3),3,!0)),o.setAttribute("aB",new et(new Uint8Array(t,n.bone,e*4),4,!1)),o.setAttribute("aW",new et(new Uint8Array(t,n.w,e*4),4,!0)),o.setAttribute("aU",new et(new Int8Array(t,n.uv,e*2),2,!0)),o.setIndex(new et(new Uint16Array(t,n.idx,i.tris*3),1)),o.computeBoundingSphere();let l={};for(let h of["col","nrm","orm","env"]){let u=l[h]=new Vt(i.pics[h]);u.flipY=!1,u.colorSpace=tn,u.magFilter=wt,u.minFilter=h==="env"?wt:pn,u.generateMipmaps=h!=="env",u.needsUpdate=!0}let c=h=>h.replace(/\bvarying /g,"centroid varying ");return Vn={g:o,tex:l,fs:c(i.fs),skin:i.skin,rest:i.rest,vs:c(Rw(i.skin,i.head,i.headBone)),head:i.head||null},fi.bot=Pw,dr&&jf("bot"),!0}var Pw={make(){let i={uB:{value:new Float32Array(Vn.rest)},uCol:{value:Vn.tex.col},uNrm:{value:Vn.tex.nrm},uOrm:{value:Vn.tex.orm},uEnv:{value:Vn.tex.env},uSoft:{value:.2},uLit:{value:1},uKey:{value:new P},uKeyD:{value:new P(0,0,1)},uGlow:{value:.1},uTint:{value:new P},uTa:{value:0},uRim:{value:new P},uFlash:{value:0},uSuit:{value:new P(1,1,1)},uSa:{value:0},uFin:{value:0}},e=new ye(Vn.g,new Lt({uniforms:i,vertexShader:Vn.vs,fragmentShader:Vn.fs}));e.matrixAutoUpdate=!1,e.matrix.copy(E0),e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1;let t=new ms;t.onBeforeCompile=s=>{s.uniforms.uB=i.uB,s.vertexShader=`attribute vec3 aN;
${Vn.skin}
`+s.vertexShader.replace("#include <begin_vertex>",`
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`)},t.customProgramCacheKey=()=>"lf-bot-depth",e.customDepthMaterial=t;let n=new ft;return n.add(e),n.userData={U:i},n},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,-(e.yaw||0),0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData.U,n=(s,r,a)=>{let o=r||a;s.value.set(o[0],o[1],o[2])};e.bones&&t.uB.value.set(e.bones),t.uGlow.value=e.glow==null?.1:e.glow,t.uFlash.value=e.flash||0,n(t.uTint,e.tint,[0,0,0]),t.uTa.value=e.tint?1:0,n(t.uRim,e.rim,[0,0,0]),n(t.uSuit,e.suit&&e.suit.col,[1,1,1]),t.uSa.value=e.suit?1:0,t.uFin.value=e.suit?e.suit.fin:0}},o0={w:44,d:12.7,top:17,dj:12.85,deck:10.5,dz:-.35,pr:5.5},hn=(i,e,t)=>new De().setRGB(i,e,t,We),Jf=(i,e,t)=>i.color.setRGB(e[0],e[1],e[2],We).multiplyScalar(t);function R0(i){let t=document.createElement("canvas");t.width=t.height=128,i(t.getContext("2d"),128/2);let n=new En(t);return n.colorSpace=We,n}var l0=null,c0=null;function Iw(){return l0||(l0=R0((i,e)=>{i.fillStyle="#0c0c10",i.fillRect(0,0,e*2,e*2);for(let t=e*.38;t<e-1;t+=1.5)i.strokeStyle=`rgba(165,172,190,${.06+.1*Math.abs(Math.sin(t*.43))})`,i.lineWidth=.7,i.beginPath(),i.arc(e,e,t,0,Math.PI*2),i.stroke()}))}function h0(){return c0||(c0=R0((i,e)=>{i.fillStyle="#fff",i.fillRect(0,0,e*2,e*2),i.fillStyle="#26262e",i.fillRect(e*.15,e*.82,e*1.7,e*.36),i.beginPath(),i.arc(e,e,e*.12,0,Math.PI*2),i.fill()}))}function C0(i,e,t){let n=e?e.id||JSON.stringify(e):"";if(i.fin!==n){if(i.fin=n,!i.made){i.made={};for(let[s,r]of Object.entries(t))r&&(i.made[s]={c:r.color.clone(),m:r.metalness,r:r.roughness})}for(let[s,r]of Object.entries(t)){if(!r)continue;let a=i.made[s];e&&e[s]?(r.color.setStyle(e[s],We),r.metalness=s==="trim"?Math.max(.6,e.metal):e.metal,r.roughness=s==="trim"?Math.min(.32,e.rough):e.rough):(r.color.copy(a.c),r.metalness=a.m,r.roughness=a.r)}}}fi.djdesk={make(){let i=new ft,e=o0,t={recs:[],eq:[],led:[],neon:[]},n=new ut({color:hn(.1,.11,.14),metalness:.35,roughness:.42}),s=new ut({color:hn(.2,.22,.27),metalness:.55,roughness:.32}),r=new ut({color:hn(.74,.77,.81),metalness:.85,roughness:.26}),a=new ut({color:16777215,map:Iw(),metalness:.25,roughness:.28}),o=new ut({color:16777215,map:h0(),emissive:16777215,emissiveMap:h0(),emissiveIntensity:.45,roughness:.4}),l=new Nt({color:16777215,toneMapped:!1}),c=new Nt({color:hn(.25,.95,1),toneMapped:!1}),h=(b,m,p,x,_)=>(b.position.set(m,p,x),_&&(b.castShadow=!0),b.receiveShadow=!0,i.add(b),b),u=e.top-1.4;h(new ye(new Tt(e.w,u,e.d),n),0,u/2,0,!0),h(new ye(new Tt(e.w+1.6,1.4,e.d+1.4),s),0,e.top-.7,0,!0),h(new ye(new Tt(e.w-3,.9,.5),l),0,u-1.4,e.d/2+.26),h(new ye(new Tt(e.w-3,.7,.5),c),0,1.6,e.d/2+.26);for(let b=0;b<7;b++){let m=new Nt({color:new De().setHSL(.52+b/6*.36,1,.58,We),toneMapped:!1}),p=h(new ye(new Tt(3,1,.5),m),(b-3)*5,4,e.d/2+.26);t.eq.push(p)}for(let b of[-1,1]){let m=b*e.deck,p=e.dz,x=e.top;h(new ye(new Tt(e.pr*2+2.6,1,e.pr*2+1.6),s),m,x+.5,p,!1),h(new ye(new Xt(e.pr,e.pr,1,40),r),m,x+1.5,p,!1);let _=new ft;_.position.set(m,x+2,p);let v=new ye(new Xt(e.pr-.3,e.pr-.3,.4,40),a);v.position.y=.2,v.receiveShadow=!0;let M=new ye(new Xt(1.75,1.75,.46,24),o);M.position.y=.22,_.add(v,M),i.add(_),t.recs.push(_);let T=h(new ye(new Tt(.55,.5,e.pr*1.5),r),m+b*(e.pr+.4),x+2.6,p-.6,!1);T.rotation.y=b*.32,h(new ye(new Xt(.9,.9,1.4,12),r),m+b*(e.pr+.8),x+1.8,p-e.pr*.75,!1)}let f=h(new ye(new Tt(7.2,1.4,e.pr*2+.6),s),0,e.top+.7,e.dz,!1);f.receiveShadow=!0;let d=new ut({color:hn(.85,.87,.9),metalness:.6,roughness:.3});for(let b of[-2,2])for(let m of[-4,-2.2,-.4])h(new ye(new Xt(.62,.7,.9,10),d),b,e.top+1.85,e.dz+m,!1);for(let b of[-1.1,1.1])for(let m=0;m<5;m++){let p=new Nt({color:m<3?hn(.3,1,.45):m<4?hn(1,.85,.2):hn(1,.25,.3),toneMapped:!1});t.led.push(h(new ye(new Tt(.75,.3,.6),p),b,e.top+1.5,e.dz+3.4-m*.85,!1))}t.fader=h(new ye(new Tt(1.8,.9,1),d),0,e.top+1.85,e.dz+4.6,!1),t.wings=[];for(let b of[-1,1]){let m=new ft;m.position.x=b*e.w/2,m.visible=!1,i.add(m);let p=[[new Tt(1,u,e.d),n,u/2,0,!0],[new Tt(1,1.4,e.d+1.4),s,e.top-.7,0,!0],[new Tt(1,.9,.5),l,u-1.4,e.d/2+.26],[new Tt(1,.7,.5),c,1.6,e.d/2+.26]];for(let[x,_,v,M,T]of p){let y=new ye(x,_);y.position.set(b*.5,v,M),y.receiveShadow=!0,T&&(y.castShadow=!0),m.add(y)}t.wings.push(m)}{let b=new ft;b.visible=!1,i.add(b),t.lap=b;let m=new ut({color:hn(.16,.17,.2),metalness:.7,roughness:.3}),p=new ye(new Tt(8,.5,5.6),m);p.position.set(0,e.top+.25,.3),b.add(p);let x=new ft;x.position.set(0,e.top+.5,-2.4),x.rotation.x=-.32,b.add(x);let _=new ye(new Tt(8,5.4,.35),m);_.position.set(0,2.7,0),_.castShadow=!0,x.add(_);let v=new Nt({color:hn(.04,.07,.16),toneMapped:!1}),M=new ye(new dn(7.2,4.6),v);M.position.set(0,2.75,.19),x.add(M),t.lapBars=[];for(let T=0;T<9;T++){let y=new Nt({color:new De().setHSL(.5+T/8*.35,1,.6,We),toneMapped:!1}),w=new ye(new dn(.55,1),y);w.position.set(-3.1+T*.775,1,.2),x.add(w),t.lapBars.push(w)}}let g=new ut({color:hn(.45,1,.2),emissive:hn(.35,1,.1),emissiveIntensity:.6,transparent:!0,opacity:.82,roughness:.08,metalness:0});return t.flask=h(new ye(new Xt(.9,3,5,16),g),-e.w/2+3.2,e.top+2.5,-3.2,!1),h(new ye(new Xt(.85,.9,2.4,12),g),-e.w/2+3.2,e.top+6.2,-3.2,!1),Object.assign(t,{neon:l,glass:g,body:n,plate:s,steel:r,fin:""}),i.userData=t,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0,s=e.e==null?.7:e.e,r=e.b||0,a=e.col||[1,.25,.8];C0(t,e.fin||null,{body:t.body,plate:t.plate,trim:t.steel}),t.recs.forEach((h,u)=>{h.rotation.y=-(e.sec||0)*3.49+(u?.9:0)+(u===1&&e.sc||0)}),t.eq.forEach((h,u)=>{let f=Math.max(.08,Math.min(1,s*(.62+.38*Math.sin(r*3.1+u*1.9))+n*.35-Math.abs(u-3)*.05));h.scale.y=1+f*9,h.position.y=2.4+h.scale.y/2});let o=Math.min(1,s*.75+n*.4);t.led.forEach((h,u)=>{h.visible=u%5<Math.round(o*5+(u>=5?-.4:0))}),t.fader.position.x=2.3*Math.sin(r*Math.PI/8),Jf(t.neon,a,.75+.8*n),t.glass.emissiveIntensity=.45+.6*n;let l=e.wing||0;for(let h of t.wings)h.visible=l>0,l>0&&(h.scale.x=l);t.lap.visible=l>=8,l>=8&&(t.lap.position.x=o0.w/2+l*.55,t.lapBars.forEach((h,u)=>{let f=Math.max(.1,Math.min(1,s*(.55+.45*Math.sin(r*2.7+u*1.3))+n*.3));h.scale.y=.4+f*3.6,h.position.y=.5+h.scale.y/2}));let c=t.recs[0].children[1].material;c.color.setRGB(a[0],a[1],a[2],We),c.emissive.setRGB(a[0],a[1],a[2],We)}};fi.speaker={make(){let i=new ft,e=24,t=42,n=16,s={},r=new ut({color:hn(.085,.09,.11),metalness:.2,roughness:.58}),a=new ut({color:hn(.04,.04,.05),roughness:.7}),o=new ut({color:hn(.17,.18,.21),metalness:.35,roughness:.38,side:Ot}),l=new ut({color:hn(.62,.65,.7),metalness:.85,roughness:.28}),c=new Nt({color:16777215,toneMapped:!1}),h=new ye(new Tt(e,t,n),r);h.position.y=t/2,h.castShadow=h.receiveShadow=!0,i.add(h);let u=(g,b,m)=>{let p=new ft;p.position.set(0,g,n/2);let x=new ye(new Ln(b,b*.11,8,32),a);p.add(x);let _=new ye(new Ln(b*1.13,b*.06,6,32),l);p.add(_);let v=new ft,M=new ye(new Xt(b*.92,b*.3,b*.42,28,1,!0),o);M.rotation.x=Math.PI/2,M.position.z=-b*.21;let T=new ye(new js(b*.3,14,7,0,Math.PI*2,0,Math.PI/2),a);return T.rotation.x=Math.PI/2,T.position.z=-b*.42,v.add(M,T),p.add(v),i.add(p),m&&(s.pump=v),p};u(14,8.4,!0),u(33.5,3.4,!1),Object.assign(s,{ring:c,cab:r,trim:l,fin:""});let f=new ye(new Ln(10.4,.45,6,40),c);f.position.set(0,14,n/2+.3),i.add(f);let d=new ye(new Tt(e-3,.7,.5),c);return d.position.set(0,t-2,n/2+.26),i.add(d),i.userData=s,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0;C0(t,e.fin||null,{body:t.cab,trim:t.trim}),t.pump.position.z=n*1.6,Jf(t.ring,e.col||[.25,.95,1],.35+1.25*n)}};var Nf=new Ge,Lw=new Ge,Dw=new P,Fw=new Ct,Nw=new P,Uw=new P(0,1,0);fi.phones={make(){let i=Vn&&Vn.head||{c:[.06,2.24,39.11],r:11.16},e=i.r+.7,t=new ft,n=new ft,s=new ut({color:hn(.07,.07,.09),metalness:.45,roughness:.3}),r=new ut({color:hn(.16,.16,.19),roughness:.8}),a=new Nt({color:16777215,toneMapped:!1}),o=new ye(new Ln(e,1.05,8,30,Math.PI),s);o.rotation.x=Math.PI/2,n.add(o);for(let l of[-1,1]){let c=new ye(new Xt(4.3,4.3,3.4,24),s);c.rotation.z=Math.PI/2,c.position.set(l*(e+1.2),0,-1.2);let h=new ye(new Ln(3.3,1.1,8,20),r);h.rotation.y=Math.PI/2,h.position.set(l*(e-.6),0,-1.2);let u=new ye(new Ln(2.9,.42,6,24),a);u.rotation.y=Math.PI/2,u.position.set(l*(e+2.95),0,-1.2);for(let f of[c,h,u])n.add(f);c.castShadow=!0}return n.position.set(i.c[0],i.c[1],i.c[2]),t.add(n),t.userData={ring:a},t},pose(i,e){Nf.compose(Dw.set(e.x,e.z||0,e.y),Fw.setFromAxisAngle(Uw,-(e.yaw||0)),Nw.setScalar(e.s||1)).multiply(E0),e.at&&Nf.multiply(Lw.fromArray(e.at)),i.hold.matrixAutoUpdate=!1,i.hold.matrix.copy(Nf),i.hold.matrixWorldNeedsUpdate=!0,Jf(i.root.userData.ring,e.col||[1,.25,.8],.6+.9*(e.k||0))}};var rh={crawler:[.55,.95,.12],bear:[.5,.88,1]};function Yf(i,e){let t=new Qt({vertexColors:i.vertexColors,map:i.map,color:i.color.clone(),roughness:i.roughness,metalness:i.metalness,emissive:i.emissive?i.emissive.clone():new De(0,0,0),emissiveMap:i.emissiveMap,normalMap:i.normalMap,side:i.side,name:i.name});return Object.assign(t,e)}function P0(i){let e=Yf(i,{roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,sheen:.6,sheenRoughness:.35});return e.color.multiply(new De(1,.72,.4)),e.sheenColor.setRGB(1,.62,.25,We),e.emissive.setRGB(.95,.28,.02,We),e.emissiveIntensity=.16,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`)},e.customProgramCacheKey=()=>"rubber",e}var Ow=4;function kw(i){let e=Yf(i,{roughness:.07,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.6,flatShading:!0,iridescence:.3,iridescenceIOR:1.3,iridescenceThicknessRange:[200,400]});return e.emissive.setRGB(.9,.95,1,We),e.emissiveIntensity=.05,e.onBeforeCompile=t=>{t.uniforms.uTime=Fo,t.vertexShader=`varying vec3 vSalt;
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
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${Ow.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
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
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`)},e.customProgramCacheKey=()=>"salt",e}function Bw(i){let e=new Qt({map:i.map,normalMap:i.normalMap,normalScale:i.normalScale.clone(),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:i.roughness,metalness:i.metalness,emissiveMap:i.emissiveMap,emissive:new De(0,0,0),name:i.name,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.15});return e.emissiveMap&&(e.emissiveMap.colorSpace=tn),e.userData.seam={value:new De(0,0,0)},e.userData.fill={value:0},e.onBeforeCompile=function(t){t.uniforms.uSeam=this.userData.seam,t.uniforms.uFill=this.userData.fill,t.fragmentShader=`uniform vec3 uSeam;
uniform float uFill;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`)},e.customProgramCacheKey=()=>"acid",e}var I0=()=>({uEgg:{value:new ht},uEgg2:{value:new ht},uFrom:{value:new P(0,1,0)}});function zw(i){let e=new Qt({map:i.map,normalMap:i.normalMap,normalScale:new tt(.55,.55),roughness:.42,metalness:0,emissiveMap:i.emissiveMap,emissive:new De(0,0,0),name:i.name,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});e.emissiveMap&&(e.emissiveMap.colorSpace=tn);for(let t of[e.map,e.normalMap,e.emissiveMap])t&&(t.wrapS=Yn);return e.userData.egg=I0(),e.onBeforeCompile=function(t){Object.assign(t.uniforms,this.userData.egg),t.uniforms.uTime=Fo,t.vertexShader=`attribute float _in;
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
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`)},e.customProgramCacheKey=()=>"eggshell",e}function Gw(i){let e=Yf(i,{roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});return e.color.setRGB(.03,.26,.03),e.emissive.setRGB(.12,.5,.02),e.emissiveIntensity=.5,e}var u0={},L0={value:3},D0={value:new P(1,1,0)};function Hw(i,[e,t,n]){let s=new Nt({color:new De().setRGB(e,t,n,We),side:jt});s.onBeforeCompile=a=>{a.uniforms.uEdge=L0,a.uniforms.uRes=D0,a.vertexShader=`uniform float uEdge;
uniform vec3 uRes;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`)},s.customProgramCacheKey=()=>"edge";let r=new ye(i,s);return r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.name="edge",r}var f0={hand:P0,star:kw,bear:i=>Object.assign(i,{roughness:.06,envMapIntensity:1.5}),crawler:Bw,egg:i=>i.name==="goo"?Gw(i):zw(i),ridge:Om},iE=new P,sE=new P,rE=new P,Vw=new P,aE=new Ge;function Ww(i){jc(Yt,i)}var qw=new P,Xw=new P;function Zf(i){let e=kt.lamp.value,t=Vw.set(i.x+i.w/2,0,i.y+i.h/2),n=qw.copy(t).sub(e).normalize(),s=0;for(let r of[i.x,i.x+i.w])for(let a of[i.y,i.y+i.h])for(let o of[0,60])s=Math.max(s,n.angleTo(Xw.set(r,o,a).sub(e)));st.position.copy(e),st.target.position.copy(t),st.angle=Math.min(1.45,s+.04),st.target.updateMatrixWorld(),st.updateMatrixWorld()}var d0=new Map;function jw(i){let e=d0.get(i);e||(e=new Vt(i),e.flipY=!1,e.colorSpace=tn,e.minFilter=e.magFilter=wt,e.generateMipmaps=!1,e.wrapS=e.wrapT=qt,e.needsUpdate=!0,Be&&Be.initTexture(e),d0.set(i,e)),kt.mask.value=e}var ui=4,F0=8,Uf={blending:yi,blendEquation:Rn,blendSrc:en,blendDst:en,blendSrcAlpha:Qr,blendDstAlpha:en},$f={value:0},hi={uPos:{value:[]},uDir:{value:[]},uCol:{value:[]},uCos:{value:[]},uFlash:{value:0}};for(let i=0;i<ui;i++)hi.uPos.value.push(new P),hi.uDir.value.push(new P(0,-1,0)),hi.uCol.value.push(new P),hi.uCos.value.push(new tt(.99,1));var Dt={spots:[],beams:[],pool:null,glows:[],on:!1},Lo=pa.sun.k,Do=pa.hemi.k,Kw=`varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Jw=`uniform vec3 uPos[${ui}]; uniform vec3 uDir[${ui}]; uniform vec3 uCol[${ui}]; uniform vec2 uCos[${ui}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${ui}; i++) {
    vec3 l = uPos[i] - vW; l /= length(l);
    float s = smoothstep(uCos[i].x, uCos[i].y, dot(-l, uDir[i]));   // inside its cone, softening toward its edge
    e += uCol[i] * (s * sqrt(s)) * max(l.y, 0.0);                   // brightest where the floor faces the lamp
  }
  e = vec3(1.0) - exp(-1.3 * e);                                      // light on light adds up, but never past white
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.38) * 0.35);           // where it's strongest it burns a little toward white
  e += uFlash * vec3(0.86, 0.9, 1.0);
  gl_FragColor = vec4(e, 0.0);
}`,N0=`varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
void main() {
  vT = -position.y;                   // 0 at the lamp, 1 at the cone's far end
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 v = viewMatrix * w; vV = v.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * v;
}`,U0=`uniform vec3 uCol; uniform float uK; uniform float uTime;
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
}`;function p0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";let n=t.createRadialGradient(64,64,0,64,64,64);if([[0,255],[.06,235],[.16,120],[.32,44],[.6,10],[1,0]].forEach(([r,a])=>n.addColorStop(r,`rgb(${a},${a},${a})`)),t.fillStyle=n,t.fillRect(0,0,128,128),i){t.save(),t.translate(64,64),t.scale(1,.05);let r=t.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,"rgb(130,130,130)"),r.addColorStop(.5,"rgb(30,30,30)"),r.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128),t.restore()}let s=new En(e);return s.colorSpace=tn,s.minFilter=s.magFilter=wt,s.generateMipmaps=!1,s}function Yw(){let i=p0(!0),e=p0(!1);for(let t=0;t<ui;t++){let n=new ji(16777215,0,0,.2,.5,0);pt.add(n,n.target),Dt.spots.push(n);let s=new Xr(1,1,32,1,!0);s.translate(0,-.5,0);let r=new Lt(Object.assign({uniforms:{uCol:{value:new P},uK:{value:0},uTime:$f},vertexShader:N0,fragmentShader:U0,transparent:!0,depthWrite:!1,side:yn},Uf)),a=new ye(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=5,pt.add(a),Dt.beams.push(a)}Dt.pool=new ye(new dn(1,1),new Lt(Object.assign({uniforms:hi,vertexShader:Kw,fragmentShader:Jw,transparent:!0,depthWrite:!1},Uf))),Dt.pool.rotation.x=-Math.PI/2,Dt.pool.visible=!1,Dt.pool.renderOrder=4,Dt.pool.frustumCulled=!1,pt.add(Dt.pool);for(let t=0;t<F0;t++){let n=new ja(new Hr(Object.assign({map:t<ui?i:e,transparent:!0,depthWrite:!1,depthTest:t<ui,toneMapped:!1},Uf)));n.visible=!1,n.renderOrder=6,n.frustumCulled=!1,pt.add(n),Dt.glows.push(n)}}var _a=new P,is=new P,Es=new P,O0=new P(0,-1,0);function Zw(i,e){if(!i){if(!Dt.on)return;Dt.on=!1,Dt.pool.visible=!1;for(let n of Dt.beams)n.visible=!1;for(let n of Dt.glows)n.visible=!1;for(let n of Dt.spots)n.intensity=0;st.intensity=Lo,Pn.intensity=Do,hi.uFlash.value=0;return}Dt.on=!0,$f.value=performance.now()/1e3%600,_a.setFromMatrixPosition(Yt.matrixWorld),Dt.pool.visible=!0,Dt.pool.scale.set(e.w,e.h,1),Dt.pool.position.set(e.x+e.w/2,.1,e.y+e.h/2);let t=1-i.Z/_a.y;i.spots.forEach((n,s)=>{let r=Dt.spots[s],a=Dt.beams[s],o=Dt.glows[s],[l,c,h]=n.col;is.set(n.x,0,n.y).sub(_a).multiplyScalar(t).add(_a),r.position.copy(is),r.target.position.set(n.ax,0,n.ay),r.angle=n.ang,r.penumbra=.5,r.color.setRGB(l,c,h,We),r.intensity=n.k*i.model,r.updateMatrixWorld(),r.target.updateMatrixWorld(),Es.copy(r.target.position).sub(is);let u=Es.length();Es.divideScalar(u),hi.uPos.value[s].copy(is),hi.uDir.value[s].copy(Es),hi.uCos.value[s].set(Math.cos(n.ang),Math.cos(n.ang*.62)),hi.uCol.value[s].set(l,c,h).multiplyScalar(n.k*i.pool);let f=u*1.6,d=Math.tan(n.ang)*f;a.visible=n.k>.01,a.position.copy(is),a.quaternion.setFromUnitVectors(O0,Es),a.scale.set(d,f,d),a.material.uniforms.uCol.value.set(l,c,h),a.material.uniforms.uK.value=n.k*i.haze,o.visible=n.k>.01,o.position.copy(is),o.scale.setScalar(i.flare*(.55+.6*n.k)),o.material.color.setRGB(.55+.45*l,.55+.45*c,.55+.45*h).multiplyScalar(Math.min(1,.25+.75*n.k))});for(let n=ui;n<F0;n++){let s=i.glows&&i.glows[n-ui],r=Dt.glows[n];r.visible=!!s&&s.k>.01,r.visible&&(r.position.set(s.x,s.z||1,s.y),r.scale.setScalar(s.r),r.material.color.setRGB(s.col[0],s.col[1],s.col[2]).multiplyScalar(s.k))}hi.uFlash.value=i.flash*.2,st.intensity=Lo*i.sun,Pn.intensity=Do*i.sun+i.flash*.9}async function k0(i,e={}){if(!Be||!Je)throw new Error("the 3D arena has not started");let t=window.LFArenaKit,n=t?t.QUALITY[e.quality||t.quality()]:null;Bf=null;try{await Je.set(i,{W:e.W||400,H:e.H||Je.H,quality:n,assets:window.LFArenaAssets&&LFArenaAssets.assets||{}})}catch(r){throw Bf=String(r&&r.message||r),ed(),r}let s=Ss({hemi:Pn,sun:st,scene:pt,renderer:Be,LIT:kt},i.lighting,pa);Lo=s.sun,Do=s.hemi,Ma.copy(Pn.color),wa.copy(st.color),Je.group.visible=!0,Je.bake.visible=!1,Xn=!0;try{Je.live.traverse(r=>{r.frustumCulled=!1}),await Be.compileAsync(Je.group,Yt,pt),Je.live.traverse(r=>{r.frustumCulled=!r.isPoints&&r.name!=="pools"&&!(r.parent&&r.parent.userData.asset)})}catch{}e.W&&e.H&&(kt.board.value.set(e.W,e.H),Zf(td(e.W,e.H)));try{Qf()}catch{}return nd()}var jn={map:{value:null},mat:{value:new Ge},on:{value:0},size:{value:new tt(2048,2048)}},va=null,m0=-1,rs=[],Wf=new Float32Array(7),$w=`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`,Qw=`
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
`,g0=new WeakSet;function e1(i){if(!i||!i.isMeshStandardMaterial||g0.has(i))return i;g0.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfRS:jn.map,uLfRSM:jn.mat,uLfRSOn:jn.on,uLfRSSize:jn.size}),n.vertexShader=`uniform mat4 uLfRSM; varying vec4 vLfS;
`+n.vertexShader.replace("#include <shadowmap_vertex>",$w+"#include <shadowmap_vertex>"),n.fragmentShader=Qw+n.fragmentShader.replace("#include <lights_fragment_begin>",`float lfRS = lfRoomShadow();
`+lt.lights_fragment_begin.replace("? getShadow( spotShadowMap[ i ]","? lfRS * getShadow( spotShadowMap[ i ]"))},i.customProgramCacheKey=()=>t+"|roomshade",i}var t1={[yn]:jt,[jt]:yn,[Ot]:Ot},Of={};function b0(i,e){let t=i.side+"|"+i.shadowSide+"|"+e;return Of[t]||(Of[t]=e?new Nt({colorWrite:!1,side:i.shadowSide!=null?i.shadowSide:t1[i.side]}):Object.assign(new Nt({colorWrite:!1,depthWrite:!1,side:i.side}),{shadowSide:i.shadowSide})),Of[t]}function n1(){Je.version!==m0&&(m0=Je.version,rs=[],Wf.fill(NaN),Je.live.traverse(i=>{if(!(!i.isMesh||!i.castShadow)){for(let e=i;e;e=e.parent)if(e.userData.moves)return;rs.push(i),i.castShadow=!1}}))}function B0(i,e,t){let n=[],s=[];for(let a of pt.children)a!==Je.group&&a!==t&&!a.isLight&&a!==st.target&&a.visible&&(n.push(a),a.visible=!1);Je.bake.visible&&(n.push(Je.bake),Je.bake.visible=!1);let r=new Set(rs);Je.live.traverse(a=>{(a.isMesh||a.isPoints||a.isSprite)&&a.visible&&!r.has(a)&&(n.push(a),a.visible=!1)});for(let a of rs)s.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(o=>b0(o,e)):b0(a.material,e);try{i()}finally{for(let a of n)a.visible=!0;for(let[a,o]of s)a.material=o}}function Qf(){if(n1(),!rs.length||!st.castShadow){jn.on.value=0;return}st.shadow.updateMatrices(st);let i=st.position,e=st.target.position,t=[i.x,i.y,i.z,e.x,e.y,e.z,st.angle];if(t.every((o,l)=>Math.abs(o-Wf[l])<.001))return;Wf.set(t);let n=st.shadow.mapSize.x;if(!va||va.width!==n){va&&va.dispose();let o=new $n(n,n,Fn);o.format=ri,o.compareFunction=yo,o.minFilter=o.magFilter=wt,va=new ln(n,n,{depthTexture:o}),jn.map.value=o,jn.size.value.set(n,n)}jn.mat.value.copy(st.shadow.matrix);let s=Be.getRenderTarget(),r=Be.shadowMap.autoUpdate,a=Je.live.visible;Be.shadowMap.autoUpdate=!1,Je.live.visible=!0,Rs(!1);try{B0(()=>{Be.setRenderTarget(va),Be.clear(),Be.render(pt,st.shadow.camera)},!0)}finally{Be.setRenderTarget(s),Be.shadowMap.autoUpdate=r,Je.live.visible=a}jn.on.value=1}var dt={tex:null,rt:null,mesh:null,key:new Float64Array(40).fill(NaN),prev:new Float64Array(40).fill(NaN),cur:new Float64Array(40),on:!1,n:0,hid:[],ok:!0};function i1(){let i=new vt;i.setAttribute("position",new et(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new Lt({uniforms:{uC:{value:null},uD:{value:null}},depthTest:!0,depthWrite:!0,depthFunc:Fr,blending:Yi,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uC; uniform sampler2D uD;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }`});return dt.mesh=new ye(i,e),dt.mesh.frustumCulled=!1,dt.mesh.renderOrder=-1e9,dt.mesh.visible=!1,dt.mesh.name="room:still",dt.mesh}var s1=i=>{for(let e=i;e;e=e.parent)if(e.userData.moves)return!0;return!1};function Rs(i){if(dt.on!==i)if(dt.on=i,dt.mesh.visible=i,i){dt.hid=[];for(let e of Je.live.children)e.visible&&!s1(e)&&(e.visible=!1,dt.hid.push(e))}else{for(let e of dt.hid)e.visible=!0;dt.hid=[]}}function r1(i,e,t){if(!i||!Xn||!dt.ok)return Rs(!1);let n=dt.cur,s=st.position,r=st.target.position;n.set(Yt.projectionMatrix.elements,0),n.set(Yt.matrixWorldInverse.elements,16),n[32]=e,n[33]=t,n[34]=Je.version,n[35]=st.castShadow?1:0,n[36]=s.x+3*s.y+7*s.z,n[37]=r.x+3*r.y+7*r.z,n[38]=st.angle,n[39]=Be.toneMappingExposure;let a=(o,l)=>{for(let c=0;c<40;c++)if(!(Math.abs(o[c]-l[c])<1e-6))return!1;return!0};if(!a(n,dt.key)){let o=a(n,dt.prev);if(dt.prev.set(n),!o)return Rs(!1);try{a1(e,t),dt.key.set(n)}catch(l){return dt.ok=!1,console.warn("[arena] the room is drawn live:",l),Rs(!1)}}Rs(!0)}function a1(i,e){(!dt.tex||dt.tex.image.width!==i||dt.tex.image.height!==e)&&(dt.tex&&dt.tex.dispose(),dt.rt&&dt.rt.dispose(),dt.tex=new $a(i,e),dt.rt=new ln(i,e,{format:ia,depthTexture:new $n(i,e,Fn)}),dt.mesh.material.uniforms.uC.value=dt.tex,dt.mesh.material.uniforms.uD.value=dt.rt.depthTexture),Rs(!1);let t=pt.children.map(r=>[r,r.visible]),n=[],s=ci.intensity;for(let r of pt.children)r!==Je.group&&!r.isLight&&r!==st.target&&(r.visible=!1);Je.live.traverse(r=>{r!==Je.live&&r.visible&&r.userData.moves&&(n.push(r),r.visible=!1)}),ci.intensity=0;try{Be.setRenderTarget(null),Be.render(pt,Yt),Be.copyFramebufferToTexture(dt.tex),Be.setRenderTarget(dt.rt),Be.render(pt,Yt)}finally{Be.setRenderTarget(null),ci.intensity=s;for(let[r,a]of t)r.visible=a;for(let r of n)r.visible=!0}dt.n++}function o1(i){if(!Je||!Je.spec)return;if(!i)return ed();let e=Ss({hemi:Pn,sun:st,scene:pt,renderer:Be,LIT:kt},Je.spec.lighting,pa);Lo=e.sun,Do=e.hemi,Ma.copy(Pn.color),wa.copy(st.color),Je.group.visible=!0,Je.bake.visible=!1,Xn=!0}function ed(){if(!Je)return;Je.group.visible=!1,Xn=!1;let i=Ss({hemi:Pn,sun:st,scene:pt,renderer:Be,LIT:kt},null,pa);Lo=i.sun,Do=i.hemi,Ma.copy(Pn.color),wa.copy(st.color)}function td(i,e){return{x:-120,y:-230,w:i+240,h:e+330}}var Ci=null;function l1(i){if(!Xn)return null;let{W:e,H:t}=i,n=i.k||2,s=Math.max(16,Math.round(e*n)),r=Math.max(16,Math.round(t*n));Math.abs(Je.H-t)>.01&&Je.resize(t),Rs(!1),i.lamp&&kt.lamp.value.set(i.lamp[0],i.lamp[2],i.lamp[1]),kt.board.value.set(e,t),Zf(td(e,t)),Ci=Ci||new vi(-1,1,1,-1,1,3e3),Object.assign(Ci,{left:-e/2,right:e/2,top:t/2,bottom:-t/2}),Ci.updateProjectionMatrix(),Ci.position.set(e/2,1500,t/2),Ci.up.set(0,0,-1),Ci.lookAt(e/2,0,t/2),Ci.updateMatrixWorld();let a=i.eye||(m=>m&&[m.eye.x,m.eye.y,m.eye.z])(window.LFArenaKit&&LFArenaKit.camFor(t));a&&$c.value.set(a[0],a[2],a[1]),Qf();let o=pt.children.map(m=>[m,m.visible]);for(let m of pt.children)m!==Je.group&&!m.isLight&&m!==st.target&&(m.visible=!1);Je.live.visible=!1,Je.bake.visible=!0;let l=Be.domElement,c=l.width,h=l.height,u=document.createElement("canvas"),f=Be.autoClear,d=zt.position.clone(),g=zt.scale.clone(),b=jn.on.value;u.width=s,u.height=r,jn.on.value=0;try{if(Be.setSize(s,r,!1),Be.render(pt,Ci),rs.length&&st.castShadow){Je.live.visible=!0,zt.visible=!0,zt.scale.set(e,t,1),zt.position.set(e/2,.05,t/2);for(let m of rs)m.castShadow=!0;Be.autoClear=!1;try{B0(()=>Be.render(pt,Ci),!1,zt)}finally{for(let m of rs)m.castShadow=!1}}u.getContext("2d").drawImage(l,0,0)}finally{Be.autoClear=f,Be.setSize(c,h,!1),jn.on.value=b,zt.position.copy(d),zt.scale.copy(g);for(let[m,p]of o)m.visible=p;Je.live.visible=!0,Je.bake.visible=!1,Je.rest()}return u}function nd(){return Je?{on:Xn,id:Je.spec&&Je.spec.id,H:Je.H,stats:Je.stats(),painted:Je.painted,errors:Je.errors.slice(),err:Bf,made:Je.made.map(i=>i.kind+":"+(i.obj.name||"")),shadows:{baked:rs.length,live:(()=>{let i=0;return Je.live.traverse(e=>{e.isMesh&&e.castShadow&&i++}),i})(),map:jn.on.value===1},still:{on:dt.on,drawn:dt.n,live:Je.live.children.filter(i=>i.visible).length},light:Xn?{sun:+st.intensity.toFixed(2),hemi:+Pn.intensity.toFixed(2),exposure:Be.toneMappingExposure,sunK:kt.k.value}:null}:null}function z0(i){if(!dr||y0.isOpen()&&!i.lab)return!1;let[e,t]=i.px,n=Be.domElement;if((n.width!==e||n.height!==t)&&Be.setSize(e,t,!1),i.aim?i.aim(Yt):Ww(i.cam),$c.value.setFromMatrixPosition(Yt.matrixWorld),i.light){let a=i.light;kt.lamp.value.set(a.lamp[0],a.lamp[2],a.lamp[1]),kt.board.value.set(a.board[0],a.board[1])}if(Xn&&i.light){let a=i.light.board;Math.abs(Je.H-a[1])>.01&&Je.resize(a[1])}if(Zf(Xn&&i.light?td(i.light.board[0],i.light.board[1]):i.floor),i.mood){let a=i.mood;ya.setRGB(a[0],a[1],a[2],We),Pn.color.copy(Ma).lerp(ya,a[3]),st.color.copy(wa).lerp(ya,a[3]*.6),If=!0}else If&&(Pn.color.copy(Ma),st.color.copy(wa),If=!1);if(Zw(i.club,i.floor),i.blast){let a=i.blast;ci.position.set(a[0],a[2],a[1]),ci.intensity=a[3],ci.distance=a[4],a[5]?ci.color.setRGB(a[5][0],a[5][1],a[5][2]):ci.color.setHex(16756838)}else ci.intensity=0;for(nh=performance.now(),Fo.value=nh/1e3,D0.value.set(e,t,0),L0.value=1.4*(n.clientWidth?e/n.clientWidth:1);zf.length;)zf.shift()();let s=Xn&&i.light?{x:0,y:0,w:i.light.board[0],h:i.light.board[1]}:i.floor;if(ss.scale.set(s.w,s.h,1),ss.position.set(s.x+s.w/2,0,s.y+s.h/2),zt.scale.set(s.w,s.h,1),zt.position.set(s.x+s.w/2,.05,s.y+s.h/2),Xn){let a=nh/1e3,o=Lf?Math.min(.1,a-Lf):0;Lf=a,Je.update(a,o,t/2),Qf()}if(Xn?r1(i.still,e,t):Rs(!1),dt.on){let a=i.floor;zt.scale.set(a.w,a.h,1),zt.position.set(a.x+a.w/2,.05,a.y+a.h/2)}let r=qn.stamp=(qn.stamp||0)+1;Kf.set(i.things);for(let a of i.things){let o=qn.get(a.key);if(o&&o.name!==a.m&&(pt.remove(o.hold),o=null),!o){if(o=Xf(a.m),!o)continue;qn.set(a.key,o)}if(o.seen=r,o.hold.visible=!0,o.made){o.made.pose?o.made.pose(o,a):(o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(0,-(a.yaw||0),0),o.hold.scale.setScalar(a.s||1));continue}o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(a.pitch||0,-(a.yaw||0),-(a.roll||0),"YXZ"),a.sc?o.hold.scale.set(a.sc[0],a.sc[1],a.sc[2]):o.hold.scale.setScalar(a.s||1),sh[a.m]&&sh[a.m](o,a.pose||{},a);let l=a.seamCol||rh[a.m]||rh.crawler;for(let c of o.mats){c.m.color.copy(c.color),a.tint&&a.tint[3]>0&&c.m.color.lerp(ya.setRGB(a.tint[0],a.tint[1],a.tint[2],We),a.tint[3]),c.emissive&&(c.m.emissive.copy(c.emissive),a.glow&&c.m.emissive.add(ya.setRGB(a.glow[0],a.glow[1],a.glow[2],We))),c.m.emissiveIntensity=c.ei*(a.light==null?1:a.light)*(c.o.userData.lk==null?1:c.o.userData.lk),c.m.userData.eat&&zm(c.m.userData.eat,a,Hm()),c.m.userData.seam&&c.m.userData.seam.value.setRGB(l[0],l[1],l[2],We).multiplyScalar(a.seam==null?.55:a.seam);let h=a.alpha==null?1:a.alpha,u=c.tr||h<1;u!==c.m.transparent&&(c.m.transparent=u,c.m.needsUpdate=!0),c.m.opacity=c.op*h}}for(let[a,o]of qn)o.seen!==r&&(pt.remove(o.hold),qn.delete(a));return pr&&(v0=pr.draw(i.fx,i.floor)),Be.render(pt,Yt),!0}var ya=new De;function c1(i,e,t=0){let n=new P(i,t,e).project(Yt),s=Be.domElement;return{x:(n.x+1)/2*s.width,y:(1-n.y)/2*s.height}}function h1(i){let e=Pi[i];return e?e.size:[1,1,1]}function u1(i){return!!(Pi[i]||fi[i])}var G0=new P,f1=new P,d1=new P;function p1(i){let e=qn.get(i),t=e&&Pi[e.name];if(!t||!t.top)return null;e.hold.updateMatrixWorld(!0);let n=G0.copy(t.top).applyMatrix4(e.root.matrixWorld),s=f1.setFromMatrixPosition(e.hold.matrixWorld),r=d1.setFromMatrixPosition(Yt.matrixWorld).sub(s).normalize(),a=n.x,o=n.z,l=n.y;return n.sub(s).normalize().dot(r)>-.15?{x:a,y:o,z:l}:null}function m1(i){let e=qn.get(i),t=e&&e.cannon;return!t||!t.build?null:(e.hold.updateMatrixWorld(!0),{building:t.build.visible,whole:t.whole.visible,parts:t.parts.map((n,s)=>{let r=G0.setFromMatrixPosition(n.matrixWorld);return{name:ns[s],x:r.x,y:r.z,z:r.y,lk:n.children[0].userData.lk}})})}var Wn=new P;function g1(i){let e=qn.get(i),t=e&&e.cs;if(!t)return null;e.hold.updateMatrixWorld(!0);let n=Hf.copy(e.root.matrixWorld).multiply(qf),s=a=>(Wn.copy(a).applyMatrix4(n),[Wn.x,Wn.z,Wn.y]),r=e.mats.find(a=>a.m.userData.fill);return{feet:t.foot.map(s),tips:t.tips.map(s),down:t.down.slice(),walking:t.w,air:t.air,fill:r?r.m.userData.fill.value:null,yaw:t.yaw,sac:t.sac,bands:No.crawler.plates.map(a=>{let o=e.bones[a.bone];return o?(o.bone.updateMatrixWorld(!0),Wn.setFromMatrixPosition(o.bone.matrixWorld),[Wn.x,Wn.z,Wn.y]):null})}}function b1(i){let e=qn.get(i),t=e&&e.cs;if(!t||t.fx==null)return null;let n=e.hold.position,s=Wn.set(0,12,-66).applyQuaternion(e.hold.quaternion).multiplyScalar(t.s).add(n);return{x:n.x,y:n.z,z:n.y,yaw:t.yaw,pitch:t.pit,roll:t.rol,ground:t.ground,up:t.up,jaw:[s.x,s.z,s.y],speed:Math.hypot(t.fxV||0,t.fyV||0)}}var ts=null,Hn=null,ur=null,x0={},x1=new Ge().makeScale(1e-4,1e-4,1e-4),v1=new Ge;function y1(i){ts||(ts=new gi,ts.environment=kf,ts.environmentIntensity=pt.environmentIntensity,ts.add(new Kr(15923199,9076856,.72)),ur=new ji(16774890,2.3,0,1,0,0),ts.add(ur,ur.target),Hn=new vi(-1,1,1,-1,1,5e3));let e=x0[i.m]||(x0[i.m]=Xf(i.m,!1));if(e.hold.parent!==ts&&ts.add(e.hold),e.cs=null,sh[i.m]&&sh[i.m](e,Object.assign({snap:!0,time:0},i.pose||{}),null),i.m==="crawler"&&i.part&&i.part!=="all"){let p=_=>_==="sac"||/^P\d$/.test(_),x=No.crawler.ped;for(let _ of Object.keys(e.bones))_!=="root"&&p(_)!==(i.part==="abd")&&T0(e.bones,_,or(v1.copy(x1),x))}for(let p of e.mats)p.m.userData.seam&&p.m.userData.seam.value.setRGB(...rh[i.m]||rh.crawler,We).multiplyScalar(i.seam==null?.55:i.seam),p.m.userData.fill&&i.fill!=null&&(p.m.userData.fill.value=i.fill);let t=(i.el==null?50:i.el)*Math.PI/180,n=(i.az||0)*Math.PI/180,s=i.at||[0,0,0],r=(p,x,_)=>new P(p,_,-x),a=r(...s),o=r(Math.sin(n)*Math.cos(t),-Math.cos(n)*Math.cos(t),Math.sin(t)),[l,c]=i.px,h=i.span||160;Hn.left=-h/2,Hn.right=h/2,Hn.top=h*c/l/2,Hn.bottom=-h*c/l/2,Hn.position.copy(a).addScaledVector(o,1500),Hn.up.set(0,1,0),Hn.lookAt(a),Hn.updateProjectionMatrix(),Hn.updateMatrixWorld();let u=new P().setFromMatrixColumn(Hn.matrixWorld,0);ur.position.copy(a).addScaledVector(u,-700).addScaledVector(new P(0,1,0),1100).addScaledVector(o,350),ur.target.position.copy(a),ur.updateMatrixWorld(),ur.target.updateMatrixWorld();let f=Be.domElement,d=[f.width,f.height],g=Be.getClearAlpha();Be.setSize(l,c,!1),Be.setClearColor(0,0),e.hold.updateMatrixWorld(!0),Be.render(ts,Hn);let b=document.createElement("canvas");return b.width=l,b.height=c,b.getContext("2d").drawImage(f,0,0),Be.setSize(d[0],d[1],!1),Be.setClearColor(0,g),{cv:b,where:(p,x,_)=>{let v=r(p,x,_).project(Hn);return[(v.x+1)/2*l,(1-v.y)/2*c]}}}function _1(){return{ready:dr,warmed:w0,floorPic:!!(ss&&ss.material.map),error:ih&&String(ih),models:Object.keys(Pi),live:qn.size,calls:Be?Be.info.render.calls:0,programs:Be&&Be.info.programs?Be.info.programs.length:0,tris:Be?Be.info.render.triangles:0,things:[...qn.values()].map(i=>i.name),fx:v0,fxHalf:pr?pr.half:null,club:Dt.on?Dt.spots.map(i=>+i.intensity.toFixed(2)):null,room:nd()}}window.LFArena3D={start:ew,add:tw,draw:z0,project:c1,info:_1,size:h1,tip:p1,has:u1,lightMask:jw,parts:m1,legs:g1,seen:b1,ground:(i,e)=>Kf.at(i,e),bits:xw,portrait:y1,rig:i=>No[i]||null,cannonParts:ns,figure:Cw,fx:!0,lab:y0,room:{set:k0,show:o1,clear:ed,bake:l1,info:nd,get on(){return Xn},get built(){return!!(Je&&Je.spec)},get dbg(){return{ROOM:Je,scene:pt,hemi:Pn,sun:st,R:Be,LIT:kt}}},get ready(){return dr},get error(){return ih},get sunK(){return kt.k.value},set sunK(i){kt.k.value=i},set shadows(i){st&&(st.castShadow=!!i)},get shadows(){return!!(st&&st.castShadow)},set still(i){dt.ok=!!i},get still(){return dt.ok}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
