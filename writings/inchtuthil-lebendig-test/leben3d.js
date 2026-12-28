var as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nu=0,Ec=1,iu=2;var Cs=1,su=2,mr=3,ls=0,Un=1,Sn=2,Ps=0,gr=1,Is=2,wc=3,Tc=4,ru=5;var Ls=100,au=101,ou=102,lu=103,cu=104,hu=200,uu=201,du=202,fu=203,Ac=204,Rc=205,pu=206,mu=207,gu=208,_u=209,xu=210,yu=211,vu=212,Mu=213,Su=214,ro=0,ao=1,oo=2,er=3,lo=4,co=5,ho=6,uo=7,Cc=0,bu=1,Eu=2,bi=0,Pc=1,Ic=2,Lc=3,aa=4,Dc=5,Nc=6,Uc=7;var Fc=300,Hi=301,cs=302,oa=303,la=304,nr=1e3,_i=1001,fo=1002,Ke=1003,Uo=1004;var Oc=1005;var Ln=1006,wu=1007;var Ds=1008;var Bn=1009,Bc=1010,zc=1011,_r=1012,Fo=1013,ui=1014,_n=1015,di=1016,Oo=1017,Bo=1018,Ns=1020,kc=35902,Gc=35899,Hc=1021,Vc=1022,Zn=1023,yi=1026,Ei=1027,zo=1028,ko=1029,hs=1030,Go=1031;var Ho=1033,ca=33776,ha=33777,ua=33778,da=33779,Vo=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,Jo=37496,Ko=37488,$o=37489,fa=37490,jo=37491,Qo=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,_l=36284,pa=36285,xl=36286;var zr=2300,po=2301,io=2302,dc=2303,fc=2400,pc=2401,mc=2402;var Tu=3200;var yl=0,Au=1,Vi="",Mn="srgb",kr="srgb-linear",Gr="linear",Ue="srgb";var so=7680;var Ru=519,Cu=512,Pu=513,Iu=514,Wc=515,Lu=516,Du=517,Xc=518,qc=519,Nu=35044;var Yc="300 es",ti=2e3,ir=2001;function qd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Yd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yd.Float16Array=Float16Array);function Zd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uu(){let n=Hr("canvas");return n.style.display="block",n}var vh={},sr=null;function Zc(...n){let t="THREE."+n.shift();sr?sr("log",t,...n):console.log(t,...n)}function Fu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=Fu(n);let t="THREE."+n.shift();if(sr)sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=Fu(n);let t="THREE."+n.shift();if(sr)sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function xi(...n){let t=n.join(" ");t in vh||(vh[t]=!0,ae(...n))}function Ou(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Bu={[ro]:ro,[oo]:ho,[lo]:lo,[er]:co,[ao]:ao,[ho]:oo,[uo]:uo,[co]:er},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,Or=Math.PI/180,rr=180/Math.PI;function xr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function Jc(n,t){return(n%t+t)%t}function Jd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kd(n,t,e){return n!==t?(e-n)/(t-n):0}function Br(n,t,e){return(1-e)*n+e*t}function $d(n,t,e,i){return Br(n,t,1-Math.exp(-e*i))}function jd(n,t=1){return t-Math.abs(Jc(n,t*2)-t)}function Qd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function tf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ef(n,t){return n+Math.floor(Math.random()*(t-n+1))}function nf(n,t){return n+Math.random()*(t-n)}function sf(n){return n*(.5-Math.random())}function rf(n){n!==void 0&&(Mh=n);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function af(n){return n*Or}function of(n){return n*rr}function lf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ma(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hf(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),g=r((i-t)/2),f=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*f,c*g,o*l);break;case"YXY":n.set(c*g,o*h,c*f,o*l);break;case"ZYZ":n.set(c*f,c*g,o*h,o*l);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ku(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var vl={DEG2RAD:Or,RAD2DEG:rr,generateUUID:xr,clamp:ve,euclideanModulo:Jc,mapLinear:Jd,inverseLerp:Kd,lerp:Br,damp:$d,pingpong:jd,smoothstep:Qd,smootherstep:tf,randInt:ef,randFloat:nf,randFloatSpread:sf,seededRandom:rf,degToRad:af,radToDeg:of,isPowerOfTwo:lf,ceilPowerOfTwo:cf,floorPowerOfTwo:ma,setQuaternionFromProperEuler:hf,normalize:ku,denormalize:zu},qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],g=r[a+1],f=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==g||h!==f){let _=c*d+l*g+h*f+u*v;_<0&&(d=-d,g=-g,f=-f,v=-v,_=-_);let m=1-o;if(_<.9995){let S=Math.acos(_),R=Math.sin(S);m=Math.sin(m*S)/R,o=Math.sin(o*S)/R,c=c*m+d*o,l=l*m+g*o,h=h*m+f*o,u=u*m+v*o}else{c=c*m+d*o,l=l*m+g*o,h=h*m+f*o,u=u*m+v*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],g=r[a+2],f=r[a+3];return t[e]=o*f+h*u+c*g-l*d,t[e+1]=c*f+h*d+l*u-o*g,t[e+2]=l*f+h*g+o*d-c*u,t[e+3]=h*f-o*u-c*d-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),g=c(s/2),f=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*g*f,this._y=l*g*u-d*h*f,this._z=l*h*f+d*g*u,this._w=l*h*u-d*g*f;break;case"YXZ":this._x=d*h*u+l*g*f,this._y=l*g*u-d*h*f,this._z=l*h*f-d*g*u,this._w=l*h*u+d*g*f;break;case"ZXY":this._x=d*h*u-l*g*f,this._y=l*g*u+d*h*f,this._z=l*h*f+d*g*u,this._w=l*h*u-d*g*f;break;case"ZYX":this._x=d*h*u-l*g*f,this._y=l*g*u+d*h*f,this._z=l*h*f-d*g*u,this._w=l*h*u+d*g*f;break;case"YZX":this._x=d*h*u+l*g*f,this._y=l*g*u+d*h*f,this._z=l*h*f-d*g*u,this._w=l*h*u-d*g*f;break;case"XZY":this._x=d*h*u-l*g*f,this._y=l*g*u-d*h*f,this._z=l*h*f+d*g*u,this._w=l*h*u+d*g*f;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(i>o&&i>u){let g=2*Math.sqrt(1+i-o-u);this._w=(h-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>u){let g=2*Math.sqrt(1+o-i-u);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+u-i-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new X,Sh=new Dn,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],g=i[5],f=i[8],v=s[0],_=s[3],m=s[6],S=s[1],R=s[4],w=s[7],D=s[2],C=s[5],p=s[8];return r[0]=a*v+o*S+c*D,r[3]=a*_+o*R+c*C,r[6]=a*m+o*w+c*p,r[1]=l*v+h*S+u*D,r[4]=l*_+h*R+u*C,r[7]=l*m+h*w+u*p,r[2]=d*v+g*S+f*D,r[5]=d*_+g*R+f*C,r[8]=d*m+g*w+f*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,g=l*r-a*c,f=e*u+i*d+s*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=g*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new he,bh=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:t,whitePoint:i,transfer:Gr,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var we=uf();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=Hr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},df=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var ff=0,ql=new X,Nn=class n extends ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_i,s=_i,r=Ln,a=Ds,o=Zn,c=Bn,l=n.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=xr(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Fc;Nn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],g=c[5],f=c[9],v=c[2],_=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+_)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,w=(g+1)/2,D=(m+1)/2,C=(h+d)/4,p=(u+v)/4,T=(f+_)/4;return R>w&&R>D?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=C/i,r=p/i):w>D?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=T/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=p/r,s=T/r),this.set(i,s,r,e),this}let S=Math.sqrt((_-f)*(_-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(_-f)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends go{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,u,d,g,f,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,g,f,v,_)}set(t,e,i,s,r,a,o,c,l,h,u,d,g,f,v,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=g,m[7]=f,m[11]=v,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,g=a*u,f=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=g+f*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=f+g*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,g=c*u,f=l*h,v=l*u;e[0]=d+v*o,e[4]=f*o-g,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=g*o-f,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,g=c*u,f=l*h,v=l*u;e[0]=d-v*o,e[4]=-a*u,e[8]=f+g*o,e[1]=g+f*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,g=a*u,f=o*h,v=o*u;e[0]=c*h,e[4]=f*l-g,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=g*l-f,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,g=a*l,f=o*c,v=o*l;e[0]=c*h,e[4]=v-d*u,e[8]=f*u+g,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=g*u+f,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,g=a*l,f=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=a*h,e[9]=g*u-f,e[2]=f*u-g,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,i){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Zi.crossVectors(i,Hn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Zi.crossVectors(i,Hn)),Zi.normalize(),Aa.crossVectors(Hn,Zi),s[0]=Zi.x,s[4]=Aa.x,s[8]=Hn.x,s[1]=Zi.y,s[5]=Aa.y,s[9]=Hn.y,s[2]=Zi.z,s[6]=Aa.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],g=i[13],f=i[2],v=i[6],_=i[10],m=i[14],S=i[3],R=i[7],w=i[11],D=i[15],C=s[0],p=s[4],T=s[8],O=s[12],N=s[1],k=s[5],H=s[9],U=s[13],q=s[2],j=s[6],Q=s[10],Z=s[14],lt=s[3],rt=s[7],ht=s[11],Et=s[15];return r[0]=a*C+o*N+c*q+l*lt,r[4]=a*p+o*k+c*j+l*rt,r[8]=a*T+o*H+c*Q+l*ht,r[12]=a*O+o*U+c*Z+l*Et,r[1]=h*C+u*N+d*q+g*lt,r[5]=h*p+u*k+d*j+g*rt,r[9]=h*T+u*H+d*Q+g*ht,r[13]=h*O+u*U+d*Z+g*Et,r[2]=f*C+v*N+_*q+m*lt,r[6]=f*p+v*k+_*j+m*rt,r[10]=f*T+v*H+_*Q+m*ht,r[14]=f*O+v*U+_*Z+m*Et,r[3]=S*C+R*N+w*q+D*lt,r[7]=S*p+R*k+w*j+D*rt,r[11]=S*T+R*H+w*Q+D*ht,r[15]=S*O+R*U+w*Z+D*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],g=t[14],f=t[3],v=t[7],_=t[11],m=t[15],S=c*g-l*d,R=o*g-l*u,w=o*d-c*u,D=a*g-l*h,C=a*d-c*h,p=a*u-o*h;return e*(v*S-_*R+m*w)-i*(f*S-_*D+m*C)+s*(f*R-v*D+m*p)-r*(f*w-v*C+_*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],g=t[11],f=t[12],v=t[13],_=t[14],m=t[15],S=e*o-i*a,R=e*c-s*a,w=e*l-r*a,D=i*c-s*o,C=i*l-r*o,p=s*l-r*c,T=h*v-u*f,O=h*_-d*f,N=h*m-g*f,k=u*_-d*v,H=u*m-g*v,U=d*m-g*_,q=S*U-R*H+w*k+D*N-C*O+p*T;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/q;return t[0]=(o*U-c*H+l*k)*j,t[1]=(s*H-i*U-r*k)*j,t[2]=(v*p-_*C+m*D)*j,t[3]=(d*C-u*p-g*D)*j,t[4]=(c*N-a*U-l*O)*j,t[5]=(e*U-s*N+r*O)*j,t[6]=(_*w-f*p-m*R)*j,t[7]=(h*p-d*w+g*R)*j,t[8]=(a*H-o*N+l*T)*j,t[9]=(i*N-e*H-r*T)*j,t[10]=(f*C-v*w+m*S)*j,t[11]=(u*w-h*C-g*S)*j,t[12]=(o*O-a*k-c*T)*j,t[13]=(e*k-i*O+s*T)*j,t[14]=(v*R-f*D-_*S)*j,t[15]=(h*D-u*R+d*S)*j,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,g=r*h,f=r*u,v=a*h,_=a*u,m=o*u,S=c*l,R=c*h,w=c*u,D=i.x,C=i.y,p=i.z;return s[0]=(1-(v+m))*D,s[1]=(g+w)*D,s[2]=(f-R)*D,s[3]=0,s[4]=(g-w)*C,s[5]=(1-(d+m))*C,s[6]=(_+S)*C,s[7]=0,s[8]=(f+R)*p,s[9]=(_-S)*p,s[10]=(1-(d+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),c=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,u=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),f,v;if(c)f=r/(a-r),v=a*r/(a-r);else if(o===ti)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ir)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),g=-(i+s)/(i-s),f,v;if(c)f=1/(a-r),v=a/(a-r);else if(o===ti)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===ir)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gs=new X,ri=new Re,pf=new X(0,0,0),mf=new X(1,1,1),Zi=new X,Aa=new X,Hn=new X,wh=new Re,Th=new Dn,hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gf=0,Ah=new X,Hs=new Dn,Ii=new Re,Ra=new X,Pr=new X,_f=new X,xf=new Dn,Rh=new X(1,0,0),Ch=new X(0,1,0),Ph=new X(0,0,1),Ih={type:"added"},yf={type:"removed"},Vs={type:"childadded",child:null},Yl={type:"childremoved",child:null},Zl=!0,Jl=!0,pn=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new hi,i=new Dn,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new he}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ra.copy(t):Ra.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Pr,Ra,this.up):Ii.lookAt(Ra,Pr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),g=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};pn.DEFAULT_UP=new X(0,1,0);var Ms=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,i),m=this._getHandJoint(l,v);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,f=.005;l.inputState.pinching&&d>g+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=g-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ms;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=Jc(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let i=Gu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return we.workingToColorSpace(vn.copy(this),t),Math.round(ve(vn.r*255,0,255))*65536+Math.round(ve(vn.g*255,0,255))*256+Math.round(ve(vn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Mn){we.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(gs),ai.s===0&&(ai.h=gs.h),gs.s===0&&(gs.h=ai.h);let i=Br(ai.h,gs.h,e),s=Br(ai.s,gs.s,e),r=Br(ai.l,gs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ge;ge.NAMES=Gu;var Wr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new X,Li=new X,$l=new X,Di=new X,Ws=new X,Xs=new X,Lh=new X,jl=new X,Ql=new X,tc=new X,ec=new Ge,nc=new Ge,ic=new Ge,Xr=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),Li.subVectors(i,e),$l.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(Li),c=oi.dot($l),l=Li.dot(Li),h=Li.dot($l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(l*c-o*h)*d,f=(a*h-o*c)*d;return r.set(1-g-f,f,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,i),ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),Li.subVectors(t,e),oi.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),oi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,i),Xs.subVectors(r,i),jl.subVectors(t,i);let c=Ws.dot(jl),l=Xs.dot(jl);if(c<=0&&l<=0)return e.copy(i);Ql.subVectors(t,s);let h=Ws.dot(Ql),u=Xs.dot(Ql);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Ws,a);tc.subVectors(t,r);let g=Ws.dot(tc),f=Xs.dot(tc);if(f>=0&&g<=f)return e.copy(r);let v=g*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(Xs,o);let _=h*f-g*u;if(_<=0&&u-h>=0&&g-f>=0)return Lh.subVectors(r,s),o=(u-h)/(u-h+(g-f)),e.copy(s).addScaledVector(Lh,o);let m=1/(_+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ir),Pa.subVectors(this.max,Ir),qs.subVectors(t.a,Ir),Ys.subVectors(t.b,Ir),Zs.subVectors(t.c,Ir),!sc(Mf,qs,Ys,Zs,Pa)))return!1;Ji.subVectors(Ys,qs),Ki.subVectors(Zs,Ys),_s.subVectors(qs,Zs);let e=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-_s.z,_s.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,_s.z,0,-_s.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-_s.y,_s.x,0];return sc(e,qs,Ys,Zs,Pa)?(Ia.crossVectors(Ji,Ki),e=[Ia.x,Ia.y,Ia.z],sc(e,qs,Ys,Zs,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new X,new X,new X,new X,new X,new X,new X,new X],li=new X,Ca=new ei,qs=new X,Ys=new X,Zs=new X,Ji=new X,Ki=new X,_s=new X,Ir=new X,Pa=new X,Ia=new X,xs=new X,Mf=[1,0,0,0,1,0,0,0,1];function sc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ln=new X,La=new qt,Sf=0,cn=class extends ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ku(t,this.array)}};var cr=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var hr=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ae=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},bf=new ei,Lr=new X,rc=new X,Oi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(rc)),this.expandByPoint(Lr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ef=0,Qn=new Re,ac=new pn,Js=new X,Vn=new ei,Dr=new ei,mi=new X,Da=new X,Na=new X,$e=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Vn.min),Na.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Vn.min,Dr.min),Na.addVectors(Vn.max,Dr.max),Vn.expandByPoint(Da),Vn.expandByPoint(Na)):(Vn.expandByPoint(Dr.min),Vn.expandByPoint(Dr.max))}Vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)mi.fromBufferAttribute(o,l),c&&(Js.fromBufferAttribute(t,l),mi.add(Js)),s=Math.max(s,i.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new X,c[O]=new X;let h=new X,u=new X,d=new X,g=new qt,f=new qt,v=new qt,_=new X,m=new X;function S(O,N,k){l[O]=l[N]=l[k]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,N),d.fromBufferAttribute(i,k),g.fromBufferAttribute(r,O),f.fromBufferAttribute(r,N),v.fromBufferAttribute(r,k),u.sub(h),d.sub(h),f.sub(g),v.sub(g);let H=1/(f.x*v.y-v.x*f.y);isFinite(H)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(H),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(H),o[O].add(_),o[N].add(_),o[k].add(_),c[O].add(m),c[N].add(m),c[k].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,N=R.length;O<N;++O){let k=R[O],H=k.start,U=k.count;for(let q=H,j=Math.min(t.count,H+U);q<j;q+=3)S(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let w=new X,D=new X,C=new X,p=new X;function T(O){C.fromBufferAttribute(s,O),p.copy(C);let N=o[O];w.copy(N),w.sub(C.multiplyScalar(C.dot(N))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),D.crossVectors(p,N);let H=D.dot(c[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,H)}for(let O=0,N=i.count;O<N;++O)l[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,h=new X,u=new X;if(t)for(let d=0,g=t.count;d<g;d+=3){let f=t.getX(d+0),v=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),o.add(h),c.add(h),l.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),g=0,f=0;for(let v=0,_=c.length;v<_;v++){o.isInterleavedBufferAttribute?g=c[v]*o.data.stride+o.offset:g=c[v]*h;for(let m=0;m<h;m++)d[f++]=l[g++]}return new cn(d,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],g=t(d,i);c.push(g)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let g=l[u];h.push(g.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new X,wf=new X,Tf=new he,Wn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oc.subVectors(i,e).cross(wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tf.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Af=0,Bi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=gr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new X,lc=new X,Ua=new X,Fa=new X,ji=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lc.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),c=-Fa.dot(Ua),l=Fa.lengthSq(),h=Math.abs(1-a*a),u,d,g,f;if(h>0)if(u=a*c-o,d=a*o-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,g=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),g=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),g=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),g=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lc).addScaledVector(Ua,d),g}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,g=t.z-a.z,f=e.x-a.x,v=e.y-a.y,_=e.z-a.z,m=i.x-a.x,S=i.y-a.y,R=i.z-a.z,w=Math.abs(c),D=Math.abs(l),C=Math.abs(h),p,T,O,N,k,H,U,q,j,Q,Z,lt;if(w>=D&&w>=C?(O=c,H=u,j=f,lt=m,c>=0?(p=l,T=h,N=d,k=g,U=v,q=_,Q=S,Z=R):(p=h,T=l,N=g,k=d,U=_,q=v,Q=R,Z=S)):D>=C?(O=l,H=d,j=v,lt=S,l>=0?(p=h,T=c,N=g,k=u,U=_,q=f,Q=R,Z=m):(p=c,T=h,N=u,k=g,U=f,q=_,Q=m,Z=R)):(O=h,H=g,j=_,lt=R,h>=0?(p=c,T=l,N=u,k=d,U=f,q=v,Q=m,Z=S):(p=l,T=c,N=d,k=u,U=v,q=f,Q=S,Z=m)),O===0)return null;let rt=p/O,ht=T/O,Et=1/O,Ft=N-rt*H,Kt=k-ht*H,st=U-rt*j,Nt=q-ht*j,Xt=Q-rt*lt,Qt=Z-ht*lt,Ot=Xt*Nt-Qt*st,ue=Ft*Qt-Kt*Xt,Le=st*Kt-Nt*Ft;if(s){if(Ot<0||ue<0||Le<0)return null}else if((Ot<0||ue<0||Le<0)&&(Ot>0||ue>0||Le>0))return null;let Zt=Ot+ue+Le;if(Zt===0)return null;let Te=Et*(Ot*H+ue*j+Le*lt);return(Zt>0?Te<0:Te>0)?null:this.at(Te/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dh=new Re,ys=new ji,Oa=new Oi,Nh=new X,Ba=new X,za=new X,ka=new X,Uh=new X,Fh=new X,Oh=new X,Ga=new qt,Ha=new qt,Va=new qt,cc=new Ge,Wa=new Ge,Bh=new X,Xa=new X,gn=class extends pn{constructor(t=new $e,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Wa.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(cc.fromBufferAttribute(a[l],e),o?Wa.addScaledVector(cc,u):Wa.addScaledVector(cc.sub(i),u))}i.add(Wa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Oa.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Oa,Nh)===null||ys.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let _=d[f],m=a[_.materialIndex],S=Math.max(_.start,g.start),R=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let w=S,D=R;w<D;w+=3){let C=o.getX(w),p=o.getX(w+1),T=o.getX(w+2);s=qa(this,m,t,i,l,h,u,C,p,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let _=f,m=v;_<m;_+=3){let S=o.getX(_),R=o.getX(_+1),w=o.getX(_+2);s=qa(this,a,t,i,l,h,u,S,R,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let _=d[f],m=a[_.materialIndex],S=Math.max(_.start,g.start),R=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let w=S,D=R;w<D;w+=3){let C=w,p=w+1,T=w+2;s=qa(this,m,t,i,l,h,u,C,p,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let f=Math.max(0,g.start),v=Math.min(c.count,g.start+g.count);for(let _=f,m=v;_<m;_+=3){let S=_,R=_+1,w=_+2;s=qa(this,a,t,i,l,h,u,S,R,w),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Rf(n,t,e,i,s,r,a,o){let c;if(t.side===Un?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ls,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Xa);return l<e.near||l>e.far?null:{distance:l,point:Xa.clone(),object:n}}function qa(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ba),n.getVertexAttribute("position",c,za),n.getVertexAttribute("position",l,ka);let h=Rf(n,t,e,i,Ba,za,ka,Bh);if(h){let u=new X;Xr.getBarycoord(Bh,Ba,za,ka,u),s&&(n.getVertexAttribute("uv",o,Ga),n.getVertexAttribute("uv",c,Ha),n.getVertexAttribute("uv",l,Va),h.uv=new qt().addScaledVector(Ga,u.x).addScaledVector(Ha,u.y).addScaledVector(Va,u.z)),r&&(n.getVertexAttribute("uv1",o,Ga),n.getVertexAttribute("uv1",c,Ha),n.getVertexAttribute("uv1",l,Va),h.uv1=new qt().addScaledVector(Ga,u.x).addScaledVector(Ha,u.y).addScaledVector(Va,u.z)),a&&(n.getVertexAttribute("normal",o,Uh),n.getVertexAttribute("normal",c,Fh),n.getVertexAttribute("normal",l,Oh),h.normal=new X().addScaledVector(Uh,u.x).addScaledVector(Fh,u.y).addScaledVector(Oh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new X,materialIndex:0};Xr.getNormal(Ba,za,ka,d.normal),h.face=d,h.barycoord=u}return h}var bs=class extends Nn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ke,h=Ke,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new Re,zh=new Re,Ya=[],kh=new ei,Cf=new Re,Nr=new gn,Ur=new Oi,Es=class extends gn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ks),kh.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ks),Ur.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),zh.multiplyMatrices(i,Ks),Nr.matrixWorld=zh,Nr.raycast(t,Ya);for(let a=0,o=Ya.length;a<o;a++){let c=Ya[a];c.instanceId=r,c.object=this,e.push(c)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,zo,_n));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Oi,Pf=new qt(.5,.5),Za=new X,Qi=class{constructor(t=new Wn,e=new Wn,i=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],g=r[7],f=r[8],v=r[9],_=r[10],m=r[11],S=r[12],R=r[13],w=r[14],D=r[15];if(s[0].setComponents(l-a,g-h,m-f,D-S).normalize(),s[1].setComponents(l+a,g+h,m+f,D+S).normalize(),s[2].setComponents(l+o,g+u,m+v,D+R).normalize(),s[3].setComponents(l-o,g-u,m-v,D-R).normalize(),i)s[4].setComponents(c,d,_,w).normalize(),s[5].setComponents(l-c,g-d,m-_,D-w).normalize();else if(s[4].setComponents(l-c,g-d,m-_,D-w).normalize(),e===ti)s[5].setComponents(l+c,g+d,m+_,D+w).normalize();else if(e===ir)s[5].setComponents(c,d,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Pf.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new Re,xo=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ws=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hh=new Re,gc=new ji,Ja=new Oi,Ka=new X,Ts=class extends pn{constructor(t=new $e,e=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;Hh.copy(s).invert(),gc.copy(t.ray).applyMatrix4(Hh);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let f=d,v=g;f<v;f++){let _=l.getX(f);Ka.fromBufferAttribute(u,_),Vh(Ka,_,c,s,t,e,this)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let f=d,v=g;f<v;f++)Ka.fromBufferAttribute(u,f),Vh(Ka,f,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vh(n,t,e,i,s,r,a){let o=gc.distanceSqToPoint(n);if(o<e){let c=new X;gc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends Nn{constructor(t=[],e=Hi,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends Nn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Nn{constructor(t,e,i=ui,s,r,a,o=Ke,c=Ke,l,h=yi,u=1){if(h!==yi&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends ki{constructor(t,e=ui,i=Hi,s,r,a=Ke,o=Ke,c,l=yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vi=class n extends $e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,g=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,s,a,2),f("x","z","y",1,-1,t,i,-e,s,a,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function f(v,_,m,S,R,w,D,C,p,T,O){let N=w/p,k=D/T,H=w/2,U=D/2,q=C/2,j=p+1,Q=T+1,Z=0,lt=0,rt=new X;for(let ht=0;ht<Q;ht++){let Et=ht*k-U;for(let Ft=0;Ft<j;Ft++){let Kt=Ft*N-H;rt[v]=Kt*S,rt[_]=Et*R,rt[m]=q,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[_]=0,rt[m]=C>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Ft/p),u.push(1-ht/T),Z+=1}}for(let ht=0;ht<T;ht++)for(let Et=0;Et<p;Et++){let Ft=d+Et+j*ht,Kt=d+Et+j*(ht+1),st=d+(Et+1)+j*(ht+1),Nt=d+(Et+1)+j*ht;c.push(Ft,Kt,Nt),c.push(Kt,st,Nt),lt+=6}o.addGroup(g,lt,O),g+=lt,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nn=class n extends $e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],g=[],f=0,v=[],_=i/2,m=0;S(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(g,2));function S(){let w=new X,D=new X,C=0,p=(e-t)/i;for(let T=0;T<=r;T++){let O=[],N=T/r,k=N*(e-t)+t;for(let H=0;H<=s;H++){let U=H/s,q=U*c+o,j=Math.sin(q),Q=Math.cos(q);D.x=k*j,D.y=-N*i+_,D.z=k*Q,u.push(D.x,D.y,D.z),w.set(j,p,Q).normalize(),d.push(w.x,w.y,w.z),g.push(U,1-N),O.push(f++)}v.push(O)}for(let T=0;T<s;T++)for(let O=0;O<r;O++){let N=v[O][T],k=v[O+1][T],H=v[O+1][T+1],U=v[O][T+1];(t>0||O!==0)&&(h.push(N,k,U),C+=3),(e>0||O!==r-1)&&(h.push(k,H,U),C+=3)}l.addGroup(m,C,0),m+=C}function R(w){let D=f,C=new qt,p=new X,T=0,O=w===!0?t:e,N=w===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,_*N,0),d.push(0,N,0),g.push(.5,.5),f++;let k=f;for(let H=0;H<=s;H++){let q=H/s*c+o,j=Math.cos(q),Q=Math.sin(q);p.x=O*Q,p.y=_*N,p.z=O*j,u.push(p.x,p.y,p.z),d.push(0,N,0),C.x=j*.5+.5,C.y=Q*.5*N+.5,g.push(C.x,C.y),f++}for(let H=0;H<s;H++){let U=D+H,q=k+H;w===!0?h.push(q,q+1,U):h.push(q+1,q,U),T+=3}l.addGroup(m,T,w===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class n extends nn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yo=class n extends $e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let R=new X,w=new X,D=new X;for(let C=0;C<e.length;C+=3)g(e[C+0],R),g(e[C+1],w),g(e[C+2],D),c(R,w,D,S)}function c(S,R,w,D){let C=D+1,p=[];for(let T=0;T<=C;T++){p[T]=[];let O=S.clone().lerp(w,T/C),N=R.clone().lerp(w,T/C),k=C-T;for(let H=0;H<=k;H++)H===0&&T===C?p[T][H]=O:p[T][H]=O.clone().lerp(N,H/k)}for(let T=0;T<C;T++)for(let O=0;O<2*(C-T)-1;O++){let N=Math.floor(O/2);O%2===0?(d(p[T][N+1]),d(p[T+1][N]),d(p[T][N])):(d(p[T][N+1]),d(p[T+1][N+1]),d(p[T+1][N]))}}function l(S){let R=new X;for(let w=0;w<r.length;w+=3)R.x=r[w+0],R.y=r[w+1],R.z=r[w+2],R.normalize().multiplyScalar(S),r[w+0]=R.x,r[w+1]=R.y,r[w+2]=R.z}function h(){let S=new X;for(let R=0;R<r.length;R+=3){S.x=r[R+0],S.y=r[R+1],S.z=r[R+2];let w=_(S)/2/Math.PI+.5,D=m(S)/Math.PI+.5;a.push(w,1-D)}f(),u()}function u(){for(let S=0;S<a.length;S+=6){let R=a[S+0],w=a[S+2],D=a[S+4],C=Math.max(R,w,D),p=Math.min(R,w,D);C>.9&&p<.1&&(R<.2&&(a[S+0]+=1),w<.2&&(a[S+2]+=1),D<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function g(S,R){let w=S*3;R.x=t[w+0],R.y=t[w+1],R.z=t[w+2]}function f(){let S=new X,R=new X,w=new X,D=new X,C=new qt,p=new qt,T=new qt;for(let O=0,N=0;O<r.length;O+=9,N+=6){S.set(r[O+0],r[O+1],r[O+2]),R.set(r[O+3],r[O+4],r[O+5]),w.set(r[O+6],r[O+7],r[O+8]),C.set(a[N+0],a[N+1]),p.set(a[N+2],a[N+3]),T.set(a[N+4],a[N+5]),D.copy(S).add(R).add(w).divideScalar(3);let k=_(D);v(C,N+0,S,k),v(p,N+2,R,k),v(T,N+4,w,k)}}function v(S,R,w,D){D<0&&S.x===1&&(a[R]=S.x-1),w.x===0&&w.z===0&&(a[R]=D/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var vo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,g=(a-h)/d;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new qt:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],a=[],o=new X,c=new Re;for(let g=0;g<=t;g++){let f=g/t;s[g]=this.getTangentAt(f,new X)}r[0]=new X,a[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ve(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(c.makeRotationAxis(o,f))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(ve(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],g*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function If(n,t){let e=1-n;return e*e*t}function Lf(n,t){return 2*(1-n)*n*t}function Df(n,t){return n*n*t}function hc(n,t,e,i){return If(n,t)+Lf(n,e)+Df(n,i)}var Jr=class extends vo{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(hc(t,s.x,r.x,a.x),hc(t,s.y,r.y,a.y),hc(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};function Nf(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Hu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=zf(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,u=c;for(let d=e;d<s;d+=e){let g=n[d],f=n[d+1];g<o&&(o=g),f<c&&(c=f),g>h&&(h=g),f>u&&(u=f)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Kr(r,a,e,o,c,l,0),a}function Hu(n,t,e,i,s){let r;if(s===Kf(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Wh(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Wh(a/i|0,n[a],n[a+1],r);return r&&ur(r,r.next)&&(jr(r),r=r.next),r}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ur(e,e.next)||Je(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Kr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Wf(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ff(n,i,s,r):Uf(n)){t.push(c.i,n.i,l.i),jr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Of(As(n),t),Kr(n,t,e,i,s,r,2)):a===2&&Bf(n,t,e,i,s,r):Kr(As(n),t,e,i,s,r,1);break}}}function Uf(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),g=Math.max(o,c,l),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=g&&Fr(s,o,r,c,a,l,f.x,f.y)&&Je(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Ff(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Je(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,g=Math.min(o,c,l),f=Math.min(h,u,d),v=Math.max(o,c,l),_=Math.max(h,u,d),m=_c(g,f,t,e,i),S=_c(v,_,t,e,i),R=n.prevZ,w=n.nextZ;for(;R&&R.z>=m&&w&&w.z<=S;){if(R.x>=g&&R.x<=v&&R.y>=f&&R.y<=_&&R!==s&&R!==a&&Fr(o,h,c,u,l,d,R.x,R.y)&&Je(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=g&&w.x<=v&&w.y>=f&&w.y<=_&&w!==s&&w!==a&&Fr(o,h,c,u,l,d,w.x,w.y)&&Je(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=m;){if(R.x>=g&&R.x<=v&&R.y>=f&&R.y<=_&&R!==s&&R!==a&&Fr(o,h,c,u,l,d,R.x,R.y)&&Je(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=S;){if(w.x>=g&&w.x<=v&&w.y>=f&&w.y<=_&&w!==s&&w!==a&&Fr(o,h,c,u,l,d,w.x,w.y)&&Je(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Of(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ur(i,s)&&Wu(i,e,e.next,s)&&$r(i,s)&&$r(s,i)&&(t.push(i.i,e.i,s.i),jr(e),jr(e.next),e=n=s),e=e.next}while(e!==n);return As(e)}function Bf(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yf(a,o)){let c=Xu(a,o);a=As(a,a.next),c=As(c,c.next),Kr(a,t,e,i,s,r,0),Kr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function zf(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Hu(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(qf(l))}s.sort(kf);for(let r=0;r<s.length;r++)e=Gf(s[r],e);return e}function kf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Gf(n,t){let e=Hf(n,t);if(!e)return t;let i=Xu(e,n);return As(i,i.next),As(e,e.next)}function Hf(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ur(n,e))return e;do{if(ur(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Vu(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);$r(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Vf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Vf(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function Wf(n,t,e,i){let s=n;do s.z===0&&(s.z=_c(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xf(s)}function Xf(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function _c(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vu(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Fr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Vu(n,t,e,i,s,r,a,o)}function Yf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zf(n,t)&&($r(n,t)&&$r(t,n)&&Jf(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||ur(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ur(n,t){return n.x===t.x&&n.y===t.y}function Wu(n,t,e,i){let s=ja(Je(n,t,e)),r=ja(Je(n,t,i)),a=ja(Je(e,i,n)),o=ja(Je(e,i,t));return!!(s!==r&&a!==o||s===0&&$a(n,e,t)||r===0&&$a(n,i,t)||a===0&&$a(e,n,i)||o===0&&$a(e,t,i))}function $a(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ja(n){return n>0?1:n<0?-1:0}function Zf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $r(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function Jf(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xu(n,t){let e=xc(n.i,n.x,n.y),i=xc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wh(n,t,e,i){let s=xc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kf(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var yc=class{static triangulate(t,e,i=2){return Nf(t,e,i)}},On=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xh(t),qh(i,t);let a=t.length;e.forEach(Xh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,qh(i,e[c]);let o=yc.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Xh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rs=class n extends yo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var es=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,g=[],f=[],v=[],_=[];for(let m=0;m<h;m++){let S=m*d-a;for(let R=0;R<l;R++){let w=R*u-r;f.push(w,-S,0),v.push(0,0,1),_.push(R/o),_.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){let R=S+l*m,w=S+l*(m+1),D=S+1+l*(m+1),C=S+1+l*m;g.push(R,w,C),g.push(w,D,C)}this.setIndex(g),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mi=class n extends $e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new X,d=new X,g=[],f=[],v=[],_=[];for(let m=0;m<=i;m++){let S=[],R=m/i,w=a+R*o,D=t*Math.cos(w),C=Math.sqrt(t*t-D*D),p=0;m===0&&a===0?p=.5/e:m===i&&c===Math.PI&&(p=-.5/e);for(let T=0;T<=e;T++){let O=T/e,N=s+O*r;u.x=-C*Math.cos(N),u.y=D,u.z=C*Math.sin(N),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),_.push(O+p,1-R),S.push(l++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let R=h[m][S+1],w=h[m][S],D=h[m+1][S],C=h[m+1][S+1];(m!==0||a>0)&&g.push(R,w,C),(m!==i-1||c<Math.PI)&&g.push(w,D,C)}this.setIndex(g),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ns=class n extends $e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new X,g=new X,f=new X;for(let v=0;v<=i;v++){let _=a+v/i*o;for(let m=0;m<=s;m++){let S=m/s*r;g.x=(t+e*Math.cos(_))*Math.cos(S),g.y=(t+e*Math.cos(_))*Math.sin(S),g.z=e*Math.sin(_),l.push(g.x,g.y,g.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),f.subVectors(g,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let _=1;_<=s;_++){let m=(s+1)*v+_-1,S=(s+1)*(v-1)+_-1,R=(s+1)*(v-1)+_,w=(s+1)*v+_;c.push(m,S,w),c.push(S,R,w)}this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Us(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Yh(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Us(n[e]);for(let s in i)t[s]=i[s]}return t}function Yh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $f(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $c(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var qu={clone:Us,merge:bn},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new he().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mo=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dr=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-i;break;case mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:a=t,c=2*i-e;break;case mc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,f=(i-e)/(s-e),v=f*f,_=v*f,m=-d*_+2*d*v-d*f,S=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*f+1,R=(-1-g)*_+(1.5+g)*v+.5*f,w=g*_-g*v;for(let D=0;D!==o;++D)r[D]=m*a[h+D]+S*a[l+D]+R*a[c+D]+w*a[u+D];return r}},Eo=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},wo=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(s-e),v=1-f;for(let _=0;_!==o;++_)r[_]=a[l+_]*v+a[c+_]*f;return r}let d=o*2,g=t-1;for(let f=0;f!==o;++f){let v=a[l+f],_=a[c+f],m=g*d+f*2,S=u[m],R=u[m+1],w=t*d+f*2,D=h[w],C=h[w+1],p=ep(i,e,S,D,s);r[f]=Yu(p,v,R,C,_)}return r}};function Yu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function tp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ep(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Yu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=tp(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qa(t.settings)&&(i.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qa(this.settings)&&(Zh(this.settings.inTangents,t),Zh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qa(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){re("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){re("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Zd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){re("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,g=u+i;for(let f=0;f!==i;++f){let v=e[u+f];if(v!==e[d+f]||v!==e[g+f]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let g=0;g!==i;++g)e[d+g]=e[u+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Jh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=po;var ss=class extends Yn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=zr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Ao.prototype.ValueTypeName="color";var Ro=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Ro.prototype.ValueTypeName="number";var Co=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qr=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Yn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=zr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Po.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let g=l[u],f=l[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zu=new Io,Lo=class{constructor(t){this.manager=t!==void 0?t:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ea=class extends ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uc=new Re,Kh=new X,$h=new X,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new X,eo=new Dn,gi=new X,na=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(to,eo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new X,jh=new qt,Qh=new qt,In=class extends na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Qh),e.subVectors(Qh,jh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ia=class extends na{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends Do{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,Qs=1,pr=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new In(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new In(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new In(js,Qs,t,e);o.layers=this.layers,this.add(o);let c=new In(js,Qs,t,e);c.layers=this.layers,this.add(c);let l=new In(js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,g),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},No=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",np=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",ip="[^"+jc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),rp=/(WCOD+)?/.source.replace("WCOD",ip),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),lp=new RegExp("^"+sp+rp+ap+op+"$"),cp=["material","materials","bones","map"],no=["__proto__","constructor","prototype"],Mc=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(no.includes(i)||no.includes(e.objectIndex)||no.includes(s)||no.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;re("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Mc;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sx=new Float32Array(1);var tu=new Re,sa=class{constructor(t,e,i=0,s=1/0){this.ray=new ji(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(t,e=!0,i=[]){return Sc(t,this,i,e),i.sort(eu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sc(t[s],this,i,e);return i.sort(eu),i}};function eu(n,t){return n.distance-t.distance}function Sc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Sc(r[a],t,e,!0)}}var Gi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ra=class extends ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function th(n,t,e,i){let s=hp(i);switch(e){case Hc:return n*t;case zo:return n*t/s.components*s.byteLength;case ko:return n*t/s.components*s.byteLength;case hs:return n*t*2/s.components*s.byteLength;case Go:return n*t*2/s.components*s.byteLength;case Vc:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case Ho:return n*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(n,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(n,8)*Math.max(t,8)/2;case Yo:case Zo:case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case fa:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gl:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pa:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(n){switch(n){case Bn:case Bc:return{byteLength:1,components:1};case _r:case zc:case di:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case ui:case Fo:case _n:return{byteLength:4,components:1};case kc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _p(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,h,u),c.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let g=0;for(let f=1;f<d.length;f++){let v=d[g],_=d[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++g,d[g]=_)}d.length=g+1;for(let f=0,v=d.length;f<v;f++){let _=d[f];n.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,G0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:xp,alphahash_pars_fragment:yp,alphamap_fragment:vp,alphamap_pars_fragment:Mp,alphatest_fragment:Sp,alphatest_pars_fragment:bp,aomap_fragment:Ep,aomap_pars_fragment:wp,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Gp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:$p,envmap_pars_vertex:jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:_m,lights_fragment_end:xm,lightprobes_pars_fragment:ym,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:Em,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:$m,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:a0,specularmap_fragment:o0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:_0,background_frag:x0,backgroundCube_vert:y0,backgroundCube_frag:v0,cube_vert:M0,cube_frag:S0,depth_vert:b0,depth_frag:E0,distance_vert:w0,distance_frag:T0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:P0,meshbasic_vert:I0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:N0,meshmatcap_vert:U0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:k0,meshphysical_vert:G0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:W0,points_vert:X0,points_frag:q0,shadow_vert:Y0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:K0},xa=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Ps});r.uniforms.tEquirect.value=e;let a=new gn(s,r),o=e.minFilter;return e.minFilter===Ds&&(e.minFilter=Ln),new pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new gn(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ju(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(n,t,e){return new xa(n,{minFilter:Ds,generateMipmaps:t,type:di,colorSpace:kr,depthBuffer:e})}function vr(n,t,e){return new ni({name:n,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:Un,blending:Ps,depthTest:!1,depthWrite:!1})}function Ju(n){return vr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(n){return vr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $0=256,$u=256,j0=512,ih=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ma(6/r),16),$0),o=Math.min(2*a,$u),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=El(a,!1,!1),i.texture.minFilter=Ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ma(s),$u),j0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q0(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:bn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:bn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:bn([kt.points,kt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:bn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:bn([kt.common,kt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:bn([kt.sprite,kt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:bn([kt.common,kt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:bn([kt.lights,kt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Ml={r:0,b:0,g:0},tg=new Re,_d=new he;_d.set(-1,0,0,0,1,0,0,0,1);function eg(n,t,e,i,s,r){let a=new ge(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,g=new WeakMap,f=null;function v(D){let C=D.isScene===!0?D.background:null;if(C&&C.isTexture){let p=C.mapping;(p===Hi||p===cs||p===oa||p===la)&&D.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=_(D):C=t.get(C)}return C}function _(D){let C=D.background,p=g.get(D);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(D,p));let T=D.backgroundBlurriness;if(p.texture!==C||p.version!==C.pmremVersion||p.blurriness!==T){let O=C.image;if(!(O&&(C.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;f===null&&(f=new ih(n)),p.renderTarget=f.fromTexture(C,T,p.renderTarget),p.texture!==C&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),C.addEventListener("dispose",p.onTextureDispose),p.texture=C),p.version=C.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function m(D){let C=!1,p=v(D);p===null?R(a,o):p&&p.isColor&&(R(p,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(D,C){let p=v(C);p&&p.isCubeTexture?(l===void 0&&(l=new gn(new vi(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Us(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(C.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_d),l.material.toneMapped=we.getTransfer(p.colorSpace)!==Ue,(h!==p||u!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new gn(new es(2,2),new ni({name:"BackgroundMaterial",uniforms:Us(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=we.getTransfer(p.colorSpace)!==Ue,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=n.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function R(D,C){D.getRGB(Ml,$c(n)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,C,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(D,C=1){a.set(D),o=C,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,R(a,o)},render:m,addToRenderList:S,dispose:w}}function ng(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(k,H,U,q,j){let Q=!1,Z=u(k,q,U,H);r!==Z&&(r=Z,l(r.object)),Q=g(k,q,U,j),Q&&f(k,q,U,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,w(k,H,U,q),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function u(k,H,U,q){let j=q.wireframe===!0,Q=i[H.id];Q===void 0&&(Q={},i[H.id]=Q);let Z=k.isInstancedMesh===!0?k.id:0,lt=Q[Z];lt===void 0&&(lt={},Q[Z]=lt);let rt=lt[U.id];rt===void 0&&(rt={},lt[U.id]=rt);let ht=rt[j];return ht===void 0&&(ht=d(c()),rt[j]=ht),ht}function d(k){let H=[],U=[],q=[];for(let j=0;j<e;j++)H[j]=0,U[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:U,attributeDivisors:q,object:k,attributes:{},index:null}}function g(k,H,U,q){let j=r.attributes,Q=H.attributes,Z=0,lt=U.getAttributes();for(let rt in lt)if(lt[rt].location>=0){let Et=j[rt],Ft=Q[rt];if(Ft===void 0&&(rt==="instanceMatrix"&&k.instanceMatrix&&(Ft=k.instanceMatrix),rt==="instanceColor"&&k.instanceColor&&(Ft=k.instanceColor)),Et===void 0||Et.attribute!==Ft||Ft&&Et.data!==Ft.data)return!0;Z++}return r.attributesNum!==Z||r.index!==q}function f(k,H,U,q){let j={},Q=H.attributes,Z=0,lt=U.getAttributes();for(let rt in lt)if(lt[rt].location>=0){let Et=Q[rt];Et===void 0&&(rt==="instanceMatrix"&&k.instanceMatrix&&(Et=k.instanceMatrix),rt==="instanceColor"&&k.instanceColor&&(Et=k.instanceColor));let Ft={};Ft.attribute=Et,Et&&Et.data&&(Ft.data=Et.data),j[rt]=Ft,Z++}r.attributes=j,r.attributesNum=Z,r.index=q}function v(){let k=r.newAttributes;for(let H=0,U=k.length;H<U;H++)k[H]=0}function _(k){m(k,0)}function m(k,H){let U=r.newAttributes,q=r.enabledAttributes,j=r.attributeDivisors;U[k]=1,q[k]===0&&(n.enableVertexAttribArray(k),q[k]=1),j[k]!==H&&(n.vertexAttribDivisor(k,H),j[k]=H)}function S(){let k=r.newAttributes,H=r.enabledAttributes;for(let U=0,q=H.length;U<q;U++)H[U]!==k[U]&&(n.disableVertexAttribArray(U),H[U]=0)}function R(k,H,U,q,j,Q,Z){Z===!0?n.vertexAttribIPointer(k,H,U,j,Q):n.vertexAttribPointer(k,H,U,q,j,Q)}function w(k,H,U,q){v();let j=q.attributes,Q=U.getAttributes(),Z=H.defaultAttributeValues;for(let lt in Q){let rt=Q[lt];if(rt.location>=0){let ht=j[lt];if(ht===void 0&&(lt==="instanceMatrix"&&k.instanceMatrix&&(ht=k.instanceMatrix),lt==="instanceColor"&&k.instanceColor&&(ht=k.instanceColor)),ht!==void 0){let Et=ht.normalized,Ft=ht.itemSize,Kt=t.get(ht);if(Kt===void 0)continue;let st=Kt.buffer,Nt=Kt.type,Xt=Kt.bytesPerElement,Qt=Nt===n.INT||Nt===n.UNSIGNED_INT||ht.gpuType===Fo;if(ht.isInterleavedBufferAttribute){let Ot=ht.data,ue=Ot.isInterleavedBuffer===!0?Ot.stride:Ot.itemSize,Le=ht.offset;if(Ot.isInstancedInterleavedBuffer||Ot.isInstancedBufferAttribute){for(let Zt=0;Zt<rt.locationSize;Zt++)m(rt.location+Zt,Ot.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let Zt=0;Zt<rt.locationSize;Zt++)_(rt.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Zt=0;Zt<rt.locationSize;Zt++)R(rt.location+Zt,Ft/rt.locationSize,Nt,Et,ue*Xt,(Le+Ft/rt.locationSize*Zt)*Xt,Qt)}else{if(ht.isInstancedBufferAttribute){for(let Ot=0;Ot<rt.locationSize;Ot++)m(rt.location+Ot,ht.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ot=0;Ot<rt.locationSize;Ot++)_(rt.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Ot=0;Ot<rt.locationSize;Ot++)R(rt.location+Ot,Ft/rt.locationSize,Nt,Et,Ft*Xt,Ft/rt.locationSize*Ot*Xt,Qt)}}else if(Z!==void 0){let Et=Z[lt];if(Et!==void 0)switch(Et.length){case 2:n.vertexAttrib2fv(rt.location,Et);break;case 3:n.vertexAttrib3fv(rt.location,Et);break;case 4:n.vertexAttrib4fv(rt.location,Et);break;default:n.vertexAttrib1fv(rt.location,Et)}}}}S()}function D(){O();for(let k in i){let H=i[k];for(let U in H){let q=H[U];for(let j in q){let Q=q[j];for(let Z in Q)h(Q[Z].object),delete Q[Z];delete q[j]}}delete i[k]}}function C(k){if(i[k.id]===void 0)return;let H=i[k.id];for(let U in H){let q=H[U];for(let j in q){let Q=q[j];for(let Z in Q)h(Q[Z].object),delete Q[Z];delete q[j]}}delete i[k.id]}function p(k){for(let H in i){let U=i[H];for(let q in U){let j=U[q];if(j[k.id]===void 0)continue;let Q=j[k.id];for(let Z in Q)h(Q[Z].object),delete Q[Z];delete j[k.id]}}}function T(k){for(let H in i){let U=i[H],q=k.isInstancedMesh===!0?k.id:0,j=U[q];if(j!==void 0){for(let Q in j){let Z=j[Q];for(let lt in Z)h(Z[lt].object),delete Z[lt];delete j[Q]}delete U[q],Object.keys(U).length===0&&delete i[H]}}}function O(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:_,disableUnusedAttributes:S}}function ig(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let g=0;g<h;g++)d+=l[g];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Zn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let T=p===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Bn&&p!==_n&&!T&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ae("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:w,maxSamples:D,samples:C}}function rg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Wn,o=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,g){let f=u.clippingPlanes,v=u.clipIntersection,_=u.clipShadows,m=n.get(u);if(!s||f===null||f.length===0||r&&!_)r?h(null):l();else{let S=r?0:i,R=S*4,w=m.clippingState||null;c.value=w,w=h(f,d,R,g);for(let D=0;D!==R;++D)w[D]=e[D];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,g,f){let v=u!==null?u.length:0,_=null;if(v!==0){if(_=c.value,f!==!0||_===null){let m=g+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(_===null||_.length<m)&&(_=new Float32Array(m));for(let R=0,w=g;R!==v;++R,w+=4)a.copy(u[R]).applyMatrix4(S,o),a.normal.toArray(_,w),_[w+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}var ju=256,ag=3,og=20,xd=256,yd=16,lg=3,cg=new X,hg=new ge,wl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=cg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,f=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(hg));let _=new pr(i,s,h);return _.position.copy(o),_.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,ma(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===cs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=El(t,!1,!1),i=Math.log2(t)-ag;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=El(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ug(),this._integrationMaterial=dg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-lg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ug(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function dg(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function fg(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function pg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===oa||g===la)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new xa(f.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,f=g===oa||g===la,v=g===Hi||g===cs;if(f||v){let _=e.get(d),m=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new wl(n)),_=f?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let S=d.image;return f&&S&&S.height>0||v&&S&&c(S)?(i===null&&(i=new wl(n)),_=f?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function o(d,g){return g===oa?d.mapping=Hi:g===la&&(d.mapping=cs),d}function c(d){let g=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&g++;return g===f}function l(d){let g=d.target;g.removeEventListener("dispose",l);let f=t.get(g);f!==void 0&&(t.delete(g),f.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let f=e.get(g);f!==void 0&&(e.delete(g),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function mg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xi("WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let _ in v)t.update(v[_],n.ARRAY_BUFFER)}function u(f){let v=f.index,_=f.attributes.position,m=0;if(_===void 0)return;let S=v!==null?v.count:_.count-1,R=_.count>=65535?hr:cr,w=new R(Math.ceil(S/3)*6,1),D=w.array;if(v!==null){let p=v.array;m=v.version;for(let T=0,O=0;T<S;T+=3){let N=p[T+0],k=p[T+1],H=p[T+2];D[O++]=N,D[O++]=k,D[O++]=k,D[O++]=H,D[O++]=H,D[O++]=N}}else{m=_.version;for(let p=0,T=0;p<S;p+=3){let O=p+0,N=p+1,k=p+2;D[T++]=O,D[T++]=N,D[T++]=N,D[T++]=k,D[T++]=k,D[T++]=O}}w.version=m;let C=r.get(f);C&&t.remove(C),r.set(f,w)}function d(f){let v=r.get(f);if(v){let _=f.index;_!==null&&v.version<_.version&&u(f)}else u(f);return r.get(f)}function g(){for(let f in s){let v=s[f].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:g}}function _g(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*a,g),e.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let v=0;for(let _=0;_<g;_++)v+=d[_];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function xg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yg(n,t,e){let i=new WeakMap,s=new Ge;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let O=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],R=0;g===!0&&(R=1),f===!0&&(R=2),v===!0&&(R=3);let w=o.attributes.position.count*R,D=1;w>t.maxTextureSize&&(D=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let C=new Float32Array(w*D*4*u),p=new Vr(C,w,D,u);p.type=_n,p.needsUpdate=!0;let T=R*4;for(let N=0;N<u;N++){let k=_[N],H=m[N],U=S[N],q=w*D*4*N;for(let j=0;j<k.count;j++){let Q=j*T;g===!0&&(s.fromBufferAttribute(k,j),C[q+Q+0]=s.x,C[q+Q+1]=s.y,C[q+Q+2]=s.z,C[q+Q+3]=0),f===!0&&(s.fromBufferAttribute(H,j),C[q+Q+4]=s.x,C[q+Q+5]=s.y,C[q+Q+6]=s.z,C[q+Q+7]=0),v===!0&&(s.fromBufferAttribute(U,j),C[q+Q+8]=s.x,C[q+Q+9]=s.y,C[q+Q+10]=s.z,C[q+Q+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new qt(w,D)},i.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];let f=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Mg={[Pc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function Sg(n,t,e,i,s,r){let a=new Xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new $e;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let u=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gn(h,u),g=new ia(-1,1,1,-1,0,1),f=null,v=null,_=!1,m,S=null,R=[],w=!1,D=performance.now();this.setSize=function(C,p){a.setSize(C,p),o!==null&&o.setSize(C,p),c!==null&&c.setSize(C,p);for(let T=0;T<R.length;T++){let O=R[T];O.setSize&&O.setSize(C,p)}},this.setEffects=function(C){R=C,w=R.length>0&&R[0].isRenderPass===!0;let p=a.width,T=a.height;R.length>0&&o===null&&(o=new Xn(p,T,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new Xn(p,T,{type:di,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&R.some(N=>N.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&l===null&&(l=new ki(p,T),r===!0&&(l.format=Ei,l.type=Ns)),a.dispose(),a.depthTexture=O?l:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let N=0;N<R.length;N++){let k=R[N];k.setSize&&k.setSize(p,T),O&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(C,p){if(_||C.toneMapping===bi&&R.length===0)return!1;if(S=p,p!==null){let T=p.width,O=p.height;(a.width!==T||a.height!==O)&&this.setSize(T,O)}return w===!1&&C.setRenderTarget(a),m=C.toneMapping,C.toneMapping=bi,!0},this.hasRenderPass=function(){return w},this.end=function(C){C.toneMapping=m,_=!0;let p=performance.now(),T=(p-D)/1e3;D=p;let O=a,N=o;for(let k=0;k<R.length;k++){let H=R[k];H.enabled!==!1&&(H.render(C,N,O,T),H.needsSwap!==!1&&(O=N,N=N===o?c:o))}if(f!==C.outputColorSpace||v!==C.toneMapping){f=C.outputColorSpace,v=C.toneMapping,u.defines={},we.getTransfer(f)===Ue&&(u.defines.SRGB_TRANSFER="");let k=Mg[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,C.setRenderTarget(S),C.render(d,g),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var vd=new Nn,Md=new ki(1,1),Sd=new Yr(1),bd=new Vr,Ed=new _o,wd=new qr,Qu=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Al(n,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function Ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),un(e,i)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;nd.set(i),n.uniformMatrix3fv(this.addr,!1,nd),un(e,i)}}function Cg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;ed.set(i),n.uniformMatrix4fv(this.addr,!1,ed),un(e,i)}}function Pg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function Lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function Rl(n){return n.version===0&&(n.compareFunction=qc,n.needsUpdate=!0),n}function Bg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rl(Md):r=vd,e.setTexture2D(t||r,s)}function zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ed,s)}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rl(Sd):r=wd,e.setTextureCube(t||r,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bd,s)}function Hg(n){switch(n){case 5126:return bg;case 35664:return Eg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Vg(n,t){n.uniform1fv(this.addr,t)}function Wg(n,t){let e=Mr(t,this.size,2);n.uniform2fv(this.addr,e)}function Xg(n,t){let e=Mr(t,this.size,3);n.uniform3fv(this.addr,e)}function qg(n,t){let e=Mr(t,this.size,4);n.uniform4fv(this.addr,e)}function Yg(n,t){let e=Mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zg(n,t){let e=Mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jg(n,t){let e=Mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kg(n,t){n.uniform1iv(this.addr,t)}function $g(n,t){n.uniform2iv(this.addr,t)}function jg(n,t){n.uniform3iv(this.addr,t)}function Qg(n,t){n.uniform4iv(this.addr,t)}function t_(n,t){n.uniform1uiv(this.addr,t)}function e_(n,t){n.uniform2uiv(this.addr,t)}function n_(n,t){n.uniform3uiv(this.addr,t)}function i_(n,t){n.uniform4uiv(this.addr,t)}function s_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rl(Md):a=vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function r_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function a_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rl(Sd):a=wd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function o_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bd,r[a])}function l_(n){switch(n){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return $g;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}var sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l_(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function sd(n,t){n.seq.push(t),n.map[t.id]=t}function c_(n,t,e){let i=n.name,s=i.length;for(eh.lastIndex=0;;){let r=eh.exec(i),a=eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sd(e,l===void 0?new sh(o,n,t):new rh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ah(o),sd(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);c_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function rd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var h_=37297,u_=0;function d_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ad=new he;function f_(n){we._getMatrix(ad,we.workingColorSpace,n);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Gr:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d_(n.getShaderSource(t),o)}else return r}function p_(n,t){let e=f_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m_={[Pc]:"Linear",[Ic]:"Reinhard",[Lc]:"Cineon",[aa]:"ACESFilmic",[Nc]:"AgX",[Uc]:"Neutral",[Dc]:"Custom"};function g_(n,t){let e=m_[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new X;function __(){we.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function v_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function _a(n){return n!==""}function ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(n){return n.replace(M_,S_)}function S_(n,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(n){return n.replace(b_,E_)}function E_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var w_={[Cs]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function T_(n){return w_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A_={[cs]:"ENVMAP_MODE_REFRACTION"};function R_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function P_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C_[n.combine]||"ENVMAP_BLENDING_NONE"}function I_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=T_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R_(e),u=P_(e),d=x_(e),g=y_(r),f=s.createProgram(),v,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),_.length>0&&(_+=`
`)):(v=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),_=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Se.tonemapping_pars_fragment:"",e.toneMapping!==bi?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,p_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=oh(a),a=ld(a,e),a=cd(a,e),o=oh(o),o=ld(o,e),o=cd(o,e),a=hd(a),o=hd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=m+v+a,R=m+_+o,w=rd(s,s.VERTEX_SHADER,S),D=rd(s,s.FRAGMENT_SHADER,R);s.attachShader(f,w),s.attachShader(f,D),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function C(N){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(f)||"",H=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(D)||"",q=k.trim(),j=H.trim(),Q=U.trim(),Z=!0,lt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,w,D);else{let rt=od(s,w,"vertex"),ht=od(s,D,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+rt+`
`+ht)}else q!==""?ae("WebGLProgram: Program Info Log:",q):(j===""||Q==="")&&(lt=!1);lt&&(N.diagnostics={runnable:Z,programLog:q,vertexShader:{log:j,prefix:v},fragmentShader:{log:Q,prefix:_}})}s.deleteShader(w),s.deleteShader(D),p=new yr(s,f),T=v_(s,f)}let p;this.getUniforms=function(){return p===void 0&&C(this),p};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(f,h_)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=D,this}var L_=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ch(t),e.set(t,i)),i}},ch=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(n){return n===hs||n===fa||n===pa}function N_(n,t,e,i,s,r){let a=new or,o=new lh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}function f(p,T,O,N,k,H){let U=N.fog,q=k.geometry,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?N.environment:null,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Z=t.get(p.envMap||j,Q),lt=d[p.type],rt=i.precision;p.precision!==null&&(rt=i.getMaxPrecision(p.precision),rt!==p.precision&&ae("WebGLProgram.getParameters:",p.precision,"not supported, using",rt,"instead."));let ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=ht!==void 0?ht.length:0,Ft=0;q.morphAttributes.position!==void 0&&(Ft=1),q.morphAttributes.normal!==void 0&&(Ft=2),q.morphAttributes.color!==void 0&&(Ft=3);let Kt,st,Nt,Xt;if(lt){let bt=Ti[lt];Kt=bt.vertexShader,st=bt.fragmentShader}else{Kt=p.vertexShader,st=p.fragmentShader;let bt=o.getVertexShaderStage(p),fe=o.getFragmentShaderStage(p);o.update(p,bt,fe),Nt=bt.id,Xt=fe.id}let Qt=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),ue=k.isInstancedMesh===!0,Le=k.isBatchedMesh===!0,Zt=!!p.map,Te=!!p.matcap,He=!!Z,_e=He&&Z.isPMREMTexture===!0,We=!!p.aoMap,De=!!p.lightMap,sn=!!p.bumpMap&&p.wireframe===!1,ee=!!p.normalMap,wn=!!p.displacementMap,qe=!!p.emissiveMap,xn=!!p.metalnessMap,Tn=!!p.roughnessMap,fn=p.anisotropy>0,V=p.clearcoat>0,An=p.diffuseRoughness>0,Oe=p.dispersion>0,ze=p.retroreflectivity>0,Ct=p.iridescence>0,ne=p.sheen>0,te=p.transmission>0,oe=fn&&!!p.anisotropyMap,L=V&&!!p.clearcoatMap,M=V&&!!p.clearcoatNormalMap,K=V&&!!p.clearcoatRoughnessMap,pt=An&&!!p.diffuseRoughnessMap,dt=Ct&&!!p.iridescenceMap,wt=Ct&&!!p.iridescenceThicknessMap,Pt=ne&&!!p.sheenColorMap,ot=ne&&!!p.sheenRoughnessMap,ct=!!p.specularMap,At=!!p.specularColorMap,Vt=!!p.specularIntensityMap,B=te&&!!p.transmissionMap,it=te&&!!p.thicknessMap,_t=!!p.gradientMap,mt=!!p.alphaMap,Tt=p.alphaTest>0,Ut=!!p.alphaHash,ie=!!p.extensions,xt=bi;p.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(xt=n.toneMapping);let de=_e?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,It={shaderID:lt,shaderType:p.type,shaderName:p.name,vertexShader:Kt,fragmentShader:st,defines:p.defines,customVertexShaderID:Nt,customFragmentShaderID:Xt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:rt,batching:Le,batchingColor:Le&&k._colorsTexture!==null,instancing:ue,instancingColor:ue&&k.instanceColor!==null,instancingMorph:ue&&k.morphTexture!==null,outputColorSpace:Qt===null?n.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Zt,matcap:Te,envMap:He,envMapMode:He&&Z.mapping,envMapPMREM:_e,envMapMaxLod:_e?de.length-1:null,envMapSize:_e?de[0].width:null,aoMap:We,lightMap:De,bumpMap:sn,normalMap:ee,displacementMap:wn,emissiveMap:qe,normalMapObjectSpace:ee&&p.normalMapType===Au,normalMapTangentSpace:ee&&p.normalMapType===yl,packedNormalMap:ee&&p.normalMapType===yl&&D_(p.normalMap.format),metalnessMap:xn,roughnessMap:Tn,anisotropy:fn,anisotropyMap:oe,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:An,diffuseRoughnessMap:pt,dispersion:Oe,retroreflection:ze,iridescence:Ct,iridescenceMap:dt,iridescenceThicknessMap:wt,sheen:ne,sheenColorMap:Pt,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:At,specularIntensityMap:Vt,transmission:te,transmissionMap:B,thicknessMap:it,gradientMap:_t,opaque:p.transparent===!1&&p.blending===gr&&p.alphaToCoverage===!1,alphaMap:mt,alphaTest:Tt,alphaHash:Ut,combine:p.combine,mapUv:Zt&&g(p.map.channel),aoMapUv:We&&g(p.aoMap.channel),lightMapUv:De&&g(p.lightMap.channel),bumpMapUv:sn&&g(p.bumpMap.channel),normalMapUv:ee&&g(p.normalMap.channel),displacementMapUv:wn&&g(p.displacementMap.channel),emissiveMapUv:qe&&g(p.emissiveMap.channel),metalnessMapUv:xn&&g(p.metalnessMap.channel),roughnessMapUv:Tn&&g(p.roughnessMap.channel),anisotropyMapUv:oe&&g(p.anisotropyMap.channel),clearcoatMapUv:L&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(p.sheenRoughnessMap.channel),specularMapUv:ct&&g(p.specularMap.channel),specularColorMapUv:At&&g(p.specularColorMap.channel),specularIntensityMapUv:Vt&&g(p.specularIntensityMap.channel),transmissionMapUv:B&&g(p.transmissionMap.channel),thicknessMapUv:it&&g(p.thicknessMap.channel),alphaMapUv:mt&&g(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ee||fn),vertexNormals:!!q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Zt||mt),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||q.attributes.normal===void 0&&ee===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ot,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:Zt&&p.map.isVideoTexture===!0&&we.getTransfer(p.map.colorSpace)===Ue,decodeVideoTextureEmissive:qe&&p.emissiveMap.isVideoTexture===!0&&we.getTransfer(p.emissiveMap.colorSpace)===Ue,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Sn,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ie&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&p.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function v(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)T.push(O),T.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(_(T,p),m(T,p)),T.push(p.customProgramCacheKey),T.join()}function _(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function m(p,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let T=d[p.type],O;if(T){let N=Ti[T];O=qu.clone(N.uniforms)}else O=p.uniforms;return O}function R(p,T){let O=h.get(T);return O!==void 0?++O.usedTimes:(O=new I_(n,T,p,s),l.push(O),h.set(T,O)),O}function w(p){if(--p.usedTimes===0){let T=l.indexOf(p);l[T]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function D(p){o.remove(p)}function C(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:D,programs:l,dispose:C}}function U_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function dd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,f,v,_,m){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:g,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:_,group:m},n[t]=S):(S.id=d.id,S.object=d,S.geometry=g,S.material=f,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=_,S.group=m),t++,S}function c(d,g,f,v,_,m,S){S.reversedDepth===!0&&(_=-_);let R=o(d,g,f,v,_,m);f.transmission>0?i.push(R):f.transparent===!0?s.push(R):e.push(R)}function l(d,g,f,v,_,m){let S=o(d,g,f,v,_,m);f.transmission>0?i.unshift(S):f.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,g){e.length>1&&e.sort(d||F_),i.length>1&&i.sort(g||dd),s.length>1&&s.sort(g||dd)}function u(){for(let d=t,g=n.length;d<g;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function O_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new fd,n.set(i,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ge};break;case"SpotLight":e={position:new X,direction:new X,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var k_=0;function G_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function H_(n){let t=new B_,e=z_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Re,a=new Re;function o(l){let h=0,u=0,d=0,g=0,f=0,v=0,_=0,m=0,S=0,R=0,w=0,D=0,C=0,p=0,T=0,O=0;l.sort(G_);for(let k=0,H=l.length;k<H;k++){let U=l[k],q=U.color,j=U.intensity,Q=U.distance,Z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===hs?Z=U.shadow.map.texture:Z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=q.r*j,u+=q.g*j,d+=q.b*j;else if(U.isSunLight){let lt=t.get(U);if(lt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let rt=U.shadow,ht=e.get(U);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),i.sunShadow[f]=ht,i.sunShadowMap[f]=Z;let Et=rt.getViewportCount();for(let Ft=0;Ft<Et;Ft++)i.sunShadowMatrix[v+Ft]=rt.getMatrix(Ft),i.sunShadowCascade[v+Ft]=rt._cascadeData[Ft];v+=Et,f++}i.sun[g]=lt,g++}else if(U.isDirectionalLight){let lt=t.get(U);if(lt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let rt=U.shadow,ht=e.get(U);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,i.directionalShadow[_]=ht,i.directionalShadowMap[_]=Z,i.directionalShadowMatrix[_]=U.shadow.matrix,D++}i.directional[_]=lt,_++}else if(U.isSpotLight){let lt=t.get(U);lt.position.setFromMatrixPosition(U.matrixWorld),lt.color.copy(q).multiplyScalar(j),lt.distance=Q,lt.coneCos=Math.cos(U.angle),lt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),lt.decay=U.decay,i.spot[S]=lt;let rt=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,rt.updateMatrices(U),U.castShadow&&O++),i.spotLightMatrix[S]=rt.matrix,U.castShadow){let ht=e.get(U);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,i.spotShadow[S]=ht,i.spotShadowMap[S]=Z,p++}S++}else if(U.isRectAreaLight){let lt=t.get(U);lt.color.copy(q).multiplyScalar(j),lt.halfWidth.set(U.width*.5,0,0),lt.halfHeight.set(0,U.height*.5,0),i.rectArea[R]=lt,R++}else if(U.isPointLight){let lt=t.get(U);if(lt.color.copy(U.color).multiplyScalar(U.intensity),lt.distance=U.distance,lt.decay=U.decay,U.castShadow){let rt=U.shadow,ht=e.get(U);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,ht.shadowCameraNear=rt.camera.near,ht.shadowCameraFar=rt.camera.far,i.pointShadow[m]=ht,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=U.shadow.matrix,C++}i.point[m]=lt,m++}else if(U.isHemisphereLight){let lt=t.get(U);lt.skyColor.copy(U.color).multiplyScalar(j),lt.groundColor.copy(U.groundColor).multiplyScalar(j),i.hemi[w]=lt,w++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==g||N.directionalLength!==_||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==R||N.hemiLength!==w||N.numSunShadows!==f||N.numDirectionalShadows!==D||N.numPointShadows!==C||N.numSpotShadows!==p||N.numSpotMaps!==T)&&(i.sun.length=g,i.directional.length=_,i.spot.length=S,i.rectArea.length=R,i.point.length=m,i.hemi.length=w,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+T-O,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=O,N.sunLength=g,N.directionalLength=_,N.pointLength=m,N.spotLength=S,N.rectAreaLength=R,N.hemiLength=w,N.numSunShadows=f,N.numDirectionalShadows=D,N.numPointShadows=C,N.numSpotShadows=p,N.numSpotMaps=T,i.version=k_++)}function c(l,h){let u=0,d=0,g=0,f=0,v=0,_=0,m=h.matrixWorldInverse;for(let S=0,R=l.length;S<R;S++){let w=l[S];if(w.isSunLight){let D=i.sun[u];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let D=i.directional[d];D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),d++}else if(w.isSpotLight){let D=i.spot[f];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let D=i.rectArea[v];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let D=i.point[g];D.position.setFromMatrixPosition(w.matrixWorld),D.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let D=i.hemi[_];D.direction.setFromMatrixPosition(w.matrixWorld),D.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function pd(n){let t=new H_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function V_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pd(n),t.set(s,[o])):r>=a.length?(o=new pd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,q_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Y_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],md=new Re,ga=new X,nh=new X;function Z_(n,t,e){let i=new Qi,s=new qt,r=new qt,a=new Ge,o=new dr,c=new So,l={},h=e.maxTextureSize,u={[ls]:Un,[Un]:ls,[Sn]:Sn},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let f=new $e;f.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gn(f,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(C,p,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||C.length===0)return;this.type===su&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let O=n.getRenderTarget(),N=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ps),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=m!==this.type;U&&p.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(j=>j.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,j=C.length;q<j;q++){let Q=C[q],Z=Q.shadow;if(Z===void 0){ae("WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let lt=Z.getFrameExtents();s.multiply(lt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,Z.mapSize.y=r.y));let rt=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=rt,Z.map===null||U===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===mr){if(Q.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Xn(s.x,s.y,{format:hs,type:di,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),Z.map.texture.name=Q.name+".shadowMap",Z.map.depthTexture=new ki(s.x,s.y,_n),Z.map.depthTexture.name=Q.name+".shadowMapDepth",Z.map.depthTexture.format=yi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ke,Z.map.depthTexture.magFilter=Ke}else Q.isPointLight?(Z.map=new xa(s.x),Z.map.depthTexture=new Yr(s.x,ui)):(Z.map=new Xn(s.x,s.y),Z.map.depthTexture=new ki(s.x,s.y,ui)),Z.map.depthTexture.name=Q.name+".shadowMap",Z.map.depthTexture.format=yi,this.type===Cs?(Z.map.depthTexture.compareFunction=rt?Xc:Wc,Z.map.depthTexture.minFilter=Ln,Z.map.depthTexture.magFilter=Ln):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ke,Z.map.depthTexture.magFilter=Ke);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ht=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();Q.isPointLight!==!0&&Z.updateMatrices(Q,T);let Et=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:T.layers;for(let Ft=0;Ft<ht;Ft++){let Kt=Z.getCamera(Ft);if(Q.isPointLight){let st=Z.camera,Nt=Z.matrix,Xt=Q.distance||st.far;Xt!==st.far&&(st.far=Xt,st.updateProjectionMatrix()),ga.setFromMatrixPosition(Q.matrixWorld),st.position.copy(ga),nh.copy(st.position),nh.add(q_[Ft]),st.up.copy(Y_[Ft]),st.lookAt(nh),st.updateMatrixWorld(),Nt.makeTranslation(-ga.x,-ga.y,-ga.z),md.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(md,st.coordinateSystem,st.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Ft),n.clear();else{Ft===0&&(n.setRenderTarget(Z.map),n.clear());let st=Z.getViewport(Ft);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),H.viewport(a)}i=Z.getFrustum(Ft),w(p,T,Kt,Q,Et,this.type)}Z.isPointLightShadow!==!0&&this.type===mr&&S(Z,T),Z.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(O,N,k)};function S(C,p){let T=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new Xn(s.x,s.y,{format:hs,type:di}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(p,null,T,d,v,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(p,null,T,g,v,null)}function R(C,p,T,O){let N=null,k=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)N=k;else if(N=T.isPointLight===!0?c:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=N.uuid,U=p.uuid,q=l[H];q===void 0&&(q={},l[H]=q);let j=q[U];j===void 0&&(j=N.clone(),q[U]=j,p.addEventListener("dispose",D)),N=j}if(N.visible=p.visible,N.wireframe=p.wireframe,O===mr?N.side=p.shadowSide!==null?p.shadowSide:p.side:N.side=p.shadowSide!==null?p.shadowSide:u[p.side],N.alphaMap=p.alphaMap,N.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,N.map=p.map,N.clipShadows=p.clipShadows,N.clippingPlanes=p.clippingPlanes,N.clipIntersection=p.clipIntersection,N.displacementMap=p.displacementMap,N.displacementScale=p.displacementScale,N.displacementBias=p.displacementBias,N.wireframeLinewidth=p.wireframeLinewidth,N.linewidth=p.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let H=n.properties.get(N);H.light=T}return N}function w(C,p,T,O,N,k){if(C.visible===!1)return;if(C.layers.test(N)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&k===mr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let q=t.update(C),j=C.material;if(Array.isArray(j)){let Q=q.groups;for(let Z=0,lt=Q.length;Z<lt;Z++){let rt=Q[Z],ht=j[rt.materialIndex];if(ht&&ht.visible){let Et=R(C,ht,O,k);C.onBeforeShadow(n,C,p,T,q,Et,rt),n.renderBufferDirect(T,null,q,Et,C,rt),C.onAfterShadow(n,C,p,T,q,Et,rt)}}}else if(j.visible){let Q=R(C,j,O,k);C.onBeforeShadow(n,C,p,T,q,Q,null),n.renderBufferDirect(T,null,q,Q,C,null),C.onAfterShadow(n,C,p,T,q,Q,null)}}let U=C.children;for(let q=0,j=U.length;q<j;q++)w(U[q],p,T,O,N,k)}function D(C){C.target.removeEventListener("dispose",D);for(let T in l){let O=l[T],N=C.target.uuid;N in O&&(O[N].dispose(),delete O[N])}}}function J_(n,t){function e(){let B=!1,it=new Ge,_t=null,mt=new Ge(0,0,0,0);return{setMask:function(Tt){_t!==Tt&&!B&&(n.colorMask(Tt,Tt,Tt,Tt),_t=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,Ut,ie,xt,de){de===!0&&(Tt*=xt,Ut*=xt,ie*=xt),it.set(Tt,Ut,ie,xt),mt.equals(it)===!1&&(n.clearColor(Tt,Ut,ie,xt),mt.copy(it))},reset:function(){B=!1,_t=null,mt.set(-1,0,0,0)}}}function i(){let B=!1,it=!1,_t=null,mt=null,Tt=null;return{setReversed:function(Ut){if(it!==Ut){let ie=t.get("EXT_clip_control");Ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),it=Ut;let xt=Tt;Tt=null,this.setClear(xt)}},getReversed:function(){return it},setTest:function(Ut){Ut?Ot(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!B&&(n.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(it&&(Ut=Bu[Ut]),mt!==Ut){switch(Ut){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case ho:n.depthFunc(n.GREATER);break;case uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=Ut}},setLocked:function(Ut){B=Ut},setClear:function(Ut){Tt!==Ut&&(Tt=Ut,it&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){B=!1,_t=null,mt=null,Tt=null,it=!1}}}function s(){let B=!1,it=null,_t=null,mt=null,Tt=null,Ut=null,ie=null,xt=null,de=null;return{setTest:function(It){B||(It?Ot(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(It){it!==It&&!B&&(n.stencilMask(It),it=It)},setFunc:function(It,bt,fe){(_t!==It||mt!==bt||Tt!==fe)&&(n.stencilFunc(It,bt,fe),_t=It,mt=bt,Tt=fe)},setOp:function(It,bt,fe){(Ut!==It||ie!==bt||xt!==fe)&&(n.stencilOp(It,bt,fe),Ut=It,ie=bt,xt=fe)},setLocked:function(It){B=It},setClear:function(It){de!==It&&(n.clearStencil(It),de=It)},reset:function(){B=!1,it=null,_t=null,mt=null,Tt=null,Ut=null,ie=null,xt=null,de=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},g=new WeakMap,f=[],v=null,_=!1,m=null,S=null,R=null,w=null,D=null,C=null,p=null,T=new ge(0,0,0),O=0,N=!1,k=null,H=null,U=null,q=null,j=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,lt=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Z=lt>=1):rt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Z=lt>=2);let ht=null,Et={},Ft=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),st=new Ge().fromArray(Ft),Nt=new Ge().fromArray(Kt);function Xt(B,it,_t,mt){let Tt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(B,Ut),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<_t;ie++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(it+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ut}let Qt={};Qt[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Qt[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qt[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ot(n.DEPTH_TEST),a.setFunc(er),ee(!1),wn(Ec),Ot(n.CULL_FACE),De(Ps);function Ot(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ue(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Le(B,it){return B===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===it&&d[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),d[n.DRAW_FRAMEBUFFER]=it,d[n.READ_FRAMEBUFFER]=it,!0):d[B]===it?!1:(n.bindFramebuffer(B,it),d[B]=it,!0)}function Zt(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),d[B]||null}function Te(B,it){let _t=f,mt=!1;if(B){_t=g.get(it),_t===void 0&&(_t=[],g.set(it,_t));let Tt=B.textures;if(_t.length!==Tt.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ie=Tt.length;Ut<ie;Ut++)_t[Ut]=n.COLOR_ATTACHMENT0+Ut;_t.length=Tt.length,mt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,mt=!0);mt&&n.drawBuffers(_t)}function He(B){return v!==B?(n.useProgram(B),v=B,!0):!1}let _e={[Ls]:n.FUNC_ADD,[au]:n.FUNC_SUBTRACT,[ou]:n.FUNC_REVERSE_SUBTRACT};_e[lu]=n.MIN,_e[cu]=n.MAX;let We={[hu]:n.ZERO,[uu]:n.ONE,[du]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[xu]:n.SRC_ALPHA_SATURATE,[gu]:n.DST_COLOR,[pu]:n.DST_ALPHA,[fu]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[_u]:n.ONE_MINUS_DST_COLOR,[mu]:n.ONE_MINUS_DST_ALPHA,[yu]:n.CONSTANT_COLOR,[vu]:n.ONE_MINUS_CONSTANT_COLOR,[Mu]:n.CONSTANT_ALPHA,[Su]:n.ONE_MINUS_CONSTANT_ALPHA};function De(B,it,_t,mt,Tt,Ut,ie,xt,de,It){if(B===Ps){_===!0&&(ue(n.BLEND),_=!1);return}if(_===!1&&(Ot(n.BLEND),_=!0),B!==ru){if(B!==m||It!==N){if((S!==Ls||D!==Ls)&&(n.blendEquation(n.FUNC_ADD),S=Ls,D=Ls),It)switch(B){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",B);break}else switch(B){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",B);break}R=null,w=null,C=null,p=null,T.set(0,0,0),O=0,m=B,N=It}return}Tt=Tt||it,Ut=Ut||_t,ie=ie||mt,(it!==S||Tt!==D)&&(n.blendEquationSeparate(_e[it],_e[Tt]),S=it,D=Tt),(_t!==R||mt!==w||Ut!==C||ie!==p)&&(n.blendFuncSeparate(We[_t],We[mt],We[Ut],We[ie]),R=_t,w=mt,C=Ut,p=ie),(xt.equals(T)===!1||de!==O)&&(n.blendColor(xt.r,xt.g,xt.b,de),T.copy(xt),O=de),m=B,N=!1}function sn(B,it){B.side===Sn?ue(n.CULL_FACE):Ot(n.CULL_FACE);let _t=B.side===Un;it&&(_t=!_t),ee(_t),B.blending===gr&&B.transparent===!1?De(Ps):De(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let mt=B.stencilWrite;o.setTest(mt),mt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ot(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){k!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),k=B)}function wn(B){B!==nu?(Ot(n.CULL_FACE),B!==H&&(B===Ec?n.cullFace(n.BACK):B===iu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),H=B}function qe(B){B!==U&&(Z&&n.lineWidth(B),U=B)}function xn(B,it,_t){B?(Ot(n.POLYGON_OFFSET_FILL),(q!==it||j!==_t)&&(q=it,j=_t,a.getReversed()&&(it=-it,_t=-_t),n.polygonOffset(it,_t))):ue(n.POLYGON_OFFSET_FILL)}function Tn(B){B?Ot(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function fn(B){B===void 0&&(B=n.TEXTURE0+Q-1),ht!==B&&(n.activeTexture(B),ht=B)}function V(B,it,_t){_t===void 0&&(ht===null?_t=n.TEXTURE0+Q-1:_t=ht);let mt=Et[_t];mt===void 0&&(mt={type:void 0,texture:void 0},Et[_t]=mt),(mt.type!==B||mt.texture!==it)&&(ht!==_t&&(n.activeTexture(_t),ht=_t),n.bindTexture(B,it||Qt[B]),mt.type=B,mt.texture=it)}function An(){let B=Et[ht];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function ze(){try{n.compressedTexImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function Ct(){try{n.texSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function ne(){try{n.texSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function L(){try{n.texStorage2D(...arguments)}catch(B){re("WebGLState:",B)}}function M(){try{n.texStorage3D(...arguments)}catch(B){re("WebGLState:",B)}}function K(){try{n.texImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function pt(){try{n.texImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function dt(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function wt(B,it){u[B]!==it&&(n.pixelStorei(B,it),u[B]=it)}function Pt(B){st.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function ot(B){Nt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Nt.copy(B))}function ct(B,it){let _t=l.get(it);_t===void 0&&(_t=new WeakMap,l.set(it,_t));let mt=_t.get(B);mt===void 0&&(mt=n.getUniformBlockIndex(it,B.name),n.uniformBlockBinding(it,mt,mt),_t.set(B,mt))}function At(B,it,_t){let Tt=l.get(it).get(B);c[Tt]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,_t),c[Tt]=_t)}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ht=null,Et={},d={},c={},g=new WeakMap,f=[],v=null,_=!1,m=null,S=null,R=null,w=null,D=null,C=null,p=null,T=new ge(0,0,0),O=0,N=!1,k=null,H=null,U=null,q=null,j=null,st.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ot,disable:ue,bindFramebuffer:Le,getBoundFramebuffer:Zt,drawBuffers:Te,useProgram:He,setBlending:De,setMaterial:sn,setFlipSided:ee,setCullFace:wn,setLineWidth:qe,setPolygonOffset:xn,setScissorTest:Tn,activeTexture:fn,bindTexture:V,unbindTexture:An,compressedTexImage2D:Oe,compressedTexImage3D:ze,texImage2D:K,texImage3D:pt,pixelStorei:wt,getParameter:dt,updateUBOMapping:ct,uniformBlockBinding:At,texStorage2D:L,texStorage3D:M,texSubImage2D:Ct,texSubImage3D:ne,compressedTexSubImage2D:te,compressedTexSubImage3D:oe,scissor:Pt,viewport:ot,reset:Vt}}function K_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap,u=new Set,d,g=new WeakMap,f=new Set,v=new FinalizationRegistry(L=>f.delete(L)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,M){return _?new OffscreenCanvas(L,M):Hr("canvas")}function S(L,M,K){let pt=1,dt=oe(L);if((dt.width>K||dt.height>K)&&(pt=K/Math.max(dt.width,dt.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let wt=Math.floor(pt*dt.width),Pt=Math.floor(pt*dt.height);d===void 0&&(d=m(wt,Pt));let ot=M?m(wt,Pt):d;return ot.width=wt,ot.height=Pt,ot.getContext("2d").drawImage(L,0,0,wt,Pt),ae("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+wt+"x"+Pt+")."),ot}else return"data"in L&&ae("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function R(L){return L.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(L,M,K,pt,dt,wt=!1){if(L!==null){if(n[L]!==void 0)return n[L];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Pt;pt&&(Pt=t.get("EXT_texture_norm16"),Pt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=M;if(M===n.RED&&(K===n.FLOAT&&(ot=n.R32F),K===n.HALF_FLOAT&&(ot=n.R16F),K===n.UNSIGNED_BYTE&&(ot=n.R8),K===n.UNSIGNED_SHORT&&Pt&&(ot=Pt.R16_EXT),K===n.SHORT&&Pt&&(ot=Pt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.R8UI),K===n.UNSIGNED_SHORT&&(ot=n.R16UI),K===n.UNSIGNED_INT&&(ot=n.R32UI),K===n.BYTE&&(ot=n.R8I),K===n.SHORT&&(ot=n.R16I),K===n.INT&&(ot=n.R32I)),M===n.RG&&(K===n.FLOAT&&(ot=n.RG32F),K===n.HALF_FLOAT&&(ot=n.RG16F),K===n.UNSIGNED_BYTE&&(ot=n.RG8),K===n.UNSIGNED_SHORT&&Pt&&(ot=Pt.RG16_EXT),K===n.SHORT&&Pt&&(ot=Pt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RG8UI),K===n.UNSIGNED_SHORT&&(ot=n.RG16UI),K===n.UNSIGNED_INT&&(ot=n.RG32UI),K===n.BYTE&&(ot=n.RG8I),K===n.SHORT&&(ot=n.RG16I),K===n.INT&&(ot=n.RG32I)),M===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),K===n.UNSIGNED_INT&&(ot=n.RGB32UI),K===n.BYTE&&(ot=n.RGB8I),K===n.SHORT&&(ot=n.RGB16I),K===n.INT&&(ot=n.RGB32I)),M===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),K===n.UNSIGNED_INT&&(ot=n.RGBA32UI),K===n.BYTE&&(ot=n.RGBA8I),K===n.SHORT&&(ot=n.RGBA16I),K===n.INT&&(ot=n.RGBA32I)),M===n.RGB&&(K===n.UNSIGNED_SHORT&&Pt&&(ot=Pt.RGB16_EXT),K===n.SHORT&&Pt&&(ot=Pt.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),M===n.RGBA){let ct=wt?Gr:we.getTransfer(dt);K===n.FLOAT&&(ot=n.RGBA32F),K===n.HALF_FLOAT&&(ot=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ot=ct===Ue?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Pt&&(ot=Pt.RGBA16_EXT),K===n.SHORT&&Pt&&(ot=Pt.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function p(L,M){let K;return L?M===null||M===ui||M===Ns?K=n.DEPTH24_STENCIL8:M===_n?K=n.DEPTH32F_STENCIL8:M===_r&&(K=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===Ns?K=n.DEPTH_COMPONENT24:M===_n?K=n.DEPTH_COMPONENT32F:M===_r&&(K=n.DEPTH_COMPONENT16),K}function T(L,M){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Ln?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function O(L){let M=new WeakRef(L);i.get(L).__ref=M,f.add(M),v.register(L,M,M)}function N(L){let M=i.get(L).__ref;M!==void 0&&(f.delete(M),v.unregister(M))}function k(L){U(L.target)}function H(L){q(L.target)}function U(L){L.removeEventListener("dispose",k),N(L),Q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function q(L){L.removeEventListener("dispose",H),N(L),lt(L)}function j(){for(let L of f){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?q(M):U(M))}f.clear(),u.clear()}function Q(L){let M=i.get(L);if(M.__webglInit===void 0)return;let K=L.source,pt=g.get(K);if(pt){let dt=pt[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&Z(L),Object.keys(pt).length===0&&g.delete(K)}i.remove(L)}function Z(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let K=L.source,pt=g.get(K);delete pt[M.__cacheKey],a.memory.textures--}function lt(L){let M=i.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&U(K),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(M.__webglFramebuffer[dt]))for(let wt=0;wt<M.__webglFramebuffer[dt].length;wt++)n.deleteFramebuffer(M.__webglFramebuffer[dt][wt]);else n.deleteFramebuffer(M.__webglFramebuffer[dt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[dt])}else{if(Array.isArray(M.__webglFramebuffer))for(let dt=0;dt<M.__webglFramebuffer.length;dt++)n.deleteFramebuffer(M.__webglFramebuffer[dt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let dt=0;dt<M.__webglColorRenderbuffer.length;dt++)M.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[dt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pt=L.textures;for(let dt=0,wt=pt.length;dt<wt;dt++){let Pt=i.get(pt[dt]);Pt.__webglTexture&&(n.deleteTexture(Pt.__webglTexture),a.memory.textures--),i.remove(pt[dt])}i.remove(L)}let rt=0;function ht(){rt=0}function Et(){return rt}function Ft(L){rt=L}function Kt(){let L=rt;return L>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),rt+=1,L}function st(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function Nt(L,M){let K=i.get(L);if(L.isVideoTexture&&ne(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let pt=L.image;if(pt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{De(K,L,M);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+M)}function Xt(L,M){let K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){De(K,L,M);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+M)}function Qt(L,M){let K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){De(K,L,M);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+M)}function Ot(L,M){let K=i.get(L);if(L.version>0&&K.__version!==L.version){sn(K,L,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+M)}let ue={[nr]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},Le={[Ke]:n.NEAREST,[Uo]:n.NEAREST_MIPMAP_NEAREST,[Oc]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[wu]:n.LINEAR_MIPMAP_NEAREST,[Ds]:n.LINEAR_MIPMAP_LINEAR},Zt={[Cu]:n.NEVER,[qc]:n.ALWAYS,[Pu]:n.LESS,[Wc]:n.LEQUAL,[Iu]:n.EQUAL,[Xc]:n.GEQUAL,[Lu]:n.GREATER,[Du]:n.NOTEQUAL};function Te(L,M){let K=M.magFilter,pt=M.minFilter;if(M.type===_n&&M.format!==yi&&M.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((K!==Ke||pt!==Ke&&pt!==Uo)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ke,pt=pt!==Ke&&pt!==Ln&&M.mipmaps.length>0?Uo:Ke),n.texParameteri(L,n.TEXTURE_WRAP_S,ue[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ue[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ue[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Le[K]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Le[pt]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Zt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ke||M.minFilter!==Oc&&M.minFilter!==Ds||M.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function He(L,M){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",k),O(M));let pt=M.source,dt=g.get(pt);dt===void 0&&(dt={},g.set(pt,dt));let wt=st(M);if(wt!==L.__cacheKey){dt[wt]===void 0&&(dt[wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),dt[wt].usedTimes++;let Pt=dt[L.__cacheKey];Pt!==void 0&&(dt[L.__cacheKey].usedTimes--,Pt.usedTimes===0&&Z(M)),L.__cacheKey=wt,L.__webglTexture=dt[wt].texture}return K}function _e(L,M,K){return Math.floor(Math.floor(L/K)/M)}function We(L,M,K,pt){let wt=L.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,K,pt,M.data);else{wt.sort((Vt,B)=>Vt.start-B.start);let Pt=0;for(let Vt=1;Vt<wt.length;Vt++){let B=wt[Pt],it=wt[Vt],_t=B.start+B.count,mt=_e(it.start,M.width,4),Tt=_e(B.start,M.width,4);it.start<=_t+1&&mt===Tt&&_e(it.start+it.count-1,M.width,4)===mt?B.count=Math.max(B.count,it.start+it.count-B.start):(++Pt,wt[Pt]=it)}wt.length=Pt+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Vt=0,B=wt.length;Vt<B;Vt++){let it=wt[Vt],_t=Math.floor(it.start/4),mt=Math.ceil(it.count/4),Tt=_t%M.width,Ut=Math.floor(_t/M.width),ie=mt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,Tt,Ut,ie,xt,K,pt,M.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function De(L,M,K){let pt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pt=n.TEXTURE_3D);let dt=He(L,M),wt=M.source;e.bindTexture(pt,L.__webglTexture,n.TEXTURE0+K);let Pt=i.get(wt);if(wt.version!==Pt.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let xt=we.getPrimaries(we.workingColorSpace),de=M.colorSpace===Vi?null:we.getPrimaries(M.colorSpace),It=M.colorSpace===Vi||xt===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ct=S(M.image,!1,s.maxTextureSize);ct=te(M,ct);let At=r.convert(M.format,M.colorSpace),Vt=r.convert(M.type),B=C(M.internalFormat,At,Vt,M.normalized,M.colorSpace,M.isVideoTexture);Te(pt,M);let it,_t=M.mipmaps,mt=M.isVideoTexture!==!0,Tt=Pt.__version===void 0||dt===!0,Ut=wt.dataReady,ie=T(M,ct);if(M.isDepthTexture)B=p(M.format===Ei,M.type),Tt&&(mt?e.texStorage2D(n.TEXTURE_2D,1,B,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,B,ct.width,ct.height,0,At,Vt,null));else if(M.isDataTexture)if(_t.length>0){mt&&Tt&&e.texStorage2D(n.TEXTURE_2D,ie,B,_t[0].width,_t[0].height);for(let xt=0,de=_t.length;xt<de;xt++)it=_t[xt],mt?Ut&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,it.width,it.height,At,Vt,it.data):e.texImage2D(n.TEXTURE_2D,xt,B,it.width,it.height,0,At,Vt,it.data);M.generateMipmaps=!1}else mt?(Tt&&e.texStorage2D(n.TEXTURE_2D,ie,B,ct.width,ct.height),Ut&&We(M,ct,At,Vt)):e.texImage2D(n.TEXTURE_2D,0,B,ct.width,ct.height,0,At,Vt,ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){mt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,B,_t[0].width,_t[0].height,ct.depth);for(let xt=0,de=_t.length;xt<de;xt++)if(it=_t[xt],M.format!==Zn)if(At!==null)if(mt){if(Ut)if(M.layerUpdates.size>0){let It=th(it.width,it.height,M.format,M.type);for(let bt of M.layerUpdates){let fe=it.data.subarray(bt*It/it.data.BYTES_PER_ELEMENT,(bt+1)*It/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,bt,it.width,it.height,1,At,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,it.width,it.height,ct.depth,At,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,B,it.width,it.height,ct.depth,0,it.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,it.width,it.height,ct.depth,At,Vt,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,B,it.width,it.height,ct.depth,0,At,Vt,it.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{mt&&Tt&&e.texStorage2D(n.TEXTURE_2D,ie,B,_t[0].width,_t[0].height);for(let xt=0,de=_t.length;xt<de;xt++)it=_t[xt],M.format!==Zn?At!==null?mt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,it.width,it.height,At,it.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,B,it.width,it.height,0,it.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ut&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,it.width,it.height,At,Vt,it.data):e.texImage2D(n.TEXTURE_2D,xt,B,it.width,it.height,0,At,Vt,it.data)}else if(M.isDataArrayTexture)if(mt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,B,ct.width,ct.height,ct.depth),Ut)if(M.layerUpdates.size>0){let xt=th(ct.width,ct.height,M.format,M.type);for(let de of M.layerUpdates){let It=ct.data.subarray(de*xt/ct.data.BYTES_PER_ELEMENT,(de+1)*xt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,ct.width,ct.height,1,At,Vt,It)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,Vt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,ct.width,ct.height,ct.depth,0,At,Vt,ct.data);else if(M.isData3DTexture)mt?(Tt&&e.texStorage3D(n.TEXTURE_3D,ie,B,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,Vt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,B,ct.width,ct.height,ct.depth,0,At,Vt,ct.data);else if(M.isFramebufferTexture){if(Tt)if(mt)e.texStorage2D(n.TEXTURE_2D,ie,B,ct.width,ct.height);else{let xt=ct.width,de=ct.height;for(let It=0;It<ie;It++)e.texImage2D(n.TEXTURE_2D,It,B,xt,de,0,At,Vt,null),xt>>=1,de>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xt=n.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==xt){xt.appendChild(ct),u.add(M),xt.onpaint=fe=>{let Ye=fe.changedElements;for(let Rn of u)Ye.includes(Rn.image)&&(Rn.needsUpdate=!0)},xt.requestPaint();return}let de;try{de=xt.getElementImageDefaultSize(ct)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;xt.requestPaint();return}let It=Math.ceil(de.width),bt=Math.ceil(de.height);if(It===0||bt===0)return;(Tt||L.__width!==It||L.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=It,L.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ct,{width:It,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(mt&&Tt){let xt=oe(_t[0]);e.texStorage2D(n.TEXTURE_2D,ie,B,xt.width,xt.height)}for(let xt=0,de=_t.length;xt<de;xt++)it=_t[xt],mt?Ut&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,At,Vt,it):e.texImage2D(n.TEXTURE_2D,xt,B,At,Vt,it);M.generateMipmaps=!1}else if(mt){if(Tt){let xt=oe(ct);e.texStorage2D(n.TEXTURE_2D,ie,B,xt.width,xt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Vt,ct)}else e.texImage2D(n.TEXTURE_2D,0,B,At,Vt,ct);R(M)&&M.mipmapsAutoUpdate===!0&&w(pt),Pt.__version=wt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function sn(L,M,K){if(M.image.length!==6)return;let pt=He(L,M),dt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);let wt=i.get(dt);if(dt.version!==wt.__version||pt===!0){e.activeTexture(n.TEXTURE0+K);let Pt=we.getPrimaries(we.workingColorSpace),ot=M.colorSpace===Vi?null:we.getPrimaries(M.colorSpace),ct=M.colorSpace===Vi||Pt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let At=M.isCompressedTexture||M.image[0].isCompressedTexture,Vt=M.image[0]&&M.image[0].isDataTexture,B=[];for(let bt=0;bt<6;bt++)!At&&!Vt?B[bt]=S(M.image[bt],!0,s.maxCubemapSize):B[bt]=Vt?M.image[bt].image:M.image[bt],B[bt]=te(M,B[bt]);let it=B[0],_t=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),Tt=C(M.internalFormat,_t,mt,M.normalized,M.colorSpace),Ut=M.isVideoTexture!==!0,ie=wt.__version===void 0||pt===!0,xt=dt.dataReady,de=T(M,it);Te(n.TEXTURE_CUBE_MAP,M);let It;if(M.isDepthTexture){if(Tt=p(M.format===Ei,M.type),ie)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,it.width,it.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Tt,it.width,it.height,0,_t,mt,null)}else if(At){Ut&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,de,Tt,it.width,it.height);for(let bt=0;bt<6;bt++){It=B[bt].mipmaps;for(let fe=0;fe<It.length;fe++){let Ye=It[fe];M.format!==Zn?_t!==null?Ut?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,Ye.width,Ye.height,_t,Ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,Tt,Ye.width,Ye.height,0,Ye.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,0,0,Ye.width,Ye.height,_t,mt,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe,Tt,Ye.width,Ye.height,0,_t,mt,Ye.data)}}}else{if(It=M.mipmaps,Ut&&ie){It.length>0&&de++;let bt=oe(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,de,Tt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Vt){Ut?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,B[bt].width,B[bt].height,_t,mt,B[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Tt,B[bt].width,B[bt].height,0,_t,mt,B[bt].data);for(let fe=0;fe<It.length;fe++){let Rn=It[fe].image[bt].image;Ut?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,Rn.width,Rn.height,_t,mt,Rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,Tt,Rn.width,Rn.height,0,_t,mt,Rn.data)}}else{Ut?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,_t,mt,B[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Tt,_t,mt,B[bt]);for(let fe=0;fe<It.length;fe++){let Ye=It[fe];Ut?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,0,0,_t,mt,Ye.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,fe+1,Tt,_t,mt,Ye.image[bt])}}}R(M)&&M.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),wt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ee(L,M,K,pt,dt,wt){let Pt=r.convert(K.format,K.colorSpace),ot=r.convert(K.type),ct=C(K.internalFormat,Pt,ot,K.normalized,K.colorSpace),At=i.get(M),Vt=i.get(K);if(Vt.__renderTarget=M,!At.__hasExternalTextures){let B=Math.max(1,M.width>>wt),it=Math.max(1,M.height>>wt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,wt,ct,B,it,M.depth,0,Pt,ot,null):e.texImage2D(dt,wt,ct,B,it,0,Pt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,dt,Vt.__webglTexture,0,ze(M)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,dt,Vt.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wn(L,M,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let pt=M.depthTexture,dt=pt&&pt.isDepthTexture?pt.type:null,wt=p(M.stencilBuffer,dt),Pt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ct(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),wt,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),wt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,wt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,L)}else{let pt=M.textures;for(let dt=0;dt<pt.length;dt++){let wt=pt[dt],Pt=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),ct=C(wt.internalFormat,Pt,ot,wt.normalized,wt.colorSpace);Ct(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze(M),ct,M.width,M.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze(M),ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ct,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(L,M,K){let pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(M.depthTexture);dt.__renderTarget=M;let wt=pt?M.depthTexture.image[0]:M.depthTexture.image;(!dt.__webglTexture||wt.width!==M.width||wt.height!==M.height)&&(wt.width=M.width,wt.height=M.height,M.depthTexture.needsUpdate=!0),pt?Ot(M.depthTexture,0):Nt(M.depthTexture,0);let Pt=dt.__webglTexture,ot=ze(M),ct=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,At=M.depthTexture.format===Ei?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===yi)Ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ct,Pt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,At,ct,Pt,0);else if(M.depthTexture.format===Ei)Ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ct,Pt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,At,ct,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(L){let M=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let pt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pt){let dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pt.removeEventListener("dispose",dt)};pt.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=pt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let pt=0;pt<6;pt++)qe(M.__webglFramebuffer[pt],L,pt);else L.texture.mipmaps.length>0?qe(M.__webglFramebuffer[0],L,0):qe(M.__webglFramebuffer,L,0);else if(K){M.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[pt]),M.__webglDepthbuffer[pt]===void 0)M.__webglDepthbuffer[pt]=n.createRenderbuffer(),wn(M.__webglDepthbuffer[pt],L,!1);else{let dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=M.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,wt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),wn(M.__webglDepthbuffer,L,!1);else{let dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(L,M,K){let pt=i.get(L);M!==void 0&&ee(pt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&xn(L)}function fn(L){let M=L.texture,K=i.get(L),pt=i.get(M);L.addEventListener("dispose",H),O(L);let dt=L.textures,wt=L.isWebGLCubeRenderTarget===!0,Pt=dt.length>1;if(Pt||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=M.version,a.memory.textures++),wt){K.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0){K.__webglFramebuffer[ot]=[];for(let ct=0;ct<M.mipmaps.length;ct++)K.__webglFramebuffer[ot][ct]=n.createFramebuffer()}else K.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)K.__webglFramebuffer[ot]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let ot=0,ct=dt.length;ot<ct;ot++){let At=i.get(dt[ot]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ct(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ot=0;ot<dt.length;ot++){let ct=dt[ot];K.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let At=r.convert(ct.format,ct.colorSpace),Vt=r.convert(ct.type),B=C(ct.internalFormat,At,Vt,ct.normalized,ct.colorSpace,L.isXRRenderTarget===!0),it=ze(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,B,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,K.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),wn(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Te(n.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)ee(K.__webglFramebuffer[ot][ct],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else ee(K.__webglFramebuffer[ot],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);R(M)?w(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let ot=0,ct=dt.length;ot<ct;ot++){let At=dt[ot],Vt=i.get(At),B=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,Vt.__webglTexture),Te(B,At),ee(K.__webglFramebuffer,L,At,n.COLOR_ATTACHMENT0+ot,B,0),R(At)&&w(B)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,pt.__webglTexture),Te(ot,M),M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)ee(K.__webglFramebuffer[ct],L,M,n.COLOR_ATTACHMENT0,ot,ct);else ee(K.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,ot,0);R(M)?w(ot):M.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&xn(L)}function V(L){let M=L.textures;for(let K=0,pt=M.length;K<pt;K++){let dt=M[K];if(R(dt)&&dt.mipmapsAutoUpdate===!0){let wt=D(L),Pt=i.get(dt).__webglTexture;e.bindTexture(wt,Pt),w(wt),e.unbindTexture()}}}let An=[];function Oe(L){if(L.samples>0){if(Ct(L)===!1){let M=L.textures,K=L.width,pt=L.height,dt=n.COLOR_BUFFER_BIT,wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(L),ot=M.length>1;if(ot)for(let At=0;At<M.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<M.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let Vt=i.get(M[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,K,pt,0,0,K,pt,dt,n.NEAREST),c===!0&&(An.length=0,An.push(n.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&An.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let At=0;At<M.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let Vt=i.get(M[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ze(L){return Math.min(s.maxSamples,L.samples)}function Ct(L){let M=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ne(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function te(L,M){let K=L.colorSpace,pt=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==kr&&K!==Vi&&(we.getTransfer(K)===Ue?(pt!==Zn||dt!==Bn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",K)),M}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Kt,this.resetTextureUnits=ht,this.getTextureUnits=Et,this.setTextureUnits=Ft,this.setTexture2D=Nt,this.setTexture2DArray=Xt,this.setTexture3D=Qt,this.setTextureCube=Ot,this.rebindTextures=Tn,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ct,this.dispose=j}function $_(n,t){function e(i,s=Vi){let r,a=we.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===Oo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return n.BYTE;if(i===zc)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===Fo)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===Hc)return n.ALPHA;if(i===Vc)return n.RGB;if(i===Zn)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===Ei)return n.DEPTH_STENCIL;if(i===zo)return n.RED;if(i===ko)return n.RED_INTEGER;if(i===hs)return n.RG;if(i===Go)return n.RG_INTEGER;if(i===Ho)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===da)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vo||i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===$o||i===fa||i===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yo||i===Zo)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ko)return r.COMPRESSED_R11_EAC;if(i===$o)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return r.COMPRESSED_RG11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qo)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===al)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ol)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dl)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===pl||i===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===_l||i===pa||i===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ni({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends ci{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,g=null,f=null,v=typeof XRWebGLBinding<"u",_=new hh,m={},S=e.getContextAttributes(),R=null,w=null,D=[],C=[],p=new qt,T=null,O=null,N=new In;N.viewport=new Ge;let k=new In;k.viewport=new Ge;let H=[N,k],U=new No,q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Nt=D[st];return Nt===void 0&&(Nt=new lr,D[st]=Nt),Nt.getTargetRaySpace()},this.getControllerGrip=function(st){let Nt=D[st];return Nt===void 0&&(Nt=new lr,D[st]=Nt),Nt.getGripSpace()},this.getHand=function(st){let Nt=D[st];return Nt===void 0&&(Nt=new lr,D[st]=Nt),Nt.getHandSpace()};function Q(st){let Nt=C.indexOf(st.inputSource);if(Nt===-1)return;let Xt=D[Nt];Xt!==void 0&&(Xt.update(st.inputSource,st.frame,l||a),Xt.dispatchEvent({type:st.type,data:st.inputSource}))}function Z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",lt);for(let st=0;st<D.length;st++){let Nt=C[st];Nt!==null&&(C[st]=null,D[st].disconnect(Nt))}q=null,j=null,_.reset();for(let st in m)delete m[st];if(t.setRenderTarget(R),g=null,d=null,u=null,s=null,w=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),O!==null){let st=O.camera;st.fov=O.fov,st.zoom=O.zoom,st.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",lt),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,Qt=null,Ot=null;S.depth&&(Ot=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=S.stencil?Ei:yi,Qt=S.stencil?Ns:ui);let ue={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Xn(d.textureWidth,d.textureHeight,{format:Zn,type:Bn,depthTexture:new ki(d.textureWidth,d.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Xn(g.framebufferWidth,g.framebufferHeight,{format:Zn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function lt(st){for(let Nt=0;Nt<st.removed.length;Nt++){let Xt=st.removed[Nt],Qt=C.indexOf(Xt);Qt>=0&&(C[Qt]=null,D[Qt].disconnect(Xt))}for(let Nt=0;Nt<st.added.length;Nt++){let Xt=st.added[Nt],Qt=C.indexOf(Xt);if(Qt===-1){for(let ue=0;ue<D.length;ue++)if(ue>=C.length){C.push(Xt),Qt=ue;break}else if(C[ue]===null){C[ue]=Xt,Qt=ue;break}if(Qt===-1)break}let Ot=D[Qt];Ot&&Ot.connect(Xt)}}function rt(st,Nt){Nt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Nt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Nt=st.near,Xt=st.far;_.texture!==null&&(_.depthNear>0&&(Nt=_.depthNear),_.depthFar>0&&(Xt=_.depthFar)),U.near=k.near=N.near=Nt,U.far=k.far=N.far=Xt,(q!==U.near||j!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),q=U.near,j=U.far),U.layers.mask=st.layers.mask|6,N.layers.mask=U.layers.mask&-5,k.layers.mask=U.layers.mask&-3;let Qt=st.parent,Ot=U.cameras;rt(U,Qt);for(let ue=0;ue<Ot.length;ue++)rt(Ot[ue],Qt);U.projectionMatrix.copy(N.projectionMatrix),U.projectionMatrixInverse.copy(N.projectionMatrixInverse),O===null&&st.isPerspectiveCamera&&(O={camera:st,fov:st.fov,zoom:st.zoom}),ht(st,U,Qt)};function ht(st,Nt,Xt){Xt===null?st.matrix.copy(Nt.matrixWorld):(st.matrix.copy(Xt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Nt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Nt.projectionMatrix),st.projectionMatrixInverse.copy(Nt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=rr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(st){c=st,d!==null&&(d.fixedFoveation=st),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(U)},this.getCameraTexture=function(st){return m[st]};let Et=null;function Ft(st,Nt){if(h=Nt.getViewerPose(l||a),f=Nt,h!==null){let Xt=h.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let Qt=!1;Xt.length!==U.cameras.length&&(U.cameras.length=0,Qt=!0);for(let Zt=0;Zt<Xt.length;Zt++){let Te=Xt[Zt],He=null;if(g!==null)He=g.getViewport(Te);else{let We=u.getViewSubImage(d,Te);He=We.viewport,Zt===0&&(t.setRenderTargetTextures(w,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(w))}let _e=H[Zt];_e===void 0&&(_e=new In,_e.layers.enable(Zt),_e.viewport=new Ge,H[Zt]=_e),_e.matrix.fromArray(Te.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Te.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(He.x,He.y,He.width,He.height),Zt===0&&(U.matrix.copy(_e.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Qt===!0&&U.cameras.push(_e)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Zt=u.getDepthInformation(Xt[0]);Zt&&Zt.isValid&&Zt.texture&&_.init(Zt,s.renderState)}if(Ot&&Ot.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Zt=0;Zt<Xt.length;Zt++){let Te=Xt[Zt].camera;if(Te){let He=m[Te];He||(He=new Zr,m[Te]=He);let _e=u.getCameraImage(Te);He.sourceTexture=_e}}}}for(let Xt=0;Xt<D.length;Xt++){let Qt=C[Xt],Ot=D[Xt];Qt!==null&&Ot!==void 0&&Ot.update(Qt,Nt,l||a)}Et&&Et(st,Nt),Nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Nt}),f=null}let Kt=new gd;Kt.setAnimationLoop(Ft),this.setAnimationLoop=function(st){Et=st},this.dispose=function(){}}},tx=new Re,Td=new he;Td.set(-1,0,0,0,1,0,0,0,1);function ex(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,$c(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,S,R,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&g(_,m,w)):m.isMeshMatcapMaterial?(r(_,m),f(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),v(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?c(_,m,S,R):m.isSpriteMaterial?l(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Un&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Un&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let S=t.get(m),R=S.envMap,w=S.envMapRotation;R&&(_.envMap.value=R,_.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Td),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function c(_,m,S,R){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*S,_.scale.value=R*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function l(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function g(_,m,S){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function f(_,m){m.matcap&&(_.matcap.value=m.matcap)}function v(_,m){let S=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nx(n,t,e,i){let s={},r={};function a(S,R){let w=R.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,R){let w=s[S.id];w===void 0&&(f(S),w=c(S),s[S.id]=w,S.addEventListener("dispose",_));let D=R.program;i.updateUBOMapping(S,D);let C=t.render.frame;r[S.id]!==C&&(l(S),r[S.id]=C)}function c(S){let R=n.createBuffer(),w=S.__size,D=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,w,D),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function l(S){let R=s[S.id],w=S.uniforms,D=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let C=0,p=w.length;C<p;C++){let T=w[C];if(Array.isArray(T))for(let O=0,N=T.length;O<N;O++)h(T[O],C,O,D);else h(T,C,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,R,w,D){if(d(S,R,w,D)===!0){let C=S.__offset,p=S.value;if(Array.isArray(p)){let T=0;for(let O=0;O<p.length;O++){let N=p[O],k=v(N,!0);u(N,S.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,S.__data)}}function u(S,R,w){typeof S=="number"||typeof S=="boolean"?R[w]=S:S.isMatrix3?(R[w]=S.elements[0],R[w+1]=S.elements[1],R[w+2]=S.elements[2],R[w+3]=0,R[w+4]=S.elements[3],R[w+5]=S.elements[4],R[w+6]=S.elements[5],R[w+7]=0,R[w+8]=S.elements[6],R[w+9]=S.elements[7],R[w+10]=S.elements[8],R[w+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-w),w):S.toArray(R,w)}function d(S,R,w,D){let C=S.value,p=R+"_"+w;if(Array.isArray(C)){D[p]===void 0&&(D[p]=[]);let T=D[p],O=!1;for(let N=0;N<C.length;N++)g(C[N],T,N)===!0&&(O=!0);return O}return g(C,D,p)}function g(S,R,w){if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:ArrayBuffer.isView(S)?R[w]=S.slice():R[w]=S.clone(),!0;{let D=R[w];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return R[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(D.equals(S)===!1)return D.copy(S),!0}}return!1}function f(S){let R=S.uniforms,w=0,D=16;for(let p=0,T=R.length;p<T;p++){let O=Array.isArray(R[p])?R[p]:[R[p]];for(let N=0,k=O.length;N<k;N++){let H=O[N],U=Array.isArray(H.value)?H.value:[H.value],q=Array.isArray(R[p])||Array.isArray(H.value),j=w;for(let Z=0,lt=U.length;Z<lt;Z++){let rt=U[Z],ht=v(rt,q),Et=w%D,Ft=Et%ht.boundary,Kt=Et+Ft;w+=Ft,Kt!==0&&D-Kt<ht.storage&&(w+=D-Kt),Z===0&&(j=w),w+=ht.storage}let Q=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Q((w-j)/Float32Array.BYTES_PER_ELEMENT),H.__offset=j}}let C=w%D;return C>0&&(w+=D-C),S.__size=w,S.__cache={},this}function v(S,R){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(S){let R=S.target;R.removeEventListener("dispose",_),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function sx(){return wi===null&&(wi=new bs(ix,16,16,hs,di),wi.name="DFG_LUT",wi.minFilter=Ln,wi.magFilter=Ln,wi.wrapS=_i,wi.wrapT=_i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Tl=class{constructor(t={}){let{canvas:e=Uu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Bn}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=g,_=new Set([Ho,Go,ko]),m=new Set([Bn,ui,_r,Ns,Oo,Bo]),S=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,C=null,p=[],T=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,k=!1,H=null,U=null,q=null,j=null;this._outputColorSpace=Mn;let Q=0,Z=0,lt=null,rt=-1,ht=null,Et=new Ge,Ft=new Ge,Kt=null,st=new ge(0),Nt=0,Xt=e.width,Qt=e.height,Ot=1,ue=null,Le=null,Zt=new Ge(0,0,Xt,Qt),Te=new Ge(0,0,Xt,Qt),He=!1,_e=new Qi,We=new xo,De=!1,sn=!1,ee=new Re,wn=new X,qe=new Ge,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function fn(){return lt===null?Ot:1}let V=i;function An(b,G){return e.getContext(b,G)}let Oe,ze,Ct,ne,te,oe,L,M,K,pt,dt,wt,Pt,ot,ct,At,Vt,B,it,_t,mt,Tt,Ut;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){let G="webgl2";if(V=An(G,b),V===null)throw An(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(b){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),re("WebGLRenderer: "+b.message),b}function ie(){Oe=new mg(V),Oe.init(),mt=new $_(V,Oe),ze=new sg(V,Oe,t,mt),Ct=new J_(V,Oe),ze.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),U=V.createFramebuffer(),q=V.createFramebuffer(),j=V.createFramebuffer(),ne=new xg(V),te=new U_,oe=new K_(V,Oe,Ct,te,ze,mt,ne),L=new pg(N),M=new _p(V),Tt=new ng(V,M),K=new gg(V,M,ne,Tt),pt=new vg(V,K,M,Tt,ne),B=new yg(V,ze,oe),ct=new rg(te),dt=new N_(N,L,Oe,ze,Tt,ct),wt=new ex(N,te),Pt=new O_,ot=new V_(Oe),Vt=new eg(N,L,Ct,pt,f,c),At=new Z_(N,pt,ze),Ut=new nx(V,ne,ze,Ct),it=new ig(V,Oe,ne),_t=new _g(V,Oe,ne),ne.programs=dt.programs,N.capabilities=ze,N.extensions=Oe,N.properties=te,N.renderLists=Pt,N.shadowMap=At,N.state=Ct,N.info=ne}v!==Bn&&(O=new Sg(v,e.width,e.height,o,s,r));let xt=new uh(N,V);this.xr=xt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let b=Oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ot},this.setPixelRatio=function(b){b===void 0||b===Ot||(Ot=b,this.setSize(Xt,Qt,!1))},this.getSize=function(b){return b.set(Xt,Qt)},this.setSize=function(b,G,nt=!0){if(xt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=b,Qt=G,e.width=Math.floor(b*Ot),e.height=Math.floor(G*Ot),nt===!0&&(e.style.width=b+"px",e.style.height=G+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(Xt*Ot,Qt*Ot).floor()},this.setDrawingBufferSize=function(b,G,nt){Xt=b,Qt=G,Ot=nt,e.width=Math.floor(b*nt),e.height=Math.floor(G*nt),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(v===Bn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Et)},this.getViewport=function(b){return b.copy(Zt)},this.setViewport=function(b,G,nt,J){b.isVector4?Zt.set(b.x,b.y,b.z,b.w):Zt.set(b,G,nt,J),Ct.viewport(Et.copy(Zt).multiplyScalar(fn()).round())},this.getScissor=function(b){return b.copy(Te)},this.setScissor=function(b,G,nt,J){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,G,nt,J),Ct.scissor(Ft.copy(Te).multiplyScalar(fn()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(b){Ct.setScissorTest(He=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){Le=b},this.getClearColor=function(b){return b.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,nt=!0){let J=0;if(b){let $=!1;if(lt!==null){let Rt=lt.texture.format;$=_.has(Rt)}if($){let Rt=lt.texture.type,Ht=m.has(Rt),St=Vt.getClearColor(),zt=Vt.getClearAlpha(),Yt=St.r,Jt=St.g,pe=St.b;Ht?(S[0]=Yt,S[1]=Jt,S[2]=pe,S[3]=zt,V.clearBufferuiv(V.COLOR,0,S)):(R[0]=Yt,R[1]=Jt,R[2]=pe,R[3]=zt,V.clearBufferiv(V.COLOR,0,R))}else J|=V.COLOR_BUFFER_BIT}G&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),O!==null&&O.dispose(),Vt.dispose(),Pt.dispose(),ot.dispose(),oe.dispose(),te.dispose(),L.dispose(),pt.dispose(),K.dispose(),Tt.dispose(),Ut.dispose(),dt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Ma),xt.removeEventListener("sessionend",wr),mn.stop()};function de(b){b.preventDefault(),Zc("WebGLRenderer: Context Lost."),k=!0}function It(){Zc("WebGLRenderer: Context Restored."),k=!1;let b=ne.autoReset,G=At.enabled,nt=At.autoUpdate,J=At.needsUpdate,$=At.type;ie(),ne.autoReset=b,At.enabled=G,At.autoUpdate=nt,At.needsUpdate=J,At.type=$}function bt(b){re("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){let G=b.target;G.removeEventListener("dispose",fe),Ye(G)}function Ye(b){Rn(b),te.remove(b)}function Rn(b){let G=te.get(b).programs;G!==void 0&&(G.forEach(function(nt){dt.releaseProgram(nt)}),(b.isShaderMaterial||b.isNodeMaterial)&&dt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,nt,J,$,Rt){G===null&&(G=xn);let Ht=$.isMesh&&$.matrixWorld.determinantAffine()<0,St=Ea(b,G,nt,J,$);Ct.setMaterial(J,Ht);let zt=nt.index,Yt=1;if(J.wireframe===!0){if(zt=K.getWireframeAttribute(nt),zt===void 0)return;Yt=2}let Jt=nt.drawRange,pe=nt.attributes.position,Gt=Jt.start*Yt,me=(Jt.start+Jt.count)*Yt;Rt!==null&&(Gt=Math.max(Gt,Rt.start*Yt),me=Math.min(me,(Rt.start+Rt.count)*Yt)),zt!==null?(Gt=Math.max(Gt,0),me=Math.min(me,zt.count)):pe!=null&&(Gt=Math.max(Gt,0),me=Math.min(me,pe.count));let Ve=me-Gt;if(Ve<0||Ve===1/0)return;Tt.setup($,J,St,nt,zt);let Ce,Ne=it;if(zt!==null&&(Ce=M.get(zt),Ne=_t,Ne.setIndex(Ce)),$.isMesh)J.wireframe===!0?(Ct.setLineWidth(J.wireframeLinewidth*fn()),Ne.setMode(V.LINES)):Ne.setMode(V.TRIANGLES);else if($.isLine){let rn=J.linewidth;rn===void 0&&(rn=1),Ct.setLineWidth(rn*fn()),$.isLineSegments?Ne.setMode(V.LINES):$.isLineLoop?Ne.setMode(V.LINE_LOOP):Ne.setMode(V.LINE_STRIP)}else $.isPoints?Ne.setMode(V.POINTS):$.isSprite&&Ne.setMode(V.TRIANGLES);if($.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Ne.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let rn=$._multiDrawStarts,Wt=$._multiDrawCounts,Fe=$._multiDrawCount,le=zt?M.get(zt).bytesPerElement:1,Pi=te.get(J).currentProgram.getUniforms();for(let an=0;an<Fe;an++)Pi.setValue(V,"_gl_DrawID",an),Ne.render(rn[an]/le,Wt[an])}else if($.isInstancedMesh)Ne.renderInstances(Gt,Ve,$.count);else if(nt.isInstancedBufferGeometry){let rn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Wt=Math.min(nt.instanceCount,rn);Ne.renderInstances(Gt,Ve,Wt)}else Ne.render(Gt,Ve)};function br(b,G,nt,J){H!==null&&b.isNodeMaterial&&H.setObject(J,b),De===!0&&ct.setState(b,nt,!1),b.transparent===!0&&b.side===Sn&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,si(b,G,J),b.side=ls,b.needsUpdate=!0,si(b,G,J),b.side=Sn):si(b,G,J)}this.compile=function(b,G,nt=null){nt===null&&(nt=b),H!==null&&H.renderStart(b,G,nt),C=ot.get(nt),C.init(G),T.push(C),nt.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),b!==nt&&b.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),C.setupLights(),H!==null&&H.updateLights(C.state.lightsArray),sn=this.localClippingEnabled,De=ct.init(this.clippingPlanes,sn),De===!0&&ct.setGlobalState(this.clippingPlanes,G),H!==null&&At.render(C.state.shadowsArray,nt,G);let J=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Ht=0;Ht<Rt.length;Ht++){let St=Rt[Ht];br(St,nt,G,$),J.add(St)}else br(Rt,nt,G,$),J.add(Rt)}),C=T.pop(),H!==null&&H.renderEnd(),J},this.compileAsync=function(b,G,nt=null){let J=this.compile(b,G,nt);return new Promise($=>{function Rt(){if(J.forEach(function(Ht){let zt=te.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&J.delete(Ht)}),J.size===0){$(b);return}setTimeout(Rt,10)}Oe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Wi=null;function Er(b){Wi&&Wi(b)}function Ma(){mn.stop()}function wr(){mn.start()}let mn=new gd;mn.setAnimationLoop(Er),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(b){Wi=b,xt.setAnimationLoop(b),b===null?mn.stop():mn.start()},xt.addEventListener("sessionstart",Ma),xt.addEventListener("sessionend",wr),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;H!==null&&H.renderStart(b,G);let nt=xt.enabled===!0&&xt.isPresenting===!0,J=O!==null&&(lt===null||nt)&&O.begin(N,lt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(G),G=xt.getCamera()),b.isScene===!0&&b.onBeforeRender(N,b,G,lt),C=ot.get(b,T.length),C.init(G),C.state.textureUnits=oe.getTextureUnits(),T.push(C),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?We.setFromArrayCamera(G):_e.setFromProjectionMatrix(ee,ti,G.reversedDepth),sn=this.localClippingEnabled,De=ct.init(this.clippingPlanes,sn),D=Pt.get(b,p.length),D.init(),p.push(D),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ht=N.xr.getDepthSensingMesh();Ht!==null&&fs(Ht,G,-1/0,N.sortObjects)}fs(b,G,0,N.sortObjects),D.finish(),H!==null&&H.updateLights(C.state.lightsArray),N.sortObjects===!0&&D.sort(ue,Le),Tn=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Tn&&Vt.addToRenderList(D,b),this.info.autoReset===!0&&this.info.reset(),De===!0&&ct.beginShadows();let $=C.state.shadowsArray;if(At.render($,b,G),De===!0&&ct.endShadows(),(J&&O.hasRenderPass())===!1){let Ht=D.opaque,St=D.transmissive;if(C.setupLights(),G.isArrayCamera){let zt=G.cameras;if(St.length>0)for(let Yt=0,Jt=zt.length;Yt<Jt;Yt++){let pe=zt[Yt];qi(Ht,St,b,pe)}Tn&&Vt.render(b);for(let Yt=0,Jt=zt.length;Yt<Jt;Yt++){let pe=zt[Yt];Xi(D,b,pe,pe.viewport)}}else St.length>0&&qi(Ht,St,b,G),Tn&&Vt.render(b),Xi(D,b,G)}lt!==null&&Z===0&&(oe.updateMultisampleRenderTarget(lt),oe.updateRenderTargetMipmap(lt)),J&&O.end(N),b.isScene===!0&&b.onAfterRender(N,b,G),Tt.resetDefaultState(),rt=-1,ht=null,T.pop(),T.length>0?(C=T[T.length-1],oe.setTextureUnits(C.state.textureUnits),De===!0&&ct.setGlobalState(N.clippingPlanes,C.state.camera)):C=null,p.pop(),p.length>0?D=p[p.length-1]:D=null,H!==null&&H.renderEnd()};function fs(b,G,nt,J){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)nt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)C.pushLight(b),b.castShadow&&C.pushShadow(b);else if(b.isSprite){let Ht=G.isArrayCamera?We:_e;if(!b.frustumCulled||b.intersectsFrustum(Ht)){J&&qe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ee);let St=pt.update(b),zt=b.material;zt.visible&&D.push(b,St,zt,nt,qe.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){let Ht=G.isArrayCamera?We:_e;if(!b.frustumCulled||b.intersectsFrustum(Ht)){let St=pt.update(b),zt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),qe.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),qe.copy(St.boundingSphere.center)),qe.applyMatrix4(b.matrixWorld).applyMatrix4(ee)),Array.isArray(zt)){let Yt=St.groups;for(let Jt=0,pe=Yt.length;Jt<pe;Jt++){let Gt=Yt[Jt],me=zt[Gt.materialIndex];me&&me.visible&&D.push(b,St,me,nt,qe.z,Gt,G)}}else zt.visible&&D.push(b,St,zt,nt,qe.z,null,G)}}}let Rt=b.children;for(let Ht=0,St=Rt.length;Ht<St;Ht++)fs(Rt[Ht],G,nt,J)}function Xi(b,G,nt,J){let{opaque:$,transmissive:Rt,transparent:Ht}=b;C.setupLightsView(nt),De===!0&&ct.setGlobalState(N.clippingPlanes,nt),J&&Ct.viewport(Et.copy(J)),$.length>0&&ii($,G,nt),Rt.length>0&&ii(Rt,G,nt),Ht.length>0&&ii(Ht,G,nt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function qi(b,G,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[J.id]===void 0){let Gt=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[J.id]=new Xn(1,1,{generateMipmaps:!0,type:Gt?di:Bn,minFilter:Ds,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Rt=C.state.transmissionRenderTarget[J.id],Ht=J.viewport||Et;Rt.setSize(Ht.z*N.transmissionResolutionScale,Ht.w*N.transmissionResolutionScale);let St=N.getRenderTarget(),zt=N.getActiveCubeFace(),Yt=N.getActiveMipmapLevel();N.setRenderTarget(Rt),N.getClearColor(st),Nt=N.getClearAlpha(),Nt<1&&N.setClearColor(16777215,.5),N.clear(),Tn&&Vt.render(nt);let Jt=N.toneMapping;N.toneMapping=bi;let pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),C.setupLightsView(J),De===!0&&ct.setGlobalState(N.clippingPlanes,J),ii(b,nt,J),oe.updateMultisampleRenderTarget(Rt),oe.updateRenderTargetMipmap(Rt),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let me=0,Ve=G.length;me<Ve;me++){let Ce=G[me],{object:Ne,geometry:rn,material:Wt,group:Fe}=Ce;if(Wt.side===Sn&&Ne.layers.test(J.layers)){let le=Wt.side;Wt.side=Un,Wt.needsUpdate=!0,ps(Ne,nt,J,rn,Wt,Fe),Wt.side=le,Wt.needsUpdate=!0,Gt=!0}}Gt===!0&&(oe.updateMultisampleRenderTarget(Rt),oe.updateRenderTargetMipmap(Rt))}N.setRenderTarget(St,zt,Yt),N.setClearColor(st,Nt),pe!==void 0&&(J.viewport=pe),N.toneMapping=Jt}function ii(b,G,nt){let J=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Rt=b.length;$<Rt;$++){let Ht=b[$],{object:St,geometry:zt,group:Yt}=Ht,Jt=Ht.material;Jt.allowOverride===!0&&J!==null&&(Jt=J),St.layers.test(nt.layers)&&ps(St,G,nt,zt,Jt,Yt)}}function ps(b,G,nt,J,$,Rt){H!==null&&$.isNodeMaterial&&H.setObject(b,$),b.onBeforeRender(N,G,nt,J,$,Rt),b.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(N,G,nt,J,b,Rt),$.transparent===!0&&$.side===Sn&&$.forceSinglePass===!1?($.side=Un,$.needsUpdate=!0,N.renderBufferDirect(nt,G,J,$,b,Rt),$.side=ls,$.needsUpdate=!0,N.renderBufferDirect(nt,G,J,$,b,Rt),$.side=Sn):N.renderBufferDirect(nt,G,J,$,b,Rt),b.onAfterRender(N,G,nt,J,$,Rt)}function ms(b){let G=0;for(let nt of b)nt.texture!==null&&G++;return G}function si(b,G,nt){G.isScene!==!0&&(G=xn);let J=te.get(b),$=C.state.lights,Rt=C.state.shadowsArray,Ht=$.state.version,St=dt.getParameters(b,$.state,Rt,G,nt,C.state.lightProbeGridArray),zt=dt.getProgramCacheKey(St),Yt=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=L.get(b.envMap||J.environment,Jt),J.envMapRotation=J.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Yt===void 0&&(b.addEventListener("dispose",fe),Yt=new Map,J.programs=Yt,J.programVariants=new Map);let pe=Yt.get(zt);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Ht)return Tr(b,St),pe}else St.uniforms=dt.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,nt,St),b.onBeforeCompile(St,N),pe=dt.acquireProgram(St,zt),Yt.set(zt,pe),J.uniforms=St.uniforms;let Gt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Gt.clippingPlanes=ct.uniform),Tr(b,St),J.needsLights=Ar(b),J.lightsStateVersion=Ht,J.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.sunLights.value=$.state.sun,Gt.sunLightShadows.value=$.state.sunShadow,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.sunShadowMatrix.value=$.state.sunShadowMatrix,Gt.sunShadowCascade.value=$.state.sunShadowCascade,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=ms(C.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function Sa(b,G,nt,J,$){let Rt=te.get(b),Ht=Rt.currentProgram.id+","+J+","+$,St=Rt.programVariants.get(Ht);return St===void 0?(St=si(b,G,nt),Rt.programVariants.set(Ht,St)):(Rt.currentProgram=St,Rt.uniformsList=null,Rt.outputColorSpace=J,Rt.toneMapping=$),St}function ba(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=yr.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Tr(b,G){let nt=te.get(b);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function Ea(b,G,nt,J,$){G.isScene!==!0&&(G=xn),oe.resetTextureUnits();let Rt=G.fog,Ht=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,St=lt===null?N.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:we.workingColorSpace,zt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Yt=L.get(J.envMap||Ht,zt),Jt=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pe=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Gt=!!nt.morphAttributes.position,me=!!nt.morphAttributes.normal,Ve=!!nt.morphAttributes.color,Ce=bi;J.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ce=N.toneMapping);let Ne=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,rn=Ne!==void 0?Ne.length:0,Wt=te.get(J),Fe=C.state.lights;if(De===!0&&(sn===!0||b!==ht)){let be=b===ht&&J.id===rt;ct.setState(J,b,be)}let le=!1,Pi=!1;J.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Fe.state.version||$.isBatchedMesh&&Wt.batching===!1||!$.isBatchedMesh&&Wt.batching===!0||$.isBatchedMesh&&Wt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Wt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Wt.instancing===!1||!$.isInstancedMesh&&Wt.instancing===!0||$.isSkinnedMesh&&Wt.skinning===!1||!$.isSkinnedMesh&&Wt.skinning===!0||$.isInstancedMesh&&Wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Wt.instancingMorph===!1&&$.morphTexture!==null||Wt.envMap!==Yt||J.fog===!0&&Wt.fog!==Rt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ct.numPlanes||Wt.numIntersection!==ct.numIntersection)||Wt.vertexAlphas!==Jt||Wt.vertexTangents!==pe||Wt.morphTargets!==Gt||Wt.morphNormals!==me||Wt.morphColors!==Ve||Wt.morphTargetsCount!==rn||Wt.numLightProbeGrids!==ms(C.state.lightProbeGridArray)?le=!0:(Wt.outputColorSpace!==St||Wt.toneMapping!==Ce)&&(Pi=!0):(le=!0,Wt.__version=J.version);let an=Wt.currentProgram;(le===!0||Pi===!0)&&(an=Pi===!0?Sa(J,G,$,St,Ce):si(J,G,$),H&&J.isNodeMaterial&&H.onUpdateProgram(J,an,Wt));let jn=!1,Cn=!1,ke=!1,Ee=an.getUniforms(),Qe=Wt.uniforms;if(Ct.useProgram(an.program)&&(jn=!0,Cn=!0,ke=!0),J.id!==rt&&(rt=J.id,Cn=!0),jn||ht!==b){Ct.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ee.setValue(V,"projectionMatrix",b.projectionMatrix),Ee.setValue(V,"viewMatrix",b.matrixWorldInverse);let en=Ee.map.cameraPosition;en!==void 0&&en.setValue(V,wn.setFromMatrixPosition(b.matrixWorld)),ze.logarithmicDepthBuffer&&Ee.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),ht!==b&&(ht=b,Cn=!0,ke=!0)}if(Wt.needsLights&&(Fe.state.sunShadowMap.length>0&&Ee.setValue(V,"sunShadowMap",Fe.state.sunShadowMap,oe),Fe.state.directionalShadowMap.length>0&&Ee.setValue(V,"directionalShadowMap",Fe.state.directionalShadowMap,oe),Fe.state.spotShadowMap.length>0&&Ee.setValue(V,"spotShadowMap",Fe.state.spotShadowMap,oe),Fe.state.pointShadowMap.length>0&&Ee.setValue(V,"pointShadowMap",Fe.state.pointShadowMap,oe)),$.isSkinnedMesh){Ee.setOptional(V,$,"bindMatrix"),Ee.setOptional(V,$,"bindMatrixInverse");let be=$.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),Ee.setValue(V,"boneTexture",be.boneTexture,oe))}$.isBatchedMesh&&(Ee.setOptional(V,$,"batchingTexture"),Ee.setValue(V,"batchingTexture",$._matricesTexture,oe),Ee.setOptional(V,$,"batchingIdTexture"),Ee.setValue(V,"batchingIdTexture",$._indirectTexture,oe),Ee.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Ee.setValue(V,"batchingColorTexture",$._colorsTexture,oe));let Pn=nt.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&B.update($,nt,an),(Cn||Wt.receiveShadow!==$.receiveShadow)&&(Wt.receiveShadow=$.receiveShadow,Ee.setValue(V,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(Qe.envMapIntensity.value=G.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=sx()),Cn){if(Ee.setValue(V,"toneMappingExposure",N.toneMappingExposure),Wt.needsLights&&wa(Qe,ke),Rt&&J.fog===!0&&wt.refreshFogUniforms(Qe,Rt),wt.refreshMaterialUniforms(Qe,J,Ot,Qt,C.state.transmissionRenderTarget[b.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let be=w,en=0;for(let Gn of C.state.lightProbeGridArray)Gn.texture!==null&&(be.textures[en]=Gn.texture,be.min[en]=Gn.boundingBox.min,be.max[en]=Gn.boundingBox.max,be.resolution[en]=Gn.resolution,be.intensity[en]=Gn.intensity,en++);for(let Gn in be)be[Gn].length=en;Qe.probesSH.value=be.textures,Qe.probesMin.value=be.min,Qe.probesMax.value=be.max,Qe.probesResolution.value=be.resolution,Qe.probesIntensity.value=be.intensity}yr.upload(V,ba(Wt),Qe,oe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(yr.upload(V,ba(Wt),Qe,oe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(V,"center",$.center),Ee.setValue(V,"modelViewMatrix",$.modelViewMatrix),Ee.setValue(V,"normalMatrix",$.normalMatrix),Ee.setValue(V,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let be=J.uniformsGroups;for(let en=0,Gn=be.length;en<Gn;en++){let Rr=be[en];Ut.update(Rr,an),Ut.bind(Rr,an)}}return an}function wa(b,G){b.ambientLightColor.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Ar(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(b,G,nt){let J=te.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),te.get(b.texture).__webglTexture=G,te.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let nt=te.get(b);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,nt=0){lt=b,Q=G,Z=nt;let J=null,$=!1,Rt=!1;if(b){let St=te.get(b);if(St.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(V.FRAMEBUFFER,St.__webglFramebuffer),Et.copy(b.viewport),Ft.copy(b.scissor),Kt=b.scissorTest,Ct.viewport(Et),Ct.scissor(Ft),Ct.setScissorTest(Kt),rt=-1;return}else if(St.__webglFramebuffer===void 0)oe.setupRenderTarget(b);else if(St.__hasExternalTextures)oe.rebindTextures(b,te.get(b.texture).__webglTexture,te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(St.__boundDepthTexture!==Jt){if(Jt!==null&&te.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(b)}}let zt=b.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Rt=!0);let Yt=te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Yt[G])?J=Yt[G][nt]:J=Yt[G],$=!0):b.samples>0&&oe.useMultisampledRTT(b)===!1?J=te.get(b).__webglMultisampledFramebuffer:Array.isArray(Yt)?J=Yt[nt]:J=Yt,Et.copy(b.viewport),Ft.copy(b.scissor),Kt=b.scissorTest}else Et.copy(Zt).multiplyScalar(Ot).round(),Ft.copy(Te).multiplyScalar(Ot).round(),Kt=He;if(nt!==0&&(J=U),Ct.bindFramebuffer(V.FRAMEBUFFER,J)&&Ct.drawBuffers(b,J),Ct.viewport(Et),Ct.scissor(Ft),Ct.setScissorTest(Kt),$){let St=te.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,St.__webglTexture,nt)}else if(Rt){let St=G;for(let zt=0;zt<b.textures.length;zt++){let Yt=te.get(b.textures[zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,nt,St)}}else if(b!==null&&nt!==0){let St=te.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,nt)}rt=-1};function zs(b){let G=te.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=ze.textureFormatReadable(b.format),G.__typeReadable=ze.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,nt,J,$,Rt,Ht,St=0){if(!(b&&b.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt){let Yt=Ct.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,zt);try{let Jt=b.textures[St],pe=Jt.format,Gt=Jt.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let me=zs(Jt);if(me.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-J&&nt>=0&&nt<=b.height-$&&V.readPixels(G,nt,J,$,mt.convert(pe),mt.convert(Gt),Rt)}finally{Ct.bindFramebuffer(V.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(b,G,nt,J,$,Rt,Ht,St=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht]),Array.isArray(zt)&&(zt=zt[0]),zt)if(G>=0&&G<=b.width-J&&nt>=0&&nt<=b.height-$){let Yt=Ct.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,zt);let Jt=b.textures[St],pe=Jt.format,Gt=Jt.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let me=zs(Jt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ve),V.bufferData(V.PIXEL_PACK_BUFFER,Rt.byteLength,V.STREAM_READ),V.readPixels(G,nt,J,$,mt.convert(pe),mt.convert(Gt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(V.READ_FRAMEBUFFER,Yt);let Ce=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ou(V,Ce,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ve),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Rt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ve),V.deleteSync(Ce),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,nt=0){let J=Math.pow(2,-nt),$=Math.floor(b.image.width*J),Rt=Math.floor(b.image.height*J),Ht=G!==null?G.x:0,St=G!==null?G.y:0;oe.setTexture2D(b,0),Ct.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,nt,0,0,Ht,St,$,Rt),Ct.unbindTexture()},this.copyTextureToTexture=function(b,G,nt=null,J=null,$=0,Rt=0){let Ht,St,zt,Yt,Jt,pe,Gt,me,Ve,Ce=b.isCompressedTexture?b.mipmaps[Rt]:b.image;if(nt!==null)Ht=nt.max.x-nt.min.x,St=nt.max.y-nt.min.y,zt=nt.isBox3?nt.max.z-nt.min.z:1,Yt=nt.min.x,Jt=nt.min.y,pe=nt.isBox3?nt.min.z:0;else{let Ee=Math.pow(2,-$);Ht=Math.floor(b.width*Ee),St=Math.floor(b.height*Ee),b.isDataArrayTexture?zt=Ce.depth:b.isData3DTexture?zt=Math.floor(Ce.depth*Ee):zt=1,Yt=0,Jt=0,pe=0}J!==null?(Gt=J.x,me=J.y,Ve=J.z):(Gt=0,me=0,Ve=0);let Ne=mt.convert(G.format),rn=mt.convert(G.type),Wt;G.isData3DTexture?(oe.setTexture3D(G,0),Wt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(oe.setTexture2DArray(G,0),Wt=V.TEXTURE_2D_ARRAY):(oe.setTexture2D(G,0),Wt=V.TEXTURE_2D),Ct.activeTexture(V.TEXTURE0),Ct.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Ct.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ct.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Fe=Ct.getParameter(V.UNPACK_ROW_LENGTH),le=Ct.getParameter(V.UNPACK_IMAGE_HEIGHT),Pi=Ct.getParameter(V.UNPACK_SKIP_PIXELS),an=Ct.getParameter(V.UNPACK_SKIP_ROWS),jn=Ct.getParameter(V.UNPACK_SKIP_IMAGES);Ct.pixelStorei(V.UNPACK_ROW_LENGTH,Ce.width),Ct.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce.height),Ct.pixelStorei(V.UNPACK_SKIP_PIXELS,Yt),Ct.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),Ct.pixelStorei(V.UNPACK_SKIP_IMAGES,pe);let Cn=b.isDataArrayTexture||b.isData3DTexture,ke=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let Ee=te.get(b),Qe=te.get(G),Pn=te.get(Ee.__renderTarget),be=te.get(Qe.__renderTarget);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let en=0;en<zt;en++)Cn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,te.get(b).__webglTexture,$,pe+en),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,te.get(G).__webglTexture,Rt,Ve+en)),V.blitFramebuffer(Yt,Jt,Yt+Ht,Jt+St,Gt,me,Gt+Ht,me+St,V.DEPTH_BUFFER_BIT,V.NEAREST);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||te.has(b)){let Ee=te.get(b),Qe=te.get(G);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,q),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,j);for(let Pn=0;Pn<zt;Pn++)Cn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.__webglTexture,$,pe+Pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,$),ke?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.__webglTexture,Rt,Ve+Pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Qe.__webglTexture,Rt),$!==0?V.blitFramebuffer(Yt,Jt,Yt+Ht,Jt+St,Gt,me,Gt+Ht,me+St,V.COLOR_BUFFER_BIT,V.NEAREST):ke?V.copyTexSubImage3D(Wt,Rt,Gt,me,Ve+Pn,Yt,Jt,Ht,St):V.copyTexSubImage2D(Wt,Rt,Gt,me,Yt,Jt,Ht,St);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ke?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(Wt,Rt,Gt,me,Ve,Ht,St,zt,Ne,rn,Ce.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Wt,Rt,Gt,me,Ve,Ce.width,Ce.height,zt,Ne,Ce.data):V.texSubImage3D(Wt,Rt,Gt,me,Ve,Ht,St,zt,Ne,rn,Ce):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Rt,Gt,me,Ht,St,Ne,rn,Ce.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Rt,Gt,me,Ce.width,Ce.height,Ne,Ce.data):V.texSubImage2D(V.TEXTURE_2D,Rt,Gt,me,Ht,St,Ne,rn,Ce);Ct.pixelStorei(V.UNPACK_ROW_LENGTH,Fe),Ct.pixelStorei(V.UNPACK_IMAGE_HEIGHT,le),Ct.pixelStorei(V.UNPACK_SKIP_PIXELS,Pi),Ct.pixelStorei(V.UNPACK_SKIP_ROWS,an),Ct.pixelStorei(V.UNPACK_SKIP_IMAGES,jn),Rt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Wt),Ct.unbindTexture()},this.initRenderTarget=function(b){te.get(b).__webglFramebuffer===void 0&&oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?oe.setTextureCube(b,0):b.isData3DTexture?oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?oe.setTexture2DArray(b,0):oe.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){Q=0,Z=0,lt=null,Ct.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Ad={type:"change"},fh={type:"start"},Cd={type:"end"},Pl=new ji,Rd=new Wn,rx=Math.cos(70*vl.DEG2RAD),dn=new X,zn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6,Il=class extends ra{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Dn,this._lastTargetPosition=new X,this._quat=new Dn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gi,this._sphericalDelta=new Gi,this._scale=1,this._panOffset=new X,this._rotateStart=new qt,this._rotateEnd=new qt,this._rotateDelta=new qt,this._panStart=new qt,this._panEnd=new qt,this._panDelta=new qt,this._dollyStart=new qt,this._dollyEnd=new qt,this._dollyDelta=new qt,this._dollyDirection=new X,this._mouse=new qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ox.bind(this),this._onPointerDown=ax.bind(this),this._onPointerUp=lx.bind(this),this._onContextMenu=mx.bind(this),this._onMouseWheel=ux.bind(this),this._onKeyDown=dx.bind(this),this._onTouchStart=fx.bind(this),this._onTouchMove=px.bind(this),this._onMouseDown=cx.bind(this),this._onMouseMove=hx.bind(this),this._interceptControlDown=gx.bind(this),this._interceptControlUp=_x.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Ad),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;dn.copy(e).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=zn:i>Math.PI&&(i-=zn),s<-Math.PI?s+=zn:s>Math.PI&&(s-=zn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=dn.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<rx?this.object.lookAt(this.target):(Rd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(Rd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(Ad),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?zn/60*this.autoRotateSpeed*t:zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){dn.setFromMatrixColumn(e,0),dn.multiplyScalar(-t),this._panOffset.add(dn)}_panUp(t,e){this.screenSpacePanning===!0?dn.setFromMatrixColumn(e,1):(dn.setFromMatrixColumn(e,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(t),this._panOffset.add(dn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ax(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ox(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cd),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function cx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ie.DOLLY;break;case as.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}break;case as.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(fh)}function hx(n){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ux(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(n.preventDefault(),this.dispatchEvent(fh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Cd))}function dx(n){this.enabled!==!1&&this._handleKeyDown(n)}function fx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(n),this.state=Ie.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(n),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ie.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(fh)}function px(n){switch(this._trackPointer(n),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ie.NONE}}function mx(n){this.enabled!==!1&&n.preventDefault()}function gx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _x(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pd=7,Jn=()=>(Pd=Pd*16807%2147483647)/2147483647,ya=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.b=[],this.nr=0,this.ton=1}fuer(t,e=.12){return this.nr=t,this.ton=1-e/2+Jn()*e,this}dreieck(t,e,i){let s=e[0]-t[0],r=e[1]-t[1],a=e[2]-t[2],o=i[0]-t[0],c=i[1]-t[1],l=i[2]-t[2],h=r*l-a*c,u=a*o-s*l,d=s*c-r*o,g=Math.hypot(h,u,d);if(g<1e-9)return;h/=g,u/=g,d/=g;let f=1,v=0,_=Math.hypot(h,d);_>.03&&(f=d/_,v=-h/_);let m=u*v,S=d*f-h*v,R=-u*f,w=_>.03?-1:1;for(let D of[t,e,i])this.p.push(...D),this.n.push(h,u,d),this.u.push(D[0]*f+D[2]*v,_>.03?(D[0]*m+D[1]*S+D[2]*R)*Math.sign(S||1):D[2]*w),this.c.push(this.ton,this.ton,this.ton),this.b.push(this.nr);if(this.kappe&&_<=.03)for(let D=this.u.length-5;D<this.u.length;D+=2)this.u[D]=2}viereck(t,e,i,s){this.dreieck(t,e,i),this.dreieck(t,i,s)}kiste(t,e,i,s,r,a){let o=[[t,e,i],[s,e,i],[s,e,a],[t,e,a],[t,r,i],[s,r,i],[s,r,a],[t,r,a]];this.viereck(o[7],o[6],o[5],o[4]),this.viereck(o[3],o[2],o[6],o[7]),this.viereck(o[1],o[0],o[4],o[5]),this.viereck(o[0],o[3],o[7],o[4]),this.viereck(o[2],o[1],o[5],o[6])}pfosten(t,e,i,s=.28,r=0){this.kiste(t-s/2,r,e-s/2,t+s/2,r+i,e+s/2)}prisma(t,e,i){let s=t.map(a=>a.map(o=>new qt(o[0],o[1])));On.isClockWise(s[0])&&s[0].reverse();for(let a=1;a<s.length;a++)On.isClockWise(s[a])||s[a].reverse();let r=s.flat();for(let a of On.triangulateShape(s[0],s.slice(1)))this.dreieck(...[a[0],a[2],a[1]].map(o=>[r[o].x,i,r[o].y]));for(let a of s)for(let o=0;o<a.length;o++){let c=a[o],l=a[(o+1)%a.length];this.viereck([c.x,e,c.y],[c.x,i,c.y],[l.x,i,l.y],[l.x,e,l.y])}}netz(t,e){let i=new $e,s=(a,o,c)=>i.setAttribute(a,new Ae(o,c));s("position",this.p,3),s("normal",this.n,3),s("uv",this.u,2),s("color",this.c,3),s("bau",this.b,1);let r=new gn(i,t);return e&&(r.customDepthMaterial=e),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r}};function Fn({z:n,h:t,w:e},i,s,r,a,o,{m:c=.5,ue:l=.5,uf:h=.35,firstziegel:u=!0,giebel:d=!0}={}){let g=s==="x",f=(Q,Z,lt)=>g?[Q,Z,lt]:[lt,Z,Q],[v,_,m,S]=g?[i[0],i[2],i[1],i[3]]:[i[1],i[3],i[0],i[2]],R=m+(S-m)*c,w=(Q,Z,lt,rt,ht)=>g?Q.viereck(Z,lt,rt,ht):Q.viereck(ht,rt,lt,Z),D=(o-r)/(R-m),C=(o-a)/(S-R),p=m-l,T=S+l,O=r-D*l,N=a-C*l,k=v-h,H=_+h,U=.1;w(n,f(k,O,p),f(k,o,R),f(H,o,R),f(H,O,p)),w(n,f(H,N,T),f(H,o,R),f(k,o,R),f(k,N,T)),w(t,f(H,O-U,p),f(H,o-U,R),f(k,o-U,R),f(k,O-U,p)),w(t,f(k,N-U,T),f(k,o-U,R),f(H,o-U,R),f(H,N-U,T)),w(n,f(H,O-U,p),f(k,O-U,p),f(k,O,p),f(H,O,p)),w(n,f(k,N-U,T),f(H,N-U,T),f(H,N,T),f(k,N,T));for(let[Q,Z,lt]of[[k,v,1],[H,_,0]]){let rt=(Et,Ft,Kt,st,Nt)=>lt?w(Et,Ft,Kt,st,Nt):w(Et,Nt,st,Kt,Ft);if(rt(t,f(Q,O-.24,p),f(Q,o-.24,R),f(Q,o+.03,R),f(Q,O+.03,p)),rt(t,f(Q,o-.24,R),f(Q,N-.24,T),f(Q,N+.03,T),f(Q,o+.03,R)),d){let Et=Math.min(r,a)-.02,Ft=[f(Z,Et,m),f(Z,Et,S),f(Z,a,S),f(Z,o-.1,R),f(Z,r,m)];for(let Kt=1;Kt<4;Kt++)lt===(g?1:0)?e.dreieck(Ft[0],Ft[Kt],Ft[Kt+1]):e.dreieck(Ft[0],Ft[Kt+1],Ft[Kt])}}let q=(Q,Z,lt,rt,ht,Et,Ft)=>{let Kt=f(Z,0,rt),st=f(lt,0,ht);Q.kiste(Math.min(Kt[0],st[0]),Et,Math.min(Kt[2],st[2]),Math.max(Kt[0],st[0]),Ft,Math.max(Kt[2],st[2]))};u&&q(n,k,H,R-.16,R+.16,o-.06,o+.13);let j=Math.round((H-k)/1.1);for(let Q=0;Q<=j;Q++){let Z=k+.15+(H-k-.3)*Q/j;q(t,Z-.05,Z+.05,p-.02,p+.3,O-.24,O-.08),q(t,Z-.05,Z+.05,T-.3,T+.02,N-.24,N-.08)}}function us({z:n,h:t},e,i,s,r,a,o=.45,c=o){let l=[e[0]-o,e[1]-o,e[2]+o,e[3]+o],h=[i[0]+c,i[1]+c,i[2]-c,i[3]-c],u=e.map((m,S)=>(m+i[S])/2),d=m=>[[m[0],m[1]],[m[2],m[1]],[m[2],m[3]],[m[0],m[3]]],g=d(l),f=d(h),v=d(u),_=.16;for(let m=0;m<4;m++){let S=(m+1)%4,R=(p,T,O)=>[p[O][0],T,p[O][1]];n.viereck(R(g,s,m),R(v,a,m),R(v,a,S),R(g,s,S)),n.viereck(R(v,a,m),R(f,r,m),R(f,r,S),R(v,a,S)),t.viereck(R(g,s-_,m),R(g,s,m),R(g,s,S),R(g,s-_,S)),t.viereck(R(f,r,m),R(f,r-_,m),R(f,r-_,S),R(f,r,S)),t.viereck(R(g,s-.1,S),R(v,a-.1,S),R(v,a-.1,m),R(g,s-.1,m)),t.viereck(R(v,a-.1,S),R(f,r-.1,S),R(f,r-.1,m),R(v,a-.1,m));let[w,D]=[v[m],v[S]];n.kiste(Math.min(w[0],D[0])-.16,a-.06,Math.min(w[1],D[1])-.16,Math.max(w[0],D[0])+.16,a+.13,Math.max(w[1],D[1])+.16);let C=(p,T,O,N)=>{let k=Math.ceil(Math.hypot(O[0]-p[0],O[1]-p[1])/.6);for(let H=0;H<k;H++){let U=(H+.5)/k,q=p[0]+(O[0]-p[0])*U,j=p[1]+(O[1]-p[1])*U,Q=T+(N-T)*U;n.kiste(q-.22,Q-.05,j-.22,q+.22,Q+.12,j+.22)}};C(g[m],s,v[m],a),C(v[m],a,f[m],r)}}var Id=11,jt=()=>(Id=Id*16807%2147483647)/2147483647,kn=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]},je=(n,t,e,i=1)=>`hsla(${n},${t}%,${e}%,${i})`;function Kn(n,t,e,i){let s=new ts(n);return s.wrapS=s.wrapT=nr,s.repeat.set(1/t,1/e),s.anisotropy=8,i&&(s.colorSpace=Mn),s}function Sr(n,t,e,i,s,r,a){for(let o=0;o<i;o++){let c=jt()*t,l=jt()*e,h=r+jt()*(a-r);n.fillStyle=s();for(let u of[-t,0,t])for(let d of[-e,0,e])c+u+h<0||c+u-h>t||l+d+h<0||l+d-h>e||(n.beginPath(),n.ellipse(c+u,l+d,h,h*(.5+jt()*.5),jt()*3,0,7),n.fill())}}var ph={ziegel(){let[n,t]=kn(1024),[e,i]=kn(1024),s=8,r=8,a=128,o=128;for(let c=0;c<r;c++)for(let l=0;l<s;l++){let h=l*a,u=c*o;t.fillStyle=je(13+jt()*9,44+jt()*14,39+jt()*13),t.fillRect(h,u,a,o);let d=t.createLinearGradient(0,u,0,u+o);d.addColorStop(0,"rgba(0,0,0,.4)"),d.addColorStop(.14,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(255,225,190,.12)"),t.fillStyle=d,t.fillRect(h,u,a,o);let g=i.createLinearGradient(0,u,0,u+o);g.addColorStop(0,"#2c2c2c"),g.addColorStop(.97,"#6a6a6a"),g.addColorStop(1,"#222"),i.fillStyle=g,i.fillRect(h,u,a,o)}for(let c=0;c<r;c++)for(let l=0;l<s;l++){let h=c*o,u=23,d=l*a,g=je(12+jt()*9,46+jt()*12,42+jt()*12);for(let f of l?[d]:[0,1024]){t.fillStyle=g,t.fillRect(f-u,h,2*u,o);let v=t.createLinearGradient(f-u-7,0,f+u+7,0);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.12,"rgba(20,5,0,.6)"),v.addColorStop(.42,"rgba(255,225,190,.25)"),v.addColorStop(.88,"rgba(20,5,0,.6)"),v.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=v,t.fillRect(f-u-7,h,2*u+14,o),t.fillStyle="rgba(0,0,0,.42)",t.fillRect(f-u,h,2*u,6);for(let _=-u;_<=u;_++){let m=Math.sqrt(1-_*_/u/u);i.fillStyle=`rgb(${[0,0,0].map(()=>Math.round(90+165*m)).join()})`,i.fillRect(f+_,h+5,1,o-5)}}}return Sr(t,1024,1024,90,()=>je(80,25,35,.1),6,40),[Kn(n,3.4,3.8,1),Kn(e,3.4,3.8)]},schindel(){let[n,t]=kn(1024),[e,i]=kn(1024),s=14,r=1024/s;for(let a=0;a<s;a++){let o=0;for(;o<1024;){let c=Math.min(1024-o,34+jt()*46),l=a*r,h=30+jt()*22;t.fillStyle=je(28+jt()*12,14+jt()*14,h),t.fillRect(o,l,c,r);for(let f=0;f<5;f++)t.fillStyle=je(28,15,jt()<.5?h-9:h+7,.35),t.fillRect(o+jt()*c,l,1.5,r);let u=t.createLinearGradient(0,l,0,l+r);u.addColorStop(0,"rgba(0,0,0,.55)"),u.addColorStop(.2,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(o,l,c,r),t.fillStyle="rgba(0,0,0,.6)",t.fillRect(o,l,2,r);let d=i.createLinearGradient(0,l,0,l+r),g=Math.round(170+jt()*80);d.addColorStop(0,"#333"),d.addColorStop(1,`rgb(${g},${g},${g})`),i.fillStyle=d,i.fillRect(o,l,c,r),i.fillStyle="#111",i.fillRect(o,l,2,r),o+=c}}return Sr(t,1024,1024,60,()=>je(85,30,34,.13),8,50),[Kn(n,3.6,3.6,1),Kn(e,3.6,3.6)]},putz(n,t=[40,24,82],e){let[i,s]=kn(512),[r,a]=kn(512);s.fillStyle=je(...t),s.fillRect(0,0,512,512),a.fillStyle="#888",a.fillRect(0,0,512,512),Sr(s,512,512,260,()=>je(t[0]-4,t[1],t[2]-3-jt()*12,.16),6,44),Sr(a,512,512,700,()=>jt()<.5?"rgba(0,0,0,.12)":"rgba(255,255,255,.12)",2,9);let o=l=>512-l/3.2*512;n&&(s.fillStyle="#8c3327",s.fillRect(0,o(.95),512,512),s.fillStyle="#3a241c",s.fillRect(0,o(1),512,7));let c=s.createLinearGradient(0,o(.8),0,512);return c.addColorStop(0,"rgba(70,48,28,0)"),c.addColorStop(1,"rgba(70,48,28,.55)"),e||(s.fillStyle=c,s.fillRect(0,o(.8),512,512)),[Kn(i,3.2,3.2,1),Kn(r,3.2,3.2)]},stein(){let[n,t]=kn(1024),[e,i]=kn(1024);t.fillStyle="#6d5a4c",t.fillRect(0,0,1024,1024),i.fillStyle="#222",i.fillRect(0,0,1024,1024);let s=18,r=1024/s;for(let a=0;a<s;a++){let o=-jt()*60;for(;o<1024;){let c=62+jt()*60;t.fillStyle=je(14+jt()*14,16+jt()*14,47+jt()*16),t.beginPath(),t.roundRect(o+2,a*r+2,c-4,r-4,6),t.fill();let l=Math.round(150+jt()*90);i.fillStyle=`rgb(${l},${l},${l})`,i.beginPath(),i.roundRect(o+3,a*r+3,c-6,r-6,8),i.fill(),o+=c}}return Sr(t,1024,1024,1500,()=>jt()<.5?"rgba(0,0,0,.08)":"rgba(255,240,220,.08)",1,8),[Kn(n,4,4,1),Kn(e,4,4)]},holz(n=45,t=32){let[e,i]=kn(512),[s,r]=kn(512),a=8,o=512/a;for(let c=0;c<a;c++){let l=n+jt()*10-5;i.fillStyle=je(29,t,l),i.fillRect(c*o,0,o,512),r.fillStyle="#aaa",r.fillRect(c*o,0,o,512);for(let h=0;h<16;h++){let u=c*o+jt()*o;i.strokeStyle=je(26,t,l-13*jt(),.4),i.lineWidth=.7+jt()*1.4,i.beginPath(),i.moveTo(u,0),i.bezierCurveTo(u+4,170,u-4,340,u,512),i.stroke()}i.fillStyle="rgba(0,0,0,.55)",i.fillRect(c*o,0,2,512),r.fillStyle="#000",r.fillRect(c*o,0,3,512)}return[Kn(e,1.8,2.4,1),Kn(s,1.8,2.4)]},rasen(){let[n,t]=kn(512),[e,i]=kn(512);t.fillStyle=je(78,27,39),t.fillRect(0,0,512,512),i.fillStyle="#666",i.fillRect(0,0,512,512);for(let s=0;s<9e3;s++){let r=jt()*512,a=jt()*512,o=jt()*6;t.strokeStyle=je(66+jt()*32,24+jt()*20,26+jt()*26,.55),t.beginPath(),t.moveTo(r,a),t.lineTo(r+Math.cos(o)*7,a+Math.sin(o)*7),t.stroke(),s%2&&(i.strokeStyle=jt()<.5?"#333":"#aaa",i.beginPath(),i.moveTo(r,a),i.lineTo(r+Math.cos(o)*7,a+Math.sin(o)*7),i.stroke())}return[Kn(n,5,5,1),Kn(e,5,5)]},korn(){let[n,t]=kn(512);return t.fillStyle="#808080",t.fillRect(0,0,512,512),Sr(t,512,512,5200,()=>{let e=Math.round(70+jt()*140);return`rgba(${e},${e},${e},.5)`},1,4.5),Kn(n,4.2,4.2)}};function mh({groesse:n,halb:t,strassen:e,bauten:i,innen:s,wege:r,beete:a},o){let[c,l]=kn(n),h=n/(2*t),u=v=>(v+t)*h,d=(v,_,m,S)=>l.fillRect(u(v),u(_),(m-v)*h,(S-_)*h);l.fillStyle=je(76,25,37),l.fillRect(0,0,n,n);let g=(v,_,m,S,R,w,D,C)=>{for(let p=0;p<v;p++){let T=u(_+jt()*(S-_)),O=u(m+jt()*(R-m)),N=(D+jt()*(C-D))*h,k=l.createRadialGradient(T,O,0,T,O,N),H=w();k.addColorStop(0,H),k.addColorStop(.5,H.replace(/[\d.]+\)$/,U=>parseFloat(U)*.55+")")),k.addColorStop(1,H.replace(/[\d.]+\)$/,"0)")),l.fillStyle=k,l.fillRect(T-N,O-N,2*N,2*N)}};if(o){let v=o.image,_=o.halb,m=v.width/(2*_);l.imageSmoothingQuality="high",l.drawImage(v,(_-t)*m,(_-t)*m,2*t*m,2*t*m,0,0,n,n)}o?g(1600,-t,-t,t,t,()=>jt()<.5?je(70+jt()*20,30,28+jt()*8,.2):je(58+jt()*20,30,46,.16),1,6):g(1500,-t,-t,t,t,()=>jt()<.5?je(68+jt()*20,32,28+jt()*8,.45):je(55+jt()*20,32,46+jt()*8,.35),6,42),l.save(),l.shadowColor="rgb(126,104,72)",l.shadowBlur=9*h,l.fillStyle="rgb(133,110,78)",d(...s),l.restore(),g(1500,...s,()=>jt()<.5?je(32,28,32+jt()*8,.35):je(38,28,54+jt()*8,.3),1.5,13),g(330,...s,()=>je(74,26,36,.55),2,9);for(let v of a)l.save(),l.shadowColor=je(76,26,36),l.shadowBlur=4*h,l.fillStyle=je(75,26,38,.8),d(...v),l.restore();for(let[v,_]of r){l.save(),l.lineCap=l.lineJoin="round";for(let[m,S]of[[_*1.9,.22],[_*1.35,.4],[_,.75]])l.strokeStyle=`rgba(156,133,98,${S})`,l.lineWidth=m*h,l.beginPath(),v.forEach((R,w)=>w?l.lineTo(u(R[0]),u(R[1])):l.moveTo(u(R[0]),u(R[1]))),l.stroke();l.restore()}for(let v of e){l.save(),l.shadowColor="rgba(60,45,28,.8)",l.shadowBlur=.8*h,l.fillStyle="rgb(163,146,118)",d(...v),l.restore(),g(Math.round((v[2]-v[0])*(v[3]-v[1])/9),...v,()=>jt()<.5?"rgba(90,74,54,.28)":"rgba(214,200,172,.3)",.5,2.4);let _=v[2]-v[0]>v[3]-v[1],m=_?(v[1]+v[3])/2:(v[0]+v[2])/2;l.strokeStyle="rgba(82,64,44,.3)",l.lineWidth=.24*h;for(let S of[-.71,.71])l.beginPath(),_?(l.moveTo(u(v[0]),u(m+S)),l.lineTo(u(v[2]),u(m+S))):(l.moveTo(u(m+S),u(v[1])),l.lineTo(u(m+S),u(v[3]))),l.stroke()}l.save(),l.shadowColor="rgba(34,22,12,.75)",l.shadowBlur=2.6*h,l.fillStyle="rgba(66,48,30,.9)";for(let v of i)d(...v);l.restore();let f=new ts(c);return f.colorSpace=Mn,f.anisotropy=16,f.halb=t,f}function Dd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new $e;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,g=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let f=0;f<g.count;++f)u.push(g.getX(f)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ld(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let g=[];for(let v=0;v<a[h].length;++v)g.push(a[h][v][d]);let f=Ld(g);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}}return c}function Ld(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?_n:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new cn(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,g=h.count;d<g;d++)for(let f=0;f<e;f++){let v=h.getComponent(d,f);o.setComponent(d+u,f,v)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var xx=new Float64Array(1),Gv=new Int32Array(xx.buffer);var Nd=new Re,yx=new Dn,vx=new hi,Bt=class{constructor(){this.l=[]}add(t,e,[i=0,s=0,r=0]=[],[a=0,o=0,c=0]=[],[l=1,h=1,u=1]=[],d=null,g=0){if(Nd.compose(new X(i,s,r),yx.setFromEuler(vx.set(a,o,c)),new X(l,h,u)),t.applyMatrix4(Nd),t.deleteAttribute("uv"),!t.index){let R=[];for(let w=0;w<t.attributes.position.count;w++)R.push(w);t.setIndex(R)}let f=t.attributes.position.count,v=new ge(e),_=new Float32Array(f*3),m=new Float32Array(f*3),S=new Float32Array(f);for(let R=0;R<f;R++)_.set([v.r,v.g,v.b],R*3),d&&m.set(d,R*3),S[R]=g;return t.setAttribute("color",new cn(_,3)),t.setAttribute("glied",new cn(m,3)),t.setAttribute("maske",new cn(S,1)),this.l.push(t),this}box(t,e,i,s,r=[0,0,0],a,o,c){return this.add(new vi(e,i,s).translate(0,i/2,0),t,r,a,void 0,o,c)}zyl(t,e,i,s,r,a,o,c,l=8,h){return this.add(new nn(e,i,s,l).translate(0,s/2,0),t,r,a,h,o,c)}kug(t,e,i,s,r,a,o=8){return this.add(new Mi(e,o,Math.max(5,o-2)),t,i,void 0,s,r,a)}fertig(){let t=Dd(this.l);return t.computeBoundingSphere(),t}},Fs="#c99470",fi="#5b3a22",Me="#8a5f38",tn="#b98a55",Ai="#8d9196";var ds="#b5663c",Ri="#d9ccb0",Os="#8f2a1e",En="#c79a3c",Ll="#c9ab62";function $n(n,t={},e=0,i=!1){let s=(l,h,u=0)=>[l,h+e,u],r=l=>i?null:[l,.86+e,0],a=l=>[l*.6,1.38+e,0];for(let l of[-1,1]){i?(n.zyl(Fs,.06,.075,.46,s(l*.16,.8,.02),[1.05,0,l*.28]),n.zyl(Fs,.045,.06,.46,s(l*.3,.56,.3),[.25,0,0]),n.box(fi,.09,.07,.2,s(l*.3,.52,.36))):(n.zyl(Fs,.075,.05,.5,s(l*.09,.06),void 0,r(l)),n.box(fi,.09,.08,.23,s(l*.09,0,.035),void 0,r(l)));let h=t.traegt?[-1.1,0,l*.12]:i?[-.7,0,l*.1]:[0,0,l*.1],u=t.traegt||i?null:a(-l);n.add(new nn(.045,.04,.54,6).translate(0,-.27,0),Fs,s(l*.225,1.4),h,void 0,u),n.add(new nn(.075,.085,.2,7).translate(0,-.08,0),t.tunika||Ri,s(l*.215,1.42),h,void 0,u,t.tunika?0:1)}let o=t.tunika||Ri,c=t.tunika?0:1;if(i?n.zyl(o,.19,.24,.3,s(0,.82),void 0,null,c,9):n.zyl(o,.17,.245,.56,s(0,.46),void 0,null,c,9,[1,1,.8]),n.zyl(o,.2,.165,.46,s(0,1),void 0,null,c,9,[1,1,.68]),n.zyl(fi,.176,.18,.06,s(0,.98),void 0,null,0,9,[1,1,.78]),n.zyl(Fs,.05,.055,.1,s(0,1.44)),n.kug(Fs,.1,s(0,1.59,.01),[.9,1.12,1]),n.kug(t.haar||"#4a3020",.106,s(0,1.625,-.012),[.94,1,1]),t.panzer){for(let l=0;l<4;l++)n.zyl(l%2?"#a3a7ab":Ai,.212-l*.008,.205-l*.008,.085,s(0,1.31-l*.09),void 0,null,0,10,[1,1,.74]);for(let l of[-1,1])n.kug("#a3a7ab",.1,s(l*.2,1.4),[1.1,.55,1.15]);for(let l=-1;l<2;l++)n.box(fi,.05,.3,.02,s(l*.07,.66,.19))}if(t.helm){n.add(new Mi(.128,10,6,0,6.3,0,1.7),"#b0a27c",s(0,1.62,0),[0,0,0],[.95,1.05,1.08]),n.box("#b0a27c",.2,.02,.11,s(0,1.55,-.14),[.35,0,0]),n.box("#b0a27c",.19,.025,.04,s(0,1.645,.125));for(let l of[-1,1])n.box("#a39468",.015,.11,.08,s(l*.1,1.49,.035))}if(t.busch&&n.add(new nn(.17,.17,.05,12,1,!1,0,Math.PI),Os,s(0,1.68,0),t.busch==="quer"?[Math.PI/2,Math.PI/2,0]:[Math.PI/2,Math.PI/2,0].map((l,h)=>h===1?0:l),[1,1,1]),t.mantel&&n.add(new nn(.19,.34,.95,10,1,!0,Math.PI*.55,Math.PI*.9),t.mantel,s(0,.98,-.02),[.06,0,0],[1,1,.85]),t.schild){n.add(new nn(.42,.42,1.02,7,1,!0,-.78,1.56),Os,s(-.3,1,-.1),[0,-.35,0]);let l=-.35;n.add(new Mi(.09,7,5),En,s(-.3+Math.sin(l)*.42,1.02,-.1+Math.cos(l)*.42));for(let h of[.5,1.49])n.add(new nn(.427,.427,.035,7,1,!0,-.78,1.56),En,s(-.3,h+.01,-.1),[0,l,0])}return t.pilum&&(n.zyl(Me,.016,.018,1.35,s(.3,.35,.12)),n.zyl(Ai,.006,.008,.65,s(.3,1.7,.12),void 0,null,0,5)),t.schwert&&n.box(fi,.05,.55,.03,s(.22,.5,0),[.12,0,0]),n}function Dl(n,t={},e=0,i=0){let s="#ffffff",r=(o,c,l)=>[o+i,c,l+e],a="#2a1c14";n.kug(s,.34,r(0,1.14,0),[.86,.96,1.9],null,1,11),n.kug(s,.33,r(0,1.17,.42),[.82,1.04,.95],null,1,10),n.kug(s,.35,r(0,1.2,-.45),[.86,1.02,1],null,1,10),n.zyl(s,.12,.24,.78,r(0,1.2,.52),[.72,0,0],null,1,9,[.72,1,1.05]),n.zyl(s,.085,.13,.54,r(0,1.86,.93),[2.35,0,0],null,1,8,[.8,1,1]),n.kug(s,.13,r(0,1.82,.98),[.8,1,1],null,1),n.kug("#6d5344",.078,r(0,1.48,1.31),[.9,.9,.9],null,.6);for(let o of[-1,1]){n.add(new qn(.035,t.maultier?.26:.13,5).translate(0,.06,0),s,r(o*.07,1.93,.95),[-.1,0,-o*.15],void 0,null,1);for(let c of[1,-1]){let l=c>0?.46:-.52,h=[o*c*.8,1.05,l+e];n.zyl(s,.1,.06,.5,r(o*.17,.58,l),void 0,h,1,7),n.zyl(s,.055,.045,.52,r(o*.17,.1,l-(c<0?.03:0)),void 0,h,1,6),n.zyl(a,.05,.065,.1,r(o*.17,0,l),void 0,h,0,7)}}if(n.add(new vi(.05,.72,.2).translate(0,.4,-.17),a,r(0,1.28,.5),[.72,0,0],void 0,null,t.hellmaehne?1:0),n.zyl(a,.05,.09,.62,r(0,.66,-.84),[-.12,0,0],null,0,6),t.sattel){n.add(new nn(.335,.335,.55,10,1,!0,-1.9,3.8),Os,r(0,1.16,-.02),[Math.PI/2,0,Math.PI],[.9,1,1]),n.box(fi,.36,.07,.44,r(0,1.45,-.02));for(let o of[-1,1])for(let c of[-.2,.18])n.zyl(fi,.03,.04,.15,r(o*.14,1.48,c),[c>0?.3:-.3,0,-o*.3],null,0,5)}return t.zaum&&(n.box(fi,.19,.03,.03,r(0,1.56,1.3)),n.zyl(fi,.012,.012,.9,r(0,1.5,1.2),[-1.15,0,0],null,0,4)),n}function Fd(n,t,e=.62,i=null){n.add(new ns(e,.055,5,18),Me,t,[0,Math.PI/2,0],void 0,i),n.add(new ns(e+.05,.02,4,18),"#55585c",t,[0,Math.PI/2,0],void 0,i),n.add(new nn(.11,.11,.24,8),Me,t,[0,0,Math.PI/2],void 0,i);for(let s=0;s<5;s++)n.add(new vi(.045,e*2,.06),tn,t,[s*Math.PI/5,0,0],void 0,i)}var Ud=(n,t=0)=>{n.box(Me,1.35,.08,2.5,[0,.78,t]);for(let e of[-1,1])n.box(tn,.05,.45,2.5,[e*.65,.86,t]),Fd(n,[e*.82,.67,t],.62,[2,.67,t]);for(let e of[-1,1])n.box(tn,1.3,.45,.05,[0,.86,t+e*1.22]);return n.zyl(Me,.05,.05,2.6,[0,.8,t+1.1],[Math.PI/2-.06,0,0]),n},Nl=(n,t,e=0,i=0)=>{if(n.zyl(Me,.02,.025,2.5,[e,0,i]),t==="adler"){n.kug(En,.1,[e,2.62,i],[.8,1.1,1.5]);for(let s of[-1,1])n.box(En,.3,.05,.14,[e+s*.18,2.68,i],[0,0,s*.85]);n.kug(En,.055,[e,2.76,i+.12]),n.box(En,.22,.07,.12,[e,2.45,i])}else if(t==="fahne")n.box(Me,.7,.03,.03,[e,2.38,i+.03]),n.box(Os,.62,.62,.015,[e,1.75,i+.03]),n.box(En,.62,.05,.02,[e,1.75,i+.032]),n.add(new qn(.04,.2,6),En,[e,2.6,i]);else{for(let s=0;s<4;s++)n.add(new nn(.13,.13,.03,12),s%2?En:"#b8bcc0",[e,1.45+s*.25,i+.035],[Math.PI/2,0,0]);n.box(En,.4,.05,.03,[e,2.4,i]),n.box(Os,.06,.25,.015,[e-.17,2.16,i]),n.box(Os,.06,.25,.015,[e+.17,2.16,i]),n.box(En,.06,.22,.05,[e,2.5,i])}return n},Od={legionaer:()=>$n(new Bt,{tunika:"#9a3324",panzer:1,helm:1,schild:1,pilum:1,schwert:1}),wache:()=>$n(new Bt,{tunika:"#8d3023",panzer:1,helm:1,pilum:1,mantel:"#5d4a35",schwert:1}),zenturio:()=>$n(new Bt,{tunika:"#a83826",panzer:1,helm:1,busch:"quer",mantel:"#7d2018",schwert:1}),traeger:()=>Nl($n(new Bt,{tunika:"#9a3324",panzer:1,helm:1,mantel:"#a57b45",schwert:1}),"signum",.3,.12),mann:()=>$n(new Bt),offizier:()=>$n(new Bt,{tunika:"#e9e0cc",mantel:"#8a231b"}),lasttraeger:()=>{let n=$n(new Bt,{traegt:1});return n.kug("#c2a673",.23,[0,1.12,.36],[1.15,.8,.85]),n},schmied:()=>{let n=$n(new Bt,{traegt:1});return n.box(fi,.32,.62,.03,[0,.62,.21]),n.zyl(Me,.015,.015,.4,[.24,1.1,.5],[.2,0,0]),n.box(Ai,.06,.07,.15,[.24,1.48,.58]),n},fechter:()=>{let n=$n(new Bt,{tunika:"#a88f66",traegt:1});return n.box(tn,.04,.6,.02,[.25,1.14,.5],[.9,0,0]),n.add(new nn(.42,.42,1,7,1,!0,-.78,1.56),tn,[-.22,.95,.05]),n},kranker:()=>{let n=new Bt;return n.kug(Fs,.1,[0,.58,.78],[.9,.95,1.1]),n.kug("#4a3020",.1,[0,.6,.83],[.95,.9,1]),n.box("#ffffff",.8,.05,1.45,[0,.53,-.24],void 0,null,1),n.kug("#ffffff",.27,[0,.54,-.16],[.95,.55,2.5],null,1,10),n.kug(Ri,.2,[0,.5,.8],[1.3,.4,.8]),n.box("#efe8d6",.5,.04,.2,[0,.62,.5]),n},arzt:()=>{let n=$n(new Bt,{tunika:"#e9e3d2",traegt:1,haar:"#6a625a"});return n.box("#5a7a6a",.16,.95,.3,[-.13,.5,-.02],[0,0,.12]),n.box(Ai,.015,.02,.2,[.24,1.06,.52]),n},pfleger:()=>{let n=$n(new Bt,{tunika:"#c9c3a8",traegt:1});return n.box("#efe8d6",.34,.7,.03,[0,.5,.22]),n.zyl("#b8a07a",.2,.13,.1,[0,1.06,.46],void 0,null,0,10),n.box("#efe8d6",.2,.05,.14,[0,1.14,.46]),n},liegedecke:()=>{let n=new Bt;return n.box("#ffffff",.8,.05,1.35,[0,.53,-.28],void 0,null,1),n.box(Ri,.56,.1,.3,[0,.53,.78]),n},arzneiregal:()=>{let n=new Bt;for(let t of[-.8,.8])n.box(Me,.05,1.8,.34,[t,0,0]);for(let t=0;t<4;t++){n.box(tn,1.62,.04,.34,[0,t*.5+.12,0]);for(let e=0;e<7;e++)(e*5+t)%6&&n.zyl([ds,"#8fb0a4","#d3b98a","#7a8f5a"][(e+t*3)%4],.05+e%3*.015,.07,.16+e%2*.08,[-.66+e*.22,t*.5+.16,0],void 0,null,0,7)}for(let t=0;t<4;t++)n.add(new qn(.07,.26,5),"#7f8f4f",[-.5+t*.33,1.42,.2],[Math.PI,0,0]);return n},waschtisch:()=>{let n=new Bt;n.box(tn,1.1,.05,.5,[0,.74,0]);for(let t of[-.48,.48])n.box(Me,.06,.74,.42,[t,0,0]);return n.zyl("#b8a07a",.22,.13,.12,[-.22,.79,0],void 0,null,0,11),n.zyl("#6f98a4",.19,.19,.01,[-.22,.895,0],void 0,null,0,11),n.zyl(ds,.06,.09,.26,[.16,.79,.02],void 0,null,0,8),n.box("#efe8d6",.24,.06,.3,[.4,.79,0]),n},behandlung:()=>{let n=new Bt;n.box(Me,.85,.1,2.05,[0,.78,0]);for(let t of[-.34,.34])for(let e of[-.85,.85])n.box(Me,.1,.78,.1,[t,0,e]);n.box(Ri,.8,.05,2,[0,.88,0]),n.box(Ri,.5,.08,.28,[0,.93,.8]),n.box(tn,.5,.05,.7,[.85,.74,.3]),n.box(Me,.08,.74,.08,[.85,0,.3]);for(let t=0;t<5;t++)n.box("#b5b9bd",.02,.015,.22,[.68+t*.08,.8,.3],[0,.1,0]);return n},brunnen:()=>{let n=new Bt;n.zyl("#a8977f",1.05,1.15,.75,[0,0,0],void 0,null,0,14),n.zyl("#3c5a64",.82,.82,.02,[0,.75,0],void 0,null,0,14);for(let t of[-1,1])n.box(Me,.12,2.1,.12,[t*1,0,0]);return n.box(Me,2.3,.12,.12,[0,2.05,0]),n.zyl(tn,.16,.13,.26,[.1,1.2,0]),n.zyl("#c9b27a",.012,.012,.65,[.1,1.44,0],void 0,null,0,4),n},pferd:()=>Dl(new Bt,{zaum:1}),gesattelt:()=>Dl(new Bt,{sattel:1,zaum:1}),reiter:()=>{let n=Dl(new Bt,{sattel:1,zaum:1}),t=new Bt;return $n(t,{tunika:"#9a3324",panzer:1,helm:1,mantel:"#5d4a35"},.68,!0),t.zyl(Me,.016,.016,2.5,[.32,1.2,.2]),t.add(new qn(.04,.2,5),Ai,[.32,3.8,.2]),t.add(new nn(.36,.36,.05,14),"#31566b",[-.4,1.72,.1],[0,0,Math.PI/2],[1,1,.72]),t.kug(En,.08,[-.44,1.72,.1]),n.l.push(...t.l),n},gespann:()=>{let n=Ud(new Bt,-1.6);for(let e of[-1,1])Dl(n,{maultier:1,zaum:1},1.6,e*.48);n.box(Me,1.4,.08,.09,[0,1.42,2]);let t=new Bt;$n(t,{tunika:"#8b7248"},.12,!0);for(let e of t.l)e.translate(0,0,-.7);n.l.push(...t.l);for(let e=0;e<7;e++)n.kug("#bfa36d",.27,[(e%2-.5)*.62,1.05+(e>5?.3:0),-2.5+(e>>1)*.52],[1.1,.75,.9]);return n},hund:()=>{let n=new Bt;n.kug("#6d4f35",.15,[0,.4,0],[.8,.85,1.9]),n.kug("#6d4f35",.1,[0,.56,.3],[.85,.9,1.3]);for(let t of[-1,1])for(let e of[-.18,.18])n.zyl("#6d4f35",.03,.025,.36,[t*.07,0,e]);return n.zyl("#6d4f35",.015,.03,.28,[0,.42,-.26],[-.9,0,0]),n},huhn:()=>{let n=new Bt;return n.kug("#a4632f",.11,[0,.17,0],[.8,.85,1.3]),n.kug("#a4632f",.05,[0,.3,.12]),n.box("#b52a1c",.015,.05,.05,[0,.33,.12]),n.box("#54321a",.03,.12,.1,[0,.2,-.15],[-.5,0,0]),n},stockbett:()=>{let n=new Bt;for(let t of[-.36,.36])for(let e of[-.93,.93])n.box(Me,.07,1.45,.07,[t,0,e]);for(let t of[.32,1.05])n.box(tn,.76,.07,1.9,[0,t,0]),n.box(Ll,.7,.1,1.82,[0,t+.07,0]),n.box("#ffffff",.72,.05,1.25,[0,t+.16,-.27],void 0,null,1),n.box(Ri,.5,.09,.28,[0,t+.16,.74]);return n},schildwand:()=>{let n=new Bt;n.box(Me,1.7,.06,.3,[0,.02,0]);for(let t=0;t<3;t++)n.add(new nn(.42,.42,1.02,7,1,!0,-.7,1.4),Os,[-.55+t*.56,.6,-.33],[-.1,0,0]),n.kug(En,.08,[-.55+t*.56,.62,.1]),n.box(En,.05,.8,.012,[-.55+t*.56,.2,.098],[-.1,0,0]);return n},pilenstand:()=>{let n=new Bt;n.box(Me,1.1,.06,.1,[0,1,0]);for(let t of[-1,1])n.box(Me,.06,1.06,.1,[t*.5,0,0]);for(let t=0;t<6;t++)n.zyl(tn,.016,.018,1.3,[-.4+t*.16,0,.12],[-.1,0,0],null,0,5),n.zyl(Ai,.006,.008,.6,[-.4+t*.16,1.29,-.01],[-.1,0,0],null,0,4);return n},helmbrett:()=>{let n=new Bt;n.box(tn,1.3,.05,.3,[0,1.6,0]);for(let t=0;t<4;t++)n.add(new Mi(.13,9,5,0,6.3,0,1.6),"#b0a27c",[-.45+t*.3,1.67,0]),n.box("#a3a7ab",.26,.4,.1,[-.45+t*.3,1.12,-.06]);return n},herd:()=>{let n=new Bt;return n.box("#8a7a68",1,.22,.8),n.box("#2a211b",.7,.03,.52,[0,.22,0]),n.add(new qn(.16,.2,6),"#ff8a2c",[0,.33,0]),n.zyl("#3a3a3a",.15,.1,.18,[.22,.3,.08]),n},amphore:()=>{let n=new Bt;n.zyl(ds,.13,.04,.45,[0,0,0],void 0,null,0,9),n.zyl(ds,.07,.13,.18,[0,.45,0],void 0,null,0,9),n.zyl(ds,.055,.05,.22,[0,.63,0],void 0,null,0,7);for(let t of[-1,1])n.add(new ns(.08,.016,4,7,3.1),ds,[t*.06,.7,0],[0,0,-t*1.57]);return n},fass:()=>{let n=new Bt;n.zyl(tn,.38,.32,.5,[0,0,0],void 0,null,0,12),n.zyl(tn,.32,.38,.5,[0,.5,0],void 0,null,0,12);for(let t of[.12,.42,.52,.82])n.zyl(Ai,t>.5?.378-(t-.5)*.1:.335+t*.1,t>.5?.385-(t-.5)*.1:.33+t*.1,.05,[0,t,0],void 0,null,0,12);return n},sack:()=>{let n=new Bt;return n.kug("#c2a673",.3,[0,.26,0],[.95,.9,.8]),n.zyl("#c2a673",.1,.07,.12,[0,.5,0],void 0,null,0,7),n},sackstapel:()=>{let n=new Bt;for(let t=0;t<4;t++)for(let e=0;e<4-(t>2?1:0);e++)for(let i=0;i<2;i++)n.kug(["#c2a673","#b5986a","#cdb482"][(t*3+e+i)%3],.34,[-.9+e*.6+t%2*.12,.2+t*.34,(i-.5)*.72],[.95,.62,1.05],null,0,7);return n},kiste:()=>{let n=new Bt;n.box(tn,.8,.55,.55);for(let t of[-1,1])n.box(Me,.07,.57,.58,[t*.3,0,0]);return n},korb:()=>{let n=new Bt;return n.zyl("#a8854b",.28,.2,.38,[0,0,0],void 0,null,0,10),n.kug("#7f9247",.22,[0,.38,0],[1,.45,1]),n},truhe:()=>{let n=new Bt;n.box("#6d4526",1,.5,.5),n.box("#7b5130",1.04,.1,.54,[0,.5,0]);for(let t of[-1,1])n.box(Ai,.05,.62,.56,[t*.32,0,0]);return n.box(En,.1,.12,.03,[0,.38,.27]),n},holzstapel:()=>{let n=new Bt;for(let t=0;t<4;t++)for(let e=0;e<5-t;e++)n.add(new nn(.13,.13,3.6,7),e%2?"#8d6a46":"#7a5838",[(e-(4-t)/2)*.27,.13+t*.23,0],[Math.PI/2,0,0]);return n},balken:()=>{let n=new Bt;for(let t=0;t<3;t++)for(let e=0;e<4;e++)n.box(e%2?"#c29a63":"#b58c56",.26,.24,5.2,[(e-1.5)*.32,t*.29,e%3*.15]);return n},steine:()=>{let n=new Bt;for(let t=0;t<3;t++)for(let e=0;e<4-t;e++)for(let i=0;i<2;i++)n.box(["#a07f6b","#b08d76","#947462"][(e+t+i)%3],.46,.27,.4,[(e-(3-t)/2)*.5,t*.28,(i-.5)*.45]);return n},tisch:()=>{let n=new Bt;n.box(tn,1.4,.06,.75,[0,.72,0]);for(let t of[-.6,.6])for(let e of[-.3,.3])n.box(Me,.07,.72,.07,[t,0,e]);return n.zyl(ds,.06,.05,.12,[.3,.78,.1]),n.box("#e8dcbe",.3,.02,.22,[-.25,.78,0],[0,.3,0]),n},schreibpult:()=>{let n=new Bt;n.box(tn,1.3,.05,.65,[0,.74,0]);for(let t of[-.55,.55])n.box(Me,.06,.74,.55,[t,0,0]);for(let t=0;t<3;t++)n.add(new nn(.035,.035,.32,7),"#eadfc4",[-.35+t*.13,.825,.1],[0,0,Math.PI/2-.3]);return n.box("#4a2f1b",.3,.02,.2,[.3,.79,.05]),n.box(Me,.42,.44,.36,[0,0,-.7]),n},rollenregal:()=>{let n=new Bt;for(let t of[-.8,0,.8])n.box(Me,.05,1.9,.36,[t,0,0]);for(let t=0;t<5;t++)if(n.box(tn,1.62,.04,.36,[0,t*.44+.1,0]),t<4)for(let e=0;e<11;e++)(e*7+t*3)%5&&n.add(new nn(.045,.045,.3,6),(e+t)%3?"#eadfc4":"#d8c49b",[-.72+e*.144,t*.44+.19+e%2*.05,0],[Math.PI/2,0,0]);return n},hocker:()=>{let n=new Bt;n.box(tn,.4,.05,.34,[0,.42,0]);for(let t of[-1,1])n.box(Me,.05,.42,.3,[t*.15,0,0]);return n},bank:()=>{let n=new Bt;n.box(tn,1.8,.06,.32,[0,.42,0]);for(let t of[-1,1])n.box(Me,.06,.42,.28,[t*.75,0,0]);return n},bett:()=>{let n=new Bt;return n.box(Me,1.1,.3,2.1,[0,.12,0]),n.box(Ri,1.02,.16,2,[0,.42,0]),n.box("#ffffff",1.12,.07,1.35,[0,.56,-.35],void 0,null,1),n.box(Ri,.75,.13,.35,[0,.57,.76]),n.box(Me,1.1,.85,.07,[0,.1,1.05]),n},liege:()=>{let n=new Bt;n.box(Me,.8,.08,2,[0,.36,0]);for(let t of[-.35,.35])for(let e of[-.9,.9])n.box(Me,.06,.36,.06,[t,0,e]);return n.box(Ri,.76,.1,1.94,[0,.44,0]),n},kline:()=>{let n=new Bt;return n.box("#6d4526",.95,.34,2.1,[0,.08,0]),n.box("#ffffff",.95,.14,2.05,[0,.42,0],void 0,null,1),n.kug("#d8b75a",.17,[0,.64,.78],[2,.9,.9]),n.box(En,.97,.04,2.12,[0,.36,0]),n},rundtisch:()=>{let n=new Bt;return n.zyl("#cdbfa8",.5,.5,.05,[0,.5,0],void 0,null,0,14),n.zyl("#8d7b62",.06,.1,.5),n.zyl("#b8bcc0",.2,.08,.06,[.08,.55,0],void 0,null,0,10),n.kug("#7d2a3c",.05,[.06,.62,.02]),n.kug("#93a24a",.05,[.14,.62,-.04]),n.zyl(ds,.05,.04,.13,[-.24,.55,.1]),n},kohle:()=>{let n=new Bt;n.zyl("#4b4038",.3,.16,.24,[0,.4,0],void 0,null,0,10);for(let t=0;t<3;t++)n.zyl("#4b4038",.02,.02,.45,[Math.cos(t*2.1)*.17,0,Math.sin(t*2.1)*.17]);return n.kug("#ff7b2a",.22,[0,.6,0],[1,.35,1]),n},leuchter:()=>{let n=new Bt;return n.zyl("#7b6234",.02,.02,1.3),n.zyl("#7b6234",.16,.19,.04),n.zyl("#7b6234",.12,.08,.04,[0,1.3,0]),n.kug("#ffc35a",.035,[0,1.39,0],[1,1.7,1]),n},amboss:()=>{let n=new Bt;return n.zyl("#6e4d30",.27,.3,.52),n.box("#54575b",.22,.2,.46,[0,.52,0]),n.add(new qn(.09,.25,6),"#54575b",[0,.64,.34],[Math.PI/2,0,0]),n.box("#ff8a3a",.04,.03,.3,[0,.72,.03]),n},esse:()=>{let n=new Bt;return n.box("#8a6f5a",1.9,.82,1.3),n.box("#2b211b",1.3,.05,.8,[0,.82,0]),n.kug("#ff6a1e",.4,[0,.86,0],[1.2,.3,.8]),n.kug("#ffb347",.22,[0,.92,0],[1.2,.4,.9]),n.box("#75604f",1.9,1.3,.22,[0,.8,-.6]),n.add(new qn(.3,1,8),fi,[1.45,.75,0],[0,0,Math.PI/2]),n},werkbank:()=>{let n=new Bt;n.box(tn,2.6,.1,.8,[0,.82,0]);for(let t of[-1.1,1.1])for(let e of[-.3,.3])n.box(Me,.12,.82,.12,[t,0,e]);return n.box("#c9a56b",.16,.09,1.1,[-.5,.92,0],[0,1.2,0]),n.box(Ai,.3,.03,.08,[.3,.92,.2]),n.box(Me,.04,.04,.35,[.75,.92,0],[0,.5,0]),n.box("#54575b",.1,.08,.14,[.82,.92,-.15],[0,.5,0]),n.kug("#dcc18c",.25,[.2,.03,.7],[1.4,.25,1]),n},radlager:()=>{let n=new Bt;for(let t=0;t<4;t++)Fd(n,[t*.22-.3,.68,0],.6);return n},wagen:()=>Ud(new Bt),geschuetz:()=>{let n=new Bt;n.box(Me,.12,.8,.12,[0,0,0]);for(let t=0;t<3;t++)n.zyl(Me,.04,.04,.85,[Math.sin(t*2.1)*.4,0,Math.cos(t*2.1)*.4],[-Math.cos(t*2.1)*.5,0,Math.sin(t*2.1)*.5]);n.box(tn,.14,.12,1.7,[0,.86,.1],[-.08,0,0]),n.box(Ai,.8,.34,.1,[0,.84,.75]);for(let t of[-1,1])n.zyl("#c9b27a",.07,.07,.42,[t*.3,.8,.75]),n.box(Me,.5,.05,.05,[t*.58,.98,.6],[0,t*.45,0]);return n},uebungspfahl:()=>{let n=new Bt;return n.zyl(Me,.1,.12,1.8,[0,0,0]),n.zyl(Ll,.17,.17,.7,[0,.9,0],void 0,null,0,9),n},aquila:()=>{let n=Nl(new Bt,"adler");return n.box("#b9b0a0",.7,.5,.7),n},signum:()=>Nl(new Bt,"signum"),vexillum:()=>Nl(new Bt,"fahne"),statue:()=>{let n=new Bt,t="#d8d2c4";n.box("#a99f8e",1.1,1.1,1.1);for(let e of[-1,1])n.zyl(t,.1,.08,.9,[e*.13,1.1,0]);return n.zyl(t,.2,.32,.55,[0,1.75,0]),n.zyl(t,.27,.22,.6,[0,2.2,0],void 0,null,0,9,[1,1,.7]),n.kug(t,.15,[0,3,0],[.9,1.1,1]),n.zyl(t,.06,.05,.7,[.27,2.7,0],[.6,0,-.9]),n.zyl(t,.06,.05,.65,[-.28,2.05,0],[0,0,.12]),n},altar:()=>{let n=new Bt;return n.box("#bdb4a4",.8,.18,.7),n.box("#c9c1b2",.6,.8,.5,[0,.18,0]),n.box("#bdb4a4",.76,.16,.66,[0,.98,0]),n.kug("#ff8a2c",.12,[0,1.17,0],[1,.8,1]),n},ofen:()=>{let n=new Bt;return n.add(new Mi(1.25,12,6,0,6.3,0,1.57),"#a08468",[0,.3,0],void 0,[1,.95,1]),n.zyl("#8f7a66",1.3,1.4,.34,[0,0,0],void 0,null,0,12),n.box("#2b1d14",.6,.5,.3,[0,.34,1.08]),n.box("#ff7a26",.42,.16,.1,[0,.34,1.2]),n.box("#8f7a66",1,.3,.9,[0,0,1.6]),n},brotkorb:()=>{let n=new Bt;n.zyl("#a8854b",.4,.3,.25,[0,0,0],void 0,null,0,10);for(let t=0;t<5;t++)n.kug("#b98043",.14,[Math.cos(t*1.3)*.2,.28,Math.sin(t*1.3)*.2],[1,.5,1]);return n},beet:()=>{let n=new Bt;n.box("#4a3626",1.4,.14,5);for(let t=0;t<11;t++)for(let e of[-1,1])n.kug(["#5f7a3a","#7c8f4a","#8a7a9c","#4f6e3c"][(t*3+e+1)%4],.2,[e*.34,.24,-2.25+t*.45],[1,.8,1],null,0,6);return n},busch:()=>{let n=new Bt;return n.kug("#51692f",.4,[0,.32,0],[1,.85,1]),n.kug("#5f7a3a",.28,[.22,.45,.1]),n},verhau:()=>{let n=new Bt;for(let t=0;t<6;t++)n.zyl("#5e4932",.01,.035,.75+t%3*.2,[0,0,0],[(t%3-1)*.55+.35,t*1.05,(t%2-.5)*.8],null,0,4);return n},anbinder:()=>{let n=new Bt;n.box(Me,4,.1,.1,[0,1,0]);for(let t of[-1.9,0,1.9])n.box(Me,.12,1.05,.12,[t,0,0]);return n.box(Me,3,.35,.45,[0,.1,.45]),n.box(Ll,2.9,.08,.38,[0,.42,.45]),n},heu:()=>{let n=new Bt;return n.add(new Mi(1.1,9,5,0,6.3,0,1.57),Ll,[0,0,0],void 0,[1.1,1.25,1]),n},trog:()=>{let n=new Bt;return n.box("#8b7f6e",2.2,.5,.7),n.box("#5d8894",2,.02,.5,[0,.5,0]),n},laterne:()=>{let n=new Bt,t=(e,i=.12)=>[.3,e,i];n.zyl("#8a6a34",.075,.08,.03,t(.56)),n.zyl("#8a6a34",.05,.08,.05,t(.78)),n.zyl("#ffb347",.055,.055,.19,t(.59));for(let e=0;e<3;e++)n.zyl("#8a6a34",.007,.007,.2,[.3+Math.cos(e*2.1)*.07,.59,.12+Math.sin(e*2.1)*.07],void 0,null,0,4);return n.add(new ns(.06,.007,4,9,3.14),"#8a6a34",t(.83)),n},wachfeuer:()=>{let n=new Bt;for(let t=0;t<6;t++)n.zyl("#4a3322",.05,.06,.75,[Math.sin(t*1.05)*.38,.05,Math.cos(t*1.05)*.38],[-Math.cos(t*1.05)*.95,0,Math.sin(t*1.05)*.95],null,0,6);for(let t=0;t<7;t++)n.kug("#8a7f72",.13,[Math.sin(t*.9)*.68,.06,Math.cos(t*.9)*.68],[1,.7,1],null,0,6);return n.add(new qn(.24,.65,7),"#ff8a2c",[0,.42,0]),n.add(new qn(.12,.42,6),"#ffc04a",[.1,.4,.08]),n},kiefer:()=>{let n=new Bt;n.zyl("#8a5a3a",.14,.28,7,[0,0,0],void 0,null,0,7);for(let t=0;t<6;t++){let e=t*2.4,i=t?1.3:0;n.add(new Rs(1.5+t%3*.35,1),["#3d5a3a","#466541","#35513a"][t%3],[Math.cos(e)*i,7+t%4*.8,Math.sin(e)*i],void 0,[1.15,.6,1.15],null,.5)}return n},birke:()=>{let n=new Bt;n.zyl("#d9d4c8",.07,.14,5.5,[0,0,0],void 0,null,0,6);for(let t=0;t<5;t++){let e=t*2.4;n.add(new Rs(1.15,1),t%2?"#7f9a4c":"#8fa858",[Math.cos(e)*.8,4.4+t*.75,Math.sin(e)*.8],void 0,[1,1,1],null,.5)}return n},strauch:()=>{let n=new Bt;for(let t=0;t<4;t++)n.add(new Rs(.9,1),t%2?"#5d7a3d":"#6c8845",[Math.cos(t*1.7)*.8,.7+t%2*.4,Math.sin(t*1.7)*.8],void 0,[1,.8,1],null,.5);return n}},Mx={},Bd=n=>Mx[n]??=Od[n]().fertig(),Wv=Object.keys(Od);var Ci=(n,t,e)=>new X(n,t,e),Be=n=>n[Math.floor(Jn()*n.length)],ye=(n,t)=>n+Jn()*(t-n),gh=(n,t,e)=>Math.max(t,Math.min(e,n)),zd=["#d9ccb0","#cdbb98","#9a3a2a","#b98d5e","#8a7a5e","#e2d9c3","#a5452f"],Bs=["#8d4a38","#6f6a4a","#7a5a3a","#5a6470","#a0764a","#9c8f76"],va=["#7a4a2a","#5a351f","#94602f","#3b2a20","#a9896a","#c9bfae","#6b4630"];function Kv(n,t,{melde:e=()=>{},waehle:i=()=>{},zeigeName:s=()=>{}}={}){let r=Math.min(innerWidth,innerHeight)<600||matchMedia("(pointer: coarse)").matches,a=x=>getComputedStyle(document.documentElement).getPropertyValue(x).trim(),o=matchMedia("(prefers-reduced-motion: reduce)"),c=new Tl({antialias:!0,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(devicePixelRatio,r?1.5:2)),c.shadowMap.enabled=!0,c.shadowMap.type=Cs,c.shadowMap.autoUpdate=!1,c.toneMapping=aa,c.toneMappingExposure=1.08,n.prepend(c.domElement);let l=new Wr,h=new In(32,1,1,4e3),u=t.mauer,d=t.grundrisse,g=x=>(x-526)/1.7125,f=x=>(x-634)/1.7125,v=256,_=new Float32Array(v*4),m=new bs(_,v,1,Zn,_n);m.needsUpdate=!0;let S={heb:{value:m},zeit:{value:0},glut:{value:.6},wasser:{value:0}},R=x=>{x.uniforms.heb=S.heb,x.vertexShader=`attribute float bau; uniform sampler2D heb; varying float vHeb;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHeb = texture2D(heb, vec2((bau + .5) / 256., .5)).r; transformed.y += vHeb * vHeb * 9.;`)},w=(x,y={})=>{let A=new Si({map:x[0],bumpMap:x[1],vertexColors:!0,roughness:.88,side:Sn,...y});return A.onBeforeCompile=E=>{R(E),E.fragmentShader=`varying float vHeb;
`+E.fragmentShader.replace("#include <clipping_planes_fragment>",`if (vHeb > .001) { float d = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (vHeb >= .995 || d < vHeb) discard; }
#include <clipping_planes_fragment>`)},A.customProgramCacheKey=()=>"dach",A},D=new dr({side:Sn});D.onBeforeCompile=x=>{R(x),x.vertexShader=x.vertexShader.replace("#include <project_vertex>",`if (vHeb > .4) transformed.y = -900.;
#include <project_vertex>`)};let C={},p=(x,y=0,A)=>{let E=C[x]??=new ya;return E.kappe=x==="putzrot",E.fuer(y,A)},T=[],O=[],N=[],k=(x,y,A,E=0)=>{let I=T.length+1;return T.push({id:x,nr:I,k:y,h:A,b:new ei(Ci(y[0],E,y[1]),Ci(y[2],A,y[3]))}),O[I]=[],I},H=(x,y,A="dachputz")=>({z:p("dach"+y,x,.16),h:p("dachholz",x),w:p(A,x,.04)}),U=(x,y,A,E,I=0,P,F=.12,z=1)=>(x?O[x]:N).push([y,A,E,I,P,F,z]),q=(x,y)=>Math.atan2(x,y),j=(x,y,A,E=ye(0,6.3),I="mann",P)=>U(x,I,y,A,E,Be(zd),P,ye(.95,1.04)),Q=(x,y,A="estrich")=>p(A,y,.06).kiste(x[0],0,x[1],x[2],.12,x[3]),Z=(x,y)=>{let A=y==="x";return{x:A,l1:A?x[0]:x[1],l2:A?x[2]:x[3],q1:A?x[1]:x[0],q2:A?x[3]:x[2],P:(E,I)=>A?[E,I]:[I,E],r:(E,I)=>A?q(E,I):q(I,E),kiste:(E,I,P,F,z,W,Y)=>{let[gt,at]=[Math.min(I,P),Math.max(I,P)],[tt,et]=[Math.min(F,z),Math.max(F,z)];A?E.kiste(gt,W,tt,at,Y,et):E.kiste(tt,W,gt,et,Y,at)}}},lt=(x,y,A,E,I,P,F,z=[],W=0)=>{let Y=p("tuer",W),gt=A;for(let[at,tt,et,ut,yt]of[...z].sort((ft,Mt)=>ft[0]-Mt[0])){x.kiste(y,gt,at-tt/2,I-P/2,I+P/2,.1,F),et>.15&&x.kiste(y,at-tt/2,at+tt/2,I-P/2,I+P/2,.1,et),x.kiste(y,at-tt/2,at+tt/2,I-P/2,I+P/2,ut,F);for(let ft of[-1,1])x.kiste(Y,at+ft*tt/2-.05,at+ft*tt/2+.05,I-P/2-.03,I+P/2+.03,et,ut+.06);if(x.kiste(Y,at-tt/2,at+tt/2,I-P/2-.03,I+P/2+.03,ut,ut+.1),yt==="zu"&&x.kiste(Y,at-tt/2,at+tt/2,I-.03,I+.03,et,ut),yt==="laden")for(let ft of[-1,1])x.kiste(Y,at+ft*tt*.52,at+ft*tt*1.02,I+P/2,I+P/2+.05,et,ut);gt=at+tt/2}x.kiste(y,gt,E,I-P/2,I+P/2,.1,F)},rt=[[104,627,951,641],[518.5,641,533.5,1e3],[518.5,128,533.5,510],[158,448.5,902,453],[484,509,574,602],[518.5,601,533.5,628],[156,162,166,948],[894,162,904,948],[166,162,894,172],[166,938,894,948]].map(x=>[g(x[0]),f(x[1]),g(x[2]),f(x[3])]),ht=[],Et=[],Ft=0;for(let x of t.baracken){let y=Z(x.k,x.ri),{l1:A,l2:E,q1:I,q2:P}=y,F=x.v||1,z=.24,W=2.7,Y=[...x.k];if(x.v){let Dt=F>0?P+2.6:I-2.6;Y[y.x?F>0?3:1:F>0?2:0]=Dt}let gt=k(x.g,Y,4.7),at=p("lehm",gt,.06),tt=p("lehm",gt,.03),et=F>0?P-z/2:I+z/2,ut=F>0?I+z/2:P-z/2,yt=et-F*2.75,ft=(E-A-z)/x.n;Q(x.k,gt),ht.push(x.k);let Mt=[...Array(x.n).keys()].map(Dt=>A+z/2+ft*(Dt+.5));lt(y,at,A,E,et,z,W,Mt.flatMap(Dt=>[[Dt-.75,.95,.1,2.05,Jn()<.55?"zu":""],[Dt+1,.55,1.35,1.95]]),gt),lt(y,at,A,E,ut,z,W,Mt.map(Dt=>[Dt,.5,1.75,2.2]),gt),x.eins||lt(y,tt,A,E,yt,.16,W,Mt.map(Dt=>[Dt+.55,.9,.1,2.05,""]),gt);for(let Dt=0;Dt<=x.n;Dt++){let ce=A+z/2+ft*Dt,se=Dt&&Dt<x.n?.16:z;y.kiste(Dt&&Dt<x.n?tt:at,ce-se/2,ce+se/2,I+z,P-z,.1,W)}if(x.v){let Dt=et+F*2.45,ce=Math.round((E-A)/1.85),se=p("holz",gt);for(let Pe=0;Pe<=ce;Pe++){let[Ze,on]=y.P(A+.2+(E-A-.4)*Pe/ce,Dt);se.pfosten(Ze,on,2.15,.16)}y.kiste(se,A,E,Dt-.1,Dt+.1,2.1,2.28)}let vt=y.x?Y[3]-Y[1]:Y[2]-Y[0],$t=x.v?F>0?4.1/vt:1-4.1/vt:.5;Fn(H(gt,"schindel","dachlehm"),Y,x.ri,x.v<0?2.25:2.75,x.v>0?2.25:2.75,4.6,{m:$t,ue:.35,uf:.12,firstziegel:!1});{let Dt=p("dachschindel",gt),ce=p("dachholz",gt),se=F>0?I+4.1:P-4.1;for(let Pe=0;Pe<x.n;Pe+=2){let Ze=Mt[Pe]+ft/2;y.kiste(ce,Ze-.45,Ze+.45,se-.28,se+.28,4.4,4.78),y.kiste(Dt,Ze-.6,Ze+.6,se-.48,se+.48,4.78,4.86)}}let xe=ut+F*.14,Lt=F*1;for(let[Dt,ce]of Mt.entries()){let se=(on,Yi,zl,kl,Gl,Hl,Vd)=>{let[Wd,Xd]=y.P(ce+Yi,zl);U(gt,on,Wd,Xd,y.r(kl,Gl),Hl,Vd)};if(x.eins){se(Be(["sackstapel","fass","kiste"]),-.9,xe+Lt*1.3,0,F),se(Be(["werkbank","regal","truhe"])==="regal"?"rollenregal":"werkbank",.6,xe+Lt*4.4,0,F),se("fass",1.3,xe+Lt*6.2,0,F);continue}for(let on of[-1,1])for(let Yi of[1.05,3.05])se("stockbett",on*(ft/2-.5),xe+Lt*Yi,0,F,Be(Bs));se("herd",-.75,yt-Lt*.6,0,-F),se("hocker",.1,xe+Lt*1.6,1,.3),Dt%2&&se("truhe",0,xe+Lt*.45,0,F),se("schildwand",ft/2-.3,yt+Lt*1.3,-1,0),se("pilenstand",-ft/2+.22,yt+Lt*1.2,1,0),se("helmbrett",-.75,yt+Lt*.28,0,F),se("amphore",-ft/2+.35,et-Lt*.4,0,1),se(Dt%3?"sack":"korb",ft/2-.4,yt+Lt*.35,0,1);let[Pe,Ze]=y.P(ce+ye(-.5,.5),xe+Lt*ye(1,3.4));Jn()<.75&&j(gt,Pe,Ze)}if(x.v){for(let Dt of Mt)if(Ft++%5===0){let[ce,se]=y.P(Dt-.75,et+F*.9);Et.push([ce,1.3,se,.28])}}if(x.v)for(let Dt=0;Dt<(r?1:3);Dt++){let[ce,se]=y.P(ye(A+2,E-2),et+F*ye(.8,3.4));if(j(0,ce,se,void 0,void 0,.06),Jn()<.5){let Pe=ye(A+2,E-2),[Ze,on]=y.P(Pe,et+F*.4);U(0,Be(["bank","fass","kiste","korb","amphore"]),Ze,on,y.r(0,F),void 0,.04)}}}let Kt=0;for(let x of t.koepfe){let y=x.k,A=Z(y,x.ri),{l1:E,l2:I,q1:P,q2:F}=A,z=k(x.g==="k1x"?"k1x":"kopf",y,5.2),W=p("putz",z,.05),Y=.26,gt=2.9;Q(y,z),ht.push(y);let at=I-E,tt=(P+F)/2;if(x.plan){Kt++;for(let ut of d["kopf"+Kt].w)W.prisma(ut,.05,gt)}else{let ut=[.17,.5,.83].map(ft=>E+at*ft);lt(A,W,E,I,P+Y/2,Y,gt,ut.map(ft=>[ft,.6,1.35,2,""]),z),lt(A,W,E,I,F-Y/2,Y,gt,ut.map(ft=>[ft,.6,1.35,2,""]),z);let yt={...A,P:null,kiste:(ft,Mt,vt,$t,xe,Lt,Dt)=>A.kiste(ft,$t,xe,Mt,vt,Lt,Dt)};for(let ft of[E+Y/2,I-Y/2])lt(yt,W,P+Y,F-Y,ft,Y,gt,[[tt,1.1,.1,2.15,""]],z);for(let ft of[-1,1]){lt(A,W,E+Y,I-Y,tt+ft*.85,.16,gt,ut.map(Mt=>[Mt+ft*1.4,.9,.1,2.1,""]),z);for(let Mt of[1/3,2/3])A.kiste(W,E+at*Mt-.08,E+at*Mt+.08,tt+ft*.93,ft>0?F-Y:P+Y,.1,gt)}}Fn(H(z,"ziegel"),y,x.ri,2.95,2.95,5.3,{ue:.5,uf:.3});let et=(ut,yt,ft,Mt,vt,$t,xe)=>{let[Lt,Dt]=A.P(E+at*yt,tt+(F-P)/2*ft);U(z,ut,Lt,Dt,A.r(Mt,vt),$t,xe)};et("bett",.06,.66,1,0,Be(Bs)),et("truhe",.22,.8,0,-1),et("leuchter",.27,.3,0,1),et("schreibpult",.48,.6,0,1),et("rollenregal",.5,.86,0,-1),et("kline",.75,.72,1,0,"#8d3a30"),et("rundtisch",.84,.55,0,1),et("kline",.91,.72,0,-1,"#8d3a30"),et("herd",.1,-.7,0,1),et("amphore",.2,-.85,0,1),et("amphore",.23,-.8,0,1),et("tisch",.5,-.6,0,1),et("hocker",.56,-.5,0,1),et("stockbett",.74,-.65,0,1,Be(Bs)),et("stockbett",.92,-.65,0,1,Be(Bs)),et("kohle",.42,.4,0,1);{let[ut,yt]=A.P(E+at*.52,tt+1.6);j(z,ut,yt,void 0,"zenturio");let[ft,Mt]=A.P(E+at*.14,tt-2.2);j(z,ft,Mt)}}for(let x of t.tabernae){let y=x.k,A=x.s==="n"||x.s==="s"?"x":"z",E=Z(y,A),{l1:I,l2:P,q1:F,q2:z}=E,W=x.s==="s"||x.s==="o"?1:-1,Y=.26,gt=3,at=[...y];x.p&&(at[E.x?W>0?3:1:W>0?2:0]=W>0?z+4:F-4);let tt=k(x.g,at,5.4),et=p("putz",tt,.05),ut=W>0?z:F,yt=W>0?F:z,ft=(P-I-Y)/x.n;Q(y,tt),ht.push(y),E.kiste(et,I,P,yt,yt+W*Y,.1,gt);let Mt=p("holz",tt),vt=p("tuer",tt);E.kiste(Mt,I,P,ut-W*Y,ut,2.55,gt);for(let Lt=0;Lt<=x.n;Lt++){let Dt=I+Y/2+ft*Lt;E.kiste(et,Dt-Y/2,Dt+Y/2,F,z,.1,gt),E.kiste(et,Math.max(I,Dt-.7),Math.min(P,Dt+.7),ut-W*Y,ut,.1,2.55)}for(let Lt=0;Lt<x.n;Lt++){let Dt=I+Y/2+ft*(Lt+.5),ce=Math.floor(Jn()*6);ce<2?E.kiste(vt,Dt-ft/2+.7,Dt+(ce?0:ft/2-.7),ut-W*.16,ut-W*.1,.1,2.55):E.kiste(vt,Dt-ft/2+.8,Dt+.2,ut-W*.75,ut-W*.2,.1,1);let se=(Pe,Ze,on,Yi=W,zl,kl)=>{let[Gl,Hl]=E.P(Dt+Ze,yt+W*on);U(tt,Pe,Gl,Hl,E.r(0,Yi),zl,kl)};for(let[Pe,Ze,on]of[[["sackstapel",0,1.2],["fass",-1.6,3.2],["fass",-1.6,4.1],["korb",1.5,4.6]],[["fass",-1.5,.8],["fass",-.6,.8],["fass",.3,.8],["amphore",1.6,.5],["amphore",1.25,.5],["amphore",1.6,.95],["tisch",0,4]],[["schreibpult",0,4],["rollenregal",0,.5],["truhe",1.5,2.2],["leuchter",-1.3,3.6]],[["werkbank",0,1],["holzstapel",-1.7,4],["radlager",1.3,4]],[["pilenstand",-.9,.5],["pilenstand",.7,.5],["schildwand",0,2.4],["helmbrett",0,4.6]],[["amboss",.3,3.6],["esse",0,1],["kiste",1.6,4.6]]][ce])se(Pe,Ze,on);{let[Pe,Ze]=E.P(Dt+.6,ut-W*1.8);j(tt,Pe,Ze,E.r(0,W))}}if(x.p){let Lt=ut+W*3.8,Dt=Math.max(2,Math.round((P-I)/2.45));for(let ce=0;ce<=Dt;ce++){let[se,Pe]=E.P(I+.25+(P-I-.5)*ce/Dt,Lt);Mt.pfosten(se,Pe,2.5,.24),Mt.kiste(se-.2,0,Pe-.2,se+.2,.22,Pe+.2),Mt.kiste(se-.19,2.42,Pe-.19,se+.19,2.55,Pe+.19)}E.kiste(Mt,I,P,Lt-.13,Lt+.13,2.52,2.74);for(let ce=0;ce<x.n*.7;ce++){let[se,Pe]=E.P(ye(I+1,P-1),ut+W*ye(.6,1));if(U(0,Be(["fass","kiste","amphore","korb","sack","bank"]),se,Pe,E.r(0,W),void 0,.05),Jn()<.55){let[Ze,on]=E.P(ye(I+1,P-1),ut+W*ye(1.5,3));j(0,Ze,on,void 0,void 0,.05)}}}let $t=E.x?at[3]-at[1]:at[2]-at[0],xe=x.p?W>0?(z-F)/2/$t:1-(z-F)/2/$t:.5;Fn(H(tt,"schindel"),at,A,W<0&&x.p?2.7:3.1,W>0&&x.p?2.7:3.1,5.4,{m:xe,ue:.4,uf:.15,firstziegel:!1})}for(let x of t.speicher){let y=x.k,A=x.ri==="x",E=Z(y,x.ri),{l1:I,l2:P,q1:F,q2:z}=E,W=A?[y[0]-2.4,y[1],y[2]+2.4,y[3]]:[y[0],y[1]-2.4,y[2],y[3]+2.4],Y=k("speicher:"+x.nr,W,8),gt=p("holz",Y),at=p("bretter",Y),tt=(F+z)/2;ht.push(y);for(let et=0;et<29;et++){let ut=I+.6+(P-I-1.2)*et/28;for(let yt=0;yt<7;yt++){let[ft,Mt]=E.P(ut,F+.5+(z-F-1)*yt/6);gt.pfosten(ft,Mt,.9,.24)}}E.kiste(at,I,P,F,z,.88,1.05);for(let et of[F+.12,z-.12]){E.kiste(at,I,P,et-.12,et+.12,1,4.5);for(let ut=I+.3;ut<P;ut+=2.9)E.kiste(gt,ut-.14,ut+.14,et-.24,et+.24,.1,4.5);for(let ut=I+1.7;ut<P-1;ut+=2.9)E.kiste(p("tuer",Y),ut-.5,ut+.5,et-.15,et+.15,3.4,3.75)}for(let[et,ut]of[[I,-1],[P,1]]){for(let yt of[-1,1])E.kiste(at,et-.12,et+.12,tt+yt*1.6,tt+yt*(z-F)/2,1,4.5);E.kiste(at,et-.12,et+.12,tt-1.6,tt+1.6,3.6,4.5),E.kiste(at,et,et+ut*2.4,F+1,z-1,.84,1.03);for(let yt of[F+1.4,z-1.4]){let[ft,Mt]=E.P(et+ut*2.2,yt);gt.pfosten(ft,Mt,4.5,.4)}for(let yt=0;yt<4;yt++)E.kiste(at,et+ut*2.4,et+ut*(2.75+yt*.32),tt-1.3,tt+1.3,0,.84-yt*.2)}Fn(H(Y,"ziegel","dachbretter"),W,x.ri,4.6,4.6,7.9,{ue:1.1,uf:.5});for(let et=I+2.2;et<P-1.5;et+=2.75)for(let ut of[-1,1]){let[yt,ft]=E.P(et,tt+ut*3.6);U(Y,"sackstapel",yt,ft,E.r(0,ut),void 0,1.05);let[Mt,vt]=E.P(et,tt+ut*5.3);U(Y,"sackstapel",Mt,vt,E.r(0,ut),void 0,1.05)}for(let et=0;et<4;et++){let[ut,yt]=E.P(ye(I+3,P-3),tt+ye(-1,1));j(Y,ut,yt,E.r(Be([-1,1]),0),Be(["lasttraeger","mann"]),1.05);let[ft,Mt]=E.P(P+4+et*1.4,tt+ye(-2,2));j(0,ft,Mt,E.r(-1,0),"lasttraeger",.05)}}let st=(x,y,A,E,I,P)=>{let F=at=>x[0]+(at-y)/(E-y)*(x[2]-x[0]),z=at=>x[1]+(at-A)/(I-A)*(x[3]-x[1]),W=at=>x[0]+(at-A)/(I-A)*(x[2]-x[0]),Y=at=>x[3]-(at-y)/(E-y)*(x[3]-x[1]),gt=(at,tt,et,ut)=>P?[W(tt),Y(et),W(ut),Y(at)]:[F(at),z(tt),F(et),z(ut)];return gt.p=(at,tt)=>P?[W(tt),Y(at)]:[F(at),z(tt)],gt.r=(at,tt)=>P?q(tt,-at):q(at,tt),gt},Nt=(x,y)=>{let A=x.length,E=0;for(let P=0;P<A;P++){let F=x[P],z=x[(P+1)%A];E+=F[0]*z[1]-z[0]*F[1]}let I=E>0?1:-1;return x.map((P,F)=>{let z=x[(F+A-1)%A],W=x[(F+1)%A],Y=(et,ut)=>{let yt=ut[0]-et[0],ft=ut[1]-et[1],Mt=Math.hypot(yt,ft)||1;return[-ft/Mt*I,yt/Mt*I]},gt=Y(z,P),at=Y(P,W),tt=Math.max(.35,1+gt[0]*at[0]+gt[1]*at[1]);return[P[0]+(gt[0]+at[0])/tt*y,P[1]+(gt[1]+at[1])/tt*y]})},Xt=x=>{let y=0;for(let A=0;A<x.length;A++){let E=x[A],I=x[(A+1)%x.length];y+=E[0]*I[1]-I[0]*E[1]}return Math.abs(y/2)},Qt=x=>{let y=(E,I,P)=>(I[0]-E[0])*(P[1]-E[1])-(I[1]-E[1])*(P[0]-E[0]),A=x.length;for(let E=0;E<A;E++)for(let I=E+2;I<A;I++){if(!E&&I===A-1)continue;let[P,F,z,W]=[x[E],x[E+1],x[I],x[(I+1)%A]];if(y(P,F,z)*y(P,F,W)<0&&y(z,W,P)*y(z,W,F)<0)return!0}return!1},Ot={ok:0,voll:0},ue=x=>{for(let y of[.16,.11,.07,.035]){let A=[Nt(x[0],y),...x.slice(1).map(z=>Nt(z,-y))];if(A.some(Qt))continue;let E=A.map(z=>z.map(W=>new qt(W[0],W[1])));On.isClockWise(E[0])&&E[0].reverse();for(let z=1;z<E.length;z++)On.isClockWise(E[z])||E[z].reverse();let I=E.flat(),P=0;for(let[z,W,Y]of On.triangulateShape(E[0],E.slice(1)))P+=Math.abs((I[W].x-I[z].x)*(I[Y].y-I[z].y)-(I[W].y-I[z].y)*(I[Y].x-I[z].x))/2;let F=Xt(A[0])-A.slice(1).reduce((z,W)=>z+Xt(W),0);if(Math.abs(P-F)<F*.015+.02)return Ot.ok++,A}return Ot.voll++,x},Le=(x,y,A,E="putz",I=A)=>{let P=p(E,y,.03),F=p("holz",y);for(let z of d[x].w){let W=z[0].map(at=>at[0]),Y=z[0].map(at=>at[1]);if(Math.max(...W)-Math.min(...W)<1.3&&Math.max(...Y)-Math.min(...Y)<1.3){let at=(Math.max(...W)+Math.min(...W))/2,tt=(Math.max(...Y)+Math.min(...Y))/2;F.pfosten(at,tt,I,.42)}else P.prisma(ue(z),.05,A)}},Zt=(x,y,A)=>E=>{for(let[I,P,F,z=0,W=1,Y,gt]of E){let[at,tt]=y.p(P,F);I==="mann"||I==="offizier"?j(x,at,tt,y.r(z,W),I):U(x,I,at,tt,y.r(z,W),Y,gt??A)}},Te=(x,y,A,E,I=.3)=>{let P=p("dachputz",x),F=p("dachholz",x),z=p("dachdunkel",x);for(let[W,Y,gt,at,tt]of[[y[0],y[1],y[2],y[1]+I,1],[y[0],y[3]-I,y[2],y[3],1],[y[0],y[1],y[0]+I,y[3],0],[y[2]-I,y[1],y[2],y[3],0]]){P.kiste(W,A,Y,gt,E,at);let et=tt?gt-W:at-Y,ut=Math.floor(et/2.6),yt=(A+E)/2+.1,ft=Math.min(.42,(E-A)*.3);for(let Mt=0;Mt<ut;Mt++){let vt=(tt?W:Y)+et*(Mt+.5)/ut;tt?(z.kiste(vt-.45,yt-ft,Y-.02,vt+.45,yt+ft,at+.02),F.kiste(vt-.55,yt-ft-.1,Y-.05,vt+.55,yt-ft,at+.05)):(z.kiste(W-.02,yt-ft,vt-.45,gt+.02,yt+ft,vt+.45),F.kiste(W-.05,yt-ft-.1,vt-.55,gt+.05,yt-ft,vt+.55))}}};{let x=d.principia.k,y=st(x,170,206,828,935),A=k("principia",x,9),E=Zt(A,y),I=H(A,"ziegel");Q(y(170,206,828,520),A,"platten"),Q(y(170,520,828,922),A,"kies"),ht.push(x),Le("principia",A,3.1,"putzrot",3.1),Fn(I,y(170,206,828,365),"x",3.3,3.3,5.7);let P=y(170,365,828,520);Te(A,P,3.1,6.1),Fn(I,P,"x",6.1,6.1,9);let F=y(428,200,572,372);p("dachputz",A).kiste(F[0],3.1,F[1],F[2],5.6,F[3]),Fn(I,F,"z",5.6,5.6,8,{uf:.3}),us(I,y(170,524,828,935),y(300,580,712,805),3.1,3.1,5),E([["aquila",473,235],["signum",447,238],["signum",458,238],["signum",488,238],["signum",500,238],["vexillum",440,262,1,0],["statue",473,262,0,1,void 0,.12],["altar",473,325],["legionaer",445,345],["legionaer",500,345],["leuchter",450,300],["leuchter",498,300],["truhe",545,250],["truhe",545,285],["truhe",545,320]]);for(let[z,W]of[[215,270],[290,270],[370,270],[620,270],[660,320],[720,270],[795,270]])E([["schreibpult",z,W],["rollenregal",z,226],["leuchter",z+28,W+40],["mann",z,W+22,0,-1]]);E([["bank",795,440,-1,0],["offizier",785,462,-1,0],["zenturio",770,485,-1,0],["vexillum",806,490,-1,0],["statue",210,465,1,0],["altar",505,745],["statue",380,660],["statue",645,660],["busch",330,620],["busch",690,620],["busch",330,780],["busch",690,780]]);for(let z=0;z<26;z++)E([[z%6?"mann":"legionaer",ye(560,740),ye(432,505),1,0]]);for(let z=0;z<9;z++)E([["mann",ye(330,690),ye(620,780),ye(-1,1),ye(-1,1)]]);for(let z of[474,535]){let[W,Y]=y.p(z,952);U(0,"legionaer",W,Y,y.r(0,1),void 0,.05)}}{let x=d.fabrica.k,y=st(x,113,377,1600,1767,1),A=y(113,1767,1600,1868),E=k("fabrica",[x[0],x[1],A[2],x[3]],7.4),I=Zt(E,y),P=H(E,"schindel"),F=p("holz",E);Q(x,E,"erde"),ht.push(x),Le("fabrica",E,3.7,"lehm",4);let z=y(113,1500,1600,1767);us(P,y(113,377,1600,1500),y(455,716,1250,1430),4,3.7,7.2),Fn(P,[z[0],z[1],A[2],z[3]],"z",4,2.9,6.6,{m:(z[2]-z[0])/2/(A[2]-z[0]),uf:.3,firstziegel:!1});for(let Y of[142,210,288,356,432,511,587,666,742,811,905,977,1053,1133,1208,1284,1363,1441,1516,1595]){let gt=y.p(Y,1855);F.pfosten(gt[0],gt[1],2.8,.28)}{let Y=p("dachholz",E),gt=p("dachschindel",E);for(let[at,tt]of[[284,700],[284,950],[284,1200],[500,546],[800,546],[1100,546],[1425,700],[1425,950],[1425,1200]]){let[et,ut]=y.p(at,tt);Y.kiste(et-.9,6.7,ut-.9,et+.9,7.7,ut+.9),gt.kiste(et-1.25,7.7,ut-1.25,et+1.25,7.85,ut+1.25)}}for(let Y of[560,760,960,1160,1360])I([["esse",160,Y,1,0],["amboss",235,Y+20,1,0],["schmied",275,Y+20,-1,0],["fass",165,Y+75],["werkbank",318,Y+95,0,1],["mann",318,Y+130,0,-1]]);for(let Y of[420,620,820,1020,1220])I([["werkbank",Y,412,0,1],["mann",Y,452,0,-1],["schildwand",Y+75,405,0,1],["pilenstand",Y+80,560,0,1],["kiste",Y-60,560],["mann",Y+20,575,ye(-1,1),-1]]);for(let Y of[640,860,1080,1300])I([["wagen",1455,Y,0,1],["radlager",1560,Y,-1,0],["mann",1395,Y+20,1,0],["balken",1300,Y+60,0,1],["geschuetz",1545,Y+105,-1,0]]);I([["holzstapel",560,850,1,0],["holzstapel",560,950,1,0],["holzstapel",560,1050,1,0],["balken",760,800,0,1],["balken",850,800,0,1],["wagen",1050,1e3,1,1],["wagen",900,1200,-1,1],["geschuetz",700,1220,0,1],["geschuetz",620,1280,0,1],["trog",1130,1320],["mann",980,1080,1,0],["mann",780,1180,-1,0],["mann",700,960,1,0],["hund",860,1040,1,1]]);for(let[Y,gt]of[[190,0],[540,3],[850,0],[1130,3],[1490,0]])I(gt?[["kiste",Y-120,1560],["kiste",Y-60,1560],["kiste",Y+10,1560],["kiste",Y+110,1560],["kiste",Y+110,1600],["fass",Y+130,1700],["fass",Y+85,1700],["mann",Y,1650,0,-1],["tisch",Y+20,1690,0,1]]:[["schreibpult",Y,1650],["rollenregal",Y,1540],["offizier",Y+30,1620,0,1]]);let W=y(449,1645,540,1714);p("dunkel",E).kiste(W[0],.1,W[1],W[2],.14,W[3]);for(let Y=0;Y<6;Y++)I([["kiste",470+Y%3*25,1662+(Y>>1)*14,0,1,void 0,.14]])}let He=[];{let x=d.hospital.k,y=st(x,97,52,613,881,1),A=k("hospital",x,6.6),E=Zt(A,y),I=H(A,"ziegel");Q([x[0]+1,x[1]+1,x[2]-1,x[3]-1],A,"bretter"),ht.push(x),Le("hospital",A,2.9,"putzrot");let P=y(97,52,613,881),F=y(156,112,558,826),z=y(220,170,504,768),W=y(268,178,450,705);p("garten",A).kiste(W[0]+.3,.1,W[1]+.3,W[2]-.3,.15,W[3]-.3),us(I,P,F,3.05,3.05,4.7,.45,.2),Te(A,F,2.9,4.5),Te(A,z,2.9,4.5),us(I,F,z,4.55,4.55,6.4,.3),us(I,z,W,3.05,3.05,4.5,.2,.45);let Y=(tt,et,ut,yt,ft,Mt)=>{let vt=Math.sign(yt-ut),$t=ut+vt*12,xe=et-tt>33?4:3,Lt=(Dt,ce,se,Pe,Ze,on,Yi)=>E(ft?[[Dt,se,ce,Ze,Pe,on,Yi]]:[[Dt,ce,se,Pe,Ze,on,Yi]]);for(let Dt=0;Dt<xe;Dt++){let ce=tt+5+(et-tt-10)*(Dt+.5)/xe;Lt("liege",ce,$t,0,-vt),(Mt*5+Dt*3)%7<4?Lt("kranker",ce,$t,0,-vt,Be(Bs),.12):Lt("liegedecke",ce,$t,0,-vt,Be(Bs))}Lt(Mt%2?"arzneiregal":"waschtisch",tt+9,yt-vt*5,0,-vt),Lt("hocker",et-9,yt-vt*8,0,1),Mt%3===0&&Lt("pfleger",(tt+et)/2,yt-vt*9,0,-vt)},gt=0,at=(tt,et,ut,yt)=>tt.forEach(([ft,Mt])=>Y(ft,Mt,et,ut,yt,gt++));at([[62,112],[137,176],[176,216],[238,274],[274,315],[338,376],[376,413],[435,472],[472,514],[537,574],[574,612],[633,674]],600,567,1),at([[269,307],[327,367],[367,406],[430,469],[469,510],[530,570],[570,611],[631,672],[710,748],[769,807]],111,150,1),at([[178,215],[237,270],[270,312],[331,370],[370,408],[428,465],[465,500],[520,552],[552,592],[612,652],[652,688]],455,495,1),at([[242,281],[281,317],[342,376],[376,415],[436,471],[471,510],[531,568],[568,602],[625,664],[664,697]],266,230,1),at([[156,187],[209,245],[245,286],[306,343],[374,412],[434,472],[472,510],[531,563]],64,106,0),at([[156,189],[209,245],[245,285],[303,343],[380,421],[441,477],[477,509],[536,563]],870,834,0),E([["behandlung",330,738,1,0],["behandlung",385,738,1,0],["kranker",330,738,1,0,void 0,.42],["arzt",330,750,0,-1],["pfleger",342,728,0,1],["arzt",385,751,0,-1],["herd",308,726],["herd",405,726],["arzneiregal",358,722],["arzneiregal",345,722],["leuchter",316,744],["leuchter",398,744],["waschtisch",360,756],["arzneiregal",282,726],["waschtisch",282,750],["arzneiregal",433,726],["fass",440,750]]);for(let[tt,et]of[[130,90],[130,130],[130,165]])E([["arzneiregal",tt,et,1,0],["tisch",tt+8,et+12,1,0],["korb",tt-10,et+15]]);for(let tt of[215,245])E([["fass",122,tt],["sack",138,tt+6],["kiste",126,tt+12]]);for(let tt of[140,797])for(let et of[200,260,330,400,470])E([["kohle",et,tt],[et%3?"pfleger":"mann",et+22,tt+4,1,0]]);for(let tt of[186,531])for(let et=180;et<780;et+=75)E([["bank",tt-14,et,1,0],["kohle",tt,et+34],[et%2?"pfleger":"mann",tt+8,et+20,0,et%4<2?1:-1]]);for(let tt=292;tt<440;tt+=24)for(let et=205;et<690;et+=56)Math.abs(tt-358)>14&&Math.abs(et-445)>26&&E([["beet",tt,et,0,1,void 0,.14]]);E([["brunnen",358,445],["pfleger",340,300,0,1],["pfleger",372,560,0,-1],["mann",358,390,0,1],["bank",358,215],["bank",358,680,0,-1],["mann",358,230,0,1],["korb",347,306],["busch",285,190],["busch",432,190],["busch",285,695],["busch",432,695]]),He.push(A)}let _e=(x,y,A,E,I,P=3)=>{let F=d[x].k,z=k(y,F,P+2.2),W=H(z,"ziegel");Q(F,z,"platten"),ht.push(F),Le(x,z,P-.05,"putzrot",2.65),us(W,E,A,P,2.75,P+1.95,.45,.3);for(let Y of I)Fn(W,Y,"z",P,P,P+(Y[2]-Y[0])*.2,{uf:.3});return p("garten",z).kiste(A[0]+.7,.1,A[1]+.7,A[2]-.7,.16,A[3]-.7),z},We=(x,y,A,E=1)=>x([["kline",y-17,A,0,1,"#8d3a30"],["kline",y,A-14,1,0,"#8d3a30"],["kline",y+17,A,0,1,"#8d3a30"],["rundtisch",y,A+3],["leuchter",y-28*E,A-14],["mann",y+4,A+22,0,-1]]),De=(x,y,A)=>x([["herd",y,A-14],["tisch",y,A+10],["amphore",y+20,A-18],["amphore",y+24,A-12],["korb",y-18,A+12],["fass",y-20,A-14],["mann",y,A,0,-1]]),sn=(x,y,A)=>x([["schreibpult",y,A,-1,0],["rollenregal",y+18,A,-1,0],["mann",y+8,A+3,-1,0]]),ee=(x,y,A,E)=>x([["bett",y,A,0,1,E||Be(Bs)],["truhe",y+18,A-12],["leuchter",y+14,A+12]]);{let x=d.haus1.k,y=st(x,120,125,555,435),A=_e("haus1","haus1",y(203,234,364,347),y(120,125,383,435),[y(383,125,470,435),y(470,125,555,435)]),E=Zt(A,y);De(E,162,168),We(E,281,170),ee(E,152,238),ee(E,152,290),E([["altar",150,400],["bank",140,345],["mann",160,380,1,0],["altar",290,256],["statue",284,290],["busch",220,255],["busch",345,255],["busch",220,328],["busch",345,328],["beet",250,292],["beet",318,292],["offizier",300,312,0,1]]),ee(E,228,405),ee(E,296,405);for(let P of[150,190,280,375,412])sn(E,520,P);ee(E,412,185,"#7d2018"),E([["schreibpult",412,258],["rollenregal",412,240],["tisch",412,305],["truhe",412,355],["truhe",412,400],["mann",460,300,0,1],["mann",485,220,0,1]]),x=d.haus4.k,y=st(x,890,775,1325,1083),A=_e("haus4","haus4",y(973,883,1134,998),y(890,775,1152,1083),[y(1152,775,1238,1083),y(1238,775,1325,1083)]),E=Zt(A,y),De(E,928,818),We(E,1010,822),ee(E,1118,830),ee(E,920,885),ee(E,975,1050),ee(E,1040,1050),ee(E,1118,1050),E([["altar",925,1040],["mann",928,980,0,1],["brunnen",1054,940],["busch",990,905],["busch",1115,905],["busch",990,980],["busch",1115,980],["beet",1015,942],["beet",1093,942],["offizier",1075,975,0,1]]);for(let P of[798,838,895,952,995,1033,1067])sn(E,1292,P);ee(E,1180,820,"#7d2018"),E([["schreibpult",1180,885],["rollenregal",1180,867],["tisch",1180,945],["truhe",1180,1020],["mann",1222,930,0,1]]),x=d.haus2.k,y=st(x,918,116,1366,436),A=_e("haus2","haus2",y(925,242,1038,356),y(918,116,1068,436),[y(1068,116,1164,436)]),E=Zt(A,y),us(H(A,"ziegel"),y(1166,116,1366,436),y(1202,216,1332,288),3,3,5,.45,.3);{let P=y(1217,232,1250,271);p("becken",A).kiste(P[0],.1,P[1],P[2],.3,P[3])}We(E,976,170),De(E,1118,160),E([["altar",960,410,1,0],["mann",1010,412,-1,0],["statue",980,300],["busch",940,262],["busch",1015,262],["busch",940,335],["busch",1015,335],["offizier",1e3,325,0,1],["schreibpult",1290,252],["offizier",1290,240,0,1]]),ee(E,1050,170),ee(E,1095,300),ee(E,1140,300),sn(E,1240,140),sn(E,1325,150),sn(E,1225,400),sn(E,1325,380),E([["werkbank",1230,350],["tisch",1325,345],["mann",1260,400,0,-1],["balken",1300,410,1,0]]),x=d.haus3.k,y=st(x,118,845,553,1082),A=_e("haus3","haus3",y(186,926,398,1013),y(118,845,412,1082),[y(412,845,485,1082),y(485,845,553,1082)]),E=Zt(A,y),De(E,165,878),We(E,370,878),ee(E,236,878),ee(E,297,878,"#7d2018"),ee(E,146,950),E([["altar",240,1038],["mann",270,1036,1,0],["brunnen",292,968],["statue",235,968,1,0],["statue",350,968,-1,0],["busch",200,945],["busch",385,945],["busch",200,995],["busch",385,995],["beet",262,968],["beet",322,968],["offizier",292,998,0,1],["mann",310,1e3,-1,0]]),ee(E,262,1064);for(let P of[880,915,965,1020,1055])sn(E,522,P);E([["schreibpult",438,878],["rollenregal",438,858],["tisch",438,1040],["truhe",438,1065],["mann",474,940,0,1],["offizier",474,1e3,0,-1]]);let I=(P,F,z,W,Y)=>{x=d[P].k,y=st(x,...z),A=_e(P,F,y(...W),x,[],2.95),Y(Zt(A,y))};I("zent1","zent1",[148,150,459,356],[236,212,392,264],P=>{We(P,330,175),De(P,180,175),ee(P,182,250,"#7d2018"),ee(P,182,320),P([["schreibpult",428,253,-1,0],["kohle",445,215],["rollenregal",420,206],["altar",310,240],["busch",252,226],["busch",375,226],["busch",252,252],["busch",375,252],["zenturio",335,240,0,1],["mann",280,245,1,0],["tisch",345,320],["truhe",300,330],["vexillum",400,310]]),ee(P,250,320),ee(P,430,325)}),I("zent2","zent",[1240,183,1500,423],[1325,258,1440,350],P=>{ee(P,1280,212),We(P,1450,212),ee(P,1280,290,"#7d2018"),De(P,1275,390),ee(P,1465,392),P([["schreibpult",1375,390],["rollenregal",1375,412,0,-1],["altar",1382,305],["busch",1345,325],["busch",1420,325],["zenturio",1400,300,0,1]])}),I("zent3","zent",[925,182,1192,424],[1006,262,1132,352],P=>{ee(P,970,212),We(P,1090,220),De(P,950,390),ee(P,1162,300,"#7d2018"),P([["schreibpult",1050,390],["rollenregal",1050,412,0,-1],["truhe",1160,390],["altar",1068,305],["busch",1025,285],["busch",1112,330],["zenturio",1080,320,0,1]])}),I("zent4","zent45",[256,518,438,655],[308,551,385,612],P=>{P([["bett",280,535,1,0,"#7d2018"],["tisch",350,535],["schreibpult",410,580,-1,0],["bett",280,600,1,0,"#6f6a4a"],["herd",290,635],["kline",380,638,1,0,"#8d3a30"],["altar",346,580],["zenturio",360,590,0,1]])}),I("zent5","zent45",[42,514,232,655],[80,551,192,612],P=>{P([["bett",60,535,0,1,"#7d2018"],["tisch",150,533],["schreibpult",212,565,-1,0],["bett",60,580,1,0,"#6f6a4a"],["herd",62,630],["kline",150,635,1,0,"#8d3a30"],["altar",136,580],["zenturio",150,590,0,1]])})}{let x=d.halle.k,y=st(x,1085,793,1407,1022),A=k("halle",x,7.4),E=Zt(A,y),I=H(A,"schindel"),P=y(1113,860,1350,957);Q(x,A),ht.push(x),Le("halle",A,2.95,"lehm",4.3),Fn(I,y(1085,793,1407,860),"x",3,3,4.9,{firstziegel:!1}),Fn(I,y(1085,957,1407,1022),"x",3,3,4.9,{firstziegel:!1});let F=[P[0],P[1],x[2],P[3]];Te(A,F,2.95,4.9),Fn(I,F,"x",4.9,4.9,7.3,{firstziegel:!1});for(let z of[886,938]){let W=y.p(1063,z);p("holz",A).pfosten(W[0],W[1],3.6,.32)}for(let z of[1150,1190,1230,1270,1310])E([["werkbank",z,868],["mann",z,880,0,-1],["schildwand",z,948,0,-1],["geschuetz",z-15,912,1,0],["pilenstand",z,830],["helmbrett",z,1e3,0,-1],["kiste",z+12,808]]);E([["esse",1385,890,-1,0],["amboss",1370,900,-1,0],["schmied",1362,905,1,0]])}{let x=st(d.west.k,902,147,1260,349);Le("west",0,2.75,"lehm"),Le("westf",0,2.2,"lehm");let y=(A,E,I,P=4.7)=>{let F=k(I,A,P);Q(A,F,"erde"),ht.push(A),Fn(H(F,"schindel","dachlehm"),A,E,2.8,2.8,P,{ue:.35,uf:.25,firstziegel:!1});let z=(A[0]+A[2])/2,W=(A[1]+A[3])/2;U(F,"werkbank",z,W-1.2),U(F,"amboss",z+1.2,W+1),j(F,z+1.2,W+1.7,Math.PI,"schmied"),U(F,"fass",z-1.6,W+1.4)};for(let[A,E]of[[[902,260,1049,349],"x"],[[907,147,1128,223],"x"],[[1098,267,1148,349],"z"],[[1159,251,1256,349],"x"],[[1159,147,1258,237],"x"]])y(x(...A),E,"west");{let A=d.westf.k;k("west",A,2.3),ht.push(A);for(let E=0;E<4;E++)U(0,E%2?"holzstapel":"balken",A[0]+3+E*2.6,(A[1]+A[3])/2,0,void 0,.05)}Le("ost2",0,2.2,"lehm"),k("ost",d.ost2.k,2.3),ht.push(d.ost2.k);{let A=d.ost2.k;U(0,"heu",(A[0]+A[2])/2,(A[1]+A[3])/2,0,void 0,.05)}for(let A of["ost1","ost3","ost4"]){let E=d[A].k;if(Le(A,0,2.75,"lehm"),A==="ost3"){let I=st(E,398,124,499,216);y(I(398,133,445,216),"z","ost",4.5),y(I(448,124,499,216),"z","ost",4.5)}else y(E,"z","ost")}}let wn=19,qe=[];{let x=(z,W,Y,gt,at,tt)=>{let et=Math.ceil(Math.hypot(Y-z,gt-W)/3);for(let ut=0;ut<et;ut++)qe.push([z+(Y-z)*ut/et,W+(gt-W)*ut/et,at,tt])},y=(z,W,Y)=>{for(let gt=0;gt<12;gt++){let at=Y+Math.PI/2*gt/12;qe.push([z+wn*Math.cos(at),W+wn*Math.sin(at),Math.cos(at),Math.sin(at)])}},[A,E,I,P]=u,F=wn;x(0,P,A+F,P,0,1),y(A+F,P-F,Math.PI/2),x(A,P-F,A,E+F,-1,0),y(A+F,E+F,Math.PI),x(A+F,E,I-F,E,0,-1),y(I-F,E+F,-Math.PI/2),x(I,E+F,I,P-F,1,0),y(I-F,P-F,0),x(I-F,P,0,P,0,1)}let xn=[[0,u[3],0,1,"S"],[u[2],f(634),1,0,"O"],[0,u[1],0,-1,"N"],[u[0],f(640),-1,0,"W"]],Tn=x=>{let y=(I,P)=>Math.abs((I[0]-P[0])*P[3]-(I[1]-P[1])*P[2])+Math.abs((I[0]-P[0])*P[2]+(I[1]-P[1])*P[3])*9,A=[],E=qe.length;for(let I=0;I<E;I++){let P=qe[I],F=qe[(I+1)%E],z=!1;for(let W of xn){let Y=y(P,W),gt=y(F,W);if(Y<x&&gt<x)z=!0;else if(Y<x||gt<x){let at=(x-Y)/(gt-Y),tt=P.map((et,ut)=>et+(F[ut]-et)*at);Y<x?P=tt:F=tt}}z||A.push([P,F])}return A},fn=(x,y,A,E)=>{let I=(P,[F,z])=>[P[0]+P[2]*F,z,P[1]+P[3]*F];for(let P=1;P<E.length;P++)x.viereck(I(y,E[P-1]),I(A,E[P-1]),I(A,E[P]),I(y,E[P]))},V=(x,y,A,E)=>{let I=([P,F])=>[y[0]+y[2]*P,F,y[1]+y[3]*P];for(let P=1;P<A.length-1;P++)E?x.dreieck(I(A[0]),I(A[P]),I(A[P+1])):x.dreieck(I(A[0]),I(A[P+1]),I(A[P]))};{let x=Tn(10.25),y=p("stein",0,0),A=p("rasen",0,0),E=p("bretter",0,0);x.forEach(([I,P],F)=>{fn(y,I,P,[[0,0],[0,4],[-.75,4],[-.75,3.45]]),fn(E,I,P,[[-.75,3.45],[-3.4,3.45],[-3.4,3.35]]),fn(A,I,P,[[-3.4,3.4],[-7.4,0]]);let z=x[(F-1+x.length)%x.length][1],W=x[(F+1)%x.length][0],Y=(ft,Mt)=>Math.hypot(ft[0]-Mt[0],ft[1]-Mt[1])>.5;for(let[ft,Mt,vt]of[[I,1,Y(z,I)],[P,0,Y(W,P)]])vt&&(V(y,ft,[[0,0],[0,4],[-1.5,4],[-1.5,0]],!Mt),V(A,ft,[[-1.5,0],[-1.5,3.4],[-3.4,3.4],[-7.4,0]],!Mt));let gt=I.map((ft,Mt)=>(ft+P[Mt])/2),at=Math.hypot(P[0]-I[0],P[1]-I[1])*.3,tt=-gt[3],et=gt[2],ut=(ft,Mt,vt)=>[gt[0]+gt[2]*ft+tt*Mt,vt,gt[1]+gt[3]*ft+et*Mt],yt=(ft,Mt,vt,$t,xe)=>{y.viereck(ut(ft,vt,$t),ut(ft,-vt,$t),ut(ft,-vt,xe),ut(ft,vt,xe)),y.viereck(ut(Mt,-vt,$t),ut(Mt,vt,$t),ut(Mt,vt,xe),ut(Mt,-vt,xe)),y.viereck(ut(ft,-vt,xe),ut(Mt,-vt,xe),ut(Mt,vt,xe),ut(ft,vt,xe)),y.viereck(ut(ft,-vt,$t),ut(Mt,-vt,$t),ut(Mt,-vt,xe),ut(ft,-vt,xe)),y.viereck(ut(Mt,vt,$t),ut(ft,vt,$t),ut(ft,vt,xe),ut(Mt,vt,xe))};if(yt(0,-.5,at,4,5),yt(.08,-.58,at+.06,5,5.12),F%9===4){let[ft,,Mt]=ut(-1.9,0,0);U(0,"wache",ft,Mt,q(gt[2],gt[3]),void 0,3.45)}if(F%18===13){let[ft,,Mt]=ut(-2,0,0);U(0,"geschuetz",ft,Mt,q(gt[2],gt[3]),void 0,3.45)}if(F%26===9)for(let ft=0;ft<11;ft++){let Mt=-3.4-ft*.4,vt=3.35-ft*.33,$t=[ut(Mt,-1,0),ut(Mt-.42,1,0)];E.kiste(Math.min($t[0][0],$t[1][0]),0,Math.min($t[0][2],$t[1][2]),Math.max($t[0][0],$t[1][0]),vt,Math.max($t[0][2],$t[1][2]))}for(let ft=0;ft<3;ft++){let[Mt,,vt]=ut(ye(13.2,15.4),ye(-1.5,1.5),0);U(0,"verhau",Mt,vt,ye(0,6),void 0,.85)}})}let An=[];{let x=Tn(10.65),y=p("grabenr",0,0),A=p("grabenr",0,0),E=[[18.2,0],[15.6,1],[13,1],[11,0]],I=[],P=x.findIndex(([z],W)=>{let Y=x[(W-1+x.length)%x.length][1];return Math.hypot(Y[0]-z[0],Y[1]-z[1])>.5}),F=[...x.slice(P),...x.slice(0,P)];F.forEach(([z,W],Y)=>{I.length||(I=[z],V(y,z,[[5,0],[8,-2.1],[11,0]],!1)),I.push(W),fn(y,z,W,[[11,0],[8,-2.1],[5,0]]),fn(A,z,W,E);let gt=F[(Y+1)%F.length][0];if(Math.hypot(gt[0]-W[0],gt[1]-W[1])>.5){V(y,W,[[5,0],[8,-2.1],[11,0]],!0),V(A,W,E,!0),V(A,I[0],E,!1);let at=(tt,et)=>new qt(tt[0]+tt[2]*et,tt[1]+tt[3]*et);An.push([...I.map(tt=>at(tt,5)),...I.map(tt=>at(tt,11)).reverse()]),I=[]}})}{let[x,y,A,E]=u;for(let I of[[x-11,y,x+7,E],[A-7,y,A+11,E],[x,y-11,A,y+7],[x,E-7,A,E+11]])k("mauer",I,2)}for(let[x,y,A,E,I]of xn){let P=p("bretter",0,.05),F=p("holz",0,.05),z=(at,tt)=>[x+A*tt-E*at,y+E*tt+A*at],W=(at,tt,et,ut,yt,ft,Mt)=>{let[vt,$t]=[z(tt,ut),z(et,yt)];at.kiste(Math.min(vt[0],$t[0]),ft,Math.min(vt[1],$t[1]),Math.max(vt[0],$t[0]),Mt,Math.max(vt[1],$t[1]))};for(let at of[-10.2,-7.1,-4.2,0,4.2,7.1,10.2])for(let tt of[-.6,-3.4,-6.4])W(F,at-.17,at+.17,tt-.17,tt+.17,0,Math.abs(at)<1?4.4:10.2);W(P,-4.2,4.2,-.4,-6.6,4,4.25),W(P,-4.2,4.2,-.4,-.55,4.25,5.35),W(P,-4.2,4.2,-6.45,-6.6,4.25,5.2);for(let at of[-1,1]){let[tt,et]=at<0?[-10.4,-4]:[4,10.4];W(P,tt,et,-.4,-6.6,4,4.25),W(P,tt,et,-.4,-6.6,7,7.25);for(let vt of[4.25,7.25])W(P,tt,et,-.4,-.55,vt,vt+1.05),W(P,tt,et,-6.45,-6.6,vt,vt+1.05),W(P,tt,tt+.15,-.4,-6.6,vt,vt+1.05),W(P,et-.15,et,-.4,-6.6,vt,vt+1.05);W(P,tt+.2,et-.2,-.5,-.62,0,4),W(P,tt+.2,et-.2,-6.38,-6.5,0,4),W(P,tt+.15,tt+.3,-.5,-6.5,0,4),W(P,et-.3,et-.15,-.5,-6.5,0,4);let ut=z(tt,-.3),yt=z(et,-6.7),ft=[Math.min(ut[0],yt[0]),Math.min(ut[1],yt[1]),Math.max(ut[0],yt[0]),Math.max(ut[1],yt[1])];Fn({z:p("turmschindel",0),h:p("bretter",0),w:p("bretter",0)},ft,A?"z":"x",10.2,10.2,12.3,{ue:.5,uf:.4,firstziegel:!1});let Mt=(tt+et)/2;for(let[vt,$t,xe]of[[Mt-1.4,-1.3,7.25],[Mt+1.4,-1.3,7.25],[Mt,-1.3,4.25]]){let[Lt,Dt]=z(vt,$t);U(0,"wache",Lt,Dt,q(A,E),void 0,xe)}{let[vt,$t]=z(Mt,-3.4);U(0,"geschuetz",vt,$t,q(A,E),void 0,7.25)}for(let vt of[3.4,5]){let[$t,xe]=z(at*vt,1.6);U(0,"legionaer",$t,xe,q(A,E),void 0,.05)}if(at>0){let[vt,$t]=z(8.2,3.6);U(0,"wachfeuer",vt,$t,0,void 0,.03),Et.push([vt,.7,$t,1.1]);let[xe,Lt]=z(8.2,2.1);U(0,"wache",xe,Lt,q(A,E),void 0,.05)}W(p("tuer",0),at*4,at*3.85,-3.6,-.2-7,.1,3.8);{let[vt,$t]=z(at*7.2,-.05);U(0,"vexillum",vt,$t,q(A,E),void 0,7.6)}}let Y=z(-10.6,0),gt=z(10.6,-7);k("tor:"+I,[Math.min(Y[0],gt[0]),Math.min(Y[1],gt[1]),Math.max(Y[0],gt[0]),Math.max(Y[1],gt[1])],12)}let Oe=[];for(let x of t.koepfe){if(x.g==="k1x")continue;let y=(x.k[0]+x.k[2])/2,A=(x.k[1]+x.k[3])/2,E,I;if(x.ri==="x"){let P=Math.sign(y);E=[P<0?u[0]+10:u[2]-10,A],I=[-P,0]}else{let P=Math.sign(A);E=[y,P<0?u[1]+10:u[3]-10],I=[0,-P]}U(0,"ofen",E[0],E[1],q(...I),void 0,0),Et.push([E[0]+I[0]*1.4,.7,E[1]+I[1]*1.4,.8]),Jn()<.55&&(Oe.push([E[0],1.6,E[1],.8]),j(0,E[0]+I[0]*2.8+I[1],E[1]+I[1]*2.8+I[0],q(-I[0],-I[1]),"mann",.03),U(0,"brotkorb",E[0]+I[0]*2-I[1]*1.3,E[1]+I[1]*2-I[0]*1.3,0,void 0,.03)),U(0,"holzstapel",E[0]+I[1]*3,E[1]+I[0]*3,x.ri==="x"?0:Math.PI/2,void 0,0,.7)}{let x=st(d.fabrica.k,113,377,1600,1767,1);for(let[y,A]of[[284,700],[284,950],[284,1200]]){let[E,I]=x.p(y,A);Oe.push([E,7.9,I,1.5])}}let ze=[],Ct=[];for(let x of t.leer){let y=x.k,A=(y[0]+y[2])/2,E=(y[1]+y[3])/2;if(k(x.g,y,1.5),x.g!=="leerSp"&&ze.push(y),x.g==="leerPraet"){for(let I=0;I<8;I++)for(let P=0;P<10;P++)U(0,"legionaer",A-14+P*1.7,E-22+I*1.9,Math.PI,void 0,.02);U(0,"zenturio",A-6,E-27,0,void 0,.02),U(0,"traeger",A-3,E-27,0,void 0,.02),U(0,"traeger",A-9,E-27,0,void 0,.02);for(let I=0;I<9;I++){let P=y[0]+6+I*8,F=y[3]-10;U(0,"uebungspfahl",P,F,0,void 0,.02),j(0,P,F+1.3,Math.PI,"fechter",.02),I%2&&(j(0,P+3,F-7,Math.PI/2,"fechter",.02),j(0,P+4.7,F-7,-Math.PI/2,"fechter",.02))}}if(x.g==="leerReiter"){for(let I=0;I<9;I++){let P=y[0]+6+I*6;U(0,"anbinder",P,y[1]+3,0,void 0,.02);for(let F=-1;F<2;F++)U(0,Jn()<.5?"gesattelt":"pferd",P+F*1.35,y[1]+5.2,Math.PI,Be(va),.02,ye(.93,1.03));I%2&&j(0,P+2.6,y[1]+5,ye(0,6),"mann",.02)}U(0,"heu",y[0]+3,y[3]-3,0,void 0,0),U(0,"heu",y[0]+6,y[3]-2.5,0,void 0,0),U(0,"trog",y[0]+12,y[3]-2.5,0,void 0,0),Ct.push(y)}if(x.g==="leerTrib"){let I=t.leer.indexOf(x),P=p("holz",0);if(I===1){for(let z of[-16,16])for(let W of[-9,9])U(0,"balken",A+z,E+W,z>0?.1:Math.PI/2,void 0,.03);let F=[A-12,E-7,A+8,E+7];for(let z=F[0];z<=F[2]+.1;z+=2.5)for(let W=F[1];W<=F[3]+.1;W+=3.5)P.pfosten(z,W,z>A+2?1.2:3,.24);for(let z=F[1];z<=F[3]+.1;z+=3.5)P.kiste(F[0],3,z-.12,A+2,3.2,z+.12);for(let z=F[0];z<A+2;z+=2.5)P.kiste(z-.1,3.2,F[1],z+.1,3.4,F[3]);for(let z=0;z<12;z++)j(0,A+ye(-15,13),E+ye(-10,10),void 0,Be(["mann","lasttraeger","schmied"]),.03);U(0,"steine",A+14,E-4,0,void 0,0),U(0,"wagen",A+15,E+4,1,void 0,0)}else for(let F=0;F<10;F++)U(0,Be(["balken","holzstapel","steine","heu","fass","kiste"]),y[0]+5+F%5*8,E+(F>4?6:-6),Be([0,1.57]),void 0,0)}if(x.g==="leerSp")for(let I=0;I<7;I++)U(0,I%2?"steine":"balken",A+(y[2]-y[0]>20?(I-3)*5.5:ye(-3,3)),E+(y[2]-y[0]>20?ye(-2,2):(I-3)*5.5),y[2]-y[0]>20?0:1.57,void 0,0)}for(let x of t.reste){let y=p("holz",0);for(let I=1;I<x.p.length;I++){let[P,F]=[x.p[I-1],x.p[I]];y.kiste(Math.min(P[0],F[0])-.12,0,Math.min(P[1],F[1])-.12,Math.max(P[0],F[0])+.12,1.5,Math.max(P[1],F[1])+.12)}let A=x.p.map(I=>I[0]),E=x.p.map(I=>I[1]);k("rest",[Math.min(...A)-1.5,Math.min(...E)-1.5,Math.max(...A)+1.5,Math.max(...E)+1.5],1.6)}for(let x=0;x<26;x++){let[y,A]=[ye(-205,205),Be([-262,176])];U(0,x%5?"huhn":"hund",y,A+ye(-3,3),ye(0,6),void 0,.03)}let ne=[u[0]-27,u[1]-27,u[2]+27,u[3]+27],te=ne[1]-6,oe=x=>te-118+26*Math.sin(x*.0052+.6)+9*Math.sin(x*.017),L=(x,y)=>{let A=gh((te-y)/46,0,1),E=A*A*(3-2*A),I=Math.max(0,Math.max(Math.abs(x)-ne[2],y-ne[3])),P=Math.sin(x*.021)*Math.cos(y*.017)+.5*Math.sin(x*.05+y*.043),F=Math.abs(y-oe(x));return-13*E+P*Math.min(1,I/90)*1.1+(E>.9?P*.25:0)-(F<30?2.6*(1-(F/30)**2):0)*E},M=[[[[0,u[3]-4],[0,u[3]+40],[14,u[3]+110],[60,u[3]+220],[90,600]],6.5],[[[u[2]-4,f(634)],[u[2]+60,2],[u[2]+130,-28],[u[2]+240,-60],[640,-70]],6.5],[[[u[0]+4,f(640)],[u[0]-55,6],[u[0]-140,-26],[u[0]-250,-110],[-640,-210]],7.6],[[[0,u[1]+4],[0,u[1]-30],[26,u[1]-62],[70,u[1]-92]],5]],K={strassen:rt,bauten:ht,innen:[u[0]+6,u[1]+6,u[2]-6,u[3]-6],wege:M,beete:ze},pt=mh({...K,groesse:2048,halb:640}),dt=Math.ceil(Math.max(...ne.map(Math.abs)))+2,wt=mh({...K,groesse:r?2048:4096,halb:dt},pt),Pt=ph.korn(),ot=(x,y={})=>{let A=new Si({map:x,bumpMap:Pt,bumpScale:1.4,roughness:.96,...y});return A.onBeforeCompile=E=>{E.vertexShader=`varying vec2 vXZ;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vXZ = position.xz;`),E.fragmentShader=`varying vec2 vXZ;
`+E.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float ko = texture2D(bumpMap, vBumpMapUv).r, k2 = texture2D(bumpMap, vBumpMapUv * .173 + .31).r; diffuseColor.rgb *= .52 + .62 * ko + .34 * k2;`+(y.transparent?" diffuseColor.a *= 1. - smoothstep(420., 610., length(vXZ - vec2(0., -40.)));":""))},A.customProgramCacheKey=()=>"erde"+!!y.transparent,A},ct=(x,y,A)=>{let E=x.attributes.position,I=new Float32Array(E.count*2);for(let P=0;P<E.count;P++)I[2*P]=(E.getX(P)+A)/(2*A),I[2*P+1]=1-(E.getZ(P)+A)/(2*A);x.setAttribute("uv",new cn(I,2))};Pt.repeat.set(2*dt/4.2,2*dt/4.2);let At=Pt.clone();At.repeat.set(2*640/4.2,2*640/4.2);{let x=[[ne[0],ne[1]],[ne[2],ne[1]],[ne[2],ne[3]],[ne[0],ne[3]]].map(Lt=>new qt(...Lt)),y=[x,...An];On.isClockWise(y[0])&&y[0].reverse();for(let Lt=1;Lt<y.length;Lt++)On.isClockWise(y[Lt])||y[Lt].reverse();let A=y.flat(),E=new ya;for(let Lt of On.triangulateShape(y[0],y.slice(1)))E.dreieck(...[Lt[0],Lt[2],Lt[1]].map(Dt=>[A[Dt].x,0,A[Dt].y]));let I=E.netz(ot(wt));ct(I.geometry,wt,dt),I.castShadow=!1,l.add(I);let P=150,F=640,z=(Lt,Dt)=>{let ce=[];for(let se=0;se<=P;se++)ce.push(-F+2*F*se/P);return ce.push(Lt,Dt),[...new Set(ce)].sort((se,Pe)=>se-Pe).filter((se,Pe,Ze)=>se===Lt||se===Dt||!Ze.some(on=>(on===Lt||on===Dt)&&Math.abs(on-se)<3))},W=z(ne[0],ne[2]),Y=z(ne[1],ne[3]),gt=[],at=[],tt=W.length;for(let Lt of Y)for(let Dt of W)gt.push(Dt,Dt>=ne[0]&&Dt<=ne[2]&&Lt>=ne[1]&&Lt<=ne[3]?0:L(Dt,Lt),Lt);for(let Lt=0;Lt<Y.length-1;Lt++)for(let Dt=0;Dt<tt-1;Dt++){if(W[Dt]>=ne[0]&&W[Dt+1]<=ne[2]&&Y[Lt]>=ne[1]&&Y[Lt+1]<=ne[3])continue;let ce=Lt*tt+Dt;at.push(ce,ce+tt,ce+1,ce+1,ce+tt,ce+tt+1)}let et=new $e;et.setAttribute("position",new Ae(gt,3)),et.setIndex(at),et.computeVertexNormals(),ct(et,pt,640);let ut=ot(pt,{transparent:!0,bumpMap:At}),yt=new gn(et,ut);yt.receiveShadow=!0,yt.renderOrder=-2,l.add(yt);let ft=[],Mt=[];for(let Lt=0;Lt<=120;Lt++){let Dt=-640+Lt*1280/120,ce=oe(Dt);ft.push(Dt,-13.7,ce-27,Dt,-13.7,ce+27),Lt&&Mt.push(2*Lt-2,2*Lt-1,2*Lt,2*Lt,2*Lt-1,2*Lt+1)}let vt=new $e;vt.setAttribute("position",new Ae(ft,3)),vt.setIndex(Mt),vt.computeVertexNormals();let $t=new Si({color:"#3f6672",roughness:.16,metalness:.25,transparent:!0,side:Sn});$t.onBeforeCompile=Lt=>{Lt.uniforms.zeit=S.zeit,Lt.vertexShader=`varying vec2 vXZ;
`+Lt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vXZ = position.xz;`),Lt.fragmentShader=`uniform float zeit; varying vec2 vXZ;
`+Lt.fragmentShader.replace("#include <normal_fragment_maps>","vec2 q = vXZ; normal = normalize(normal + .09 * vec3(sin(q.x * .9 + zeit * 1.6) + sin(q.x * .37 - q.y * .8 + zeit), 0., cos(q.y * 1.1 + q.x * .3 + zeit * 1.3)));").replace("#include <map_fragment>","diffuseColor.a *= .9 * (1. - smoothstep(420., 600., length(vXZ - vec2(0., -40.))));")};let xe=new gn(vt,$t);xe.renderOrder=-1,l.add(xe)}{let x=r?260:620,y=0;for(let A=0;A<x*6&&y<x;A++){let E=ye(0,6.283),I=300+Math.sqrt(Jn())*255,P=Math.cos(E)*I,F=Math.sin(E)*I-40;if(P>ne[0]-16&&P<ne[2]+16&&F>ne[1]-8&&F<ne[3]+16||Math.abs(F-oe(P))<31||M.some(([W])=>W.some((Y,gt)=>{if(!gt)return!1;let at=W[gt-1],tt=Y[0]-at[0],et=Y[1]-at[1],ut=gh(((P-at[0])*tt+(F-at[1])*et)/(tt*tt+et*et),0,1);return Math.hypot(P-at[0]-tt*ut,F-at[1]-et*ut)<11}))||Math.sin(P*.023+1)+Math.cos(F*.027)+ye(-.9,.9)<.1)continue;y++;let z=F<te-60?Be(["birke","birke","strauch"]):Be(["kiefer","kiefer","birke","strauch"]);U(0,z,P,F,ye(0,6),Be(["#ffffff","#e8e3c8","#d6e0c4","#f3e2b8"]),L(P,F)-.1,ye(.75,1.25))}}let Vt,B={},it=(x,...y)=>B[x+y]??=ph[x](...y),_t=2.2,mt=(x,y={})=>new Si({map:x[0],bumpMap:x[1],bumpScale:_t,vertexColors:!0,roughness:.9,side:Sn,...y}),Tt=it("holz"),Ut=it("putz",!1,[40,20,84]),ie=it("putz",!1,[34,32,68]),xt={dachziegel:()=>w(it("ziegel"),{bumpScale:5}),dachschindel:()=>w(it("schindel"),{bumpScale:4}),dachholz:()=>w(Tt,{color:"#a08468"}),dachbretter:()=>w(Tt),dachputz:()=>w(Ut),dachlehm:()=>w(ie),dachdunkel:()=>Vt=w(Tt,{color:"#241a13",emissive:"#ff9238",emissiveIntensity:0}),turmschindel:()=>mt(it("schindel")),putz:()=>mt(Ut),putzrot:()=>mt(it("putz",!0,[42,26,86])),lehm:()=>mt(ie),holz:()=>mt(Tt,{color:"#b49a80"}),bretter:()=>mt(Tt,{color:"#cbb393"}),tuer:()=>mt(Tt,{color:"#7d6048"}),estrich:()=>mt(it("putz",!1,[33,26,56],1)),platten:()=>mt(it("stein"),{color:"#d8cbb8"}),erde:()=>mt(it("putz",!1,[30,26,40],1)),kies:()=>mt(it("putz",!1,[38,20,64],1)),garten:()=>mt(it("rasen")),rasen:()=>mt(it("rasen")),grabenr:()=>mt(it("rasen"),{color:"#d9d2b4"}),stein:()=>mt(it("stein")),dunkel:()=>mt(Tt,{color:"#2a1d14"}),becken:()=>new Si({color:"#467482",roughness:.12,vertexColors:!0})};for(let[x,y]of Object.entries(C)){let A=x.startsWith("dach"),E=xt[x](),I=y.netz(E,A?D:null);["estrich","platten","erde","kies","garten","grabenr"].includes(x)&&(I.castShadow=!1),l.add(I)}let de=new Si({vertexColors:!0,roughness:.8,side:Sn});de.onBeforeCompile=x=>{x.uniforms.zeit=S.zeit,x.uniforms.glut=S.glut,x.vertexShader=`attribute vec3 glied; attribute float maske; attribute vec3 farbe; attribute vec2 gang; uniform float zeit; varying float vWeit;
mat2 dr(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float wi() { return abs(glied.x) > 1.5 ? gang.x * 1.1 + zeit * gang.y * 3.2 : sin(gang.x + zeit * 5.4) * .52 * glied.x * gang.y; }
`+x.vertexShader.replace("#include <color_vertex>","vColor = vec4(color * mix(vec3(1.), farbe, maske), 1.); vWeit = length((instanceMatrix * vec4(0., 0., 0., 1.)).xz - vec2(0., -40.));").replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if (gang.y > 0. && glied.x != 0.) objectNormal.yz = dr(wi()) * objectNormal.yz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 if (gang.y > 0. && glied.x != 0.) transformed.yz = glied.yz + dr(wi()) * (transformed.yz - glied.yz);`),x.fragmentShader=`uniform float glut; varying float vWeit;
`+x.fragmentShader.replace("#include <clipping_planes_fragment>",`if (vWeit > 430. && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) < (vWeit - 430.) / 130.) discard;
#include <clipping_planes_fragment>`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if (vColor.r > .95 && vColor.b < .2) totalEmissiveRadiance += vColor.rgb * glut * 2.4;`)};let It=new pn,bt=new ge;function fe(x,y){let A=Bd(x).clone(),E=new Es(A,de,y);return A.setAttribute("farbe",new zi(new Float32Array(y*3).fill(1),3)),A.setAttribute("gang",new zi(new Float32Array(y*2),2)),E.frustumCulled=!1,E.receiveShadow=!0,E.castShadow=!0,l.add(E),E}function Ye(x,y){y.forEach(([,A,E,I,P,F,z],W)=>{It.position.set(A,F,E),It.rotation.set(0,I,0),It.scale.setScalar(z),It.updateMatrix(),x.setMatrixAt(W,It.matrix),bt.set(P||"#ffffff"),x.geometry.attributes.farbe.setXYZ(W,bt.r,bt.g,bt.b)}),x.count=y.length,x.instanceMatrix.needsUpdate=!0,x.geometry.attributes.farbe.needsUpdate=!0,x.visible=y.length>0}let Rn=x=>{let y={};for(let A of x)(y[A[0]]??=[]).push(A);return y};for(let[x,y]of Object.entries(Rn(N)))Ye(fe(x,y.length),y);let br=Rn(O.flat()),Wi={},Er=new Set,Ma=new Set(r?["hocker","amphore","helmbrett","pilenstand","schildwand","sack","korb","truhe","leuchter","kohle","busch","arzneiregal","waschtisch","rollenregal"]:[]);function wr(){let x=Rn([...Er].flatMap(y=>O[y]).filter(y=>!Ta||!Ma.has(y[0])));for(let y in br)x[y]&&!Wi[y]&&(Wi[y]=fe(y,br[y].length)),Wi[y]&&Ye(Wi[y],x[y]||[]);c.shadowMap.needsUpdate=!0}let mn=(x,y=4)=>{let A=[],E=x.length;for(let F=0;F<E;F++){let z=Ci(x[(F+E-1)%E][0],0,x[(F+E-1)%E][1]),W=Ci(x[F][0],0,x[F][1]),Y=Ci(x[(F+1)%E][0],0,x[(F+1)%E][1]),gt=z.clone().sub(W).setLength(Math.min(y,z.distanceTo(W)/2)).add(W),at=Y.clone().sub(W).setLength(Math.min(y,Y.distanceTo(W)/2)).add(W);for(let tt=0;tt<=8;tt++)A.push(new Jr(gt,W,at).getPoint(tt/8))}A.push(A[0].clone());let I=[0];for(let F=1;F<A.length;F++)I.push(I[F-1]+A[F].distanceTo(A[F-1]));let P=I.at(-1);return{L:P,an(F){F=(F%P+P)%P;let z=0,W=I.length-1;for(;W-z>1;){let yt=z+W>>1;I[yt]<=F?z=yt:W=yt}let Y=(F-I[z])/(I[W]-I[z]||1),gt=A[z],at=A[W],tt=at.x-gt.x,et=at.z-gt.z,ut=Math.hypot(tt,et)||1;return[gt.x+tt*Y,gt.z+et*Y,tt/ut,et/ut]}}},fs=0,Xi=[],qi=[],ii=(x,y,A)=>{let E={};for(let I of A)(E[I.typ]??=[]).push(I);for(let[I,P]of Object.entries(E)){let F=fe(I,P.length);F.castShadow=!1,F.count=P.length,P.forEach((z,W)=>{bt.set(z.farbe||"#ffffff"),F.geometry.attributes.farbe.setXYZ(W,bt.r,bt.g,bt.b),F.geometry.attributes.gang.setXY(W,z.takt??ye(0,6.28),z.amp??1),z.nr=qi.length,qi.push(z.gross||1)}),Xi.push({b:x,v:y,m:F,e:P})}};{let x=f(450.8),y=g(161),A=g(899),E=f(167),I=f(943),P=mn([[0,1.5],[y,1.5],[y,I],[0,I]]),F=[{typ:"zenturio",s:3,o:0},{typ:"traeger",s:1.4,o:-1},{typ:"traeger",s:1.4,o:1}];for(let yt=0;yt<20;yt++)for(let ft=0;ft<4;ft++)F.push({typ:"legionaer",s:-yt*1.75,o:(ft-1.5)*1.05,takt:0});for(let yt of F)yt.takt=0,yt.s+=210;ii(P,1.35,F);let z=mn([[2.4,E+1],[A,E+1],[A,x],[2.4,x]]),W=[];for(let yt=0;yt<15;yt++)for(let ft of[-.95,.95])W.push({typ:"reiter",s:-yt*3.6,o:ft,farbe:Be(va),gross:1.8,amp:.8});ii(z,1.9,W);let Y=mn([[-2.6,E+1],[-2.6,x],[y,x],[y,E+1]]);ii(Y,1.05,[0,1,2,3,4].map(yt=>({typ:"gespann",s:yt*Y.L/5+12,o:0,farbe:Be(va),gross:3.4,amp:.7})));let gt=mn([[2.2,12],[2.2,I-3],[A,I-3],[A,4.6],[14,4.6]]),at=mn([[-13,4.9],[y+6,4.9],[y+6,3.6],[-13,3.6]],.5),tt=mn([[14,-4.9],[A-6,-4.9],[A-6,-3.6],[14,-3.6]],.5),et=mn([[-3.4,-78],[-3.4,x+6],[3.4,x+6],[3.4,-78]],1);for(let[yt,ft]of[[gt,r?14:36],[at,r?8:18],[tt,r?8:18],[et,5]])for(let Mt of[1.1,1.3]){let vt=Array.from({length:ft/2|0},()=>({typ:Be(["mann","mann","lasttraeger","offizier"]),s:ye(0,yt.L),o:ye(-.5,.5),farbe:Be(zd)}));ii(yt,Mt,[...vt,...vt.filter(($t,xe)=>xe%2===0&&$t.typ!=="lasttraeger").map($t=>({typ:"laterne",s:$t.s,o:$t.o,amp:0,gross:.001,licht:fs++}))])}if(Ct[0]){let yt=Ct[0],ft=yt[0]+66,Mt=yt[2]-6,vt=mn([[ft,yt[1]+6],[Mt,yt[1]+6],[Mt,yt[3]-6],[ft,yt[3]-6]],7);ii(vt,4.2,Array.from({length:7},($t,xe)=>({typ:"reiter",s:xe*5,o:ye(-.4,.4),farbe:Be(va),gross:1.8,amp:1.5})))}let ut=mn([[u[2]+8,.5],[u[2]+60,2.5],[u[2]+130,-26],[u[2]+200,-47],[u[2]+202,-51],[u[2]+129,-31],[u[2]+59,-2],[u[2]+8,-3.5]],2);ii(ut,1.05,[0,1,2].map(yt=>({typ:"gespann",s:yt*ut.L/3,o:0,farbe:Be(va),gross:3.4,amp:.7})))}let ps=document.createElement("canvas");ps.width=ps.height=64;{let x=ps.getContext("2d"),y=x.createRadialGradient(32,32,0,32,32,32);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.5,"rgba(255,255,255,.55)"),y.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=y,x.fillRect(0,0,64,64)}let ms=new ts(ps),si=new Es(new es(1,1).rotateX(-Math.PI/2),new Ss({map:ms,color:"#120a04",transparent:!0,opacity:.55,depthWrite:!1}),qi.length);si.frustumCulled=!1,l.add(si);function Sa(x){for(let y of Xi)y.e.forEach((A,E)=>{let[I,P,F,z]=y.b.an(A.s+y.v*x);if(It.position.set(I-z*A.o,y.v?ba(I,P):0,P+F*A.o),It.rotation.set(0,Math.atan2(F,z),0),It.scale.setScalar(1),It.updateMatrix(),y.m.setMatrixAt(E,It.matrix),A.licht!==void 0){let Y=It.position;$.geometry.attributes.position.setXYZ(A.licht,Y.x+z*.3+F*.12,Y.y+.68,Y.z-F*.3+z*.12),Rt.position.set(Y.x,Y.y+.07,Y.z),Rt.scale.setScalar(5),Rt.updateMatrix(),G.setMatrixAt(Et.length+A.licht,Rt.matrix)}let W=qi[A.nr];It.position.x+=.75*W*.8,It.position.z-=.12*W,It.position.y+=.03,It.rotation.y=.15,It.scale.set(1.9*W,1,.7*W),It.updateMatrix(),si.setMatrixAt(A.nr,It.matrix)}),y.m.instanceMatrix.needsUpdate=!0;si.instanceMatrix.needsUpdate=!0,Gt&&(G.instanceMatrix.needsUpdate=!0,$.geometry.attributes.position.needsUpdate=!0)}let ba=(x,y)=>x>ne[0]&&x<ne[2]&&y>ne[1]&&y<ne[3]?.04:L(x,y)+.05,Tr=16,Ea=[],wa=[];for(let x of Oe)for(let y=0;y<Tr;y++)Ea.push(x[0],x[1],x[2]),wa.push((y+Jn())/Tr,x[3],ye(-1,1));let Ar=new $e;Ar.setAttribute("position",new Ae(Ea,3)),Ar.setAttribute("d",new Ae(wa,3));let zs=new ni({transparent:!0,depthWrite:!1,uniforms:{zeit:S.zeit,hoch:{value:900},ton:{value:new ge("#cfc8bd")}},vertexShader:"attribute vec3 d; uniform float zeit, hoch; varying float a; void main() { float t = fract(d.x + zeit * .055); vec3 p = position + vec3(t * t * 9. + sin(t * 7. + d.z * 4.) * .6 * t, t * 13. * d.y, -t * 2.5 + d.z * t); vec4 m = modelViewMatrix * vec4(p, 1.); a = smoothstep(0., .08, t) * (1. - t) * .34; gl_Position = projectionMatrix * m; gl_PointSize = min(260., hoch * (.7 + t * 4.2) * d.y / -m.z); }",fragmentShader:"uniform vec3 ton; varying float a; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(ton, a * smoothstep(1., 0., r)); }"}),b=new Ts(Ar,zs);b.frustumCulled=!1,b.renderOrder=5,l.add(b);let G=new Es(new es(1,1).rotateX(-Math.PI/2),new Ss({map:ms,color:"#ff8b34",transparent:!0,opacity:0,depthWrite:!1,blending:Is}),Et.length+fs);Et.forEach(([x,,y,A],E)=>{It.position.set(x,.1,y),It.rotation.set(0,0,0),It.scale.setScalar(15*A),It.updateMatrix(),G.setMatrixAt(E,It.matrix)}),G.frustumCulled=!1,G.renderOrder=3,l.add(G);let nt=new $e;nt.setAttribute("position",new Ae(Et.flatMap(x=>x.slice(0,3)),3));let J=new Ts(nt,new ws({map:ms,color:"#ffb35c",size:3.4,transparent:!0,opacity:0,depthWrite:!1,blending:Is}));J.frustumCulled=!1,l.add(J);let $=new Ts(new $e().setAttribute("position",new cn(new Float32Array(fs*3),3)),new ws({map:ms,color:"#ffc070",size:1.5,transparent:!0,opacity:0,depthWrite:!1,blending:Is})),Rt=new pn;$.frustumCulled=!1,l.add($);let Ht=new ea,St=new fr,zt=new fr("#bcd0e6",.4);zt.position.set(300,200,300),l.add(Ht,St,St.target,zt),St.castShadow=!0;let Yt=St.shadow;Yt.mapSize.setScalar(r?2048:4096),Yt.bias=-3e-4,Yt.radius=2.4;let Jt={s:"#ffe3ba",si:4.1,h:"#cfe0f2",b:"#8a7350",hi:1.35,f:.45,r:Ci(-430,330,150)},pe={s:"#93abe0",si:1.9,h:"#7590c4",b:"#4a423c",hi:1.5,f:.25,r:Ci(-300,420,180)},Gt=0,me=0,Ve=0,Ce=Ci(0,0,0);function Ne(){let x=Gt,y=Math.sin(Math.min(1,x)*Math.PI),A=(E,I)=>E+(I-E)*x;St.color.set(Jt.s).lerp(bt.set("#ff8f4a"),y*.7).lerp(new ge(pe.s),x*x),St.intensity=A(Jt.si,pe.si),Ht.color.set(Jt.h).lerp(bt.set(pe.h),x),Ht.groundColor.set(Jt.b).lerp(bt.set(pe.b),x),Ht.intensity=A(Jt.hi,pe.hi),zt.intensity=A(Jt.f,pe.f),S.glut.value=A(.6,2.6),Vt.emissiveIntensity=x*1.5,G.material.opacity=x*.5,J.material.opacity=x*.95,$.material.opacity=x;for(let E of Xi)E.e[0].typ==="laterne"&&(E.m.visible=x>.2);si.material.opacity=A(.55,.3),zs.uniforms.ton.value.set("#cfc8bd").lerp(bt.set("#4a5364"),x)}function rn(x){let y=gh(jn().r*.62,34,350),A=Fe.target;if(!x&&Math.abs(y/Ve-1)<.22&&Ce.distanceTo(A)<Ve*.22)return;Ve=y,Ce.copy(y>300?Ci(0,0,Wt):A);let E=Jt.r.clone().lerp(pe.r,Gt).setLength(700);St.position.copy(Ce).add(E),St.target.position.copy(Ce),St.target.updateMatrixWorld(),Object.assign(Yt.camera,{left:-y,right:y,top:y,bottom:-y,near:100,far:1300}),Yt.camera.updateProjectionMatrix(),Yt.normalBias=y/700,c.shadowMap.needsUpdate=!0}let Wt=(u[1]+u[3])/2,Fe=new Il(h,c.domElement);Object.assign(Fe,{enableDamping:!0,dampingFactor:.08,maxPolarAngle:1.49,minDistance:5,maxDistance:2600,zoomToCursor:!0,screenSpacePanning:!1,rotateSpeed:.55});let le={o:0,u:0,s:0,sz:0,v:0},Pi=()=>Math.max(.3,1-(le.o+le.u)/(n.clientHeight||1)),an=(x,y=x)=>{let A=Math.tan(h.fov*Math.PI/360);return Math.max(y/(A*Pi()),x/(A*h.aspect))},jn=()=>{let x=new Gi().setFromVector3(h.position.clone().sub(Fe.target));return{x:Fe.target.x,y:Fe.target.y,z:Fe.target.z,r:x.radius,phi:x.phi,th:x.theta}},Cn=x=>{Fe.target.set(x.x,x.y,x.z),h.position.setFromSpherical(new Gi(x.r,Math.max(1e-4,x.phi),x.th)).add(Fe.target)},ke=null,Ee=performance.now(),Qe=!1,Pn=0,be=()=>{Qe||(Qe=!0,requestAnimationFrame(kd))};function en({x=0,z:y=Wt,y:A=0,r:E,kippung:I=0,drehung:P=0},F){let z=jn(),W={x,y:A,z:y,r:E?an(E):an(I?285:262,I?205:268),phi:I,th:P};W.th=z.th+Math.atan2(Math.sin(W.th-z.th),Math.cos(W.th-z.th)),F||o.matches?(ke=null,Cn(W)):ke={a:z,b:W,t:performance.now(),d:1700},be()}Fe.addEventListener("start",()=>{ke=null}),Fe.addEventListener("change",be);let Gn=(x,y)=>h.setViewOffset(x,y,le.s,le.v,x,y),Rr=(x,y)=>Math.abs(le[x]-y)<.3?!1:(le[x]+=(y-le[x])*(o.matches?1:.16),Math.abs(le[x]-y)<.3&&(le[x]=y),!0);function Ul(){let x=n.clientWidth,y=n.clientHeight;!x||!y||(h.aspect=x/y,Gn(x,y),c.setSize(x,y),zs.uniforms.hoch.value=y*c.getPixelRatio()*1.7,be())}let Fl=!0;new IntersectionObserver(x=>{Fl=x.at(-1).isIntersecting,Ee=performance.now(),Fl&&be()}).observe(n);let Ta=!1,Ol=0;function kd(){Qe=!1;let x=performance.now(),y=Math.min(.05,(x-Ee)/1e3);if(Ee=x,o.matches||(Pn+=y,S.zeit.value=Pn,Sa(Pn)),ke){let P=Math.min(1,(x-ke.t)/ke.d),F=P<.5?4*P**3:1-(-2*P+2)**3/2,z={};for(let W in ke.a)z[W]=W==="r"?Math.exp(Math.log(ke.a.r)+(Math.log(ke.b.r)-Math.log(ke.a.r))*F):ke.a[W]+(ke.b[W]-ke.a[W])*F;Cn(z),P>=1&&(ke=null)}let A=!1,E=!1;for(let P of T){let F=Ta||P.nr===Ol?1:0,z=_[P.nr*4];z!==F&&(_[P.nr*4]=F>z?Math.min(1,z+(o.matches?1:y*1.15)):Math.max(0,z-(o.matches?1:y*1.5)),A=!0,_[P.nr*4]===0&&(E=!0),z>.4!=_[P.nr*4]>.4&&(c.shadowMap.needsUpdate=!0))}A&&(m.needsUpdate=!0),E&&(Er=new Set(T.filter(P=>_[P.nr*4]>0).map(P=>P.nr)),wr()),Gt!==me&&(Gt=me>Gt?Math.min(1,Gt+y/2.2):Math.max(0,Gt-y/2.2),o.matches&&(Gt=me),Ne(),(Gt===me||Math.random()<.15)&&rn(!0)),[Rr("s",le.sz),Rr("v",(le.u-le.o)/2)].some(Boolean)&&Gn(n.clientWidth,n.clientHeight),Fe.update(),h.position.y<1.4&&(h.position.y=1.4);let I=jn();h.near=Math.max(.3,I.r*.04),h.far=I.r+1600,h.updateProjectionMatrix(),rn(),c.render(l,h),e({nah:I.r<an(262,268)*.55,kippung:I.phi,drehung:I.th,meterProPixel:2*I.r*Math.tan(h.fov*Math.PI/360)/n.clientHeight}),!o.matches&&!document.hidden&&Fl&&be()}document.addEventListener("visibilitychange",()=>{Ee=performance.now(),be()});let _h=()=>{Er=new Set(T.filter(x=>Ta||x.nr===Ol||_[x.nr*4]>0).map(x=>x.nr)),wr(),be()},Bl=new sa,Gd=Ci(0,0,0),pi=c.domElement,Cr=null;function xh(x){let y=pi.getBoundingClientRect();Bl.setFromCamera(new qt((x.clientX-y.left)/y.width*2-1,1-(x.clientY-y.top)/y.height*2),h);let A=null,E=1e9;for(let I of T){let P=Bl.ray.intersectBox(I.b,Gd);if(!P)continue;let F=P.distanceTo(Bl.ray.origin);(I.id==="mauer"||I.id.startsWith("leer"))&&(F+=20),F<E&&(E=F,A=I)}return A}if(pi.addEventListener("pointerdown",x=>{Cr=x.isPrimary?[x.clientX,x.clientY]:null}),pi.addEventListener("pointerup",x=>{if(!Cr||x.button)return;let y=Math.hypot(x.clientX-Cr[0],x.clientY-Cr[1]);if(Cr=null,y<6){let A=xh(x);i(A?A.id:null,A)}}),pi.addEventListener("pointermove",x=>{if(x.pointerType!=="mouse"||x.buttons)return s(null);let y=xh(x);pi.style.cursor=y?"pointer":"",s(y?.id,x.clientX,x.clientY)}),pi.addEventListener("pointerleave",()=>s(null)),pi.style.touchAction="pan-y",n.addEventListener("wheel",x=>{!x.ctrlKey&&!x.metaKey&&x.stopPropagation()},{capture:!0,passive:!0}),pi.addEventListener("touchstart",x=>{x.touches.length>1&&x.preventDefault()},{passive:!1}),!("ontouchend"in document)){let x=0;pi.addEventListener("gesturestart",y=>{y.preventDefault(),x=jn().r}),pi.addEventListener("gesturechange",y=>{y.preventDefault(),ke=null,Cn({...jn(),r:yh(x/y.scale)}),be()})}let yh=x=>Math.min(Fe.maxDistance,Math.max(Fe.minDistance,x)),Hd=x=>{let y=jn(),A=ke?ke.b:y,E={...A,r:yh(A.r*x)};o.matches?Cn(E):ke={a:y,b:E,t:performance.now(),d:420},be()};return new ResizeObserver(Ul).observe(n),Ul(),Cn({x:0,y:0,z:Wt,r:900,phi:.8,th:0}),Ne(),Sa(0),rn(!0),be(),{zoom:Hd,stelle:x=>{ke=null,Cn(x),be()},fahre:en,lage:jn,pick:T,seite:x=>{le.sz=x,be()},rand:(x,y,A)=>{le.o=x,le.u=y,A&&(le.v=(y-x)/2),Ul()},daecher:x=>{Ta=!!x,_h()},oeffne:x=>{Ol=x||0,_h()},nacht:x=>{me=x?1:0,be()},info:()=>({waende:Ot,menschen:[...N,...O.flat(),...Xi.flatMap(x=>x.e.map(y=>[y.typ]))].reduce((x,[y])=>x+(["legionaer","wache","zenturio","traeger","mann","offizier","lasttraeger","schmied","fechter","kranker","arzt","pfleger","reiter","gespann"].includes(y)?1:0),0),pferde:[...N,...Xi.flatMap(x=>x.e.map(y=>[y.typ]))].filter(x=>["pferd","gesattelt","reiter"].includes(x[0])).length,dreiecke:c.info.render.triangles,aufrufe:c.info.render.calls,innen:O.flat().length,aussen:N.length,bewegt:qi.length,betten:O.flat().filter(x=>x[0]==="liege").length,legionaere:N.filter(x=>["legionaer","wache"].includes(x[0])).length})}}export{Kv as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
