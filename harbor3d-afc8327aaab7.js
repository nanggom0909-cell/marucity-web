(()=>{var Lf=0,cu=1,Df=2;var lu=1,cc=2,Si=3,Hn=0,dn=1,At=2,qi=0,Is=1,Vo=2,uu=3,hu=4,Uf=5,as=100,Nf=101,Ff=102,Of=103,Bf=104,zf=200,kf=201,Vf=202,Hf=203,Fa=204,Oa=205,Gf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,jf=212,Kf=213,Jf=214,lc=0,uc=1,hc=2,Ps=3,fc=4,dc=5,pc=6,mc=7,fu=0,$f=1,Qf=2,Yi=0,ed=1,td=2,nd=3,gc=4,id=5,sd=6,rd=7,Kl="attached",od="detached",du=300,Xs=301,qs=302,ms=303,xc=304,Ho=306,_n=1e3,xi=1001,cs=1002,cn=1003,vc=1004;var Ys=1005;var qt=1006,Or=1007;var Fn=1008;var Gn=1009,pu=1010,mu=1011,Br=1012,_c=1013,Ti=1014,$n=1015,Qn=1016,yc=1017,bc=1018,zr=1020,gu=35902,xu=35899,vu=1021,_u=1022,Rn=1023,Tr=1026,kr=1027,Vr=1028,Mc=1029,yu=1030,Sc=1031;var Tc=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,wc=35840,Ac=35841,Ec=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37808,Dc=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Zc=36495,jc=36283,Kc=36284,Jc=36285,$c=36286;var Ls=2300,Ds=2301,Na=2302,Jl=2400,$l=2401,Ql=2402,ad=2500;var bu=0,Yo=1,Hr=2,cd=3200,ld=3201;var Mu=0,ud=1,Zi="",Ct="srgb",ln="srgb-linear",_o="linear",Lt="srgb";var Rs=7680;var eu=519,hd=512,fd=513,dd=514,Su=515,pd=516,md=517,gd=518,xd=519,Ba=35044,Wn=35048;var Tu="300 es",hi=2e3,yo=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,mo=Math.PI/180,Us=180/Math.PI;function fi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function wu(s,e){return(s%e+e)%e}function L0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function D0(s,e,t){return s!==e?(t-s)/(e-s):0}function go(s,e,t){return(1-t)*s+t*e}function U0(s,e,t,n){return go(s,e,1-Math.exp(-t*n))}function N0(s,e=1){return e-Math.abs(wu(s,e*2)-e)}function F0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function O0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function B0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function z0(s,e){return s+Math.random()*(e-s)}function k0(s){return s*(.5-Math.random())}function V0(s){s!==void 0&&(qh=s);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(s){return s*mo}function G0(s){return s*Us}function W0(s){return(s&s-1)===0&&s!==0}function X0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function q0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Y0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*d,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xn={DEG2RAD:mo,RAD2DEG:Us,generateUUID:fi,clamp:ft,euclideanModulo:wu,mapLinear:L0,inverseLerp:D0,lerp:go,damp:U0,pingpong:N0,smoothstep:F0,smootherstep:O0,randInt:B0,randFloat:z0,randFloatSpread:k0,seededRandom:V0,degToRad:H0,radToDeg:G0,isPowerOfTwo:W0,ceilPowerOfTwo:X0,floorPowerOfTwo:q0,setQuaternionFromProperEuler:Y0,normalize:Pt,denormalize:ui},Ge=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==h||l!==p||u!==g){let m=1-a,f=c*h+l*p+u*g+d*v,_=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let A=Math.sqrt(b),M=Math.atan2(A,f*_);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}let x=a*_;if(c=c*m+h*x,l=l*m+p*x,u=u*m+g*x,d=d*m+v*x,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*p-l*h,e[t+1]=c*g+u*h+l*d-a*p,e[t+2]=l*g+u*p+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=i+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new k,Yh=new un,ht=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],_=i[1],b=i[4],x=i[7],A=i[2],M=i[5],T=i[8];return r[0]=o*v+a*_+c*A,r[3]=o*m+a*b+c*M,r[6]=o*f+a*x+c*T,r[1]=l*v+u*_+d*A,r[4]=l*m+u*b+d*M,r[7]=l*f+u*x+d*T,r[2]=h*v+p*_+g*A,r[5]=h*m+p*b+g*M,r[8]=h*f+p*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=t*d+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=h*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new ht;function Au(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vd(){let s=wr("canvas");return s.style.display="block",s}var Zh={};function Ar(s){s in Zh||(Zh[s]=!0,console.warn(s))}function _d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jh=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let s={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?_o:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ln]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:jh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:jh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}var bt=Z0();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var lr,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=wr("canvas")),lr.width=e.width,lr.height=e.height;let i=lr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j0=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ml(i[o].image)):r.push(Ml(i[o]))}else r=Ml(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,Sl=new k,Yt=class s extends ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xi,i=xi,r=qt,o=Fn,a=Rn,c=Gn,l=s.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=fi(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=du;Yt.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(p+1)/2,A=(f+1)/2,M=(u+h)/4,T=(d+v)/4,E=(g+m)/4;return b>x&&b>A?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=T/n):x>A?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=E/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Yt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),ha.subVectors(this.max,oo),ur.subVectors(e.a,oo),hr.subVectors(e.b,oo),fr.subVectors(e.c,oo),es.subVectors(hr,ur),ts.subVectors(fr,hr),ws.subVectors(ur,fr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ws.z,ws.y,es.z,0,-es.x,ts.z,0,-ts.x,ws.z,0,-ws.x,-es.y,es.x,0,-ts.y,ts.x,0,-ws.y,ws.x,0];return!Tl(t,ur,hr,fr,ha)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,ur,hr,fr,ha))?!1:(fa.crossVectors(es,ts),t=[fa.x,fa.y,fa.z],Tl(t,ur,hr,fr,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,ua=new An,ur=new k,hr=new k,fr=new k,es=new k,ts=new k,ws=new k,oo=new k,ha=new k,fa=new k,As=new k;function Tl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){As.fromArray(s,r);let a=i.x*Math.abs(As.x)+i.y*Math.abs(As.y)+i.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),u=n.dot(As);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var J0=new An,ao=new k,wl=new k,Dn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(wl)),this.expandByPoint(ao.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new k,Al=new k,da=new k,ns=new k,El=new k,pa=new k,Cl=new k,ls=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Al.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=ns.dot(this.direction),c=-ns.dot(da),l=ns.lengthSq(),u=Math.abs(1-o*o),d,h,p,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,p=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Al).addScaledVector(da,h),p}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,r){El.subVectors(t,e),pa.subVectors(n,e),Cl.crossVectors(El,pa);let o=this.direction.dot(Cl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let c=a*this.direction.dot(pa.crossVectors(ns,pa));if(c<0)return null;let l=a*this.direction.dot(El.cross(ns));if(l<0||c+l>o)return null;let u=-a*ns.dot(Cl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class s{constructor(e,t,n,i,r,o,a,c,l,u,d,h,p,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,d,h,p,g,v,m)}set(e,t,n,i,r,o,a,c,l,u,d,h,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,p=c*d,g=l*u,v=l*d;t[0]=h+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,p=c*d,g=l*u,v=l*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($0,e,Q0)}lookAt(e,t,n){let i=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),is.crossVectors(n,kn),is.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),is.crossVectors(n,kn)),is.normalize(),ma.crossVectors(kn,is),i[0]=is.x,i[4]=ma.x,i[8]=kn.x,i[1]=is.y,i[5]=ma.y,i[9]=kn.y,i[2]=is.z,i[6]=ma.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],_=n[3],b=n[7],x=n[11],A=n[15],M=i[0],T=i[4],E=i[8],S=i[12],y=i[1],w=i[5],C=i[9],R=i[13],P=i[2],L=i[6],D=i[10],B=i[14],U=i[3],z=i[7],H=i[11],Y=i[15];return r[0]=o*M+a*y+c*P+l*U,r[4]=o*T+a*w+c*L+l*z,r[8]=o*E+a*C+c*D+l*H,r[12]=o*S+a*R+c*B+l*Y,r[1]=u*M+d*y+h*P+p*U,r[5]=u*T+d*w+h*L+p*z,r[9]=u*E+d*C+h*D+p*H,r[13]=u*S+d*R+h*B+p*Y,r[2]=g*M+v*y+m*P+f*U,r[6]=g*T+v*w+m*L+f*z,r[10]=g*E+v*C+m*D+f*H,r[14]=g*S+v*R+m*B+f*Y,r[3]=_*M+b*y+x*P+A*U,r[7]=_*T+b*w+x*L+A*z,r[11]=_*E+b*C+x*D+A*H,r[15]=_*S+b*R+x*B+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*c*d-i*l*d-r*a*h+n*l*h+i*a*p-n*c*p)+v*(+t*c*p-t*l*h+r*o*h-i*o*p+i*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+f*(-i*a*u-t*c*d+t*a*h+i*o*d-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],_=d*m*l-v*h*l+v*c*p-a*m*p-d*c*f+a*h*f,b=g*h*l-u*m*l-g*c*p+o*m*p+u*c*f-o*h*f,x=u*v*l-g*d*l+g*a*p-o*v*p-u*a*f+o*d*f,A=g*d*c-u*v*c-g*a*h+o*v*h+u*a*m-o*d*m,M=t*_+n*b+i*x+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=_*T,e[1]=(v*h*r-d*m*r-v*i*p+n*m*p+d*i*f-n*h*f)*T,e[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*f+n*c*f)*T,e[3]=(d*c*r-a*h*r-d*i*l+n*h*l+a*i*p-n*c*p)*T,e[4]=b*T,e[5]=(u*m*r-g*h*r+g*i*p-t*m*p-u*i*f+t*h*f)*T,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*f-t*c*f)*T,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*p+t*c*p)*T,e[8]=x*T,e[9]=(g*d*r-u*v*r-g*n*p+t*v*p+u*n*f-t*d*f)*T,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*f+t*a*f)*T,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*p-t*a*p)*T,e[12]=A*T,e[13]=(u*v*i-g*d*i+g*n*h-t*v*h-u*n*m+t*d*m)*T,e[14]=(g*a*i-o*v*i-g*n*c+t*v*c+o*n*m-t*a*m)*T,e[15]=(o*d*i-u*a*i+u*n*c-t*d*c-o*n*h+t*a*h)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,p=r*u,g=r*d,v=o*u,m=o*d,f=a*d,_=c*l,b=c*u,x=c*d,A=n.x,M=n.y,T=n.z;return i[0]=(1-(v+f))*A,i[1]=(p+x)*A,i[2]=(g-b)*A,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(h+f))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(g+b)*T,i[9]=(m-_)*T,i[10]=(1-(h+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=dr.set(i[0],i[1],i[2]).length(),o=dr.set(i[4],i[5],i[6]).length(),a=dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ci.copy(this);let l=1/r,u=1/o,d=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=hi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=hi,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),p=-(n+i)/(n-i),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===hi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new k,ci=new st,$0=new k(0,0,0),Q0=new k(1,1,1),is=new k,ma=new k,kn=new k,Jh=new st,$h=new un,bn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,Qh=new k,pr=new un,Ui=new st,ga=new k,co=new k,tm=new k,nm=new un,ef=new k(1,0,0),tf=new k(0,1,0),nf=new k(0,0,1),sf={type:"added"},im={type:"removed"},mr={type:"childadded",child:null},Rl={type:"childremoved",child:null},mt=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new bn,n=new un,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new ht}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(co,ga,this.up):Ui.lookAt(ga,co,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(Ui),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sf),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new k(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new k,Ni=new k,Il=new k,Fi=new k,gr=new k,xr=new k,rf=new k,Pl=new k,Ll=new k,Dl=new k,Ul=new pt,Nl=new pt,Fl=new pt,os=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),li.subVectors(e,t),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){li.subVectors(i,t),Ni.subVectors(n,t),Il.subVectors(e,t);let o=li.dot(li),a=li.dot(Ni),c=li.dot(Il),l=Ni.dot(Ni),u=Ni.dot(Il),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(e,t,n,i){return li.subVectors(n,t),Ni.subVectors(e,t),li.cross(Ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;gr.subVectors(i,n),xr.subVectors(r,n),Pl.subVectors(e,n);let c=gr.dot(Pl),l=xr.dot(Pl);if(c<=0&&l<=0)return t.copy(n);Ll.subVectors(e,i);let u=gr.dot(Ll),d=xr.dot(Ll);if(u>=0&&d<=u)return t.copy(i);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(gr,o);Dl.subVectors(e,r);let p=gr.dot(Dl),g=xr.dot(Dl);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(xr,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return rf.subVectors(r,i),a=(d-u)/(d-u+(p-g)),t.copy(i).addScaledVector(rf,a);let f=1/(m+v+h);return o=v*f,a=h*f,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Ol(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=bt.workingColorSpace){if(e=wu(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return bt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return bt.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(xn.copy(this),t);let n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Ct){bt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,i=xn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(xa);let n=go(ss.h,xa.h,t),i=go(ss.s,xa.s,t),r=go(ss.l,xa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new we;we.NAMES=yd;var sm=0,Un=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Is,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vt=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bi=rm();function rm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function om(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=ft(s,-65504,65504),Bi.floatView[0]=s;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function am(s){let e=s>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(s&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var Rr=class{static toHalfFloat(e){return om(e)}static fromHalfFloat(e){return am(e)}},Jt=new k,va=new Ge,cm=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ba,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ba&&(e.usage=this.usage),e}};var Mo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lm=0,Kn=new st,Bl=new mt,vr=new k,Vn=new An,lo=new An,sn=new k,xt=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Au(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Vn.min,lo.min),Vn.expandByPoint(sn),sn.addVectors(Vn.max,lo.max),Vn.expandByPoint(sn)):(Vn.expandByPoint(lo.min),Vn.expandByPoint(lo.max))}Vn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(e,l),sn.add(vr)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new k,c[E]=new k;let l=new k,u=new k,d=new k,h=new Ge,p=new Ge,g=new Ge,v=new k,m=new k;function f(E,S,y){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(l),d.sub(l),p.sub(h),g.sub(h);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(w),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(w),a[E].add(v),a[S].add(v),a[y].add(v),c[E].add(m),c[S].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,S=_.length;E<S;++E){let y=_[E],w=y.start,C=y.count;for(let R=w,P=w+C;R<P;R+=3)f(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new k,x=new k,A=new k,M=new k;function T(E){A.fromBufferAttribute(i,E),M.copy(A);let S=a[E];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(M,S);let w=x.dot(c[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,w)}for(let E=0,S=_.length;E<S;++E){let y=_[E],w=y.start,C=y.count;for(let R=w,P=w+C;R<P;R+=3)T(e.getX(R+0)),T(e.getX(R+1)),T(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,d=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new wt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},of=new st,Es=new ls,_a=new Dn,af=new k,ya=new k,ba=new k,Ma=new k,zl=new k,Sa=new k,cf=new k,Ta=new k,lt=class extends mt{constructor(e=new xt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(zl.fromBufferAttribute(d,e),o?Sa.addScaledVector(zl,u):Sa.addScaledVector(zl.sub(t),u))}t.add(Sa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(_a.containsPoint(Es.origin)===!1&&(Es.intersectSphere(_a,af)===null||Es.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(r).invert(),Es.copy(e.ray).applyMatrix4(of),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,A=b;x<A;x+=3){let M=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);i=wa(this,f,e,n,l,u,d,M,T,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let _=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);i=wa(this,o,e,n,l,u,d,_,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,A=b;x<A;x+=3){let M=x,T=x+1,E=x+2;i=wa(this,f,e,n,l,u,d,M,T,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let _=m,b=m+1,x=m+2;i=wa(this,o,e,n,l,u,d,_,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function um(s,e,t,n,i,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Hn,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ta);return l<t.near||l>t.far?null:{distance:l,point:Ta.clone(),object:s}}function wa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ya),s.getVertexPosition(c,ba),s.getVertexPosition(l,Ma);let u=um(s,e,t,n,ya,ba,Ma,cf);if(u){let d=new k;os.getBarycoord(cf,ya,ba,Ma,d),i&&(u.uv=os.getInterpolatedAttribute(i,a,c,l,d,new Ge)),r&&(u.uv1=os.getInterpolatedAttribute(r,a,c,l,d,new Ge)),o&&(u.normal=os.getInterpolatedAttribute(o,a,c,l,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new k,materialIndex:0};os.getNormal(ya,ba,Ma,h.normal),u.face=h,u.barycoord=d}return u}var hn=class s extends xt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function g(v,m,f,_,b,x,A,M,T,E,S){let y=x/T,w=A/E,C=x/2,R=A/2,P=M/2,L=T+1,D=E+1,B=0,U=0,z=new k;for(let H=0;H<D;H++){let Y=H*w-R;for(let X=0;X<L;X++){let ne=X*y-C;z[v]=ne*_,z[m]=Y*b,z[f]=P,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=M>0?1:-1,u.push(z.x,z.y,z.z),d.push(X/T),d.push(1-H/E),B+=1}}for(let H=0;H<E;H++)for(let Y=0;Y<T;Y++){let X=h+Y+L*H,ne=h+Y+L*(H+1),j=h+(Y+1)+L*(H+1),ie=h+(Y+1)+L*H;c.push(X,ne,ie),c.push(ne,j,ie),U+=6}a.addGroup(p,U,S),p+=U,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=Zs(s[t]);for(let i in n)e[i]=n[i]}return e}function hm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Eu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var js={clone:Zs,merge:Sn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new k,lf=new Ge,uf=new Ge,Ht=class extends To{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,lf,uf),t.subVectors(uf,lf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,yr=1,Ha=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(_r,yr,e,t);i.layers=this.layers,this.add(i);let r=new Ht(_r,yr,e,t);r.layers=this.layers,this.add(r);let o=new Ht(_r,yr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(_r,yr,e,t);a.layers=this.layers,this.add(a);let c=new Ht(_r,yr,e,t);c.layers=this.layers,this.add(c);let l=new Ht(_r,yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wo=class extends Yt{constructor(e=[],t=Xs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ga=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hn(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:qi});r.uniforms.tEquirect.value=t;let o=new lt(i,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=qt),new Ha(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Nt=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ba,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new k,Lr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hf=new k,ff=new pt,df=new pt,mm=new k,pf=new st,Aa=new k,kl=new Dn,mf=new st,Vl=new ls,Eo=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kl,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingSphere.expandByPoint(Aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1&&(mf.copy(i).invert(),Vl.copy(e.ray).applyMatrix4(mf),!(this.boundingBox!==null&&Vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===od?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ff.fromBufferAttribute(i.attributes.skinIndex,e),df.fromBufferAttribute(i.attributes.skinWeight,e),hf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=df.getComponent(r);if(o!==0){let a=ff.getComponent(r);pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(mm.copy(hf).applyMatrix4(pf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=cn,u=cn,d,h){super(null,o,a,c,l,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gf=new st,gm=new st,Co=class s{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:gm;gf.multiplyMatrices(a,t[r]),gf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new di(t,e,e,Rn,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},us=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new st,xf=new st,Ea=[],vf=new An,xm=new st,uo=new lt,ho=new Dn,Mt=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),vf.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),ho.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,br),xf.multiplyMatrices(n,br),uo.matrixWorld=xf,uo.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(i*this.count),i,this.count,Vr,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hl=new k,vm=new k,_m=new ht,vn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hl.subVectors(n,t).cross(vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_m.getNormalMatrix(e),i=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Dn,ym=new Ge(.5,.5),Ca=new k,Ur=class{constructor(e=new vn,t=new vn,n=new vn,i=new vn,r=new vn,o=new vn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],v=r[9],m=r[10],f=r[11],_=r[12],b=r[13],x=r[14],A=r[15];if(i[0].setComponents(l-o,p-u,f-g,A-_).normalize(),i[1].setComponents(l+o,p+u,f+g,A+_).normalize(),i[2].setComponents(l+a,p+d,f+v,A+b).normalize(),i[3].setComponents(l-a,p-d,f-v,A-b).normalize(),n)i[4].setComponents(c,h,m,x).normalize(),i[5].setComponents(l-c,p-h,f-m,A-x).normalize();else if(i[4].setComponents(l-c,p-h,f-m,A-x).normalize(),t===hi)i[5].setComponents(l+c,p+h,f+m,A+x).normalize();else if(t===yo)i[5].setComponents(c,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=ym.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ca.x=i.normal.x>0?e.max.x:e.min.x,Ca.y=i.normal.y>0?e.max.y:e.min.y,Ca.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hs=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wa=new k,Xa=new k,_f=new st,fo=new ls,Ra=new Dn,Gl=new k,yf=new k,Fs=class extends mt{constructor(e=new xt,t=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wa.fromBufferAttribute(t,i-1),Xa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(i),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;_f.copy(i).invert(),fo.copy(e.ray).applyMatrix4(_f);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let f=u.getX(v),_=u.getX(v+1),b=Ia(this,e,fo,c,f,_,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),f=Ia(this,e,fo,c,v,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let f=Ia(this,e,fo,c,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=Ia(this,e,fo,c,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ia(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Wa.fromBufferAttribute(a,i),Xa.fromBufferAttribute(a,r),t.distanceSqToSegment(Wa,Xa,Gl,yf)>n)return;Gl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Gl);if(!(l<e.near||l>e.far))return{distance:l,point:yf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var bf=new k,Mf=new k,Os=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)bf.fromBufferAttribute(t,i),Mf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bf.distanceTo(Mf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fs=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new st,tu=new ls,Pa=new Dn,La=new k,Bs=class extends mt{constructor(e=new xt,t=new fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;Sf.copy(i).invert(),tu.copy(e.ray).applyMatrix4(Sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,v=p;g<v;g++){let m=l.getX(g);La.fromBufferAttribute(d,m),Tf(La,m,c,i,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=h,v=p;g<v;g++)La.fromBufferAttribute(d,g),Tf(La,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(s,e,t,n,i,r,o){let a=tu.distanceSqToPoint(s);if(a<t){let c=new k;tu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends Yt{constructor(e,t,n=Ti,i,r,o,a=cn,c=cn,l,u=Tr,d=1){if(u!==Tr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Io=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wt=class s extends xt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],p=[],g=0,v=[],m=n/2,f=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function _(){let x=new k,A=new k,M=0,T=(t-e)/n;for(let E=0;E<=r;E++){let S=[],y=E/r,w=y*(t-e)+e;for(let C=0;C<=i;C++){let R=C/i,P=R*c+a,L=Math.sin(P),D=Math.cos(P);A.x=w*L,A.y=-y*n+m,A.z=w*D,d.push(A.x,A.y,A.z),x.set(L,T,D).normalize(),h.push(x.x,x.y,x.z),p.push(R,1-y),S.push(g++)}v.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){let y=v[S][E],w=v[S+1][E],C=v[S+1][E+1],R=v[S][E+1];(e>0||S!==0)&&(u.push(y,w,R),M+=3),(t>0||S!==r-1)&&(u.push(w,C,R),M+=3)}l.addGroup(f,M,0),f+=M}function b(x){let A=g,M=new Ge,T=new k,E=0,S=x===!0?e:t,y=x===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,m*y,0),h.push(0,y,0),p.push(.5,.5),g++;let w=g;for(let C=0;C<=i;C++){let P=C/i*c+a,L=Math.cos(P),D=Math.sin(P);T.x=S*D,T.y=m*y,T.z=S*L,d.push(T.x,T.y,T.z),h.push(0,y,0),M.x=L*.5+.5,M.y=D*.5*y+.5,p.push(M.x,M.y),g++}for(let C=0;C<i;C++){let R=A+C,P=w+C;x===!0?u.push(P,P+1,R):u.push(P+1,P,R),E+=3}l.addGroup(f,E,x===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class s extends Wt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class s extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new k,x=new k,A=new k;for(let M=0;M<t.length;M+=3)p(t[M+0],b),p(t[M+1],x),p(t[M+2],A),c(b,x,A,_)}function c(_,b,x,A){let M=A+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let S=_.clone().lerp(x,E/M),y=b.clone().lerp(x,E/M),w=M-E;for(let C=0;C<=w;C++)C===0&&E===M?T[E][C]=S:T[E][C]=S.clone().lerp(y,C/w)}for(let E=0;E<M;E++)for(let S=0;S<2*(M-E)-1;S++){let y=Math.floor(S/2);S%2===0?(h(T[E][y+1]),h(T[E+1][y]),h(T[E][y])):(h(T[E][y+1]),h(T[E+1][y+1]),h(T[E+1][y]))}}function l(_){let b=new k;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){let _=new k;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=m(_)/2/Math.PI+.5,A=f(_)/Math.PI+.5;o.push(x,1-A)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let b=o[_+0],x=o[_+2],A=o[_+4],M=Math.max(b,x,A),T=Math.min(b,x,A);M>.9&&T<.1&&(b<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function p(_,b){let x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){let _=new k,b=new k,x=new k,A=new k,M=new Ge,T=new Ge,E=new Ge;for(let S=0,y=0;S<r.length;S+=9,y+=6){_.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),M.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),A.copy(_).add(b).add(x).divideScalar(3);let w=m(A);v(M,y+0,_,w),v(T,y+2,b,w),v(E,y+4,x,w)}}function v(_,b,x,A){A<0&&_.x===1&&(o[b]=_.x-1),x.x===0&&x.z===0&&(o[b]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ge:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],o=[],a=new k,c=new st;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(ft(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends Jn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ge){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*d+this.aX,l=h*d+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ya=class extends Po{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,p*=u,i(o,a,h,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Da=new k,Wl=new Cu,Xl=new Cu,ql=new Cu,pi=class extends Jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Da.subVectors(i[0],i[1]).add(i[0]),l=Da);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Da.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,v,m),Xl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,v,m),ql.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Xl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),ql.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function bm(s,e){let t=1-s;return t*t*e}function Mm(s,e){return 2*(1-s)*s*e}function Sm(s,e){return s*s*e}function xo(s,e,t,n){return bm(s,e)+Mm(s,t)+Sm(s,n)}function Tm(s,e){let t=1-s;return t*t*t*e}function wm(s,e){let t=1-s;return 3*t*t*s*e}function Am(s,e){return 3*(1-s)*s*s*e}function Em(s,e){return s*s*s*e}function vo(s,e,t,n,i){return Tm(s,e)+wm(s,t)+Am(s,n)+Em(s,i)}var Za=class extends Jn{constructor(e=new Ge,t=new Ge,n=new Ge,i=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ge){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,i.x,r.x,o.x,a.x),vo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends Jn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,i.x,r.x,o.x,a.x),vo(e,i.y,r.y,o.y,a.y),vo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Jn{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Jn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Jn{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Jn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y),xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(wf(a,c.x,l.x,u.x,d.x),wf(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ge().fromArray(i))}return this}},Cm=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:pi,CubicBezierCurve:Za,CubicBezierCurve3:ja,EllipseCurve:Po,LineCurve:Ka,LineCurve3:Ja,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Lo,SplineCurve:Qa});var Vs=class s extends qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Nr=class s extends xt{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ft(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new k,h=new Ge,p=new k,g=new k,v=new k,m=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let _=0;_<=t;_++){let b=n+_*u*i,x=Math.sin(b),A=Math.cos(b);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*x,d.y=e[M].y,d.z=e[M].x*A,o.push(d.x,d.y,d.z),h.x=_/t,h.y=M/(e.length-1),a.push(h.x,h.y);let T=c[3*M+0]*x,E=c[3*M+1],S=c[3*M+0]*A;l.push(T,E,S)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let x=b+_*e.length,A=x,M=x+e.length,T=x+e.length+1,E=x+1;r.push(A,M,E),r.push(T,E,M)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class s extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=e/a,h=t/c,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let _=f*h-o;for(let b=0;b<l;b++){let x=b*d-r;g.push(x,-_,0),v.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let b=_+l*f,x=_+l*(f+1),A=_+1+l*(f+1),M=_+1+l*f;p.push(b,x,M),p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cn=class s extends xt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new k,h=new k,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let _=[],b=f/n,x=0;f===0&&o===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let M=A/t;d.x=-e*Math.cos(i+M*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(i+M*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(M+x,1-b),_.push(l++)}u.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let b=u[f][_+1],x=u[f][_],A=u[f+1][_],M=u[f+1][_+1];(f!==0||o>0)&&p.push(b,x,M),(f!==n-1||c<Math.PI)&&p.push(x,A,M)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class s extends xt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new k,d=new k,h=new k;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let v=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,_=(i+1)*p+g;o.push(v,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hs=class s extends xt{constructor(e=new Lo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Ge,u=new k,d=[],h=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),_(),f()}function m(b){u=e.getPointAt(b/t,u);let x=o.normals[b],A=o.binormals[b];for(let M=0;M<=i;M++){let T=M/i*Math.PI*2,E=Math.sin(T),S=-Math.cos(T);c.x=S*x.x+E*A.x,c.y=S*x.y+E*A.y,c.z=S*x.z+E*A.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=t;b++)for(let x=1;x<=i;x++){let A=(i+1)*(b-1)+(x-1),M=(i+1)*b+(x-1),T=(i+1)*b+x,E=(i+1)*(b-1)+x;g.push(A,M,E),g.push(M,T,E)}}function _(){for(let b=0;b<=t;b++)for(let x=0;x<=i;x++)l.x=b/t,l.y=x/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Cm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $e=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ec=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ua(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Rm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Im(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Af(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function bd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=e,a=2*t-n;break;case Ql:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:o=e,c=2*n-t;break;case Ql:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,f=-h*m+2*h*v-h*g,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let A=0;A!==a;++A)r[A]=f*o[u+A]+_*o[l+A]+b*o[c+A]+x*o[d+A];return r}},ic=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},sc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Rm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ds;var Hi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ls;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};Do.prototype.ValueTypeName="color";var _i=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};_i.prototype.ValueTypeName="number";var rc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)un.slerpFlat(r,0,o,l-a,o,l,c);return r}},yi=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ls;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Nn{constructor(e,t,n,i){super(e,t,n,i)}};bi.prototype.ValueTypeName="vector";var Uo=class{constructor(e="",t=-1,n=[],i=ad){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Im(c);c=Af(c,1,u),l=Af(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=i[d];h||(i[d]=h=[]),h.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,p,g,v){if(p.length!==0){let m=[],f=[];bd(p,m,f,g),m.length!==0&&v.push(new d(h,m,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)p[h[g].morphTargets[v]]=-1;for(let v in p){let m=[],f=[];for(let _=0;_!==h[g].morphTargets.length;++_){let b=h[g];m.push(b.time),f.push(b.morphTarget===v?1:0)}i.push(new _i(".morphTargetInfluence["+v+"]",m,f))}c=p.length*o}else{let p=".bones["+t[d].name+"]";n(bi,p+".position",h,"pos",i),n(yi,p+".quaternion",h,"rot",i),n(bi,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return Do;case"quaternion":return yi;case"bool":case"boolean":return Hi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Lm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Pm(s.type);if(s.times===void 0){let t=[],n=[];bd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},oc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Md=new oc,Mi=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},nu=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Oi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,v=0,m=new ReadableStream({start(f){_();function _(){d.read().then(({done:b,value:x})=>{if(b)f.close();else{v+=x.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let M=0,T=u.length;M<T;M++){let E=u[M];E.onProgress&&E.onProgress(A)}f.enqueue(x),_()}},b=>{f.error(b)})}}});return new Response(m)}else throw new nu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{vi.add(`file:${e}`,l);let u=Oi[e];delete Oi[e];for(let d=0,h=u.length;d<h;d++){let p=u[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Oi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let d=0,h=u.length;d<h;d++){let p=u[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,ds=class extends Mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Mr.get(o);d===void 0&&(d=[],Mr.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=wr("img");function c(){u(),t&&t(this);let d=Mr.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),vi.remove(`image:${e}`);let h=Mr.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(d)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Gs=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new ds(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ws=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},No=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yl=new st,Ef=new k,Cf=new k,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},iu=class extends Fo{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oo=class extends Ws{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rf=new st,po=new k,Zl=new k,su=class extends Fo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),Zl.copy(n.position),Zl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zl),n.updateMatrixWorld(),i.makeTranslation(-po.x,-po.y,-po.z),Rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rf,n.coordinateSystem,n.reversedDepth)}},Bo=class extends Ws{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wi=class extends To{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends Fo{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new ru}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var jl=new WeakMap,zo=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(jl.has(o)===!0)i&&i(jl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),jl.set(c,l),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ac=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ru="\\[\\]\\.:\\/",Dm=new RegExp("["+Ru+"]","g"),Iu="[^"+Ru+"]",Um="[^"+Ru.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",Iu),Fm=/(WCOD+)?/.source.replace("WCOD",Um),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),zm=new RegExp("^"+Nm+Fm+Om+Bm+"$"),km=["material","materials","bones","map"],ou=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=ou;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var If=new st,ko=class{constructor(e,t,n=0,i=1/0){this.ray=new ls(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return If.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(Pf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)au(e[i],this,n,t);return n.sort(Pf),n}};function Pf(s,e){return s.distance-e.distance}function au(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)au(r[o],e,t,!0)}}function Pu(s,e,t,n){let i=Vm(n);switch(t){case vu:return s*e;case Vr:return s*e/i.components*i.byteLength;case Mc:return s*e/i.components*i.byteLength;case yu:return s*e*2/i.components*i.byteLength;case Sc:return s*e*2/i.components*i.byteLength;case _u:return s*e*3/i.components*i.byteLength;case Rn:return s*e*4/i.components*i.byteLength;case Tc:return s*e*4/i.components*i.byteLength;case Go:case Wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(s,16)*Math.max(e,8)/4;case wc:case Ec:return Math.max(s,8)*Math.max(e,8)/2;case Rc:case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case qc:case Yc:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jc:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Jc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(s){switch(s){case Gn:case pu:return{byteLength:1,components:1};case Br:case mu:case Qn:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case Ti:case _c:case $n:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gm(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,sg=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Fg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,C1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,R1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ax=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hx=`#define PHONG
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
}`,fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dx=`#define STANDARD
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
}`,px=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:qm,alphamap_pars_fragment:Ym,alphatest_fragment:Zm,alphatest_pars_fragment:jm,aomap_fragment:Km,aomap_pars_fragment:Jm,batching_pars_vertex:$m,batching_vertex:Qm,begin_vertex:eg,beginnormal_vertex:tg,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:sg,clipping_planes_fragment:rg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:ag,clipping_planes_vertex:cg,color_fragment:lg,color_pars_fragment:ug,color_pars_vertex:hg,color_vertex:fg,common:dg,cube_uv_reflection_fragment:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:vg,emissivemap_pars_fragment:_g,colorspace_fragment:yg,colorspace_pars_fragment:bg,envmap_fragment:Mg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Tg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Fg,envmap_vertex:Ag,fog_vertex:Eg,fog_pars_vertex:Cg,fog_fragment:Rg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Ng,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Gg,lights_fragment_maps:Wg,lights_fragment_end:Xg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:jg,map_fragment:Kg,map_pars_fragment:Jg,map_particle_fragment:$g,map_particle_pars_fragment:Qg,metalnessmap_fragment:e1,metalnessmap_pars_fragment:t1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:s1,morphtarget_pars_vertex:r1,morphtarget_vertex:o1,normal_fragment_begin:a1,normal_fragment_maps:c1,normal_pars_fragment:l1,normal_pars_vertex:u1,normal_vertex:h1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:x1,packing:v1,premultiplied_alpha_fragment:_1,project_vertex:y1,dithering_fragment:b1,dithering_pars_fragment:M1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:w1,shadowmap_pars_vertex:A1,shadowmap_vertex:E1,shadowmask_pars_fragment:C1,skinbase_vertex:R1,skinning_pars_vertex:I1,skinning_vertex:P1,skinnormal_vertex:L1,specularmap_fragment:D1,specularmap_pars_fragment:U1,tonemapping_fragment:N1,tonemapping_pars_fragment:F1,transmission_fragment:O1,transmission_pars_fragment:B1,uv_pars_fragment:z1,uv_pars_vertex:k1,uv_vertex:V1,worldpos_vertex:H1,background_vert:G1,background_frag:W1,backgroundCube_vert:X1,backgroundCube_frag:q1,cube_vert:Y1,cube_frag:Z1,depth_vert:j1,depth_frag:K1,distanceRGBA_vert:J1,distanceRGBA_frag:$1,equirect_vert:Q1,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ox,meshmatcap_vert:ax,meshmatcap_frag:cx,meshnormal_vert:lx,meshnormal_frag:ux,meshphong_vert:hx,meshphong_frag:fx,meshphysical_vert:dx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:vx,shadow_vert:_x,shadow_frag:yx,sprite_vert:bx,sprite_frag:Mx},Oe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},wi={basic:{uniforms:Sn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Sn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Sn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Sn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Sn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Sn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Sn([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Sn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Sn([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Sn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Sn([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Sn([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Sn([Oe.lights,Oe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};wi.physical={uniforms:Sn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Qc={r:0,b:0,g:0},Ks=new bn,Sx=new st;function Tx(s,e,t,n,i,r,o){let a=new we(0),c=r===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,A=g(b);A===null?f(a,c):A&&A.isColor&&(f(A,1),x=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Ho)?(u===void 0&&(u=new lt(new hn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Zs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ks.copy(x.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Ks)),u.material.toneMapped=bt.getTransfer(A.colorSpace)!==Lt,(d!==A||h!==A.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=A,h=A.version,p=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new lt(new Vt(2,2),new Zt({name:"BackgroundMaterial",uniforms:Zs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=bt.getTransfer(A.colorSpace)!==Lt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||h!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=A,h=A.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,x){b.getRGB(Qc,Eu(s)),n.buffers.color.setClear(Qc.r,Qc.g,Qc.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:v,addToRenderList:m,dispose:_}}function wx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(y,w,C,R,P){let L=!1,D=d(R,C,w);r!==D&&(r=D,l(r.object)),L=p(y,R,C,P),L&&g(y,R,C,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(y,w,C,R),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,w,C){let R=C.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let L=P[w.id];L===void 0&&(L={},P[w.id]=L);let D=L[R];return D===void 0&&(D=h(c()),L[R]=D),D}function h(y){let w=[],C=[],R=[];for(let P=0;P<t;P++)w[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,w,C,R){let P=r.attributes,L=w.attributes,D=0,B=C.getAttributes();for(let U in B)if(B[U].location>=0){let H=P[U],Y=L[U];if(Y===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;D++}return r.attributesNum!==D||r.index!==R}function g(y,w,C,R){let P={},L=w.attributes,D=0,B=C.getAttributes();for(let U in B)if(B[U].location>=0){let H=L[U];H===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),P[U]=Y,D++}r.attributes=P,r.attributesNum=D,r.index=R}function v(){let y=r.newAttributes;for(let w=0,C=y.length;w<C;w++)y[w]=0}function m(y){f(y,0)}function f(y,w){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[y]=1,R[y]===0&&(s.enableVertexAttribArray(y),R[y]=1),P[y]!==w&&(s.vertexAttribDivisor(y,w),P[y]=w)}function _(){let y=r.newAttributes,w=r.enabledAttributes;for(let C=0,R=w.length;C<R;C++)w[C]!==y[C]&&(s.disableVertexAttribArray(C),w[C]=0)}function b(y,w,C,R,P,L,D){D===!0?s.vertexAttribIPointer(y,w,C,P,L):s.vertexAttribPointer(y,w,C,R,P,L)}function x(y,w,C,R){v();let P=R.attributes,L=C.getAttributes(),D=w.defaultAttributeValues;for(let B in L){let U=L[B];if(U.location>=0){let z=P[B];if(z===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let H=z.normalized,Y=z.itemSize,X=e.get(z);if(X===void 0)continue;let ne=X.buffer,j=X.type,ie=X.bytesPerElement,G=j===s.INT||j===s.UNSIGNED_INT||z.gpuType===_c;if(z.isInterleavedBufferAttribute){let V=z.data,J=V.stride,me=z.offset;if(V.isInstancedInterleavedBuffer){for(let pe=0;pe<U.locationSize;pe++)f(U.location+pe,V.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let pe=0;pe<U.locationSize;pe++)m(U.location+pe);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let pe=0;pe<U.locationSize;pe++)b(U.location+pe,Y/U.locationSize,j,H,J*ie,(me+Y/U.locationSize*pe)*ie,G)}else{if(z.isInstancedBufferAttribute){for(let V=0;V<U.locationSize;V++)f(U.location+V,z.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let V=0;V<U.locationSize;V++)m(U.location+V);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let V=0;V<U.locationSize;V++)b(U.location+V,Y/U.locationSize,j,H,Y*ie,Y/U.locationSize*V*ie,G)}}else if(D!==void 0){let H=D[B];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(U.location,H);break;case 3:s.vertexAttrib3fv(U.location,H);break;case 4:s.vertexAttrib4fv(U.location,H);break;default:s.vertexAttrib1fv(U.location,H)}}}}_()}function A(){E();for(let y in n){let w=n[y];for(let C in w){let R=w[C];for(let P in R)u(R[P].object),delete R[P];delete w[C]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let w=n[y.id];for(let C in w){let R=w[C];for(let P in R)u(R[P].object),delete R[P];delete w[C]}delete n[y.id]}function T(y){for(let w in n){let C=n[w];if(C[y.id]===void 0)continue;let R=C[y.id];for(let P in R)u(R[P].object),delete R[P];delete C[y.id]}}function E(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Ax(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ex(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Rn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Gn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==$n&&!E)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:A,maxSamples:M}}function Cx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new vn,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,b=_*4,x=f.clippingState||null;c.value=x,x=u(g,h,b,p);for(let A=0;A!==b;++A)x[A]=t[A];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,x=p;b!==v;++b,x+=4)o.copy(d[b]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Rx(s){let e=new WeakMap;function t(o,a){return a===ms?o.mapping=Xs:a===xc&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ms||a===xc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ga(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=4,Sd=[.125,.215,.35,.446,.526,.582],Qs=20,Lu=new Wi,Td=new we,Du=null,Uu=0,Nu=0,Fu=!1,$s=(1+Math.sqrt(5))/2,Gr=1/$s,wd=[new k(-$s,Gr,0),new k($s,Gr,0),new k(-Gr,0,$s),new k(Gr,0,$s),new k(0,$s,-Gr),new k(0,$s,Gr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ix=new k,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ix}=r;Du=this._renderer.getRenderTarget(),Uu=this._renderer.getActiveCubeFace(),Nu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,Uu,Nu),this._renderer.xr.enabled=Fu,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),Uu=this._renderer.getActiveCubeFace(),Nu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Qn,format:Rn,colorSpace:ln,depthBuffer:!1},i=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Px(r)),this._blurMaterial=Lx(r,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Lu)}_sceneToCubeUV(e,t,n,i,r){let c=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Td),d.toneMapping=Yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let v=new vt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new lt(new hn,v),f=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,f=!0):(v.color.copy(Td),f=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let A=this._cubeSize;el(i,x*A,b>2?A:0,A,A),d.setRenderTarget(i),f&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Xs||e.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;el(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Lu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wd[(i-r-1)%wd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new lt(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Qs;m>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let f=[],_=0;for(let T=0;T<Qs;++T){let E=T/v,S=Math.exp(-E*E/2);f.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/_;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let x=this._sizeLods[i],A=3*x*(i>b-Wr?i-b+Wr:0),M=4*(this._cubeSize-x);el(t,A,M,3*x,2*x),c.setRenderTarget(t),c.render(d,Lu)}};function Px(s){let e=[],t=[],n=[],i=s,r=s-Wr+1+Sd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Wr?c=Sd[o-s+Wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,f=1,_=new Float32Array(v*g*p),b=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let M=0;M<p;M++){let T=M%3*2/3-1,E=M>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(S,v*g*M),b.set(h,m*g*M);let y=[M,M,M,M,M,M];x.set(y,f*g*M)}let A=new xt;A.setAttribute("position",new wt(_,v)),A.setAttribute("uv",new wt(b,m)),A.setAttribute("faceIndex",new wt(x,f)),e.push(A),i>Wr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ad(s,e,t){let n=new yn(s,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Lx(s,e,t){let n=new Float32Array(Qs),i=new k(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ed(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Cd(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function qu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ms||c===xc,u=c===Xs||c===qs;if(l||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new nl(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new nl(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ux(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Nx(s,e,t,n){let i={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(d){let h=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let b=0,x=_.length;b<x;b+=3){let A=_[b+0],M=_[b+1],T=_[b+2];h.push(A,M,M,T,T,A)}}else if(g!==void 0){let _=g.array;v=g.version;for(let b=0,x=_.length/3-1;b<x;b+=3){let A=b+0,M=b+1,T=b+2;h.push(A,M,M,T,T,A)}}else return;let m=new(Au(h)?So:Mo)(h,1);m.version=v;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Fx(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(h,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,v,0,g);let f=0;for(let _=0;_<g;_++)f+=p[_]*v[_];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ox(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Bx(s,e,t){let n=new WeakMap,i=new pt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=a.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*A*4*d),T=new bo(M,x,A,d);T.type=$n,T.needsUpdate=!0;let E=b*4;for(let y=0;y<d;y++){let w=m[y],C=f[y],R=_[y],P=x*A*4*y;for(let L=0;L<w.count;L++){let D=L*E;p===!0&&(i.fromBufferAttribute(w,L),M[P+D+0]=i.x,M[P+D+1]=i.y,M[P+D+2]=i.z,M[P+D+3]=0),g===!0&&(i.fromBufferAttribute(C,L),M[P+D+4]=i.x,M[P+D+5]=i.y,M[P+D+6]=i.z,M[P+D+7]=0),v===!0&&(i.fromBufferAttribute(R,L),M[P+D+8]=i.x,M[P+D+9]=i.y,M[P+D+10]=i.z,M[P+D+11]=R.itemSize===4?i.w:1)}}h={count:d,texture:T,size:new Ge(x,A)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function zx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Yd=new Yt,Rd=new zs(1,1),Zd=new bo,jd=new Va,Kd=new wo,Id=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);function qr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Id[i];if(r===void 0&&(r=new Float32Array(i),Id[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function en(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sl(s,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),en(t,e)}}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),en(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),en(t,e)}}function Wx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Ud.set(n),s.uniformMatrix2fv(this.addr,!1,Ud),en(t,n)}}function Xx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Dd.set(n),s.uniformMatrix3fv(this.addr,!1,Dd),en(t,n)}}function qx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Ld.set(n),s.uniformMatrix4fv(this.addr,!1,Ld),en(t,n)}}function Yx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),en(t,e)}}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),en(t,e)}}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),en(t,e)}}function Jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),en(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),en(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),en(t,e)}}function tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Rd.compareFunction=Su,r=Rd):r=Yd,t.setTexture2D(e||r,i)}function nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jd,i)}function iv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Kd,i)}function sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zd,i)}function rv(s){switch(s){case 5126:return kx;case 35664:return Vx;case 35665:return Hx;case 35666:return Gx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return jx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return $x;case 36295:return Qx;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(s,e){s.uniform1fv(this.addr,e)}function av(s,e){let t=qr(e,this.size,2);s.uniform2fv(this.addr,t)}function cv(s,e){let t=qr(e,this.size,3);s.uniform3fv(this.addr,t)}function lv(s,e){let t=qr(e,this.size,4);s.uniform4fv(this.addr,t)}function uv(s,e){let t=qr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hv(s,e){let t=qr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fv(s,e){let t=qr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dv(s,e){s.uniform1iv(this.addr,e)}function pv(s,e){s.uniform2iv(this.addr,e)}function mv(s,e){s.uniform3iv(this.addr,e)}function gv(s,e){s.uniform4iv(this.addr,e)}function xv(s,e){s.uniform1uiv(this.addr,e)}function vv(s,e){s.uniform2uiv(this.addr,e)}function _v(s,e){s.uniform3uiv(this.addr,e)}function yv(s,e){s.uniform4uiv(this.addr,e)}function bv(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Yd,r[o])}function Mv(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||jd,r[o])}function Sv(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Kd,r[o])}function Tv(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Zd,r[o])}function wv(s){switch(s){case 5126:return ov;case 35664:return av;case 35665:return cv;case 35666:return lv;case 35674:return uv;case 35675:return hv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Tv}}var Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rv(t.type)}},zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wv(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function Nd(s,e){s.seq.push(e),s.map[e.id]=e}function Av(s,e,t){let n=s.name,i=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Nd(t,l===void 0?new Bu(a,s,e):new zu(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new ku(a),Nd(t,d)),t=d}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Av(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Fd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ev=37297,Cv=0;function Rv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Od=new ht;function Iv(s){bt._getMatrix(Od,bt.workingColorSpace,s);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(s)){case _o:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Rv(s.getShaderSource(e),a)}else return r}function Pv(s,e){let t=Iv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lv(s,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case gc:t="ACESFilmic";break;case sd:t="AgX";break;case rd:t="Neutral";break;case id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new k;function Dv(){bt.getLuminanceCoefficients(tl);let s=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function Nv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Zo(s){return s!==""}function zd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(s){return s.replace(Ov,zv)}var Bv=new Map;function zv(s,e){let t=gt[e];if(t===void 0){let n=Bv.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vu(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(s){return s.replace(kv,Vv)}function Vv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function Gv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function Xv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fu:e="ENVMAP_BLENDING_MULTIPLY";break;case $f:e="ENVMAP_BLENDING_MIX";break;case Qf:e="ENVMAP_BLENDING_ADD";break}return e}function qv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Hv(t),l=Gv(t),u=Wv(t),d=Xv(t),h=qv(t),p=Uv(t),g=Nv(r),v=i.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zo).join(`
`),f.length>0&&(f+=`
`)):(m=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),f=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Pv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Vu(o),o=zd(o,t),o=kd(o,t),a=Vu(a),a=zd(a,t),a=kd(a,t),o=Vd(o),a=Vd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=_+m+o,x=_+f+a,A=Fd(i,i.VERTEX_SHADER,b),M=Fd(i,i.FRAGMENT_SHADER,x);i.attachShader(v,A),i.attachShader(v,M),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(w){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(v)||"",R=i.getShaderInfoLog(A)||"",P=i.getShaderInfoLog(M)||"",L=C.trim(),D=R.trim(),B=P.trim(),U=!0,z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,M);else{let H=Bd(i,A,"vertex"),Y=Bd(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+H+`
`+Y)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||B==="")&&(z=!1);z&&(w.diagnostics={runnable:U,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:f}})}i.deleteShader(A),i.deleteShader(M),E=new Xr(i,v),S=Fv(i,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Ev)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=M,this}var Zv=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gu(e),t.set(e,n)),n}},Gu=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function jv(s,e,t,n,i,r,o){let a=new Cr,c=new Hu,l=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,w,C,R){let P=C.fog,L=R.geometry,D=S.isMeshStandardMaterial?C.environment:null,B=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),U=B&&B.mapping===Ho?B.image.height:null,z=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=H!==void 0?H.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let ne,j,ie,G;if(z){let St=wi[z];ne=St.vertexShader,j=St.fragmentShader}else ne=S.vertexShader,j=S.fragmentShader,c.update(S),ie=c.getVertexShaderID(S),G=c.getFragmentShaderID(S);let V=s.getRenderTarget(),J=s.state.buffers.depth.getReversed(),me=R.isInstancedMesh===!0,pe=R.isBatchedMesh===!0,Se=!!S.map,Be=!!S.matcap,N=!!B,ue=!!S.aoMap,xe=!!S.lightMap,Z=!!S.bumpMap,q=!!S.normalMap,ce=!!S.displacementMap,$=!!S.emissiveMap,le=!!S.metalnessMap,fe=!!S.roughnessMap,Me=S.anisotropy>0,O=S.clearcoat>0,I=S.dispersion>0,W=S.iridescence>0,ee=S.sheen>0,ae=S.transmission>0,se=Me&&!!S.anisotropyMap,Pe=O&&!!S.clearcoatMap,oe=O&&!!S.clearcoatNormalMap,Ie=O&&!!S.clearcoatRoughnessMap,ke=W&&!!S.iridescenceMap,be=W&&!!S.iridescenceThicknessMap,Ne=ee&&!!S.sheenColorMap,Je=ee&&!!S.sheenRoughnessMap,We=!!S.specularMap,Fe=!!S.specularColorMap,ct=!!S.specularIntensityMap,K=ae&&!!S.transmissionMap,Te=ae&&!!S.thicknessMap,Ue=!!S.gradientMap,je=!!S.alphaMap,Ae=S.alphaTest>0,ve=!!S.alphaHash,ze=!!S.extensions,ut=Yi;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ut=s.toneMapping);let Rt={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:j,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:pe,batchingColor:pe&&R._colorsTexture!==null,instancing:me,instancingColor:me&&R.instanceColor!==null,instancingMorph:me&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ln,alphaToCoverage:!!S.alphaToCoverage,map:Se,matcap:Be,envMap:N,envMapMode:N&&B.mapping,envMapCubeUVHeight:U,aoMap:ue,lightMap:xe,bumpMap:Z,normalMap:q,displacementMap:h&&ce,emissiveMap:$,normalMapObjectSpace:q&&S.normalMapType===ud,normalMapTangentSpace:q&&S.normalMapType===Mu,metalnessMap:le,roughnessMap:fe,anisotropy:Me,anisotropyMap:se,clearcoat:O,clearcoatMap:Pe,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ie,dispersion:I,iridescence:W,iridescenceMap:ke,iridescenceThicknessMap:be,sheen:ee,sheenColorMap:Ne,sheenRoughnessMap:Je,specularMap:We,specularColorMap:Fe,specularIntensityMap:ct,transmission:ae,transmissionMap:K,thicknessMap:Te,gradientMap:Ue,opaque:S.transparent===!1&&S.blending===Is&&S.alphaToCoverage===!1,alphaMap:je,alphaTest:Ae,alphaHash:ve,combine:S.combine,mapUv:Se&&v(S.map.channel),aoMapUv:ue&&v(S.aoMap.channel),lightMapUv:xe&&v(S.lightMap.channel),bumpMapUv:Z&&v(S.bumpMap.channel),normalMapUv:q&&v(S.normalMap.channel),displacementMapUv:ce&&v(S.displacementMap.channel),emissiveMapUv:$&&v(S.emissiveMap.channel),metalnessMapUv:le&&v(S.metalnessMap.channel),roughnessMapUv:fe&&v(S.roughnessMap.channel),anisotropyMapUv:se&&v(S.anisotropyMap.channel),clearcoatMapUv:Pe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Je&&v(S.sheenRoughnessMap.channel),specularMapUv:We&&v(S.specularMap.channel),specularColorMapUv:Fe&&v(S.specularColorMap.channel),specularIntensityMapUv:ct&&v(S.specularIntensityMap.channel),transmissionMapUv:K&&v(S.transmissionMap.channel),thicknessMapUv:Te&&v(S.thicknessMap.channel),alphaMapUv:je&&v(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(q||Me),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Se||je),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:X,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Se&&S.map.isVideoTexture===!0&&bt.getTransfer(S.map.colorSpace)===Lt,decodeVideoTextureEmissive:$&&S.emissiveMap.isVideoTexture===!0&&bt.getTransfer(S.emissiveMap.colorSpace)===Lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===At,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function f(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)y.push(w),y.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(_(y,S),b(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let y=g[S.type],w;if(y){let C=wi[y];w=js.clone(C.uniforms)}else w=S.uniforms;return w}function A(S,y){let w;for(let C=0,R=u.length;C<R;C++){let P=u[C];if(P.cacheKey===y){w=P,++w.usedTimes;break}}return w===void 0&&(w=new Yv(s,y,S,r),u.push(w)),w}function M(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:E}}function Kv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Jv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,h,p,g,v,m){let f=s[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),e++,f}function a(d,h,p,g,v,m){let f=o(d,h,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(d,h,p,g,v,m){let f=o(d,h,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||Jv),n.length>1&&n.sort(h||Gd),i.length>1&&i.sort(h||Gd)}function u(){for(let d=e,h=s.length;d<h;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function $v(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Wd,s.set(n,[o])):i>=r.length?(o=new Wd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Qv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new we};break;case"SpotLight":t={position:new k,direction:new k,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function e_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var t_=0;function n_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function i_(s){let e=new Qv,t=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,r=new st,o=new st;function a(l){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,_=0,b=0,x=0,A=0,M=0,T=0;l.sort(n_);for(let S=0,y=l.length;S<y;S++){let w=l[S],C=w.color,R=w.intensity,P=w.distance,L=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=C.r*R,d+=C.g*R,h+=C.b*R;else if(w.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(w.sh.coefficients[D],R);T++}else if(w.isDirectionalLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,U=t.get(w);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=w.shadow.matrix,_++}n.directional[p]=D,p++}else if(w.isSpotLight){let D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(C).multiplyScalar(R),D.distance=P,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,n.spot[v]=D;let B=w.shadow;if(w.map&&(n.spotLightMap[A]=w.map,A++,B.updateMatrices(w),w.castShadow&&M++),n.spotLightMatrix[v]=B.matrix,w.castShadow){let U=t.get(w);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=L,x++}v++}else if(w.isRectAreaLight){let D=e.get(w);D.color.copy(C).multiplyScalar(R),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=D,m++}else if(w.isPointLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let B=w.shadow,U=t.get(w);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=D,g++}else if(w.isHemisphereLight){let D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(R),D.groundColor.copy(w.groundColor).multiplyScalar(R),n.hemi[f]=D,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==_||E.numPointShadows!==b||E.numSpotShadows!==x||E.numSpotMaps!==A||E.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=_,E.numPointShadows=b,E.numSpotShadows=x,E.numSpotMaps=A,E.numLightProbes=T,n.version=t_++)}function c(l,u){let d=0,h=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let b=l[f];if(b.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(b.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Xd(s){let e=new i_(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function s_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Xd(s),e.set(i,[a])):r>=o.length?(a=new Xd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function a_(s,e,t){let n=new Ur,i=new Ge,r=new Ge,o=new pt,a=new ec({depthPacking:ld}),c=new tc,l={},u=t.maxTextureSize,d={[Hn]:dn,[dn]:Hn,[At]:At},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let f=this.type;this.render=function(M,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),C=s.state;C.setBlending(qi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=f!==Si&&this.type===Si,P=f===Si&&this.type!==Si;for(let L=0,D=M.length;L<D;L++){let B=M[L],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let z=U.getFrameExtents();if(i.multiply(z),r.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/z.x),i.x=r.x*z.x,U.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/z.y),i.y=r.y*z.y,U.mapSize.y=r.y)),U.map===null||R===!0||P===!0){let Y=this.type!==Si?{minFilter:cn,magFilter:cn}:{};U.map!==null&&U.map.dispose(),U.map=new yn(i.x,i.y,Y),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let H=U.getViewportCount();for(let Y=0;Y<H;Y++){let X=U.getViewport(Y);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),C.viewport(o),U.updateMatrices(B,Y),n=U.getFrustum(),x(T,E,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===Si&&_(U,E),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,w)};function _(M,T){let E=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yn(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,E,h,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,E,p,v,null)}function b(M,T,E,S){let y=null,w=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)y=w;else if(y=E.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=y.uuid,R=T.uuid,P=l[C];P===void 0&&(P={},l[C]=P);let L=P[R];L===void 0&&(L=y.clone(),P[R]=L,T.addEventListener("dispose",A)),y=L}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Si?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=s.properties.get(y);C.light=E}return y}function x(M,T,E,S,y){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Si)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let R=e.update(M),P=M.material;if(Array.isArray(P)){let L=R.groups;for(let D=0,B=L.length;D<B;D++){let U=L[D],z=P[U.materialIndex];if(z&&z.visible){let H=b(M,z,S,y);M.onBeforeShadow(s,M,T,E,R,H,U),s.renderBufferDirect(E,null,R,H,M,U),M.onAfterShadow(s,M,T,E,R,H,U)}}}else if(P.visible){let L=b(M,P,S,y);M.onBeforeShadow(s,M,T,E,R,L,null),s.renderBufferDirect(E,null,R,L,M,null),M.onAfterShadow(s,M,T,E,R,L,null)}}let C=M.children;for(let R=0,P=C.length;R<P;R++)x(C[R],T,E,S,y)}function A(M){M.target.removeEventListener("dispose",A);for(let E in l){let S=l[E],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var c_={[lc]:uc,[hc]:pc,[fc]:mc,[Ps]:dc,[uc]:lc,[pc]:hc,[mc]:fc,[dc]:Ps};function l_(s,e){function t(){let K=!1,Te=new pt,Ue=null,je=new pt(0,0,0,0);return{setMask:function(Ae){Ue!==Ae&&!K&&(s.colorMask(Ae,Ae,Ae,Ae),Ue=Ae)},setLocked:function(Ae){K=Ae},setClear:function(Ae,ve,ze,ut,Rt){Rt===!0&&(Ae*=ut,ve*=ut,ze*=ut),Te.set(Ae,ve,ze,ut),je.equals(Te)===!1&&(s.clearColor(Ae,ve,ze,ut),je.copy(Te))},reset:function(){K=!1,Ue=null,je.set(-1,0,0,0)}}}function n(){let K=!1,Te=!1,Ue=null,je=null,Ae=null;return{setReversed:function(ve){if(Te!==ve){let ze=e.get("EXT_clip_control");ve?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Te=ve;let ut=Ae;Ae=null,this.setClear(ut)}},getReversed:function(){return Te},setTest:function(ve){ve?V(s.DEPTH_TEST):J(s.DEPTH_TEST)},setMask:function(ve){Ue!==ve&&!K&&(s.depthMask(ve),Ue=ve)},setFunc:function(ve){if(Te&&(ve=c_[ve]),je!==ve){switch(ve){case lc:s.depthFunc(s.NEVER);break;case uc:s.depthFunc(s.ALWAYS);break;case hc:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case fc:s.depthFunc(s.EQUAL);break;case dc:s.depthFunc(s.GEQUAL);break;case pc:s.depthFunc(s.GREATER);break;case mc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}je=ve}},setLocked:function(ve){K=ve},setClear:function(ve){Ae!==ve&&(Te&&(ve=1-ve),s.clearDepth(ve),Ae=ve)},reset:function(){K=!1,Ue=null,je=null,Ae=null,Te=!1}}}function i(){let K=!1,Te=null,Ue=null,je=null,Ae=null,ve=null,ze=null,ut=null,Rt=null;return{setTest:function(St){K||(St?V(s.STENCIL_TEST):J(s.STENCIL_TEST))},setMask:function(St){Te!==St&&!K&&(s.stencilMask(St),Te=St)},setFunc:function(St,ni,Bn){(Ue!==St||je!==ni||Ae!==Bn)&&(s.stencilFunc(St,ni,Bn),Ue=St,je=ni,Ae=Bn)},setOp:function(St,ni,Bn){(ve!==St||ze!==ni||ut!==Bn)&&(s.stencilOp(St,ni,Bn),ve=St,ze=ni,ut=Bn)},setLocked:function(St){K=St},setClear:function(St){Rt!==St&&(s.clearStencil(St),Rt=St)},reset:function(){K=!1,Te=null,Ue=null,je=null,Ae=null,ve=null,ze=null,ut=null,Rt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,_=null,b=null,x=null,A=null,M=null,T=new we(0,0,0),E=0,S=!1,y=null,w=null,C=null,R=null,P=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=B>=2);let z=null,H={},Y=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),ne=new pt().fromArray(Y),j=new pt().fromArray(X);function ie(K,Te,Ue,je){let Ae=new Uint8Array(4),ve=s.createTexture();s.bindTexture(K,ve),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<Ue;ze++)K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?s.texImage3D(Te,0,s.RGBA,1,1,je,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(Te+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return ve}let G={};G[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(s.DEPTH_TEST),o.setFunc(Ps),Z(!1),q(cu),V(s.CULL_FACE),ue(qi);function V(K){u[K]!==!0&&(s.enable(K),u[K]=!0)}function J(K){u[K]!==!1&&(s.disable(K),u[K]=!1)}function me(K,Te){return d[K]!==Te?(s.bindFramebuffer(K,Te),d[K]=Te,K===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Te),K===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Te),!0):!1}function pe(K,Te){let Ue=p,je=!1;if(K){Ue=h.get(Te),Ue===void 0&&(Ue=[],h.set(Te,Ue));let Ae=K.textures;if(Ue.length!==Ae.length||Ue[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,ze=Ae.length;ve<ze;ve++)Ue[ve]=s.COLOR_ATTACHMENT0+ve;Ue.length=Ae.length,je=!0}}else Ue[0]!==s.BACK&&(Ue[0]=s.BACK,je=!0);je&&s.drawBuffers(Ue)}function Se(K){return g!==K?(s.useProgram(K),g=K,!0):!1}let Be={[as]:s.FUNC_ADD,[Nf]:s.FUNC_SUBTRACT,[Ff]:s.FUNC_REVERSE_SUBTRACT};Be[Of]=s.MIN,Be[Bf]=s.MAX;let N={[zf]:s.ZERO,[kf]:s.ONE,[Vf]:s.SRC_COLOR,[Fa]:s.SRC_ALPHA,[Yf]:s.SRC_ALPHA_SATURATE,[Xf]:s.DST_COLOR,[Gf]:s.DST_ALPHA,[Hf]:s.ONE_MINUS_SRC_COLOR,[Oa]:s.ONE_MINUS_SRC_ALPHA,[qf]:s.ONE_MINUS_DST_COLOR,[Wf]:s.ONE_MINUS_DST_ALPHA,[Zf]:s.CONSTANT_COLOR,[jf]:s.ONE_MINUS_CONSTANT_COLOR,[Kf]:s.CONSTANT_ALPHA,[Jf]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(K,Te,Ue,je,Ae,ve,ze,ut,Rt,St){if(K===qi){v===!0&&(J(s.BLEND),v=!1);return}if(v===!1&&(V(s.BLEND),v=!0),K!==Uf){if(K!==m||St!==S){if((f!==as||x!==as)&&(s.blendEquation(s.FUNC_ADD),f=as,x=as),St)switch(K){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vo:s.blendFunc(s.ONE,s.ONE);break;case uu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}_=null,b=null,A=null,M=null,T.set(0,0,0),E=0,m=K,S=St}return}Ae=Ae||Te,ve=ve||Ue,ze=ze||je,(Te!==f||Ae!==x)&&(s.blendEquationSeparate(Be[Te],Be[Ae]),f=Te,x=Ae),(Ue!==_||je!==b||ve!==A||ze!==M)&&(s.blendFuncSeparate(N[Ue],N[je],N[ve],N[ze]),_=Ue,b=je,A=ve,M=ze),(ut.equals(T)===!1||Rt!==E)&&(s.blendColor(ut.r,ut.g,ut.b,Rt),T.copy(ut),E=Rt),m=K,S=!1}function xe(K,Te){K.side===At?J(s.CULL_FACE):V(s.CULL_FACE);let Ue=K.side===dn;Te&&(Ue=!Ue),Z(Ue),K.blending===Is&&K.transparent===!1?ue(qi):ue(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let je=K.stencilWrite;a.setTest(je),je&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),$(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?V(s.SAMPLE_ALPHA_TO_COVERAGE):J(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(K){y!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),y=K)}function q(K){K!==Lf?(V(s.CULL_FACE),K!==w&&(K===cu?s.cullFace(s.BACK):K===Df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):J(s.CULL_FACE),w=K}function ce(K){K!==C&&(D&&s.lineWidth(K),C=K)}function $(K,Te,Ue){K?(V(s.POLYGON_OFFSET_FILL),(R!==Te||P!==Ue)&&(s.polygonOffset(Te,Ue),R=Te,P=Ue)):J(s.POLYGON_OFFSET_FILL)}function le(K){K?V(s.SCISSOR_TEST):J(s.SCISSOR_TEST)}function fe(K){K===void 0&&(K=s.TEXTURE0+L-1),z!==K&&(s.activeTexture(K),z=K)}function Me(K,Te,Ue){Ue===void 0&&(z===null?Ue=s.TEXTURE0+L-1:Ue=z);let je=H[Ue];je===void 0&&(je={type:void 0,texture:void 0},H[Ue]=je),(je.type!==K||je.texture!==Te)&&(z!==Ue&&(s.activeTexture(Ue),z=Ue),s.bindTexture(K,Te||G[K]),je.type=K,je.texture=Te)}function O(){let K=H[z];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ee(){try{s.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ae(){try{s.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function se(){try{s.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pe(){try{s.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function oe(){try{s.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ie(){try{s.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ke(){try{s.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function be(){try{s.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ne(K){ne.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),ne.copy(K))}function Je(K){j.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),j.copy(K))}function We(K,Te){let Ue=l.get(Te);Ue===void 0&&(Ue=new WeakMap,l.set(Te,Ue));let je=Ue.get(K);je===void 0&&(je=s.getUniformBlockIndex(Te,K.name),Ue.set(K,je))}function Fe(K,Te){let je=l.get(Te).get(K);c.get(Te)!==je&&(s.uniformBlockBinding(Te,je,K.__bindingPointIndex),c.set(Te,je))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},z=null,H={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,_=null,b=null,x=null,A=null,M=null,T=new we(0,0,0),E=0,S=!1,y=null,w=null,C=null,R=null,P=null,ne.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:J,bindFramebuffer:me,drawBuffers:pe,useProgram:Se,setBlending:ue,setMaterial:xe,setFlipSided:Z,setCullFace:q,setLineWidth:ce,setPolygonOffset:$,setScissorTest:le,activeTexture:fe,bindTexture:Me,unbindTexture:O,compressedTexImage2D:I,compressedTexImage3D:W,texImage2D:ke,texImage3D:be,updateUBOMapping:We,uniformBlockBinding:Fe,texStorage2D:oe,texStorage3D:Ie,texSubImage2D:ee,texSubImage3D:ae,compressedTexSubImage2D:se,compressedTexSubImage3D:Pe,scissor:Ne,viewport:Je,reset:ct}}function u_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,I){return p?new OffscreenCanvas(O,I):wr("canvas")}function v(O,I,W){let ee=1,ae=Me(O);if((ae.width>W||ae.height>W)&&(ee=W/Math.max(ae.width,ae.height)),ee<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let se=Math.floor(ee*ae.width),Pe=Math.floor(ee*ae.height);d===void 0&&(d=g(se,Pe));let oe=I?g(se,Pe):d;return oe.width=se,oe.height=Pe,oe.getContext("2d").drawImage(O,0,0,se,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+se+"x"+Pe+")."),oe}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),O;return O}function m(O){return O.generateMipmaps}function f(O){s.generateMipmap(O)}function _(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(O,I,W,ee,ae=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let se=I;if(I===s.RED&&(W===s.FLOAT&&(se=s.R32F),W===s.HALF_FLOAT&&(se=s.R16F),W===s.UNSIGNED_BYTE&&(se=s.R8)),I===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(se=s.R8UI),W===s.UNSIGNED_SHORT&&(se=s.R16UI),W===s.UNSIGNED_INT&&(se=s.R32UI),W===s.BYTE&&(se=s.R8I),W===s.SHORT&&(se=s.R16I),W===s.INT&&(se=s.R32I)),I===s.RG&&(W===s.FLOAT&&(se=s.RG32F),W===s.HALF_FLOAT&&(se=s.RG16F),W===s.UNSIGNED_BYTE&&(se=s.RG8)),I===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(se=s.RG8UI),W===s.UNSIGNED_SHORT&&(se=s.RG16UI),W===s.UNSIGNED_INT&&(se=s.RG32UI),W===s.BYTE&&(se=s.RG8I),W===s.SHORT&&(se=s.RG16I),W===s.INT&&(se=s.RG32I)),I===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(se=s.RGB8UI),W===s.UNSIGNED_SHORT&&(se=s.RGB16UI),W===s.UNSIGNED_INT&&(se=s.RGB32UI),W===s.BYTE&&(se=s.RGB8I),W===s.SHORT&&(se=s.RGB16I),W===s.INT&&(se=s.RGB32I)),I===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),W===s.UNSIGNED_INT&&(se=s.RGBA32UI),W===s.BYTE&&(se=s.RGBA8I),W===s.SHORT&&(se=s.RGBA16I),W===s.INT&&(se=s.RGBA32I)),I===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),I===s.RGBA){let Pe=ae?_o:bt.getTransfer(ee);W===s.FLOAT&&(se=s.RGBA32F),W===s.HALF_FLOAT&&(se=s.RGBA16F),W===s.UNSIGNED_BYTE&&(se=Pe===Lt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(O,I){let W;return O?I===null||I===Ti||I===zr?W=s.DEPTH24_STENCIL8:I===$n?W=s.DEPTH32F_STENCIL8:I===Br&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ti||I===zr?W=s.DEPTH_COMPONENT24:I===$n?W=s.DEPTH_COMPONENT32F:I===Br&&(W=s.DEPTH_COMPONENT16),W}function A(O,I){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==cn&&O.minFilter!==qt?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function M(O){let I=O.target;I.removeEventListener("dispose",M),E(I),I.isVideoTexture&&u.delete(I)}function T(O){let I=O.target;I.removeEventListener("dispose",T),y(I)}function E(O){let I=n.get(O);if(I.__webglInit===void 0)return;let W=O.source,ee=h.get(W);if(ee){let ae=ee[I.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(O),Object.keys(ee).length===0&&h.delete(W)}n.remove(O)}function S(O){let I=n.get(O);s.deleteTexture(I.__webglTexture);let W=O.source,ee=h.get(W);delete ee[I.__cacheKey],o.memory.textures--}function y(O){let I=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(I.__webglFramebuffer[ee]))for(let ae=0;ae<I.__webglFramebuffer[ee].length;ae++)s.deleteFramebuffer(I.__webglFramebuffer[ee][ae]);else s.deleteFramebuffer(I.__webglFramebuffer[ee]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[ee])}else{if(Array.isArray(I.__webglFramebuffer))for(let ee=0;ee<I.__webglFramebuffer.length;ee++)s.deleteFramebuffer(I.__webglFramebuffer[ee]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ee=0;ee<I.__webglColorRenderbuffer.length;ee++)I.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[ee]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=O.textures;for(let ee=0,ae=W.length;ee<ae;ee++){let se=n.get(W[ee]);se.__webglTexture&&(s.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(W[ee])}n.remove(O)}let w=0;function C(){w=0}function R(){let O=w;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),w+=1,O}function P(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function L(O,I){let W=n.get(O);if(O.isVideoTexture&&le(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&W.__version!==O.version){let ee=O.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,O,I);return}}else O.isExternalTexture&&(W.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+I)}function D(O,I){let W=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){G(W,O,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+I)}function B(O,I){let W=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&W.__version!==O.version){G(W,O,I);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+I)}function U(O,I){let W=n.get(O);if(O.version>0&&W.__version!==O.version){V(W,O,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+I)}let z={[_n]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[cs]:s.MIRRORED_REPEAT},H={[cn]:s.NEAREST,[vc]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[qt]:s.LINEAR,[Or]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},Y={[hd]:s.NEVER,[xd]:s.ALWAYS,[fd]:s.LESS,[Su]:s.LEQUAL,[dd]:s.EQUAL,[gd]:s.GEQUAL,[pd]:s.GREATER,[md]:s.NOTEQUAL};function X(O,I){if(I.type===$n&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===qt||I.magFilter===Or||I.magFilter===Ys||I.magFilter===Fn||I.minFilter===qt||I.minFilter===Or||I.minFilter===Ys||I.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,z[I.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,z[I.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,z[I.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,H[I.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,H[I.minFilter]),I.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,Y[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===cn||I.minFilter!==Ys&&I.minFilter!==Fn||I.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ne(O,I){let W=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",M));let ee=I.source,ae=h.get(ee);ae===void 0&&(ae={},h.set(ee,ae));let se=P(I);if(se!==O.__cacheKey){ae[se]===void 0&&(ae[se]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[se].usedTimes++;let Pe=ae[O.__cacheKey];Pe!==void 0&&(ae[O.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(I)),O.__cacheKey=se,O.__webglTexture=ae[se].texture}return W}function j(O,I,W){return Math.floor(Math.floor(O/W)/I)}function ie(O,I,W,ee){let se=O.updateRanges;if(se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,W,ee,I.data);else{se.sort((be,Ne)=>be.start-Ne.start);let Pe=0;for(let be=1;be<se.length;be++){let Ne=se[Pe],Je=se[be],We=Ne.start+Ne.count,Fe=j(Je.start,I.width,4),ct=j(Ne.start,I.width,4);Je.start<=We+1&&Fe===ct&&j(Je.start+Je.count-1,I.width,4)===Fe?Ne.count=Math.max(Ne.count,Je.start+Je.count-Ne.start):(++Pe,se[Pe]=Je)}se.length=Pe+1;let oe=s.getParameter(s.UNPACK_ROW_LENGTH),Ie=s.getParameter(s.UNPACK_SKIP_PIXELS),ke=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let be=0,Ne=se.length;be<Ne;be++){let Je=se[be],We=Math.floor(Je.start/4),Fe=Math.ceil(Je.count/4),ct=We%I.width,K=Math.floor(We/I.width),Te=Fe,Ue=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),s.pixelStorei(s.UNPACK_SKIP_ROWS,K),t.texSubImage2D(s.TEXTURE_2D,0,ct,K,Te,Ue,W,ee,I.data)}O.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,oe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,ke)}}function G(O,I,W){let ee=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ee=s.TEXTURE_3D);let ae=ne(O,I),se=I.source;t.bindTexture(ee,O.__webglTexture,s.TEXTURE0+W);let Pe=n.get(se);if(se.version!==Pe.__version||ae===!0){t.activeTexture(s.TEXTURE0+W);let oe=bt.getPrimaries(bt.workingColorSpace),Ie=I.colorSpace===Zi?null:bt.getPrimaries(I.colorSpace),ke=I.colorSpace===Zi||oe===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let be=v(I.image,!1,i.maxTextureSize);be=fe(I,be);let Ne=r.convert(I.format,I.colorSpace),Je=r.convert(I.type),We=b(I.internalFormat,Ne,Je,I.colorSpace,I.isVideoTexture);X(ee,I);let Fe,ct=I.mipmaps,K=I.isVideoTexture!==!0,Te=Pe.__version===void 0||ae===!0,Ue=se.dataReady,je=A(I,be);if(I.isDepthTexture)We=x(I.format===kr,I.type),Te&&(K?t.texStorage2D(s.TEXTURE_2D,1,We,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,We,be.width,be.height,0,Ne,Je,null));else if(I.isDataTexture)if(ct.length>0){K&&Te&&t.texStorage2D(s.TEXTURE_2D,je,We,ct[0].width,ct[0].height);for(let Ae=0,ve=ct.length;Ae<ve;Ae++)Fe=ct[Ae],K?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,Fe.width,Fe.height,Ne,Je,Fe.data):t.texImage2D(s.TEXTURE_2D,Ae,We,Fe.width,Fe.height,0,Ne,Je,Fe.data);I.generateMipmaps=!1}else K?(Te&&t.texStorage2D(s.TEXTURE_2D,je,We,be.width,be.height),Ue&&ie(I,be,Ne,Je)):t.texImage2D(s.TEXTURE_2D,0,We,be.width,be.height,0,Ne,Je,be.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){K&&Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,We,ct[0].width,ct[0].height,be.depth);for(let Ae=0,ve=ct.length;Ae<ve;Ae++)if(Fe=ct[Ae],I.format!==Rn)if(Ne!==null)if(K){if(Ue)if(I.layerUpdates.size>0){let ze=Pu(Fe.width,Fe.height,I.format,I.type);for(let ut of I.layerUpdates){let Rt=Fe.data.subarray(ut*ze/Fe.data.BYTES_PER_ELEMENT,(ut+1)*ze/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,ut,Fe.width,Fe.height,1,Ne,Rt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,Fe.width,Fe.height,be.depth,Ne,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ae,We,Fe.width,Fe.height,be.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,Fe.width,Fe.height,be.depth,Ne,Je,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ae,We,Fe.width,Fe.height,be.depth,0,Ne,Je,Fe.data)}else{K&&Te&&t.texStorage2D(s.TEXTURE_2D,je,We,ct[0].width,ct[0].height);for(let Ae=0,ve=ct.length;Ae<ve;Ae++)Fe=ct[Ae],I.format!==Rn?Ne!==null?K?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ae,0,0,Fe.width,Fe.height,Ne,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,Ae,We,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,Fe.width,Fe.height,Ne,Je,Fe.data):t.texImage2D(s.TEXTURE_2D,Ae,We,Fe.width,Fe.height,0,Ne,Je,Fe.data)}else if(I.isDataArrayTexture)if(K){if(Te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,We,be.width,be.height,be.depth),Ue)if(I.layerUpdates.size>0){let Ae=Pu(be.width,be.height,I.format,I.type);for(let ve of I.layerUpdates){let ze=be.data.subarray(ve*Ae/be.data.BYTES_PER_ELEMENT,(ve+1)*Ae/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,be.width,be.height,1,Ne,Je,ze)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,Je,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,be.width,be.height,be.depth,0,Ne,Je,be.data);else if(I.isData3DTexture)K?(Te&&t.texStorage3D(s.TEXTURE_3D,je,We,be.width,be.height,be.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,Je,be.data)):t.texImage3D(s.TEXTURE_3D,0,We,be.width,be.height,be.depth,0,Ne,Je,be.data);else if(I.isFramebufferTexture){if(Te)if(K)t.texStorage2D(s.TEXTURE_2D,je,We,be.width,be.height);else{let Ae=be.width,ve=be.height;for(let ze=0;ze<je;ze++)t.texImage2D(s.TEXTURE_2D,ze,We,Ae,ve,0,Ne,Je,null),Ae>>=1,ve>>=1}}else if(ct.length>0){if(K&&Te){let Ae=Me(ct[0]);t.texStorage2D(s.TEXTURE_2D,je,We,Ae.width,Ae.height)}for(let Ae=0,ve=ct.length;Ae<ve;Ae++)Fe=ct[Ae],K?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,Ne,Je,Fe):t.texImage2D(s.TEXTURE_2D,Ae,We,Ne,Je,Fe);I.generateMipmaps=!1}else if(K){if(Te){let Ae=Me(be);t.texStorage2D(s.TEXTURE_2D,je,We,Ae.width,Ae.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,Je,be)}else t.texImage2D(s.TEXTURE_2D,0,We,Ne,Je,be);m(I)&&f(ee),Pe.__version=se.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function V(O,I,W){if(I.image.length!==6)return;let ee=ne(O,I),ae=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+W);let se=n.get(ae);if(ae.version!==se.__version||ee===!0){t.activeTexture(s.TEXTURE0+W);let Pe=bt.getPrimaries(bt.workingColorSpace),oe=I.colorSpace===Zi?null:bt.getPrimaries(I.colorSpace),Ie=I.colorSpace===Zi||Pe===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ke=I.isCompressedTexture||I.image[0].isCompressedTexture,be=I.image[0]&&I.image[0].isDataTexture,Ne=[];for(let ve=0;ve<6;ve++)!ke&&!be?Ne[ve]=v(I.image[ve],!0,i.maxCubemapSize):Ne[ve]=be?I.image[ve].image:I.image[ve],Ne[ve]=fe(I,Ne[ve]);let Je=Ne[0],We=r.convert(I.format,I.colorSpace),Fe=r.convert(I.type),ct=b(I.internalFormat,We,Fe,I.colorSpace),K=I.isVideoTexture!==!0,Te=se.__version===void 0||ee===!0,Ue=ae.dataReady,je=A(I,Je);X(s.TEXTURE_CUBE_MAP,I);let Ae;if(ke){K&&Te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,je,ct,Je.width,Je.height);for(let ve=0;ve<6;ve++){Ae=Ne[ve].mipmaps;for(let ze=0;ze<Ae.length;ze++){let ut=Ae[ze];I.format!==Rn?We!==null?K?Ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,ut.width,ut.height,We,ut.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,ct,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,ut.width,ut.height,We,Fe,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,ct,ut.width,ut.height,0,We,Fe,ut.data)}}}else{if(Ae=I.mipmaps,K&&Te){Ae.length>0&&je++;let ve=Me(Ne[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,je,ct,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(be){K?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ne[ve].width,Ne[ve].height,We,Fe,Ne[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ct,Ne[ve].width,Ne[ve].height,0,We,Fe,Ne[ve].data);for(let ze=0;ze<Ae.length;ze++){let Rt=Ae[ze].image[ve].image;K?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,Rt.width,Rt.height,We,Fe,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,ct,Rt.width,Rt.height,0,We,Fe,Rt.data)}}else{K?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,We,Fe,Ne[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ct,We,Fe,Ne[ve]);for(let ze=0;ze<Ae.length;ze++){let ut=Ae[ze];K?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,We,Fe,ut.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,ct,We,Fe,ut.image[ve])}}}m(I)&&f(s.TEXTURE_CUBE_MAP),se.__version=ae.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function J(O,I,W,ee,ae,se){let Pe=r.convert(W.format,W.colorSpace),oe=r.convert(W.type),Ie=b(W.internalFormat,Pe,oe,W.colorSpace),ke=n.get(I),be=n.get(W);if(be.__renderTarget=I,!ke.__hasExternalTextures){let Ne=Math.max(1,I.width>>se),Je=Math.max(1,I.height>>se);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,se,Ie,Ne,Je,I.depth,0,Pe,oe,null):t.texImage2D(ae,se,Ie,Ne,Je,0,Pe,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),$(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,ae,be.__webglTexture,0,ce(I)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,ae,be.__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(O,I,W){if(s.bindRenderbuffer(s.RENDERBUFFER,O),I.depthBuffer){let ee=I.depthTexture,ae=ee&&ee.isDepthTexture?ee.type:null,se=x(I.stencilBuffer,ae),Pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=ce(I);$(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,se,I.width,I.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,se,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,se,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,O)}else{let ee=I.textures;for(let ae=0;ae<ee.length;ae++){let se=ee[ae],Pe=r.convert(se.format,se.colorSpace),oe=r.convert(se.type),Ie=b(se.internalFormat,Pe,oe,se.colorSpace),ke=ce(I);W&&$(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Ie,I.width,I.height):$(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,Ie,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(O,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(I.depthTexture);ee.__renderTarget=I,(!ee.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let ae=ee.__webglTexture,se=ce(I);if(I.depthTexture.format===Tr)$(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(I.depthTexture.format===kr)$(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Se(O){let I=n.get(O),W=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let ee=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ee){let ae=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ee.removeEventListener("dispose",ae)};ee.addEventListener("dispose",ae),I.__depthDisposeCallback=ae}I.__boundDepthTexture=ee}if(O.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ee=O.texture.mipmaps;ee&&ee.length>0?pe(I.__webglFramebuffer[0],O):pe(I.__webglFramebuffer,O)}else if(W){I.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[ee]),I.__webglDepthbuffer[ee]===void 0)I.__webglDepthbuffer[ee]=s.createRenderbuffer(),me(I.__webglDepthbuffer[ee],O,!1);else{let ae=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=I.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,se)}}else{let ee=O.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),me(I.__webglDepthbuffer,O,!1);else{let ae=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,se)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(O,I,W){let ee=n.get(O);I!==void 0&&J(ee.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Se(O)}function N(O){let I=O.texture,W=n.get(O),ee=n.get(I);O.addEventListener("dispose",T);let ae=O.textures,se=O.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=I.version,o.memory.textures++),se){W.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[oe]=[];for(let Ie=0;Ie<I.mipmaps.length;Ie++)W.__webglFramebuffer[oe][Ie]=s.createFramebuffer()}else W.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let oe=0;oe<I.mipmaps.length;oe++)W.__webglFramebuffer[oe]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let oe=0,Ie=ae.length;oe<Ie;oe++){let ke=n.get(ae[oe]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&$(O)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let oe=0;oe<ae.length;oe++){let Ie=ae[oe];W.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[oe]);let ke=r.convert(Ie.format,Ie.colorSpace),be=r.convert(Ie.type),Ne=b(Ie.internalFormat,ke,be,Ie.colorSpace,O.isXRRenderTarget===!0),Je=ce(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Ne,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,W.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),me(W.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(se){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),X(s.TEXTURE_CUBE_MAP,I);for(let oe=0;oe<6;oe++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ie=0;Ie<I.mipmaps.length;Ie++)J(W.__webglFramebuffer[oe][Ie],O,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie);else J(W.__webglFramebuffer[oe],O,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(I)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let oe=0,Ie=ae.length;oe<Ie;oe++){let ke=ae[oe],be=n.get(ke),Ne=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ne=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,be.__webglTexture),X(Ne,ke),J(W.__webglFramebuffer,O,ke,s.COLOR_ATTACHMENT0+oe,Ne,0),m(ke)&&f(Ne)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(oe=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,ee.__webglTexture),X(oe,I),I.mipmaps&&I.mipmaps.length>0)for(let Ie=0;Ie<I.mipmaps.length;Ie++)J(W.__webglFramebuffer[Ie],O,I,s.COLOR_ATTACHMENT0,oe,Ie);else J(W.__webglFramebuffer,O,I,s.COLOR_ATTACHMENT0,oe,0);m(I)&&f(oe),t.unbindTexture()}O.depthBuffer&&Se(O)}function ue(O){let I=O.textures;for(let W=0,ee=I.length;W<ee;W++){let ae=I[W];if(m(ae)){let se=_(O),Pe=n.get(ae).__webglTexture;t.bindTexture(se,Pe),f(se),t.unbindTexture()}}}let xe=[],Z=[];function q(O){if(O.samples>0){if($(O)===!1){let I=O.textures,W=O.width,ee=O.height,ae=s.COLOR_BUFFER_BIT,se=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=n.get(O),oe=I.length>1;if(oe)for(let ke=0;ke<I.length;ke++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ie=O.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ke=0;ke<I.length;ke++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[ke]);let be=n.get(I[ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,be,0)}s.blitFramebuffer(0,0,W,ee,0,0,W,ee,ae,s.NEAREST),c===!0&&(xe.length=0,Z.length=0,xe.push(s.COLOR_ATTACHMENT0+ke),O.depthBuffer&&O.resolveDepthBuffer===!1&&(xe.push(se),Z.push(se),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let ke=0;ke<I.length;ke++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[ke]);let be=n.get(I[ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,be,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let I=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ce(O){return Math.min(i.maxSamples,O.samples)}function $(O){let I=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function le(O){let I=o.render.frame;u.get(O)!==I&&(u.set(O,I),O.update())}function fe(O,I){let W=O.colorSpace,ee=O.format,ae=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||W!==ln&&W!==Zi&&(bt.getTransfer(W)===Lt?(ee!==Rn||ae!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function Me(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=Be,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=J,this.useMultisampledRTT=$}function h_(s,e){function t(n,i=Zi){let r,o=bt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===yc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return s.BYTE;if(n===mu)return s.SHORT;if(n===Br)return s.UNSIGNED_SHORT;if(n===_c)return s.INT;if(n===Ti)return s.UNSIGNED_INT;if(n===$n)return s.FLOAT;if(n===Qn)return s.HALF_FLOAT;if(n===vu)return s.ALPHA;if(n===_u)return s.RGB;if(n===Rn)return s.RGBA;if(n===Tr)return s.DEPTH_COMPONENT;if(n===kr)return s.DEPTH_STENCIL;if(n===Vr)return s.RED;if(n===Mc)return s.RED_INTEGER;if(n===yu)return s.RG;if(n===Sc)return s.RG_INTEGER;if(n===Tc)return s.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Ac||n===Ec||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Ic)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Kc||n===Jc||n===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends ki{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Wu,f={},_=t.getContextAttributes(),b=null,x=null,A=[],M=[],T=new Ge,E=null,S=new Ht;S.viewport=new pt;let y=new Ht;y.viewport=new pt;let w=[S,y],C=new ac,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let V=A[G];return V===void 0&&(V=new Ir,A[G]=V),V.getTargetRaySpace()},this.getControllerGrip=function(G){let V=A[G];return V===void 0&&(V=new Ir,A[G]=V),V.getGripSpace()},this.getHand=function(G){let V=A[G];return V===void 0&&(V=new Ir,A[G]=V),V.getHandSpace()};function L(G){let V=M.indexOf(G.inputSource);if(V===-1)return;let J=A[V];J!==void 0&&(J.update(G.inputSource,G.frame,l||o),J.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",B);for(let G=0;G<A.length;G++){let V=M[G];V!==null&&(M[G]=null,A[G].disconnect(V))}R=null,P=null,m.reset();for(let G in f)delete f[G];e.setRenderTarget(b),p=null,h=null,d=null,i=null,x=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",D),i.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,me=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=_.stencil?kr:Tr,me=_.stencil?zr:Ti);let Se={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Se),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new yn(h.textureWidth,h.textureHeight,{format:Rn,type:Gn,depthTexture:new zs(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new yn(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(G){for(let V=0;V<G.removed.length;V++){let J=G.removed[V],me=M.indexOf(J);me>=0&&(M[me]=null,A[me].disconnect(J))}for(let V=0;V<G.added.length;V++){let J=G.added[V],me=M.indexOf(J);if(me===-1){for(let Se=0;Se<A.length;Se++)if(Se>=M.length){M.push(J),me=Se;break}else if(M[Se]===null){M[Se]=J,me=Se;break}if(me===-1)break}let pe=A[me];pe&&pe.connect(J)}}let U=new k,z=new k;function H(G,V,J){U.setFromMatrixPosition(V.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);let me=U.distanceTo(z),pe=V.projectionMatrix.elements,Se=J.projectionMatrix.elements,Be=pe[14]/(pe[10]-1),N=pe[14]/(pe[10]+1),ue=(pe[9]+1)/pe[5],xe=(pe[9]-1)/pe[5],Z=(pe[8]-1)/pe[0],q=(Se[8]+1)/Se[0],ce=Be*Z,$=Be*q,le=me/(-Z+q),fe=le*-Z;if(V.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(fe),G.translateZ(le),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),pe[10]===-1)G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Me=Be+le,O=N+le,I=ce-fe,W=$+(me-fe),ee=ue*N/O*Me,ae=xe*N/O*Me;G.projectionMatrix.makePerspective(I,W,ee,ae,Me,O),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Y(G,V){V===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(V.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let V=G.near,J=G.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(J=m.depthFar)),C.near=y.near=S.near=V,C.far=y.far=S.far=J,(R!==C.near||P!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=G.layers.mask|6,S.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let me=G.parent,pe=C.cameras;Y(C,me);for(let Se=0;Se<pe.length;Se++)Y(pe[Se],me);pe.length===2?H(C,S,y):C.projectionMatrix.copy(S.projectionMatrix),X(G,C,me)};function X(G,V,J){J===null?G.matrix.copy(V.matrixWorld):(G.matrix.copy(J.matrixWorld),G.matrix.invert(),G.matrix.multiply(V.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Us*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(G){c=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(G){return f[G]};let ne=null;function j(G,V){if(u=V.getViewerPose(l||o),g=V,u!==null){let J=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let me=!1;J.length!==C.cameras.length&&(C.cameras.length=0,me=!0);for(let N=0;N<J.length;N++){let ue=J[N],xe=null;if(p!==null)xe=p.getViewport(ue);else{let q=d.getViewSubImage(h,ue);xe=q.viewport,N===0&&(e.setRenderTargetTextures(x,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(x))}let Z=w[N];Z===void 0&&(Z=new Ht,Z.layers.enable(N),Z.viewport=new pt,w[N]=Z),Z.matrix.fromArray(ue.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ue.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(xe.x,xe.y,xe.width,xe.height),N===0&&(C.matrix.copy(Z.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),me===!0&&C.cameras.push(Z)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let N=d.getDepthInformation(J[0]);N&&N.isValid&&N.texture&&m.init(N,i.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let N=0;N<J.length;N++){let ue=J[N].camera;if(ue){let xe=f[ue];xe||(xe=new Io,f[ue]=xe);let Z=d.getCameraImage(ue);xe.sourceTexture=Z}}}}for(let J=0;J<A.length;J++){let me=M[J],pe=A[J];me!==null&&pe!==void 0&&pe.update(me,V,l||o)}ne&&ne(G,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let ie=new qd;ie.setAnimationLoop(j),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}},Js=new bn,p_=new st;function m_(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Eu(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,_,b,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===dn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===dn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),b=_.envMap,x=_.envMapRotation;b&&(m.envMap.value=b,Js.copy(x),Js.x*=-1,Js.y*=-1,Js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Js)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let x=b.program;n.uniformBlockBinding(_,x)}function l(_,b){let x=i[_.id];x===void 0&&(g(_),x=u(_),i[_.id]=x,_.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(h(_),r[_.id]=M)}function u(_){let b=d();_.__bindingPointIndex=b;let x=s.createBuffer(),A=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,x),x}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let b=i[_.id],x=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,T=x.length;M<T;M++){let E=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,y=E.length;S<y;S++){let w=E[S];if(p(w,M,S,A)===!0){let C=w.__offset,R=Array.isArray(w.value)?w.value:[w.value],P=0;for(let L=0;L<R.length;L++){let D=R[L],B=v(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,C+P,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,b,x,A){let M=_.value,T=b+"_"+x;if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:A[T]=M.clone(),!0;{let E=A[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(_){let b=_.uniforms,x=0,A=16;for(let T=0,E=b.length;T<E;T++){let S=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,w=S.length;y<w;y++){let C=S[y],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,L=R.length;P<L;P++){let D=R[P],B=v(D),U=x%A,z=U%B.boundary,H=U+z;x+=z,H!==0&&A-H<B.storage&&(x+=A-H),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=B.storage}}}let M=x%A;return M>0&&(x+=A-M),_.__size=x,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){let b=_.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function f(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}var il=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Ct;let M=0,T=0,E=null,S=-1,y=null,w=new pt,C=new pt,R=null,P=new we(0),L=0,D=t.width,B=t.height,U=1,z=null,H=null,Y=new pt(0,0,D,B),X=new pt(0,0,D,B),ne=!1,j=new Ur,ie=!1,G=!1,V=new st,J=new k,me=new pt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Be(){return E===null?U:1}let N=n;function ue(F,te){return t.getContext(F,te)}try{let F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){let te="webgl2";if(N=ue(te,F),N===null)throw ue(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let xe,Z,q,ce,$,le,fe,Me,O,I,W,ee,ae,se,Pe,oe,Ie,ke,be,Ne,Je,We,Fe,ct;function K(){xe=new Ux(N),xe.init(),We=new h_(N,xe),Z=new Ex(N,xe,e,We),q=new l_(N,xe),Z.reversedDepthBuffer&&h&&q.buffers.depth.setReversed(!0),ce=new Ox(N),$=new Kv,le=new u_(N,xe,q,$,Z,We,ce),fe=new Rx(x),Me=new Dx(x),O=new Gm(N),Fe=new wx(N,O),I=new Nx(N,O,ce,Fe),W=new zx(N,I,O,ce),be=new Bx(N,Z,le),oe=new Cx($),ee=new jv(x,fe,Me,xe,Z,Fe,oe),ae=new m_(x,$),se=new $v,Pe=new s_(xe),ke=new Tx(x,fe,Me,q,W,p,c),Ie=new a_(x,W,Z),ct=new g_(N,ce,Z,q),Ne=new Ax(N,xe,ce),Je=new Fx(N,xe,ce),ce.programs=ee.programs,x.capabilities=Z,x.extensions=xe,x.properties=$,x.renderLists=se,x.shadowMap=Ie,x.state=q,x.info=ce}K();let Te=new Xu(x,N);this.xr=Te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=xe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=xe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(F){F!==void 0&&(U=F,this.setSize(D,B,!1))},this.getSize=function(F){return F.set(D,B)},this.setSize=function(F,te,he=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=F,B=te,t.width=Math.floor(F*U),t.height=Math.floor(te*U),he===!0&&(t.style.width=F+"px",t.style.height=te+"px"),this.setViewport(0,0,F,te)},this.getDrawingBufferSize=function(F){return F.set(D*U,B*U).floor()},this.setDrawingBufferSize=function(F,te,he){D=F,B=te,U=he,t.width=Math.floor(F*he),t.height=Math.floor(te*he),this.setViewport(0,0,F,te)},this.getCurrentViewport=function(F){return F.copy(w)},this.getViewport=function(F){return F.copy(Y)},this.setViewport=function(F,te,he,de){F.isVector4?Y.set(F.x,F.y,F.z,F.w):Y.set(F,te,he,de),q.viewport(w.copy(Y).multiplyScalar(U).round())},this.getScissor=function(F){return F.copy(X)},this.setScissor=function(F,te,he,de){F.isVector4?X.set(F.x,F.y,F.z,F.w):X.set(F,te,he,de),q.scissor(C.copy(X).multiplyScalar(U).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(F){q.setScissorTest(ne=F)},this.setOpaqueSort=function(F){z=F},this.setTransparentSort=function(F){H=F},this.getClearColor=function(F){return F.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(F=!0,te=!0,he=!0){let de=0;if(F){let re=!1;if(E!==null){let Ce=E.texture.format;re=Ce===Tc||Ce===Sc||Ce===Mc}if(re){let Ce=E.texture.type,De=Ce===Gn||Ce===Ti||Ce===Br||Ce===zr||Ce===yc||Ce===bc,Xe=ke.getClearColor(),qe=ke.getClearAlpha(),ot=Xe.r,tt=Xe.g,Qe=Xe.b;De?(g[0]=ot,g[1]=tt,g[2]=Qe,g[3]=qe,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=ot,v[1]=tt,v[2]=Qe,v[3]=qe,N.clearBufferiv(N.COLOR,0,v))}else de|=N.COLOR_BUFFER_BIT}te&&(de|=N.DEPTH_BUFFER_BIT),he&&(de|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ke.dispose(),se.dispose(),Pe.dispose(),$.dispose(),fe.dispose(),Me.dispose(),W.dispose(),Fe.dispose(),ct.dispose(),ee.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Bn),Te.removeEventListener("sessionend",eo),ii.stop()};function Ue(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let F=ce.autoReset,te=Ie.enabled,he=Ie.autoUpdate,de=Ie.needsUpdate,re=Ie.type;K(),ce.autoReset=F,Ie.enabled=te,Ie.autoUpdate=he,Ie.needsUpdate=de,Ie.type=re}function Ae(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ve(F){let te=F.target;te.removeEventListener("dispose",ve),ze(te)}function ze(F){ut(F),$.remove(F)}function ut(F){let te=$.get(F).programs;te!==void 0&&(te.forEach(function(he){ee.releaseProgram(he)}),F.isShaderMaterial&&ee.releaseShaderCache(F))}this.renderBufferDirect=function(F,te,he,de,re,Ce){te===null&&(te=pe);let De=re.isMesh&&re.matrixWorld.determinant()<0,Xe=Ln(F,te,he,de,re);q.setMaterial(de,De);let qe=he.index,ot=1;if(de.wireframe===!0){if(qe=I.getWireframeAttribute(he),qe===void 0)return;ot=2}let tt=he.drawRange,Qe=he.attributes.position,dt=tt.start*ot,Et=(tt.start+tt.count)*ot;Ce!==null&&(dt=Math.max(dt,Ce.start*ot),Et=Math.min(Et,(Ce.start+Ce.count)*ot)),qe!==null?(dt=Math.max(dt,0),Et=Math.min(Et,qe.count)):Qe!=null&&(dt=Math.max(dt,0),Et=Math.min(Et,Qe.count));let Ft=Et-dt;if(Ft<0||Ft===1/0)return;Fe.setup(re,de,Xe,he,qe);let It,Tt=Ne;if(qe!==null&&(It=O.get(qe),Tt=Je,Tt.setIndex(It)),re.isMesh)de.wireframe===!0?(q.setLineWidth(de.wireframeLinewidth*Be()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(re.isLine){let et=de.linewidth;et===void 0&&(et=1),q.setLineWidth(et*Be()),re.isLineSegments?Tt.setMode(N.LINES):re.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else re.isPoints?Tt.setMode(N.POINTS):re.isSprite&&Tt.setMode(N.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let et=re._multiDrawStarts,kt=re._multiDrawCounts,_t=re._multiDrawCount,tn=qe?O.get(qe).bytesPerElement:1,on=$.get(de).currentProgram.getUniforms();for(let $t=0;$t<_t;$t++)on.setValue(N,"_gl_DrawID",$t),Tt.render(et[$t]/tn,kt[$t])}else if(re.isInstancedMesh)Tt.renderInstances(dt,Ft,re.count);else if(he.isInstancedBufferGeometry){let et=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,kt=Math.min(he.instanceCount,et);Tt.renderInstances(dt,Ft,kt)}else Tt.render(dt,Ft)};function Rt(F,te,he){F.transparent===!0&&F.side===At&&F.forceSinglePass===!1?(F.side=dn,F.needsUpdate=!0,sr(F,te,he),F.side=Hn,F.needsUpdate=!0,sr(F,te,he),F.side=At):sr(F,te,he)}this.compile=function(F,te,he=null){he===null&&(he=F),f=Pe.get(he),f.init(te),b.push(f),he.traverseVisible(function(re){re.isLight&&re.layers.test(te.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),F!==he&&F.traverseVisible(function(re){re.isLight&&re.layers.test(te.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),f.setupLights();let de=new Set;return F.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ce=re.material;if(Ce)if(Array.isArray(Ce))for(let De=0;De<Ce.length;De++){let Xe=Ce[De];Rt(Xe,he,re),de.add(Xe)}else Rt(Ce,he,re),de.add(Ce)}),f=b.pop(),de},this.compileAsync=function(F,te,he=null){let de=this.compile(F,te,he);return new Promise(re=>{function Ce(){if(de.forEach(function(De){$.get(De).currentProgram.isReady()&&de.delete(De)}),de.size===0){re(F);return}setTimeout(Ce,10)}xe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let St=null;function ni(F){St&&St(F)}function Bn(){ii.stop()}function eo(){ii.start()}let ii=new qd;ii.setAnimationLoop(ni),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(F){St=F,Te.setAnimationLoop(F),F===null?ii.stop():ii.start()},Te.addEventListener("sessionstart",Bn),Te.addEventListener("sessionend",eo),this.render=function(F,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(te),te=Te.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,te,E),f=Pe.get(F,b.length),f.init(te),b.push(f),V.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),j.setFromProjectionMatrix(V,hi,te.reversedDepth),G=this.localClippingEnabled,ie=oe.init(this.clippingPlanes,G),m=se.get(F,_.length),m.init(),_.push(m),Te.enabled===!0&&Te.isPresenting===!0){let Ce=x.xr.getDepthSensingMesh();Ce!==null&&Ji(Ce,te,-1/0,x.sortObjects)}Ji(F,te,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(z,H),Se=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Se&&ke.addToRenderList(m,F),this.info.render.frame++,ie===!0&&oe.beginShadows();let he=f.state.shadowsArray;Ie.render(he,F,te),ie===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,re=m.transmissive;if(f.setupLights(),te.isArrayCamera){let Ce=te.cameras;if(re.length>0)for(let De=0,Xe=Ce.length;De<Xe;De++){let qe=Ce[De];oa(de,re,F,qe)}Se&&ke.render(F);for(let De=0,Xe=Ce.length;De<Xe;De++){let qe=Ce[De];Pn(m,F,qe,qe.viewport)}}else re.length>0&&oa(de,re,F,te),Se&&ke.render(F),Pn(m,F,te);E!==null&&T===0&&(le.updateMultisampleRenderTarget(E),le.updateRenderTargetMipmap(E)),F.isScene===!0&&F.onAfterRender(x,F,te),Fe.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],ie===!0&&oe.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ji(F,te,he,de){if(F.visible===!1)return;if(F.layers.test(te.layers)){if(F.isGroup)he=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(te);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||j.intersectsSprite(F)){de&&me.setFromMatrixPosition(F.matrixWorld).applyMatrix4(V);let De=W.update(F),Xe=F.material;Xe.visible&&m.push(F,De,Xe,he,me.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||j.intersectsObject(F))){let De=W.update(F),Xe=F.material;if(de&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),me.copy(F.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),me.copy(De.boundingSphere.center)),me.applyMatrix4(F.matrixWorld).applyMatrix4(V)),Array.isArray(Xe)){let qe=De.groups;for(let ot=0,tt=qe.length;ot<tt;ot++){let Qe=qe[ot],dt=Xe[Qe.materialIndex];dt&&dt.visible&&m.push(F,De,dt,he,me.z,Qe)}}else Xe.visible&&m.push(F,De,Xe,he,me.z,null)}}let Ce=F.children;for(let De=0,Xe=Ce.length;De<Xe;De++)Ji(Ce[De],te,he,de)}function Pn(F,te,he,de){let re=F.opaque,Ce=F.transmissive,De=F.transparent;f.setupLightsView(he),ie===!0&&oe.setGlobalState(x.clippingPlanes,he),de&&q.viewport(w.copy(de)),re.length>0&&ir(re,te,he),Ce.length>0&&ir(Ce,te,he),De.length>0&&ir(De,te,he),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function oa(F,te,he,de){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[de.id]===void 0&&(f.state.transmissionRenderTarget[de.id]=new yn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Qn:Gn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let Ce=f.state.transmissionRenderTarget[de.id],De=de.viewport||w;Ce.setSize(De.z*x.transmissionResolutionScale,De.w*x.transmissionResolutionScale);let Xe=x.getRenderTarget(),qe=x.getActiveCubeFace(),ot=x.getActiveMipmapLevel();x.setRenderTarget(Ce),x.getClearColor(P),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Se&&ke.render(he);let tt=x.toneMapping;x.toneMapping=Yi;let Qe=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),f.setupLightsView(de),ie===!0&&oe.setGlobalState(x.clippingPlanes,de),ir(F,he,de),le.updateMultisampleRenderTarget(Ce),le.updateRenderTargetMipmap(Ce),xe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Et=0,Ft=te.length;Et<Ft;Et++){let It=te[Et],Tt=It.object,et=It.geometry,kt=It.material,_t=It.group;if(kt.side===At&&Tt.layers.test(de.layers)){let tn=kt.side;kt.side=dn,kt.needsUpdate=!0,aa(Tt,he,de,et,kt,_t),kt.side=tn,kt.needsUpdate=!0,dt=!0}}dt===!0&&(le.updateMultisampleRenderTarget(Ce),le.updateRenderTargetMipmap(Ce))}x.setRenderTarget(Xe,qe,ot),x.setClearColor(P,L),Qe!==void 0&&(de.viewport=Qe),x.toneMapping=tt}function ir(F,te,he){let de=te.isScene===!0?te.overrideMaterial:null;for(let re=0,Ce=F.length;re<Ce;re++){let De=F[re],Xe=De.object,qe=De.geometry,ot=De.group,tt=De.material;tt.allowOverride===!0&&de!==null&&(tt=de),Xe.layers.test(he.layers)&&aa(Xe,te,he,qe,tt,ot)}}function aa(F,te,he,de,re,Ce){F.onBeforeRender(x,te,he,de,re,Ce),F.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),re.onBeforeRender(x,te,he,de,F,Ce),re.transparent===!0&&re.side===At&&re.forceSinglePass===!1?(re.side=dn,re.needsUpdate=!0,x.renderBufferDirect(he,te,de,re,F,Ce),re.side=Hn,re.needsUpdate=!0,x.renderBufferDirect(he,te,de,re,F,Ce),re.side=At):x.renderBufferDirect(he,te,de,re,F,Ce),F.onAfterRender(x,te,he,de,re,Ce)}function sr(F,te,he){te.isScene!==!0&&(te=pe);let de=$.get(F),re=f.state.lights,Ce=f.state.shadowsArray,De=re.state.version,Xe=ee.getParameters(F,re.state,Ce,te,he),qe=ee.getProgramCacheKey(Xe),ot=de.programs;de.environment=F.isMeshStandardMaterial?te.environment:null,de.fog=te.fog,de.envMap=(F.isMeshStandardMaterial?Me:fe).get(F.envMap||de.environment),de.envMapRotation=de.environment!==null&&F.envMap===null?te.environmentRotation:F.envMapRotation,ot===void 0&&(F.addEventListener("dispose",ve),ot=new Map,de.programs=ot);let tt=ot.get(qe);if(tt!==void 0){if(de.currentProgram===tt&&de.lightsStateVersion===De)return ys(F,Xe),tt}else Xe.uniforms=ee.getUniforms(F),F.onBeforeCompile(Xe,x),tt=ee.acquireProgram(Xe,qe),ot.set(qe,tt),de.uniforms=Xe.uniforms;let Qe=de.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Qe.clippingPlanes=oe.uniform),ys(F,Xe),de.needsLights=ar(F),de.lightsStateVersion=De,de.needsLights&&(Qe.ambientLightColor.value=re.state.ambient,Qe.lightProbe.value=re.state.probe,Qe.directionalLights.value=re.state.directional,Qe.directionalLightShadows.value=re.state.directionalShadow,Qe.spotLights.value=re.state.spot,Qe.spotLightShadows.value=re.state.spotShadow,Qe.rectAreaLights.value=re.state.rectArea,Qe.ltc_1.value=re.state.rectAreaLTC1,Qe.ltc_2.value=re.state.rectAreaLTC2,Qe.pointLights.value=re.state.point,Qe.pointLightShadows.value=re.state.pointShadow,Qe.hemisphereLights.value=re.state.hemi,Qe.directionalShadowMap.value=re.state.directionalShadowMap,Qe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Qe.spotShadowMap.value=re.state.spotShadowMap,Qe.spotLightMatrix.value=re.state.spotLightMatrix,Qe.spotLightMap.value=re.state.spotLightMap,Qe.pointShadowMap.value=re.state.pointShadowMap,Qe.pointShadowMatrix.value=re.state.pointShadowMatrix),de.currentProgram=tt,de.uniformsList=null,tt}function rr(F){if(F.uniformsList===null){let te=F.currentProgram.getUniforms();F.uniformsList=Xr.seqWithValue(te.seq,F.uniforms)}return F.uniformsList}function ys(F,te){let he=$.get(F);he.outputColorSpace=te.outputColorSpace,he.batching=te.batching,he.batchingColor=te.batchingColor,he.instancing=te.instancing,he.instancingColor=te.instancingColor,he.instancingMorph=te.instancingMorph,he.skinning=te.skinning,he.morphTargets=te.morphTargets,he.morphNormals=te.morphNormals,he.morphColors=te.morphColors,he.morphTargetsCount=te.morphTargetsCount,he.numClippingPlanes=te.numClippingPlanes,he.numIntersection=te.numClipIntersection,he.vertexAlphas=te.vertexAlphas,he.vertexTangents=te.vertexTangents,he.toneMapping=te.toneMapping}function Ln(F,te,he,de,re){te.isScene!==!0&&(te=pe),le.resetTextureUnits();let Ce=te.fog,De=de.isMeshStandardMaterial?te.environment:null,Xe=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ln,qe=(de.isMeshStandardMaterial?Me:fe).get(de.envMap||De),ot=de.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,tt=!!he.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Qe=!!he.morphAttributes.position,dt=!!he.morphAttributes.normal,Et=!!he.morphAttributes.color,Ft=Yi;de.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ft=x.toneMapping);let It=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Tt=It!==void 0?It.length:0,et=$.get(de),kt=f.state.lights;if(ie===!0&&(G===!0||F!==y)){let nn=F===y&&de.id===S;oe.setState(de,F,nn)}let _t=!1;de.version===et.__version?(et.needsLights&&et.lightsStateVersion!==kt.state.version||et.outputColorSpace!==Xe||re.isBatchedMesh&&et.batching===!1||!re.isBatchedMesh&&et.batching===!0||re.isBatchedMesh&&et.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&et.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&et.instancing===!1||!re.isInstancedMesh&&et.instancing===!0||re.isSkinnedMesh&&et.skinning===!1||!re.isSkinnedMesh&&et.skinning===!0||re.isInstancedMesh&&et.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&et.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&et.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&et.instancingMorph===!1&&re.morphTexture!==null||et.envMap!==qe||de.fog===!0&&et.fog!==Ce||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==oe.numPlanes||et.numIntersection!==oe.numIntersection)||et.vertexAlphas!==ot||et.vertexTangents!==tt||et.morphTargets!==Qe||et.morphNormals!==dt||et.morphColors!==Et||et.toneMapping!==Ft||et.morphTargetsCount!==Tt)&&(_t=!0):(_t=!0,et.__version=de.version);let tn=et.currentProgram;_t===!0&&(tn=sr(de,te,re));let on=!1,$t=!1,bs=!1,Dt=tn.getUniforms(),an=et.uniforms;if(q.useProgram(tn.program)&&(on=!0,$t=!0,bs=!0),de.id!==S&&(S=de.id,$t=!0),on||y!==F){q.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Dt.setValue(N,"projectionMatrix",F.projectionMatrix),Dt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Kt=Dt.map.cameraPosition;Kt!==void 0&&Kt.setValue(N,J.setFromMatrixPosition(F.matrixWorld)),Z.logarithmicDepthBuffer&&Dt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Dt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),y!==F&&(y=F,$t=!0,bs=!0)}if(re.isSkinnedMesh){Dt.setOptional(N,re,"bindMatrix"),Dt.setOptional(N,re,"bindMatrixInverse");let nn=re.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Dt.setValue(N,"boneTexture",nn.boneTexture,le))}re.isBatchedMesh&&(Dt.setOptional(N,re,"batchingTexture"),Dt.setValue(N,"batchingTexture",re._matricesTexture,le),Dt.setOptional(N,re,"batchingIdTexture"),Dt.setValue(N,"batchingIdTexture",re._indirectTexture,le),Dt.setOptional(N,re,"batchingColorTexture"),re._colorsTexture!==null&&Dt.setValue(N,"batchingColorTexture",re._colorsTexture,le));let mn=he.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&be.update(re,he,tn),($t||et.receiveShadow!==re.receiveShadow)&&(et.receiveShadow=re.receiveShadow,Dt.setValue(N,"receiveShadow",re.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(an.envMap.value=qe,an.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&te.environment!==null&&(an.envMapIntensity.value=te.environmentIntensity),$t&&(Dt.setValue(N,"toneMappingExposure",x.toneMappingExposure),et.needsLights&&or(an,bs),Ce&&de.fog===!0&&ae.refreshFogUniforms(an,Ce),ae.refreshMaterialUniforms(an,de,U,B,f.state.transmissionRenderTarget[F.id]),Xr.upload(N,rr(et),an,le)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Xr.upload(N,rr(et),an,le),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Dt.setValue(N,"center",re.center),Dt.setValue(N,"modelViewMatrix",re.modelViewMatrix),Dt.setValue(N,"normalMatrix",re.normalMatrix),Dt.setValue(N,"modelMatrix",re.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let nn=de.uniformsGroups;for(let Kt=0,si=nn.length;Kt<si;Kt++){let Ri=nn[Kt];ct.update(Ri,tn),ct.bind(Ri,tn)}}return tn}function or(F,te){F.ambientLightColor.needsUpdate=te,F.lightProbe.needsUpdate=te,F.directionalLights.needsUpdate=te,F.directionalLightShadows.needsUpdate=te,F.pointLights.needsUpdate=te,F.pointLightShadows.needsUpdate=te,F.spotLights.needsUpdate=te,F.spotLightShadows.needsUpdate=te,F.rectAreaLights.needsUpdate=te,F.hemisphereLights.needsUpdate=te}function ar(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(F,te,he){let de=$.get(F);de.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),$.get(F.texture).__webglTexture=te,$.get(F.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:he,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,te){let he=$.get(F);he.__webglFramebuffer=te,he.__useDefaultFramebuffer=te===void 0};let cr=N.createFramebuffer();this.setRenderTarget=function(F,te=0,he=0){E=F,M=te,T=he;let de=!0,re=null,Ce=!1,De=!1;if(F){let qe=$.get(F);if(qe.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(N.FRAMEBUFFER,null),de=!1;else if(qe.__webglFramebuffer===void 0)le.setupRenderTarget(F);else if(qe.__hasExternalTextures)le.rebindTextures(F,$.get(F.texture).__webglTexture,$.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Qe=F.depthTexture;if(qe.__boundDepthTexture!==Qe){if(Qe!==null&&$.has(Qe)&&(F.width!==Qe.image.width||F.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(F)}}let ot=F.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(De=!0);let tt=$.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(tt[te])?re=tt[te][he]:re=tt[te],Ce=!0):F.samples>0&&le.useMultisampledRTT(F)===!1?re=$.get(F).__webglMultisampledFramebuffer:Array.isArray(tt)?re=tt[he]:re=tt,w.copy(F.viewport),C.copy(F.scissor),R=F.scissorTest}else w.copy(Y).multiplyScalar(U).floor(),C.copy(X).multiplyScalar(U).floor(),R=ne;if(he!==0&&(re=cr),q.bindFramebuffer(N.FRAMEBUFFER,re)&&de&&q.drawBuffers(F,re),q.viewport(w),q.scissor(C),q.setScissorTest(R),Ce){let qe=$.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+te,qe.__webglTexture,he)}else if(De){let qe=te;for(let ot=0;ot<F.textures.length;ot++){let tt=$.get(F.textures[ot]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ot,tt.__webglTexture,he,qe)}}else if(F!==null&&he!==0){let qe=$.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,he)}S=-1},this.readRenderTargetPixels=function(F,te,he,de,re,Ce,De,Xe=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=$.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&De!==void 0&&(qe=qe[De]),qe){q.bindFramebuffer(N.FRAMEBUFFER,qe);try{let ot=F.textures[Xe],tt=ot.format,Qe=ot.type;if(!Z.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=F.width-de&&he>=0&&he<=F.height-re&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xe),N.readPixels(te,he,de,re,We.convert(tt),We.convert(Qe),Ce))}finally{let ot=E!==null?$.get(E).__webglFramebuffer:null;q.bindFramebuffer(N.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(F,te,he,de,re,Ce,De,Xe=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=$.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&De!==void 0&&(qe=qe[De]),qe)if(te>=0&&te<=F.width-de&&he>=0&&he<=F.height-re){q.bindFramebuffer(N.FRAMEBUFFER,qe);let ot=F.textures[Xe],tt=ot.format,Qe=ot.type;if(!Z.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.bufferData(N.PIXEL_PACK_BUFFER,Ce.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xe),N.readPixels(te,he,de,re,We.convert(tt),We.convert(Qe),0);let Et=E!==null?$.get(E).__webglFramebuffer:null;q.bindFramebuffer(N.FRAMEBUFFER,Et);let Ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _d(N,Ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ce),N.deleteBuffer(dt),N.deleteSync(Ft),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,te=null,he=0){let de=Math.pow(2,-he),re=Math.floor(F.image.width*de),Ce=Math.floor(F.image.height*de),De=te!==null?te.x:0,Xe=te!==null?te.y:0;le.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,he,0,0,De,Xe,re,Ce),q.unbindTexture()};let ca=N.createFramebuffer(),to=N.createFramebuffer();this.copyTextureToTexture=function(F,te,he=null,de=null,re=0,Ce=null){Ce===null&&(re!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=re,re=0):Ce=0);let De,Xe,qe,ot,tt,Qe,dt,Et,Ft,It=F.isCompressedTexture?F.mipmaps[Ce]:F.image;if(he!==null)De=he.max.x-he.min.x,Xe=he.max.y-he.min.y,qe=he.isBox3?he.max.z-he.min.z:1,ot=he.min.x,tt=he.min.y,Qe=he.isBox3?he.min.z:0;else{let mn=Math.pow(2,-re);De=Math.floor(It.width*mn),Xe=Math.floor(It.height*mn),F.isDataArrayTexture?qe=It.depth:F.isData3DTexture?qe=Math.floor(It.depth*mn):qe=1,ot=0,tt=0,Qe=0}de!==null?(dt=de.x,Et=de.y,Ft=de.z):(dt=0,Et=0,Ft=0);let Tt=We.convert(te.format),et=We.convert(te.type),kt;te.isData3DTexture?(le.setTexture3D(te,0),kt=N.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(le.setTexture2DArray(te,0),kt=N.TEXTURE_2D_ARRAY):(le.setTexture2D(te,0),kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,te.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,te.unpackAlignment);let _t=N.getParameter(N.UNPACK_ROW_LENGTH),tn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),on=N.getParameter(N.UNPACK_SKIP_PIXELS),$t=N.getParameter(N.UNPACK_SKIP_ROWS),bs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,tt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let Dt=F.isDataArrayTexture||F.isData3DTexture,an=te.isDataArrayTexture||te.isData3DTexture;if(F.isDepthTexture){let mn=$.get(F),nn=$.get(te),Kt=$.get(mn.__renderTarget),si=$.get(nn.__renderTarget);q.bindFramebuffer(N.READ_FRAMEBUFFER,Kt.__webglFramebuffer),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let Ri=0;Ri<qe;Ri++)Dt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.get(F).__webglTexture,re,Qe+Ri),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.get(te).__webglTexture,Ce,Ft+Ri)),N.blitFramebuffer(ot,tt,De,Xe,dt,Et,De,Xe,N.DEPTH_BUFFER_BIT,N.NEAREST);q.bindFramebuffer(N.READ_FRAMEBUFFER,null),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(re!==0||F.isRenderTargetTexture||$.has(F)){let mn=$.get(F),nn=$.get(te);q.bindFramebuffer(N.READ_FRAMEBUFFER,ca),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,to);for(let Kt=0;Kt<qe;Kt++)Dt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mn.__webglTexture,re,Qe+Kt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mn.__webglTexture,re),an?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nn.__webglTexture,Ce,Ft+Kt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nn.__webglTexture,Ce),re!==0?N.blitFramebuffer(ot,tt,De,Xe,dt,Et,De,Xe,N.COLOR_BUFFER_BIT,N.NEAREST):an?N.copyTexSubImage3D(kt,Ce,dt,Et,Ft+Kt,ot,tt,De,Xe):N.copyTexSubImage2D(kt,Ce,dt,Et,ot,tt,De,Xe);q.bindFramebuffer(N.READ_FRAMEBUFFER,null),q.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else an?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(kt,Ce,dt,Et,Ft,De,Xe,qe,Tt,et,It.data):te.isCompressedArrayTexture?N.compressedTexSubImage3D(kt,Ce,dt,Et,Ft,De,Xe,qe,Tt,It.data):N.texSubImage3D(kt,Ce,dt,Et,Ft,De,Xe,qe,Tt,et,It):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ce,dt,Et,De,Xe,Tt,et,It.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ce,dt,Et,It.width,It.height,Tt,It.data):N.texSubImage2D(N.TEXTURE_2D,Ce,dt,Et,De,Xe,Tt,et,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,on),N.pixelStorei(N.UNPACK_SKIP_ROWS,$t),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bs),Ce===0&&te.generateMipmaps&&N.generateMipmap(kt),q.unbindTexture()},this.initRenderTarget=function(F){$.get(F).__webglFramebuffer===void 0&&le.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?le.setTextureCube(F,0):F.isData3DTexture?le.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?le.setTexture2DArray(F,0):le.setTexture2D(F,0),q.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,q.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function er(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new xt,l=0;for(let u=0;u<s.length;++u){let d=s[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let h=0;h<s.length;++h){let p=s[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=s[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Jd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][h]);let g=Jd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Jd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new wt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){let v=u.getComponent(h,g);a.setComponent(h+d,g,v)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Yu(s,e){if(e===bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Hr||e===Yo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Hr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ei=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);o=Xi.resolveURL(l,this.path)}else o=Xi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Fr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===np){try{o[yt.KHR_BINARY_GLTF]=new mh(e)}catch(d){i&&i(d);return}r=JSON.parse(o[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Mh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case yt.KHR_MATERIALS_UNLIT:o[d]=new $u;break;case yt.KHR_DRACO_MESH_COMPRESSION:o[d]=new gh(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:o[d]=new xh;break;case yt.KHR_MESH_QUANTIZATION:o[d]=new vh;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function x_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ju=class{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new we(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ln);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ps(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bo(u),l.distance=d;break;case"spot":l=new Oo(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},$u=class{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let i=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},Qu=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},eh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},nh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},hh=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},fh=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},dh=class{constructor(e){this.name=yt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,h,i.mode,i.filter),p})})}else return null}},ph=class{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ei.TRIANGLES&&l.mode!==ei.TRIANGLE_STRIP&&l.mode!==ei.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,p=[];for(let g of d){let v=new st,m=new k,f=new un,_=new k(1,1,1),b=new Mt(g.geometry,g.material,h);for(let x=0;x<h;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),b.setMatrixAt(x,v.compose(m,f,_));for(let x in c)if(x==="_COLOR_0"){let A=c[x];b.instanceColor=new us(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);mt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},np="glTF",jo=12,$d={JSON:1313821514,BIN:5130562},mh=class{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-jo,r=new DataView(e,jo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===$d.JSON){let l=new Uint8Array(e,jo+o,a);this.content=n.decode(l)}else if(c===$d.BIN){let l=jo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=yh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=yh[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],p=Yr[h.componentType];l[d]=p.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let v=p.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}d(p)},a,l,ln,h)})})}},xh=class{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},vh=class{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}},rl=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,d=(n-t)/u,h=d*d,p=h*d,g=e*l,v=g-l,m=-2*p+3*h,f=p-h,_=1-m,b=f-h+d;for(let x=0;x!==a;x++){let A=o[v+x+a],M=o[v+x+c]*u,T=o[g+x+a],E=o[g+x]*u;r[x]=_*A+b*M+m*T+f*E}return r}},v_=new un,_h=class extends rl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return v_.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qd={9728:cn,9729:qt,9984:vc,9985:Or,9986:Ys,9987:Fn},ep={33071:xi,33648:cs,10497:_n},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},__={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function tr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(h)}if(i){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function M_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function S_(s){let e,t=s.extensions&&s.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ku(t.attributes):e=s.indices+":"+Ku(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ku(s.targets[n]);return e}function Ku(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function bh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w_=new st,Mh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Gs(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return tr(r,a,i),Ai(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Xi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Zu[i.type],a=Yr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new wt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Zu[i.type],l=Yr[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(p&&p!==d){let f=Math.floor(h/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,b=t.cache.get(_);b||(v=new l(a,f*p,i.count*p/u),b=new Pr(v,p/u),t.cache.add(_,b)),m=new Lr(b,c,h%p/u,g)}else a===null?v=new l(i.count*c):v=new l(a,h,i.count*c),m=new wt(v,c,g);if(i.sparse!==void 0){let f=Zu.SCALAR,_=Yr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,A=new _(o[1],b,i.sparse.count*f),M=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=A.length;T<E;T++){let S=A[T];if(m.setX(S,M[T*c]),c>=2&&m.setY(S,M[T*c+1]),c>=3&&m.setZ(S,M[T*c+2]),c>=4&&m.setW(S,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Qd[h.magFilter]||qt,u.minFilter=Qd[h.minFilter]||Fn,u.wrapS=ep[h.wrapS]||_n,u.wrapT=ep[h.wrapT]||_n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==qt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Yt(v);m.needsUpdate=!0,h(m)}),t.load(Xi.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Ai(d,o),d.userData.mimeType=o.mimeType||T_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fs,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new hs,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $e}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[yt.KHR_MATERIALS_UNLIT]){let d=i[yt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],ln),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Ct)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=At);let u=r.alphaMode||ju.OPAQUE;if(u===ju.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ju.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==vt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==vt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==vt){let d=r.emissiveFactor;a.emissive=new we().setRGB(d[0],d[1],d[2],ln)}return r.emissiveTexture!==void 0&&o!==vt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Ai(d,r),t.associations.set(d,{materials:e}),r.extensions&&tr(i,d,r),d})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return tp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=S_(l),d=i[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=tp(new xt,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?y_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,g=u.length;p<g;p++){let v=u[p],m=o[p],f,_=l[p];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Eo(v,_):new lt(v,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===ei.TRIANGLE_STRIP?f.geometry=Yu(f.geometry,Yo):m.mode===ei.TRIANGLE_FAN&&(f.geometry=Yu(f.geometry,Hr));else if(m.mode===ei.LINES)f=new Os(v,_);else if(m.mode===ei.LINE_STRIP)f=new Fs(v,_);else if(m.mode===ei.LINE_LOOP)f=new Ro(v,_);else if(m.mode===ei.POINTS)f=new Bs(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&M_(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ai(f,r),m.extensions&&tr(i,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&tr(i,d[0],r),d[0];let h=new Nt;r.extensions&&tr(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let h=new st;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Co(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){let p=i.channels[d],g=i.samplers[p.sampler],v=p.target,m=v.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",_)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],p=d[1],g=d[2],v=d[3],m=d[4],f=[];for(let b=0,x=h.length;b<x;b++){let A=h[b],M=p[b],T=g[b],E=v[b],S=m[b];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let y=n._createAnimationTracks(A,M,T,E,S);if(y)for(let w=0;w<y.length;w++)f.push(y[w])}let _=new Uo(r,void 0,f);return Ai(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,w_)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Dr:l.length>1?u=new Nt:l.length===1?u=l[0]:u=new mt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Ai(u,r),r.extensions&&tr(n,u,r),r.matrix!==void 0){let d=new st;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Nt;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&tr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);let l=u=>{let d=new Map;for(let[h,p]of i.associations)(h instanceof Un||h instanceof Yt)&&d.set(h,p);return u.traverse(h=>{let p=i.associations.get(h);p!=null&&d.set(h,p)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];gs[r.path]===gs.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(gs[r.path]){case gs.weights:l=_i;break;case gs.rotation:l=yi;break;case gs.translation:case gs.scale:l=bi;break;default:switch(n.itemSize){case 1:l=_i;break;case 2:case 3:default:l=bi;break}break}let u=i.interpolation!==void 0?__[i.interpolation]:Ds,d=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){let g=new l(c[h]+"."+gs[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof yi?_h:rl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A_(s,e,t){let n=e.attributes,i=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let u=bh(Yr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let v=bh(Yr[h.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function tp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=yh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return bt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ai(s,e),A_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?b_(s,e.targets,t):s})}var Ko=globalThis.maruAssets31["assets/HaesolLab-4ac50a797af3.glb"];var ip=globalThis.maruAssets31["assets/HaesolAtlas-79877bbd46d0.webp"];var Sh=(s,e=s)=>Object.assign(document.createElement("canvas"),{width:s,height:e});async function sp(s){let e=2331,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,[n,i]=await Promise.all([new Ei().parseAsync(Ko.buffer.slice(Ko.byteOffset,Ko.byteOffset+Ko.byteLength),""),new ds().loadAsync(ip)]),r=new Nt;r.name="Haesol_50m",r.scale.setScalar(.04),r.position.set(1,0,1.5),r.rotation.y=Math.PI/2,s.add(r),r.visible=!1;function o(M,T,E=!1){let S=Sh(512),y=S.getContext("2d"),w=i.width/2;if(y.drawImage(i,w*M+5,w*T+5,w-10,w-10,0,0,512,512),E){let R=y.getImageData(0,0,512,512),P=R.data;for(let L=0;L<P.length;L+=4)P[L+3]=Math.max(0,Math.min(255,(209-P[L])*5)),P[L]*=.82,P[L+1]*=.83,P[L+2]*=.96;y.putImageData(R,0,0)}let C=new En(S);return C.anisotropy=8,C.colorSpace=Ct,C.wrapS=C.wrapT=cs,C}let a=o(0,0),c=o(1,0),l=o(0,1,!0),u=o(1,1),d=[],h=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(M=>{M.isMesh&&!M.name.startsWith("Avenue_")&&h.push(M)});for(let M of h){let T=M.name.split("_")[1],E=M.geometry,S=M.material.clone();if(M.material=S,M.castShadow=M.receiveShadow=!0,E.applyMatrix4(M.matrixWorld),/^(Layby|Sedan)_/.test(M.name)&&(E.translate(0,.407,0),M.name==="Layby_road")){let C=E.attributes.position;for(let R=0;R<C.count;R++)C.getY(R)<.8&&C.setY(R,-.05)}M.matrix.identity(),M.position.set(0,0,0),M.scale.setScalar(1),M.quaternion.identity(),r.add(M);let{position:y,normal:w}=E.attributes;if((T==="shell"||T==="seam"||T==="cap"||T==="pave"||T==="kerb")&&(S.onBeforeCompile=C=>{C.vertexShader=`varying vec3 bayPoint;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bayPoint=position;`),C.fragmentShader=`varying vec3 bayPoint;
`+C.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float foot=1.-smoothstep(.7,2.24,bayPoint.y);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        float patina=sin(bayPoint.x*22.+bayPoint.z*35.)*sin(bayPoint.y*2.3+bayPoint.z*.1);
        diffuseColor.rgb*=.96-.19*foot+.07*grain+.027*patina;
      `)}),T==="leaf"){M.visible=!1;continue}if(T==="brick"||T==="road"||T==="cafe"){let C=[];for(let R=0;R<y.count;R++){let P=y.getX(R),L=y.getY(R),D=y.getZ(R),B=Math.abs(w.getX(R))>.5?D:P,U=Math.abs(w.getY(R))>.5?D:L;if(T==="cafe")C.push((P-3.42)/9.08,(L-.96)/3.5);else{let z=T==="brick"?2.65:5.1;C.push(B/z,U/z)}}E.setAttribute("uv",new it(C,2)),S.map=T==="brick"?a:T==="road"?c:u,S.color.setHex(T==="brick"?14268065:T==="road"?12368565:16179926),T==="cafe"?(S.emissiveMap=u,S.emissive.set(16772555),S.roughness=.28):(S.bumpMap=S.map,S.bumpScale=T==="brick"?.0025:.001,S.roughness=.84)}["glass","sky","night","room"].includes(T)&&!M.name.startsWith("Sedan")&&(S.metalness=.37,S.roughness=.17,S.envMapIntensity=1.55,T==="room"&&S.color.set(7892579),S.onBeforeCompile=C=>{C.vertexShader=`varying vec3 localPos;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),C.fragmentShader=`varying vec3 localPos;
`+C.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 id=floor(vec2(localPos.x*.795,(localPos.y-4.2)/3.08));
      float variation=fract(sin(dot(id,vec2(78.233,12.9898)))*43758.5453);
      float blind=mix(.7,1.,smoothstep(.24,.25,fract(localPos.y*9.)));
      vec2 windowUV=fract(vec2((localPos.x+.5)*.795,(localPos.y-4.2)/3.08));
      float curtain=step(windowUV.x,variation*.4)*step(.55,variation);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.29,.25)*(.78+.19*sin(windowUV.x*52.)),curtain*.53);
      float roomShade=step(.81-variation*.24,windowUV.y)*step(.49,variation);
      diffuseColor.rgb+=vec3(.07,.065,.055)*roomShade*blind;
      diffuseColor.rgb*=(.41+.68*variation)*(.75+.25*blind);
      diffuseColor.rgb+=vec3(.028,.039,.05)*smoothstep(2.,33.,localPos.y);
    `)}),T==="paint"&&(S.metalness=.64,S.roughness=.21,S.envMapIntensity=2.1),["room","light","cafe"].includes(T)&&d.push([T,S])}function p(M,T,E,S,y,w,C,R,P){let L=Sh(1536,Math.round(1536*w/y)),D=L.getContext("2d");D.fillStyle=C,D.fillRect(0,0,L.width,L.height),D.fillStyle=R,D.textAlign="center",D.textBaseline="middle",D.font="600 "+Math.round(P*L.height)+'px "Apple SD Gothic Neo",sans-serif',D.fillText(M,L.width/2,L.height*.535,L.width*.94);let B=new En(L);B.colorSpace=Ct,B.anisotropy=8;let U=new lt(new Vt(y,w),new $e({map:B,emissiveMap:B,emissive:16777215,emissiveIntensity:.64}));U.position.set(T,E,S),r.add(U)}p("\uD574 \uC194 \uC81C \uACFC     /     H A E S O L    B A K E R Y",12.5,4.995,8.276,18.88,.93,"#123831","#ffebc6",.66),p("107",-12.5,38.89,7.302,2.4,2.2,"#27343e","#fffae8",.45),p("\uD574 \uC194   1 0 7 \uB3D9",-12.5,4.06,9.51,5.91,.33,"#263038","#fff1ca",.86);let g=new Mt(new Vt(1,1),new $e({map:l,alphaTest:.43,side:At,roughness:.89}),2200),v=new mt,m=new we,f=0;for(let M of[-22,-3,1.65,23]){let T=7.27+t()*1.24;for(let E=0;E<368;E++){let S=E>=296,y=t()*6.283,w=Math.acos(2*t()-1),C=Math.pow(t(),.47)*(S?1.22:3.22)*(.92+.16*Math.sin(3*y+M)),R=S?.68:1+t()*1.32;v.position.set(M+C*Math.sin(w)*Math.cos(y),S?1.68+t()*.36:T+C*Math.cos(w)*.86,9.93+C*Math.sin(w)*Math.sin(y)),v.rotation.set(t()*2-1,t()*6.283,t()*3.42-1.73),v.scale.set(R,R,1),v.updateMatrix(),g.setMatrixAt(f,v.matrix),g.setColorAt(f++,m.setRGB(.69+t()*.51,.63+t()*.42,.49+t()*.5))}}g.name="Foliage",g.count=f,g.castShadow=g.receiveShadow=!0,r.add(g);let _=Sh(128),b=_.getContext("2d"),x=b.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"#000d"),x.addColorStop(.52,"#0008"),x.addColorStop(1,"#0000"),b.fillStyle=x,b.fillRect(0,0,128,128);let A=new vt({map:new En(_),transparent:!0,opacity:.81,depthWrite:!1});for(let[M,T,E,S,y]of[[-12.5,0,.826,31,24],[12.5,0,.826,30,24],[7.45,15.06,.838,6.6,3.14],...[-22,-3,1.65,23].map(w=>[w,9.93,.87,5.5,5.5])]){let w=new lt(new Vt(S,y),A);w.rotation.x=-Math.PI/2,w.position.set(M,E,T),r.add(w)}return{lot:r,road:c,change(M,T){r.visible=M;for(let[E,S]of d)S.emissiveIntensity=E==="room"?.025+T*1.24:E==="light"?.17+T*1.8:.57+T*.98}}}var Jo=class s extends lt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;let n=this,i=t.color!==void 0?new we(t.color):new we(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new vn,d=new k,h=new k,p=new k,g=new st,v=new k(0,0,-1),m=new pt,f=new k,_=new k,b=new pt,x=new st,A=this.camera,M=new yn(r,o,{samples:l,type:Qn}),T=new Zt({name:c.name!==void 0?c.name:"unspecified",uniforms:js.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(E,S,y){if(h.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),f.subVectors(h,p),f.dot(d)>0===!0&&this.forceUpdate===!1)return;f.reflect(d).negate(),f.add(h),g.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(p),_.subVectors(h,v),_.reflect(d).negate(),_.add(h),A.position.copy(f),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(d),A.lookAt(_),A.far=y.far,A.updateMatrixWorld(),A.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(A.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=A.projectionMatrix;b.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],b.z=-1,b.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(b)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;let R=E.getRenderTarget(),P=E.xr.enabled,L=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(M),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(S,A),E.xr.enabled=P,E.shadowMap.autoUpdate=L,E.setRenderTarget(R);let D=y.viewport;D!==void 0&&E.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var rp=globalThis.maruAssets31["assets/asphalt_04-Diffuse-11a8132be695.jpg"];var op=globalThis.maruAssets31["assets/asphalt_04-nor_gl-804dd3d88bb4.jpg"];var ap=globalThis.maruAssets31["assets/asphalt_04-arm-296f3945cbb5.jpg"];var cp=globalThis.maruAssets31["assets/brick_pavement_04-Diffuse-864871087e10.jpg"];var lp=globalThis.maruAssets31["assets/brick_pavement_04-nor_gl-0c9968af9472.jpg"];var up=globalThis.maruAssets31["assets/brick_pavement_04-arm-5b188809c5ac.jpg"];var hp=globalThis.maruAssets31["assets/red_brick-Diffuse-178d806eed47.jpg"];var fp=globalThis.maruAssets31["assets/red_brick-nor_gl-06bb33744805.jpg"];var dp=globalThis.maruAssets31["assets/red_brick-arm-fc724b936b72.jpg"];var pp=globalThis.maruAssets31["assets/day-4b4270b9e2dc.jpg"];var mp=globalThis.maruAssets31["assets/sunset-ff856ca46a58.jpg"];var gp=globalThis.maruAssets31["assets/night-339106d9dfa4.jpg"];var xp=globalThis.maruAssets31["assets/PavementAO-e12278f52c8a.png"];var $o=new k;function ti(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();let l=.5*o/(o+a),u=1-$o.angleTo(s)/c;return Math.sign($o[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Zr=class s extends hn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,v=new k,m=.5/o;for(let f=0,_=0;f<d.length;f+=3,_+=2)switch(c.fromArray(d,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[f+0]=u.x*Math.sign(c.x)+l.x*r,d[f+1]=u.y*Math.sign(c.y)+l.y*r,d[f+2]=u.z*Math.sign(c.z)+l.z*r,h[f+0]=l.x,h[f+1]=l.y,h[f+2]=l.z,Math.floor(f/g)){case 0:v.set(1,0,0),p[_+0]=ti(v,l,"z","y",r,n),p[_+1]=1-ti(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),p[_+0]=1-ti(v,l,"z","y",r,n),p[_+1]=1-ti(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),p[_+0]=1-ti(v,l,"x","z",r,e),p[_+1]=ti(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[_+0]=1-ti(v,l,"x","z",r,e),p[_+1]=1-ti(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[_+0]=1-ti(v,l,"x","y",r,e),p[_+1]=1-ti(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),p[_+0]=ti(v,l,"x","y",r,e),p[_+1]=1-ti(v,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function vp(s,e){let t=new fn({color:11452098,metalness:.64,roughness:.215,clearcoat:1,clearcoatRoughness:.092,envMapIntensity:1.66}),n=new fn({color:2108984,metalness:.41,roughness:.078,clearcoat:1,envMapIntensity:1.36}),i=new $e({color:11646645,roughness:.26,metalness:.76}),r=new $e({color:1447961,roughness:.86}),o=new $e({color:1448476,roughness:.31,metalness:.32}),a=new $e({color:16777215,emissive:16773082}),c=new $e({color:12064007,emissive:16719117});e.push([a,"light"],[c,"rear"]);let l=new Map,u=(v,m,f=0,_=0,b=0,x=0,A=0)=>{l.has(v)||l.set(v,[]),m.rotateZ(x),m.rotateY(A),m.translate(f,_,b),m.index&&(m=m.toNonIndexed()),m.deleteAttribute("uv"),l.get(v).push(m)};function d(v,m,f,_,b,x,A,M=.014,T=0,E=0){u(v,new Zr(b,x,A,2,M),m,f,_,T,E)}function h(v,m,f){let _=new pi(f.map(b=>new k(...b)));u(v,new Hs(_,f.length*4,m,6,!1))}function p(v,m,f,_){let b=new pi(m.map(([E,S,y])=>new k(E,S,y))).getPoints(48),x=new xt,A=[],M=[];b.forEach(({x:E,y:S,z:y},w)=>{for(let C=0;C<_.length;C++){let[R,P]=_[C];if(A.push(E,f+(S-f)*P,y*R),w){let L=(w-1)*_.length+C,D=(w-1)*_.length+(C+1)%_.length;M.push(L,D,L+_.length,D,D+_.length,L+_.length)}}});let T=(b.length-1)*_.length;for(let E=1;E<_.length-1;E++)M.push(0,E+1,E,T,T+E,T+E+1);x.setAttribute("position",new it(A,3)),x.setIndex(M),x.computeVertexNormals(),u(v,x)}p(t,[[-2.4,.67,.72],[-2.37,.81,.815],[-2.23,.945,.924],[-1.99,.975,.967],[-1.51,.97,.993],[-.78,.942,.964],[.5,.898,.96],[1.43,.898,.986],[1.96,.821,.936],[2.274,.754,.879],[2.4,.624,.75]],.167,[[-.81,0],[-.956,.094],[-.99,.39],[-.995,.7],[-1,.76],[-.996,.789],[-.97,.805],[-.951,.902],[-.897,.963],[-.77,1],[0,1.02],[.77,1],[.897,.963],[.951,.902],[.97,.805],[.996,.789],[1,.76],[.995,.7],[.99,.39],[.956,.094],[.81,0]]),p(n,[[-1.94,.965,.806],[-1.45,1.141,.833],[-.73,1.437,.822],[-.37,1.508,.824],[.24,1.493,.843],[.56,1.408,.862],[1.345,.91,.859],[1.5,.844,.829]],.816,[[-.999,0],[-1,.124],[-.996,.19],[-.88,.84],[-.834,.92],[-.71,.961],[0,1],[.71,.961],[.834,.92],[.88,.84],[.996,.19],[1,.124],[.999,0]]),p(t,[[-.85,1.414,.66],[-.632,1.49,.692],[-.24,1.535,.711],[.094,1.532,.713],[.456,1.472,.687]],1.36,[[-.91,0],[-1,.51],[-.985,.71],[-.83,.89],[0,1],[.83,.89],[.985,.71],[1,.51],[.91,0]]),d(o,0,.188,0,4.36,.14,1.78,.05),d(o,2.388,.419,0,.052,.25,1.32,.038),d(i,2.409,.402,0,.047,.13,.47),d(o,-2.388,.451,0,.046,.216,.694),d(i,-2.418,.456,0,.023,.132,.47),d(c,-2.393,.706,0,.027,.037,1.52);for(let v of[-1,1]){let m=f=>f.map(([_,b,x])=>[_,b,x*v]);h(t,.043,m([[-1.92,.94,.842],[-1.5,1.104,.76],[-.72,1.402,.691],[-.32,1.482,.68],[.325,1.454,.688],[.586,1.375,.71],[1.324,.895,.845]])),h(i,.013,m([[-1.85,.945,.86],[-.9,.93,.859],[.23,.901,.861],[1.245,.872,.882]])),h(o,.049,m([[-.242,.913,.83],[-.25,1.185,.787],[-.263,1.458,.698]])),h(o,.024,m([[-1.31,.957,.854],[-.913,1.322,.703]])),h(i,.017,m([[-1.2,.24,.951],[-.06,.22,.943],[1.15,.23,.952]]));for(let f of[-1.02,.06])d(i,f,.785,v*.968,.214,.033,.03,.013);d(o,.761,1.043,.912*v,.156,.068,.26),d(t,.757,1.092,1.047*v,.203,.124,.275,.054),d(o,.662,1.082,1.05*v,.024,.092,.208),h(a,.029,m([[2.39,.605,.416],[2.355,.635,.727],[2.205,.672,.882],[1.926,.719,.935]])),h(c,.052,m([[-2.388,.727,.547],[-2.331,.739,.868],[-2.066,.769,.967],[-1.92,.776,.961]]));for(let f of[-1.536,1.526]){let _=v*.989,b=.358;u(o,new Wt(.393,.393,.044,48).rotateX(Math.PI/2),f,b,_),u(r,new Mn(.281,.075,12,48),f,b,_+v*.028),u(i,new Mn(.234,.017,8,40),f,b,_+v*.079),u(i,new Wt(.063,.063,.13,24).rotateX(Math.PI/2),f,b,_+v*.046);for(let A=0;A<10;A++){let M=A*Math.PI*.2;d(i,f+Math.cos(M)*.136,b+Math.sin(M)*.136,_+v*.082,.187,.027,.019,.008,M+.136)}let x=Array.from({length:20},(A,M)=>[f+.402*Math.cos(Math.PI*M/19),b+.412*Math.sin(Math.PI*M/19),v*.988]);h(t,.029,x)}}for(let[v,m]of l){let f=new lt(er(m),v);f.position.set(7.45,.83,15.06),f.castShadow=f.receiveShadow=!0,f.name="Touring",s.add(f),m.forEach(_=>_.dispose())}}function _p(s,e,t){let n=61315,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=new mt,o=new we,a=(w,C,R,P)=>{let L=new Mt(C,R,P.length);return L.name=w,P.forEach(([D,B,U,z,H,Y,X,ne=0,j=0,ie=0],G)=>{r.position.set(D,B,U),r.rotation.set(ne,j,ie),r.scale.set(z,H,Y),r.updateMatrix(),L.setMatrixAt(G,r.matrix),L.setColorAt(G,o.set(X))}),L.castShadow=L.receiveShadow=!0,s.add(L),L},c=[],l=[],u=[],d=[],h=[],p=[],g=10712913,v=2501417,m=15720639,f=14196311;for(let w=0;w<4;w++){let C=5.87+4.45*w;if(w===0||w===2){l.push([C,2.24,10.65,.037,2.78,.037,v]),h.push([C,3.32,10.65,1.78,.57,1.78,m]),l.push([C,3.015,10.65,1.784,.088,1.784,11963223],[C,3.633,10.65,.066,.116,.066,v]);for(let R=0;R<10;R++){let P=R*Math.PI/5;c.push([C+.8*Math.sin(P),3.2,10.65+.8*Math.cos(P),.036,.036,1.58,g,.284,P,0])}}for(let R of[-1,1]){l.push([C+R*.25,1.802,10.58,.068,.16,.068,m],[C+R*.25,1.887,10.58,.057,.005,.057,3282960]);for(let P=0;P<3;P++)p.push([C+R*1.18,1.48+P*.18,10.65,.07,.105,.58,g])}for(let R=0;R<2;R++){let P=C-.93+R*1.78;l.push([P,4.01,7.93,.015,.62,.015,v]),d.push([P,3.68,7.93,.14,.15,.14,16766093]),h.push([P,3.85,7.93,.25,.245,.25,7357480])}}for(let w=0;w<=18;w++)c.push([3.5+w,11.43,-6.53,.047,1.64,.047,v]);c.push([12.5,12.26,-6.53,18.1,.06,.06,v],[12.5,11.59,-6.53,18.15,.034,.034,v]);for(let w of[-1,1]){l.push([12.5+w*10.04,5.86,6.31,.087,9.84,.087,7303274]),c.push([12.5+w*9.92,5.45,-.21,.28,.18,14.2,v]);for(let C=0;C<12;C++){let R=4.2+C*3.08,P=-12.5+w*5.3;if(c.push([P,R+2.87,6.45,8.13,.085,.53,6579809]),i()>.33){let L=P+w*2.92;c.push([L,R+.52,6.72,1.05,.61,.51,13553090],[L,R+.52,6.99,.92,.49,.037,6582385]);for(let D=0;D<6;D++)p.push([L,R+.31+D*.08,7.013,.9,.019,.024,13486263])}if(i()>.45){let L=P-w*2;c.push([L,R+.31,6.74,1.66,.32,.47,7751470]);for(let D=0;D<25;D++)u.push([L+i()*1.53-.765,R+.48+i()*.18,6.74+i()*.31-.14,.23,.24,.22,i()>.4?5531175:3231530])}}}for(let w=-24.5;w<25;w++)c.push([w,.82,12.46,.981,.154,.18,12169379]);for(let w=-23;w<24;w+=8){c.push([w,.837,12.94,.9,.021,.42,v]);for(let C=0;C<13;C++)p.push([w-.411+C*.068,.853,12.94,.027,.014,.41,7369067])}let _=[[4.5,11.46,5.6,2.4],[20.5,11.46,5.6,2.4],[12.5,11.46,5.6,7.8],[-18.2,1.175,8.1,4.71],[-6.8,1.175,8.1,4.71],[3.27,1.18,10.7,1.12],[21.71,1.18,10.7,1.12],[12.56,1.14,8.91,1.11]];for(let[w,C,R,P]of _){c.push([w,C,R,P,.63,.88,6707013],[w,C+.31,R,P+.05,.064,.91,11047027]);for(let L=0;L<P*25;L++){let D=.17+i()*.23;u.push([w+(i()-.5)*P,C+.36+i()*.31,R+i()*.72-.36,D,D*.96,D,[6582850,3427620,4217906,5729843][L%4]])}}for(let w=0;w<2;w++){let C=8.15+w*8.97;c.push([C,1.57,8.25,.85,1.3,.08,12489822,-.18],[C,1.57,8.31,.725,1.155,.04,2437163,-.18],[C,1.57,8.03,.85,1.3,.07,g,.18]);for(let R=0;R<6;R++)p.push([C,1.829-R*.11,8.35+R*.02,R===0?.33:.5,R===0?.058:.018,.02,m,-.18])}let b=new $e({roughness:.68});a("Trim",new hn,b,c);let x=a("Fittings",new hn,b,p);a("CafeTables",new Wt(1,1,1,10),b,l),a("Canopies",new Wt(.15,1,1,10),new $e({side:At}),h);let A=new $e({emissive:16756830});t.push([A,"light"]),a("Lanterns",new Cn(1,8,5),A,d);let M=[];for(let[w,C,R,P]of u)for(let L=0;L<(e?1:3);L++)M.push([w,C,R,2.54*P,2.41*P,1,[15396795,9351035,11585153,10136189][L],i()*1.84-1.12,i()*6.283,i()*2-1]);let T=s.getObjectByName("Foliage"),E=[];for(let w=0;w<4;w++){let C=[-22,-3,1.65,23][w],R=[7.91,7.36,8.89,7.72][w];for(let P=0;P<19;P++){let L=P*2.399,D=P/18,B=(2.37-.36*D)*Math.sin(D*2.25+.88),U=C+Math.cos(L)*B,z=9.93+Math.sin(L)*B,H=R-1.66+3.9*D+i()*.61;for(let Y=0;Y<(e?17:34);Y++){let X=i()*6.283,ne=.32+i()*1.19,j=.62+i()*.95;E.push([U+Math.cos(X)*ne,H+i()*2.45-1.16,z+Math.sin(X)*ne,j,j*.97,1,[10400901,11715969,16381868,13357451,15657132][Math.floor(i()*3+D*1.95)],i()*1.94-1,i()*6.283,i()*3.24-1.58])}}for(let P=0;P<80;P++)E.push([C+i()*2-1,1.78+i()*.46,9.93+i()*2-1,.8,.8,1,12371850,.12,i()*6.283,i()*4])}let S=a("Shrubs",T.geometry,T.material,M),y=a("Leaves",T.geometry,T.material,E);return y.material.alphaTest=.39,w=>{T.visible=w===0,y.visible=w!==0,S.visible=w!==0,x.visible=!e&&w>0}}var E_=s=>new ds().loadAsync(s);function yp(s,e){let t=document.createElement("canvas");return t.width=s.width/e,t.height=s.height/e,t.getContext("2d").drawImage(s,0,0,t.width,t.height),t}function C_(s,e){let t=yp(s,e?2:1),n=t.getContext("2d").getImageData(0,0,t.width,t.height).data,i=new Uint16Array(n.length),r=Rr.toHalfFloat(1),o=Array.from({length:256},(c,l)=>Rr.toHalfFloat(Math.min(20,(2**(l/25.5)-1)/16)));for(let c=0;c<i.length;c+=4)i[c]=o[n[c]],i[c+1]=o[n[c+1]],i[c+2]=o[n[c+2]],i[c+3]=r;let a=new di(i,t.width,t.height,Rn,Qn);return a.mapping=ms,a.minFilter=a.magFilter=qt,a.wrapS=_n,a.flipY=!0,a.needsUpdate=!0,a}async function bp(s,e,t){let n=e.lot;n.name="Haesol_C",n.visible=!1;let i=await Promise.all([rp,op,ap,cp,lp,up,hp,fp,dp,xp,pp,mp,gp].map(E_)),r=i.slice(10).map(B=>C_(B,t)),o=i.slice(0,10).map((B,U)=>{let z=new Yt(U!==9&&t?yp(B,2):B);return U!==9&&(z.wrapS=z.wrapT=_n,U%3===0&&(z.colorSpace=Ct)),z.anisotropy=t?4:12,z.needsUpdate=!0,z}),a=o[9];a.channel=1;let c={value:0},l=[],u=[],d=new Jo(new Vt(1,1),{textureWidth:t?512:1536,textureHeight:t?384:1024,multisample:0,clipBias:1e-4});d.rotation.y=Math.PI/2,d.position.set(1.286,0,0),d.updateMatrixWorld(!0);let h={value:new st},p={value:d.getRenderTarget().texture},g=new lt(new Vt(49.92,13.69).rotateX(-Math.PI/2).translate(0,.431,25),new $e);g.name="Avenue_road",g.receiveShadow=!0,n.add(g);function v(B,U,z,H,Y,X){let ne=B.geometry=B.geometry.clone(),j=ne.attributes.position,ie=ne.attributes.normal,G=[],V=[];for(let J=0;J<j.count;J++){let me=j.getX(J),pe=j.getY(J),Se=j.getZ(J);G.push((Math.abs(ie.getX(J))>.5?Se:me)/H,(Math.abs(ie.getY(J))>.5?-Se:pe)/H),V.push((me+25)/50,(18.2-Se)/25)}ne.setAttribute("uv",new it(G,2)),Y&&ne.setAttribute("uv1",new it(V,2)),U.color.set(X),U.roughness=1,U.metalness=0,U.map=o[z],U.normalMap=o[z+1],U.roughnessMap=o[z+2],U.aoMap=Y?a:o[z+2],U.aoMapIntensity=Y?.9:.8,U.normalScale.setScalar(z===6?.73:.62),U.bumpMap=null,U.onBeforeCompile=J=>{J.uniforms.sunTime=c,J.vertexShader=`varying vec3 pLot;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pLot=position;`),J.fragmentShader=`varying vec3 pLot;
uniform float sunTime;
`+J.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float patchiness=sin(2.84*pLot.x+sin(4.61*pLot.z))*sin(pLot.y+1.96*pLot.z);
     diffuseColor.rgb*=.94+.06*patchiness;
     ${z===0?`
      float wheel=abs(abs(abs(pLot.z-25.)-2.98)-.83);
      float roadEdge=min(abs(pLot.z-12.51),abs(pLot.z-18.1));
      diffuseColor.rgb*=.77+.23*smoothstep(.01,.65,wheel);
      diffuseColor.rgb*=.66+.34*smoothstep(.0,.37,roadEdge);
      float pool=max(0.,1.-length((pLot.xz-vec2(12.5,12.1))*vec2(.083,.25)));
      totalEmissiveRadiance+=vec3(.18,.085,.032)*pool*pool*sunTime;`:z===3?`
      float bakery=max(0.,1.-abs(pLot.z-7.2)*.22)*smoothstep(2.6,4.,pLot.x)*(1.-smoothstep(21.,22.6,pLot.x));
      float lobby=max(0.,1.-length((pLot.xz-vec2(-12.5,7.25))*vec2(.24,.234)));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.5,.69,.22)*(bakery*bakery+lobby)*sunTime;
      diffuseColor.rgb=diffuseColor.rgb*1.55+vec3(.044,.046,.046);
      diffuseColor.rgb*=.67+.33*smoothstep(.0,.76,abs(pLot.z-7.));`:`
      diffuseColor.rgb*=.62+.38*smoothstep(.85,2.5,pLot.y);
      diffuseColor.rgb*=.75+.25*smoothstep(.0,.4,abs(pLot.y-9.3));`}
    `)},U.customProgramCacheKey=()=>"surface-C-"+z}function m(B,U,z){l.push(B),U.roughness=z?.23:.17,U.metalness=.18,U.envMapIntensity=.6,z?(U.color.set(11707024),U.emissive.set(16764825)):B.name.endsWith("_room")?(U.color.set(8218969),U.emissive.set(16762754)):U.color.multiplyScalar(.47),U.onBeforeCompile=H=>{Object.assign(H.uniforms,{sunTime:c,mirrorMatrix:h,streetReflection:p}),H.vertexShader=`uniform mat4 mirrorMatrix;
varying vec4 projLot;
varying vec3 localLot;
varying float frontLot;
`+H.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      projLot=mirrorMatrix*modelMatrix*vec4(position,1.);localLot=position;frontLot=step(.87,normal.z);
    `),H.fragmentShader=`varying vec4 projLot;
varying vec3 localLot;
varying float frontLot;
uniform float sunTime;
uniform sampler2D streetReflection;
`+H.fragmentShader.replace("#include <opaque_fragment>",`
       vec2 storey=vec2((localLot.x+12.5)*.794,(localLot.y-4.2)/3.08);
       vec2 pane=fract(storey);
       float variation=fract(sin(dot(floor(storey),vec2(75.71,39.05)))*20913.452);
       vec2 reflected=projLot.w>0.?projLot.xy/max(.00001,projLot.w):vec2(-1.);reflected+=.0016*sin(localLot.xy*vec2(4.7,2.2)+variation*3.);
       vec3 street=texture2D(streetReflection,clamp(reflected,.001,.999)).rgb;
       float valid=step(0.,min(min(reflected.x,reflected.y),min(1.-reflected.x,1.-reflected.y)))*frontLot;
       float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
       ${z?`
          outgoingLight=mix(outgoingLight,street*vec3(.63,.77,.86),valid*(.305+.5*grazing));`:`
          float curtain=step(.72,variation)*smoothstep(.58,.82,pane.y+.54*variation)*step(4.19,localLot.y);
          float weave=.62+.27*smoothstep(.23,.62,fract(15.*localLot.y+.07));
          outgoingLight=mix(outgoingLight*(.56+.58*variation),vec3(.37,.315,.25)*weave*(1.-.78*sunTime),curtain*.72);
          float room=step(.11,totalEmissiveRadiance.r);
          outgoingLight=mix(outgoingLight,street*vec3(.48,.64,.75),valid*clamp(.42+.36*grazing+.14*variation-.24*room,.14,.9));
          outgoingLight*=.84+.16*smoothstep(.0,.09,abs(pane.y-.89));`}
       #include <opaque_fragment>
    `)},U.customProgramCacheKey=()=>"glass-C-"+Number(z)}n.traverse(B=>{if(!B.isMesh)return;if(B.name.startsWith("Sedan_")&&!t){B.visible=!1;return}let U=B.material=B.material.clone(),z=B.name.split("_")[1];z==="brick"&&v(B,U,6,2.5,!1,15981251),z==="road"&&v(B,U,0,5.4,B!==g,12960703),B.name.startsWith("Base_")&&v(B,U,3,3.6,!0,16776183),["room","light","cafe"].includes(z)&&u.push([U,z]),["room","sky","glass","night","cafe"].includes(z)&&!B.name.startsWith("Sedan_")&&m(B,U,z==="cafe"),z==="paint"&&(U.roughness=.15,U.metalness=.58,U.color.set(7637908)),z==="green"&&U.color.set(1913129),z==="cedar"&&U.color.set(8803644),(z==="bark"||z==="cedar")&&(U.onBeforeCompile=H=>{H.uniforms.micro={value:o[0]},H.vertexShader=`varying vec3 barkLot;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
barkLot=position;`),H.fragmentShader=`varying vec3 barkLot;
uniform sampler2D micro;
`+H.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 barkUV=vec2(barkLot.x+barkLot.z*.72,barkLot.y*.14);
        diffuseColor.rgb*=.43+2.68*texture2D(micro,barkUV*.87).rgb;
       `)}),(z==="shell"||z==="seam"||z==="cap")&&(U.onBeforeCompile=H=>{H.uniforms.micro={value:o[3]},H.vertexShader=`varying vec3 pat;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pat=position;`),H.fragmentShader=`varying vec3 pat;
uniform sampler2D micro;
`+H.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 surf=vec2(pat.x+pat.z,pat.y);
        float dust=texture2D(micro,surf*.22).g;
        float grooves=abs(fract((pat.y-4.2)/3.08)-.5);
        float age=.92+.25*dust-.15*smoothstep(.485,.5,grooves);
        diffuseColor.rgb*=age*(.69+.31*smoothstep(.75,3.8,pat.y));
     `)})}),t||vp(n,u);let f=_p(n,t,u),_=[],b=[],x=[];n.traverse(B=>{B.isMesh&&((/^(Layby_|Sedan_|Touring|Avenue_)/.test(B.name)||B.position.z>12.6)&&_.push([B,B.visible]),["Leaves","Shrubs","Foliage"].includes(B.name)&&b.push(B.material),/^(Avenue_road|Layby_road|Base_kerb|Base_pave)$/.test(B.name)&&x.push([B.material,B.material.color.clone()]))});let A={value:0};for(let B of new Set(b)){let U=B.onBeforeCompile.bind(B);B.customProgramCacheKey=()=>"haesol-seasonal31",B.onBeforeCompile=(z,H)=>{U(z,H),z.uniforms.foliageSeason=A,z.fragmentShader=`uniform float foliageSeason;
`+z.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float leafLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
       if(foliageSeason>2.5){
         diffuseColor.rgb=vec3(0.83,0.9,0.96)*min(1.0,0.25+leafLuma*1.4);
       }else if(foliageSeason>1.5){
         diffuseColor.rgb=vec3(1.0,0.35,0.065)*(0.13+leafLuma*1.65);
       }
     `)}}let M=new k,T=new k,E=new k,S=null,y=null,w=!0,C=-1/0,R="",P=-1,L=()=>h.value.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1);L();let D=t?195:78;return{get front(){return S},maps:o,attach(B){if(S=B,n.visible=!!B,w=!0,L(),!!B){n.position.set(B.x,0,B.z),n.rotation.y=B.angle;for(let[U,z]of _)U.visible=B.clear&&z;d.position.set(B.x+.286*B.u,0,B.z+.286*B.v),d.rotation.y=B.angle,d.updateMatrixWorld(!0),n.updateMatrixWorld(!0)}},update(B,U,z){let{lamps:H}=B,Y=r[B.dark>.55?2:B.warm>.5?1:0];if(s.environment!==Y&&(s.environment=Y,s.userData.skyPhoto=Y,s.userData.hours29=r,w=!0),!S)return;let X=U*2+Number(z);if(R!==X){R=X,A.value=U;for(let ne of b)ne.color.set([16777215,15005403,16777215,16777215][U]);for(let[ne,j]of x)ne.color.copy(j).multiplyScalar(z?.63:1),ne.roughness=z?.42:1,U===3&&ne.color.lerp(R_,.56);w=!0}if(Math.abs(B.hour-P)>.18&&(P=B.hour,w=!0),c.value!==H||!y){c.value=H;for(let[ne,j]of u)ne.emissiveIntensity=j==="room"?.028+H*1.02:j==="cafe"?.36+H*1.48:j==="light"?.62+H*3:.17+H*1.64}},reflect(B,U,z,H,Y){if(!S)return;let X=S;T.copy(U.position).sub(n.position);let j=T.length()<(t?3.7:6.35)+(y?.65:0);if(j!==y&&(y=j,f(j?2:0),w=!0,B.shadowMap.needsUpdate=!0),!B.setRenderTarget)return;let ie=U.getWorldDirection(M),G=E.copy(n.position);if(G.y=.58,G.sub(U.position).normalize(),!j||T.x*X.u+T.z*X.v<=.29||ie.dot(G)<.13){C!==-1/0&&(L(),C=-1/0);return}if(w||(w=H),Y-C<D||!w&&Y-C<(t?1400:510))return;C=Y,w=!1;let V=z.visible;z.visible=!1,l.forEach(me=>me.visible=!1);let J=B.shadowMap.needsUpdate;try{B.shadowMap.needsUpdate=!1,U.updateMatrixWorld(!0),d.onBeforeRender(B,s,U),h.value.copy(d.material.uniforms.textureMatrix.value).multiply(d.matrixWorld.clone().invert())}finally{z.visible=V,l.forEach(me=>me.visible=!0),B.shadowMap.needsUpdate=J}}}}var R_=new we(15003387);function Mp(s){let{tiles:e}=s,{key:t,dirs:n}=City,i=(a,c,l)=>{let u=e[t(a,c)];return u?.t===l&&u.build==null&&City.tier(u)<4},r=null,o=1/0;for(let a of Object.values(e)){if(a.t!=="shop"||a.build!=null||City.tier(a)>3)continue;let{x:c,y:l}=a;for(let[u,d]of n){let h=c-d,p=l+u;if(!i(h,p,"home")||!i(c+u,l+d,"road")||!i(h+u,p+d,"road"))continue;let g=(c-1)**2+(l-1)**2+(u===1?0:.15);if(g>=o)continue;let m=[[c+u,l+d],[h+u,p+d]].every(([f,_])=>!s.civic.line.includes(t(f,_))&&!i(f+u,_+d,"road"));o=g,r={x:(c+h)/2,z:(l+p)/2,u,v:d,angle:Math.atan2(u,d),shop:t(c,l),home:t(h,p),clear:m}}}return r}function Sp(s,e){let t=s||{x:1,z:1.5,u:1,v:0},n=(i,r,o)=>[t.x+t.u*i-t.v*r,o,t.z+t.v*i+t.u*r];return{eye:n(1.27,.06,.248),target:n(.3,-.45,.194),fov:e?60:46}}var{sin:rn,cos:pn,PI:ta,atan2:ol,hypot:Ep,min:I_,max:cl,abs:Ah}=Math,xs=k,Eh=-.154,Tp=.04,In=(s,e,t)=>new xs(s,e,t);function ea(){let s=[];function e(c,l){let u=c.index?c.toNonIndexed():c;u.deleteAttribute("uv"),u.attributes.normal||u.computeVertexNormals();let d=new we(l),h=new Float32Array(u.attributes.position.count*3);for(let p=0;p<h.length;p+=3)d.toArray(h,p);u.setAttribute("color",new wt(h,3)),s.push(u)}function t(c,l,u){let d=new xt;d.setAttribute("position",new it(c.flat(),3)),d.setIndex(l),e(d,u)}function n(c,l,u,d,h){t([c,l,u,d],[0,1,2,0,2,3],h)}function i(c,l,u,d,h,p,g,v=0){e(new hn(d,h,p).rotateZ(v).translate(c,l,u),g)}function r(c,l,u,d,h,p,g,v=0){e(new Cn(1,16,10).scale(d,h,p).rotateZ(v).translate(c,l,u),g)}function o(c,l,u,d,h=u){let p=In(...c),g=In(...l),v=g.clone().sub(p),m=p.add(g).multiplyScalar(.5),f=new Wt(h,u,v.length(),8);f.applyQuaternion(new un().setFromUnitVectors(In(0,1,0),v.normalize())),e(f.translate(m.x,m.y,m.z),d)}function a(){let c=er(s);for(let l of s)l.dispose();return c}return{add:e,panel:n,box:i,ball:r,rod:o,finish:a}}var qn=16053225,al=1257282,wp=1471096,Qo=1384742,ji=10069674,Ap=11632985;function P_(){let s=ea(),e=ea(),t=ea(),{panel:n,box:i,rod:r,ball:o}=s,a=[[-5.62,1.58,1.01],[-4.7,1.76,1.02],[-3.2,1.86,1.03],[-1,1.92,1.07],[1.3,1.91,1.11],[2.6,1.79,1.18],[3.73,1.56,1.29],[4.72,1.21,1.43],[5.48,.78,1.56],[6.08,.33,1.68],[6.43,.014,1.75]],c=([l,u,d],h)=>[[l-cl(0,l-3)*.39,-.75,0],[l-cl(0,l-3)*.23,-.13,u*.76*h],[l-cl(0,l-3)*.15,.12,u*.857*h],[l-.22,.29,u*.94*h],[l-.075,d-.31,u*.99*h],[l,d-.19,u*h],[l,d-.135,u*1.009*h],[l,d,u*h],[l,d,u*.91*h],[l,d-.033,0]];for(let l of[-1,1]){let u=[Qo,al,2197387,al,qn,Qo,qn,ji,Ap];for(let h=1;h<a.length;h++){let p=c(a[h-1],l),g=c(a[h],l);if(u.forEach((v,m)=>n(p[m],p[m+1],g[m+1],g[m],v)),h>=5){let v=m=>[m[0],m[1]+.68,m[2]];r(p[8],v(p[8]),.027,ji),r(v(p[8]),v(g[8]),.032,qn),r([p[8][0],p[8][1]+.32,p[8][2]],[g[8][0],g[8][1]+.32,g[8][2]],.018,ji)}}for(let h of[0,a.length-1]){let p=c(a[h],l);for(let g=0;g<8;g++)n(p[g],p[g+1],[p[g+1][0],p[g+1][1],0],[p[g][0],p[g][1],0],al)}for(let h=0;h<4;h++)o(-2.38+h*1.08,.655,l*1.845,.232,.111,.058,Qo);let d=l*1.38;n([-3.57,1.47,d],[2.9,1.47,d],[2.14,2.78,d*.9],[-3.38,2.78,d*.9],Qo);for(let h=0;h<6;h++){let p=-3.49+1.055*h,g=(v,m)=>[v,m,l*(1.41-(m-1.47)*.106)];e.panel(g(p,1.6),g(p+.957,1.6),g(p+.957-(h===5?.575:.024),2.67),g(p+.085,2.67),h%3?3364452:2375504),r(g(p,1.5),g(p+.074,2.77),.024,ji)}i(-.35,1.39,d,6.57,.26,.104,qn),i(-.35,1.41,d+l*.06,6.61,.091,.035,wp),i(-.52,2.825,l*1.476,7.07,.077,.06,wp);for(let h=0;h<4;h++){let p=-5.41+.59*h;r([p,1.027,d*1.105],[p,1.86,d*1.105],.034,ji)}r([-5.42,1.85,d*1.105],[-3.49,1.85,d*1.105],.039,qn);for(let h=0;h<2;h++)i(-4.94+.82*h,1.31,l*1.13,.72,.47,.59,13158071);s.add(new Mn(.308,.075,8,28).translate(-2.58,1.65,l*1.47),15226658);for(let h=0;h<4;h++)i(-2.58+pn(h*ta/2)*.308,1.65+rn(h*ta/2)*.308,l*1.472,.14,.175,.16,qn);t.ball(1.66,3.02,l*1.335,.09,.065,.071,l>0?3337394:16725029),r([-1.28,2.92,d*.42],[-.97,3.91,d*.33],.059,qn),r([-.71,2.92,d*.42],[-.97,3.91,d*.33],.045,ji),r([-.98,3.91,d*.33],[-.98,3.91,0],.046,ji),r([-2.33,2.91,d*.73],[-2.7,4.58,d*.73],.024,al,.011);for(let h of[-3.5,1.38])r([h,1.22,l*1.57],[h-.12,.45,l*1.95],.018,ji),o(h-.13,.56,l*1.94,.104,.324,.113,14672863,-.12)}i(-.355,1.205,0,6.49,.559,2.77,qn),i(-.51,2.846,0,7.064,.165,2.964,qn),i(-3.477,2.12,0,.14,1.32,2.58,Qo,-.14);for(let l of[-.83,0,.83])e.box(-3.58,2.113,l,.083,1.067,.74,3165272,-.14);for(let l of[-.68,.68])e.panel([2.965,1.48,l-.647],[2.965,1.48,l+.647],[2.15,2.774,l+.555],[2.15,2.774,l-.555],2638935);for(let l of[-1.36,0,1.36])r([2.97,1.474,l],[2.14,2.784,l*.915],.057,qn);for(let l=-5;l<=5;l++)i(-4.78,1.015,l*.239,1.6,.016,.014,6308658);i(-5.72,.36,0,.72,.17,2.67,Ap);for(let l of[-.64,.64]){i(-1.18,2.973,l,2.61,.081,1.122,2111299);for(let u=-4;u<=4;u++)i(-1.18+u*.29,3.018,l,.011,.009,1.117,8426138)}return i(3.575,1.312,0,1.09,.113,1.41,qn,.127),e.box(3.58,1.379,0,.901,.027,1.22,3495782,.127),r([1.1,2.93,0],[1.1,3.19,0],.324,qn),r([-.98,3.91,0],[-1.172,4.53,0],.062,ji),r([-.98,3.95,0],[-.98,4.09,0],.26,qn),t.ball(-1.176,4.55,0,.076,.095,.076,16773837),t.box(-3.712,2.783,0,.074,.041,1.67,16766360),[s.finish(),e.finish(),t.finish()]}function L_(){let s=ea(),{ball:e,rod:t,panel:n}=s,i=[[-.291,.022,.002,.003],[-.225,.018,.019,.027],[-.161,.009,.037,.047],[-.091,.003,.062,.066],[-.019,0,.079,.077],[.036,0,.079,.078],[.083,.003,.071,.069],[.114,.023,.056,.058],[.142,.045,.052,.051],[.168,.061,.056,.054],[.194,.067,.058,.056],[.22,.067,.052,.048],[.238,.063,.034,.035],[.251,.054,.019,.021],[.254,.052,.005,.009]],r=24,o=[],a=[],c=[],l=new we;for(let[d,[h,p,g,v]]of i.entries())for(let m=0;m<r;m++){let f=m*2*ta/r,_=pn(f);o.push(h,p+g*_,v*rn(f));let b=h<.093&&_>.32;if(l.set(b?10793149:16250607).multiplyScalar(.94+.09*_+.019*rn(17*m+d*3)),c.push(l.r,l.g,l.b),d){let x=r*d+m,A=r*d+(m+1)%r;a.push(x-r,A-r,x,A-r,A,x)}}let u=new xt;u.setAttribute("position",new it(o,3)),u.setIndex(a),u.computeVertexNormals(),u.setAttribute("color",new it(c,3)),t([.225,.056,0],[.328,.054,0],.016,15706672,.0095),t([.329,.054,0],[.347,.039,0],.0106,13732398,.0025),t([.232,.041,0],[.337,.043,0],.008,13207076,.004),e(.31,.041,0,.011,.006,.009,12335904);for(let d of[-1,1])e(.207,.074,d*.052,.009,.008,.004,12943410),e(.207,.074,d*.054,.0075,.0075,.004,1906966),e(.21,.077,d*.057,.0019,.0019,.0012,16777215),e(.267,.059,d*.013,.005,.0017,.0016,6306086),t([-.072,-.041,.024*d],[-.206,-.028,.033*d],.006,12153397,.0035);for(let d=-5;d<=5;d++){let h=d*.016,p=.036-.012*Ah(d/5);n([-.13,.02,0],[-.298,p-.008,h-.021],[-.344+.0023*Ah(d),p,h],[-.302,p,h+.02],d%2?15986917:14672607)}return er([u.toNonIndexed(),s.finish()])}function D_(s,e){let t=ea();for(let h of[-1,1]){let p=[[.027,.077,-.125,.017],[.083,.098,-.131,.041],[.153,.103,-.136,.059],[.237,.079,-.131,.071],[.312,.055,-.123,.061],[.375,.05,-.11,.049],[.439,.051,-.094,.031],[.51,.029,-.101,.013],[.59,-.008,-.106,-.004],[.673,-.076,-.116,-.014],[.721,-.126,-.151,-.024]],g=([v,m,f,_],b)=>[m+(f-m)*b,_+.014*rn(ta*b),h*v];for(let v=1;v<p.length;v++){let m=p[v-1],f=p[v];for(let _=0;_<5;_++){let b=v>=10?3159616:_===4?14344421:v===9?6713985:10200754;t.panel(g(m,_/5),g(f,_/5),g(f,(_+1)/5),g(m,(_+1)/5),b)}}for(let v=0;v<24;v++){let m=v/23,f=.085+.581*m,_=p.findIndex(z=>z[0]>=f),b=p[_-1],x=(f-b[0])/(p[_][0]-b[0]),A=b.map((z,H)=>z+x*(p[_][H]-z)),M=A[2],T=A[3],E=Xn.smoothstep(m,.61,1),S=M-.065-.026*E,y=T-.014-.012*E,w=f+.131*E,C=m>.76?v%2?2502718:2106672:v%3?15198438:13553617,R=[M+.049,T+.002,h*f],P=[M+.005,T+.001,h*(f-.024)],L=[M+.006,T+.002,h*(f+.024)],D=[S+.013,y+.003,h*(w-.016)],B=[S+.017,y+.003,h*(w+.016)],U=[S,y,h*w];t.panel(R,P,D,U,C),t.panel(R,U,B,L,C),v>18&&t.panel([S+.025,y+.005,h*(w-.004)],D,U,B,16119016)}}let n=t.finish(),i=n.attributes.position.array,r=n.attributes.color.array,o=new xt,a=new Float32Array(s*i.length),c=new Float32Array(a.length);for(let h=0;h<s;h++)c.set(r,h*r.length);let l=new wt(a,3).setUsage(Wn);o.setAttribute("position",l),o.setAttribute("color",new wt(c,3));let u=new lt(o,new $e({vertexColors:!0,side:At,roughness:.84}));u.frustumCulled=!1,u.name="GullWings27",e.add(u);function d(h,p,g){let v=17.2*p+h*2.94+.36*rn(2.2*p+h),m=Xn.smoothstep(rn(1.33*p+h*3.61)+.33*pn(.51*p+h),.04,.68),f=.07+.054*pn(p*1.91+h)+m*.687*rn(v),_=.025+m*(.913*rn(v-.85)-.108),b=.394*pn(f),x=.394*rn(f),A=g.elements;for(let M=0;M<i.length;M+=3){let T=M+h*i.length,E=Ah(i[M+2]),S=cl(0,E-.394),y=i[M]-.08*m*S*(1+pn(v)),w=i[M+1]+(S?x+rn(_)*S:rn(f)*E),C=Math.sign(i[M+2])*(S?b+pn(_)*S:E*pn(f));a[T]=y*A[0]+w*A[4]+C*A[8]+A[12],a[T+1]=y*A[1]+w*A[5]+C*A[9]+A[13],a[T+2]=y*A[2]+w*A[6]+C*A[10]+A[14]}}return{pose:d,finish(){l.needsUpdate=!0,o.computeVertexNormals()}}}var Ch=new pi([In(7.27,0,4.85),In(7.31,0,3.27),In(7.72,0,2.34),In(8.12,0,2.84),In(8.5,0,4.4),In(9.34,0,5.87),In(10.46,0,7.91),In(10.65,0,9.75),In(9.11,0,10.68),In(7.36,0,9.68),In(7.27,0,7.74)],!0);Ch.arcLengthDivisions=600;var U_=Ch.getLength(),N_=.292,Cp=(s,e)=>Ch.getPointAt(s-Math.floor(s),e);function jr(s,e){return Cp(s*N_/U_,e)}function F_(s){for(let e=0;e<256;e++){Cp(e/256,Th);let t=Math.round(Th.x),n=Math.round(Th.z);if(s.tiles[City.key(t,n)]||City.land(t,n))return!0}return!1}var Th=In(0,0,0);function wh(s,e,t){let n=.088+.045*s;return jr(e-1.6-s*.69,t),t.x+=n*rn(e*.86+s*2.18)+.038*pn(e*1.72+s),t.z+=n*pn(e*.78+s*.68),t.y=Eh+.264+.042*s+.087*rn(e*.649+2.77*s)+.055*pn(e*1.11+s),t}function O_(s,e,t){let n=t?34:65,i=new Float32Array((n+1)*9),r=[],o=[];for(let g=0;g<=n;g++)for(let v=0;v<3;v++){if(r.push(v-1,g/n),v===2||g===n)continue;let m=g*3+v;o.push(m,m+3,m+1,m+1,m+3,m+4)}let a=new xt,c=new wt(i,3).setUsage(Wn);a.setIndex(o),a.setAttribute("uv",new it(r,2)),a.setAttribute("position",c);let l={t:{value:0},light:{value:1},noiseMap:{value:e}},u=new Zt({uniforms:l,transparent:!0,depthWrite:!1,side:At,vertexShader:`varying vec2 wakeUV;
   void main(){wakeUV=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 wakeUV;uniform sampler2D noiseMap;uniform float t,light;
   void main(){
     float x=wakeUV.x,d=wakeUV.y;
     vec2 p=vec2(x*(.12+d*.36),d*2.7-t*.21);
     vec3 n=texture2D(noiseMap,p).rgb;
     vec3 f=texture2D(noiseMap,p*vec2(2.72,4.9)-vec2(.0,t*.21)).rgb;
     float rag=(n.x-.5)*.29+(n.y-.5)*.145+(f.y-.5)*.29;
     float side=abs(x)+rag;
     float wash=exp(-pow(abs(side-.69)*7.5,2.))*(1.-.7*d);
     float air=(1.-smoothstep(.02,.57,side))*smoothstep(.126,.24,d)*(1.-smoothstep(.22,.94,d));
     float foam=(wash+air)*smoothstep(.17,.69,.52*n.r+.26*n.g+.22*f.b);
     float mask=smoothstep(.00,.088,d)*(1.-smoothstep(.39,1.,d))*(1.-smoothstep(.73,1.,abs(x)));
     vec3 c=mix(vec3(.172,.466,.52),vec3(.95,.98,.96),smoothstep(.083,.51,foam))*light;
     gl_FragColor=vec4(c,mask*min(.83,.12+foam*.97));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),d=new lt(a,u);d.name="CurvedWake27",d.frustumCulled=!1,d.renderOrder=1,s.add(d);let h=new xs,p=new xs;return function(g,v,m){if(d.visible=v,!!v){l.t.value=g,l.light.value=.84-m*.66;for(let f=0;f<=n;f++){let _=f/n,b=g+.69-6.96*_;jr(b,h),jr(b+.1,p);let x=p.x-h.x,A=p.z-h.z,M=(.023+.098*I_(1,_*6.5)+_*.419)/Ep(x,A);for(let T=-1;T<=1;T++){let E=(f*3+T+1)*3;i[E]=h.x-T*M*A,i[E+1]=Eh+.003,i[E+2]=h.z+T*M*x}}c.needsUpdate=!0}}}function Rp(s,e,t){let n=new Nt;n.name="HaesolBay27",s.add(n);let i=new $e({vertexColors:!0,side:At,roughness:.35,metalness:.18}),r=new $e({vertexColors:!0,side:At,roughness:.105,metalness:.51,envMapIntensity:1.65}),o={value:0};r.onBeforeCompile=x=>{x.uniforms.cabin27=o,x.vertexShader=`varying vec3 coord27;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     coord27=position;`),x.fragmentShader=`uniform float cabin27;varying vec3 coord27;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float stripe27=1.-smoothstep(.026,.082,abs(coord27.y-2.48));
     float light27=.6+.4*sin(floor((coord27.x+.33)*.972)*2.52);
     totalEmissiveRadiance+=vec3(.064,.126,.168)*(.27+.61*smoothstep(1.49,2.78,coord27.y))*(1.-cabin27);
     totalEmissiveRadiance+=vec3(1.,.57,.27)*(.06+.13*smoothstep(1.63,2.41,coord27.y)+.64*stripe27)*light27*cabin27;
   `)};let a=new vt({vertexColors:!0,side:At}),c=P_().map((x,A)=>{let M=new Mt(x,[i,r,a][A],3);return M.name=["Launch27","Pilothouse27","NavLights27"][A],M.frustumCulled=!1,M.receiveShadow=A<2,n.add(M),M}),l=e?5:9,u=new Mt(L_(),new $e({vertexColors:!0,roughness:.88,side:At}),l);u.name="Gulls27",u.frustumCulled=!1,n.add(u);let d=D_(l,n),h=O_(n,t,e),p=new mt,g=new xs,v=new xs,m=new xs,f={boat:new xs,gull:new xs,closed:!1,docked:!1};function _(x){f.closed=F_(x),f.docked=!x.blank&&!x.tiles["5,3"]&&!x.tiles["6,3"]}function b(x,A,M,T){if(n.visible=!M,!n.visible)return;let E=A?1.72:1,S=(w,C,R,P,L,D)=>{let B=3.17*x-.92*C-1.13*R,U=2.57*x+.72*C-1.65*R;p.position.set(C,Eh+E*(.0034*rn(B)+.0027*rn(U)),R);let z=-.017*pn(B)+.019*pn(U),H=-.022*pn(B)-.033*pn(U),Y=(z*pn(P)-H*rn(P))*E,X=-(z*rn(P)+H*pn(P))*E+D;p.rotation.set(X,P,Y+.012,"YXZ"),p.scale.setScalar(L*Tp),p.updateMatrix();for(let ne of c)ne.setMatrixAt(w,p.matrix)},y=0;if(f.closed)f.boat.set(5.62,-.08,3);else{jr(x,m),jr(x-.14,g),jr(x+.14,v);let w=-ol(v.z-g.z,v.x-g.x),C=(v.z-m.z)*(m.x-g.x)-(v.x-m.x)*(m.z-g.z);S(y++,m.x,m.z,w,1,Xn.clamp(C*220,-.065,.065)),f.boat.copy(p.position),f.boat.y+=.088}f.docked&&(S(y++,5.64,2.875,ta,.72,0),S(y++,5.63,3.119,0,.81,0));for(let w of c)w.count=y,w.instanceMatrix.needsUpdate=!0;a.color.setScalar(.54+T*3.6),o.value=T,h(x,!f.closed,T);for(let w=0;w<l;w++){wh(w,x,m),wh(w,x-.146,g),wh(w,x+.146,v);let C=m.x-g.x,R=m.z-g.z,P=v.x-m.x,L=v.z-m.z,D=ol(C*L-R*P,C*P+R*L);p.position.copy(m),w||f.gull.copy(m);let B=-ol(R+L,C+P),U=ol(v.y-g.y,Ep(C+P,R+L));p.rotation.set(Xn.clamp(-D*2.16,-.58,.58),B,U*.58,"YXZ"),p.scale.setScalar(Tp*(1.01+.045*rn(w*4.1))),p.updateMatrix(),u.setMatrixAt(w,p.matrix),d.pose(w,x,p.matrix)}u.instanceMatrix.needsUpdate=!0,d.finish()}return{reset:_,draw:b,target:f}}function Ip(s,e,t,n){function i(a,c,l,u,d,h,p,g="box"){n(g,s+(t?l:a),c,e+(t?a:l),t?h:u,d,t?u:h,p)}let r=556178,o=2439229;i(0,.047,.399,.485,.046,.176,12241355,"slab"),i(.041,.074,.4,.337,.025,.122,o);for(let a=0;a<8;a++)i(.193-a*.032,.087-a*.003,.401,.024,.008,.108,10595757);for(let a of[-1,1]){let c=.4+a*.076;i(-.043,.146,c,.356,.148,.009,8232620,"glass"),i(-.043,.151,c,.362,.009,.012,r);for(let l of[-1,0,1])i(-.046+l*.172,.141,c,.014,.176,.014,o)}i(-.034,.237,.402,.414,.021,.189,r),i(-.032,.251,.403,.364,.009,.135,10468546,"glass");for(let a=-1;a<=1;a++)i(-.038+a*.12,.257,.4,.009,.008,.179,15068910);i(.188,.163,.457,.012,.207,.012,o),i(.188,.273,.457,.091,.095,.025,549262);for(let a of[-1,1]){let c=.457+a*.015;i(.188,.281,c,.051,.042,.007,15794175,"lamp"),i(.188,.285,c+a*.005,.039,.017,.005,r),i(.188,.25,c,.059,.009,.007,15794175,"lamp")}}function Pp({scene:s,boxG:e,mobile:t,grain:n}){let i=new mt,r=new we;function o(b,x,A=0,M=e){let T=new Mt(M,x,b);T.count=0,T.frustumCulled=!1,T.instanceMatrix.setUsage(Wn),T.renderOrder=A,s.add(T);function E(S,y,w,C,R,P,L,D=0,B=0,U=0){T.count>=b||(i.position.set(S,y,w),i.rotation.set(U,D,B,"YXZ"),i.scale.set(C,R,P),i.updateMatrix(),T.setMatrixAt(T.count,i.matrix),T.setColorAt(T.count++,r.set(L)))}return{node:T,add:E,begin(){T.count=0},end(){T.visible=T.count>0,T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0)}}}let a=new vt({depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),c=o(120,a,8),l=o(80,a,9,new Wt(.5,.5,1,24)),u=o(16,a,10),d=Rp(s,t,n),h=o(260,new $e({color:11591412,roughness:.13,metalness:.22,transparent:!0,opacity:.8,depthWrite:!1})),p=new xt,g=new Float32Array((t?850:2050)*3);for(let b=0;b<g.length;b+=3)g[b]=City.hash(351,b)*15-7.5,g[b+1]=City.hash(101,b)*6,g[b+2]=City.hash(78,b)*15-7.5;p.setAttribute("position",new wt(g,3));let v=new Bs(p,new fs({color:16055295,size:.035,transparent:!0,opacity:.91,depthWrite:!1}));v.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 f27=gl_PointCoord.xy-.5;
      f27=mat2(.798,.602,-.602,.798)*f27;
      diffuseColor.a*=1.-smoothstep(.16,.47,length(f27*vec2(1.54,.93)));
    `)},v.frustumCulled=!1,s.add(v);let m=[];function f(b,x){d.reset(b),c.begin(),l.begin(),h.begin(),m=[];let A=new Set(City.transfers(b));City.linesOf(b).forEach((M,T)=>{let E=T?x.traffic.active2:x.traffic.active1,S=E?T?16752686:50925:10005691,y=T*.012,w=[],C=0;for(let R=0;R<M.length;R++){let[P,L]=City.xy(M[R]),D=A.has(M[R]);if(T&&D||(l.add(P,.17+y,L,D?.5:.402,.022,D?.5:.402,T?4860424:537419),l.add(P,.19+y,L,D?.41:.323,.022,D?.41:.323,16449535)),l.add(P,.21+y+(T&&D?.012:0),L,T&&D?.13:D?.27:.186,.022,T&&D?.13:D?.27:.186,x.roads.has(M[R])?S:15746382),!R)continue;let[B,U]=City.xy(M[R-1]),z=Math.hypot(P-B,L-U),H=-Math.atan2(L-U,P-B),Y=(X,ne)=>c.add((B+P)/2,.143+y,(U+L)/2,z,.019,X,ne,H);Y(.175,T?4860424:473166),Y(.108,S),w.push({x:B,z:U,dx:P-B,dz:L-U,length:z,angle:H,duration:1+z*.68}),C+=1+z*.68}E&&C&&m.push({track:w,lineTime:C,color:T?6042118:931149})});for(let M of x.traffic.flooded){let[T,E]=City.xy(M);h.add(T,.046,E,.96,.018,.96,4421525)}if(x.hazard?.active&&x.hazard.kind==="snow"&&!x.hazard.ready)for(let M of x.roads){let[T,E]=City.xy(M),S=x.roads.has(City.key(T,E+1));for(let y of[-1,1])h.add(T+(S?.267*y:0),.048,E+(S?0:.267*y),S?.118:.943,.036,S?.943:.118,16318463)}l.end(),c.end(),h.end()}function _(b,x,A,M,T,E,S,y,w,C){let R=!w&&x.hazard?.active?x.hazard.kind:"";if(c.node.visible=A&&c.node.count>0,l.node.visible=A&&l.node.count>0,u.begin(),A)for(let{track:P,lineTime:L,color:D}of m){let B=M%(L*2);B>L&&(B=2*L-B);for(let U of P){if(B>U.duration){B-=U.duration;continue}let z=City.clamp((B-.5)/(U.duration-1),0,1),H=z*z*(3-2*z);for(let Y=-1;Y<=1;Y++){let X=City.clamp(H+.19*Y/U.length,0,1),ne=U.x+U.dx*X,j=U.z+U.dz*X;u.add(ne,.25,j,.18,.044,.123,D,U.angle),u.add(ne,.28,j,.146,.03,.084,16777215,U.angle)}break}}if(u.end(),v.visible=!y&&S!==1,v.visible&&(v.material.color.set(S===0?16763358:S===2?16094011:16055295),v.material.size=R==="snow"?.025:S===3?.012:.009,p.setDrawRange(0,Math.floor(g.length/3*(R==="snow"?1:S===3?.48:.18)))),v.visible){v.position.set(E.x,0,E.z);for(let P=0;P<g.length;P+=3)g[P+1]-=T*.69,g[P+1]<0&&(g[P+1]+=6),g[P]+=T*.163,g[P]>7.5&&(g[P]-=15);p.attributes.position.needsUpdate=!0}d.draw(M,y,R==="storm"||R==="snow",C)}return{render:_,rebuild:f,target:d.target}}function Dp({scene:s,sun:e,sky:t,bounce:n,fog:i,palette:r,lamps:o,grain:a,mobile:c}){let l={day29:{value:null},sunset29:{value:null},night29:{value:null},photoEnv:{value:null},captureC:{value:0},dusk:{value:0},dark:{value:0},wet:{value:0},sunDir:{value:new k},clock:{value:0},clouds:{value:a}},u=new lt(new Cn(60,32,20),new Zt({side:dn,depthWrite:!1,depthTest:!0,uniforms:l,vertexShader:`varying vec3 direction;
   void main(){
     direction=position;
     vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
     gl_Position=p.xyww;
   }`,fragmentShader:`uniform sampler2D clouds,day29,sunset29,night29;uniform float captureC;
   uniform float dusk,dark,wet,clock;
   uniform vec3 sunDir;
   varying vec3 direction;
   void main(){
     vec3 dir=normalize(direction);float up=max(.0,dir.y);
     vec3 horizon=mix(mix(vec3(.66,.795,.89),vec3(1.39,.42,.133),dusk),vec3(.041,.079,.15),dark);
     vec3 top=mix(mix(vec3(.082,.236,.487),vec3(.143,.193,.336),dusk),vec3(.003,.008,.029),dark);
     vec3 radiance=mix(horizon,top,pow(up,.49));
     float peak25=max(0.,dot(dir,sunDir));
     radiance+=vec3(.56,.283,.112)*pow(peak25,4.)*dusk*(1.-dark);
     vec2 p=dir.xz/(up+.08)*.083+vec2(clock*.00069,.016);
     float cumulus=texture2D(clouds,p).r*.6+texture2D(clouds,p*2.1).r*.27+texture2D(clouds,p*4.7).r*.13;
     float detail25=texture2D(clouds,p*6.2+vec2(clock*.001,0.)).r;
     float wisps27=texture2D(clouds,p*vec2(3.32,9.17)+vec2(.003*clock,.12)).r;
     cumulus+=(wisps27-.50)*.136;
     float cloud=smoothstep(.475-.092*wet,.61-.063*wet,cumulus+.21*(detail25-.5))*smoothstep(.0,.135,up);
     float angle=max(.0,dot(dir,sunDir));
     vec3 beam=mix(vec3(1.,.96,.82),vec3(1.,.565,.187),dusk);
     radiance+=beam*(pow(angle,15.)*.28+pow(angle,460.)*1.8+smoothstep(.99978,.99991,angle)*4.5)*(1.-dark);
     vec2 grid=vec2(atan(dir.z,dir.x),asin(clamp(dir.y,-1.,1.)))*153.;
     float seed=fract(sin(dot(floor(grid),vec2(73.69,27.43)))*31819.133);
     radiance+=vec3(.55,.72,1.)*step(.979,seed)*(1.-smoothstep(.04,.172,length(fract(grid)-.5)))*dark*smoothstep(.025,.24,up);
     float moon=max(.0,dot(dir,normalize(vec3(-.65,.255,-.73))));
     radiance+=vec3(.72,.855,1.)*dark*(smoothstep(.99969,.99986,moon)*1.8+.164*pow(moon,280.));
     vec3 cloudLight=mix(mix(vec3(.91,.93,.97),vec3(1.12,.555,.341),dusk),vec3(.055,.083,.137),dark);
     radiance=mix(radiance,cloudLight*(.36+.83*cumulus+.24*detail25),cloud*.89);
     radiance=mix(radiance,vec3(.31,.385,.46)*(1.-.87*dark),wet*.81);
     if(captureC>.5){
       vec2 uvSky=vec2(atan(dir.z,dir.x)*.15915494+.5,asin(clamp(dir.y,-1.,1.))*.3183099+.5);
       float clearHorizon=min(.999,uvSky.y+.188*(1.-smoothstep(.56,.91,uvSky.y)));
       vec2 trimmed=vec2(uvSky.x,clearHorizon);
       vec3 hd=texture2D(day29,uvSky).rgb*max(0.,1.-dark-dusk)+texture2D(sunset29,trimmed).rgb*dusk+texture2D(night29,trimmed).rgb*dark;
       hd*=mix(vec3(.96,1.04,1.18),vec3(.055,.072,.106),dark);
       hd*=mix(vec3(1.),vec3(1.17,.69,.42),dusk);
       radiance=mix(radiance,hd,(.94-.42*dusk-.42*dark)*smoothstep(.0,.136,up)*(1.-.89*wet));
     }
     gl_FragColor=vec4(radiance,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}));u.frustumCulled=!1,u.renderOrder=-100,s.add(u),s.background=null;let d=new we,h=new we,p=new we,g=(m,f,_,b,x)=>m.copy(d.set(f)).multiplyScalar(x.day).add(h.set(_).multiplyScalar(x.warm)).add(p.set(b).multiplyScalar(x.dark)),v="";return function(f,_,b,x){let{day:A,warm:M,dark:T,hour:E}=f,S=(E-12)*Math.PI/12;l.dusk.value=M,l.dark.value=T,l.clock.value=x,l.wet.value=+b,l.sunDir.value.set(-Math.sin(S),Math.max(.317,Math.cos(S)*.99+.16),-.46-.37*M).normalize(),g(e.color,16772821,16753498,11258623,f),e.intensity=(3.87*A+4.36*M+.64*T)*(b?.26:1),g(t.color,13493503,11388651,11324148,f),g(t.groundColor,10063995,10514267,6518677,f),t.intensity=(1.08*A+.93*M+.72*T)*(b?1.23:1),n.intensity=.28*A+.17*M+.111*T,g(i.color,11388376,14330256,1715785,f),i.density=.0143+.0035*M+.012*T+.025*b,b&&i.color.lerp(d.set(T>.8?2570579:9149607),.48),s.environmentIntensity=(.48*A+.305*M+.082*T)*(b?.64:1),o.color.set(13161697).lerp(h.set(16764546),f.lamps).multiplyScalar(.34+f.lamps*2.86),r.evening.value=f.lamps;let y=s.userData.skyPhoto;if(l.captureC.value=y?1:0,l.photoEnv.value=y||null,y){let P=s.userData.hours29;l.day29.value=P[0],l.sunset29.value=P[1],l.night29.value=P[2];let L=Math.max(-1,Math.min(1,(E-12)/1.5)),D=e.shadow.camera.right<5;l.sunDir.value.set(L*(D?.42:-.95+.1*M),(D?1.02:.8)-.53*M,D?.86:.42+.1*M).lerp(Lp,T).normalize(),e.intensity=(4.55*A+3.55*M+.54*T)*(b?.26:1),t.intensity=(.56*A+.45*M+.58*T)*(b?1.23:1),s.environmentIntensity=(.5*A+.33*M+.079*T)*(b?.64:1),i.density=.0088+.0062*M+.0142*T+.03*b}let w=c?4:10,C=(y?"C":"base")+Math.floor(E*w)+","+Math.round(_.x/2)+","+Math.round(_.z/2)+e.shadow.camera.right*100;if(v===C)return!1;v=C;let R=(Math.floor(E*w)/w-12)*Math.PI/12;return e.target.position.copy(_),e.position.set(-Math.sin(R),Math.max(.317,Math.cos(R)*.99+.16),-.46-.37*M).lerp(Lp,T).normalize().multiplyScalar(18).add(_),y&&e.position.copy(l.sunDir.value).multiplyScalar(18).add(_),!0}}var Lp=new k(-.65,.32,-.73);var na=[[1,0],[0,1],[-1,0],[0,-1]],vs=(s,e)=>s+","+e;function ll(s,e,t){let n=(s+(e*7+t*3)%8+16)%16;return n<4.1?0:n<5.6?-1:n<9.7?1:n<11.2?-1:2}function ul(s){let{x:e,z:t,from:n,to:i,p:r}=s,[o,a]=na[n],[c,l]=na[i],u=.116;if(n===i)return[e+(r-.5)*o-u*a,t+(r-.5)*a+u*o,o,a];if((n+2)%4===i){let _=Math.PI*r,b=Math.cos(_),x=Math.sin(_);return[e+o*(-.5+.54*x)-a*u*b,t+a*(-.5+.54*x)+o*u*b,.54*b*o+u*x*a,.54*b*a-u*x*o]}let d=-.5*o-u*a,h=-.5*a+u*o,p=.5*c-u*l,g=.5*l+u*c,v=o?p:d,m=o?h:g,f=1-r;return[e+f*f*d+2*f*r*v+r*r*p,t+f*f*h+2*f*r*m+r*r*g,f*(v-d)+r*(p-v),f*(m-h)+r*(g-m)]}function Up(s,e){let t=new Map,n=new Set,i=[],r=[],o=[],a="",c=0,l=new Map,u=new Set;function d(m){l=m.traffic?.loads||new Map,u=m.traffic?.flooded||new Set}function h(m){d(m);let f=m.traffic?.active?Math.min(1,m.traffic.riders/Math.max(1,m.traffic.demand)):0,_=[...m.roads].join("|")+"#"+Math.round(f*5);if(_===a)return;a=_,n.clear(),i=[],r=[],o=[],t=new Map;let b=e?64:118;for(let x of m.roads){let[A,M]=x.split(",").map(Number),T=[0,1,2,3].filter(C=>m.roads.has(vs(A+na[C][0],M+na[C][1])));if(!T.length)continue;let E=T.length>=3,S={x:A,z:M,exit:T,junction:E,k:x};if(t.set(x,S),E&&o.push(S),T.length===2&&T[0]+2===T[1]&&r.length<(e?72:190)){let C=T[0],R=s(A,M,36)<(e?.55:.82)?2:1;for(let P=0;P<R;P++)r.push({x:A,z:M,axis:C,side:P===0?1:-1,phase:s(A,M,23+P),speed:.054+s(A,M,35+P)*.037})}if(E||i.length>=b||s(A,M,75)>(.44+.0045*(l.get(x)||0))*(1-.76*f))continue;let y=T[Math.floor(T.length*s(A,M,21))],w=T.find(C=>C!==y)??y;i.push({x:A,z:M,from:(w+2)%4,to:y,p:.12+s(A,M,77)*.69,bus:s(A,M,53)<.16,v:0,pace:.419+s(A,M,183)*.347,seq:0,brake:!1})}for(let x of o.slice(0,e?16:34)){let A=x.exit[Math.floor(s(x.x,x.z,24)*x.exit.length)];r.push({x:x.x,z:x.z,cross:!0,axis:(A+1)%2,side:A<2?1:-1,phase:s(x.x,x.z,17),reverse:!1})}}function p(m,f){return n.has(vs(m,f))?-1:ll(c,m,f)}function g(m,f=1){for(let _=m;_>1e-8;){let b=Math.min(.05,_);_-=b,c+=b;let x=new Map;for(let A of i){let M=vs(A.x,A.z);x.has(M)||x.set(M,[]),x.get(M).push(A)}for(let A of i){let[M,T]=na[A.to],E=A.x+M,S=A.z+T,y=vs(E,S),w=t.get(y);if(!w)continue;let C=1/0;w.junction&&ll(c,E,S)!==A.to%2&&(C=1-A.p-(A.bus?.116:.047));let P=x.get(y)||[];for(let j of P)if(w.junction||j.from===A.to){let ie=w.junction?1-A.p-.032:1-A.p+j.p-(A.bus||j.bus?.355:.249);C=Math.min(C,ie)}for(let j of x.get(vs(A.x,A.z))||[])A!==j&&j.p>A.p&&(A.to===j.to||A.from===j.from)&&(C=Math.min(C,j.p-A.p-(A.bus||j.bus?.345:.25)));let L=t.get(vs(A.x,A.z)).junction,D=vs(A.x,A.z),B=Math.max(l.get(D)||0,(l.get(y)||0)*.66)/100,U=L?Math.max(.65,A.pace):A.pace*f*(A.from===A.to?1:.68)*(1-.69*B*B)*(u.has(D)?.42:1),z=Math.min(U,Math.sqrt(1.86*Math.max(0,C)));if(A.brake=z<A.v-.02||z<.06,A.v+=Math.max(-1.17*b,Math.min(.64*b,z-A.v)),A.p+=Math.max(0,Math.min(A.v*b,C)),A.p<1)continue;let H=vs(A.x,A.z),Y=x.get(H);Y.splice(Y.indexOf(A),1),x.has(y)||x.set(y,[]),x.get(y).push(A),A.x=E,A.z=S,A.p-=1,A.from=A.to;let X=w.exit.filter(j=>j!==(A.from+2)%4),ne=s(E,S,384+A.seq++);A.to=X.length===0?(A.from+2)%4:X.includes(A.from)&&ne<.65?A.from:X[Math.floor(s(E,S,A.seq+17)*X.length)]}for(let A of o){if(ll(c,A.x,A.z)!==2){n.delete(A.k);continue}if(!n.has(A.k)&&x.get(A.k)?.length){n.add(A.k);let M=r.find(T=>T.cross&&T.x===A.x&&T.z===A.z);M&&(M.skip=!0)}}for(let A of r)A.skip&&ll(c,A.x,A.z)!==2&&(A.skip=!1,A.reverse=!A.reverse)}}function v(m){let f,_;if(m.cross){let x=c+(m.x*7+m.z*3)%8+16,A=Math.floor(x/16)%2,M=m.skip?0:(x%16-11.45-m.phase*.27)/3.97;f=(Math.max(0,Math.min(1,M))-.5)*.628*(!!A!==m.reverse?-1:1),_=M>0&&M<1?1:0}else{let x=(m.phase+c*m.speed*.65)%2;f=(x>1?1.5-x:x-.5)*.958,_=x>1?-1:1}let b=m.side*(m.cross?.342:.302);return[m.x+(m.axis?b:f),m.z+(m.axis?f:b),_]}return{reset:h,density:d,step:g,walker:v,phase:p,get seconds(){return c},get cars(){return i},get people(){return r},get crossings(){return o}}}function Np({scene:s,boxG:e,mobile:t,solid:n,streets25:i}){let r=new mt,o=new we;function a(w,C,R){let P=new Mt(w,C,R);P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Wn),s.add(P);function L(D,B,U,z,H,Y,X,ne=0,j=0,ie=0){P.count>=R||(r.position.set(D,B,U),r.rotation.set(j,ne,ie,"YXZ"),r.scale.set(z,H,Y),r.updateMatrix(),P.setMatrixAt(P.count,r.matrix),P.setColorAt(P.count++,o.set(X)))}return{mesh:P,part:L,begin(){P.count=0},end(){P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0)}}}let c=document.createElement("canvas");c.width=c.height=96;let l=c.getContext("2d"),u=l.createRadialGradient(48,48,0,48,48,48);for(let[w,C]of[[0,1],[.13,.81],[.37,.44],[.72,.106],[1,0]])u.addColorStop(w,"rgba(255,255,255,"+C+")");l.fillStyle=u,l.fillRect(0,0,96,96);let d=new vt({map:new En(c),blending:Vo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,opacity:.58}),h=a(new Vt(1,1),d,t?655:1250),p=a(new Vt(1,1),new vt({map:d.map,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),210),g=a(e,n,t?1480:3200),v=a(new ks(.5,1,12),n,t?92:190),m=a(new Cn(.5,8,6),n,t?200:420),f=[],_=!1,b=a(e,new vt({toneMapped:!1}),650),x=[3362665,16378317,9911346,6125169,13739352,8560559,2107707,14538960],A=[],M="";function T(w){f=w.parks,_=w.houses.length>0;let C=[...w.roads].join("|");if(C!==M){M=C,A=[];for(let R of w.roads){let[P,L]=City.xy(R),D=City.dirs.reduce((U,[z,H],Y)=>U+(w.roads.has(City.key(P+z,L+H))?1<<Y:0),0);if(!City.land(P,L)){A.push([P,L,D===10,.285,6406097]);continue}if(D!==5&&D!==10)continue;let B=(P+L)%2===0?1:-1;A.push([P,L,D===10,-.205,16756065,.05*B])}}}let E=!1;function S(w,C,R,P,L,D,B){E=R,p.begin(),g.begin(),b.begin(),h.begin(),v.begin(),m.begin();let U=C.hour,z=U>=11&&U<14,H=U<6||U>=23,Y=U>=17&&U<23,X=U>=6&&U<9||U>=17&&U<20,ne=H?.105:X?1:z?.88:Y?.69:.53;d.opacity=C.lamps*(R?.88:.78);let j=0;for(let ie of w.people){if(j++,!_||ie.phase>ne)continue;let[G,V,J]=w.walker(ie);if((G-P.x)**2+(V-P.z)**2>(t?65:145))continue;let me=ie.cross?.019:.04;p.part(G,me+.001,V,.059,.039,1,1974558,0,-Math.PI/2);let pe=X||R||Y&&j%3===2,Se=J*Math.sin(L*(pe?10:6.7)+ie.phase*22)*(pe?1.29:.94),Be=.018,N=.066+j%6*.0016,ue=me+Math.abs(Se)*.0012,xe=(le,fe,Me,O,I,W,ee,ae=0)=>g.part(G+(ie.axis?-Me:le),ue+fe,V+(ie.axis?le:Me),O,I,W,ee,ie.axis?-Math.PI/2:0,0,ae),Z=x[j%x.length],q=J<0?-1:1,ce=(ie.axis?-Math.PI/2:0)+(q<0?Math.PI:0);if(X&&j%3&&xe(-.007*q,N*.603,0,.007,.017,.012,j%2?2637132:8867379),(z||Y)&&j%3===0&&xe(-.005,N*.274,.011,.009,.014,.006,16175513),!((G-B.x)**2+B.y**2+(V-B.z)**2<(t?22:46))||!i.person(G,V,ue,ce,N,Se*q,Z,j,Math.cos(L*(pe?10:6.7)+ie.phase*22)*Math.abs(J),pe)){xe(0,N*.57,0,Be*.84,N*.39,Be*1.26,Z),m.part(G,ue+N*.864,V,.017,.02,.017,j%3?13407083:9526338),xe(-.001,N*.956,0,.018,.009,.017,j%4?3221799:10187602);for(let le of[-1,1]){let fe=le*Se;xe(.008*fe,N*.21,le*.005,.008,N*.394,.008,2700872,.51*fe),xe(.016*fe,N*.037,le*.005,.012,.006,.009,j%2?15984859:1384228),xe(-.007*fe,N*.558,le*.014,.007,N*.346,.007,Z,-.59*fe)}}R&&j%3&&(xe(.01,N*.903,.008,.0017,.054,.0017,3158840),v.part(G,ue+N+.014,V,.071,.016,.071,j%2?4153462:14791539))}if(_&&!R&&(z||Y))for(let ie of f){if(ie.v===9||(ie.x-P.x)**2+(ie.y-P.z)**2>100)continue;let G=ie.x+.16,V=ie.y-.04;if(!i.person(G,V,.094,Math.PI,.071,11494209,1,0,!1,!0)){g.part(G,.109,V,.02,.037,.026,11691335),m.part(G,.136,V,.019,.022,.019,13736310),g.part(G,.144,V,.02,.008,.022,3156005);for(let J of[-1,1])g.part(G-.016,.093,V+.006*J,.035,.009,.009,3425370),g.part(G-.032,.075,V+.006*J,.009,.035,.008,3425370),g.part(G-.008,.113,V+.015*J,.008,.027,.007,11691335,0,0,-.67)}if(Y){let J=L*.39+ie.x,me=ie.x+.235*Math.sin(J),pe=ie.y+.235*Math.cos(J);if(!i.person(me,pe,.018,J,.069,Math.sin(L*9)*1.4,3372152,2,Math.cos(L*9),!0)){g.part(me,.071,pe,.016,.038,.023,3372152,J),m.part(me,.1,pe,.018,.02,.018,11761751);for(let Se of[-1,1])g.part(me+.006*Se*Math.sin(J),.038,pe+.006*Se*Math.cos(J),.009,.036,.008,3425370,J,0,Se*.79*Math.sin(L*9))}}}for(let ie of w.crossings){let G=w.phase(ie.x,ie.z);for(let V of[-1,1]){let J=ie.x+.303*V,me=ie.z+.3*V;b.part(J,.262,me+.022,.028,.021,.012,G===1?4980650:16726311),b.part(J+.023,.262,me,.013,.021,.028,G===0?4980650:16726311),b.part(J,.224,me+.023,.019,.012,.01,G===2?11403136:5060391)}}if(C.lamps>.001){for(let ie of Object.values(D.tiles)){if(ie.build==null){if(ie.t==="shop"||ie.t==="home")for(let[G,V]of City.dirs){if(D.tiles[City.key(ie.x+G,ie.y+V)]?.t!=="road")continue;let J=ie.x+.57*G,me=ie.y+.57*V;if(h.part(J,.044,me,.58,.48,1,ie.t==="shop"?14785613:7229236,0,-Math.PI/2),R&&ie.t==="shop"){let pe=-Math.atan2(B.z-me,B.x-J);h.part(J+.28*G,.022,me+.28*V,.53,.084,1,15771478,pe,-Math.PI/2)}}continue}for(let G of[-1,1])b.part(ie.x+G*.427,.337,ie.y-G*.375,.07,.038,.048,16768922),h.part(ie.x+G*.323,.027,ie.y-G*.305,.57,.53,1,16760953,0,-Math.PI/2);ie.t!=="park"&&b.part(ie.x-.38,1.157,ie.y-.352,.028,.031,.025,16730917)}for(let[ie,G,V,J,me,pe=0]of A)if(!((ie-P.x)**2+(G-P.z)**2>185)){if(h.part(ie+(V?J:pe),.028,G+(V?pe:J),1.07,.73,1,me,V?Math.PI/2:0,-Math.PI/2),R){let Se=ie+(V?J:pe),Be=G+(V?pe:J),N=-Math.atan2(B.z-Be,B.x-Se);h.part(Se,.024,Be,.67,.061,1,me,N,-Math.PI/2)}pe&&b.part(ie+(V?-.253:pe),.34,G+(V?pe:-.253),.029,.017,.029,16768935)}for(let[ie,G,V,J]of A)if(J>0)for(let me of[-1,1])b.part(ie+(V?me*.324:0),.106,G+(V?0:me*.324),.034,.023,.029,16766608)}p.end(),g.end(),b.end(),v.end(),m.end()}function y(w,C,R,P,L,D,B){if(d.opacity<.003)return;let U=w+R*(D*.5+.132),z=C+P*(D*.5+.132);if(h.part(U,.03,z,.531,.177,1,16774340,L,-Math.PI/2),E)for(let H of[-1,1])h.part(w+R*.173+H*P*.028,.022,C+P*.173-H*R*.028,.325,.042,1,16773052,L,-Math.PI/2),h.part(w-R*.127+H*P*.028,.022,C-P*.127-H*R*.028,.195,.033,1,B?16724499:9051154,L,-Math.PI/2);B&&h.part(w-R*(D*.5+.026),.028,C-P*(D*.5+.026),.12,.17,1,14036504,L,-Math.PI/2)}return{rebuild:T,update:S,headlamp:y,finish(){h.mesh.visible=d.opacity>.002,h.end()}}}function Fp({shape:s,shadow:e,tree:t,heightMap:n,key:i,mobile:r,sign:o}){return function(h,p,g){let{x:v,y:m,t:f,v:_,l:b}=h,x=f==="home"&&(b>=2||_===3);if(!x&&(b!==1||!(f==="home"&&![5,7].includes(_)||f==="shop"||f==="mill"&&_%2===0)))return!1;let A=[[0,1],[1,0],[0,-1],[-1,0]],M=A.findIndex(([z,H])=>g[i(v+z,m+H)]?.t==="road");M<0&&(M=A.findIndex(([z,H])=>g[i(v+2*z,m+2*H)]?.t==="road"));let T=Math.max(0,M)*Math.PI/2,E=Math.cos(T),S=Math.sin(T),y=(z,H)=>[v+z*E+H*S,m+H*E-z*S];function w(z,H,Y,X,ne,j,ie,G="box",V=0){let[J,me]=y(z,Y);s(G,J,H,me,X,ne,j,ie,0,T,V)}function C(z,H,Y,X,ne,j){w(z,H,Y,X,.018,ne,j);for(let ie of[-1,1])w(z+ie*X*.46,H-.07,Y,.013,.14,ne*.82,3425610)}let R=(z,H,Y,X=.037)=>{let[ne,j]=y(z,H);t(ne,j,Y,X)},P=(z,H,Y,X,ne,j,ie)=>{for(let G=0;G<X;G++){let V=z+ne*(G-(X-1)/2);w(V,H,Y,j+.021,ie+.025,.023,3425610),w(V,H,Y+.015,j,ie,.013,9548477,"glass"),r||w(V,H,Y+.024,.007,ie,.006,3425610)}},L=(z,H,Y,X,ne)=>w(z,H,Y,X,.032,ne,15854039,"slab");function D(z,H,Y,X,ne,j){let V=[8885906,9211011,6588545,9803663,9210502][_%5];w(z,H+.004,Y,X-.014,.008,ne-.013,V,"slab");for(let J of[-1,1])w(z+X*.493*J,H+.021,Y,.013,.042,ne,14737108),w(z,H+.021,Y+ne*.493*J,X,.042,.013,14737108),r||w(z+X*.458*J,H+.009,Y,.008,.004,ne-.026,7831421);for(let J=0;J<j;J++){let me=z-X*.35+.096*J,pe=Y-ne*.315;if(w(me,H+.033,pe,.083,.044,.076,12305343),w(me,H+.058,pe,.059,.009,.059,3489856,"pole"),w(me,H+.064,pe,.016,.003,.016,10529704,"pole"),!r){for(let Se=-2;Se<=2;Se++)w(me+.01*Se,H+.065,pe,.002,.003,.049,7831421);w(me,H+.022,Y-ne*.192,.01,.013,.064,7831421)}}if(w(z-X*.14,H+.021,Y-ne*.123,X*.49,.011,.012,7831421),!r){w(z+X*.359,H+.087,Y+ne*.281,.007,.161,.007,7763832,"pole");for(let J of[0,.029,.052])w(z+X*.359,H+.154-J,Y+ne*.281,.071,.003,.005,9145993)}}let B=(z,H,Y)=>{for(let X of[-1,1])w(z+X*.121,H,Y,.228,.018,.139,2575465),w(z+X*.121,H+.01,Y,.004,.004,.139,11520985)};w(0,.014,0,.986,.04,.986,12893874,"slab"),e(v,m,1.17,1.17,.036);let U=0;if(x){let z=3+b*2+_%3,H=.205+.137*z,Y=[4677998,9659216,7633263][_%3];w(0,H*.5+.024,-.067,.734,H-.023,.436,14868437,"slab"),w(0,H*.5+.024,.153,.142,H,.056,Y),w(0,.126,.189,.119,.172,.029,3425610,"glass"),w(0,.204,.241,.218,.025,.164,Y),w(0,.039,.378,.143,.01,.241,14341574,"slab");for(let j of[-1,1]){w(j*.193,H*.5+.094,-.28,.115,H-.072,.142,13421510),w(j*.359,H*.5+.036,-.091,.027,H-.019,.42,Y);for(let ie=0;ie<z;ie++){let G=.271+ie*.137;if(w(j*.214,G,.171,.266,.103,.064,6456729,"glass"),w(j*.214,G-.054,.184,.291,.023,.095,15854039),w(j*.214,G,.205,.009,.112,.009,15854039),w(j*.19,G,-.353,.084,.076,.016,9019570,"glass"),w(j*.374,G,-.197,.008,.086,.082,6518658,"glass"),!r){w(j*.214,G-.026,.226,.275,.006,.008,3425610);for(let V of[-1,1])w(j*.214+V*.098,G-.041,.225,.005,.035,.006,3425610);w(j*.387,G-.03,-.172,.033,.039,.065,11778743),w(j*.405,G-.03,-.172,.005,.029,.029,4805222)}}R(.291*j,.343,.32+.058*j),w(j*.354,H+.043,-.072,.026,.08,.485,15854039)}L(0,H+.015,-.072,.763,.489),D(0,H+.031,-.072,.723,.472,2),w(0,H+.081,-.129,.21,.132,.196,14210507),w(0,H+.154,-.129,.224,.018,.209,Y);let[X,ne]=y(0,.208);w(0,H-.055,.199,.294,.072,.016,3425610),o(8+Math.abs(v+m*3)%8,X,H-.055,ne,.286,.067,T),p&&B(0,H+.073,.064),U=H+.165}else if(f==="home"&&(_===1||_===4||_===9)){for(let z of[-1,1]){let H=z*.173,Y=z<0?.488:.439;w(H,.034+Y/2,-.068,.341,Y,.501,z<0?11298119:13081209,"brick"),L(H,Y+.047,-.068,.35,.528),w(H,Y+.075,-.068,.33,.028,.492,3425610,"roof"),P(H,Y-.063,.186,2,.139,.087,.139),P(H+z*.066,.176,.187,1,0,.121,.124),w(H-z*.081,.142,.193,.103,.208,.026,3561307),w(H-z*.081,.18,.209,.049,.075,.012,12504270,"glass"),w(H-z*.081,.066,.243,.141,.058,.109,11709344,"slab"),w(H,.29,.222,.332,.017,.091,15854039),w(H,Y+.122,-.18,.061,.107,.072,10047287,"brick"),w(H+z*.095,.082,.34,.157,.09,.146,6914116,"rock"),w(H-z*.081,.037,.391,.113,.006,.191,14273980,"slab")}R(-.401,.11,.362),R(.4,-.23,.462),p&&B(0,.598,-.038),U=.575}else if(f==="home"){let z=_%3===2?1:-1;w(0,.164,-.073,.678,.257,.541,3425610),P(0,.167,.203,4,.156,.136,.201),L(0,.313,-.034,.74,.664),w(.074*z,.427,-.118,.528,.204,.442,_===6?11968393:15854039,"slab"),P(.069*z,.438,.112,3,.143,.122,.122),L(.074*z,.544,-.118,.562,.481),D(.074*z,.56,-.118,.557,.47,1),w(-.246*z,.283,-.108,.111,.499,.362,10839360,"brick"),w(.04,.362,.282,.651,.088,.009,9547948,"glass"),w(.04,.41,.282,.66,.009,.016,3425610);for(let H=0;H<6;H++)w(z*(.201+H*.027),.172,.257,.012,.261,.042,10839360);for(let H=0;H<5;H++)w(-.144*z,.038,.237+H*.055,.141,.009,.041,15854039,"slab");w(.156*z,.049,.396,.319,.033,.142,7375172,"rock"),R(-.372*z,.258,.486),R(.393*z,-.23,.275),p?B(.065*z,.64,-.153):(w(.099,.59,-.217,.146,.065,.102,12105902),w(.099,.627,-.217,.091,.009,.091,3425610,"pole")),U=.57}else if(f==="shop"){let z=[1861992,12013364,14919212,3699579][_%4],H=_%2===0;w(0,.191,-.13,.781,.309,.476,_%3===0?11034438:14335126,"brick"),P(0,.164,.119,5,.148,.128,.208),w(0,.292,.146,.792,.075,.067,3425610);let[Y,X]=y(0,.181);o((_+Math.abs(v+m))%8,Y,.292,X,.783,.071,T),w(-.367,.159,.12,.02,.23,.046,3425610),w(.37,.134,.152,.015,.128,.022,15854039);for(let ne=-5;ne<=5;ne++){let j=ne%2?z:15854039;w(ne*.069,.245,.217,.069,.018,.182,j),w(ne*.069,.222,.306,.069,.044,.012,j)}H&&(w(0,.445,-.13,.745,.202,.427,11892824,"brick"),P(0,.447,.087,4,.165,.119,.123)),U=H?.574:.366,L(0,U,-.13,.8,.504),D(0,U+.016,-.13,.795,.496,2),p?B(-.071,U+.104,-.205):C(-.153,U+.151,-.17,.338,.252,10839360),w(.253,U+.043,-.24,.132,.051,.136,6313290),R(.253,-.24,.201,U+.067);for(let ne of[-1,1]){w(.218*ne,.087,.375,.019,.102,.019,3425610,"pole"),w(.218*ne,.128,.375,.105,.012,.105,10839360,"pole");for(let j of[-1,1])w(.218*ne+j*.091,.072,.375,.044,.069,.056,z)}R(.422,.145,.42),R(-.422,.232,.299)}else{w(-.079,.198,-.075,.593,.325,.581,10249805,"brick");for(let z=-1;z<=1;z++)w(-.078+.198*z,.403,-.075,.211,.039,.604,7504008,"roof",.33),w(.004+.198*z,.384,-.075,.022,.088,.576,10401732,"glass"),w(-.078+.198*z,.162,.221,.146,.229,.019,3425610);for(let z of[-1,1]){w(.326,.282,z*.163,.194,.496,.194,12764865,"pole");for(let H of[.106,.461,.535])w(.326,H,z*.163,.201,.023,.201,3425610,"pole")}p&&B(-.08,.469,-.088),U=.535}return n.set(i(v,m),U),!0}}function Op(s,e,t,n){let i=new mt,r=new we,o=t.clone();o.customProgramCacheKey=()=>"active-site",o.onBeforeCompile=(f,_)=>{t.onBeforeCompile(f,_),f.fragmentShader=f.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 corners=fract(maruPos.xz+.5)-.5;
      float d=min(length(corners-vec2(.427,-.375)),length(corners+vec2(.427,-.375)));
      totalEmissiveRadiance+=vec3(.52,.312,.11)*maruEvening*diffuseColor.rgb/(1.+5.*d+8.*abs(.337-maruPos.y));
      #include <roughnessmap_fragment>`)};let a=0,c=null,l=0,u="",d=-1,h=16494893,p=5397347,g=15789538,v=2831932;function m(f,_,b,x=!1){if(!f.length&&u==="")return;let A=f.map(M=>M.x+","+M.y+"-"+M.t+"-"+City.stage(M)+"-"+ +_.has(City.key(M.x,M.y))).join("|");if(!(!x&&A===u&&d===b)){if(A!==u||x){u=A;for(let M of f)n.set(City.key(M.x,M.y),M.t==="park"?.23:1.06)}if(d=b,!f.length){c&&(c.count=0);return}a<f.length&&(c&&(s.remove(c),c.dispose()),a=Math.max(4,f.length*2),c=new Mt(e,o,a*230),c.frustumCulled=!1,c.receiveShadow=c.castShadow=!0,c.instanceMatrix.setUsage(Wn),s.add(c)),l=0;for(let M of f){let T=City.key(M.x,M.y),E=City.stage(M),S=_.has(T),y=M.t==="park",w=M.build,C=w*1.3+City.hash(M.x,M.y)*4,R=(L,D,B,U,z,H,Y,X=0,ne=0)=>{i.position.set(L+M.x,D,B+M.y),i.rotation.set(0,ne,X,"YXZ"),i.scale.set(U,z,H),i.updateMatrix(),c.setMatrixAt(l,i.matrix),c.setColorAt(l++,r.set(Y))};R(0,.002,0,.974,.035,.974,y?8556626:10582608);for(let L of[-1,1]){R(L*.464,.061,0,.016,.096,.93,4809068),R(0,.068,L*.464,.93,.1,.016,14868431);for(let D=-4;D<=4;D++)R(D*.102,.068,L*.475,.048,.09,.01,S?13986337:12468282,-.27);R(.31*L,.048,0,.057,.05,.65,11116951),R(0,.048,L*.31,.61,.05,.057,11971488)}for(let L=0;L<3;L++)R(.3,.048+L*.043,.37,.2,.039,.073,10770225);for(let L of[-1,1]){let D=.173*Math.sin(C*.66+L*1.8)-.063,B=L*.406;for(let U of[-1,1])R(D+.012*U,.061,B,.013,.049,.019,v,U*.42*Math.cos(C*5)),R(D+.029*U,.112,B,.013,.045,.022,p,-U*.43*Math.cos(C*5));R(D,.109,B,.044,.052,.031,S?15429923:p),R(D,.106,B,.046,.01,.033,16773032),R(D,.148,B,.029,.031,.029,13208417),R(D,.168,B,.04,.017,.038,L>0?g:h),R(D,.162,B,.046,.007,.041,L>0?g:h),R(L*.427,.187,-L*.375,.014,.312,.014,p),R(L*.427,.337,-L*.375,.069,.043,.044,v),R(L*.427,.337,-L*.349,.062,.034,.013,S?16772254:13058861)}for(let L=0;L<3;L++){R(.303,.047+L*.034,-.383,.218,.031,.086,12039075);for(let D of[-1,1])R(.303+D*.067,.049+L*.034,-.383,.009,.033,.09,v)}if(y)for(let L=-1;L<=1;L++)R(L*.184,.044,-.1,.11,.07,.43,7884850),E&&R(L*.184,.143,-.1,.028,.168,.028,6310196),E===2&&R(L*.184,.22,-.1,.17,.17,.17,4749639);else{let L=M.t==="home"?2:3;if(E){for(let ie=0;ie<L;ie++){let G=Math.min(1,(w/City.durations[M.t]-.25)/.42*L-ie);if(G<=0)break;let V=.074+ie*.184;R(0,V,0,.66,.027,.61,11381929);for(let J of[-.29,0,.29])for(let me of[-.274,.274])R(J,V+.008+.09*G,me,.032,.18*G,.032,p);if(G<.9)break;R(0,V+.17,0,.666,.027,.604,12763322);for(let J of[-1,1])R(J*.293,V+.09,0,.012,.012,.567,p,0,0);if(E===2&&ie<.25+L*(w/City.durations[M.t]-.67)/.33){R(0,V+.087,0,.577,.148,.533,M.t==="home"?12683876:4941685);for(let J=-1;J<=1;J++)R(J*.185,V+.092,.269,.142,.096,.015,3163218);for(let J of[-1,1])R(J*.311,V+.097,0,.017,.073,.565,3246214)}}let j=Math.min(L+1,1+Math.ceil(L*(w/City.durations[M.t]-.25)/.42));for(let ie=-2;ie<=2;ie++)R(ie*.166,.044+.074*j,.334,.011,.148*j,.012,14343896);for(let ie=0;ie<j;ie++){R(0,.166+ie*.148,.334,.69,.012,.049,15386505);for(let G of[-1,1])R(G*.166,.102+ie*.148,.338,.36,.009,.009,g,(ie%2?-1:1)*G*.41)}}else{for(let ie=-3;ie<=3;ie++)R(ie*.087,.058,0,.009,.009,.55,p),R(0,.069,ie*.087,.55,.009,.009,p);R(-.09,.117,.07,.238,.08,.158,h),R(-.115,.19,.07,.123,.086,.138,v);for(let ie of[-1,1])R(-.09,.067,.07+ie*.072,.276,.066,.048,v);let j=.68+.3*Math.sin(C*1.75);R(.103*Math.cos(j)+.02,.15+.103*Math.sin(j),.07,.227,.037,.026,h,j),R(.02+.21*Math.cos(j),.06+.21*Math.sin(j),.07,.028,.208,.025,h,-.1),R(.044+.21*Math.cos(j),.052+.21*Math.sin(j),.07,.078,.057,.081,p)}let D=-.38,B=-.352;for(let j of[-1,1])R(D+.032*j,.522,B,.017,1.014,.055,h);for(let j=0;j<12;j++)R(D,.078+.077*j,B+.024,.103,.013,.014,h,j%2?.905:-.905);R(D,1.015,B,.136,.082,.098,v);let U=.79+.49*Math.sin(C*.55),z=Math.cos(U),H=Math.sin(U),Y=(j,ie,G,V,J,me,pe=0)=>R(D+z*j,ie,B+H*j,G,V,J,me,pe,-U);Y(.281,1.067,1.012,.032,.059,h),Y(.275,1.123,.987,.014,.019,h);for(let j=0;j<14;j++)Y(-.186+j*.071,1.095,.092,.012,.026,h,j%2?.66:-.66);Y(-.16,1.01,.124,.1,.112,p),Y(.072,1.017,.098,.078,.108,g);let X=.486+.153*Math.sin(C*.74),ne=.103+(.5+.5*Math.sin(C*1.27))*(E?.206:.577);Y(X,1.044,.074,.034,.058,v),Y(X,1.028-ne*.5,.008,ne,.008,v),Y(X,1.02-ne,.024,.043,.024,h),Y(X,.98-ne,.134,.044,.09,10642745)}R(0,.138,.461,.787,.049,.024,v);let P=.757*Math.max(.012,w/City.durations[M.t]);R(-.38+P/2,.138,.477,P,.03,.011,S?h:13912634)}c.count=l,c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}}return m}var On=.13386880856760375,B_=.21*On;function Bp({shape:s,pole:e,shadow:t,tree:n,heightMap:i,key:r,mobile:o}){return function(h,p,g,v){let{x:m,y:f,t:_,v:b}=h,x=City.tier(h),A=_==="home",M=p===3,T=N=>City.hash(m,f,N),E=(N,ue)=>ue[Math.floor(T(N)*ue.length)],S=T(3201);if(S>.86)return v(h,p);let y=(A?["slab","wings","round"]:["curtain","frame","stack"])[Math.floor(S/.86*3)],w=(A?[0,4,9,15,21,28]:[0,6,12,17,23,30])[x]+b%3+(M?A?3:5:0),C=Math.max(4,Math.round(w*.154/On)),R=N=>B_+N*On,P=C*On,L=[[0,1],[1,0],[0,-1],[-1,0]],D=L.findIndex(([N,ue])=>g[r(m+N,f+ue)]?.t==="road");D<0&&(D=L.findIndex(([N,ue])=>g[r(m+2*N,f+2*ue)]?.t==="road")),D=Math.max(0,D);let B=D*Math.PI/2,U=Math.round(Math.cos(B)),z=Math.round(Math.sin(B)),H=(N,ue)=>[m+N*U+ue*z,f+ue*U-N*z];function Y(N,ue,xe,Z,q,ce,$,le,fe=0){let[Me,O]=H(ue,Z);s(N,Me,xe,O,D%2?$:q,ce,D%2?q:$,le,0,fe)}let X=(N,ue,xe,Z,q,ce,$)=>Y("box",N,ue,xe,Z,q,ce,$),ne=(N,ue,xe,Z,q,ce,$)=>Y("glass",N,ue,xe,Z,q,ce,$),j=(N,ue,xe,Z,q,ce,$=16767392)=>Y("lamp",N,ue,xe,Z,q,ce,$),ie=(N,ue,xe,Z,q,ce)=>Y("pole",N,ue,xe,Z,q,Z,ce),G=(N,ue,xe,Z,q,ce,$=8100440)=>Y("shrub",N,ue,xe,Z,q,ce,$),V=(N,ue,xe,Z=.03)=>{let[q,ce]=H(N,ue);n(q,ce,xe,Z)};function J(N,ue,xe,Z,q,ce=0){Y("slab",N,ue+.006,xe,Z-.02,.012,q-.02,E(81,[10132631,8884361,9407363]));for(let fe of[-1,1])X(N+fe*(Z*.5-.008),ue+.024,xe,.016,.05,q,15526627),X(N,ue+.024,xe+fe*(q*.5-.008),Z,.05,.016,15526627);let $=Z*.34,le=q*.4;if(X(N-Z*.14,ue+.062,xe-q*.1,$,.115,le,13092543),X(N-Z*.14,ue+.124,xe-q*.1,$+.022,.012,le+.022,6121580),!o)for(let fe=0;fe<3;fe++)ie(N+Z*(.13+.11*fe),ue+.043,xe-q*.24,.06,.062,11909815),ie(N+Z*(.13+.11*fe),ue+.076,xe-q*.24,.046,.006,2897467);if(ce===1){Y("earthy",N+Z*.2,ue+.018,xe+q*.17,Z*.42,.014,q*.44,8297052);for(let fe=0;fe<(o?2:4);fe++)G(N+Z*(.05+.1*fe),ue+.045,xe+q*(.09+.16*(fe%2)),.085,.085,.085)}else if(ce===2)for(let fe of[-1,0,1])Y("glass",N+Z*(.18+0*fe),ue+.05,xe+q*(.17+.105*fe),Z*.42,.012,q*.085,1585484);else o||X(N+Z*.19,ue+.035,xe+q*.2,Z*.31,.048,.052,11383471)}function me(N,ue,xe,Z,q){if(x<4)return;let ce=x===5?16762995:11134719;for(let $ of[-1,1])j(N,ue+.045,xe+$*(q*.5+.004),Z,.009,.006,ce),j(N+$*(Z*.5+.004),ue+.045,xe,.006,.009,q,ce);if(x===5){e(...(fe=>[fe[0],ue+.33,fe[1]])(H(N,xe)),.016,.42,11186611);let[$,le]=H(N,xe);s("lamp",$,ue+.55,le,.022,.026,.022,16732224)}}function pe(N=12170150){if(Y("slab",0,.006,0,.985,.042,.985,N),t(m,f,1.32,1.28,.031),!o)for(let ue of[-1,1])for(let xe=0;xe<3;xe++)G(ue*.445,.05,-.27+.16*xe,.085,.075,.13)}function Se(N,ue,xe){ne(0,.12,ue*.5+.004,N*.62,.17,.012,5928064),X(0,.213,ue*.5+.055,N*.7,.016,.13,xe),j(0,.203,ue*.5+.05,N*.56,.004,.07);for(let Z of[-1,1])ie(Z*N*.32,.115,ue*.5+.108,.014,.18,6121580);Y("slab",0,.03,ue*.5+.12,.17,.008,.2,14209732)}let Be=P;if(y==="slab"){pe();let N=E(11,[15723748,15327699,15001574]),ue=E(12,[10377795,4154997,7174741,12618309,5724268]),xe=x>=3?[[-.02,-.225,1],[.02,.205,Math.max(.62,1-.09*(1+b%3))]]:[[0,-.03,1]];for(let[Z,q,ce]of xe){let $=Math.max(4,Math.round(C*ce)),le=$*On,fe=.86,Me=.262;X(Z,le*.5+.02,q,fe,le,Me,N);for(let O of[-1,1])X(Z+O*(fe*.5+.004),le*.5+.02,q+.035,.01,le-.03,Me*.36,ue),o||X(Z+O*(fe*.5+.003),le-.12,q-.075,.012,.1,.055,ue);X(Z,le*.5+.06,q-Me*.5-.028,.125,le+.09,.07,14210250),ne(Z,le*.5+.02,q-Me*.5-.066,.055,le-.1,.012,7310233);for(let O of[-1,1]){ne(Z+O*.213,le*.5+.05,q+Me*.5+.003,.375,le-.09,.016,9348783),ne(Z+O*.235,le*.5+.05,q-Me*.5-.003,.27,le-.1,.014,8032411);for(let I=1;I<$;I++){let W=R(I)+.004;X(Z+O*.213,W,q+Me*.5+.034,.39,.013,.072,N),Y("box",Z+O*.213,W+.03,q+Me*.5+.068,.385,.045,.005,I%5===b%5?ue:12438475),(!o||I%2)&&X(Z+O*.235,W,q-Me*.5-.012,.28,.02,.016,N)}for(let I of[-1,0,1])X(Z+O*.213+I*.19,le*.5+.03,q+Me*.5+.03,.013,le-.02,.074,N)}J(Z,le+.02,q,fe,Me,q<0?2:0),$===C&&(Be=le+.17,me(Z,le+.02,q,fe,Me))}if(xe.length===1){Y("earthy",0,.031,.33,.8,.012,.2,8297052);for(let Z of[-1,1])V(Z*.3,.34,.24)}else V(-.41,-.005,.2),V(.41,-.005,.2)}else if(y==="wings"){pe(11643549);let N=E(21,[15128771,14538187,13481887,15328732]),ue=E(22,[8217680,5069408,9208436]);ne(0,P*.5+.03,0,.4,P+.04,.4,7178132),[[0,.225,1],[.225,0,.93],[0,-.225,.985],[-.225,0,.87]].forEach(([Z,q,ce],$)=>{let le=Math.max(4,Math.round(C*ce)),fe=le*On,Me=$%2?.27:.37,O=$%2?.37:.27;X(Z,fe*.5+.02,q,Me,fe,O,N);let I=$%2?Math.sign(Z):Math.sign(q);for(let W of[-1,1])$%2?(ne(Z+I*(Me*.5+.002),fe*.5+.05,W*.105,.012,fe-.1,.105,9150633),ne(Z+.02*I,fe*.5+.05,W*(O*.5+.002),.14,fe-.1,.012,9150633)):(ne(W*.105,fe*.5+.05,q+I*(O*.5+.002),.105,fe-.1,.012,9150633),ne(W*(Me*.5+.002),fe*.5+.05,q+.02*I,.012,fe-.1,.14,9150633));for(let W=1;W<le;W++){let ee=R(W)+.004;$%2?(X(Z+I*(Me*.5+.022),ee,0,.058,.013,.33,15526627),o||X(Z+I*(Me*.5+.048),ee+.028,0,.005,.044,.32,ue)):(X(0,ee,q+I*(O*.5+.022),.33,.013,.058,15526627),o||X(0,ee+.028,q+I*(O*.5+.048),.32,.044,.005,ue)),!o&&W%3===0&&X(Z,ee,q,Me+.012,.014,O+.012,ue)}if(X(Z,fe+.028,q,Me+.03,.026,O+.03,ue),$!==0)for(let W of[-1,1])G(Z+($%2?0:W*.09),fe+.07,q+($%2?W*.09:0),.12,.08,.12)}),J(0,P+.045,0,.4,.42,0),me(0,P+.045,0,.4,.42),Be=P+.19;for(let Z of[-1,1])for(let q of[-1,1])V(Z*.375,q*.375,.24+.07*T(30+Z*2+q));Se(.36,.72,9859151)}else if(y==="round"){pe(12762288);let N=C,ue=.335,xe=E(41,[15987178,15327958,14673638]),Z=E(42,[12160866,8032146,11038810]);Y("drum",0,P*.5+.03,0,ue*2,P-.02,ue*2,8822954),ie(0,P*.5+.05,0,.2,P+.16,14012870);for(let q=1;q<=N;q++){let ce=R(q),$=.5+.5*Math.sin(q*.52+b),le=ue*2+.1+.075*$;Y("disc",.012*Math.sin(q*.4),ce,.012*Math.cos(q*.4),le,.02,le,xe),Y("rail",.012*Math.sin(q*.4),ce+.03,.012*Math.cos(q*.4),le-.012,.042,le-.012,q%6===0?Z:11059139)}if(!o)for(let q=0;q<8;q++){let ce=q*Math.PI/4+.39;ie((ue+.012)*Math.cos(ce),P*.5+.03,(ue+.012)*Math.sin(ce),.02,P,xe)}Y("disc",0,P+.036,0,.72,.03,.72,xe),ie(0,P+.1,0,.34,.13,13223871),ie(0,P+.17,0,.38,.014,6121580);for(let q=0;q<(o?3:6);q++){let ce=q*1.047;G(.27*Math.cos(ce),P+.08,.27*Math.sin(ce),.12,.09,.12)}x>=4&&Y("ring",0,P+.055,0,.735,.01,.735,x===5?16762995:11134719),Be=P+.18,Se(.42,.68,Z);for(let q of[-1,1])for(let ce of[-1,1])V(q*.39,ce*.39,.23+.09*T(50+q*2+ce))}else if(y==="curtain"){pe(10330269);let N=E(61,[2576227,3096914,2250330,4871513]),ue=E(62,[13620952,10135210,12887159]),xe=Math.round(C*.34)*On,Z=.66,q=.6;ne(-.04,P*.5+.02,0,Z-.08,P,q,N),ne(.105,(P-xe)*.5+.02,0,.45,P-xe,q-.075,N);for(let $=1;$<C;$++)$%(o?4:2)===0&&(X(-.04,R($),0,Z-.068,.009,q+.012,7109505),$*On<P-xe&&X(.105,R($),0,.462,.009,q-.063,7109505));let ce=o?4:7;for(let $=0;$<ce;$++){let le=$/(ce-1)-.5;for(let fe of[-1,1])X(-.04+le*(Z-.08),P*.5+.035,fe*(q*.5+.012),.009,P+.07,.026,ue);$<ce-1&&X(-.04-(Z-.08)*.5-.012,P*.5+.035,(le+.5/ce)*q,.026,P+.07,.009,ue)}for(let $=0;$<5;$++)ne(-.27+$*.115,P+.03+(.24-.044*$)*.5,0,.113,.24-.044*$,q-.03,N);if(X(-.04,P+.018,0,Z-.05,.02,q+.03,6121580),J(.21,P-xe+.022,0,.23,q-.1,1),me(-.04,P-.02,0,Z-.07,q),Se(.6,q,9136716),Be=P+.27,ne(.03,.1,.03,.82,.15,.78,4150881),X(.03,.182,.03,.85,.018,.81,13224902),!o)for(let $=0;$<4;$++)G(.38,.215,-.25+.17*$,.09,.07,.12)}else if(y==="frame"){pe(11184031);let N=E(71,[15789800,15063753,12017727,13225420]),ue=E(72,[7035464,5136489,4016978]),xe=Math.max(3,Math.round(C*.58)),Z=Math.max(xe+1,Math.round(C*.84));for(let[q,ce,$,le]of[[0,xe,.78,.7],[xe,Z,.62,.58],[Z,C,.46,.44]]){if(ce<=q)continue;let fe=q*On+.02,Me=(ce-q)*On,O=fe+Me*.5;ne(0,O,0,$,Me,le,ue);let I=Math.round($/.125),W=Math.round(le/.125);for(let ee=0;ee<=I;ee++)for(let ae of[-1,1])X((ee/I-.5)*$,O,ae*(le*.5+.012),.026,Me,.034,N);for(let ee=0;ee<=W;ee++)for(let ae of[-1,1])X(ae*($*.5+.012),O,(ee/W-.5)*le,.034,Me,.026,N);for(let ee=q+1;ee<=ce;ee++)(ee%2===0||ee===ce)&&X(0,R(ee),0,$+.05,ee===ce?.034:.024,le+.05,N);if(ce<C)for(let ee of[-1,1])for(let ae of o?[0]:[-1,0,1])G(ae*$*.33,fe+Me+.055,ee*(le*.5-.022),.15,.075,.06);else J(0,fe+Me+.015,0,$,le,b%2?2:0),me(0,fe+Me+.015,0,$+.04,le+.04)}Se(.66,.73,8085062),Be=P+.18}else{pe(11776168);let N=E(91,[3894136,3496046,5533818]),ue=E(92,[15790316,14208958,5003357]),xe=Math.min(5,2+Math.floor(C/9)),Z=Math.floor(C/xe),q=0;for(let ce=0;ce<xe;ce++){let $=ce===xe-1?C-Z*ce:Z,le=($-.62)*On,fe=.7-.028*ce,Me=.62-.02*ce,O=.062*Math.sin(ce*2.2+b),I=.055*Math.cos(ce*2.6+b),W=q*On+.02;ne(O,W+le*.5,I,fe,le,Me,ce%2?N:4614777),X(O,W+.008,I,fe+.05,.03,Me+.05,ue),X(O,W+le,I,fe+.05,.034,Me+.05,ue);for(let ee of[-1,1])for(let ae of[-1,1])X(O+ee*(fe*.5+.012),W+le*.5,I+ae*(Me*.5+.012),.028,le,.028,ue);for(let ee=1;ee<$;ee++)X(O,R(q+ee),I,fe+.014,.012,Me+.014,7636620);if(!o)for(let ee=-2;ee<=2;ee++)for(let ae of[-1,1])X(O+ee*fe*.18,W+le*.5,I+ae*(Me*.5+.004),.007,le,.012,9280929);if(q+=$,ce<xe-1){ne(O,q*On-.02,I,fe*.66,.62*On,Me*.66,2635839);for(let ee of[-1,1])for(let ae of[-1,1])G(O+ae*fe*.36,W+le+.05,I+ee*Me*.36,.13,.085,.12)}else J(O,W+le+.016,I,fe,Me,1),me(O,W+le+.016,I,fe+.05,Me+.05),Be=W+le+.17}Se(.6,.7,9662543)}i.set(r(m,f),Be)}}function zp({shape:s,block:e,pole:t,tree:n,shadow:i,heightMap:r,key:o,mobile:a}){function h(f,_,b,x=.46){e(f,_,b,x+.029,.023,.272,7174008);for(let A=0;A<4;A++)s("glass",f+x*(A-1.5)/4,_+.028,b,x*.232,.017,.259,1651793,-.1);for(let A of[-1,1])e(f+x*.4*A,_-.036,b,.018,.087,.168,7174008)}function p(f,_){let{x:b,y:x,t:A,v:M,l:T}=f,E=r.get(o(b,x));if(A==="home"&&T===1&&M%3!==0){let S=.34+M%2*.147;for(let y of[-1,1])e(b+y*.34,S+.029,x,.016,.024,.637,4805464),t(b+y*.335,S*.5+.035,x-.286,.012,S,4805464);e(b-.373,.087,x-.121,.102,.109,.182,12303283);for(let y=0;y<4;y++)e(b-.429,.06+y*.02,x-.121,.012,.006,.133,7174008);if(s("lamp",b+.081,.197,x+.296,.018,.031,.018,16764038),_&&M%2===0)for(let y=-1;y<=1;y++)s("glass",b+.161,S+.164,x+y*.151,.246,.018,.141,1587541,0,0,-.48)}else if(A==="shop"||A==="school"||A==="clinic"||A==="mill"){if(_&&!(A==="clinic"||A==="mill")){h(b+.067,E+(T>1?.279:.175),x+.041,.467);for(let S of[-1,1])t(b+.067+S*.193,E+(T>1?.13:.085),x+.041,.017,T>1?.26:.17,7174008)}if(A==="mill"&&_>=1)for(let S=-1;S<=1;S++)s("glass",b+.242*S,.575,x+.096,.208,.025,.359,2373719,0,0,.19);if(A==="shop")for(let S of[-1,1])e(b+.391,.084,x+S*.233,.076,.091,.118,7824985),s("rock",b+.391,.154,x+S*.233,.121,.115,.136,5863488)}}function g(f,_,b,x,A){if(b!==5&&b!==10)return;let M=b===10,T=(E,S,y,w,C,R,P,L)=>s(E,f+(M?w:S),y,_+(M?S:w),M?P:C,R,M?C:P,L);if(!A&&!a&&City.hash(f,_,12)>.52&&(!x||(f+_)%3!==0)){for(let E=0;E<3;E++){let S=-.155+.041*E;for(let y of[-1,1])T("box",S,.051,.433+y*.025,.005,.064,.005,9477274);T("box",S,.084,.433,.005,.005,.055,9477274)}T("box",.101,.05,.435,.042,.067,.04,3758413),T("box",.101,.085,.435,.046,.008,.044,7507577),T("box",.101,.073,.413,.023,.011,.005,2371638)}if(x){if(!A&&(f+_)%3===0){T("glass",0,.137,.454,.393,.191,.012,5868947);for(let E of[-1,1])T("box",E*.19,.14,.423,.016,.21,.065,7174008);T("box",0,.25,.397,.434,.022,.175,14738396),T("glass",0,.267,.397,.385,.012,.122,1853278),T("box",-.035,.083,.411,.227,.018,.055,11764822),T("box",.31,.103,.399,.053,.126,.052,7174008),T("lamp",.31,.151,.399,.054,.021,.054,6811391)}if(x===3)for(let E of[-1,1]){for(let S=-2;S<=2;S++)T("lamp",S*.2,.0185,E*.243,.05,.0016,.003,14478574);A||T("lamp",0,.0425,E*.287,.986,.0015,.0018,13887208)}}}function v(f,_){let{x:b,y:x,t:A,v:M}=f,T=City.tier(f),E=A==="home",S=_===3,y=(E?[0,4,9,15,21,28]:[0,6,12,17,23,30])[T]+M%3+(S?E?3:5:0),w=[3560807,4417141,2377562,3498082][M%4],C=E?15130579:S?13163225:13025713;s("slab",b,.009,x,.971,.041,.971,11512216),i(b,x,1.33,1.27,.033);for(let U of[-1,1]){n(b+U*.379,x+.379,.3);for(let z=-1;z<=1;z++)s("shrub",b+.375*U,.075,x-.036+z*.16,.1,.1,.19,7179349)}let R=.74,P=.684,L=0,D=.154;for(let U=0;U<y;U++){let z=.117+D*U,H=U===3||U===8||U===14||U===19;H&&(R-=.077,P-=.072,L+=(M%2?1:-1)*.019);let Y=b+L;if(s("glass",Y,z,x,R,.147,P,w),e(Y,z+.071,x,R+.055,.024,P+.053,C),U===0||H){e(Y,z-.068,x,R+.144,.029,P+.166,C);for(let X of[-1,1])for(let ne=-1;ne<=1;ne++)s("shrub",Y+R*.33*ne,z-.01,x+X*(P*.5+.042),R*.4,.09,.08,7639119)}E&&U%2===1&&e(Y,z-.035,x+P/2+.037,R*.841,.036,.046,7575700);for(let X of[-1,1]){e(Y+X*(R/2+.007),z,x,.026,.154,P*.2,E?11764822:7174008);for(let ne of[-1,1])e(Y+ne*R*.452,z,x+X*P*.5,.023,.154,.025,C),S&&!E&&s("lamp",Y+ne*R*.422,z,x+X*(P*.5+.009),.011,.151,.012,6811391);S&&(H||U===y-1)&&(s("lamp",Y,z+.051,x+X*(P*.5+.024),R+.039,.015,.009,6811391),s("lamp",Y+X*(R*.5+.023),z+.051,x,.012,.015,P+.035,6811391))}}let B=.035+y*D;if(e(b+L,B+.048,x,R*.74,.092,P*.617,7174008),T>=4){let U=T===5?14136430:7528399;for(let z of[.017,.072])s("lamp",b+L,B+z,x,R+.054,.015,P+.04,U);if(T===5)for(let z of[-1,1])e(b+L+z*R*.42,B+.108,x,.025,.21,P*.8,U)}if(S&&!E){for(let U=0;U<3;U++){let z=R*(.67-U*.155);s("glass",b+L,B+.138+U*.106,x,z,.099,z,3498874),e(b+L,B+.191+U*.106,x,z+.025,.018,z+.025,14738396)}t(b+L,B+.535,x,.016,.276,7174008),s("lamp",b+L,B+.679,x,.027,.035,.027,16737864),B+=.67}else h(b+L,B+.154,x,R*.68),B+=.18;r.set(o(b,x),B)}let m=Bp({shape:s,pole:t,shadow:i,tree:n,heightMap:r,key:o,mobile:a});return{upgrade:p,boulevard:g,tower:(f,_,b)=>m(f,_,b,v)}}function kp(s){let e=new Nt,t=new $e({color:15856876,roughness:.38,metalness:.37}),n=new $e({color:1523793,metalness:.49,roughness:.18}),i=new vt({color:7599855}),r=(c,l,u,d,h,p,g,v)=>{let m=new lt(c,l);return m.position.set(u,d,h),m.scale.set(p,g,v),e.add(m),m},o=new Cn(.5,24,12),a=new Mn(.093,.017,6,24);r(o,t,0,0,0,.731,.167,.227),r(o,n,.033,.032,0,.644,.138,.215);for(let c of[-1,1]){r(o,t,.042,-.019,.147*c,.231,.036,.332).rotation.y=c*.35;for(let l of[-1,1])r(a,t,l*.19,-.018,.205*c,1,1,1).rotation.x=Math.PI/2,r(a,i,l*.19,-.032,.205*c,.93,.93,.43).rotation.x=Math.PI/2;r(o,t,-.251,.071,.058*c,.115,.169,.021).rotation.z=.51}return s.add(e),e.visible=!1,(c,l)=>{if(e.visible=c===3,!e.visible)return;let u=l*.135+.8;e.position.set(3+6.45*Math.cos(u),4.28+.132*Math.sin(2*u),-1+4.85*Math.sin(u)),e.rotation.set(.082,-Math.atan2(4.85*Math.cos(u),-6.45*Math.sin(u)),.038,"YXZ")}}function Vp({shape:s,shadow:e,tree:t,heightMap:n,key:i,mobile:r}){let{PI:o,sin:a,cos:c}=Math,l=new $e({color:15856624,roughness:.38,metalness:.35}),u=new $e({color:16249834,roughness:.44,metalness:.04,side:At}),d=new $e({color:12576490,roughness:.07,metalness:.25,transparent:!0,opacity:.27,side:At,depthWrite:!1,envMapIntensity:1.8}),h=new vt({color:16777215}),p=new vt({color:16777215}),g=new $e({color:16777215,roughness:.3,metalness:.2}),v=new hn,m=new Wt(.5,.5,1,14),f=new Vs(.5,2),_=new Mn(.62,.011,6,r?48:84),b=new Mn(.602,.006,5,r?48:84),x=new Cn(.455,r?24:40,r?10:18,0,o*2,0,o/2);function A(Z,q){let ce=new Vt(1,1,10,14),$=ce.attributes.position;for(let le=0;le<$.count;le++){let fe=$.getX(le)+.5,Me=$.getY(le)+.5,O=q*Math.pow(1-Me,.72);$.setXYZ(le,fe*O,Me*Z,.17*q*a(o*fe)*a(o*(.12+Me*.8)))}return ce.computeVertexNormals(),ce}let M=[A(1.32,.62),A(1.02,.5),A(.74,.4)],T=new st,E=new un,S=new bn;function y(Z){return er(Z.map(([q,ce,$,le,fe=1,Me=1,O=1,I=0,W=0,ee=0,ae])=>{let se=q.index?q.toNonIndexed():q.clone();if(se.deleteAttribute("uv"),se.applyMatrix4(T.compose(new k(ce,$,le),E.setFromEuler(S.set(I,W,ee)),new k(fe,Me,O))),ae!==void 0){let Pe=new we(ae),oe=se.attributes.position.count,Ie=new Float32Array(oe*3);for(let ke=0;ke<oe;ke++)Ie.set([Pe.r,Pe.g,Pe.b],ke*3);se.setAttribute("color",new wt(Ie,3))}return se}))}let w=new $e({vertexColors:!0,roughness:.88}),C=r?12:18,R=[14966604,15970623,3646373,16052454,5210052,15306670],P=[];for(let Z of[-1,1])P.push([_,0,0,Z*.062]);for(let Z=0;Z<C;Z++){let q=2*o*Z/C;for(let ce of[-1,1])P.push([m,.31*c(q),.31*a(q),ce*.055,.006,.62,.006,0,0,q-o/2]);P.push([m,.62*c(q),.62*a(q),0,.01,.13,.01,o/2])}let L=y(P),D=y([-1,1].map(Z=>[b,0,0,Z*.066])),B=y([-1,1].flatMap(Z=>[...[-1,1].map(q=>[m,q*.17,.48,Z*.15,.032,1.003,.032,0,0,q*.355]),[v,0,.08,Z*.15,.44,.05,.05]]).concat([[m,0,.96,0,.085,.36,.085,o/2]])),U=r?8:14,z=y([...Array.from({length:U},(Z,q)=>[new Mn(.458,.0048,4,18,o/2),0,.14,0,1,1.18,1,0,2*o*q/U,0]),...[[.18,.426],[.33,.316]].map(([Z,q])=>[new Mn(q,.0045,4,36),0,.14+Z*1.18,0,1,1,1,o/2]),[m,0,.7,0,.04,.05,.04]]),H=[];for(let Z=0,q=r?30:78;Z<q;Z++){let ce=Z*2.4,$=.4*Math.sqrt((Z+.5)/q),le=.03+(Z%5===0?.24:.1)*(1-$*1.5)*(.6+.7*City.hash(Z,3,71)),fe=.045+.05*City.hash(Z,5,72);H.push([f,$*c(ce),.15+le,$*a(ce),fe,fe*.8,fe,Z,ce,0,Z%4===1?[15306670,15904846,16051424,13201328][(Z>>2)%4]:[4160830,6068810,7843413,3107651][Z%4]]),Z%5===0&&H.push([m,$*c(ce),.14+le*.5,$*a(ce),.008,le,.008,0,0,0,7032631])}let Y=y(H),X=[2068371,2794404,15920608,15249482,14182218].map(Z=>new we(Z)),ne=new we(15328730),j=new we(4677995),ie=r?40:72,G=(()=>{let Z=r?6:10,q=[[.462,.05],[.47,.09],[.486,.178],[.466,.19]];for(let fe=0;fe<Z;fe++){let Me=.46-.205*fe/Z,O=.182-.108*fe/Z;q.push([Me,O],[Me-.205/Z,O])}q.push([.255,.06]);let ce=new Nr(q.map(([fe,Me])=>new Ge(fe,Me)),ie).toNonIndexed(),$=ce.attributes.position,le=[];ce.computeVertexNormals();for(let fe=0;fe<$.count;fe+=6){let Me=0,O=0;for(let oe=0;oe<6;oe++)Me+=Math.hypot($.getX(fe+oe),$.getZ(fe+oe))/6,O+=$.getY(fe+oe)/6;let I=Math.atan2($.getZ(fe),$.getX(fe)),W=Math.floor((I+o)*ie/o/2),ee=Me<.458&&O>.07,ae=W%(ie/8)===0,se=City.hash(W,Math.round(O*90),73),Pe=ee?ae?ne:X[se>.88?4:se>.76?3:se>.6?2:se>.3?1:0]:Me>.44&&O>.075&&O<.18&&W%4?j:ne;for(let oe=0;oe<6;oe++)le.push(Pe.r,Pe.g,Pe.b)}return ce.setAttribute("color",new it(le,3)),ce})(),V=new Nr([[.392,.236],[.396,.243],[.45,.25],[.502,.226],[.5,.219],[.45,.241],[.392,.236]].map(([Z,q])=>new Ge(Z,q)),ie),J=y(Array.from({length:r?14:24},(Z,q,ce=r?14:24)=>{let $=2*o*q/ce;return[m,.487*c($),.135,.487*a($),.009,.19,.009]})),me=new Mn(.393,.004,5,ie),pe=(()=>{let Z=[],q=(ce,$,le,fe)=>Z.push([v,ce,.071,$,le,.002,fe,0,0,0,15988204]);Z.push([m,0,.061,0,.6,.012,.6,0,0,0,3897919]);for(let ce=0;ce<8;ce++)Z.push([v,-.1925+ce*.055,.066,0,.055,.008,.29,0,0,0,ce%2?5217352:6271061]);for(let ce of[-1,1]){q(0,ce*.13,.4,.004),q(ce*.2,0,.004,.264),q(ce*.145,0,.004,.13);for(let $ of[-1,1])q(ce*.172,$*.065,.056,.004);for(let $ of[-1,1])Z.push([v,ce*.203,.086,$*.02,.004,.03,.004,0,0,0,16777215]);Z.push([v,ce*.203,.101,0,.004,.004,.044,0,0,0,16777215])}q(0,0,.004,.264);for(let ce=0;ce<20;ce++){let $=2*o*ce/20;Z.push([v,.04*c($),.071,.04*a($),.004,.002,.014,0,-$,0,15988204])}if(!r)for(let ce=0;ce<22;ce++)Z.push([v,(City.hash(ce,1,74)-.5)*.34,.083,(City.hash(ce,2,74)-.5)*.22,.007,.024,.007,0,0,0,ce%2?14833482:16250866]);return y(Z)})(),Se=new $e({vertexColors:!0,roughness:.8,side:At,emissive:16771528,emissiveIntensity:0}),Be=new $e({vertexColors:!0,roughness:.92,emissive:6068818,emissiveIntensity:0}),N=[],ue=(Z,q,ce,$,le,fe,Me=1,O=1,I=1,W=0,ee=0,ae=0)=>{let se=new lt(q,ce);return se.position.set($,le,fe),se.scale.set(Me,O,I),se.rotation.set(W,ee,ae),se.castShadow=ce!==d&&ce!==h&&ce!==p,se.receiveShadow=!0,Z.add(se),se};function xe(Z,q,ce){let{x:$,y:le}=Z,fe=new Nt;fe.position.set($,0,le);let Me=[[0,1],[1,0],[0,-1],[-1,0]].findIndex(([ee,ae])=>ce[i($+ee,le+ae)]?.t==="road"),O=Math.max(0,Me)*o/2;fe.rotation.y=O,q.add(fe),s("slab",$,.008,le,.985,.045,.985,13222837),e($,le,1.25,1.25,.034);for(let ee of[-1,1])for(let ae of[-1,1])Z.m33!=="stadium"&&(Z.m33!=="tower"||ee*ae>0)&&t($+ee*.41,le+ae*.41,.2,.03),s("lamp",$+ee*.33,.1,le+ae*.43,.014,.03,.014,16768166),s("pole",$+ee*.33,.06,le+ae*.43,.008,.08,.008,4871772);let I=1;if(Z.m33==="wheel"){let ae=new Nt;ue(fe,B,l,0,0,0),ae.position.y=.96,fe.add(ae),ue(ae,L,l,0,0,0),ue(ae,D,h,0,0,0);let se=new Mt(f,g,C);se.castShadow=!0,se.frustumCulled=!1,ae.add(se);for(let Pe=0;Pe<C;Pe++)se.setColorAt(Pe,new we(R[Pe%6]));N.push({wheel:ae,pods:se}),W("box",0,.075,.36,.34,.1,.13,15986144),W("lamp",0,.135,.36,.3,.012,.1,16767392),I=1.6}else if(Z.m33==="concert"){W("disc",0,.06,0,.86,.06,.86,12169376),W("disc",0,.1,-.02,.76,.03,.76,14604232),W("drum",0,.21,-.02,.66,.2,.66,7114136),W("disc",0,.325,-.02,.72,.035,.72,16052196);for(let ee=0;ee<(r?14:26);ee++){let ae=2*o*ee/(r?14:26);W("box",.345*c(ae),.21,-.02+.345*a(ae),.014,.2,.03,10513733,-ae)}W("ring",0,.35,-.02,.7,.008,.7,16767392),[[-.3,.33,-.13,0,.32],[-.12,.33,.02,1,.14],[.08,.33,.16,2,-.04]].forEach(([ee,ae,se,Pe,oe])=>{ue(fe,M[Pe],u,ee,ae,se,1,1,1,0,oe,0),ue(fe,m,l,ee,ae+[.69,.54,.4][Pe],se,.018,[1.42,1.1,.82][Pe],.018)}),I=1.7}else if(Z.m33==="stadium"){ue(fe,G,Se,0,0,0,1,1,.86),ue(fe,pe,Be,0,.004,0,.93,1,.93),ue(fe,V,u,0,0,0,1,1,.86),ue(fe,J,l,0,0,0,1,1,.86),ue(fe,me,p,0,.235,0,1,.86,1,o/2),W("box",0,.1,.425,.2,.14,.07,2912120),W("lamp",0,.1,.462,.14,.07,.004,16767392),W("box",0,.178,.432,.26,.014,.09,15986661),W("box",-.41,.225,0,.016,.085,.16,1779760),W("lamp",-.4,.225,0,.004,.066,.142,11070719);for(let ae of[-1,1])for(let se of[-1,1])ue(fe,m,l,ae*.42,.26,se*.39,.014,.48,.014,se*-.05,0,ae*.05),ue(fe,v,l,ae*.41,.505,se*.377,.085,.05,.014,0,Math.atan2(-ae,-se),0),ue(fe,v,p,ae*.404,.505,se*.37,.074,.04,.006,0,Math.atan2(-ae,-se),0);I=.55}else if(Z.m33==="tower"){let ae=r?10:16;W("disc",0,.07,0,.8,.09,.8,14276043),W("drum",0,.19,0,.58,.17,.58,6258056),W("disc",0,.285,0,.66,.03,.66,15921386),W("pole",0,5.4*.5,0,.11,5.4,.11,14672866);let se=Pe=>.105+.2*Math.pow(Math.abs(Pe-.62)/.62,1.7);for(let Pe of[-1,1])for(let oe=0;oe<ae;oe++)for(let Ie=0;Ie<8;Ie++){let ke=Ie/8,be=(Ie+1)/8,Ne=2*o*oe/ae+Pe*ke*2.1,Je=2*o*oe/ae+Pe*be*2.1,We=new k(se(ke)*c(Ne),.3+ke*(5.4-.6),se(ke)*a(Ne)),Fe=new k(se(be)*c(Je),.3+be*(5.4-.6),se(be)*a(Je)),ct=We.clone().add(Fe).multiplyScalar(.5),K=Fe.clone().sub(We),Te=K.length(),Ue=new bn().setFromQuaternion(new un().setFromUnitVectors(new k(0,1,0),K.normalize()));s("pole",$+ct.x,ct.y,le+ct.z,.011,Te,.011,15790831,Ue.x,Ue.y,Ue.z)}for(let Pe=1;Pe<6;Pe++)W("disc",0,.3+Pe*.78,0,.23,.012,.23,13028812);W("disc",0,5.4-.42,0,.5,.03,.5,16053230),W("drum",0,5.4-.32,0,.58,.17,.58,5534334),W("disc",0,5.4-.225,0,.68,.028,.68,16053230),W("drum",0,5.4-.14,0,.46,.13,.46,5534334),W("disc",0,5.4-.065,0,.52,.026,.52,16053230),W("ring",0,5.4-.25,0,.69,.012,.69,16762995),W("ring",0,5.4-.42,0,.51,.012,.51,10479359),W("pole",0,5.4+.4,0,.035,.9,.035,15264229),W("pole",0,5.4+.95,0,.014,.36,.014,14182988),W("lamp",0,5.4+1.14,0,.03,.035,.03,16732224),I=5.4+1.1}else W("disc",0,.055,0,.96,.05,.96,14209732),W("rail",0,.11,0,.925,.08,.925,15659242),W("ring",0,.155,0,.93,.008,.93,16769192),ue(fe,x,d,0,.14,0,1,1.18,1).renderOrder=3,ue(fe,z,l,0,0,0),ue(fe,Y,w,0,0,0),ue(fe,f,p,0,.44,0,.045,.045,.045),W("box",0,.1,.47,.16,.12,.07,15855591),W("lamp",0,.1,.508,.07,.08,.004,16767392),I=.76;n.set(i($,le),I);function W(ee,ae,se,Pe,oe,Ie,ke,be,Ne=0){let Je=c(O),We=a(O);s(ee,$+ae*Je+Pe*We,se,le+Pe*Je-ae*We,oe,Ie,ke,be,0,O+Ne)}}return{place:xe,clear(){N=[]},step(Z,q){let ce=Z*.11;h.color.setHSL(Z*.021%1,.62,.62).multiplyScalar(.25+q*2.3),p.color.set(16767392).multiplyScalar(.3+2.4*q),Se.emissiveIntensity=.1*q,Be.emissiveIntensity=.75*q,d.opacity=.27+.1*q;for(let{wheel:$,pods:le}of N){$.rotation.z=ce;for(let fe=0;fe<C;fe++){let Me=2*o*fe/C;T.compose(new k(.62*c(Me)-.075*a(ce),.62*a(Me)-.075*c(ce),0),E.setFromEuler(S.set(0,0,-ce)),new k(.085,.095,.085)),le.setMatrixAt(fe,T)}le.instanceMatrix.needsUpdate=!0}}}}function Hp({shape:s,block:e,pole:t,shadow:n,tree:i,rnd:r,heightMap:o,key:a}){let{PI:c,sin:l,cos:u,floor:d}=Math;function h(m,f,_){s("slab",m,0,f,.97,.03,.97,7769163);for(let b of[-1,1])e(m,.021,f,1.17,.018,.09,13483679,b*.785);for(let b=0;b<5;b++)i(m+u(b*1.256)*.357,f+l(b*1.256)*.355,.33+r()*.31);if(_===9)t(m,.07,f,.46,.115,13946294),t(m,.13,f,.392,.012,5224125),t(m,.18,f,.068,.18,14338467),t(m,.27,f,.18,.04,14997947);else for(let b of[-1,1])e(m+b*.16,.05,f,.05,.08,.25,11697222)}function p(m,f,_,b,x=!1){let A=4672333,M=12368302,T=14999764,E=(y,w,C,R,P,L,D,B)=>s(D===A?"asphalt":D===M?"slab":"box",m+(B?C:y),w,f+(B?y:C),B?L:R,P,B?R:L,D);s("asphalt",m,-.008,f,.55,.05,.55,A),b||s("slab",m,-.014,f,.99,.03,.99,8621413);let S=_.toString(2).split("1").length-1;for(let y=0;y<4;y++)if(_&1<<y){let w=y<2?1:-1,C=y%2;E(.37*w,.003,0,.27,.028,.55,A,C);for(let R of[-1,1])E(.393*w,.0175,.23*R,.218,.0013,.011,T,C),E(.39*w,.013,.318*R,.22,.052,.085,M,C);if(S>=3){E(.442*w,.0175,w*(C?1:-1)*.123,.021,.0013,.201,T,C);for(let R of[-1,1])E(.34*w,.041,.32*R,.074,.006,.042,14065988,C);for(let R=-3;R<=3;R++)E(.34*w,.0175,R*.057,.074,.0013,.027,T,C)}else{for(let R=0;R<3;R++)E((.085+R*.17)*w,.0175,0,.087,.0013,.009,15123043,C);for(let R of[-1,1])E(.14*w,.0175,R*.23,.278,.0013,.011,T,C),E(.135*w,.015,R*.316,.284,.045,.08,M,C)}}if(!b&&S>=3)for(let y of[-1,1])t(m+y*.303,.125,f+y*.3,.014,.225,4543329),e(m+y*.303,.25,f+y*.3,.04,.089,.038,2305332),e(m+y*.303,.3,f+y*.3,.056,.008,.063,2966083);if(!b&&S<=2){let y=_&2?1:0;if(_===5||_===10)for(let L of[-1,1]){E(0,.04,.344*L,.997,.004,.011,14724163,y),E(0,.034,.28*L,.996,.013,.011,9934738,y),E(-.207,.0175,.257*L,.086,.001,.028,2305587,y);for(let D=0;D<6;D++)E(-.243+D*.014,.018,.257*L,.005,.001,.026,9342344,y)}(m*3+f)%3===0&&t(m+(y?.115:0),.0178,f+(y?0:.115),.036,.0017,2698800);for(let L of[-1,1])E(.081,.037,L*.283,.057,.008,.019,4606025,y);let w=_&2?1:0,C=(m+f)%2===0?1:-1;if(!x)for(let L of[-1,1])i(m+(w?.414:.23*L),f+(w?.23*L:.414),.28+r()*.14);let R=m+(w?-.373:.05*C),P=f+(w?.05*C:-.373);t(R,.182,P,.009,.314,5464420),e(R+(w?.06:0),.343,P+(w?0:.06),w?.145:.021,.013,w?.021:.145,3622483),s("lamp",R+(w?.12:0),.337,P+(w?0:.12),w?.043:.017,.009,w?.017:.043,16771802);for(let L=0;L<3;L++){let D=-.36+.29*L;x||s("shrub",m+(w?.437:D),.05,f+(w?D:.437),w?.1:.17,.1,w?.17:.1,8231512)}}if(b){for(let y of[-1,1]){let w=_===10?1:0;E(0,.088,y*.333,1,.022,.018,11450292,w);for(let C=0;C<6;C++)E(-.47+C*.167,.067,y*.333,.011,.071,.011,5595237,w)}e(m,-.048,f,_===10?.68:1,.074,_===10?1:.68,6715009),e(m,-.163,f,.135,.26,.47,5400696)}}function g(m){let{x:f,y:_,t:b,v:x,l:A}=m,M=.55;if(s("slab",f,-.003,_,.98,.049,.98,12368560),s("slab",f,.025,_,.84,.014,.84,11053468),n(f,_,1.28,1.23,.034),b!=="wind"&&b!=="light")for(let T of[-1,1])n(f+.282*T,_,.49,.91,.035),n(f,_+.279*T,.91,.49,.035);if(b==="shop"&&x===4&&A===1){for(let T=0;T<3;T++){let E=.774-T*.083,S=.696-T*.048,y=.121+T*.16;s("glass",f-.018*T,y,_-.022*T,E,.15,S,5335156),e(f-.018*T,y+.071,_-.022*T,E+.092,.028,S+.107,14075824);for(let w=-6;w<=6;w++){let C=w*E/13;e(f+C-.018*T,y,_+S*.5+.014-.022*T,.012,.139,.04,10054467),e(f+E*.5+.015-.018*T,y,_+C*.84-.022*T,.039,.14,.012,11764818)}for(let w of[-1,1])e(f+w*.24,y+.096,_+S*.5+.023-.022*T,.14,.034,.047,6388290),e(f+E*.5+.02-.018*T,y+.096,_+w*.223,.052,.034,.174,5269048)}e(f-.136,.543,_-.03,.294,.107,.292,4740186);for(let T=-5;T<=5;T++)e(f+.11+T*.035,.639,_+.07,.015,.021,.32,10647109);for(let T of[-1,1])for(let E of[-1,1])t(f+.11+T*.17,.579,_+.07+E*.147,.014,.113,7625541);M=.65}else if(b==="hall")M=2.73;else if(b==="light"){t(f,.093,_,.428,.127,8947847);for(let T=0;T<36;T++)t(f,.156+T*.034,_,.354-T*.00445,.0346,d(T/9)%2?9714476:15789795);for(let T=0;T<5;T++){let E=T*1.44,S=.167-.02*T;e(f+S*l(E),.316+T*.214,_+S*u(E),.045,.097,.017,3226944,E),e(f+S*l(E),.266+T*.214,_+S*u(E),.061,.012,.034,10657426,E)}t(f,1.375,_,.247,.038,13422020),t(f,1.406,_,.34,.029,4541264),t(f,1.485,_,.17,.143,14921831);for(let T=0;T<16;T++){let E=c*T/8;t(f+.16*l(E),1.455,_+.16*u(E),.006,.085,3422529);let S=E+c/16;e(f+.16*l(S),1.498,_+.16*u(S),.067,.009,.009,3422529,S),T%2===0&&t(f+.087*l(E),1.505,_+.087*u(E),.014,.171,2568249)}t(f,1.586,_,.23,.029,3554885),s("pine",f,1.637,_,.254,.096,.254,9515287),t(f,1.719,_,.012,.116,4736840),e(f,.133,_+.168,.09,.167,.029,4341556),e(f,.058,_+.23,.118,.049,.134,11645353),s("brick",f-.29,.125,_-.203,.243,.213,.286,14602166);for(let T of[-1,1])s("roof",f-.29+T*.067,.266,_-.203,.166,.023,.332,10176821,0,0,-T*.43);s("glass",f-.29,.129,_-.054,.14,.082,.008,3626344),M=1.77}else if(b==="wind")t(f,.04,_,.32,.07,15264216),t(f,.745,_,.055,1.46,15461855),e(f,1.467,_,.115,.096,.213,15002600),M=1.54;else if(b==="mill"){s("brick",f,.26,_,.76,.46,.7,7890263);for(let T=-2;T<=2;T++)e(f+T*.135,.244,_+.357,.008,.384,.023,10132372),s("glass",f+.384,.31,_+T*.115,.018,.145,.099,4216671);for(let T=-1;T<=1;T++)s("roof",f+T*.244,.525,_,.256,.054,.74,11580852,0,0,.19),e(f+T*.244,.236,_+.36,.189,.254,.025,4477274);for(let T=0;T<2;T++)for(let E=0;E<5;E++)t(f+T*.18-.27,.596+E*.12,_-.237,.095,.12,E%2?12605506:15129534);M=1.12}else if(b==="home"&&A===1&&x%3!==0){let T=[15853519,13808018,15130313,15920607][x%4],E=[5796742,10050882,5465202,12280898,12417094][x%5],S=.34+x%2*.147;s(x%2?"brick":"box",f,S*.5+.03,_,.586,S,.54,T),e(f,.065,_,.605,.072,.555,9471609);for(let y=0;y<6;y++)e(f,S+.039+y*.023,_,.555-y*.091,.026,.536,T);e(f,S+.215,_,.037,.044,.667,E),e(f,.266,_+.323,.205,.028,.148,5523777),e(f,.057,_+.328,.231,.043,.104,10787980);for(let y of[-1,1]){s("roof",f+y*.168,S+.116,_,.386,.057,.645,E,0,0,-y*.48),e(f+y*.299,.244,_,.024,.14,.353,14933196);for(let w=-1;w<=1;w++)s("glass",f+y*.308,.244,_+w*.119,.018,.119,.098,3098703);e(f+y*.319,S+.047,_,.03,.036,.644,5133136);for(let w=0;w<=x%2;w++)e(f+y*.172,.21+w*.16,_+.28,.172,.112,.023,15591390),s("glass",f+y*.172,.21+w*.16,_+.294,.148,.088,.018,3098447),e(f+y*.172,.21+w*.16,_+.305,.01,.091,.01,14933972),e(f+y*.172,.155+w*.16,_+.299,.175,.016,.04,13289145);e(f+y*.315,.2,_+.24,.014,.336,.014,6185053)}e(f,.142,_+.275,.102,.211,.02,9002048),s("brick",f-.15,S+.176,_-.12,.07,.262,.087,11902856),e(f-.15,S+.306,_-.12,.085,.021,.101,5657682),e(f+.017,.142,_+.29,.04,.1,.006,5718062),e(f,.195,_+.294,.057,.044,.008,7897468),e(f,.045,_+.339,.12,.025,.224,13287335),M=S+.23;for(let y of[-1,1])e(f+.249*y,.077,_+.417,.298,.081,.042,7898429),e(f+.285*y,.19,_+.288,.018,.3,.016,16313560);if(x%2){s("glass",f+.18,S+.154,_-.02,.204,.023,.335,1587012,0,0,-.48);for(let y=-2;y<=2;y++)s("box",f+.184,S+.168,_-.02+y*.079,.201,.004,.005,10332327,0,0,-.48)}for(let y=-3;y<=3;y++)e(f+y*.076,.086,_-.409,.071,.09,.037,7430726)}else{let T=b==="home",E=b==="clinic",S=b==="school",y=A===3?16:A===2?8+x%4:E||S?4:T?3:2+x%3,w=A===3?.62:.63+x%3*.06,C=.596+x%2*.112,R=[13156790,14934485,14337970,7898249,10387564,12041665][x%6],P=T||x%3===0,L=E?12602946:S?14129220:x%2?10780760:6584193;for(let D=0;D<y;D++){let B=.127+D*.161;if((D===5||D===10)&&(w-=.055,C-=.055),!P&&A>1)for(let U=-4;U<=4;U++)e(f+U*w*.116,B,_+C*.5+.007,.006,.163,.019,8819605),e(f+w*.5+.007,B,_+U*C*.116,.019,.163,.006,9018276);if(T&&A>1){e(f-.126,B,_+C*.511,.069,.162,.063,12098433);for(let U=-3;U<=3;U++)e(f+.061+U*.061,B-.018,_+C*.5+.074,.005,.068,.007,3491142);e(f+.061,B+.014,_+C*.5+.074,.386,.009,.01,4741988),e(f+.061,B-.056,_+C*.5+.04,.393,.019,.096,12893352)}if(D===0&&e(f,.046,_,w+.061,.032,C+.071,6841436),P&&D>0&&D%2===1)for(let U of[-1,1]){e(f+U*w*.518,B-.013,_,.052,.024,C*.86,11646900),e(f+U*w*.569,B+.021,_,.008,.012,C*.86,2701111);for(let z=-2;z<=2;z++)e(f+U*w*.57,B,_+C*z*.197,.008,.047,.008,4737863)}s("glass",f,B,_,w,.17,C,[3560801,4613748,2506061,4812154][(x+D%3)%4]),e(f,B+.068,_,w+(P?.045:.014),P?.042:.018,C+(P?.045:.014),D===1?L:R);for(let U of[-1,1])P?(e(f+U*w*.414,B,_-C*.5,.073,.163,.026,R),e(f-w*.5,B,_+U*C*.353,.021,.163,.115,R)):(e(f+U*w*.423,B,_+C*.497,.027,.164,.034,4410188),e(f+w*.497,B,_+U*C*.438,.03,.164,.032,4804690));for(let U=-2;U<=2;U++)e(f+U*w*.228,B,_+C/2,.016,.139,.032,U%2===0?R:L),e(f+w/2,B,_+U*C*.228,.025,.143,.016,R);D%2===1&&y>=4&&P&&(e(f,B-.025,_+C/2+.038,w*.91,.024,.087,15394517),e(f,B+.014,_+C/2+.074,w*.91,.014,.021,5925738)),D%3===1&&P&&(e(f-.052,B+.092,_+C*.55,w*.77,.03,.07,5862473),e(f+w*.52,B+.093,_-.06,.068,.039,C*.65,6718024))}M=.032+y*.161,e(f,M,_,w*.91,.046,C*.88,9345176),e(f-.093,M+.053,_-.078,.245,.093,.19,R);for(let D=0;D<3;D++)e(f+.13,M+.047,_+D*.091-.11,.116,.054,.073,13817546);for(let D of[-1,1])e(f+D*w*.476,M+.035,_,.024,.074,C,13947848),e(f,M+.035,_+D*C*.476,w,.074,.024,14868434);for(let D=0;D<3;D++)t(f+.142,M+.084,_+D*.091-.11,.054,.014,4607310),e(f-.08,M+.069,_+.16+D*.028,.19,.012,.013,6844525);if(A===3){for(let D=0;D<4;D++)e(f-.04,M+.155,_+.184-D*.12,.446,.029,.056,4740962),e(f-.04,M+.127,_+.184-D*.12,.406,.018,.033,9872294);for(let D of[-1,1])e(f+D*.196,M+.084,_-.034,.012,.153,.435,13817546)}if(A>1&&t(f-.12,M+.2,_-.092,.012,.32,5397080),!T){for(let D=-1;D<=1;D++)e(f+D*.108,.118,_+C*.5+.029,.012,.16,.03,4206372);e(f,.037,_+C*.5+.052,.438,.047,.136,8879987)}if(E&&(e(f,M+.169,_,.232,.059,.045,14627872),e(f,M+.169,_,.064,.222,.045,14627872)),y<5)for(let D=-3;D<=3;D++)s("box",f+D*.074,.21,_+C*.5+.045,.075,.02,.102,D%2?16181964:L,.29)}if(!["light","hall","mill"].includes(b)){for(let T of[-1,1])i(f+.384*T,_+.349,.22+r()*.23);e(f-.4,.08,_-.095,.076,.098,.42,6323513)}o.set(a(f,_),M)}function v(m,f){for(let _ of[-1,1]){for(let b=0;b<17;b++)e(m+.028+b*.047,-.069,f+_*.267,.045,.023,.132,b%3?11041111:10250051);for(let b=0;b<5;b++)t(m+.058+b*.184,-.144,f+_*.31,.022,.227,5199184),t(m+.058+b*.184,-.029,f+_*.31,.024,.013,14735034)}e(m-.148,-.031,f,.324,.04,.157,9663323);for(let _=-8;_<=8;_++)e(m+.035,-.066,f+_*.04,.147,.035,.039,9791305)}return{road:p,garden:h,building:g,wharf:v}}var Gp=globalThis.maruAssets31["assets/Facade27-e71705c93655.webp"];var Wp=globalThis.maruAssets31["assets/Basin26-3244aa50bbe5.webp"];var Xp=globalThis.maruAssets31["assets/Masonry-3942e8f34608.webp"];var qp=globalThis.maruAssets31["assets/Aggregate-3ffc06ab4e89.webp"];var Yp=globalThis.maruAssets31["assets/Roughcast-ef7ec169b506.webp"];var hl=class extends lt{constructor(e,t={}){super(e),this.isWater=!0;let n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,l=t.waterNormals!==void 0?t.waterNormals:null,u=t.sunDirection!==void 0?t.sunDirection:new k(.70707,.70707,0),d=new we(t.sunColor!==void 0?t.sunColor:16777215),h=new we(t.waterColor!==void 0?t.waterColor:8355711),p=t.eye!==void 0?t.eye:new k(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,v=t.side!==void 0?t.side:Hn,m=t.fog!==void 0?t.fog:!1,f=new vn,_=new k,b=new k,x=new k,A=new st,M=new k(0,0,-1),T=new pt,E=new k,S=new k,y=new pt,w=new st,C=new Ht,R=new yn(i,r),P={name:"MirrorShader",uniforms:js.merge([Oe.fog,Oe.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new st},sunColor:{value:new we(8355711)},sunDirection:{value:new k(.70707,.70707,0)},eye:{value:new k},waterColor:{value:new we(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},L=new Zt({name:P.name,uniforms:js.clone(P.uniforms),vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,lights:!0,side:v,fog:m});L.uniforms.mirrorSampler.value=R.texture,L.uniforms.textureMatrix.value=w,L.uniforms.alpha.value=a,L.uniforms.time.value=c,L.uniforms.normalSampler.value=l,L.uniforms.sunColor.value=d,L.uniforms.waterColor.value=h,L.uniforms.sunDirection.value=u,L.uniforms.distortionScale.value=g,L.uniforms.eye.value=p,n.material=L,n.onBeforeRender=function(D,B,U){if(b.setFromMatrixPosition(n.matrixWorld),x.setFromMatrixPosition(U.matrixWorld),A.extractRotation(n.matrixWorld),_.set(0,0,1),_.applyMatrix4(A),E.subVectors(b,x),E.dot(_)>0)return;E.reflect(_).negate(),E.add(b),A.extractRotation(U.matrixWorld),M.set(0,0,-1),M.applyMatrix4(A),M.add(x),S.subVectors(b,M),S.reflect(_).negate(),S.add(b),C.position.copy(E),C.up.set(0,1,0),C.up.applyMatrix4(A),C.up.reflect(_),C.lookAt(S),C.far=U.far,C.updateMatrixWorld(),C.projectionMatrix.copy(U.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(C.projectionMatrix),w.multiply(C.matrixWorldInverse),f.setFromNormalAndCoplanarPoint(_,b),f.applyMatrix4(C.matrixWorldInverse),T.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let z=C.projectionMatrix;y.x=(Math.sign(T.x)+z.elements[8])/z.elements[0],y.y=(Math.sign(T.y)+z.elements[9])/z.elements[5],y.z=-1,y.w=(1+z.elements[10])/z.elements[14],T.multiplyScalar(2/T.dot(y)),z.elements[2]=T.x,z.elements[6]=T.y,z.elements[10]=T.z+1-o,z.elements[14]=T.w,p.setFromMatrixPosition(U.matrixWorld);let H=D.getRenderTarget(),Y=D.xr.enabled,X=D.shadowMap.autoUpdate;n.visible=!1,D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(R),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(B,C),n.visible=!0,D.xr.enabled=Y,D.shadowMap.autoUpdate=X,D.setRenderTarget(H);let ne=U.viewport;ne!==void 0&&D.state.viewport(ne)}}};var{PI:Ki,sin:nr,cos:Kr,floor:Ih,abs:z_,min:Zp,max:Ph,pow:Lh}=Math;function Nh(s){let e=s;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function fl(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Fh(s,e=!0,t=!1){let n=new En(s.canvas);return e&&(n.colorSpace=Ct),t&&(n.wrapT=n.wrapS=_n),n.anisotropy=4,n}var Dh=Nh(62513),k_=Float32Array.from({length:65536},()=>Dh()),Uh=s=>s*s*(3-2*s),Rh=(s,e,t)=>s+(e-s)*t;function Oh(s,e,t){let n=Ih(s),i=Ih(e),r=Uh(s-n),o=Uh(e-i),a=(c,l)=>k_[((l&t-1)<<8)+(c&t-1)];return Rh(Rh(a(n,i),a(n+1,i),r),Rh(a(n,i+1),a(n+1,i+1),r),o)}function V_(){let e=new Uint8Array(589824);for(let n=0;n<384;n++)for(let i=0;i<384;i++){let r=i/384,o=n/384,a=4*(n*384+i),c=l=>Oh(r*l,o*l,l);e[a]=255*(.32*c(4)+.22*c(8)+.22*c(16)+.14*c(32)+.1*c(128)),e[a+1]=255*(.4*c(32)+.23*c(64)+.37*Dh()),e[a+2]=Dh()*255,e[a+3]=255}let t=new di(e,384,384);return t.wrapS=t.wrapT=_n,t.magFilter=qt,t.minFilter=Fn,t.generateMipmaps=!0,t.needsUpdate=!0,t}function jp(s){let e={value:0},t={value:0},n=Array.from({length:9},()=>({value:null}));function i(S){n.forEach((y,w)=>y.value=S[w]),t.value=1}function r(S){if(typeof Image>"u")return{value:null};let y=new Gs().load(S);return y.wrapS=y.wrapT=_n,y.flipY=!1,y.anisotropy=4,{value:y}}let o=r(Wp),a=r(Gp),c=r(Xp),l=r(qp),u=r(Yp),d=V_(),h={value:0},p={value:0};function g(S,y,w,C){let R=new $e({roughness:y,metalness:w}),P=S==="brick11",L=S==="tarmac11",D=S==="glazing22",B=S==="earth11",U=S==="granite11",z=P?c:L||B||U?l:u,H=P?"4.9":L?"2.3":B?".59":"1.86",Y=S==="stoneSlabs11"||S==="deck26",X=P?6:L?0:Y?3:-1,ne=P?"1.18":L?".94":B||U?"1.25":".39";return R.customProgramCacheKey=()=>S,R.onBeforeCompile=j=>{X>=0&&Object.assign(j.uniforms,{scanReady:t,scanColor:n[X],scanNormal:n[X+1],scanPack:n[X+2]}),j.uniforms.facade27=a,j.uniforms.basin26=o,j.uniforms.microField=z,j.uniforms.clock25=e,j.uniforms.climate=s,j.uniforms.maruGrain={value:d},j.uniforms.maruEvening=p,j.uniforms.maruWet=h,j.vertexShader=`varying vec3 maruPos; varying vec3 maruFace; varying vec2 maruUV; varying vec3 local27;varying vec2 parcel27;
`+j.vertexShader.replace("#include <project_vertex>",`
       vec4 mpos=vec4(transformed,1.);
       vec3 mnorm=normal;
       #ifdef USE_INSTANCING
         mpos=instanceMatrix*mpos;
         parcel27=instanceMatrix[3].xz;
         mnorm=normalize(mat3(instanceMatrix)*mnorm);
       #endif
       maruPos=(modelMatrix*mpos).xyz;
       maruFace=normalize(mat3(modelMatrix)*mnorm);
       maruUV=uv;local27=position;
       #include <project_vertex>`),j.fragmentShader=(X>=0?`uniform sampler2D scanColor,scanNormal,scanPack; uniform float scanReady;
`:"")+`
      uniform sampler2D maruGrain,microField,basin26,facade27;
      varying vec3 local27;varying vec2 parcel27;
      // Reflect alternate tiles for a continuous edge, keeping derivatives in the same quadrant.
      vec3 study26(vec2 st,vec2 origin){
        vec2 tex=abs(fract(st*.5)*2.-1.);
        return texture2D(basin26,origin+vec2(.008)+tex*.484).rgb;
      } uniform float clock25;
      uniform float maruEvening,maruWet;uniform vec4 climate;
      varying vec3 maruPos;
      varying vec3 maruFace;
      varying vec2 maruUV;
      float tileRand(vec2 n){vec3 p=fract(vec3(n.xyx)*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
     `+j.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       vec2 pMaru=abs(maruFace.y)>.55?maruPos.xz:vec2(abs(maruFace.x)>.6?maruPos.z:maruPos.x,maruPos.y);
       vec3 fibre=texture2D(maruGrain,pMaru*.74).rgb-.5;
       vec3 broad=texture2D(maruGrain,pMaru*.115).rgb-.5;
       vec3 micro25=texture2D(microField,pMaru*`+H+`).rgb-vec3(.50196);
       float cover25=texture2D(maruGrain,(maruPos.xz+vec2(-.071,.037)*clock25)*.009).r;
       float fade25=smoothstep(.05,1.4,maruPos.y);
       diffuseColor.rgb*=mix(.81,1.065,smoothstep(.36,.62,cover25));
       `+(D?"":`
       diffuseColor.rgb*=clamp(vec3(1.)+micro25.b*vec3(.86,.84,.79),vec3(.51),vec3(1.64));
       diffuseColor.rgb*=1.-.12*(1.-fade25)*(1.-abs(maruFace.y));
       `)+`
       `+C+(X<0?"":`
         vec2 tile29=pMaru*${P?"10.0":Y?"6.9444":"4.63"};
         float weight29=scanReady*(1.-smoothstep(4.,17.,distance(maruPos,cameraPosition)));
         vec3 pigment29=texture2D(scanColor,tile29).rgb;
         vec3 finish29=texture2D(scanPack,tile29).rgb;
         vec2 relief29=texture2D(scanNormal,tile29).rg*2.-1.;
         vec3 paint29=${P?"pigment29*vec3(.85,.78,.71)+diffuseColor.rgb*.28":Y?"diffuseColor.rgb*(.59+pigment29*1.33)+pigment29*.16":"diffuseColor.rgb*(.35+pigment29*1.64)+pigment29*.12*(1.-.64*maruWet)"};
         diffuseColor.rgb=mix(diffuseColor.rgb,paint29*(.62+.38*finish29.r),weight29*${Y?".69":".84"});
       `)+(S==="glazing22"||S==="tarmac11"?"":`
       float accumulation=climate.w*smoothstep(.45,.86,maruFace.y)*smoothstep(-.49,.18,fibre.r+.31*broad.r);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.83,.87)+fibre.g*.13,accumulation*.93);
     `)),D||(j.fragmentShader=j.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       ${X<0?"":"roughnessFactor=mix(roughnessFactor,finish29.g,weight29*.68*(1.-.87*maruWet));"}
       roughnessFactor=clamp(roughnessFactor+.25*micro25.b+.115*broad.g-.12*maruWet*smoothstep(.12,.39,broad.r),.085,1.);
     `).replace("#include <normal_fragment_maps>",`
       #include <normal_fragment_maps>
       vec2 dSlope=micro25.rg*`+ne+`;
       ${X<0?"":"dSlope=mix(dSlope,relief29*.62,weight29*.78);"}
       vec3 tangentOffset=abs(maruFace.y)>.55?vec3(dSlope.x,0.,dSlope.y):abs(maruFace.x)>.6?vec3(0.,dSlope.y,dSlope.x):vec3(dSlope.x,dSlope.y,0.);
       normal=normalize(normal+mat3(viewMatrix)*tangentOffset);
     `))},R}let v=g("earth11",.96,0,`
    float n=broad.r*.8+fibre.r*.48+broad.g*.31;
    diffuseColor.rgb*=vec3(1.)+climate.z*vec3(.47,-.19,-.2)+climate.y*vec3(-.24,.05,.02);
    diffuseColor.rgb*=vec3(.91,.95,.92)+vec3(n*1.22,n*.96,n*.51)+.58*fibre.g+.24*fibre.b;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.216,.103),smoothstep(.18,.41,n)*.83);
    float bunch=smoothstep(.29,.68,texture2D(maruGrain,pMaru*.266).r+.22*fibre.b);
    diffuseColor.rgb*=mix(vec3(.62,.73,.61),vec3(1.21,1.13,.89),bunch);
    diffuseColor.rgb*=.87+.18*micro25.b;
    vec2 ground26=maruPos.xz;
    vec3 field26=study26(ground26*.843+fibre.r*.014,vec2(.5,.5));
    vec3 sod26=pow(max(vec3(.02),field26),vec3(1.85))*vec3(.68,.94,.61);
    diffuseColor.rgb=mix(diffuseColor.rgb,sod26*mix(vec3(1.),vec3(1.37,.67,.42),climate.z),.66*smoothstep(-.10,-.004,maruPos.y));
    float h26=smoothstep(20.75,23.91,max(abs(ground26.x),abs(ground26.y)));
    if(h26>0.){
       vec2 rotated26=mat2(.87,-.492,.492,.87)*ground26;
       vec2 warp=texture2D(maruGrain,rotated26*.013).rg-.5;
       vec3 forest=study26(ground26*.093+warp.xx*.21,vec2(0.));
       vec3 clump=study26(rotated26*.151+maruPos.y*vec2(.012,.056),vec2(0.));
       vec3 leaf26=pow(mix(forest,clump,.32+.55*broad.r),vec3(1.69));
       leaf26*=vec3(.74,.72,1.27);
       leaf26=mix(leaf26,vec3(dot(leaf26,vec3(.22,.64,.14))),.34);
       leaf26=mix(leaf26,leaf26.g*vec3(1.665,.632,.18),climate.z*smoothstep(.20,.67,broad.r+.44));
       float cliff=smoothstep(.585,.939,1.-maruFace.y+.17*broad.g);
       float gap=smoothstep(2.1,5.8,maruPos.y);
       vec3 slope=mix(leaf26,vec3(.163,.161,.148)*(.71+micro25.b),cliff);
       slope*=vec3(.91,.985,1.01)+warp.x*.44;
       slope+=vec3(.016,.033,.058)*gap;
       diffuseColor.rgb=mix(diffuseColor.rgb,slope,h26);
    }
 `);v.vertexColors=!0;let m=g("concrete11",.78,.015,`
    vec3 cast26=study26(pMaru*vec2(.37,.29),vec2(.5,.0));
    float panel26=clamp(dot(cast26,vec3(.31,.56,.13))*1.75-.111,.58,1.26);
    diffuseColor.rgb*=mix(.99,panel26,smoothstep(.032,.64,maruPos.y));
    float runs=texture2D(maruGrain,pMaru*vec2(.68,.051)).g;
    float chalk=1.-.17*smoothstep(.49,.72,runs)*smoothstep(.05,.6,maruPos.y);
    diffuseColor.rgb*=mix(chalk,1.,abs(maruFace.y));
    float mDust=1.+.31*fibre.r+.11*fibre.g+.14*fibre.b+.15*broad.r;
    float mAO=mix(.74,1.,smoothstep(.01,.19,maruPos.y));
    diffuseColor.rgb*=max(.4,mDust)*mix(mAO,1.,smoothstep(.4,.95,maruFace.y));
 `),f=g("brick11",.94,0,`
    float patina=texture2D(maruGrain,pMaru*vec2(.71,.064)).g;
    diffuseColor.rgb*=.82+.24*patina+.16*broad.r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.395,.322,.253),smoothstep(.115,.31,micro25.b)*.68);
    diffuseColor.rgb*=.72+.28*smoothstep(.01,.28,maruPos.y);
 `),_=g("roof11",.81,.09,`
    vec2 q=maruUV*vec2(13.,26.);
    q.y+=mod(floor(q.x),2.)*.5;
    vec2 edge=smoothstep(vec2(.02),vec2(.17)+fwidth(q)*.38,fract(q));
    float shingle=tileRand(floor(q));
    diffuseColor.rgb*=.66+.31*edge.x+.12*edge.y+.25*(shingle-.5)+fibre.g*.21;
 `),b=g("deck26",.93,.018,`
    vec3 repair=study26(maruPos.xz*1.79,vec2(.0,.5));
    diffuseColor.rgb*=max(vec3(.24),pow(repair,vec3(1.55))*2.77);
    diffuseColor.rgb*=.91+.57*fibre.r;
 `),x=g("stoneSlabs11",.85,.015,`
    vec2 cells=pMaru*8.;
    vec2 joints=abs(fract(cells)-.5);
    float grout=smoothstep(.46-min(.25,fwidth(cells.x)*.5),.5,max(joints.x,joints.y));
    diffuseColor.rgb*=.95+.15*fibre.r+.23*fibre.g+.12*(tileRand(floor(cells))-.5)-.15*grout;
 `),A=g("tarmac11",.93,.035,`
    vec2 mid=abs(fract(pMaru+.5)-.5);
    float roadAxis=min(mid.x,mid.y);
    float aggregate=texture2D(microField,pMaru*.17).b;
    float patches=smoothstep(.04,.29,broad.r+aggregate*.29+fibre.g*.09);
    diffuseColor.rgb*=1.-maruWet*(.36+.29*patches);
    diffuseColor.rgb*=.83+.32*aggregate;
    float wear=abs(abs(roadAxis-.117)-.043);
    diffuseColor.rgb*=1.+.28*fibre.g+.29*fibre.b+.32*broad.g+.24*fibre.r;
    diffuseColor.rgb*=.81+.26*smoothstep(.005,.033,wear)-.26*smoothstep(.21,.27,roadAxis);
    vec2 travel27=mid.x<mid.y?pMaru.yx:pMaru;
    float repair27=tileRand(floor(travel27*vec2(1.45,3.72)));
    float repairMask=step(.73,repair27)*(1.-smoothstep(.37,.49,max(abs(fract(travel27.x*1.45)-.5),abs(fract(travel27.y*3.72)-.5))));
    diffuseColor.rgb*=1.065-repairMask*.177+.23*texture2D(maruGrain,travel27*vec2(.061,.436)).g;
    float fineSeam=abs(fract(travel27.x*.72+broad.g*.042+fibre.r*.011)-.5);
    diffuseColor.rgb*=.77+.23*smoothstep(.001,.005+fwidth(pMaru.x),fineSeam);
    float glance=pow(1.-clamp(normalize(cameraPosition-maruPos).y,0.,1.),4.);
    vec2 fromEye=normalize((cameraPosition-maruPos).xz+.00001);
    vec2 along=vec2(-fromEye.y,fromEye.x);
    vec2 streakUV=vec2(dot(pMaru,along)*5.,dot(pMaru,fromEye)*.67);
    float sheen=texture2D(maruGrain,streakUV*.31).g;
    float skySpec=.021+.117*maruWet;
    totalEmissiveRadiance+=glance*vec3(.76,.9,1.)*skySpec*(.22+patches+.31*sheen)*(1.-maruEvening*.66);
    float lineLight=pow(max(0.,1.-abs(roadAxis-.18-broad.r*.04)*6.),3.);
    totalEmissiveRadiance+=maruEvening*lineLight*vec3(1.,.44,.13)*(.016+maruWet*sheen*.28)*(.21+.91*patches);
 `),M=g("glazing22",.15,.39,`
    vec2 bay=vec2(pMaru.x*10.5,maruPos.y*7.47);
    float building=tileRand(floor(parcel27*4.5));
    vec2 texOrigin=vec2(.50,0.);
    float dwelling=0.;
    #ifdef FAMILY27
       // Use metre coordinates before instancing; every floor and its illumination
       // still line up when the building gets taller, rotated or re-sited.
       float axis=abs(maruFace.x)>.60?maruPos.z:maruPos.x;
       #if FAMILY27==0
         bay=vec2(axis*6.34,(local27.y-4.65)/3.03+.71);
         texOrigin=vec2(.5,.5)*step(.42,building);dwelling=1.;
       #elif FAMILY27==2
         bay=vec2(axis*6.65,(local27.y-4.59)/3.05+.71);
         texOrigin=vec2(.0,.5);dwelling=1.;
       #elif FAMILY27==1
         bay=vec2(axis*8.55,local27.y/3.34+.21);
       #else
         bay=vec2(axis*8.,local27.y/3.24+.21);
       #endif
    #endif
    vec2 cell27=floor(bay+vec2(.04,-.21));
    vec2 tile27=floor(parcel27*3.)*vec2(13.,23.);
    float r=tileRand(cell27+tile27);
    float zone27=tileRand(floor(cell27/vec2(2.,1.))+tile27);
    vec2 uv27=fract(bay+vec2(.04,-.21));
    vec2 texSlot27=mod(cell27+floor(building*16.),4.);
    vec2 trim27=mix(vec2(.05,.16),vec2(.84,.71),uv27);
    vec2 glassUV=texOrigin+.125*(vec2(texSlot27.x,3.-texSlot27.y)+vec2(trim27.x,1.-trim27.y));
    vec3 pane27=textureGrad(facade27,glassUV,dFdx(bay)*vec2(.10,-.073),dFdy(bay)*vec2(.10,-.073)).rgb;
    pane27=pow(pane27,vec3(1.97));
    diffuseColor.rgb=mix(diffuseColor.rgb,pane27,.68);
    float blinds=step(.65,r)*step(.51,fract(bay.y-.21));
    vec3 eyeVector=normalize(cameraPosition-maruPos);
    float fres=pow(max(.0,1.-abs(dot(maruFace,eyeVector))),3.);
    float part=fract(bay.x);
    float jamb=smoothstep(.016,.055+fwidth(bay.x)*.18,min(part,1.-part));
    diffuseColor.rgb*=.55+r*.725+blinds*.52;
    diffuseColor.rgb+=vec3(.04,.075,.112)*(smoothstep(.08,1.45,maruPos.y)+fres);
    diffuseColor.rgb*=.55+.45*jamb;
    vec3 refl=reflect(-eyeVector,maruFace);
    float viewAngle=abs(maruFace.x)>.6?refl.z:refl.x;
    float skyline=texture2D(maruGrain,vec2(viewAngle*.54+maruPos.y*.006,maruPos.z*.008)).r;
    float band=smoothstep(.24,.43,refl.y+skyline*.42+maruPos.y*.14);
    float depth=smoothstep(.02,.11,fract(bay.y-.22))*smoothstep(.02,.1,1.-fract(bay.y-.22));
    float frame=step(.91,fract(bay.x));
    diffuseColor.rgb*=.46+.54*depth;
    vec3 paneTint=vec3(.19,.246,.27)*frame*(1.-maruEvening)*.357;
    totalEmissiveRadiance+=paneTint;
    vec3 glassSky=mix(vec3(.063,.106,.144),vec3(.093,.061,.052),maruEvening);
    float blockId=floor(viewAngle*16.+maruPos.x*.71+maruPos.z*.68);
    float roofline=.038+.37*tileRand(vec2(blockId,floor(dot(maruFace.xz,vec2(7.,12.)))));
    float silhouette=smoothstep(roofline-.024,roofline+.014,refl.y+maruPos.y*.095);
    vec3 cloudLight=mix(vec3(.133,.191,.228),vec3(.291,.122,.062),maruEvening);
    float tint=.3+.7*silhouette;
    totalEmissiveRadiance+=cloudLight*(.24+fres*.75)*tint*jamb*depth;
    vec3 room=vec3(.046,.05,.053)*blinds*(.7+.3*sin(bay.y*75.));
    totalEmissiveRadiance+=(glassSky*(.095+.58*band+fres*.79)*(.49+r*.61)+room)*jamb;
    // Shift the back wall and furniture separately as the view moves past a room.
    vec2 uvRoom=fract(bay+vec2(.04,-.21));
    vec2 eye2=vec2(abs(maruFace.x)>.6?eyeVector.z:eyeVector.x,eyeVector.y);
    vec2 back=uvRoom-eye2*vec2(.38,.29)/max(.35,abs(dot(eyeVector,maruFace)));
    float wall25=step(.03,back.x)*step(back.x,.97)*step(.055,back.y)*step(back.y,.914);
    float lintel=1.-smoothstep(.0,.074,min(uvRoom.y,1.-uvRoom.y));
    float curtain=step(uvRoom.x,.11+r*.22)*step(.51,r);
    float object25=step(back.y,.18+.19*r)*step(.27,back.x)*step(back.x,.82);
    float occupancy27=mix(r,zone27,.56);
    float intensity27=tileRand(cell27+tile27+vec2(17.,41.));
    float threshold27=.84-.285*maruEvening+.147*(building-.5)+dwelling*.046;
    float lit25=smoothstep(threshold27-.034,threshold27+.041,occupancy27)*maruEvening;
    lit25*=.39+intensity27*.68;
    vec3 reflected27=mix(vec3(.092,.157,.219),vec3(.268,.19,.137),maruEvening)*(1.-.68*maruEvening*maruEvening);
    totalEmissiveRadiance+=reflected27*pane27*(1.78+1.1*fres)*(.34+.72*silhouette);
    totalEmissiveRadiance*=.56+.44*(1.-maruEvening);
    totalEmissiveRadiance+=jamb*.017*vec3(.42,.72,.96)*(1.-lit25);
    float blindStrip=blinds*(.42+.33*step(.5,fract(bay.y*18.)));
    vec3 inner=mix(vec3(1.,.58,.245),vec3(.94,.855,.657),smoothstep(.69,.87,r));
    if(r>.903)inner=vec3(.5,.69,.88);
    inner=mix(inner,vec3(.96,.815,.67),.26);
    float planeLight=(.16+.61*wall25+.24*smoothstep(.12,.83,back.y))*(1.-.79*object25);
    float pendant=1.-smoothstep(.038,.092,length((back-vec2(.48,.78))*vec2(.74,1.6)));
    totalEmissiveRadiance+=inner*lit25*(planeLight*(.36+1.27*intensity27)+1.13*pendant)*jamb*(1.-.57*curtain)*(1.-.52*blindStrip)*(1.-.92*lintel)*(1.-abs(maruFace.y));
    diffuseColor.rgb*=mix(vec3(.70,.75,.77),vec3(.34,.41,.49),maruEvening);
    totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(dot(totalEmissiveRadiance,vec3(.24,.62,.14))),.42*(1.-maruEvening));
    diffuseColor.rgb*=1.-.5*lintel-.18*curtain;
 `),T=g("turf32",.95,0,`
    diffuseColor.rgb*=vec3(1.)+climate.z*vec3(.42,-.12,-.3)+fibre.g*.5+fibre.r*.6;
 `),E=g("granite11",.9,0,`
    diffuseColor.rgb*=max(.25,.86+fibre.r*.8+fibre.g*.46+fibre.b*.19+maruFace.y*.16);
    diffuseColor.rgb*=.49+.51*smoothstep(-.145,-.03,maruPos.y);
 `);return{applyScans:i,facade:a,turf:T,wet:h,stone:m,rock:E,earth:v,deck:b,roof:_,glass:M,asphalt:A,pavement:x,brick:f,grain:d,evening:p,clock:e}}function H_(s,e){let t=fl(384),n=Nh(e),i=384;function r(c,l,u,d,h,p){t.lineWidth=h,t.strokeStyle=p,t.beginPath(),t.moveTo(c,l),t.lineTo(u,d),t.stroke()}function o(c,l,u,d,h,p){for(let g=0;g<p;g++){let v=n()*Ki*2,m=Math.sqrt(n()),f=c+u*Kr(v)*m,_=l+d*nr(v)*m,b=(n()-.5)*49,x=h+b-42*nr(v)*m,A=(.8+n()**2*3.7)*(s?.81:1);t.fillStyle="rgb("+[x*.91,x,x*.72].map(Math.round).join(",")+")",t.beginPath(),t.ellipse(f,_,A,A*(.58+n()*.45),v,0,Ki*2),t.fill()}}function a(c,l,u,d,h,p){let g=c+nr(u)*d,v=l-Kr(u)*d;if(r(c,l,g,v,h,"#614b37"),p===0){o(g,v,13+n()*8,9+n()*8,120+64*(1-v/i),62),o(g-2,v-5,12,8,165+n()*60,24);return}for(let m=-1;m<=1;m++)a(g,v,u*.82+m*.89+(n()-.5)*.51,d*(.52+n()*.22),h*.59,p-1)}if(s){r(192,383,189,24,5,"#5c4836");for(let c=0;c<34;c++){let l=324-c*9.1;for(let u of[-1,1]){let d=(.19+.81*(1-c/34))*(98+n()*75),h=(n()-.32)*46;r(192,l,192+u*d,l+h,2,"#574935");for(let p=0;p<14;p++){let g=p/14;o(192+g*d*u,l+h*g-n()*14,17,8+n()*10,105+c*1.2+37*g+n()*51,43)}}}}else{r(192,382,190,211,10,"#5f4934");for(let c=-4;c<=4;c++)a(191,239+n()*30,c*.277,61+n()*31,5,3);for(let c=0;c<41;c++){let l=Ki*2*n(),u=Math.sqrt(n()),d=192+Kr(l)*u*133,h=144+nr(l)*u*76;o(d,h,21+n()*22,14+n()*24,183-54*Math.sin(l)*u,176)}}return Fh(t)}function Kp(s,e){function t(o,a){let c=H_(o,a),l=new $e({map:c,roughness:.96,alphaTest:.36,side:At,shadowSide:At});return l.onBeforeCompile=u=>{u.uniforms.bayWind=s,u.uniforms.climate=e,u.vertexShader=`varying float species; uniform vec2 bayWind;
`+u.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 place=instanceMatrix[3].xz;
        species=fract(sin(dot(place,vec2(91.13,31.63)))*3187.13);
        float phase=dot(place,vec2(.72,.325));
        float force=bayWind.y*(.38+.53*sin(bayWind.x*1.39+phase)+.18*sin(bayWind.x*3.05+.78*phase));
        float topWeight=uv.y*uv.y;
        vec2 sway=vec2(force,.34*force)*topWeight;
        transformed.xy+=vec2(dot(instanceMatrix[0].xz,sway),dot(instanceMatrix[1].xz,sway));
      #endif
      `),u.vertexShader=u.vertexShader.replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      objectNormal=normalize(vec3(position.x*.78,.48+position.y*.38,.28));`),u.fragmentShader=`uniform vec4 climate; varying float species;
`+u.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float leafLight=clamp(.24+diffuseColor.g*3.9,.16,1.05);
      float crown=smoothstep(.12,.41,vMapUv.y);
      `+(o?"":`
      vec3 amber=mix(vec3(.57,.067,.019),vec3(.86,.5,.038),species);
      diffuseColor.rgb=mix(diffuseColor.rgb,leafLight*amber,.88*crown*climate.z);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.57,.66)*leafLight,crown*climate.x*step(.963,species)*.61);
      diffuseColor.rgb*=1.+climate.y*vec3(-.16,.19,-.03);
      `)+`
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.82,.88)*leafLight,climate.w*crown*.95);
      `).replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal*=faceDirection;`)},[new Vt(1,1),l]}let n=fl(96),i=n.createRadialGradient(48,48,0,48,48,48);i.addColorStop(0,"rgba(9,17,19,.77)"),i.addColorStop(.46,"rgba(14,24,28,.41)"),i.addColorStop(1,"rgba(23,28,23,0)"),n.fillStyle=i,n.fillRect(0,0,96,96);let r=new vt({transparent:!0,map:Fh(n),depthWrite:!1,toneMapped:!1});return{oak:t(!1,6821),elm:t(!1,233),fir:t(!0,113),ao:[new Vt(1,1),r]}}function Jp(s=!1){let e=new Vs(.5,s?1:2),t=e.attributes.position;for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i),a=t.getZ(i),c=.73+.46*Oh((r+o)*4,a*5,16);t.setXYZ(i,r*c+.083*o,Math.min(o*c,.356),a*c+.12*r)}e.computeVertexNormals();let n=e.attributes.normal;for(let i=0;i<t.count;i++){let r=new k().fromBufferAttribute(n,i),o=new k().fromBufferAttribute(t,i).normalize();r.lerp(o,.69).normalize(),n.setXYZ(i,r.x,r.y,r.z)}return e}function $p(s){let e=new we,t=new we,n=fl(768,384),i=n.createImageData(768,384),r=[],o=new we(2570547),a=new we(16769960),c=new we,l=new we;function u(d){let h=+!!d;if(s.environmentIntensity=d?.25:.45,s.backgroundIntensity=d?1:1.09,r[h]){s.background=s.environment=r[h];return}e.set(d?16032108:13229289),t.set(d?4215931:4685490),l.set(d?16764568:16251644);for(let v=0;v<384;v++)for(let m=0;m<768;m++){let f=4*(v*768+m),_=m/768,b=(192-v)/192,x=M=>Oh(_*M,(b*.28+.21)*M,128),A=Uh(Zp(1,Ph(0,(x(16)*.53+x(32)*.22+x(64)*.16+x(128)*.09-.48)*5.2)));if(c.copy(e).lerp(t,Lh(Ph(0,b),.63)).lerp(l,A*.76),b<0&&c.lerp(o,Zp(1,-b*8)),d&&b>0){let M=Math.hypot((_-.157)*Ki*2,(b-.08)*Ki*.5);c.lerp(a,Math.exp(-M*6.1)*.86),c.lerp(new we(1,1,.95),Math.exp(-M*M*1650))}c.convertLinearToSRGB(),i.data[f]=255*c.r,i.data[f+1]=255*c.g,i.data[f+2]=255*c.b,i.data[f+3]=255}n.putImageData(i,0,0);let p=fl(768,384);p.drawImage(n.canvas,0,0);let g=r[h]=Fh(p);g.mapping=ms,s.background=s.environment=g}return u(!1),u}function G_(){let e=new Float32Array(131072),t=Nh(9157),n=new Uint8Array(256*256*4);for(let o=0;o<44;o++){let a=2+Ih(Lh(t(),1.6)*30),c=.52+(t()-.5)*2.5,l=Math.round(a*Kr(c)),u=Math.round(a*nr(c)),d=Math.hypot(l,u)||1;if(!l&&!u)continue;let h=1/Lh(d,.62),p=t()*Ki*2,g=new Float32Array(256),v=new Float32Array(256);for(let m=0;m<256;m++){let f=2*Ki*l*m/256+p;g[m]=nr(f),v[m]=Kr(f)}for(let m=0;m<256;m++){let f=2*Ki*u*m/256,_=nr(f),b=Kr(f);for(let x=0;x<256;x++){let A=v[x]*b-g[x]*_,M=A*(1+.42*(g[x]*b+v[x]*_))*h,T=2*(m*256+x);e[T]+=M*l/d,e[T+1]+=M*u/d}}}let i=0;for(let o of e)i=Ph(i,z_(o));for(let o=0;o<256*256;o++)n[4*o]=127.5+127.5*e[2*o]/i,n[4*o+1]=127.5+127.5*e[2*o+1]/i,n[4*o+2]=255,n[4*o+3]=255;let r=new di(n,256,256);return r.wrapS=r.wrapT=_n,r.magFilter=qt,r.minFilter=Fn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function Qp({mobile:s,coast:e,grain:t}){let i=new Uint8Array(147456);for(let g=0;g<384;g++)for(let v=0;v<384;v++)i[g*384+v]=Math.round(255*e((v+.5)/384*42-21,(g+.5)/384*42-21));let r=new di(i,384,384,Vr);r.minFilter=r.magFilter=qt,r.needsUpdate=!0;let o=new hl(new Vt(140,140),{textureWidth:s?448:1024,textureHeight:s?288:640,waterNormals:G_(),waterColor:1725537,sunColor:16772297,distortionScale:1,fog:!0});o.rotation.x=-Ki/2,o.position.y=-.154,o.receiveShadow=!0;let a=o.material,c=a.uniforms;c.shore={value:r},c.broad32={value:t},c.twilight={value:0},c.darkness={value:0},a.fragmentShader=`uniform sampler2D shore,broad32; uniform float twilight,darkness;
`+a.fragmentShader;let l=a.fragmentShader.indexOf("vec4 noise = getNoise("),u=a.fragmentShader.indexOf("gl_FragColor = vec4( outgoingLight",l);if(l<0||u<l)throw Error("Water shader dependency changed");a.fragmentShader=a.fragmentShader.slice(0,l)+`
 vec2 p=worldPosition.xz;
 // Three rotated scales never line up, so the surface has no repeating lattice.
 float away=distance(eye,worldPosition.xyz);
 mat2 r1=mat2(.829,.559,-.559,.829),r2=mat2(.276,-.961,.961,.276);
 vec2 s0=texture2D(normalSampler,p*.118+vec2(.0061,-.0104)*time).rg*2.-1.;
 vec2 s1=(texture2D(normalSampler,r1*p*.437+vec2(-.019,.0145)*time).rg*2.-1.)*r1;
 vec2 s2=(texture2D(normalSampler,r2*p*1.63+vec2(.041,.033)*time).rg*2.-1.)*r2;
 vec3 calm=texture2D(broad32,p*.031+vec2(.0008,.0011)*time).rgb-.5;
 float gust=smoothstep(-.17,.2,calm.r);
 vec2 wave=(s0*.40+s1*.52+s2*.42*(1.-smoothstep(7.,26.,away)))*mix(.52,1.12,gust);
 vec3 N=normalize(vec3(wave.x*.34,1.,wave.y*.34));
 vec3 V=normalize(eye-worldPosition.xyz);
 float fresnel=.045+.90*pow(1.-clamp(dot(N,V),0.,1.),4.1);
 vec2 uv=mirrorCoord.xy/mirrorCoord.w;
 // Reflections stretch vertically on water. Limit sideways tearing.
 vec2 bend=vec2(wave.x*.010,wave.y*.026)*(1.-.55*smoothstep(8.,40.,away));
 vec3 refl=texture2D(mirrorSampler,clamp(uv+bend,vec2(.004),vec2(.996))).rgb*.6
   +texture2D(mirrorSampler,clamp(uv+bend*1.9+vec2(0.,.004),vec2(.004),vec2(.996))).rgb*.4;
 vec3 n0=vec3(s0*.5,0.)+calm*.4,n1=vec3(s1*.5,0.),n2=vec3(s2*.5,0.);
 float wet=texture2D(shore,p/42.+.5).r;
 float shallows=smoothstep(.0,.46,wet+n0.r*.07);
 float surge=.022*sin(time*.71+p.x*1.7+p.y*1.1);
 float froth=smoothstep(.335+surge,.47+surge,wet+s1.y*.05+s2.x*.045)*smoothstep(-.35,.5,s2.y+s1.x+.35);
 float glitter=pow(max(0.,dot(reflect(-sunDirection,N),V)),310.);
 float shadow=mix(.26,1.,getShadowMask());
 vec3 deep=mix(vec3(.017,.079,.099),vec3(.022,.052,.076),twilight);
 vec3 scatter=mix(deep,vec3(.085,.305,.278),shallows*shallows*.92)*(1.+calm.r*.42+s1.x*.07);
 scatter*=mix(vec3(1.),vec3(.064,.121,.19),darkness);
 vec3 outgoingLight=mix(scatter*shadow,refl,min(.94,fresnel+.22*darkness));
 outgoingLight+=sunColor*shadow*glitter*2.9;
 outgoingLight+=vec3(.67,.85,.87)*froth*.62*shadow*(1.-darkness*.92);
 `+a.fragmentShader.slice(u);let d=o.onBeforeRender,h=!0,p=-1;return o.onBeforeRender=function(...g){!h&&Math.abs(p-c.time.value)<(s?.48:.24)||(p=c.time.value,h=!1,d.apply(this,g))},{mesh:o,step(g,v,m,f){c.time.value=g,c.twilight.value=v.warm,c.darkness.value=v.dark,c.sunDirection.value.copy(m.position).sub(m.target.position).normalize(),c.sunColor.value.copy(m.color).multiplyScalar(.08+.92*m.intensity/3.2),h=h||f}}}var e0=globalThis.maruAssets31["assets/Beacon-d3c9e7b4a219.glb"];var t0=globalThis.maruAssets31["assets/TideArch-4a62ac469341.glb"];function n0(s,e,t,n){let{sin:i,cos:r,atan2:o,hypot:a,PI:c}=Math,{clamp:l,key:u}=City,d=new Set,h=s.position.clone(),p=s.position.clone().set(0,0,0),g=p.clone(),v=!1,m=0,f=0,_=p.clone(),b=0,x=0;function A(X){v=!!X&&M===7,p.set(0,0,0),v&&(d.clear(),_.copy(h),b=S,x=y,m=o(h.x-1.55,h.z+.45),f=0)}let M=-1,T,E=0,S=0,y=0,w=0,C=0,R=null,P=1;function L(){s.near=M===9?.002:M===7?.03:M>=5?.006:.065,s.fov=M>=5?l((M>=8?s.aspect<.85?65:42:M===7?52:s.aspect<.85?78:65)/P,25,90):38,s.updateProjectionMatrix()}function D(X,ne){if(d.clear(),A(!1),M=X,w=S=C=0,y=.058,R=null,P=1,L(),X<5)return;if(T=ne.roads,X>=8){S=-1.13,y=X===9?-.194:-.263;return}if(X===7){h.set(5.3,3.75,6.42),S=-.44,y=-.433;return}if(X===6){let J=1/0;t.cars.forEach((me,pe)=>{let Se=Math.hypot(me.x-2,me.z-1)+ +(me.from!==me.to)*2+Number(me.brake)*2;Se<J&&(E=pe,J=Se)}),y=.011;return}let j=[...T].map(City.xy).sort(([J,me],[pe,Se])=>a(J-2,me-2)-a(pe-2,Se-2))[0];if(!j)return;let[ie,G]=j,V=[3,0,2,1].find(J=>T.has(u(ie+City.dirs[J][0],G+City.dirs[J][1])))??3;S=[c/2,c,-c/2,0][V],h.set(ie+r(S)*.288,.112,G+i(S)*.288),y=.084}function B(){t.cars.length&&(E=(E+1)%t.cars.length),w=0,R=null}function U(X,ne){v&&(X||ne)&&A(!1),M===6?w=l(w+X,-1.45,1.45):S+=X,y=M>=8?l(y+ne,-1.32,-.036):l(y+ne,-1.47,1.32)}function z(X,ne){ne?(v&&A(!1),d.add(X)):d.delete(X)}function H(X,ne){let j=Math.round(X),ie=Math.round(ne);if(!T.has(u(j,ie)))return!1;let G=X-j,V=ne-ie;return(Math.abs(G)<=.35||T.has(u(j+Math.sign(G),ie)))&&(Math.abs(V)<=.35||T.has(u(j,ie+Math.sign(V))))}function Y(X){if(M<5)return;X=Math.min(.1,X);let ne=G=>Number(d.has(G)),j=ne("KeyW")-ne("KeyS"),ie=ne("KeyD")-ne("KeyA");if(U((ne("ArrowRight")-ne("ArrowLeft"))*X*1.32,(ne("ArrowUp")-ne("ArrowDown"))*X*.92),M>=8){let G=M===9?n.gull:n.boat,V=(M===9?.145:1.065)*(s.aspect<.85?1.21:1),J=-i(S)*V*r(y),me=r(S)*V*r(y),pe=Xn.smoothstep(G.x+J,8.32,9.38),Se=1-Xn.smoothstep(G.z+me,3.45,5.66),Be=Xn.smoothstep(G.x+J,10.47,11.78)*(1-Xn.smoothstep(G.z+me,6.6,8.1)),N=-i(y)*V+(M===9?0:Math.max(pe*Se,Be)*.95);h.set(J,N,me).add(G)}else if(M===7&&v){f=Math.min(1,f+X*.4),m+=X*.075;let G=f*f*(3-2*f),V=7.92+.97*r(m*2)+(s.aspect<.85?1.64:0),J=4.42+.96*i(m*2-.82);g.set(1.55+V*i(m),J,-.45+V*r(m)),h.copy(_).lerp(g,G);let me=-m;S=b+G*o(i(me-b),r(me-b)),y=x+G*(-o(J-.69,V)-x)}else if(M===6){let G=t.cars[E]??t.cars[0];if(!G)return;let[V,J,me,pe]=ul(G),Se=a(me,pe)||1,Be=o(me,-pe);R===null&&(R=Be),R+=o(i(Be-R),r(Be-R))*(1-Math.exp(-16*X)),S=R+w;let N=G.bus?.168:.116;h.set(V+me/Se*N,G.bus?.139:.098,J+pe/Se*N)}else{let G=X*(M===7?2.36:.192)/Math.max(1,a(j,ie)),V=h.x+G*(i(S)*j+r(S)*ie),J=h.z+G*(-r(S)*j+i(S)*ie);M===7?X>0&&(g.set((V-h.x)/X,1.94*(ne("KeyE")-ne("KeyQ")),(J-h.z)/X),p.lerp(g,1-Math.exp(-X*7.9)),h.addScaledVector(p,X),h.set(l(h.x,-20,20),l(h.y,.32,23),l(h.z,-19,19))):(H(V,h.z)&&(h.x=V),H(h.x,J)&&(h.z=J),(j||ie)&&(C+=X*9),h.y=.112+i(C)*.0021)}s.position.copy(h),s.rotation.order="YXZ",s.rotation.set(y,-S,0),M>=8&&s.lookAt(M===9?n.gull:n.boat),s.updateMatrixWorld(),e.set(h.x,0,h.z)}return{select:D,update:Y,keyDown:z,driveNext:B,flight:A,get flying(){return v},release:()=>{d.clear(),p.set(0,0,0)},turn:U,scale(X){P=l(P*X,.72,2.8),L()},get active(){return M>=5},get current(){return M},get status(){if(M>=8)return M===9?"\uAC08\uB9E4\uAE30 \uCD94\uC801":"\uBCF4\uD2B8 \uCD94\uC801";if(M===6){let X=t.cars[E]??t.cars[0];return X?(X.bus?"\uC2DC\uB0B4\uBC84\uC2A4":E%7===2?"\uD0DD\uC2DC":E%7===4?"\uBC30\uC1A1\uCC28":"\uC2B9\uC6A9\uCC28")+"  \xB7  "+(X.v<.01?"\uC815\uCC28 \uC911":Math.round(90*X.v)+" km/h"):""}return M===7?"\uACE0\uB3C4 "+Math.round(h.y*25)+" m":""}}}function i0(s,e){let t=new Ge,n=!!s.setRenderTarget&&!!s.capabilities.isWebGL2,i=n&&s.extensions.has("EXT_color_buffer_float"),r=null,o={source25:{value:null},depth25:{value:null},pixel25:{value:new Ge},planes25:{value:new Ge},lighting25:{value:new k},film25:{value:0},aerial25:{value:1},amount25:{value:1}},a=new Ns,c=new Wi(-1,1,1,-1,0,1),l=new lt(new Vt(2,2),new Zt({uniforms:o,depthTest:!1,depthWrite:!1,defines:{FAST25:e===1?1:0},vertexShader:`varying vec2 st;
     void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 st;
    uniform sampler2D source25,depth25;
    uniform vec2 pixel25,planes25;
    uniform vec3 lighting25;
    uniform float film25,aerial25,amount25;
    float depthAt(vec2 pt){
       float z=texture2D(depth25,pt).r;
       return planes25.x*planes25.y/max(.0001,planes25.y-z*(planes25.y-planes25.x));
    }
    vec3 col(vec2 pt){return texture2D(source25,pt).rgb;}
    float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
    float recess(vec2 off,float z,float reach){
      float a=z-depthAt(st-off),b=z-depthAt(st+off);
      float da=smoothstep(.04,.32,a/reach)*(1.-smoothstep(.82,3.,a/reach));
      float db=smoothstep(.04,.32,b/reach)*(1.-smoothstep(.82,3.,b/reach));
      return (da+db)*smoothstep(.035,.46,(a+b)/reach);
    }
    void main(){
      float z=depthAt(st),warm=lighting25.x,night=lighting25.y,wet=lighting25.z;
      vec3 mid=col(st);
      float focus=depthAt(vec2(.5,.516));
      focus=clamp(focus,.36,25.);
      float coc=abs(z-focus)/max(.3,z);
      float radius=(.46+3.8*film25)*smoothstep(.11,1.34,coc);
      vec2 unit=pixel25*clamp(1./(pixel25.y*850.),.77,1.73);
      float reach=clamp(z*.011,.017,.16);
      float occlusion=0.;
      if(z<44.){
        occlusion+=recess(unit*vec2(2.25,.51),z,reach);
        occlusion+=recess(unit*vec2(-.51,2.25),z,reach);
        #if FAST25==0
        occlusion+=recess(unit*vec2(4.,-3.8),z,reach*1.6);
        occlusion+=recess(unit*vec2(3.8,4.),z,reach*1.6);
        occlusion+=recess(unit*vec2(-7.3,-.3),z,reach*2.2);
        occlusion+=recess(unit*vec2(.3,-7.3),z,reach*2.2);
        #endif
      }
      vec3 soft=vec3(0.),halation=vec3(0.);
      vec2 ray=vec2(.934,.357);
      if(amount25>1.5){
        float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))*6.28318;
        ray=vec2(cos(phase),sin(phase));
      }
      #if FAST25==1
        const int taps=5;
      #else
        const int taps=10;
      #endif
      for(int j=0;j<taps;j++){
        float r=(float(j)+.55)/float(taps);
        soft+=col(st+unit*ray*sqrt(r)*max(.67,radius));
        vec3 sampleC=col(st+unit*ray*(amount25>1.5?(.75+r*r*6.3):(1.8+r*r*13.)));
        halation+=min(sampleC,vec3(5.))*smoothstep(mix(.61,.13,night),mix(1.42,.75,night),lum(sampleC));
        ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
      }
      soft/=float(taps);halation/=float(taps);
      // Provide mild highlight roll-off, soft point lights and subtle optical depth.
      float mixAmt=mix(.064,.89,smoothstep(.55,2.44,radius));
      vec3 c=mix(mid,soft,mixAmt);
      #if FAST25==1
      c*=1.-min(.31,occlusion*.134);
      #else
      c*=1.-min(.46,occlusion*.084);
      #endif
      c+=halation*(.048+.071*warm+.19*night+.051*wet);
      float l=lum(c);
      float horizon=smoothstep(6.,39.,z)*(1.-smoothstep(110.,176.,z));
      vec3 air=mix(vec3(.44,.60,.77),vec3(.875,.481,.267),warm);
      air=mix(air,vec3(.032,.076,.152),night);
      c=mix(c,air,horizon*(.030+.092*wet+.044*warm)*aerial25);
      vec3 cool=vec3(.946,.994,1.047),gold=vec3(1.027,1.005,.967);
      c*=mix(cool,gold,smoothstep(.04,.65,l));
      c=mix(vec3(lum(c)),c,1.0-.03*warm);
      // A gentle filmic shoulder and toe. Shadows stay open enough to read the lots.
      float body32=lum(c);
      c*=mix(1.,mix(.80,1.09,smoothstep(.03,.42,body32)),.8*(1.-night));
      c=mix(c,c*vec3(1.107,1.034,.98),warm*smoothstep(.135,.66,lum(c)));
      c*=mix(1.,.97+.06*smoothstep(.031,.26,lum(c)),1.-night);
      c*=1.055-.29*dot(st-.5,st-.5);
      // Eyes adapt under trees and between towers.
      if(aerial25<.5)c=mix(c,pow(c,vec3(.86))*1.16,1.-night);
      c+=vec3(.0021,.0028,.0034);
      if(amount25>1.5){
        float haze=smoothstep(2.6,17.,z)*(1.-smoothstep(39.,80.,z));
        c=mix(c,air,haze*(.016+.05*warm));
        c-=halation*(.017+.033*warm+.067*night);
        c*=.945+.061*smoothstep(.085,.57,l);
        c*=mix(vec3(.88,.96,1.02),vec3(1.027,1.,.97),smoothstep(.02,.42,l));
        c=mix(vec3(lum(c)),c,.99);
        c*=1.01-.19*dot(st-.5,st-.5);
      }
      c=max(c,vec3(.0));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
      gl_FragColor.rgb+=grain*.006;
    }`}));a.add(l);function u(d,h,p,g,v,m,f){if(!n||f===0||e===1&&!v&&!m){s.render(d,h);return}s.getDrawingBufferSize(t);let _=[0,115e4,26e5,51e5][e],b=Math.min(1,Math.sqrt(_/(t.x*t.y))),x=Math.max(1,Math.floor(t.x*b)),A=Math.max(1,Math.floor(t.y*b));if(r)(r.width!==x||r.height!==A)&&r.setSize(x,A);else{let M=Math.min(s.capabilities.maxSamples||0,e===1?2:4);r=new yn(x,A,{type:i?Qn:Gn,samples:M,depthBuffer:!0,depthTexture:new zs(x,A,Ti)}),o.source25.value=r.texture,o.depth25.value=r.depthTexture}o.pixel25.value.set(1/x,1/A),o.planes25.value.set(h.near,h.far),o.lighting25.value.set(p.warm,p.lamps,+g),o.aerial25.value=h.position.y>1?1:.38,o.amount25.value=f===3?2:1,o.film25.value=f===3?.31:f===2?1:v||m?.22:0;try{s.setRenderTarget(r),s.render(d,h)}finally{s.setRenderTarget(null)}s.render(a,c)}return u}function s0(s,e,t){let n=340137,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,{PI:r,sin:o,cos:a,sqrt:c}=Math,l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d"),d=t?11:12;for(let x=0;x<d;x++){let A=x*2.4+i()*.7,M=x?26+70*c(i()):0,T=128+a(A)*M,E=128+o(A)*M,S=15+i()*17;u.beginPath(),u.lineWidth=1.7,u.moveTo(128,128),u.quadraticCurveTo(128+a(A+.4)*M*.5,128+o(A+.4)*M*.5,T,E),u.strokeStyle="#54452f",u.stroke();for(let y=0;y<46;y++){let w=i()*r*2,C=S*(.16+i()*1.05),R=T+a(w)*C*1.25,P=E+o(w)*C*.86,L=5.5+i()*6.2,D=84+Math.floor(112*i()+30*(1-P/256));u.save(),u.translate(R,P),u.rotate(w+(i()-.5)*1.7),u.fillStyle="rgb("+Math.floor(D*.93)+","+D+","+Math.floor(D*.76)+")",u.beginPath(),u.moveTo(-L,0),u.quadraticCurveTo(0,-L*.6,L,0),u.quadraticCurveTo(0,L*.6,-L,0),u.fill(),u.restore()}}let h=new En(l);h.colorSpace=Ct,h.anisotropy=4;let p=new $e({map:h,vertexColors:!0,side:At,roughness:.91,alphaTest:.44,shadowSide:At});p.onBeforeCompile=x=>{x.uniforms.weather25=e,x.uniforms.wind25=s,x.vertexShader=`uniform vec2 wind25;varying float tree25;varying float height25;
`+x.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 place25=instanceMatrix[3].xz;
    tree25=fract(sin(dot(place25,vec2(7.483,35.14)))*5734.33);
    height25=position.y;
    #ifdef LOW32
    height25=position.y+.62;
    #endif
    float gust=sin(dot(place25,vec2(.82,.43))+wind25.x*1.52);
    transformed.xz+=position.y*position.y*wind25.y*vec2(.48*gust,.22*sin(gust*3.+wind25.x*1.36));
   `),x.fragmentShader=`uniform vec4 weather25;varying float tree25;varying float height25;
`+x.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float sunLeaf=clamp(.06+diffuseColor.g*3.63,.04,.97);
    vec3 tint25=mix(vec3(.48,.068,.014),vec3(.73,.382,.029),tree25);
    diffuseColor.rgb=mix(diffuseColor.rgb,sunLeaf*tint25,weather25.z*.93);
    diffuseColor.rgb=mix(diffuseColor.rgb,sunLeaf*vec3(.99,.606,.672),step(.948,tree25)*weather25.x*.65);
    diffuseColor.rgb=mix(diffuseColor.rgb,sunLeaf*vec3(.68,.78,.84),weather25.w*.92);
    diffuseColor.rgb*=.59+.68*smoothstep(.17,1.,height25);
    float through27=.5+.5*sin(tree25*31.4);
    totalEmissiveRadiance+=diffuseColor.rgb*(.053+.136*through27)*smoothstep(.45,1.,height25);
   `).replace("#include <normal_fragment_begin>",`
     #include <normal_fragment_begin>
     normal*=faceDirection;
   `)};function g(x,A=!1){let M=[],T=[],E=[],S=[],y=[],w=A?t?15:18:t?46:128;for(let C=0;C<w;C++){let R=2.4*C+.28*i(),P=(C+.5)/w,L=.94+.18*o(4*R+.57)+.15*a(R*2-P),D=c(1-(P*2-1)**2*.94)*(A?.4*c(i()):(.1+c(i())*.25)*(x?.78:1.1))*L,B=A?new k(a(R)*D,(P-.5)*.62,o(R)*D):new k(a(R)*D+.077*(P-.51),.325+P*.63+.045*a(3*R),o(R)*D),U=new k(a(R),A?.9+P*.4:P*1.22-.16,o(R)).normalize(),z=A?.34+i()*.12:t?.135+i()*.075:.092+i()*.066,H=new bn(i()*2.8,i()*r*2,i()*r),Y=M.length/3;for(let[X,ne]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let j=new k(X*z,ne*z*.91,0).applyEuler(H).add(B),ie=U.clone().lerp(new k(j.x,j.y-.43,j.z).normalize(),.55).normalize();M.push(j.x,j.y,j.z),E.push(.5+X*.5,.5+ne*.5);let G=A?.72+P*.42+i()*.26:(t?.56:.42)+P*.5+D*1.05+i()*.3;S.push(G*.94,G,G*.86),y.push(ie.x,ie.y,ie.z)}T.push(Y,Y+1,Y+2,Y,Y+2,Y+3)}return v(M,T,E,y,S)}function v(x,A,M,T,E){let S=new xt;S.setIndex(A);for(let[y,w,C]of[["position",x,3],["uv",M,2],["normal",T,3],["color",E,3]])w.length&&S.setAttribute(y,new it(w,C));return T.length||S.computeVertexNormals(),S}function m(){let x=[],A=[];function M(E,S,y,w){let C=S.clone().sub(E).normalize(),R=C.clone().cross(new k(1,0,0)).normalize(),P=C.clone().cross(R),L=x.length/3;for(let[D,B]of[[E,y],[S,w]])for(let U=0;U<5;U++){let z=U*r*.4,H=D.clone().addScaledVector(R,a(z)*B).addScaledVector(P,o(z)*B);x.push(...H.toArray())}for(let D=0;D<5;D++){let B=L+D,U=L+(D+1)%5;A.push(B,U,B+5,U,U+5,B+5)}}let T=k;M(new T(0,-.04,0),new T(.011,.37,0),.024,.014),M(new T(.011,.37,0),new T(-.038,.84,.012),.014,.004);for(let E=0;E<(t?5:9);E++){let S=E*2.4,y=.273+.033*E,w=new T(.006,y,0),C=new T(a(S)*.128,y+.155,o(S)*.128);M(w,C,.01,.005);for(let R of[-1,1])M(C,new T(.254*a(S+.32*R),y+.274,.254*o(S+.32*R)),.006,.0019)}return v(x,A,[],[],[])}function f(){let x=[],A=[],M=[];for(let T=0;T<(t?9:24);T++){let E=i()*6.283,S=.36+i()*.65,y=a(E)*i()*.39,w=o(E)*i()*.39,C=x.length/3,R=o(E)*.034,P=-a(E)*.034;x.push(y-R,0,w-P,y+R,0,w+P,y+.16*a(E),S,w+.16*o(E)),M.push(.24,.31,.19,.29,.36,.25,1.24,1.09,.73),A.push(C,C+1,C+2)}return v(x,A,[],[],M)}let _=new $e({vertexColors:!0,roughness:.93,side:At});_.onBeforeCompile=x=>{x.uniforms.season25=e,x.fragmentShader=`uniform vec4 season25;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.251,.053),season25.z*.5);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.78,.82),season25.w*.89);`)};let b=p.clone();return b.defines={...b.defines,LOW32:""},b.onBeforeCompile=p.onBeforeCompile,b.customProgramCacheKey=()=>"shrub32",{shrub:[g(!1,!0),b],canopy:[g(!1),p],linden:[g(!0),p],branches:[m(),new $e({roughness:.91})],tuft:[f(),_]}}var ia=globalThis.maruAssets31["assets/Street25-8898dbf6bd79.glb"];var{PI:W_,cos:dl,sin:_s,abs:X_,pow:q_,sign:Y_}=Math;function Gt(s,e=10,t=()=>1){let n=[],i=[],r=[];s.forEach(([c,l,u,d,h=.9],p)=>{for(let g=0;g<e;g++){let v=2*W_*g/e,m=_=>Y_(_)*q_(X_(_),h);n.push(l+u*m(dl(v)),c,d*m(_s(v)));let f=t(p/(s.length-1),dl(v),_s(v),c);i.push(f,f,f)}if(p)for(let g=0;g<e;g++){let v=(p-1)*e+g,m=(p-1)*e+(g+1)%e;r.push(v,v+e,m,m,v+e,m+e)}});let o=s.at(-1)[0]>s[0][0];for(let[c,l]of[[0,o],[s.length-1,!o]]){let u=n.length/3,d=c*e,[h,p]=s[c];n.push(p,h,0),i.push(...i.slice(d*3,d*3+3));for(let g=0;g<e;g++)l?r.push(u,d+g,d+(g+1)%e):r.push(u,d+(g+1)%e,d+g)}if(!o)for(let c=0;c<r.length;c+=3)[r[c],r[c+1]]=[r[c+1],r[c]];let a=new xt;return a.setIndex(r),a.setAttribute("position",new it(n,3)),a.setAttribute("color",new it(i,3)),a.computeVertexNormals(),a}function r0(s,e=.05){let t=s.attributes.position;for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),o=t.getZ(n);if(r<.222||r>.3)continue;let a=Math.max(0,Math.min(1,(i-.03)/.05)),c=1-(r-.222)/.078;t.setY(n,r+c*(a*(.052-.045*Math.abs((o+.03)/.09))-(1-a)*e*Math.min(1,Math.abs(o)/.07)*(i>-.02?1:0))),t.setX(n,i+a*c*-.012)}return s.computeVertexNormals(),s}function Jr(...s){let e=[],t=[],n=[],i=[];for(let o of s){let a=e.length/3;for(let[c,l]of[[e,"position"],[t,"normal"],[n,"color"]])for(let u of o.attributes[l].array)c.push(u);for(let c of o.index.array)i.push(c+a)}let r=new xt;r.setIndex(i);for(let[o,a]of[[e,"position"],[t,"normal"],[n,"color"]])r.setAttribute(a,new it(o,3));return r}var $r=(s,e,t,n)=>s.translate(e,t,n);function o0(){let s=(n,i,r,o)=>.93+.07*_s(o*34+r*3)-.13*Math.max(0,.13-n)/.13,e=(n,i,r,o)=>.95+.05*_s(o*41+i*4),t=n=>$r(Gt([[-.034,0,.012,.006],[0,0,.019,.012],[.032,0,.013,.007]],6,()=>.86),0,.2,.079*n);return{Torso:Gt([[-.115,.002,.142,.174,.84],[-.09,.002,.149,.181,.84],[0,0,.131,.168,.86],[.12,-.004,.107,.143,.86],[.24,0,.113,.151,.86],[.36,.008,.123,.17,.85],[.44,.007,.12,.183,.88],[.487,.002,.106,.184,.92],[.525,-.004,.086,.143,.92],[.566,-.01,.066,.084,.95],[.585,-.01,.058,.066,1]],16,s),Collar:Gt([[.535,.004,.068,.078,1],[.565,-.002,.073,.08,1],[.6,-.012,.06,.064,1],[.612,-.012,.05,.054,1]],12,()=>1),Head:Jr(Gt([[-.02,-.012,.048,.05,1],[.07,-.004,.045,.048,1],[.098,.018,.057,.05,.95],[.112,.036,.066,.05,.9],[.14,.03,.083,.063,.9],[.18,.018,.094,.073,.93],[.225,.01,.099,.077,.96],[.27,0,.097,.075,1],[.31,-.006,.08,.062,1],[.334,-.008,.046,.036,1]],14,(n,i,r,o)=>o<.09?.78:.97+.05*i),$r(Gt([[-.02,0,.017,.013],[-.008,.004,.021,.015],[.03,-.007,.008,.007]],6,()=>.96),.111,.178,0),t(1),t(-1)),Face:Jr(...[-1,1].flatMap(n=>[$r(Gt([[-.006,0,.004,.011],[.006,0,.004,.011]],6),.101,.2,.031*n),$r(Gt([[-.003,0,.004,.016],[.004,0,.003,.014]],6),.1,.224,.032*n)]),$r(Gt([[-.002,0,.004,.019],[.003,0,.004,.017]],6),.1,.139,0)),HairShort:r0(Gt([[.145,-.062,.036,.055,.95],[.19,-.044,.066,.082,.95],[.235,-.022,.09,.087,.96],[.268,.006,.112,.087,.97],[.305,.004,.106,.08,1],[.338,-.004,.083,.064,1],[.355,-.008,.042,.036,1]],14,(n,i,r)=>.82+.3*n+.08*_s(r*19))),HairLong:r0(Gt([[-.03,-.07,.034,.068,.9],[.03,-.062,.05,.086,.9],[.1,-.05,.063,.093,.92],[.18,-.04,.076,.095,.95],[.235,-.018,.096,.092,.96],[.27,.006,.115,.09,.97],[.308,.004,.108,.083,1],[.34,-.004,.084,.066,1],[.356,-.008,.042,.036,1]],14,(n,i,r)=>.78+.32*n+.1*_s(r*17)),.03),Thigh:Gt([[.02,0,.06,.06,.95],[-.03,0,.084,.078,.9],[-.13,-.002,.083,.075,.9],[-.29,.004,.069,.06,.9],[-.4,.007,.059,.053,.92],[-.44,.005,.052,.047,.95]],10,(n,i,r,o)=>.72+.3*n+.03*_s(o*50)),Calf:Gt([[.03,.004,.055,.05,.95],[-.05,0,.056,.051,.92],[-.14,-.009,.059,.051,.92],[-.3,-.006,.05,.045,.9],[-.4,.004,.051,.046,.88],[-.425,.004,.05,.045,.88]],10,(n,i,r,o)=>1-.1*n+.05*_s(o*60)),Shoe:Jr(Gt([[-.087,.05,.128,.045,.72],[-.068,.05,.13,.046,.72]],12,()=>1.9),Gt([[-.068,.05,.126,.044,.75],[-.04,.043,.114,.043,.8],[-.012,.018,.078,.041,.9],[.026,-.004,.052,.041,1]],12,()=>1)),Sleeve:Gt([[.056,0,.02,.014,1],[.045,0,.042,.032,1],[.018,0,.059,.047,1],[-.04,0,.062,.052,.96],[-.15,0,.054,.048,.94],[-.27,.002,.047,.043,.94],[-.31,.002,.043,.04,.95]],10,e),Forearm:Gt([[.03,0,.045,.041,1],[-.05,.002,.045,.041,.94],[-.18,.003,.039,.036,.93],[-.25,.002,.038,.035,.92],[-.262,.002,.035,.032,.92]],10,e),Hand:Jr(Gt([[.012,0,.022,.018,1],[-.03,.002,.032,.017,.9],[-.07,.003,.034,.016,.88],[-.115,.006,.026,.013,.9],[-.145,.008,.014,.009,1]],8,()=>.97),$r(Gt([[.02,0,.01,.009],[-.03,.008,.01,.009],[-.045,.01,.006,.006]],6,()=>.95),.032,-.05,0)),CoatTail:Gt([[-.08,0,.125,.174,.82],[-.22,-.004,.138,.182,.82],[-.38,-.01,.15,.19,.82],[-.43,-.01,.152,.192,.82]],16,(n,i,r)=>.94-.06*n+.09*dl(r*13)),Skirt:Gt([[0,0,.12,.158,.88],[-.12,0,.14,.18,.9],[-.32,0,.172,.212,.95],[-.42,0,.186,.224,.95]],20,(n,i,r)=>.9+.12*dl(i*21)),Pack:Jr(Gt([[.07,-.19,.052,.105,.6],[.11,-.198,.075,.128,.6],[.27,-.2,.08,.13,.62],[.4,-.19,.068,.118,.68],[.45,-.17,.035,.08,.85]],12,n=>.9+.12*n),Gt([[.12,-.275,.018,.09,.6],[.25,-.28,.02,.092,.6]],8,()=>.82)),Tote:Jr(Gt([[-.3,0,.055,.018,.6],[-.29,0,.13,.04,.55],[-.06,0,.125,.034,.55],[-.05,0,.11,.02,.6]],10,()=>1),Gt([[-.05,0,.05,.006,.5],[.1,0,.008,.006,.8]],6,()=>.85))}}function a0(s,e){let t={},n=new mt,i=new we,r=new $e({roughness:.81}),o=new $e({roughness:.17,metalness:.3,envMapIntensity:1.75}),a=new $e({roughness:.1,metalness:.54,envMapIntensity:1.65}),c=o0(),l=6+Object.keys(c).length,u=new $e({roughness:.86,vertexColors:!0}),d=new Ei().parseAsync(ia.buffer.slice(ia.byteOffset,ia.byteOffset+ia.byteLength),"").then(b=>{b.scene.traverse(x=>{if(!x.isMesh)return;let A=/^(Saloon|Crossover)/.test(x.name);if(!A)return;let M=new Mt(x.geometry,A?x.name.endsWith("Glazing")?a:o:r,A?120:400);M.count=0,M.frustumCulled=!1,M.receiveShadow=!0,M.instanceMatrix.setUsage(Wn),t[x.name]=M,s.add(M)});for(let[x,A]of Object.entries(c)){let M=/^(Thigh|Calf|Shoe|Sleeve|Forearm|Hand)$/.test(x),T=new Mt(A,u,M?320:160);T.count=0,T.frustumCulled=!1,T.receiveShadow=!0,T.instanceMatrix.setUsage(Wn),t[x]=T,s.add(T)}if(Object.keys(t).length!==l)throw Error("Street asset mismatch");return e(),l});d.catch(b=>console.warn("\uAC70\uB9AC \uC0C1\uC138 \uBAA8\uB378\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694.",b.message));function h(b,x,A,M,T,E,S,y,w,C=0){let R=t[b];!R||R.count>=R.instanceMatrix.count||(n.position.set(x,A,M),n.scale.set(E,S,y),n.rotation.set(0,T,C,"YXZ"),n.updateMatrix(),R.setMatrixAt(R.count,n.matrix),R.setColorAt(R.count++,i.set(w)))}function p(b,x,A,M,T,E,S,y){if(!t.Saloon)return!1;let w=E?"Crossover":"Saloon",C=M/4.7,R=T/1.87;for(let L of["","Roof","Glazing"])h(w+L,b,.017,x,A,C,.04,R,L==="Glazing"?2375244:S);let P=E?.081:.075;for(let L of[-1,1]){y(.131*M,P-.013,L*T*.525,.012,.006,.009,S),y(.131*M,P-.014,L*T*.49,.009,.003,.008,2304306),y(.037*M,P-.026,L*T*.452,M*.51,.002,.002,1647917),y(-.016,P-.01,L*T*.434,.004,.018,.004,1910570),y(0,.054,L*T*.49,M*.67,.0023,.002,10334130),y(.001,.029,L*T*.49,M*.53,.004,.004,2107952);for(let D of[-1,1])y(D*.037-.018,.051,L*T*.498,.009,.0019,.002,13027523),y(D*M*.474,.044,L*.027,.011,.006,.014,D<0?10359830:14412013)}if(y(-.36*M,P-.014,0,.006,.003,.022,11347236),y(.488*M,.036,0,.005,.009,.051,1515811),y(.502*M,.037,0,.002,.005,.019,15132375),E)for(let L of[-1,1])y(-.031,P+.001,L*.024,.071,.003,.003,2766908);return!0}let g=[3095887,14208440,8141618,5202519,12094282,7176082,2303532,15526111,9072474,4151923,11032394,5920096],v=[2568255,4148579,2369066,7169367,9142896,4868686,5597054],m=[14922895,14066300,15713956,13209449],f=[1512207,2366231,3023130,4008478,5591116];function _(b,x,A,M,T,E,S,y,w,C,R=!1){if(!t.Torso)return!1;let P=.955+.018*(y*7%6),L=T/1.82*P,D=Math.cos(M),B=-Math.sin(M),U=m[y*5%4],z=f[y*3%5],H=v[y*11%7],Y=R||C&&S===3372152?S:g[(y*5+(y>>3))%12],X=y%5===1||y%7===3,ne=R||C?0:y%6===2?1:y%6===5&&X?2:0,j=R?0:.91,ie=R?-.08:C?-.085:-.028,G=R?0:.014*Math.abs(w),V=(pe,Se,Be,N,ue,xe=0,Z=1,q=1)=>h(pe,b+L*(D*Se-B*N),A+L*(Be+G),x+L*(B*Se+D*N),M,L*q,L,L*Z,ue,xe),J=-ie*.55;V("Torso",0,j,0,Y,ie,.97+.03*(y%3)),V("Collar",0,j,0,y%3?15789282:2830134,ie),V("Head",J,j+.527,0,U,-ie*.4),V("Face",J,j+.527,0,2759704,-ie*.4),V(X?"HairLong":"HairShort",J,j+.527,0,z,-ie*.4),ne===1&&V("CoatTail",0,j,0,Y,E*.05,1,1.06+.62*Math.abs(E)),ne===2&&V("Skirt",0,j-.04,0,[3753564,7027517,4934469][y%3],E*.06,1,1+.5*Math.abs(E)),!R&&y%4===0&&V("Pack",J*.4,j,0,[2898501,8014388,5333322][y%3],ie);let me=ne===2?.86:1;for(let pe of[-1,1]){let Se=pe*E,Be=R?1.5:.47*Se*(ne?.78:1),N=R?.015:Be-(C?.82:.56)*Math.max(0,-pe*w)-.05,ue=.415*Math.sin(Be),xe=j-.415*Math.cos(Be),Z=ne===2;V("Thigh",0,j,.082*pe,Z?2894384:H,Be,me),V("Calf",ue,xe,.082*pe,Z?2894384:H,N,me),V("Shoe",ue+.405*Math.sin(N),xe-.405*Math.cos(N),.082*pe,[12170408,2434859,6965044,9278103][y%4],R?0:Math.min(0,N)*.5+.1*Math.max(0,Se));let q=R?.16:-.44*Se-.03,ce=q+(R?1.23:C?1.25:.2+.16*Math.max(0,-Se)),$=-ie*.46,le=j+.452,fe=$+.29*Math.sin(q),Me=le-.29*Math.cos(q);V("Sleeve",$,le,.176*pe,Y,q),V("Forearm",fe,Me,.18*pe,Y,ce);let O=fe+.255*Math.sin(ce),I=Me-.255*Math.cos(ce);V("Hand",O,I,.18*pe,U,ce),pe===1&&!R&&!C&&y%4===2&&V("Tote",O,I-.08,.2,[14273448,3360602,9190965][y%3],ce*.3)}return!0}return{vehicle:p,person:_,loaded:d,begin(){for(let b of Object.values(t))b.count=0},end(){for(let b of Object.values(t))b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0)}}}var sa=globalThis.maruAssets31["assets/Haesol26-5785894f60cc.glb"];function c0({style:s,palette:e,shape:t,shadow:n,tree:i,heightMap:r,key:o,mobile:a,sign:c,ready:l}){let u=new Map,d={};for(let[m,f]of Object.entries({Glass:e.glass,Wall:e.stone,Brick:e.brick,Deck:e.deck})){let _=f.clone();_.vertexColors=!0,_.onBeforeCompile=f.onBeforeCompile,_.customProgramCacheKey=()=>f.customProgramCacheKey()+"-26",d[m]=_}let h=new Ei().parseAsync(sa.buffer.slice(sa.byteOffset,sa.byteOffset+sa.byteLength),"").then(({scene:m})=>{let f={};if(m.traverse(_=>{var M;if(!_.isMesh)return;let b=/^(Maru|Pier|Corner|Villa)(Glass|Wall|Brick|Deck)$/.exec(_.name);if(!b||!_.geometry.attributes.color)throw Error("Unexpected building mesh "+_.name);let x=f[M=b[1]]??(f[M]=[]),A=_.geometry;A.computeBoundingBox(),A.attributes.uv||A.setAttribute("uv",new wt(new Float32Array(A.attributes.position.count*2),2)),x.push([_.name,A,d[b[2]],A.boundingBox.max.y])}),Object.keys(f).length!==4||Object.values(f).flat().length!==14)throw Error("Incomplete building library");for(let[_,b]of Object.entries(f)){u.set(_,b);for(let[x,A,M]of b)if(x.endsWith("Glass")){let T=M.clone(),E=["Maru","Pier","Villa","Corner"].indexOf(_);T.onBeforeCompile=S=>{S.defines={...S.defines,FAMILY27:E},M.onBeforeCompile(S)},T.customProgramCacheKey=()=>M.customProgramCacheKey()+"-facade-"+E,s[x]=[A,T]}else s[x]=[A,M]}return l(),14});h.catch(m=>console.warn("\uD574\uC194\uB9CC \uAC74\uBB3C\uC744 \uAE30\uC874 \uBAA8\uB378\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",m.message));let{hash:p}=City,g=[16710905,15331574,15983316,16378854,14870501,15988203];function v(m,f,_){let{t:b,x,y:A,l:M,v:T}=m;if(!u.size||!["home","shop"].includes(b))return!1;let E=p(x,A,653),S=p(x,A,420),y;if(b==="home"?M>1||T===3?y=S>.21||M===3?"Maru":null:(T===1||T===4||T===7||E>.73)&&(y="Villa"):M>=2?y="Pier":(T%2===0||E>.59)&&(y="Corner"),!y||Math.abs(x)+Math.abs(A)>(a?13:22)&&E>.25)return!1;let w=[[0,1],[1,0],[0,-1],[-1,0]],C=w.findIndex(([V,J])=>_[o(x+V,A+J)]?.t==="road");C<0&&(C=w.findIndex(([V,J])=>_[o(x+2*V,A+2*J)]?.t==="road"));let R=Math.max(C,0)*Math.PI/2,P=Math.cos(R),L=Math.sin(R),D=(V,J)=>[x+V*P+J*L,A+J*P-V*L],B=(V,J,me,pe,Se,Be,N,ue)=>{let[xe,Z]=D(J,pe);t(V,xe,me,Z,Se,Be,N,ue,0,R)},U=y==="Maru"||y==="Pier",z=b==="shop",H=y==="Maru"?M===3?1.275:M===1?.76:.804+.438*E:y==="Pier"?M===3?1.22:.643+.491*E:.922+.19*E,Y=(.912+.105*S)/25,X=(.901+p(x,A,55)*.112)/25,ne=H/25,j=.036,ie=0;for(let[V,J,me,pe]of u.get(y)){let Se=V.endsWith("Glass")?E<.42?12836326:16775660:g[(T+Math.abs(x+3*A))%g.length];B(V,0,j,0,Y,ne,X,Se),ie=Math.max(ie,pe*ne+j)}r.set(o(x,A),ie),B("slab",0,.013,0,.995,.045,.995,z?11709861:12565680),n(x,A,1.22,1.08,.037);let G=8+Math.abs(x+A*3)%8;if(y==="Corner"){let[V,J]=D(1.95*Y,6.941*X);c((Math.abs(x-A)+T)%8,V,j+3.46*ne,J,11.9*Y,1.03*ne,R)}else if(y==="Maru"){let[V,J]=D(0,6.27*X);B("box",0,j+39.51*ne,5.5*X,6*Y,1.47*ne,1.48*X,2373961),c(G,V,j+39.51*ne,J,5.84*Y,1.28*ne,R);for(let me of[-1,1]){let[pe,Se]=D(me*10.089*Y,-1.9*X);c(17+G-8,pe,j+32.85*ne,Se,3.38*X,3.45*ne,R+me*Math.PI/2)}}if(f>0&&y==="Maru")for(let V=-2;V<=2;V++)B("glass",V*.109,j+43.1*ne,.089,.105,.013,.093,2506581);for(let V of[-1,1]){let J=V*.389,[me,pe]=D(J,.401),Se=(z?.204:.296)+p(x,A,88+V)*.183;if(B("box",J,.047,.401,.129,.025,.115,6846035),i(me,pe,Se,.049),y==="Maru"){B("box",V*.23,.049,.319,.248,.019,.067,6714949);for(let Be=0;Be<4;Be++)B("shrub",V*(.13+.059*Be),.08,.32,.09,.08,.09,7902554)}}if(!z){for(let V=-1;V<=1;V++)B("slab",V*.049,.038,.386,.047,.005,.211,14933713);if(!U&&!a)for(let V of[-1,1]){let J=V*.21;for(let pe of[-1,1])B("box",J+pe*.071,.039,.167,.004,.004,.214,13880246);if(p(x,A,V+390)>.79)continue;let me=[14935264,4478049,9345438,2172722,13222577][(T+V+5)%5];B("box",J,.064,.172,.082,.034,.191,me),B("box",J,.088,.165,.073,.024,.107,2438203),B("box",J,.103,.163,.071,.006,.081,me);for(let pe of[-1,1])for(let Se of[-1,1])B("box",J+pe*.037,.051,.17+Se*.057,.015,.026,.031,1645602)}}return!0}return{loaded:h,place:v}}var{sin:Bh,cos:Z_,floor:l0,abs:u0,max:ra,min:pl}=Math;function Qr(s){return s*s*(3-2*s)}function Ci(s,e){let t=l0(s),n=l0(e),i=Qr(s-t),r=Qr(e-n),o=City.hash;return(o(t,n,82)*(1-i)+o(t+1,n,82)*i)*(1-r)+(o(t,n+1,82)*(1-i)+o(t+1,n+1,82)*i)*r}function zh(s,e){let t=ra(u0(s),u0(e)),n=21.43+Bh(.43*s+.38*e)*.77+1.33*(Ci(s*.25,e*.32)-.5);if(t<=19.6)return-.68;let i=Qr(pl(1,ra(0,(t-19.6)/(n-19.6))));if(t<23.85)return-.68+i*.703;let r=t+.71*Bh(.39*s-.62*e)+1.8*(Ci(s*.158,e*.14)-.5),o=Qr(pl(1,ra(0,(t-23.85)/4.3))),a=Qr(pl(1,ra(0,(r-23.7)/5.5))),c=Qr(pl(1,ra(0,(r-31)/11))),l=s*.087+1.13*Ci(e*.079,s*.051),u=e*.087+1.31*Ci(s*.06,e*.1),d=Ci(l,u),h=Ci(l*2.46+3.85,u*2.46+1.27),p=Ci(l*5.77,u*5.77)*.39+Ci(l*13.53,u*13.53)*.15,g=(.41+d*2.33+h*.77)*a*(1-c*.87),v=(1.32+Ci(s*.068-7,e*.072)*4.13+3.72*d+1.41*h)*c;return-.68+i*.703+o*(g+v+p)}function h0(s,e,t,n,i){let r=new $e({roughness:.73,metalness:.06});r.onBeforeCompile=o=>{o.uniforms.time26=n.evening,o.uniforms.city27=n.facade,o.vertexShader=`varying vec3 farPos26;varying vec3 lot27;varying vec2 repeats27;varying vec2 farUV27;
`+o.vertexShader.replace("#include <project_vertex>",`
     farPos26=(instanceMatrix*vec4(transformed,1.)).xyz;
     lot27=instanceMatrix[3].xyz;
     float width27=length(instanceMatrix[abs(normal.x)>.55?2:0].xyz);
     repeats27=vec2(max(1.,floor(width27*1.81+.5)),max(1.,floor(length(instanceMatrix[1].xyz)*1.96+.5)));
     farUV27=uv;
     #include <project_vertex>`),o.fragmentShader=`varying vec3 farPos26;varying vec3 lot27;varying vec2 repeats27;varying vec2 farUV27;uniform float time26;uniform sampler2D city27;
`+o.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 c27=vec2(farUV27.x,1.-farUV27.y)*repeats27;
    vec2 a27=vec2(step(.5,fract(dot(lot27.xz,vec2(.354,.718)))),step(.48,fract(dot(lot27.zx,vec2(.197,.493)))));
    vec2 st27=.5*a27+vec2(.005)+.49*fract(c27);
    vec3 wall27=textureGrad(city27,st27,dFdx(c27)*.49,dFdy(c27)*.49).rgb;
    float luma27=dot(wall27,vec3(.25,.6,.15));
    vec2 cell27=floor(c27*4.)+floor(lot27.xz*40.);
    float factor26=fract(sin(dot(cell27,vec2(37.93,32.27)))*1432.695);
    vec2 in26=abs(fract(c27*4.)-.5);
    float frame26=(1.-smoothstep(.29,.42,in26.x))*(1.-smoothstep(.22,.36,in26.y));
    diffuseColor.rgb*=mix(.53,1.,smoothstep(0.,1.3,farPos26.y))*(.071+pow(wall27,vec3(1.91)));
    totalEmissiveRadiance+=time26*vec3(.75,.52,.31)*smoothstep(.77,.97,factor26)*frame26*(1.-.77*luma27);
    `)},e.farBuilding=[t,r];for(let o=0;o<3;o++){let a=o*Math.PI*.5,c=Z_(a),l=Bh(a);for(let u=-19;u<=19;u++){let d=Ci(u*.19,o*4.57);if(!(d<.235))for(let h=0;h<(i?2:3);h++){let p=City.hash(u,o*5+h,81),g=City.hash(u,o*5+h,37),v=u*1.04+h*.34,m=22.71+h*.867+.14*p,f=v*c-m*l,_=-v*l-m*c,b=zh(f,_);if(b>.66||b<0||p<.153)continue;let x=.34+(.35+p*(h===0?1.38:2.98))*d,A=[14473939,15922163,14015197,13746094][u+20+h&3],M=.64+g*.327,T=a+(g-.5)*.26;s("farBuilding",f,b+x*.5-.09,_,M,x+.18,.44+g*.136,A,0,T),s("box",f,b+x+.015,_,M+.016,.036,.471+g*.136,8753035,0,T),s("box",f+.099*c,b+x+.074,_-.099*l,.32,.119,.256,11907753,0,T),g>.37&&s("box",f-.22*c,b+x*.5,_+.22*l,.105,x+.08,.596,12040630,0,T)}}}}function f0(s,e){if(!s.houses.length)return[];let{dist:t}=City,n=(r,o)=>o.reduce((a,c)=>!a||t(r,c)<t(r,a)?c:a,null),i=[...s.houses].sort((r,o)=>t(r,{x:2,y:1})-t(o,{x:2,y:1}));return["\uC724\uC2AC","\uBBFC\uC7AC","\uC11C\uC740"].map((r,o)=>{let a=i[o%i.length],c=n(a,s.shops),l=n(a,s.parks),u=n(a,[s.shops,s.factories,s.schools][o]),d=["\uC0AC\uC9C4\uAC00","\uC815\uBE44\uC0AC","\uD559\uC0DD"][o],h=a,p="\uC9D1\uC5D0\uC11C \uC26C\uB294 \uC911";return e>=6&&e<9?(p=o===2?"\uB4F1\uAD50 \uC900\uBE44":"\uCD9C\uADFC \uC900\uBE44",e>7.5&&u&&(h=u,p=o===2?"\uB4F1\uAD63\uAE38":"\uCD9C\uADFC\uAE38")):e>=9&&e<17?e>=11&&e<14?o===1&&l?(h=l,p="\uACF5\uC6D0\uC5D0\uC11C \uB3C4\uC2DC\uB77D"):o===2?(h=u||a,p=u?"\uD559\uAD50\uC5D0\uC11C \uAE09\uC2DD":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):(h=c||a,p=c?"\uB2E8\uACE8 \uAC00\uAC8C\uC5D0\uC11C \uC810\uC2EC":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):u?(h=u,p=["\uACE8\uBAA9 \uC0AC\uC9C4 \uCD2C\uC601","\uC7A5\uBE44 \uC810\uAC80","\uC624\uD6C4 \uC218\uC5C5"][o],o===2&&e<11&&(p="\uC624\uC804 \uC218\uC5C5")):p=o===2?"\uC9D1\uC5D0\uC11C \uACF5\uBD80":"\uC9D1\uC5D0\uC11C \uC791\uC5C5":e>=17&&e<20?(h=e<18.5&&c?c:a,p=h===c?"\uC800\uB141 \uC7A5\uBCF4\uAE30":"\uC9D1\uC73C\uB85C \uB3CC\uC544\uAC00\uB294 \uAE38"):e>=20&&e<23&&l?(p=["\uC57C\uACBD \uCD2C\uC601","\uACF5\uC6D0 \uB2EC\uB9AC\uAE30","\uC800\uB141 \uC0B0\uCC45"][o],h=l):(e>=23||e<6)&&(p="\uCDE8\uCE68 \uC911"),{name:r,job:d,task:p,place:h}})}function d0(s){let e=["\uD30C\uB3C4\uCEE4\uD53C","\uD574\uC194\uC11C\uC810","\uC740\uD558\uBD84\uC2DD","\uB9C8\uB8E8\uC57D\uAD6D","\uD574\uC194\uC0AC\uC9C4\uAD00","\uBC14\uB2E4\uC2DD\uB2F9","\uB2EC\uBE5B\uC81C\uACFC","\uBB3C\uACB0\uC0C1\uD68C"],t=["#69412e","#204c56","#9b3420","#146653","#242c3d","#1d476a","#9b602b","#22423f"],n=document.createElement("canvas");n.width=1024,n.height=3072;let i=n.getContext("2d");i.textAlign="center",i.textBaseline="middle";for(let h=0;h<=24;h++){let p=h*114;if(h<16&&(i.fillStyle=h<8?t[h]:"#213648",i.fillRect(0,p,1024,110),i.fillStyle=h<8?"#ffc986":"#77ccb8",i.fillRect(16,p+8,6,94),i.fillRect(1002,p+8,6,94)),i.fillStyle="#fff7e9",i.font='bold 80px "Apple SD Gothic Neo","Malgun Gothic",sans-serif',h<8){let g=Array.from(e[h]);g.forEach((v,m)=>i.fillText(v,512+(m-(g.length-1)/2)*132,p+60))}else h<16?i.fillText("\uD574\uC194  "+(93+h)+"\uB3D9",512,p+60):h===16?i.fillText("30",512,p+56):(i.fillStyle="#273f50",i.font='bold 66px "Apple SD Gothic Neo",sans-serif',i.fillText(String(84+h),512,p+56))}let r=new En(n);r.colorSpace=Ct,r.anisotropy=4;let o=new lt(new xt,new vt({map:r,alphaTest:.45,toneMapped:!1}));s.add(o);let a=[],c=[],l=[];function u(h,p,g,v,m,f,_,b=!1){let x=a.length/3,A=Math.cos(_),M=Math.sin(_);for(let[T,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(p+T*m*A/2-(b?E*f*M/2:0),g+(b?0:E*f/2),v-T*m*M/2-(b?E*f*A/2:0)),c.push(.5+T*(h>=17?.08:b?.063:.498),1-(h*114+55-52*E)/n.height);l.push(x,x+1,x+2,x,x+2,x+3)}function d(){o.geometry.dispose(),o.geometry=new xt,o.geometry.setAttribute("position",new it(a,3)),o.geometry.setAttribute("uv",new it(c,2)),o.geometry.setIndex(l.slice()),o.visible=l.length>0,a.length=c.length=l.length=0}return{sign:u,flush:d}}window.makeHarbor=(s=0)=>{let{key:e,land:t,hash:n,clamp:i,dirs:r}=City,{sin:o,cos:a,PI:c,round:l,floor:u}=Math,d=document.getElementById("world"),h=matchMedia("(pointer:coarse)").matches||innerWidth<800,p=s||(h?1:innerWidth>=1200&&globalThis.navigator?.hardwareConcurrency>=8?3:2),g=p===1,v=new il({canvas:d,antialias:!0,powerPreference:g?"low-power":"high-performance",alpha:!1}),m=1,f=0,_=0,b=0,x=performance.now();function A(Q){let ge=Q-b;b=Q,!(ge<=0||ge>240||Q-x<9e3)&&(_++,ge>(g?46:41)&&f++,!(_<90)&&(f>54&&m>.73&&(m=Math.max(.72,m*.88),M(),v.setSize(innerWidth,innerHeight,!1),ae.camera=!0),_=f=0))}function M(){let Q=[0,98e4,26e5,41e5][p];v.setPixelRatio(Math.min(devicePixelRatio,[0,1.2,1.72,2][p],Math.sqrt(Q/(innerWidth*innerHeight)))*m)}M(),v.shadowMap.enabled=!0,v.shadowMap.type=cc,v.toneMapping=gc,v.toneMappingExposure=.98;let T=i0(v,p),E=1;v.shadowMap.autoUpdate=!1,d.style.imageRendering="auto";let S=new Ns,y=new Ht(38,1,.065,185),w=k;y.layers.enable(1);let C=new ko,R=new vn(new w(0,1,0),0),P=new w,L=.5,D=.69,B=12,U=12,z=1,H=!1,Y=!1,X=!0,ne=new Nt,j=new Nt,ie=new Nt;S.add(ne,j,ie);let G=new Ao(11847631,.0205);S.fog=G,S.background=G.color;let V=new ps(16772051,3.14),J=new No(13493242,9207662,1.06),me=new ps(12048639,.25);me.position.set(7,3,-8),V.castShadow=!0,V.shadow.mapSize.setScalar(Math.min(v.capabilities.maxTextureSize,[0,1536,3072,4096][p]));let pe=[0,10,13,15][p];Object.assign(V.shadow.camera,{left:-pe,right:pe,top:pe,bottom:-pe,near:1,far:55}),V.shadow.bias=-78e-6,V.shadow.normalBias=.0024,V.shadow.radius=2.25,S.add(J,V,V.target,me);let Se={value:new pt},Be=jp(Se),N=d0(S);$p(S);let ue=new hn,xe=new Wt(.5,.5,1,12),Z=Jp(g),q=new ks(.5,1,16),ce={value:new Ge(0,.029)},$=Be.stone,le=Be.glass,fe=Kp(ce,Se),Me=[8360538,6916178,10333033,5797710,6654307,11713652,9084505,10200422],O=new we,I=new mt,W={box:[ue,$],glass:[ue,le],rock:[Z,Be.rock],pine:[q,$],pole:[xe,$],brick:[ue,Be.brick],slab:[ue,Be.pavement],roof:[ue,Be.roof],asphalt:[ue,Be.asphalt],lamp:[ue,new vt({color:16768670})],...fe,...s0(ce,Se,g),earthy:[ue,Be.turf],disc:[new Wt(.5,.5,1,g?20:36),$],drum:[new Wt(.5,.5,1,g?20:36),le],rail:[new Wt(.5,.5,1,g?20:36,1,!0),$],ring:[new Wt(.5,.5,1,36,1,!0),new vt({color:16768670})]};W.ring[1]=W.lamp[1];let ee=W.lamp[1],ae={camera:!0},se={},Pe=1;function oe(){return Pe=Math.imul(Pe,1664525)+1013904223>>>0,Pe/4294967296}function Ie(Q,ge,Le,Ve,nt,Ee,_e,Re,He=0,Ze=0,ye=0){(se[Q]??(se[Q]=[])).push([ge,Le,Ve,nt,Ee,_e,Re,He,Ze,ye])}function ke(Q,ge,Le,Ve,nt,Ee,_e,Re=0){Ie("box",Q,ge,Le,Ve,nt,Ee,_e,0,Re)}function be(Q,ge,Le,Ve,nt,Ee){Ie("pole",Q,ge,Le,Ve,nt,Ve,Ee)}function Ne(Q,ge=!0){for(let[Le,Ve]of Object.entries(se)){let[nt,Ee]=W[Le],_e=Ve.length*(nt.index?nt.index.count:nt.attributes.position.count)/3,Re=new Map;if(_e>14e3)for(let He of Ve){let Ze=u((He[0]+60)/(ge?9:24))+","+u((He[2]+60)/(ge?9:24)),ye=Re.get(Ze);ye||Re.set(Ze,ye=[]),ye.push(He)}else Re.set("all",Ve);for(let He of Re.values()){let Ze=new Mt(nt,Ee,He.length);/^(Villa|Maru|Corner|Pier)/.test(Le)&&(Ze.name=Le),Ze.castShadow=ge&&!["ao","lamp","tuft"].includes(Le),Ze.receiveShadow=Le!=="ao",Ze.frustumCulled=Re.size>1,(Le==="tuft"||Le==="ao"||Le==="shrub")&&Ze.layers.set(1),Le==="ao"&&(Ze.renderOrder=-2),He.forEach(([ye,Ke,rt,Ye,at,Ot,Xt,Bt,Tn,io],gi)=>{I.position.set(ye,Ke,rt),I.rotation.set(Bt,Tn,io),I.scale.set(Ye,at,Ot),I.updateMatrix(),Ze.setMatrixAt(gi,I.matrix),Ze.setColorAt(gi,O.set(Xt))}),Ze.frustumCulled&&(Ze.computeBoundingSphere(),Ze.boundingSphere.radius+=.2),Q.add(Ze)}}se={}}function Je(Q,ge,Le,Ve=Le,nt=.004){Ie("ao",Q,nt,ge,Le,Ve,1,16777215,-c/2)}function We(Q,ge,Le=.5,Ve=0,nt=!0){let Ee=oe(),_e=Ee<.31,Re=oe()*c,He=_e?"fir":Ee>.7?"elm":"oak",Ze=_e?[4612686,4481870,5072472,5928267][u(oe()*4)]:Me[u(oe()*8)],ye=(_e?.55+oe()*.17:.71+oe()*.36)*Le,Ke=.82+.44*n(u(Q*43),u(ge*36),410);if(nt&&!_e&&Le>.2&&Math.abs(Q)+Math.abs(ge)<(g?8:15)){let Ye=Ve===0?.022:Ve,at=ye*Ke*(Ve===0?.78:1.05);Ie("branches",Q,Ye,ge,at,Le,at,5982523,0,Re),Ie(He==="elm"?"canopy":"linden",Q,Ye,ge,at,Le,at,Ze,0,Re),Je(Q,ge,at*1.32,at*1.21,Ve===0?.041:Math.max(.002,Ve+.003));return}if(nt){be(Q,Ve+Le*.24,ge,Le*.036,Le*.48,6311993);let Ye=Ve===0;Je(Q,ge,ye*1.36,ye*1.26,Ye?.041:.003)}let rt=nt?g?3:4:2;for(let Ye=0;Ye<rt;Ye++){let at=Re+Ye*c/rt;Ie(He,Q,Ve+Le*.53,ge,ye*(.93+oe()*.14),Le*1.06,1,Ze,Ye%2?.081:-.081,at,0)}nt&&!_e&&(Ie(He,Q,Ve+Le*.71,ge,ye*.79,ye*.71,1,Ze,-c*.5+.16,Re,0),g||Ie(He,Q,Ve+Le*.55,ge,ye*.73,ye*.58,1,Ze,-c*.5+.42,Re+1.7,0))}let Fe=Be.earth,ct=(Q,ge)=>Q>4.71&&Q<6.38&&Math.abs(ge-3)<.73;function K(Q,ge){let Le=u(Q),Ve=u(ge),nt=Q-Le,Ee=ge-Ve,_e=(Re,He)=>+t(Re,He);return(_e(Le,Ve)*(1-nt)+_e(Le+1,Ve)*nt)*(1-Ee)+(_e(Le,Ve+1)*(1-nt)+_e(Le+1,Ve+1)*nt)*Ee}function Te(Q,ge){let Le=K(Q,ge),Ve=o(17*Q+ge*5)*a(12*ge-Q*3);return Math.max(Math.abs(Q),Math.abs(ge))>19.6?zh(Q,ge):Le>.6?-.014+(1-Le)*.02:-.02+(.6-Le)*(-.96+Ve*.25)}function Ue(){let Q=new Vt(96,96,g?248:412,g?248:412);Q.rotateX(-c/2);let ge=Q.attributes.position,Le=[],Ve=new we;for(let Ee=0;Ee<ge.count;Ee++){let _e=ge.getX(Ee),Re=ge.getZ(Ee),He=Te(_e,Re);ge.setY(Ee,He);let Ze=K(_e,Re);Ve.set(He>.1?He>3.6?5465962:2705474:Ze>.68?8556884:Ze>.39?11312769:4292480);let ye=.91+.11*oe()+.12*o(_e*2)*a(Re*3)+.07*o(_e*1.34+Re*.88);Ve.multiplyScalar(ye),Le.push(Ve.r,Ve.g,Ve.b)}Q.setAttribute("color",new it(Le,3)),Q.computeVertexNormals();let nt=new lt(Q,Fe);nt.receiveShadow=!0,ne.add(nt);for(let Ee=0;Ee<(g?3300:6800);Ee++){let _e=(oe()-.5)*71,Re=(oe()-.5)*71,He=Te(_e,Re);if(He>.38&&oe()<.78){let Ze=.184+oe()*.204,ye=g?2:4;for(let Ke=0;Ke<ye;Ke++){let rt=_e+.306*o(Ke*2.41)*oe(),Ye=Re+.315*a(Ke*2.41)*oe(),at=Te(rt,Ye),Ot=Ze*(.65+.61*oe());Ie(oe()>.54?"fir":"elm",rt,at+.198*Ot,Ye,Ot*.94,Ot*.921,1,[5006409,6718297,6322002,6783313][u(oe()*4)],0,oe()*c)}}else if(He<-.1&&He>-.28){if(ct(_e,Re))continue;let Ze=oe()*.18+.036;Ie("rock",_e,He+.05,Re,Ze,Ze*.83,Ze*.93,oe()<.5?7041382:9209457,oe(),oe(),oe())}}for(let Ee=-15;Ee<17;Ee++)for(let _e=-14;_e<=14;_e++)if(t(Ee,_e)){for(let[Re,He]of r)if(!t(Ee+Re,_e+He))for(let Ze=0;Ze<16;Ze++){let ye=oe()-.5,Ke=.5+oe()*.34,rt=Ee+Re*Ke+He*ye,Ye=_e+He*Ke-Re*ye,at=.033+oe()**1.67*.201,Ot=Te(rt,Ye);ct(rt,Ye)||Ot<-.44||rt>1.9&&rt<10.7&&Math.abs(Ye+1)<.67||Ie("rock",rt,Math.max(Ot,-.215),Ye,at*1.85,at*.89,at*1.5,[6446415,10789005,9079934,4413015][Ze%4],oe(),oe(),oe())}}h0(Ie,W,ue,Be,g),Ne(ne,!1)}Ue();let je=new xt,Ae=g?1050:3400,ve=new Float32Array(Ae*6);for(let Q=0;Q<Ae;Q++){let ge=(oe()-.5)*18,Le=oe()*7,Ve=(oe()-.5)*18;ve.set([ge,Le,Ve,ge+.026,Le-.113,Ve+.009],6*Q)}je.setAttribute("position",new wt(ve,3));let ze=new Os(je,new hs({color:13625582,transparent:!0,opacity:.29,depthWrite:!1}));ze.frustumCulled=!1,ze.visible=!1,S.add(ze);function ut(Q){to=Q,Rt(Q)}function Rt(Q){ze.visible=Q,Be.wet.value=Q?1:0,Be.asphalt.roughness=Q?.22:.93,Be.pavement.roughness=Q?.39:.85,X=!0}let St=Qp({mobile:g,coast:K,grain:Be.grain});S.add(St.mesh);let ni=new Ei;function Bn(Q,ge,Le,Ve=1){let nt=new Nt;return nt.position.set(ge,.025,Le),S.add(nt),nt.scale.setScalar(Ve),ni.parse(Q.buffer.slice(Q.byteOffset,Q.byteOffset+Q.byteLength),"",Ee=>{Ee.scene.traverse(_e=>{if(_e.isMesh){_e.castShadow=_e.receiveShadow=!0;let Re=_e.material.color.getHex();if([2705497,4355720,2705752].includes(Re)||/294859|427688/.test(_e.material.name)){let He=_e.material.color.clone();_e.material=le.clone(),_e.material.color.copy(He),_e.material.onBeforeCompile=le.onBeforeCompile,_e.material.customProgramCacheKey=()=>"glass-landmark"}else{let He=_e.material.color.clone();_e.material=$.clone(),_e.material.color.copy(He),_e.material.onBeforeCompile=$.onBeforeCompile,_e.material.customProgramCacheKey=()=>"cast-structure"}}}),nt.add(Ee.scene),X=!0},Ee=>console.error("Model failed",Ee)),nt}Bn(e0,0,0,1.15);let eo=Bn(t0,5.5,-1),ii=new vt({color:16768673});for(let Q of[-1,1]){let ge=new pi(Array.from({length:57},(Le,Ve)=>{let nt=Ve/56;return new w(6*nt-3,.052+5.04*nt*(1-nt),Q*(.424-.066*o(c*nt)))}));eo.add(new lt(new Hs(ge,56,.009,5,!1),ii))}let Ji=new lt(new Wt(.086,.086,.134,16),new vt({color:16765840}));Ji.position.set(7,1.485,-5),S.add(Ji);let Pn=new Map,{garden:oa,road:ir,building:aa,wharf:sr}=Hp({shape:Ie,block:ke,pole:be,shadow:Je,tree:We,rnd:oe,heightMap:Pn,key:e}),rr=[],ys="",Ln,or="",ar=[],cr=Pp({scene:S,boxG:ue,mobile:g,grain:Be.grain}),ca=null,to=!1,F=a0(S,()=>X=!0),te=Up(n,g),he=Np({scene:S,boxG:ue,mobile:g,solid:$,streets25:F}),de=Dp({scene:S,sun:V,sky:J,bounce:me,fog:G,palette:Be,lamps:ee,grain:Be.grain,mobile:g}),re=Fp({shape:Ie,block:ke,pole:be,shadow:Je,tree:We,heightMap:Pn,key:e,mobile:g,sign:N.sign}),Ce=c0({style:W,palette:Be,shape:Ie,shadow:Je,tree:We,heightMap:Pn,key:e,mobile:g,sign:N.sign,ready(){ys="",Ln&&tt&&gl(Ln,tt,Yn)}}),De=n0(y,P,te,cr.target),Xe=null,qe=null,ot=sp(S).then(Q=>bp(S,Q,g)).then(Q=>(qe=Q,Be.applyScans(Q.maps),ys="",X=!0,Ln&&tt&&gl(Ln,tt,Yn),!0)).catch(Q=>(console.warn("\uC2E4\uC0AC \uC7AC\uC9C8\uC744 \uC77D\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uAC74\uBB3C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",Q),!1)),tt,Qe=-1,dt=null,Et=0,Ft=new Zr(1,1,1,1,.16),It=Ft.clone(),Tt=It.getAttribute("position");for(let Q=0;Q<Tt.count;Q++){let ge=Tt.getY(Q)+.5;Tt.setX(Q,Tt.getX(Q)*(1-.29*ge)-.056*ge),Tt.setZ(Q,Tt.getZ(Q)*(1-.139*ge))}It.computeVertexNormals();let et=new $e({roughness:.35,metalness:.24}),kt=new $e({roughness:.18,metalness:.26}),_t=new Mt(Ft,et,120),tn=new Mt(It,kt,120),on=new Mt(ue,et,1200),$t=new Mt(xe,et,480);S.add(on,$t),on.frustumCulled=$t.frustumCulled=!1,S.add(_t,tn),_t.frustumCulled=tn.frustumCulled=!1;let bs=new $e({color:1514269,roughness:.82}),Dt=new Mt(xe,bs,480),an=new Mt(ue,new vt,480),mn=new Mt(Ft,et,120);for(let Q of[Dt,an,mn])Q.frustumCulled=!1,S.add(Q);let nn=[15658730,1909030,11120563,16119022,5989226,2375775,14277593,9185826,3422526,13223354,3103324,12159804],Kt=new Mt(W.ao[0],W.ao[1],120);Kt.frustumCulled=!1,S.add(Kt);let si=new Mt(ue,et,4560);si.frustumCulled=!1,S.add(si);function Ri(Q,ge,Le){let Ve=ge.hour>=6&&ge.hour<9||ge.hour>=17&&ge.hour<20;F.begin(),te.step(Q,(Ve?.82:1)*(ze.visible?.89:1)),he.update(te,ge,ze.visible,P,Le,Ln,y.position);let nt=0,Ee=0;ii.visible=Ji.visible=ge.lamps>.04,ii.color.set(10081791).multiplyScalar(ge.lamps*1.56),Ji.material.color.set(16764541).multiplyScalar(ge.lamps*(1.8+Math.pow(Math.max(0,a(Le*1.5)),12)*5));let _e=0;for(let Re of te.cars){let zn=function(zt,oi,Ss,Ts,ro,C0,R0,I0,Xh,P0=!1){I.position.set(He+Ss*ye-ro*Ke,Ts,Ze+Ss*Ke+ro*ye),I.rotation.set(0,-Math.atan2(Ke,ye),0),P0&&I.rotateX(c/2),I.scale.set(C0,R0,I0),I.updateMatrix(),zt.setMatrixAt(oi,I.matrix),Xh!=null&&zt.setColorAt(oi,O.set(Xh))},[He,Ze,ye,Ke]=ul(Re),rt=-Math.atan2(Ke,ye),Ye=Math.hypot(ye,Ke)||1;ye/=Ye,Ke/=Ye;let at=!Re.bus&&_e%7===2,Ot=!Re.bus&&_e%7===4,Xt=!Re.bus&&!at&&(_e%3===1||Ot),Bt=Re.bus?.318:Xt?.207:.188,Tn=Re.bus?.096:Xt?.089:.081,io=Re.bus?.084:Xt?.047:.037,gi=.044+io/2,Qi=Re.bus?Yn>=2?1150875:2455205:nn[_e%nn.length];at&&(Qi=16162861),Ot&&(Qi=15132900),I.position.set(He,.0183,Ze),I.rotation.set(-c/2,0,rt,"XYZ"),I.scale.set(Bt*1.39,Tn*1.72,1),I.updateMatrix(),Kt.setMatrixAt(_e,I.matrix),he.headlamp(He,Ze,ye,Ke,rt,Bt,Re.brake);let Zn=(...zt)=>zn(si,nt++,...zt),jn=!Ot&&!Re.bus&&F.vehicle(He,Ze,rt,Bt,Tn,Xt,Qi,Zn);jn||zn(_t,Ee,0,gi-.012,0,Bt,io,Tn,Qi);let Pi=gi+io*.5-.012,so=Re.bus?.041:.029;if(jn||zn(tn,Ee,-.007,Pi+so*.37,0,Bt*(Re.bus?.997:Xt?.804:.704),so,Tn*.951,2637903),jn||zn(mn,Ee++,-.013,Pi+so*.88,0,Bt*(Re.bus?.776:Xt?.54:.452),.006,Tn*.788,Qi),at)Zn(-.017,jn?.081:Pi+.033,0,.029,.006,.043,1581093),Zn(-.017,jn?.086:Pi+.04,0,.025,.009,.035,16768899);else if(Ot){Zn(-.043,.109,0,.132,.094,.096,15263971),Zn(-.043,.107,0,.132,.012,.097,2316422),Zn(-.11,.112,0,.003,.077,.003,4544871);for(let zt of[-1,1])Zn(-.11,.103,.026*zt,.004,.059,.003,6779251)}else if(Re.bus){for(let zt=0;zt<5;zt++)Zn(-.122+.051*zt,Pi+.014,0,.006,.038,.092,1054752);Zn(-.051,Pi+.043,0,.078,.011,.061,13096151),Zn(.015,.077,0,.271,.014,.097,15328463)}else _e%2===0&&(Zn(-Bt*.502,gi-.012,0,.006,.009,.026,7982305),Zn(-Bt*.44,Pi+.003,0,.021,.005,.068,Qi));for(let zt=0;zt<2;zt++){let oi=zt?1:-1;zn(on,_e*10+zt,oi*(Bt*.5-.002),.042,0,.008,.01,Tn*.86,2370353),zn(on,_e*10+2+zt,-.013,jn?.061:Pi+so*.33,oi*Tn*.437,.005,jn?.018:so*.91,.005,jn?2633778:Qi),zn(on,_e*10+4+zt,Bt*.185,jn?.059:Pi+.003,oi*(Tn*.5+.003),.012,.006,.008,Qi),zn(on,_e*10+6+zt,-Bt*.182,jn?.032:gi-.016,oi*Tn*.495,Bt*.38,.003,.002,3555400)}zn(on,_e*10+8,Bt*.489,gi-.012,0,.008,.012,Tn*.42,2369833),zn(on,_e*10+9,-Bt*.499,gi-.012,0,.005,.009,.024,14802380);for(let zt=0;zt<4;zt++){let oi=zt%2?1:-1,Ss=zt>1?1:-1,Ts=Re.bus?.019:Xt?.0158:.0141,ro=.017+Ts;zn(Dt,4*_e+zt,Ss*Bt*.31,ro,oi*Tn*.474,Ts*2,.011,Ts*2,null,!0),zn($t,4*_e+zt,Ss*Bt*.31,ro,oi*(Tn*.474+.006),Ts*1.39,.002,Ts*1.39,9806505,!0),zn(an,4*_e+zt,Ss*Bt*.49,jn?.045:gi-.01,oi*Tn*.337,.008,jn?.004:.009,.017,Ss===1?Y?16772543:14475740:Re.brake?16722957:9442312)}_e++}Kt.count=_e,Kt.instanceMatrix.needsUpdate=!0,si.count=nt,si.instanceMatrix.needsUpdate=!0,si.instanceColor&&(si.instanceColor.needsUpdate=!0),he.finish(),F.end();for(let Re of[_t,tn,mn,Dt,an,on,$t])Re.count=Re===on?_e*10:Re===Dt||Re===$t||Re===an?_e*4:Ee,Re.instanceMatrix.needsUpdate=!0,Re.instanceColor&&(Re.instanceColor.needsUpdate=!0)}let kh=Op(S,ue,$,Pn),p0=kp(S),{upgrade:m0,boulevard:g0,tower:x0}=zp({shape:Ie,block:ke,pole:be,tree:We,shadow:Je,heightMap:Pn,key:e,mobile:g}),ml=Vp({shape:Ie,shadow:Je,tree:We,heightMap:Pn,key:e,mobile:g}),Yn=0,v0=new $e({color:15657693});function gl(Q,ge,Le=City.era(Q)){Yn=Le,Ln=Q,tt=ge,cr.rebuild(Q,ge),te.reset(ge),or="";let Ve=City.linesOf(Q).join("#")+"-"+Yn+"-"+Q.blank+JSON.stringify(ge.arr.map(Ee=>[Ee.x,Ee.y,Ee.t,City.tier(Ee),Ee.v,Ee.build!=null,Ee.m33]));if(Ve===ys)return;ys=Ve;for(let Ee of j.children)Ee.dispose?.();j.clear(),ie.clear(),Pn.clear(),rr=[],ar=[],ml.clear(),he.rebuild(ge);let nt=new Set(City.stationsOf(Q));eo.visible=!Q.blank,Xe=qe?Mp(Q):null,qe?.attach(Xe);for(let Ee=-19;Ee<=19;Ee++)for(let _e=-18;_e<=18;_e++){let Re=e(Ee,_e),He=Q.tiles[Re],Ze=t(Ee,_e);if(Pe=u(n(Ee,_e,5)*1e9),!He){if(!Ze)continue;let ye=r.some(([Ye,at])=>Q.tiles[e(Ee+Ye,_e+at)]),Ke=Math.abs(Ee)<=6&&Math.abs(_e)<=6,rt=u(ye?oe()*3:(Ke?1:3)+oe()*4+o(Ee*.97+_e*2.17)*2.8);g&&Math.abs(Ee)+Math.abs(_e)>15&&(rt=Math.ceil(rt*.56));for(let Ye=0;Ye<rt;Ye++){let at=Ee+oe()*.84-.42,Ot=_e+oe()*.84-.42;We(at,Ot,(.395+oe()*.487)*(ye?.78:1.01),-.05,ye||Math.abs(Ee)+Math.abs(_e)<14)}if(!g&&Math.abs(Ee)+Math.abs(_e)<14)for(let Ye=0;Ye<(ye?6:4);Ye++){let at=Ee+oe()*.86-.43,Ot=_e+oe()*.86-.43;We(at,Ot,.068+oe()*.12,-.012,!1)}if(Math.abs(Ee)+Math.abs(_e)<(g?9:16))for(let Ye=0;Ye<(g?5:14);Ye++){let at=Ee+oe()-.5,Ot=_e+oe()-.5;if(K(at,Ot)<.79)continue;let Xt=.036+.064*oe();Ie("tuft",at,-.018,Ot,.136,Xt,.136,Me[u(oe()*8)],0,oe()*c)}!ye&&oe()<.24&&!ct(Ee,_e)&&Ie("rock",Ee,-.012,_e,.271,.145,.22,9145981,oe(),oe(),0);continue}if(He.build!=null){ge.conn.has(Re)||ar.push([Ee,_e,1.26]);continue}if(He.t==="road"){let ye=0;r.forEach(([rt,Ye],at)=>{Q.tiles[e(Ee+rt,_e+Ye)]?.t==="road"&&(ye+=1<<at)});let Ke=nt.has(Re);if(ir(Ee,_e,ye,!Ze,Ke),(ye===5||ye===10)&&Math.abs(Ee+_e)%3===1)for(let rt of[-1,1]){let Ye=ye===5?rt*c/2:rt===1?0:c;N.sign(16,Ee+.12*a(Ye)+.149*o(Ye),.0187,_e+.12*o(Ye)-.149*a(Ye),.106,.18,-Ye,!0)}if(!Ke&&Ze&&(ye===5||ye===10))for(let rt=0;rt<(g?4:10);rt++){let Ye=rt%2===0?1:-1,at=oe()*.96-.48,Ot=Ye*(.406+oe()*.071);Ie("tuft",Ee+(ye===5?at:Ot),.002,_e+(ye===5?Ot:at),.092,.023+oe()*.02,.09,Me[u(oe()*8)],0,oe()*c)}Ke?Ip(Ee,_e,!!(ye&2),Ie):g0(Ee,_e,ye,Yn,!Ze)}else if(He.m33&&City.marks[He.m33])ml.place(He,ie,Q.tiles);else if(He.t==="park"){oa(Ee,_e,He.v);for(let ye=0;ye<(g?7:27);ye++){let Ke=oe()*.85-.425,rt=oe()*.85-.425;Math.abs(Math.abs(Ke)-Math.abs(rt))>.087&&Ke*Ke+rt*rt>.059&&Ie("tuft",Ee+Ke,.012,_e+rt,.14,.026+oe()*.044,.137,Me[u(oe()*8)],0,oe()*c)}}else Xe&&(Re===Xe.shop||Re===Xe.home)?Pn.set(Re,Re===Xe.shop?.5:1.78):City.district(He,Yn)?x0(He,Yn,Q.tiles):!Ce.place(He,Yn,Q.tiles)&&!re(He,Yn,Q.tiles)&&(aa(He),m0(He,Yn));if(ge.conn.has(Re)||ar.push([Ee,_e,(Pn.get(Re)||.1)+.17]),He.t==="wind"){let ye=new Nt;ye.position.set(Ee,1.48,_e+.11);for(let Ke=0;Ke<3;Ke++){let rt=Ke*c*2/3,Ye=new lt(ue,v0);Ye.scale.set(.039,.537,.023),Ye.position.set(-o(rt)*.28,a(rt)*.28,0),Ye.rotation.z=rt,ye.add(Ye)}ie.add(ye),ge.conn.has(Re)&&rr.push(ye)}}!Q.blank&&!Q.tiles["5,3"]&&!Q.tiles["6,3"]&&sr(5.17,3),N.flush(),Ne(j),kh(ge.sites,ge.conn,-1,!0),X=!0,or=""}let no=new Nt;S.add(no);function $i(Q,ge,Le,Ve=.05,nt=.943,Ee=.017){if(!Q.length)return;let _e=new vt({color:ge,transparent:!0,opacity:Le,depthWrite:!1,depthTest:Ve===.05}),Re=new Mt(ue,_e,Q.length);Re.frustumCulled=!1,Q.forEach(([He,Ze,ye],Ke)=>{I.position.set(He,ye||Ve,Ze),I.rotation.set(0,0,0),I.scale.set(nt,Ee,nt),I.updateMatrix(),Re.setMatrixAt(Ke,I.matrix)}),no.add(Re)}let la=[],Vh=[10682318,16738639].map(Q=>new vt({color:Q,transparent:!0,opacity:.69,depthTest:!1,depthWrite:!1}));function _0(Q,ge,Le,Ve,nt){let Ee=ge+H+(Q.used>Q.power);if(Ee!==or){for(let ye of no.children)ye.material.dispose(),ye.dispose();no.clear(),or=Ee;let Re=[],He=[],Ze=[];if(ge==="metro"){let ye=[];for(let[Ke,rt]of Q.traffic.loads)(rt>=75?He:rt>=40?ye:Re).push(City.xy(Ke));$i(Re,3989418,.5,.065,.61),$i(He,16728622,.79,.065,.69),$i(ye,16755995,.67,.065,.66)}else if(H||ge!=="hand"&&ge!=="clear"){for(let ye=-19;ye<=19;ye++)for(let Ke=-18;Ke<=18;Ke++){let rt=e(ye,Ke);if(typeof H=="string"){let Ye=Ln.tiles[rt],at=City.served(Q,H,ye,Ke);Ye?.t==="home"&&Ye.build==null?(at&&Q.conn.has(rt)?Re:He).push([ye,Ke]):t(ye,Ke)&&at&&Ze.push([ye,Ke]);continue}if(H){Ln.tiles[rt]&&(Q.conn.has(rt)?Re:He).push([ye,Ke]);continue}Ln.tiles[rt]||!t(ye,Ke)&&ge!=="road"||(ge!=="road"&&r.some(([Ye,at])=>Q.roads.has(e(ye+Ye,Ke+at))||Q.roads.has(e(ye+Ye*2,Ke+at*2))||Q.roads.has(e(ye+Ye+at,Ke+Ye+at))||Q.roads.has(e(ye+Ye+at,Ke-Ye-at)))?Re.push([ye,Ke]):Ze.push([ye,Ke]))}$i(Re,3799739,.5,.062),$i(He,16738644,.64,.063),$i(Ze,typeof H=="string"?6086629:12244454,.18,.064)}$i(ar,16736315,.98,.083,.116,.17),Q.used>Q.power&&$i(Q.houses.slice(0,10).map(ye=>[ye.x,ye.y,Pn.get(e(ye.x,ye.y))+.1]),16763698,.92,.082,.12,.15)}let _e=nt?.length?nt:Le?[Le]:Ve?[Ve]:[];for(let Re=0;Re<Math.max(la.length,_e.length);Re++){if(!la[Re]){let Ke=new lt(ue,Vh[0]);Ke.renderOrder=4,S.add(Ke),la.push(Ke)}let He=la[Re];if(He.visible=!ri&&Re<_e.length,!He.visible)continue;let[Ze,ye]=_e[Re];He.position.set(Ze,.065,ye),He.scale.set(.99,.026,.99),He.material=Vh[(ge==="metro"?City.quote(Ln,Q,e(Ze,ye)).error:ge==="clear"||ge!=="hand"&&(City.check(Ln,ge,Ze,ye)||ge!=="road"&&!City.accessRoad(Q.roads,Ze,ye)))?1:0],He.material.opacity=ge==="hand"?.2:.68}}let Ii=!1;function mi(){if(De.active){De.update(0),ae.camera=!0;return}B=U/z,y.position.set(P.x+o(L)*a(D)*B,(Ii?P.y:0)+o(D)*B,P.z+a(L)*a(D)*B),y.lookAt(P),y.updateMatrixWorld(),ae.camera=!0}function y0(Q){Et=typeof Q=="boolean"?Q?2:1:Q,X=!0}function Hh(){M(),y.aspect=innerWidth/innerHeight,Ii&&(y.fov=y.aspect<.85?60:46),y.updateProjectionMatrix(),v.setSize(innerWidth,innerHeight,!1);let Q=U;U=i(15.55/Math.sqrt(y.aspect*.68),13.35,16.75),Ii&&(z*=U/Q),mi()}function Gh(Q=0,ge=0,Le=!1){P.set(Q+(Le?0:innerWidth<650?.68:2.22),0,ge+(Le?0:-.13)),Le||(z=1,L=.57,D=innerWidth<650?.62:.552),mi()}let Ms=null,ri=!1;function b0(Q){if(ri||(Ms={aim:P.clone(),az:L,zoom:z,tilt:D}),ri=Q>=0,Ii=Q===4&&!!Xe,De.select(Q,tt),Ii){let{eye:Le,target:Ve,fov:nt}=Sp(Xe,y.aspect<.85);P.set(...Ve);let Ee=new w(...Le).sub(P);L=Math.atan2(Ee.x,Ee.z),D=Math.asin(Ee.y/Ee.length()),z=U/Ee.length(),y.near=.018,y.fov=nt,y.updateProjectionMatrix(),mi();return}if(De.active){mi();return}if(!ri){Ms&&(P.copy(Ms.aim),L=Ms.az,z=Ms.zoom,D=Ms.tilt),Ms=null,Qe=-1,dt=null,ut(!1),mi();return}let ge=y.aspect<.9;Q===0?(P.set(ge?1.38:2.18,.29,-.56),L=.69,D=.392,z=ge?.82:.97):Q===1?(P.set(ge?4.51:4.35,.66,-.83),L=.72,D=.243,z=U/(ge?11.2:8.37)):Q===4?(P.set(2,.24,1.27),L=.19,D=.182,z=U/(ge?3.41:2.87)):Q===3?(P.set(5.11,.25,2.86),L=.56,D=.205,z=U/(ge?5.8:4.42)):(P.set(.03,1.29,-.03),L=-.36,D=.251,z=U/(ge?6.63:6.02)),mi()}function xl(Q,ge){return C.setFromCamera({x:2*Q/innerWidth-1,y:1-2*ge/innerHeight},y),C.ray.intersectPlane(R,new w)||P.clone()}let vl=new An,_l=new w;function M0(Q,ge,Le=!1){let Ve=xl(Q,ge),nt=l(Ve.x),Ee=l(Ve.z);if(Le){let _e=y.position.distanceToSquared(Ve);for(let[Re,He]of Pn){let Ze=Ln.tiles[Re],ye=Ze.build!=null?.43:Ze.t==="wind"?.14:.35;vl.min.set(Ze.x-ye,0,Ze.y-ye),vl.max.set(Ze.x+ye,He,Ze.y+ye),C.ray.intersectBox(vl,_l)&&_l.distanceToSquared(y.position)<_e&&(nt=Ze.x,Ee=Ze.y,_e=_l.distanceToSquared(y.position))}}return[nt,Ee]}function Wh(){P.x=i(P.x,-19,19),P.z=i(P.z,-18,18),mi()}function S0(Q,ge){if(De.active){De.turn(Q*.0048,-ge*.0048);return}let Le=B*.689/innerHeight,Ve=Le/Math.max(.26,o(D));P.x-=a(L)*Q*Le+o(L)*ge*Ve,P.z+=o(L)*Q*Le-a(L)*ge*Ve,Wh()}function T0(Q,ge){if(De.active){De.turn(Q,-ge);return}L+=Q,D=i(D+ge,Ii?.015:ri?.16:.397,1.395),mi()}function w0(Q,ge=innerWidth/2,Le=innerHeight/2){if(De.active){De.scale(Q);return}if(Ii){y.fov=i(2*Math.atan(Math.tan(y.fov*c/360)/Q)*180/c,13,98),y.updateProjectionMatrix(),ae.camera=!0;return}let Ve=xl(ge,Le);z=i(z*Q,.45,5),mi(),P.add(Ve.sub(xl(ge,Le))),Wh()}function A0(Q){if(ca=Q,Q==null)return;let ge=y.aspect<.91;P.set(ge?1.65:-.49,ge?.44:.75,ge?-.92:1.02),L=(ge?.65:.79)+.105*Math.sin(Q*.084),D=ge?.32:.228+.012*Math.sin(Q*.135),z=U/((ge?14.51:12.32)+.46*Math.cos(Q*.112)),mi()}function E0(Q,ge,Le,Ve,nt,Ee,_e,Re,He=Ve){A(performance.now());let Ze=ca!=null,ye=!ri&&ge.hazard?.active?ge.hazard.kind:"",Ke=Ze?0:Qe>=0?Qe:City.season(Q);Se.value.set(+(Ke===0),+(Ke===1),+(Ke===2),+(Ke===3||ye==="snow")),Be.clock.value=Le,ce.value.set(Le,ye==="storm"?.185:ye==="snow"?.076:.043);let rt=to||ye==="storm"||!ri&&Ke===1&&!ye&&Q.month%12===5&&Q.elapsed>3&&Q.elapsed<10;rt!==ze.visible&&Rt(rt);let Ye=Ze?City.lighting(Q,0,17.28):City.lighting(Q,Et,dt);Y=Ye.lamps>.5,cr.render(Q,ge,nt==="metro"&&!ri,Le,Ve,P,Ke,rt,ri,Ye.lamps),qe?.update(Ye,Ke,ze.visible);let at=Ii?3.3:pe;V.shadow.camera.right!==at&&(Object.assign(V.shadow.camera,{left:-at,right:at,top:at,bottom:-at}),V.shadow.camera.updateProjectionMatrix(),V.shadow.normalBias=Ii?95e-5:.0024,X=!0),de(Ye,P,ze.visible,Le)&&(X=!0),Ke===3&&(G.color.lerp(O.set(12244709),.18*(1-Ye.dark)),J.intensity*=1.1),ye==="heat"&&(G.color.lerp(O.set(16763275),.45*(1-Ye.dark)),G.density+=.018,V.color.lerp(O.set(16759928),.53*(1-Ye.dark))),ye==="snow"&&(G.color.lerp(O.set(12046558),.6*(1-Ye.dark)),G.density+=.038,J.intensity*=1.19),ye==="storm"&&(V.intensity*=.72,G.density+=.012),ge.sites.length&&Math.floor(Le*4)!==Math.floor((Le-Ve)*4)&&(X=!0),kh(ge.sites,ge.conn,Le),p0(Yn,Le),ml.step(Le,Ye.lamps),Ri(Ve,Ye,Le),De.active&&(De.update(He),ae.camera=!0);let Ot=ae.camera||X;if(St.step(Le,Ye,V,Ot),ae.camera=!1,rr.forEach((Xt,Bt)=>Xt.rotation.z=Le*.85+Bt),ze.visible){ze.position.set(P.x,0,P.z);for(let Xt=0;Xt<ve.length;Xt+=6){let Bt=ve[Xt+1]-Ve*(ye==="storm"?5.4:3.43);ve[Xt+3]=ve[Xt]+(ye==="storm"?.092:.026),Bt<-.16&&(Bt+=7),ve[Xt+1]=Bt,ve[Xt+4]=Bt-.115}je.attributes.position.needsUpdate=!0}no.visible=!ri&&!Ze,_0(ge,nt,Ee,_e,Re),X&&(v.shadowMap.needsUpdate=!0,X=!1),qe?.reflect(v,y,St.mesh,Ot,performance.now()),T(S,y,Ye,rt,ri,Ze,E===1?3:E)}return Hh(),Gh(),{pin31(Q,ge){let Le=new w(Q,.02,ge).project(y);return[(Le.x+1)*innerWidth/2,(1-Le.y)*innerHeight/2]},canvas:d,get draw(){return{...v.info.render,...v.info.memory,programs:v.info.programs?.length}},resize:Hh,center:Gh,photoView:b0,title:A0,tour:De,level:p,materialsReady:ot,get hasFrontage(){return!!Xe},modelsReady:F.loaded,buildingsReady:Ce.loaded,grade(Q){E=Q},residents:Q=>f0(tt,Q),preview(Q,ge){Qe=Q,dt=ge},available(Q){return Q===8?!cr.target.closed:Q===6?te.cars.length>0:Q===5?tt.roads.size>0:!0},tileAt:M0,rebuild:gl,pan:S0,rotate:T0,magnify:w0,paint:E0,mode:y0,rain:ut,get raining(){return to},get showering(){return ze.visible},is3D:!0,get overlay(){return H},set overlay(Q){H=Q},get zoom(){return z},get night(){return Y}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
