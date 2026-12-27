(()=>{var Df=0,lu=1,Uf=2;var uu=1,lc=2,Ti=3,Gn=0,hn=1,wt=2,qi=0,Rs=1,Vo=2,hu=3,fu=4,Nf=5,os=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Vf=201,Hf=202,Gf=203,Oa=204,Ba=205,Wf=206,Xf=207,qf=208,Yf=209,Zf=210,jf=211,Kf=212,Jf=213,$f=214,uc=0,hc=1,fc=2,Is=3,dc=4,pc=5,mc=6,gc=7,du=0,Qf=1,ed=2,Yi=0,td=1,nd=2,id=3,xc=4,sd=5,rd=6,od=7,Jl="attached",ad="detached",pu=300,Ws=301,Xs=302,ps=303,vc=304,Ho=306,vn=1e3,vi=1001,as=1002,on=1003,_c=1004;var qs=1005;var qt=1006,Br=1007;var On=1008;var Wn=1009,mu=1010,gu=1011,zr=1012,yc=1013,wi=1014,ei=1015,ti=1016,bc=1017,Mc=1018,kr=1020,xu=35902,vu=35899,_u=1021,yu=1022,Rn=1023,wr=1026,Vr=1027,Hr=1028,Sc=1029,bu=1030,Tc=1031;var wc=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Ac=35840,Ec=35841,Cc=35842,Rc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,kc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,jc=36495,Kc=36283,Jc=36284,$c=36285,Qc=36286;var Ps=2300,Ls=2301,Fa=2302,$l=2400,Ql=2401,eu=2402,cd=2500;var Mu=0,Yo=1,Gr=2,ld=3200,ud=3201;var Su=0,hd=1,Zi="",It="srgb",an="srgb-linear",_o="linear",Dt="srgb";var Cs=7680;var tu=519,fd=512,dd=513,pd=514,Tu=515,md=516,gd=517,xd=518,vd=519,za=35044,Xn=35048;var wu="300 es",hi=2e3,yo=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,mo=Math.PI/180,Ds=180/Math.PI;function fi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function dt(s,e,t){return Math.max(e,Math.min(t,s))}function Au(s,e){return(s%e+e)%e}function U0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function N0(s,e,t){return s!==e?(t-s)/(e-s):0}function go(s,e,t){return(1-t)*s+t*e}function F0(s,e,t,n){return go(s,e,1-Math.exp(-t*n))}function O0(s,e=1){return e-Math.abs(Au(s,e*2)-e)}function B0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function z0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function k0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function V0(s,e){return s+Math.random()*(e-s)}function H0(s){return s*(.5-Math.random())}function G0(s){s!==void 0&&(Yh=s);let e=Yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W0(s){return s*mo}function X0(s){return s*Ds}function q0(s){return(s&s-1)===0&&s!==0}function Y0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Z0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function j0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var qn={DEG2RAD:mo,RAD2DEG:Ds,generateUUID:fi,clamp:dt,euclideanModulo:Au,mapLinear:U0,inverseLerp:N0,lerp:go,damp:F0,pingpong:O0,smoothstep:B0,smootherstep:z0,randInt:k0,randFloat:V0,randFloatSpread:H0,seededRandom:G0,degToRad:W0,radToDeg:X0,isPowerOfTwo:q0,ceilPowerOfTwo:Y0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:j0,normalize:Lt,denormalize:ui},He=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==f||l!==p||u!==g){let m=1-a,h=c*f+l*p+u*g+d*_,v=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){let w=Math.sqrt(b),M=Math.atan2(w,h*v);m=Math.sin(m*M)/w,a=Math.sin(a*M)/w}let x=a*v;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,d=d*m+_*x,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),f=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=i+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new k,Zh=new cn,ft=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=i[0],m=i[3],h=i[6],v=i[1],b=i[4],x=i[7],w=i[2],M=i[5],T=i[8];return r[0]=o*_+a*v+c*w,r[3]=o*m+a*b+c*M,r[6]=o*h+a*x+c*T,r[1]=l*_+u*v+d*w,r[4]=l*m+u*b+d*M,r[7]=l*h+u*x+d*T,r[2]=f*_+p*v+g*w,r[5]=f*m+p*b+g*M,r[8]=f*h+p*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*d+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new ft;function Eu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _d(){let s=Ar("canvas");return s.style.display="block",s}var jh={};function Er(s){s in jh||(jh[s]=!0,console.warn(s))}function yd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kh=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K0(){let s={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?_o:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[an]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}var Mt=K0();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Ar("canvas")),ur.width=e.width,ur.height=e.height;let i=ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J0=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sl(i[o].image)):r.push(Sl(i[o]))}else r=Sl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $0=0,Tl=new k,Yt=class s extends ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vi,i=vi,r=qt,o=On,a=Rn,c=Wn,l=s.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=fi(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case as:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case as:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=pu;Yt.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(p+1)/2,w=(h+1)/2,M=(u+f)/4,T=(d+_)/4,C=(g+m)/4;return b>x&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=T/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=C/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(f-u)/v,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Yt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),fa.subVectors(this.max,oo),hr.subVectors(e.a,oo),fr.subVectors(e.b,oo),dr.subVectors(e.c,oo),Qi.subVectors(fr,hr),es.subVectors(dr,fr),Ts.subVectors(hr,dr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ts.z,Ts.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ts.z,0,-Ts.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ts.y,Ts.x,0];return!wl(t,hr,fr,dr,fa)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,hr,fr,dr,fa))?!1:(da.crossVectors(Qi,es),t=[da.x,da.y,da.z],wl(t,hr,fr,dr,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,ha=new An,hr=new k,fr=new k,dr=new k,Qi=new k,es=new k,Ts=new k,oo=new k,fa=new k,da=new k,ws=new k;function wl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ws.fromArray(s,r);let a=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Q0=new An,ao=new k,Al=new k,Un=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Q0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Al)),this.expandByPoint(ao.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new k,El=new k,pa=new k,ts=new k,Cl=new k,ma=new k,Rl=new k,cs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){El.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=ts.dot(this.direction),c=-ts.dot(pa),l=ts.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*c-a,f=o*a-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(El).addScaledVector(pa,f),p}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,r){Cl.subVectors(t,e),ma.subVectors(n,e),Rl.crossVectors(Cl,ma);let o=this.direction.dot(Rl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(ma.crossVectors(ts,ma));if(c<0)return null;let l=a*this.direction.dot(Cl.cross(ts));if(l<0||c+l>o)return null;let u=-a*ts.dot(Rl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class s{constructor(e,t,n,i,r,o,a,c,l,u,d,f,p,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,d,f,p,g,_,m)}set(e,t,n,i,r,o,a,c,l,u,d,f,p,g,_,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=i,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,n){let i=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ns.crossVectors(n,Vn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ns.crossVectors(n,Vn)),ns.normalize(),ga.crossVectors(Vn,ns),i[0]=ns.x,i[4]=ga.x,i[8]=Vn.x,i[1]=ns.y,i[5]=ga.y,i[9]=Vn.y,i[2]=ns.z,i[6]=ga.z,i[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],v=n[3],b=n[7],x=n[11],w=n[15],M=i[0],T=i[4],C=i[8],A=i[12],y=i[1],S=i[5],E=i[9],R=i[13],P=i[2],U=i[6],L=i[10],O=i[14],D=i[3],z=i[7],V=i[11],j=i[15];return r[0]=o*M+a*y+c*P+l*D,r[4]=o*T+a*S+c*U+l*z,r[8]=o*C+a*E+c*L+l*V,r[12]=o*A+a*R+c*O+l*j,r[1]=u*M+d*y+f*P+p*D,r[5]=u*T+d*S+f*U+p*z,r[9]=u*C+d*E+f*L+p*V,r[13]=u*A+d*R+f*O+p*j,r[2]=g*M+_*y+m*P+h*D,r[6]=g*T+_*S+m*U+h*z,r[10]=g*C+_*E+m*L+h*V,r[14]=g*A+_*R+m*O+h*j,r[3]=v*M+b*y+x*P+w*D,r[7]=v*T+b*S+x*U+w*z,r[11]=v*C+b*E+x*L+w*V,r[15]=v*A+b*R+x*O+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-i*o*p+i*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+h*(-i*a*u-t*c*d+t*a*f+i*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],v=d*m*l-_*f*l+_*c*p-a*m*p-d*c*h+a*f*h,b=g*f*l-u*m*l-g*c*p+o*m*p+u*c*h-o*f*h,x=u*_*l-g*d*l+g*a*p-o*_*p-u*a*h+o*d*h,w=g*d*c-u*_*c-g*a*f+o*_*f+u*a*m-o*d*m,M=t*v+n*b+i*x+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=v*T,e[1]=(_*f*r-d*m*r-_*i*p+n*m*p+d*i*h-n*f*h)*T,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*h+n*c*h)*T,e[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*p-n*c*p)*T,e[4]=b*T,e[5]=(u*m*r-g*f*r+g*i*p-t*m*p-u*i*h+t*f*h)*T,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*h-t*c*h)*T,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*p+t*c*p)*T,e[8]=x*T,e[9]=(g*d*r-u*_*r-g*n*p+t*_*p+u*n*h-t*d*h)*T,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*h+t*a*h)*T,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*p-t*a*p)*T,e[12]=w*T,e[13]=(u*_*i-g*d*i+g*n*f-t*_*f-u*n*m+t*d*m)*T,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*T,e[15]=(o*d*i-u*a*i+u*n*c-t*d*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,g=r*d,_=o*u,m=o*d,h=a*d,v=c*l,b=c*u,x=c*d,w=n.x,M=n.y,T=n.z;return i[0]=(1-(_+h))*w,i[1]=(p+x)*w,i[2]=(g-b)*w,i[3]=0,i[4]=(p-x)*M,i[5]=(1-(f+h))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(g+b)*T,i[9]=(m-v)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=pr.set(i[0],i[1],i[2]).length(),o=pr.set(i[4],i[5],i[6]).length(),a=pr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ci.copy(this);let l=1/r,u=1/o,d=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=hi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=hi,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===hi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new k,ci=new st,em=new k(0,0,0),tm=new k(1,1,1),ns=new k,ga=new k,Vn=new k,$h=new st,Qh=new cn,yn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nm=0,ef=new k,mr=new cn,Ui=new st,xa=new k,co=new k,im=new k,sm=new cn,tf=new k(1,0,0),nf=new k(0,1,0),sf=new k(0,0,1),rf={type:"added"},rm={type:"removed"},gr={type:"childadded",child:null},Il={type:"childremoved",child:null},mt=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new yn,n=new cn,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new ft}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(sf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(co,xa,this.up):Ui.lookAt(xa,co,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),mr.setFromRotationMatrix(Ui),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rf),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new k(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new k,Ni=new k,Pl=new k,Fi=new k,xr=new k,vr=new k,of=new k,Ll=new k,Dl=new k,Ul=new k,Nl=new pt,Fl=new pt,Ol=new pt,rs=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),li.subVectors(e,t),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){li.subVectors(i,t),Ni.subVectors(n,t),Pl.subVectors(e,t);let o=li.dot(li),a=li.dot(Ni),c=li.dot(Pl),l=Ni.dot(Ni),u=Ni.dot(Pl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Nl.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Nl.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Fl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(e,t,n,i){return li.subVectors(n,t),Ni.subVectors(e,t),li.cross(Ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;xr.subVectors(i,n),vr.subVectors(r,n),Ll.subVectors(e,n);let c=xr.dot(Ll),l=vr.dot(Ll);if(c<=0&&l<=0)return t.copy(n);Dl.subVectors(e,i);let u=xr.dot(Dl),d=vr.dot(Dl);if(u>=0&&d<=u)return t.copy(i);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(xr,o);Ul.subVectors(e,r);let p=xr.dot(Ul),g=vr.dot(Ul);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(vr,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return of.subVectors(r,i),a=(d-u)/(d-u+(p-g)),t.copy(i).addScaledVector(of,a);let h=1/(m+_+f);return o=_*h,a=f*h,t.copy(n).addScaledVector(xr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},va={h:0,s:0,l:0};function Bl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=Au(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bl(o,r,e+1/3),this.g=Bl(o,r,e),this.b=Bl(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Mt.workingToColorSpace(gn.copy(this),e),Math.round(dt(gn.r*255,0,255))*65536+Math.round(dt(gn.g*255,0,255))*256+Math.round(dt(gn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=It){Mt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(va);let n=go(is.h,va.h,t),i=go(is.s,va.s,t),r=go(is.l,va.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Te;Te.NAMES=bd;var om=0,Nn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Rs,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bi=am();function am(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function cm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=dt(s,-65504,65504),Bi.floatView[0]=s;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function lm(s){let e=s>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(s&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var Ir=class{static toHalfFloat(e){return cm(e)}static fromHalfFloat(e){return lm(e)}},Jt=new k,_a=new He,um=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==za&&(e.usage=this.usage),e}};var Mo=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hm=0,$n=new st,zl=new mt,_r=new k,Hn=new An,lo=new An,nn=new k,vt=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eu(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Hn.min,lo.min),Hn.expandByPoint(nn),nn.addVectors(Hn.max,lo.max),Hn.expandByPoint(nn)):(Hn.expandByPoint(lo.min),Hn.expandByPoint(lo.max))}Hn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),nn.add(_r)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new k,c[C]=new k;let l=new k,u=new k,d=new k,f=new He,p=new He,g=new He,_=new k,m=new k;function h(C,A,y){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,y),u.sub(l),d.sub(l),p.sub(f),g.sub(f);let S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(S),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(S),a[C].add(_),a[A].add(_),a[y].add(_),c[C].add(m),c[A].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let y=v[C],S=y.start,E=y.count;for(let R=S,P=S+E;R<P;R+=3)h(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new k,x=new k,w=new k,M=new k;function T(C){w.fromBufferAttribute(i,C),M.copy(w);let A=a[C];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),x.crossVectors(M,A);let S=x.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,S)}for(let C=0,A=v.length;C<A;++C){let y=v[C],S=y.start,E=y.count;for(let R=S,P=S+E;R<P;R+=3)T(e.getX(R+0)),T(e.getX(R+1)),T(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,d=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new Tt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},af=new st,As=new cs,ya=new Un,cf=new k,ba=new k,Ma=new k,Sa=new k,kl=new k,Ta=new k,lf=new k,wa=new k,ut=class extends mt{constructor(e=new vt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(kl.fromBufferAttribute(d,e),o?Ta.addScaledVector(kl,u):Ta.addScaledVector(kl.sub(t),u))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(ya.containsPoint(As.origin)===!1&&(As.intersectSphere(ya,cf)===null||As.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(af.copy(r).invert(),As.copy(e.ray).applyMatrix4(af),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,w=b;x<w;x+=3){let M=a.getX(x),T=a.getX(x+1),C=a.getX(x+2);i=Aa(this,h,e,n,l,u,d,M,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let v=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);i=Aa(this,o,e,n,l,u,d,v,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,w=b;x<w;x+=3){let M=x,T=x+1,C=x+2;i=Aa(this,h,e,n,l,u,d,M,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let v=m,b=m+1,x=m+2;i=Aa(this,o,e,n,l,u,d,v,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function fm(s,e,t,n,i,r,o,a){let c;if(e.side===hn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Gn,a),c===null)return null;wa.copy(a),wa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(wa);return l<t.near||l>t.far?null:{distance:l,point:wa.clone(),object:s}}function Aa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ba),s.getVertexPosition(c,Ma),s.getVertexPosition(l,Sa);let u=fm(s,e,t,n,ba,Ma,Sa,lf);if(u){let d=new k;rs.getBarycoord(lf,ba,Ma,Sa,d),i&&(u.uv=rs.getInterpolatedAttribute(i,a,c,l,d,new He)),r&&(u.uv1=rs.getInterpolatedAttribute(r,a,c,l,d,new He)),o&&(u.normal=rs.getInterpolatedAttribute(o,a,c,l,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};rs.getNormal(ba,Ma,Sa,f.normal),u.face=f,u.barycoord=d}return u}var ln=class s extends vt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function g(_,m,h,v,b,x,w,M,T,C,A){let y=x/T,S=w/C,E=x/2,R=w/2,P=M/2,U=T+1,L=C+1,O=0,D=0,z=new k;for(let V=0;V<L;V++){let j=V*S-R;for(let q=0;q<U;q++){let te=q*y-E;z[_]=te*v,z[m]=j*b,z[h]=P,l.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[h]=M>0?1:-1,u.push(z.x,z.y,z.z),d.push(q/T),d.push(1-V/C),O+=1}}for(let V=0;V<C;V++)for(let j=0;j<T;j++){let q=f+j+U*V,te=f+j+U*(V+1),K=f+(j+1)+U*(V+1),ie=f+(j+1)+U*V;c.push(q,te,ie),c.push(te,K,ie),D+=6}a.addGroup(p,D,A),p+=D,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Mn(s){let e={};for(let t=0;t<s.length;t++){let n=Ys(s[t]);for(let i in n)e[i]=n[i]}return e}function dm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Zs={clone:Ys,merge:Mn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new k,uf=new He,hf=new He,Ht=class extends To{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,uf,hf),t.subVectors(hf,uf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,br=1,Ga=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(yr,br,e,t);i.layers=this.layers,this.add(i);let r=new Ht(yr,br,e,t);r.layers=this.layers,this.add(r);let o=new Ht(yr,br,e,t);o.layers=this.layers,this.add(o);let a=new Ht(yr,br,e,t);a.layers=this.layers,this.add(a);let c=new Ht(yr,br,e,t);c.layers=this.layers,this.add(c);let l=new Ht(yr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wo=class extends Yt{constructor(e=[],t=Ws,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ln(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:qi});r.uniforms.tEquirect.value=t;let o=new ut(i,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=qt),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ft=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Us=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new k,Dr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ff=new k,df=new pt,pf=new pt,xm=new k,mf=new st,Ea=new k,Vl=new Un,gf=new st,Hl=new cs,Eo=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(i),e.ray.intersectsSphere(Vl)!==!1&&(gf.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;df.fromBufferAttribute(i.attributes.skinIndex,e),pf.fromBufferAttribute(i.attributes.skinWeight,e),ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=pf.getComponent(r);if(o!==0){let a=df.getComponent(r);mf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xm.copy(ff).applyMatrix4(mf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ur=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=on,u=on,d,f){super(null,o,a,c,l,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xf=new st,vm=new st,Co=class s{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:vm;xf.multiplyMatrices(a,t[r]),xf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new di(t,e,e,Rn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ur),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ls=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new st,vf=new st,Ca=[],_f=new An,_m=new st,uo=new ut,ho=new Un,St=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),_f.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),ho.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),vf.multiplyMatrices(n,Mr),uo.matrixWorld=vf,uo.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){let c=Ca[o];c.instanceId=r,c.object=this,t.push(c)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(i*this.count),i,this.count,Hr,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gl=new k,ym=new k,bm=new ft,xn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gl.subVectors(n,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bm.getNormalMatrix(e),i=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Un,Mm=new He(.5,.5),Ra=new k,Nr=class{constructor(e=new xn,t=new xn,n=new xn,i=new xn,r=new xn,o=new xn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],h=r[11],v=r[12],b=r[13],x=r[14],w=r[15];if(i[0].setComponents(l-o,p-u,h-g,w-v).normalize(),i[1].setComponents(l+o,p+u,h+g,w+v).normalize(),i[2].setComponents(l+a,p+d,h+_,w+b).normalize(),i[3].setComponents(l-a,p-d,h-_,w-b).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,p-f,h-m,w-x).normalize();else if(i[4].setComponents(l-c,p-f,h-m,w-x).normalize(),t===hi)i[5].setComponents(l+c,p+f,h+m,w+x).normalize();else if(t===yo)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=Mm.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new k,qa=new k,yf=new st,fo=new cs,Ia=new Un,Wl=new k,bf=new k,Ns=class extends mt{constructor(e=new vt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xa.fromBufferAttribute(t,i-1),qa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;yf.copy(i).invert(),fo.copy(e.ray).applyMatrix4(yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let h=u.getX(_),v=u.getX(_+1),b=Pa(this,e,fo,c,h,v,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(p),h=Pa(this,e,fo,c,_,m,g-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let h=Pa(this,e,fo,c,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=Pa(this,e,fo,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Xa.fromBufferAttribute(a,i),qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,qa,Wl,bf)>n)return;Wl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Wl);if(!(l<e.near||l>e.far))return{distance:l,point:bf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Mf=new k,Sf=new k,Fs=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hs=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tf=new st,nu=new cs,La=new Un,Da=new k,Os=class extends mt{constructor(e=new vt,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Tf.copy(i).invert(),nu.copy(e.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){let m=l.getX(g);Da.fromBufferAttribute(d,m),wf(Da,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,_=p;g<_;g++)Da.fromBufferAttribute(d,g),wf(Da,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wf(s,e,t,n,i,r,o){let a=nu.distanceSqToPoint(s);if(a<t){let c=new k;nu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends Yt{constructor(e,t,n=wi,i,r,o,a=on,c=on,l,u=wr,d=1){if(u!==wr&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Io=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wt=class s extends vt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],p=[],g=0,_=[],m=n/2,h=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function v(){let x=new k,w=new k,M=0,T=(t-e)/n;for(let C=0;C<=r;C++){let A=[],y=C/r,S=y*(t-e)+e;for(let E=0;E<=i;E++){let R=E/i,P=R*c+a,U=Math.sin(P),L=Math.cos(P);w.x=S*U,w.y=-y*n+m,w.z=S*L,d.push(w.x,w.y,w.z),x.set(U,T,L).normalize(),f.push(x.x,x.y,x.z),p.push(R,1-y),A.push(g++)}_.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){let y=_[A][C],S=_[A+1][C],E=_[A+1][C+1],R=_[A][C+1];(e>0||A!==0)&&(u.push(y,S,R),M+=3),(t>0||A!==r-1)&&(u.push(S,E,R),M+=3)}l.addGroup(h,M,0),h+=M}function b(x){let w=g,M=new He,T=new k,C=0,A=x===!0?e:t,y=x===!0?1:-1;for(let E=1;E<=i;E++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let S=g;for(let E=0;E<=i;E++){let P=E/i*c+a,U=Math.cos(P),L=Math.sin(P);T.x=A*L,T.y=m*y,T.z=A*U,d.push(T.x,T.y,T.z),f.push(0,y,0),M.x=U*.5+.5,M.y=L*.5*y+.5,p.push(M.x,M.y),g++}for(let E=0;E<i;E++){let R=w+E,P=S+E;x===!0?u.push(P,P+1,R):u.push(P+1,P,R),C+=3}l.addGroup(h,C,x===!0?1:2),h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class s extends Wt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class s extends vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new k,x=new k,w=new k;for(let M=0;M<t.length;M+=3)p(t[M+0],b),p(t[M+1],x),p(t[M+2],w),c(b,x,w,v)}function c(v,b,x,w){let M=w+1,T=[];for(let C=0;C<=M;C++){T[C]=[];let A=v.clone().lerp(x,C/M),y=b.clone().lerp(x,C/M),S=M-C;for(let E=0;E<=S;E++)E===0&&C===M?T[C][E]=A:T[C][E]=A.clone().lerp(y,E/S)}for(let C=0;C<M;C++)for(let A=0;A<2*(M-C)-1;A++){let y=Math.floor(A/2);A%2===0?(f(T[C][y+1]),f(T[C+1][y]),f(T[C][y])):(f(T[C][y+1]),f(T[C+1][y+1]),f(T[C+1][y]))}}function l(v){let b=new k;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(v),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){let v=new k;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let x=m(v)/2/Math.PI+.5,w=h(v)/Math.PI+.5;o.push(x,1-w)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let b=o[v+0],x=o[v+2],w=o[v+4],M=Math.max(b,x,w),T=Math.min(b,x,w);M>.9&&T<.1&&(b<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,b){let x=v*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){let v=new k,b=new k,x=new k,w=new k,M=new He,T=new He,C=new He;for(let A=0,y=0;A<r.length;A+=9,y+=6){v.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),M.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),w.copy(v).add(b).add(x).divideScalar(3);let S=m(w);_(M,y+0,v,S),_(T,y+2,b,S),_(C,y+4,x,S)}}function _(v,b,x,w){w<0&&v.x===1&&(o[b]=v.x-1),x.x===0&&x.z===0&&(o[b]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new He:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],o=[],a=new k,c=new st;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends Qn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new He){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Za=class extends Po{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ua=new k,Xl=new Ru,ql=new Ru,Yl=new Ru,pi=class extends Qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Ua.subVectors(i[0],i[1]).add(i[0]),l=Ua);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ua.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Xl.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,g,_,m),ql.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,g,_,m),Yl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),ql.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Yl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Xl.calc(c),ql.calc(c),Yl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Af(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Sm(s,e){let t=1-s;return t*t*e}function Tm(s,e){return 2*(1-s)*s*e}function wm(s,e){return s*s*e}function xo(s,e,t,n){return Sm(s,e)+Tm(s,t)+wm(s,n)}function Am(s,e){let t=1-s;return t*t*t*e}function Em(s,e){let t=1-s;return 3*t*t*s*e}function Cm(s,e){return 3*(1-s)*s*s*e}function Rm(s,e){return s*s*s*e}function vo(s,e,t,n,i){return Am(s,e)+Em(s,t)+Cm(s,n)+Rm(s,i)}var ja=class extends Qn{constructor(e=new He,t=new He,n=new He,i=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new He){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,i.x,r.x,o.x,a.x),vo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Qn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,i.x,r.x,o.x,a.x),vo(e,i.y,r.y,o.y,a.y),vo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends Qn{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Qn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Qn{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Qn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y),xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Af(a,c.x,l.x,u.x,d.x),Af(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new He().fromArray(i))}return this}},Im=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:pi,CubicBezierCurve:ja,CubicBezierCurve3:Ka,EllipseCurve:Po,LineCurve:Ja,LineCurve3:$a,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:Lo,SplineCurve:ec});var ks=class s extends Ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Fr=class s extends vt{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new k,f=new He,p=new k,g=new k,_=new k,m=0,h=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,p.x=h*1,p.y=-m,p.z=h*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let v=0;v<=t;v++){let b=n+v*u*i,x=Math.sin(b),w=Math.cos(b);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*x,d.y=e[M].y,d.z=e[M].x*w,o.push(d.x,d.y,d.z),f.x=v/t,f.y=M/(e.length-1),a.push(f.x,f.y);let T=c[3*M+0]*x,C=c[3*M+1],A=c[3*M+0]*w;l.push(T,C,A)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let x=b+v*e.length,w=x,M=x+e.length,T=x+e.length+1,C=x+1;r.push(w,M,C),r.push(T,C,M)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class s extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){let v=h*f-o;for(let b=0;b<l;b++){let x=b*d-r;g.push(x,-v,0),_.push(0,0,1),m.push(b/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let v=0;v<a;v++){let b=v+l*h,x=v+l*(h+1),w=v+1+l*(h+1),M=v+1+l*h;p.push(b,x,M),p.push(x,w,M)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cn=class s extends vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new k,f=new k,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){let v=[],b=h/n,x=0;h===0&&o===0?x=.5/t:h===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let M=w/t;d.x=-e*Math.cos(i+M*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(i+M*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(M+x,1-b),v.push(l++)}u.push(v)}for(let h=0;h<n;h++)for(let v=0;v<t;v++){let b=u[h][v+1],x=u[h][v],w=u[h+1][v],M=u[h+1][v+1];(h!==0||o>0)&&p.push(b,x,M),(h!==n-1||c<Math.PI)&&p.push(x,w,M)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class s extends vt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new k,d=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let _=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,h=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(_,m,v),o.push(m,h,v)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vs=class s extends vt{constructor(e=new Lo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new He,u=new k,d=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(p,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),h()}function m(b){u=e.getPointAt(b/t,u);let x=o.normals[b],w=o.binormals[b];for(let M=0;M<=i;M++){let T=M/i*Math.PI*2,C=Math.sin(T),A=-Math.cos(T);c.x=A*x.x+C*w.x,c.y=A*x.y+C*w.y,c.z=A*x.z+C*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let b=1;b<=t;b++)for(let x=1;x<=i;x++){let w=(i+1)*(b-1)+(x-1),M=(i+1)*b+(x-1),T=(i+1)*b+x,C=(i+1)*(b-1)+x;g.push(w,M,C),g.push(M,T,C)}}function v(){for(let b=0;b<=t;b++)for(let x=0;x<=i;x++)l.x=b/t,l.y=x/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Im[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $e=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tc=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Pm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Lm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ef(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Md(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends Vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,a=2*t-n;break;case eu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,c=2*n-t;break;case eu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,h=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let w=0;w!==a;++w)r[w]=h*o[u+w]+v*o[l+w]+b*o[c+w]+x*o[d+w];return r}},sc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},rc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Pm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ls;var Hi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ps;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Do.prototype.ValueTypeName="color";var yi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="number";var oc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},bi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ps;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Mi.prototype.ValueTypeName="vector";var Uo=class{constructor(e="",t=-1,n=[],i=cd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Um(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Lm(c);c=Ef(c,1,u),l=Ef(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new yi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=i[d];f||(i[d]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,p,g,_){if(p.length!==0){let m=[],h=[];Md(p,m,h,g),m.length!==0&&_.push(new d(f,m,h))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let f=l[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)p[f[g].morphTargets[_]]=-1;for(let _ in p){let m=[],h=[];for(let v=0;v!==f[g].morphTargets.length;++v){let b=f[g];m.push(b.time),h.push(b.morphTarget===_?1:0)}i.push(new yi(".morphTargetInfluence["+_+"]",m,h))}c=p.length*o}else{let p=".bones["+t[d].name+"]";n(Mi,p+".position",f,"pos",i),n(bi,p+".quaternion",f,"rot",i),n(Mi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return Do;case"quaternion":return bi;case"bool":case"boolean":return Hi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Um(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dm(s.type);if(s.times===void 0){let t=[],n=[];Md(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var _i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ac=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sd=new ac,Si=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Oi[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,_=0,m=new ReadableStream({start(h){v();function v(){d.read().then(({done:b,value:x})=>{if(b)h.close();else{_+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let M=0,T=u.length;M<T;M++){let C=u[M];C.onProgress&&C.onProgress(w)}h.enqueue(x),v()}},b=>{h.error(b)})}}});return new Response(m)}else throw new iu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{_i.add(`file:${e}`,l);let u=Oi[e];delete Oi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Oi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,fs=class extends Si{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Sr.get(o);d===void 0&&(d=[],Sr.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Ar("img");function c(){u(),t&&t(this);let d=Sr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),_i.remove(`image:${e}`);let f=Sr.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(d)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Hs=class extends Si{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new fs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Gs=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},No=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new st,Cf=new k,Rf=new k,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cf),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=class extends Fo{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oo=class extends Gs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},If=new st,po=new k,jl=new k,ru=class extends Fo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),jl.copy(n.position),jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jl),n.updateMatrixWorld(),i.makeTranslation(-po.x,-po.y,-po.z),If.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If,n.coordinateSystem,n.reversedDepth)}},Bo=class extends Gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wi=class extends To{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Fo{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kl=new WeakMap,zo=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Kl.has(o)===!0)i&&i(Kl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Kl.set(c,l),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Iu="\\[\\]\\.:\\/",Nm=new RegExp("["+Iu+"]","g"),Pu="[^"+Iu+"]",Fm="[^"+Iu.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Vm=new RegExp("^"+Om+Bm+zm+km+"$"),Hm=["material","materials","bones","map"],au=class{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=Vm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=au;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Pf=new st,ko=class{constructor(e,t,n=0,i=1/0){this.ray=new cs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(e,t=!0,n=[]){return cu(e,this,n,t),n.sort(Lf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)cu(e[i],this,n,t);return n.sort(Lf),n}};function Lf(s,e){return s.distance-e.distance}function cu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)cu(r[o],e,t,!0)}}function Lu(s,e,t,n){let i=Gm(n);switch(t){case _u:return s*e;case Hr:return s*e/i.components*i.byteLength;case Sc:return s*e/i.components*i.byteLength;case bu:return s*e*2/i.components*i.byteLength;case Tc:return s*e*2/i.components*i.byteLength;case yu:return s*e*3/i.components*i.byteLength;case Rn:return s*e*4/i.components*i.byteLength;case wc:return s*e*4/i.components*i.byteLength;case Go:case Wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(s,8)*Math.max(e,8)/2;case Ic:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Zc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Kc:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $c:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(s){switch(s){case Wn:case mu:return{byteLength:1,components:1};case zr:case gu:case ti:return{byteLength:2,components:1};case bc:case Mc:return{byteLength:2,components:4};case wi:case yc:case ei:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xm(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dg=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Wg=`struct PhysicalMaterial {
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
}`,Xg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,vx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:jm,alphatest_fragment:Km,alphatest_pars_fragment:Jm,aomap_fragment:$m,aomap_pars_fragment:Qm,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:lg,clipping_planes_vertex:ug,color_fragment:hg,color_pars_fragment:fg,color_pars_vertex:dg,color_vertex:pg,common:mg,cube_uv_reflection_fragment:gg,defaultnormal_vertex:xg,displacementmap_pars_vertex:vg,displacementmap_vertex:_g,emissivemap_fragment:yg,emissivemap_pars_fragment:bg,colorspace_fragment:Mg,colorspace_pars_fragment:Sg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ag,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Bg,envmap_vertex:Cg,fog_vertex:Rg,fog_pars_vertex:Ig,fog_fragment:Pg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Dg,lightmap_pars_fragment:Ug,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Fg,lights_pars_begin:Og,lights_toon_fragment:zg,lights_toon_pars_fragment:kg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:$g,map_pars_fragment:Qg,map_particle_fragment:e1,map_particle_pars_fragment:t1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:c1,normal_fragment_begin:l1,normal_fragment_maps:u1,normal_pars_fragment:h1,normal_pars_vertex:f1,normal_vertex:d1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:v1,opaque_fragment:_1,packing:y1,premultiplied_alpha_fragment:b1,project_vertex:M1,dithering_fragment:S1,dithering_pars_fragment:T1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:C1,shadowmap_vertex:R1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:D1,skinnormal_vertex:U1,specularmap_fragment:N1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:z1,transmission_pars_fragment:k1,uv_pars_fragment:V1,uv_pars_vertex:H1,uv_vertex:G1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:j1,cube_frag:K1,depth_vert:J1,depth_frag:$1,distanceRGBA_vert:Q1,distanceRGBA_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:cx,meshmatcap_vert:lx,meshmatcap_frag:ux,meshnormal_vert:hx,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:vx,points_vert:_x,points_frag:yx,shadow_vert:bx,shadow_frag:Mx,sprite_vert:Sx,sprite_frag:Tx},Oe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ai={basic:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Mn([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Mn([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Mn([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Mn([Oe.lights,Oe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ai.physical={uniforms:Mn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var el={r:0,b:0,g:0},js=new yn,wx=new st;function Ax(s,e,t,n,i,r,o){let a=new Te(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function _(b){let x=!1,w=g(b);w===null?h(a,c):w&&w.isColor&&(h(w,1),x=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===Ho)?(u===void 0&&(u=new ut(new ln(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ys(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),js.copy(x.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(js)),u.material.toneMapped=Mt.getTransfer(w.colorSpace)!==Dt,(d!==w||f!==w.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=w,f=w.version,p=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ut(new Vt(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ys(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(w.colorSpace)!==Dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=w,f=w.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function h(b,x){b.getRGB(el,Cu(s)),n.buffers.color.setClear(el.r,el.g,el.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,h(a,c)},render:_,addToRenderList:m,dispose:v}}function Ex(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,S,E,R,P){let U=!1,L=d(R,E,S);r!==L&&(r=L,l(r.object)),U=p(y,R,E,P),U&&g(y,R,E,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(y,S,E,R),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,S,E){let R=E.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let U=P[S.id];U===void 0&&(U={},P[S.id]=U);let L=U[R];return L===void 0&&(L=f(c()),U[R]=L),L}function f(y){let S=[],E=[],R=[];for(let P=0;P<t;P++)S[P]=0,E[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:E,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,S,E,R){let P=r.attributes,U=S.attributes,L=0,O=E.getAttributes();for(let D in O)if(O[D].location>=0){let V=P[D],j=U[D];if(j===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function g(y,S,E,R){let P={},U=S.attributes,L=0,O=E.getAttributes();for(let D in O)if(O[D].location>=0){let V=U[D];V===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));let j={};j.attribute=V,V&&V.data&&(j.data=V.data),P[D]=j,L++}r.attributes=P,r.attributesNum=L,r.index=R}function _(){let y=r.newAttributes;for(let S=0,E=y.length;S<E;S++)y[S]=0}function m(y){h(y,0)}function h(y,S){let E=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;E[y]=1,R[y]===0&&(s.enableVertexAttribArray(y),R[y]=1),P[y]!==S&&(s.vertexAttribDivisor(y,S),P[y]=S)}function v(){let y=r.newAttributes,S=r.enabledAttributes;for(let E=0,R=S.length;E<R;E++)S[E]!==y[E]&&(s.disableVertexAttribArray(E),S[E]=0)}function b(y,S,E,R,P,U,L){L===!0?s.vertexAttribIPointer(y,S,E,P,U):s.vertexAttribPointer(y,S,E,R,P,U)}function x(y,S,E,R){_();let P=R.attributes,U=E.getAttributes(),L=S.defaultAttributeValues;for(let O in U){let D=U[O];if(D.location>=0){let z=P[O];if(z===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let V=z.normalized,j=z.itemSize,q=e.get(z);if(q===void 0)continue;let te=q.buffer,K=q.type,ie=q.bytesPerElement,W=K===s.INT||K===s.UNSIGNED_INT||z.gpuType===yc;if(z.isInterleavedBufferAttribute){let G=z.data,J=G.stride,de=z.offset;if(G.isInstancedInterleavedBuffer){for(let pe=0;pe<D.locationSize;pe++)h(D.location+pe,G.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pe=0;pe<D.locationSize;pe++)m(D.location+pe);s.bindBuffer(s.ARRAY_BUFFER,te);for(let pe=0;pe<D.locationSize;pe++)b(D.location+pe,j/D.locationSize,K,V,J*ie,(de+j/D.locationSize*pe)*ie,W)}else{if(z.isInstancedBufferAttribute){for(let G=0;G<D.locationSize;G++)h(D.location+G,z.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let G=0;G<D.locationSize;G++)m(D.location+G);s.bindBuffer(s.ARRAY_BUFFER,te);for(let G=0;G<D.locationSize;G++)b(D.location+G,j/D.locationSize,K,V,j*ie,j/D.locationSize*G*ie,W)}}else if(L!==void 0){let V=L[O];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(D.location,V);break;case 3:s.vertexAttrib3fv(D.location,V);break;case 4:s.vertexAttrib4fv(D.location,V);break;default:s.vertexAttrib1fv(D.location,V)}}}}v()}function w(){C();for(let y in n){let S=n[y];for(let E in S){let R=S[E];for(let P in R)u(R[P].object),delete R[P];delete S[E]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let E in S){let R=S[E];for(let P in R)u(R[P].object),delete R[P];delete S[E]}delete n[y.id]}function T(y){for(let S in n){let E=n[S];if(E[y.id]===void 0)continue;let R=E[y.id];for(let P in R)u(R[P].object),delete R[P];delete E[y.id]}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Cx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Rn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Wn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),h=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:w,maxSamples:M}}function Ix(s){let e=this,t=null,n=0,i=!1,r=!1,o=new xn,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,b=v*4,x=h.clippingState||null;c.value=x,x=u(g,f,b,p);for(let w=0;w!==b;++w)x[w]=t[w];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let h=p+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,x=p;b!==_;++b,x+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Px(s){let e=new WeakMap;function t(o,a){return a===ps?o.mapping=Ws:a===vc&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ps||a===vc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wa(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xr=4,Td=[.125,.215,.35,.446,.526,.582],$s=20,Du=new Wi,wd=new Te,Uu=null,Nu=0,Fu=0,Ou=!1,Js=(1+Math.sqrt(5))/2,Wr=1/Js,Ad=[new k(-Js,Wr,0),new k(Js,Wr,0),new k(-Wr,0,Js),new k(Wr,0,Js),new k(0,Js,-Wr),new k(0,Js,Wr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Lx=new k,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Lx}=r;Uu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uu,Nu,Fu),this._renderer.xr.enabled=Ou,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uu=this._renderer.getRenderTarget(),Nu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:ti,format:Rn,colorSpace:an,depthBuffer:!1},i=Ed(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dx(r)),this._blurMaterial=Ux(r,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Du)}_sceneToCubeUV(e,t,n,i,r){let c=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(wd),d.toneMapping=Yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let _=new yt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new ut(new ln,_),h=!1,v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,h=!0):(_.color.copy(wd),h=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let w=this._cubeSize;tl(i,x*w,b>2?w:0,w,w),d.setRenderTarget(i),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ws||e.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Du)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ad[(i-r-1)%Ad.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ut(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$s-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):$s;m>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);let h=[],v=0;for(let T=0;T<$s;++T){let C=T/_,A=Math.exp(-C*C/2);h.push(A),T===0?v+=A:T<m&&(v+=2*A)}for(let T=0;T<h.length;T++)h[T]=h[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let x=this._sizeLods[i],w=3*x*(i>b-Xr?i-b+Xr:0),M=4*(this._cubeSize-x);tl(t,w,M,3*x,2*x),c.setRenderTarget(t),c.render(d,Du)}};function Dx(s){let e=[],t=[],n=[],i=s,r=s-Xr+1+Td.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Xr?c=Td[o-s+Xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,h=1,v=new Float32Array(_*g*p),b=new Float32Array(m*g*p),x=new Float32Array(h*g*p);for(let M=0;M<p;M++){let T=M%3*2/3-1,C=M>2?0:-1,A=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(A,_*g*M),b.set(f,m*g*M);let y=[M,M,M,M,M,M];x.set(y,h*g*M)}let w=new vt;w.setAttribute("position",new Tt(v,_)),w.setAttribute("uv",new Tt(b,m)),w.setAttribute("faceIndex",new Tt(x,h)),e.push(w),i>Xr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ed(s,e,t){let n=new _n(s,e,t);return n.texture.mapping=Ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ux(s,e,t){let n=new Float32Array($s),i=new k(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Cd(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Rd(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function Nx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ps||c===vc,u=c===Ws||c===Xs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new il(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new il(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ox(s,e,t,n){let i={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let b=0,x=v.length;b<x;b+=3){let w=v[b+0],M=v[b+1],T=v[b+2];f.push(w,M,M,T,T,w)}}else if(g!==void 0){let v=g.array;_=g.version;for(let b=0,x=v.length/3-1;b<x;b+=3){let w=b+0,M=b+1,T=b+2;f.push(w,M,M,T,T,w)}}else return;let m=new(Eu(f)?So:Mo)(f,1);m.version=_;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Bx(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let h=0;for(let v=0;v<g;v++)h+=p[v]*_[v];t.update(h,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function zx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function kx(s,e,t){let n=new WeakMap,i=new pt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let x=a.attributes.position.count*b,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*w*4*d),T=new bo(M,x,w,d);T.type=ei,T.needsUpdate=!0;let C=b*4;for(let y=0;y<d;y++){let S=m[y],E=h[y],R=v[y],P=x*w*4*y;for(let U=0;U<S.count;U++){let L=U*C;p===!0&&(i.fromBufferAttribute(S,U),M[P+L+0]=i.x,M[P+L+1]=i.y,M[P+L+2]=i.z,M[P+L+3]=0),g===!0&&(i.fromBufferAttribute(E,U),M[P+L+4]=i.x,M[P+L+5]=i.y,M[P+L+6]=i.z,M[P+L+7]=0),_===!0&&(i.fromBufferAttribute(R,U),M[P+L+8]=i.x,M[P+L+9]=i.y,M[P+L+10]=i.z,M[P+L+11]=R.itemSize===4?i.w:1)}}f={count:d,texture:T,size:new He(x,w)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Vx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Zd=new Yt,Id=new Bs(1,1),jd=new bo,Kd=new Ha,Jd=new wo,Pd=[],Ld=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Nd=new Float32Array(4);function Yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Pd[i];if(r===void 0&&(r=new Float32Array(i),Pd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rl(s,e){let t=Ld[e];t===void 0&&(t=new Int32Array(e),Ld[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Hx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function Wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function Xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function qx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Nd.set(n),s.uniformMatrix2fv(this.addr,!1,Nd),Qt(t,n)}}function Yx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Ud.set(n),s.uniformMatrix3fv(this.addr,!1,Ud),Qt(t,n)}}function Zx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Dd.set(n),s.uniformMatrix4fv(this.addr,!1,Dd),Qt(t,n)}}function jx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function Jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function Qx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function iv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Id.compareFunction=Tu,r=Id):r=Zd,t.setTexture2D(e||r,i)}function sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kd,i)}function rv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Jd,i)}function ov(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jd,i)}function av(s){switch(s){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Jx;case 35669:case 35673:return $x;case 5125:return Qx;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(s,e){s.uniform1fv(this.addr,e)}function lv(s,e){let t=Yr(e,this.size,2);s.uniform2fv(this.addr,t)}function uv(s,e){let t=Yr(e,this.size,3);s.uniform3fv(this.addr,t)}function hv(s,e){let t=Yr(e,this.size,4);s.uniform4fv(this.addr,t)}function fv(s,e){let t=Yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dv(s,e){let t=Yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function pv(s,e){let t=Yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function mv(s,e){s.uniform1iv(this.addr,e)}function gv(s,e){s.uniform2iv(this.addr,e)}function xv(s,e){s.uniform3iv(this.addr,e)}function vv(s,e){s.uniform4iv(this.addr,e)}function _v(s,e){s.uniform1uiv(this.addr,e)}function yv(s,e){s.uniform2uiv(this.addr,e)}function bv(s,e){s.uniform3uiv(this.addr,e)}function Mv(s,e){s.uniform4uiv(this.addr,e)}function Sv(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Zd,r[o])}function Tv(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Kd,r[o])}function wv(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Jd,r[o])}function Av(s,e,t){let n=this.cache,i=e.length,r=rl(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||jd,r[o])}function Ev(s){switch(s){case 5126:return cv;case 35664:return lv;case 35665:return uv;case 35666:return hv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return vv;case 5125:return _v;case 36294:return yv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Av}}var zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=av(t.type)}},ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ev(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function Fd(s,e){s.seq.push(e),s.map[e.id]=e}function Cv(s,e,t){let n=s.name,i=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),o=Bu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fd(t,l===void 0?new zu(a,s,e):new ku(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Vu(a),Fd(t,d)),t=d}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Cv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Od(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Rv=37297,Iv=0;function Pv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bd=new ft;function Lv(s){Mt._getMatrix(Bd,Mt.workingColorSpace,s);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case _o:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pv(s.getShaderSource(e),a)}else return r}function Dv(s,e){let t=Lv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uv(s,e){let t;switch(e){case td:t="Linear";break;case nd:t="Reinhard";break;case id:t="Cineon";break;case xc:t="ACESFilmic";break;case rd:t="AgX";break;case od:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new k;function Nv(){Mt.getLuminanceCoefficients(nl);let s=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function Ov(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Zo(s){return s!==""}function kd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(s){return s.replace(zv,Vv)}var kv=new Map;function Vv(s,e){let t=gt[e];if(t===void 0){let n=kv.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(s){return s.replace(Hv,Gv)}function Gv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Wv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Xv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case Ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function Yv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case du:e="ENVMAP_BLENDING_MULTIPLY";break;case Qf:e="ENVMAP_BLENDING_MIX";break;case ed:e="ENVMAP_BLENDING_ADD";break}return e}function Zv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Wv(t),l=Xv(t),u=qv(t),d=Yv(t),f=Zv(t),p=Fv(t),g=Ov(r),_=i.createProgram(),m,h,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zo).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zo).join(`
`),h.length>0&&(h+=`
`)):(m=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),h=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Dv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Hu(o),o=kd(o,t),o=Vd(o,t),a=Hu(a),a=kd(a,t),a=Vd(a,t),o=Hd(o),a=Hd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let b=v+m+o,x=v+h+a,w=Od(i,i.VERTEX_SHADER,b),M=Od(i,i.FRAGMENT_SHADER,x);i.attachShader(_,w),i.attachShader(_,M),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(S){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(_)||"",R=i.getShaderInfoLog(w)||"",P=i.getShaderInfoLog(M)||"",U=E.trim(),L=R.trim(),O=P.trim(),D=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,M);else{let V=zd(i,w,"vertex"),j=zd(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+V+`
`+j)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(L===""||O==="")&&(z=!1);z&&(S.diagnostics={runnable:D,programLog:U,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:h}})}i.deleteShader(w),i.deleteShader(M),C=new qr(i,_),A=Bv(i,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Rv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=M,this}var Kv=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wu(e),t.set(e,n)),n}},Wu=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function Jv(s,e,t,n,i,r,o){let a=new Rr,c=new Gu,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,y,S,E,R){let P=E.fog,U=R.geometry,L=A.isMeshStandardMaterial?E.environment:null,O=(A.isMeshStandardMaterial?t:e).get(A.envMap||L),D=O&&O.mapping===Ho?O.image.height:null,z=g[A.type];A.precision!==null&&(p=i.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=V!==void 0?V.length:0,q=0;U.morphAttributes.position!==void 0&&(q=1),U.morphAttributes.normal!==void 0&&(q=2),U.morphAttributes.color!==void 0&&(q=3);let te,K,ie,W;if(z){let At=Ai[z];te=At.vertexShader,K=At.fragmentShader}else te=A.vertexShader,K=A.fragmentShader,c.update(A),ie=c.getVertexShaderID(A),W=c.getFragmentShaderID(A);let G=s.getRenderTarget(),J=s.state.buffers.depth.getReversed(),de=R.isInstancedMesh===!0,pe=R.isBatchedMesh===!0,we=!!A.map,Qe=!!A.matcap,N=!!O,le=!!A.aoMap,xe=!!A.lightMap,Z=!!A.bumpMap,X=!!A.normalMap,ae=!!A.displacementMap,ee=!!A.emissiveMap,ue=!!A.metalnessMap,ce=!!A.roughnessMap,Se=A.anisotropy>0,B=A.clearcoat>0,I=A.dispersion>0,H=A.iridescence>0,Y=A.sheen>0,oe=A.transmission>0,re=Se&&!!A.anisotropyMap,Ce=B&&!!A.clearcoatMap,ye=B&&!!A.clearcoatNormalMap,ze=B&&!!A.clearcoatRoughnessMap,ge=H&&!!A.iridescenceMap,ve=H&&!!A.iridescenceThicknessMap,Ne=Y&&!!A.sheenColorMap,Ke=Y&&!!A.sheenRoughnessMap,Ye=!!A.specularMap,Ue=!!A.specularColorMap,rt=!!A.specularIntensityMap,$=oe&&!!A.transmissionMap,Ae=oe&&!!A.thicknessMap,De=!!A.gradientMap,Xe=!!A.alphaMap,Re=A.alphaTest>0,_e=!!A.alphaHash,je=!!A.extensions,ct=Yi;A.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ct=s.toneMapping);let xt={shaderID:z,shaderType:A.type,shaderName:A.name,vertexShader:te,fragmentShader:K,defines:A.defines,customVertexShaderID:ie,customFragmentShaderID:W,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:pe,batchingColor:pe&&R._colorsTexture!==null,instancing:de,instancingColor:de&&R.instanceColor!==null,instancingMorph:de&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:an,alphaToCoverage:!!A.alphaToCoverage,map:we,matcap:Qe,envMap:N,envMapMode:N&&O.mapping,envMapCubeUVHeight:D,aoMap:le,lightMap:xe,bumpMap:Z,normalMap:X,displacementMap:f&&ae,emissiveMap:ee,normalMapObjectSpace:X&&A.normalMapType===hd,normalMapTangentSpace:X&&A.normalMapType===Su,metalnessMap:ue,roughnessMap:ce,anisotropy:Se,anisotropyMap:re,clearcoat:B,clearcoatMap:Ce,clearcoatNormalMap:ye,clearcoatRoughnessMap:ze,dispersion:I,iridescence:H,iridescenceMap:ge,iridescenceThicknessMap:ve,sheen:Y,sheenColorMap:Ne,sheenRoughnessMap:Ke,specularMap:Ye,specularColorMap:Ue,specularIntensityMap:rt,transmission:oe,transmissionMap:$,thicknessMap:Ae,gradientMap:De,opaque:A.transparent===!1&&A.blending===Rs&&A.alphaToCoverage===!1,alphaMap:Xe,alphaTest:Re,alphaHash:_e,combine:A.combine,mapUv:we&&_(A.map.channel),aoMapUv:le&&_(A.aoMap.channel),lightMapUv:xe&&_(A.lightMap.channel),bumpMapUv:Z&&_(A.bumpMap.channel),normalMapUv:X&&_(A.normalMap.channel),displacementMapUv:ae&&_(A.displacementMap.channel),emissiveMapUv:ee&&_(A.emissiveMap.channel),metalnessMapUv:ue&&_(A.metalnessMap.channel),roughnessMapUv:ce&&_(A.roughnessMap.channel),anisotropyMapUv:re&&_(A.anisotropyMap.channel),clearcoatMapUv:Ce&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&_(A.sheenRoughnessMap.channel),specularMapUv:Ye&&_(A.specularMap.channel),specularColorMapUv:Ue&&_(A.specularColorMap.channel),specularIntensityMapUv:rt&&_(A.specularIntensityMap.channel),transmissionMapUv:$&&_(A.transmissionMap.channel),thicknessMapUv:Ae&&_(A.thicknessMap.channel),alphaMapUv:Xe&&_(A.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(X||Se),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(we||Xe),fog:!!P,useFog:A.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:R.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:we&&A.map.isVideoTexture===!0&&Mt.getTransfer(A.map.colorSpace)===Dt,decodeVideoTextureEmissive:ee&&A.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(A.emissiveMap.colorSpace)===Dt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===wt,flipSided:A.side===hn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:je&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&A.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function h(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let S in A.defines)y.push(S),y.push(A.defines[S]);return A.isRawShaderMaterial===!1&&(v(y,A),b(y,A),y.push(s.outputColorSpace)),y.push(A.customProgramCacheKey),y.join()}function v(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapCubeUVHeight),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.morphAttributeCount),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbes),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function b(A,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){let y=g[A.type],S;if(y){let E=Ai[y];S=Zs.clone(E.uniforms)}else S=A.uniforms;return S}function w(A,y){let S;for(let E=0,R=u.length;E<R;E++){let P=u[E];if(P.cacheKey===y){S=P,++S.usedTimes;break}}return S===void 0&&(S=new jv(s,y,A,r),u.push(S)),S}function M(A){if(--A.usedTimes===0){let y=u.indexOf(A);u[y]=u[u.length-1],u.pop(),A.destroy()}}function T(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:C}}function $v(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Qv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Wd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Xd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,p,g,_,m){let h=s[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function a(d,f,p,g,_,m){let h=o(d,f,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?i.push(h):t.push(h)}function c(d,f,p,g,_,m){let h=o(d,f,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?i.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||Qv),n.length>1&&n.sort(f||Wd),i.length>1&&i.sort(f||Wd)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function e_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Xd,s.set(n,[o])):i>=r.length?(o=new Xd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function t_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Te};break;case"SpotLight":t={position:new k,direction:new k,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function n_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var i_=0;function s_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function r_(s){let e=new t_,t=n_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,r=new st,o=new st;function a(l){let u=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,v=0,b=0,x=0,w=0,M=0,T=0;l.sort(s_);for(let A=0,y=l.length;A<y;A++){let S=l[A],E=S.color,R=S.intensity,P=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=E.r*R,d+=E.g*R,f+=E.b*R;else if(S.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(S.sh.coefficients[L],R);T++}else if(S.isDirectionalLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let O=S.shadow,D=t.get(S);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=S.shadow.matrix,v++}n.directional[p]=L,p++}else if(S.isSpotLight){let L=e.get(S);L.position.setFromMatrixPosition(S.matrixWorld),L.color.copy(E).multiplyScalar(R),L.distance=P,L.coneCos=Math.cos(S.angle),L.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),L.decay=S.decay,n.spot[_]=L;let O=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,O.updateMatrices(S),S.castShadow&&M++),n.spotLightMatrix[_]=O.matrix,S.castShadow){let D=t.get(S);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=U,x++}_++}else if(S.isRectAreaLight){let L=e.get(S);L.color.copy(E).multiplyScalar(R),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=L,m++}else if(S.isPointLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),L.distance=S.distance,L.decay=S.decay,S.castShadow){let O=S.shadow,D=t.get(S);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,D.shadowCameraNear=O.camera.near,D.shadowCameraFar=O.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=S.shadow.matrix,b++}n.point[g]=L,g++}else if(S.isHemisphereLight){let L=e.get(S);L.skyColor.copy(S.color).multiplyScalar(R),L.groundColor.copy(S.groundColor).multiplyScalar(R),n.hemi[h]=L,h++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==h||C.numDirectionalShadows!==v||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=h,C.numDirectionalShadows=v,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=T,n.version=i_++)}function c(l,u){let d=0,f=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let h=0,v=l.length;h<v;h++){let b=l[h];if(b.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(b.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function qd(s){let e=new r_(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new qd(s),e.set(i,[a])):r>=o.length?(a=new qd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function l_(s,e,t){let n=new Nr,i=new He,r=new He,o=new pt,a=new tc({depthPacking:ud}),c=new nc,l={},u=t.maxTextureSize,d={[Gn]:hn,[hn]:Gn,[wt]:wt},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:a_,fragmentShader:c_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let h=this.type;this.render=function(M,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let A=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),E=s.state;E.setBlending(qi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let R=h!==Ti&&this.type===Ti,P=h===Ti&&this.type!==Ti;for(let U=0,L=M.length;U<L;U++){let O=M[U],D=O.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let z=D.getFrameExtents();if(i.multiply(z),r.copy(D.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/z.x),i.x=r.x*z.x,D.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/z.y),i.y=r.y*z.y,D.mapSize.y=r.y)),D.map===null||R===!0||P===!0){let j=this.type!==Ti?{minFilter:on,magFilter:on}:{};D.map!==null&&D.map.dispose(),D.map=new _n(i.x,i.y,j),D.map.texture.name=O.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let V=D.getViewportCount();for(let j=0;j<V;j++){let q=D.getViewport(j);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),E.viewport(o),D.updateMatrices(O,j),n=D.getFrustum(),x(T,C,D.camera,O,this.type)}D.isPointLightShadow!==!0&&this.type===Ti&&v(D,C),D.needsUpdate=!1}h=this.type,m.needsUpdate=!1,s.setRenderTarget(A,y,S)};function v(M,T){let C=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new _n(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,C,p,_,null)}function b(M,T,C,A){let y=null,S=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(S!==void 0)y=S;else if(y=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let E=y.uuid,R=T.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let U=P[R];U===void 0&&(U=y.clone(),P[R]=U,T.addEventListener("dispose",w)),y=U}if(y.visible=T.visible,y.wireframe=T.wireframe,A===Ti?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let E=s.properties.get(y);E.light=C}return y}function x(M,T,C,A,y){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Ti)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let R=e.update(M),P=M.material;if(Array.isArray(P)){let U=R.groups;for(let L=0,O=U.length;L<O;L++){let D=U[L],z=P[D.materialIndex];if(z&&z.visible){let V=b(M,z,A,y);M.onBeforeShadow(s,M,T,C,R,V,D),s.renderBufferDirect(C,null,R,V,M,D),M.onAfterShadow(s,M,T,C,R,V,D)}}}else if(P.visible){let U=b(M,P,A,y);M.onBeforeShadow(s,M,T,C,R,U,null),s.renderBufferDirect(C,null,R,U,M,null),M.onAfterShadow(s,M,T,C,R,U,null)}}let E=M.children;for(let R=0,P=E.length;R<P;R++)x(E[R],T,C,A,y)}function w(M){M.target.removeEventListener("dispose",w);for(let C in l){let A=l[C],y=M.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}var u_={[uc]:hc,[fc]:mc,[dc]:gc,[Is]:pc,[hc]:uc,[mc]:fc,[gc]:dc,[pc]:Is};function h_(s,e){function t(){let $=!1,Ae=new pt,De=null,Xe=new pt(0,0,0,0);return{setMask:function(Re){De!==Re&&!$&&(s.colorMask(Re,Re,Re,Re),De=Re)},setLocked:function(Re){$=Re},setClear:function(Re,_e,je,ct,xt){xt===!0&&(Re*=ct,_e*=ct,je*=ct),Ae.set(Re,_e,je,ct),Xe.equals(Ae)===!1&&(s.clearColor(Re,_e,je,ct),Xe.copy(Ae))},reset:function(){$=!1,De=null,Xe.set(-1,0,0,0)}}}function n(){let $=!1,Ae=!1,De=null,Xe=null,Re=null;return{setReversed:function(_e){if(Ae!==_e){let je=e.get("EXT_clip_control");_e?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Ae=_e;let ct=Re;Re=null,this.setClear(ct)}},getReversed:function(){return Ae},setTest:function(_e){_e?G(s.DEPTH_TEST):J(s.DEPTH_TEST)},setMask:function(_e){De!==_e&&!$&&(s.depthMask(_e),De=_e)},setFunc:function(_e){if(Ae&&(_e=u_[_e]),Xe!==_e){switch(_e){case uc:s.depthFunc(s.NEVER);break;case hc:s.depthFunc(s.ALWAYS);break;case fc:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case dc:s.depthFunc(s.EQUAL);break;case pc:s.depthFunc(s.GEQUAL);break;case mc:s.depthFunc(s.GREATER);break;case gc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Xe=_e}},setLocked:function(_e){$=_e},setClear:function(_e){Re!==_e&&(Ae&&(_e=1-_e),s.clearDepth(_e),Re=_e)},reset:function(){$=!1,De=null,Xe=null,Re=null,Ae=!1}}}function i(){let $=!1,Ae=null,De=null,Xe=null,Re=null,_e=null,je=null,ct=null,xt=null;return{setTest:function(At){$||(At?G(s.STENCIL_TEST):J(s.STENCIL_TEST))},setMask:function(At){Ae!==At&&!$&&(s.stencilMask(At),Ae=At)},setFunc:function(At,Zn,Pn){(De!==At||Xe!==Zn||Re!==Pn)&&(s.stencilFunc(At,Zn,Pn),De=At,Xe=Zn,Re=Pn)},setOp:function(At,Zn,Pn){(_e!==At||je!==Zn||ct!==Pn)&&(s.stencilOp(At,Zn,Pn),_e=At,je=Zn,ct=Pn)},setLocked:function(At){$=At},setClear:function(At){xt!==At&&(s.clearStencil(At),xt=At)},reset:function(){$=!1,Ae=null,De=null,Xe=null,Re=null,_e=null,je=null,ct=null,xt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,v=null,b=null,x=null,w=null,M=null,T=new Te(0,0,0),C=0,A=!1,y=null,S=null,E=null,R=null,P=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=O>=1):D.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=O>=2);let z=null,V={},j=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),te=new pt().fromArray(j),K=new pt().fromArray(q);function ie($,Ae,De,Xe){let Re=new Uint8Array(4),_e=s.createTexture();s.bindTexture($,_e),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let je=0;je<De;je++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,Xe,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D(Ae+je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return _e}let W={};W[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(Is),Z(!1),X(lu),G(s.CULL_FACE),le(qi);function G($){u[$]!==!0&&(s.enable($),u[$]=!0)}function J($){u[$]!==!1&&(s.disable($),u[$]=!1)}function de($,Ae){return d[$]!==Ae?(s.bindFramebuffer($,Ae),d[$]=Ae,$===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Ae),$===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function pe($,Ae){let De=p,Xe=!1;if($){De=f.get(Ae),De===void 0&&(De=[],f.set(Ae,De));let Re=$.textures;if(De.length!==Re.length||De[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,je=Re.length;_e<je;_e++)De[_e]=s.COLOR_ATTACHMENT0+_e;De.length=Re.length,Xe=!0}}else De[0]!==s.BACK&&(De[0]=s.BACK,Xe=!0);Xe&&s.drawBuffers(De)}function we($){return g!==$?(s.useProgram($),g=$,!0):!1}let Qe={[os]:s.FUNC_ADD,[Ff]:s.FUNC_SUBTRACT,[Of]:s.FUNC_REVERSE_SUBTRACT};Qe[Bf]=s.MIN,Qe[zf]=s.MAX;let N={[kf]:s.ZERO,[Vf]:s.ONE,[Hf]:s.SRC_COLOR,[Oa]:s.SRC_ALPHA,[Zf]:s.SRC_ALPHA_SATURATE,[qf]:s.DST_COLOR,[Wf]:s.DST_ALPHA,[Gf]:s.ONE_MINUS_SRC_COLOR,[Ba]:s.ONE_MINUS_SRC_ALPHA,[Yf]:s.ONE_MINUS_DST_COLOR,[Xf]:s.ONE_MINUS_DST_ALPHA,[jf]:s.CONSTANT_COLOR,[Kf]:s.ONE_MINUS_CONSTANT_COLOR,[Jf]:s.CONSTANT_ALPHA,[$f]:s.ONE_MINUS_CONSTANT_ALPHA};function le($,Ae,De,Xe,Re,_e,je,ct,xt,At){if($===qi){_===!0&&(J(s.BLEND),_=!1);return}if(_===!1&&(G(s.BLEND),_=!0),$!==Nf){if($!==m||At!==A){if((h!==os||x!==os)&&(s.blendEquation(s.FUNC_ADD),h=os,x=os),At)switch($){case Rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vo:s.blendFunc(s.ONE,s.ONE);break;case hu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,b=null,w=null,M=null,T.set(0,0,0),C=0,m=$,A=At}return}Re=Re||Ae,_e=_e||De,je=je||Xe,(Ae!==h||Re!==x)&&(s.blendEquationSeparate(Qe[Ae],Qe[Re]),h=Ae,x=Re),(De!==v||Xe!==b||_e!==w||je!==M)&&(s.blendFuncSeparate(N[De],N[Xe],N[_e],N[je]),v=De,b=Xe,w=_e,M=je),(ct.equals(T)===!1||xt!==C)&&(s.blendColor(ct.r,ct.g,ct.b,xt),T.copy(ct),C=xt),m=$,A=!1}function xe($,Ae){$.side===wt?J(s.CULL_FACE):G(s.CULL_FACE);let De=$.side===hn;Ae&&(De=!De),Z(De),$.blending===Rs&&$.transparent===!1?le(qi):le($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Xe=$.stencilWrite;a.setTest(Xe),Xe&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ee($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):J(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z($){y!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),y=$)}function X($){$!==Df?(G(s.CULL_FACE),$!==S&&($===lu?s.cullFace(s.BACK):$===Uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):J(s.CULL_FACE),S=$}function ae($){$!==E&&(L&&s.lineWidth($),E=$)}function ee($,Ae,De){$?(G(s.POLYGON_OFFSET_FILL),(R!==Ae||P!==De)&&(s.polygonOffset(Ae,De),R=Ae,P=De)):J(s.POLYGON_OFFSET_FILL)}function ue($){$?G(s.SCISSOR_TEST):J(s.SCISSOR_TEST)}function ce($){$===void 0&&($=s.TEXTURE0+U-1),z!==$&&(s.activeTexture($),z=$)}function Se($,Ae,De){De===void 0&&(z===null?De=s.TEXTURE0+U-1:De=z);let Xe=V[De];Xe===void 0&&(Xe={type:void 0,texture:void 0},V[De]=Xe),(Xe.type!==$||Xe.texture!==Ae)&&(z!==De&&(s.activeTexture(De),z=De),s.bindTexture($,Ae||W[$]),Xe.type=$,Xe.texture=Ae)}function B(){let $=V[z];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{s.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Y(){try{s.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function oe(){try{s.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function re(){try{s.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ce(){try{s.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye(){try{s.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{s.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{s.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ve(){try{s.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ne($){te.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),te.copy($))}function Ke($){K.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),K.copy($))}function Ye($,Ae){let De=l.get(Ae);De===void 0&&(De=new WeakMap,l.set(Ae,De));let Xe=De.get($);Xe===void 0&&(Xe=s.getUniformBlockIndex(Ae,$.name),De.set($,Xe))}function Ue($,Ae){let Xe=l.get(Ae).get($);c.get(Ae)!==Xe&&(s.uniformBlockBinding(Ae,Xe,$.__bindingPointIndex),c.set(Ae,Xe))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},z=null,V={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,v=null,b=null,x=null,w=null,M=null,T=new Te(0,0,0),C=0,A=!1,y=null,S=null,E=null,R=null,P=null,te.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:J,bindFramebuffer:de,drawBuffers:pe,useProgram:we,setBlending:le,setMaterial:xe,setFlipSided:Z,setCullFace:X,setLineWidth:ae,setPolygonOffset:ee,setScissorTest:ue,activeTexture:ce,bindTexture:Se,unbindTexture:B,compressedTexImage2D:I,compressedTexImage3D:H,texImage2D:ge,texImage3D:ve,updateUBOMapping:Ye,uniformBlockBinding:Ue,texStorage2D:ye,texStorage3D:ze,texSubImage2D:Y,texSubImage3D:oe,compressedTexSubImage2D:re,compressedTexSubImage3D:Ce,scissor:Ne,viewport:Ke,reset:rt}}function f_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,I){return p?new OffscreenCanvas(B,I):Ar("canvas")}function _(B,I,H){let Y=1,oe=Se(B);if((oe.width>H||oe.height>H)&&(Y=H/Math.max(oe.width,oe.height)),Y<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let re=Math.floor(Y*oe.width),Ce=Math.floor(Y*oe.height);d===void 0&&(d=g(re,Ce));let ye=I?g(re,Ce):d;return ye.width=re,ye.height=Ce,ye.getContext("2d").drawImage(B,0,0,re,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+re+"x"+Ce+")."),ye}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),B;return B}function m(B){return B.generateMipmaps}function h(B){s.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(B,I,H,Y,oe=!1){if(B!==null){if(s[B]!==void 0)return s[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let re=I;if(I===s.RED&&(H===s.FLOAT&&(re=s.R32F),H===s.HALF_FLOAT&&(re=s.R16F),H===s.UNSIGNED_BYTE&&(re=s.R8)),I===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.R8UI),H===s.UNSIGNED_SHORT&&(re=s.R16UI),H===s.UNSIGNED_INT&&(re=s.R32UI),H===s.BYTE&&(re=s.R8I),H===s.SHORT&&(re=s.R16I),H===s.INT&&(re=s.R32I)),I===s.RG&&(H===s.FLOAT&&(re=s.RG32F),H===s.HALF_FLOAT&&(re=s.RG16F),H===s.UNSIGNED_BYTE&&(re=s.RG8)),I===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.RG8UI),H===s.UNSIGNED_SHORT&&(re=s.RG16UI),H===s.UNSIGNED_INT&&(re=s.RG32UI),H===s.BYTE&&(re=s.RG8I),H===s.SHORT&&(re=s.RG16I),H===s.INT&&(re=s.RG32I)),I===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.RGB8UI),H===s.UNSIGNED_SHORT&&(re=s.RGB16UI),H===s.UNSIGNED_INT&&(re=s.RGB32UI),H===s.BYTE&&(re=s.RGB8I),H===s.SHORT&&(re=s.RGB16I),H===s.INT&&(re=s.RGB32I)),I===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(re=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(re=s.RGBA16UI),H===s.UNSIGNED_INT&&(re=s.RGBA32UI),H===s.BYTE&&(re=s.RGBA8I),H===s.SHORT&&(re=s.RGBA16I),H===s.INT&&(re=s.RGBA32I)),I===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(re=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(re=s.R11F_G11F_B10F)),I===s.RGBA){let Ce=oe?_o:Mt.getTransfer(Y);H===s.FLOAT&&(re=s.RGBA32F),H===s.HALF_FLOAT&&(re=s.RGBA16F),H===s.UNSIGNED_BYTE&&(re=Ce===Dt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(B,I){let H;return B?I===null||I===wi||I===kr?H=s.DEPTH24_STENCIL8:I===ei?H=s.DEPTH32F_STENCIL8:I===zr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===wi||I===kr?H=s.DEPTH_COMPONENT24:I===ei?H=s.DEPTH_COMPONENT32F:I===zr&&(H=s.DEPTH_COMPONENT16),H}function w(B,I){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==on&&B.minFilter!==qt?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function M(B){let I=B.target;I.removeEventListener("dispose",M),C(I),I.isVideoTexture&&u.delete(I)}function T(B){let I=B.target;I.removeEventListener("dispose",T),y(I)}function C(B){let I=n.get(B);if(I.__webglInit===void 0)return;let H=B.source,Y=f.get(H);if(Y){let oe=Y[I.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&A(B),Object.keys(Y).length===0&&f.delete(H)}n.remove(B)}function A(B){let I=n.get(B);s.deleteTexture(I.__webglTexture);let H=B.source,Y=f.get(H);delete Y[I.__cacheKey],o.memory.textures--}function y(B){let I=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(I.__webglFramebuffer[Y]))for(let oe=0;oe<I.__webglFramebuffer[Y].length;oe++)s.deleteFramebuffer(I.__webglFramebuffer[Y][oe]);else s.deleteFramebuffer(I.__webglFramebuffer[Y]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[Y])}else{if(Array.isArray(I.__webglFramebuffer))for(let Y=0;Y<I.__webglFramebuffer.length;Y++)s.deleteFramebuffer(I.__webglFramebuffer[Y]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Y=0;Y<I.__webglColorRenderbuffer.length;Y++)I.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[Y]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let H=B.textures;for(let Y=0,oe=H.length;Y<oe;Y++){let re=n.get(H[Y]);re.__webglTexture&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(B)}let S=0;function E(){S=0}function R(){let B=S;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),S+=1,B}function P(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function U(B,I){let H=n.get(B);if(B.isVideoTexture&&ue(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&H.__version!==B.version){let Y=B.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,B,I);return}}else B.isExternalTexture&&(H.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+I)}function L(B,I){let H=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){W(H,B,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+I)}function O(B,I){let H=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&H.__version!==B.version){W(H,B,I);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+I)}function D(B,I){let H=n.get(B);if(B.version>0&&H.__version!==B.version){G(H,B,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+I)}let z={[vn]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[as]:s.MIRRORED_REPEAT},V={[on]:s.NEAREST,[_c]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[qt]:s.LINEAR,[Br]:s.LINEAR_MIPMAP_NEAREST,[On]:s.LINEAR_MIPMAP_LINEAR},j={[fd]:s.NEVER,[vd]:s.ALWAYS,[dd]:s.LESS,[Tu]:s.LEQUAL,[pd]:s.EQUAL,[xd]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function q(B,I){if(I.type===ei&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===qt||I.magFilter===Br||I.magFilter===qs||I.magFilter===On||I.minFilter===qt||I.minFilter===Br||I.minFilter===qs||I.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,z[I.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,z[I.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,z[I.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,V[I.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,V[I.minFilter]),I.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,j[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===on||I.minFilter!==qs&&I.minFilter!==On||I.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function te(B,I){let H=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",M));let Y=I.source,oe=f.get(Y);oe===void 0&&(oe={},f.set(Y,oe));let re=P(I);if(re!==B.__cacheKey){oe[re]===void 0&&(oe[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),oe[re].usedTimes++;let Ce=oe[B.__cacheKey];Ce!==void 0&&(oe[B.__cacheKey].usedTimes--,Ce.usedTimes===0&&A(I)),B.__cacheKey=re,B.__webglTexture=oe[re].texture}return H}function K(B,I,H){return Math.floor(Math.floor(B/H)/I)}function ie(B,I,H,Y){let re=B.updateRanges;if(re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,H,Y,I.data);else{re.sort((ve,Ne)=>ve.start-Ne.start);let Ce=0;for(let ve=1;ve<re.length;ve++){let Ne=re[Ce],Ke=re[ve],Ye=Ne.start+Ne.count,Ue=K(Ke.start,I.width,4),rt=K(Ne.start,I.width,4);Ke.start<=Ye+1&&Ue===rt&&K(Ke.start+Ke.count-1,I.width,4)===Ue?Ne.count=Math.max(Ne.count,Ke.start+Ke.count-Ne.start):(++Ce,re[Ce]=Ke)}re.length=Ce+1;let ye=s.getParameter(s.UNPACK_ROW_LENGTH),ze=s.getParameter(s.UNPACK_SKIP_PIXELS),ge=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let ve=0,Ne=re.length;ve<Ne;ve++){let Ke=re[ve],Ye=Math.floor(Ke.start/4),Ue=Math.ceil(Ke.count/4),rt=Ye%I.width,$=Math.floor(Ye/I.width),Ae=Ue,De=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),s.pixelStorei(s.UNPACK_SKIP_ROWS,$),t.texSubImage2D(s.TEXTURE_2D,0,rt,$,Ae,De,H,Y,I.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ye),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function W(B,I,H){let Y=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Y=s.TEXTURE_3D);let oe=te(B,I),re=I.source;t.bindTexture(Y,B.__webglTexture,s.TEXTURE0+H);let Ce=n.get(re);if(re.version!==Ce.__version||oe===!0){t.activeTexture(s.TEXTURE0+H);let ye=Mt.getPrimaries(Mt.workingColorSpace),ze=I.colorSpace===Zi?null:Mt.getPrimaries(I.colorSpace),ge=I.colorSpace===Zi||ye===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ve=_(I.image,!1,i.maxTextureSize);ve=ce(I,ve);let Ne=r.convert(I.format,I.colorSpace),Ke=r.convert(I.type),Ye=b(I.internalFormat,Ne,Ke,I.colorSpace,I.isVideoTexture);q(Y,I);let Ue,rt=I.mipmaps,$=I.isVideoTexture!==!0,Ae=Ce.__version===void 0||oe===!0,De=re.dataReady,Xe=w(I,ve);if(I.isDepthTexture)Ye=x(I.format===Vr,I.type),Ae&&($?t.texStorage2D(s.TEXTURE_2D,1,Ye,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,Ye,ve.width,ve.height,0,Ne,Ke,null));else if(I.isDataTexture)if(rt.length>0){$&&Ae&&t.texStorage2D(s.TEXTURE_2D,Xe,Ye,rt[0].width,rt[0].height);for(let Re=0,_e=rt.length;Re<_e;Re++)Ue=rt[Re],$?De&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,Ue.width,Ue.height,Ne,Ke,Ue.data):t.texImage2D(s.TEXTURE_2D,Re,Ye,Ue.width,Ue.height,0,Ne,Ke,Ue.data);I.generateMipmaps=!1}else $?(Ae&&t.texStorage2D(s.TEXTURE_2D,Xe,Ye,ve.width,ve.height),De&&ie(I,ve,Ne,Ke)):t.texImage2D(s.TEXTURE_2D,0,Ye,ve.width,ve.height,0,Ne,Ke,ve.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){$&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,Ye,rt[0].width,rt[0].height,ve.depth);for(let Re=0,_e=rt.length;Re<_e;Re++)if(Ue=rt[Re],I.format!==Rn)if(Ne!==null)if($){if(De)if(I.layerUpdates.size>0){let je=Lu(Ue.width,Ue.height,I.format,I.type);for(let ct of I.layerUpdates){let xt=Ue.data.subarray(ct*je/Ue.data.BYTES_PER_ELEMENT,(ct+1)*je/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,ct,Ue.width,Ue.height,1,Ne,xt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,Ue.width,Ue.height,ve.depth,Ne,Ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Re,Ye,Ue.width,Ue.height,ve.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?De&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,Ue.width,Ue.height,ve.depth,Ne,Ke,Ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Re,Ye,Ue.width,Ue.height,ve.depth,0,Ne,Ke,Ue.data)}else{$&&Ae&&t.texStorage2D(s.TEXTURE_2D,Xe,Ye,rt[0].width,rt[0].height);for(let Re=0,_e=rt.length;Re<_e;Re++)Ue=rt[Re],I.format!==Rn?Ne!==null?$?De&&t.compressedTexSubImage2D(s.TEXTURE_2D,Re,0,0,Ue.width,Ue.height,Ne,Ue.data):t.compressedTexImage2D(s.TEXTURE_2D,Re,Ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?De&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,Ue.width,Ue.height,Ne,Ke,Ue.data):t.texImage2D(s.TEXTURE_2D,Re,Ye,Ue.width,Ue.height,0,Ne,Ke,Ue.data)}else if(I.isDataArrayTexture)if($){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,Ye,ve.width,ve.height,ve.depth),De)if(I.layerUpdates.size>0){let Re=Lu(ve.width,ve.height,I.format,I.type);for(let _e of I.layerUpdates){let je=ve.data.subarray(_e*Re/ve.data.BYTES_PER_ELEMENT,(_e+1)*Re/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,ve.width,ve.height,1,Ne,Ke,je)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Ke,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ye,ve.width,ve.height,ve.depth,0,Ne,Ke,ve.data);else if(I.isData3DTexture)$?(Ae&&t.texStorage3D(s.TEXTURE_3D,Xe,Ye,ve.width,ve.height,ve.depth),De&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Ke,ve.data)):t.texImage3D(s.TEXTURE_3D,0,Ye,ve.width,ve.height,ve.depth,0,Ne,Ke,ve.data);else if(I.isFramebufferTexture){if(Ae)if($)t.texStorage2D(s.TEXTURE_2D,Xe,Ye,ve.width,ve.height);else{let Re=ve.width,_e=ve.height;for(let je=0;je<Xe;je++)t.texImage2D(s.TEXTURE_2D,je,Ye,Re,_e,0,Ne,Ke,null),Re>>=1,_e>>=1}}else if(rt.length>0){if($&&Ae){let Re=Se(rt[0]);t.texStorage2D(s.TEXTURE_2D,Xe,Ye,Re.width,Re.height)}for(let Re=0,_e=rt.length;Re<_e;Re++)Ue=rt[Re],$?De&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,Ne,Ke,Ue):t.texImage2D(s.TEXTURE_2D,Re,Ye,Ne,Ke,Ue);I.generateMipmaps=!1}else if($){if(Ae){let Re=Se(ve);t.texStorage2D(s.TEXTURE_2D,Xe,Ye,Re.width,Re.height)}De&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,Ke,ve)}else t.texImage2D(s.TEXTURE_2D,0,Ye,Ne,Ke,ve);m(I)&&h(Y),Ce.__version=re.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function G(B,I,H){if(I.image.length!==6)return;let Y=te(B,I),oe=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+H);let re=n.get(oe);if(oe.version!==re.__version||Y===!0){t.activeTexture(s.TEXTURE0+H);let Ce=Mt.getPrimaries(Mt.workingColorSpace),ye=I.colorSpace===Zi?null:Mt.getPrimaries(I.colorSpace),ze=I.colorSpace===Zi||Ce===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let ge=I.isCompressedTexture||I.image[0].isCompressedTexture,ve=I.image[0]&&I.image[0].isDataTexture,Ne=[];for(let _e=0;_e<6;_e++)!ge&&!ve?Ne[_e]=_(I.image[_e],!0,i.maxCubemapSize):Ne[_e]=ve?I.image[_e].image:I.image[_e],Ne[_e]=ce(I,Ne[_e]);let Ke=Ne[0],Ye=r.convert(I.format,I.colorSpace),Ue=r.convert(I.type),rt=b(I.internalFormat,Ye,Ue,I.colorSpace),$=I.isVideoTexture!==!0,Ae=re.__version===void 0||Y===!0,De=oe.dataReady,Xe=w(I,Ke);q(s.TEXTURE_CUBE_MAP,I);let Re;if(ge){$&&Ae&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Xe,rt,Ke.width,Ke.height);for(let _e=0;_e<6;_e++){Re=Ne[_e].mipmaps;for(let je=0;je<Re.length;je++){let ct=Re[je];I.format!==Rn?Ye!==null?$?De&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,ct.width,ct.height,Ye,ct.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,rt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,ct.width,ct.height,Ye,Ue,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,rt,ct.width,ct.height,0,Ye,Ue,ct.data)}}}else{if(Re=I.mipmaps,$&&Ae){Re.length>0&&Xe++;let _e=Se(Ne[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Xe,rt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ve){$?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ne[_e].width,Ne[_e].height,Ye,Ue,Ne[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,rt,Ne[_e].width,Ne[_e].height,0,Ye,Ue,Ne[_e].data);for(let je=0;je<Re.length;je++){let xt=Re[je].image[_e].image;$?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,xt.width,xt.height,Ye,Ue,xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,rt,xt.width,xt.height,0,Ye,Ue,xt.data)}}else{$?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ye,Ue,Ne[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,rt,Ye,Ue,Ne[_e]);for(let je=0;je<Re.length;je++){let ct=Re[je];$?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,Ye,Ue,ct.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,rt,Ye,Ue,ct.image[_e])}}}m(I)&&h(s.TEXTURE_CUBE_MAP),re.__version=oe.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function J(B,I,H,Y,oe,re){let Ce=r.convert(H.format,H.colorSpace),ye=r.convert(H.type),ze=b(H.internalFormat,Ce,ye,H.colorSpace),ge=n.get(I),ve=n.get(H);if(ve.__renderTarget=I,!ge.__hasExternalTextures){let Ne=Math.max(1,I.width>>re),Ke=Math.max(1,I.height>>re);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,re,ze,Ne,Ke,I.depth,0,Ce,ye,null):t.texImage2D(oe,re,ze,Ne,Ke,0,Ce,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),ee(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,oe,ve.__webglTexture,0,ae(I)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,oe,ve.__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(B,I,H){if(s.bindRenderbuffer(s.RENDERBUFFER,B),I.depthBuffer){let Y=I.depthTexture,oe=Y&&Y.isDepthTexture?Y.type:null,re=x(I.stencilBuffer,oe),Ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=ae(I);ee(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,re,I.width,I.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,re,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,re,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,B)}else{let Y=I.textures;for(let oe=0;oe<Y.length;oe++){let re=Y[oe],Ce=r.convert(re.format,re.colorSpace),ye=r.convert(re.type),ze=b(re.internalFormat,Ce,ye,re.colorSpace),ge=ae(I);H&&ee(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,ze,I.width,I.height):ee(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,ze,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ze,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(I.depthTexture);Y.__renderTarget=I,(!Y.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);let oe=Y.__webglTexture,re=ae(I);if(I.depthTexture.format===wr)ee(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(I.depthTexture.format===Vr)ee(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,re):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function we(B){let I=n.get(B),H=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let Y=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Y){let oe=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Y.removeEventListener("dispose",oe)};Y.addEventListener("dispose",oe),I.__depthDisposeCallback=oe}I.__boundDepthTexture=Y}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=B.texture.mipmaps;Y&&Y.length>0?pe(I.__webglFramebuffer[0],B):pe(I.__webglFramebuffer,B)}else if(H){I.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[Y]),I.__webglDepthbuffer[Y]===void 0)I.__webglDepthbuffer[Y]=s.createRenderbuffer(),de(I.__webglDepthbuffer[Y],B,!1);else{let oe=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=I.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,re)}}else{let Y=B.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),de(I.__webglDepthbuffer,B,!1);else{let oe=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,re)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(B,I,H){let Y=n.get(B);I!==void 0&&J(Y.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&we(B)}function N(B){let I=B.texture,H=n.get(B),Y=n.get(I);B.addEventListener("dispose",T);let oe=B.textures,re=B.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=I.version,o.memory.textures++),re){H.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer[ye]=[];for(let ze=0;ze<I.mipmaps.length;ze++)H.__webglFramebuffer[ye][ze]=s.createFramebuffer()}else H.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer=[];for(let ye=0;ye<I.mipmaps.length;ye++)H.__webglFramebuffer[ye]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let ye=0,ze=oe.length;ye<ze;ye++){let ge=n.get(oe[ye]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&ee(B)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ye=0;ye<oe.length;ye++){let ze=oe[ye];H.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ye]);let ge=r.convert(ze.format,ze.colorSpace),ve=r.convert(ze.type),Ne=b(ze.internalFormat,ge,ve,ze.colorSpace,B.isXRRenderTarget===!0),Ke=ae(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Ne,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,H.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),de(H.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(re){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),q(s.TEXTURE_CUBE_MAP,I);for(let ye=0;ye<6;ye++)if(I.mipmaps&&I.mipmaps.length>0)for(let ze=0;ze<I.mipmaps.length;ze++)J(H.__webglFramebuffer[ye][ze],B,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ze);else J(H.__webglFramebuffer[ye],B,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(I)&&h(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ye=0,ze=oe.length;ye<ze;ye++){let ge=oe[ye],ve=n.get(ge),Ne=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ne=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,ve.__webglTexture),q(Ne,ge),J(H.__webglFramebuffer,B,ge,s.COLOR_ATTACHMENT0+ye,Ne,0),m(ge)&&h(Ne)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ye=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,Y.__webglTexture),q(ye,I),I.mipmaps&&I.mipmaps.length>0)for(let ze=0;ze<I.mipmaps.length;ze++)J(H.__webglFramebuffer[ze],B,I,s.COLOR_ATTACHMENT0,ye,ze);else J(H.__webglFramebuffer,B,I,s.COLOR_ATTACHMENT0,ye,0);m(I)&&h(ye),t.unbindTexture()}B.depthBuffer&&we(B)}function le(B){let I=B.textures;for(let H=0,Y=I.length;H<Y;H++){let oe=I[H];if(m(oe)){let re=v(B),Ce=n.get(oe).__webglTexture;t.bindTexture(re,Ce),h(re),t.unbindTexture()}}}let xe=[],Z=[];function X(B){if(B.samples>0){if(ee(B)===!1){let I=B.textures,H=B.width,Y=B.height,oe=s.COLOR_BUFFER_BIT,re=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(B),ye=I.length>1;if(ye)for(let ge=0;ge<I.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let ze=B.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ge=0;ge<I.length;ge++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[ge]);let ve=n.get(I[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,H,Y,0,0,H,Y,oe,s.NEAREST),c===!0&&(xe.length=0,Z.length=0,xe.push(s.COLOR_ATTACHMENT0+ge),B.depthBuffer&&B.resolveDepthBuffer===!1&&(xe.push(re),Z.push(re),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let ge=0;ge<I.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[ge]);let ve=n.get(I[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let I=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ae(B){return Math.min(i.maxSamples,B.samples)}function ee(B){let I=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ue(B){let I=o.render.frame;u.get(B)!==I&&(u.set(B,I),B.update())}function ce(B,I){let H=B.colorSpace,Y=B.format,oe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||H!==an&&H!==Zi&&(Mt.getTransfer(H)===Dt?(Y!==Rn||oe!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),I}function Se(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=E,this.setTexture2D=U,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=D,this.rebindTextures=Qe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ee}function d_(s,e){function t(n,i=Zi){let r,o=Mt.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return s.BYTE;if(n===gu)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===yc)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===ei)return s.FLOAT;if(n===ti)return s.HALF_FLOAT;if(n===_u)return s.ALPHA;if(n===yu)return s.RGB;if(n===Rn)return s.RGBA;if(n===wr)return s.DEPTH_COMPONENT;if(n===Vr)return s.DEPTH_STENCIL;if(n===Hr)return s.RED;if(n===Sc)return s.RED_INTEGER;if(n===bu)return s.RG;if(n===Tc)return s.RG_INTEGER;if(n===wc)return s.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Ec||n===Cc||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Pc)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Zc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===Jc||n===$c||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends ki{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Xu,h={},v=t.getContextAttributes(),b=null,x=null,w=[],M=[],T=new He,C=null,A=new Ht;A.viewport=new pt;let y=new Ht;y.viewport=new pt;let S=[A,y],E=new cc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let G=w[W];return G===void 0&&(G=new Pr,w[W]=G),G.getTargetRaySpace()},this.getControllerGrip=function(W){let G=w[W];return G===void 0&&(G=new Pr,w[W]=G),G.getGripSpace()},this.getHand=function(W){let G=w[W];return G===void 0&&(G=new Pr,w[W]=G),G.getHandSpace()};function U(W){let G=M.indexOf(W.inputSource);if(G===-1)return;let J=w[G];J!==void 0&&(J.update(W.inputSource,W.frame,l||o),J.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",O);for(let W=0;W<w.length;W++){let G=M[W];G!==null&&(M[W]=null,w[W].disconnect(G))}R=null,P=null,m.reset();for(let W in h)delete h[W];e.setRenderTarget(b),p=null,f=null,d=null,i=null,x=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",L),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,de=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?Vr:wr,de=v.stencil?kr:wi);let we={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(we),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new _n(f.textureWidth,f.textureHeight,{format:Rn,type:Wn,depthTexture:new Bs(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new _n(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(W){for(let G=0;G<W.removed.length;G++){let J=W.removed[G],de=M.indexOf(J);de>=0&&(M[de]=null,w[de].disconnect(J))}for(let G=0;G<W.added.length;G++){let J=W.added[G],de=M.indexOf(J);if(de===-1){for(let we=0;we<w.length;we++)if(we>=M.length){M.push(J),de=we;break}else if(M[we]===null){M[we]=J,de=we;break}if(de===-1)break}let pe=w[de];pe&&pe.connect(J)}}let D=new k,z=new k;function V(W,G,J){D.setFromMatrixPosition(G.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);let de=D.distanceTo(z),pe=G.projectionMatrix.elements,we=J.projectionMatrix.elements,Qe=pe[14]/(pe[10]-1),N=pe[14]/(pe[10]+1),le=(pe[9]+1)/pe[5],xe=(pe[9]-1)/pe[5],Z=(pe[8]-1)/pe[0],X=(we[8]+1)/we[0],ae=Qe*Z,ee=Qe*X,ue=de/(-Z+X),ce=ue*-Z;if(G.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ce),W.translateZ(ue),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),pe[10]===-1)W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Se=Qe+ue,B=N+ue,I=ae-ce,H=ee+(de-ce),Y=le*N/B*Se,oe=xe*N/B*Se;W.projectionMatrix.makePerspective(I,H,Y,oe,Se,B),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,G){G===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(G.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let G=W.near,J=W.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(J=m.depthFar)),E.near=y.near=A.near=G,E.far=y.far=A.far=J,(R!==E.near||P!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,P=E.far),E.layers.mask=W.layers.mask|6,A.layers.mask=E.layers.mask&3,y.layers.mask=E.layers.mask&5;let de=W.parent,pe=E.cameras;j(E,de);for(let we=0;we<pe.length;we++)j(pe[we],de);pe.length===2?V(E,A,y):E.projectionMatrix.copy(A.projectionMatrix),q(W,E,de)};function q(W,G,J){J===null?W.matrix.copy(G.matrixWorld):(W.matrix.copy(J.matrixWorld),W.matrix.invert(),W.matrix.multiply(G.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ds*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(W){return h[W]};let te=null;function K(W,G){if(u=G.getViewerPose(l||o),g=G,u!==null){let J=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let de=!1;J.length!==E.cameras.length&&(E.cameras.length=0,de=!0);for(let N=0;N<J.length;N++){let le=J[N],xe=null;if(p!==null)xe=p.getViewport(le);else{let X=d.getViewSubImage(f,le);xe=X.viewport,N===0&&(e.setRenderTargetTextures(x,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(x))}let Z=S[N];Z===void 0&&(Z=new Ht,Z.layers.enable(N),Z.viewport=new pt,S[N]=Z),Z.matrix.fromArray(le.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(le.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(xe.x,xe.y,xe.width,xe.height),N===0&&(E.matrix.copy(Z.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),de===!0&&E.cameras.push(Z)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let N=d.getDepthInformation(J[0]);N&&N.isValid&&N.texture&&m.init(N,i.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let N=0;N<J.length;N++){let le=J[N].camera;if(le){let xe=h[le];xe||(xe=new Io,h[le]=xe);let Z=d.getCameraImage(le);xe.sourceTexture=Z}}}}for(let J=0;J<w.length;J++){let de=M[J],pe=w[J];de!==null&&pe!==void 0&&pe.update(de,G,l||o)}te&&te(W,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let ie=new Yd;ie.setAnimationLoop(K),this.setAnimationLoop=function(W){te=W},this.dispose=function(){}}},Ks=new yn,g_=new st;function x_(s,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Cu(s)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function i(m,h,v,b,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,v,b):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===hn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===hn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let v=e.get(h),b=v.envMap,x=v.envMapRotation;b&&(m.envMap.value=b,Ks.copy(x),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Ks)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,v,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,v){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){let v=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function v_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let x=b.program;n.uniformBlockBinding(v,x)}function l(v,b){let x=i[v.id];x===void 0&&(g(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(v,w);let M=e.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function u(v){let b=d();v.__bindingPointIndex=b;let x=s.createBuffer(),w=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,x),x}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=i[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,T=x.length;M<T;M++){let C=Array.isArray(x[M])?x[M]:[x[M]];for(let A=0,y=C.length;A<y;A++){let S=C[A];if(p(S,M,A,w)===!0){let E=S.__offset,R=Array.isArray(S.value)?S.value:[S.value],P=0;for(let U=0;U<R.length;U++){let L=R[U],O=_(L);typeof L=="number"||typeof L=="boolean"?(S.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,E+P,S.__data)):L.isMatrix3?(S.__data[0]=L.elements[0],S.__data[1]=L.elements[1],S.__data[2]=L.elements[2],S.__data[3]=0,S.__data[4]=L.elements[3],S.__data[5]=L.elements[4],S.__data[6]=L.elements[5],S.__data[7]=0,S.__data[8]=L.elements[6],S.__data[9]=L.elements[7],S.__data[10]=L.elements[8],S.__data[11]=0):(L.toArray(S.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,E,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,b,x,w){let M=v.value,T=b+"_"+x;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:w[T]=M.clone(),!0;{let C=w[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(v){let b=v.uniforms,x=0,w=16;for(let T=0,C=b.length;T<C;T++){let A=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,S=A.length;y<S;y++){let E=A[y],R=Array.isArray(E.value)?E.value:[E.value];for(let P=0,U=R.length;P<U;P++){let L=R[P],O=_(L),D=x%w,z=D%O.boundary,V=D+z;x+=z,V!==0&&w-V<O.storage&&(x+=w-V),E.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=x,x+=O.storage}}}let M=x%w;return M>0&&(x+=w-M),v.__size=x,v.__cache={},this}function _(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function h(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:h}}var sl=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,h=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=It;let M=0,T=0,C=null,A=-1,y=null,S=new pt,E=new pt,R=null,P=new Te(0),U=0,L=t.width,O=t.height,D=1,z=null,V=null,j=new pt(0,0,L,O),q=new pt(0,0,L,O),te=!1,K=new Nr,ie=!1,W=!1,G=new st,J=new k,de=new pt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Qe(){return C===null?D:1}let N=n;function le(F,ne){return t.getContext(F,ne)}try{let F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Re,!1),N===null){let ne="webgl2";if(N=le(ne,F),N===null)throw le(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let xe,Z,X,ae,ee,ue,ce,Se,B,I,H,Y,oe,re,Ce,ye,ze,ge,ve,Ne,Ke,Ye,Ue,rt;function $(){xe=new Fx(N),xe.init(),Ye=new d_(N,xe),Z=new Rx(N,xe,e,Ye),X=new h_(N,xe),Z.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),ae=new zx(N),ee=new $v,ue=new f_(N,xe,X,ee,Z,Ye,ae),ce=new Px(x),Se=new Nx(x),B=new Xm(N),Ue=new Ex(N,B),I=new Ox(N,B,ae,Ue),H=new Vx(N,I,B,ae),ve=new kx(N,Z,ue),ye=new Ix(ee),Y=new Jv(x,ce,Se,xe,Z,Ue,ye),oe=new x_(x,ee),re=new e_,Ce=new o_(xe),ge=new Ax(x,ce,Se,X,H,p,c),ze=new l_(x,H,Z),rt=new v_(N,ae,Z,X),Ne=new Cx(N,xe,ae),Ke=new Bx(N,xe,ae),ae.programs=Y.programs,x.capabilities=Z,x.extensions=xe,x.properties=ee,x.renderLists=re,x.shadowMap=ze,x.state=X,x.info=ae}$();let Ae=new qu(x,N);this.xr=Ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=xe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=xe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(F){F!==void 0&&(D=F,this.setSize(L,O,!1))},this.getSize=function(F){return F.set(L,O)},this.setSize=function(F,ne,he=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=F,O=ne,t.width=Math.floor(F*D),t.height=Math.floor(ne*D),he===!0&&(t.style.width=F+"px",t.style.height=ne+"px"),this.setViewport(0,0,F,ne)},this.getDrawingBufferSize=function(F){return F.set(L*D,O*D).floor()},this.setDrawingBufferSize=function(F,ne,he){L=F,O=ne,D=he,t.width=Math.floor(F*he),t.height=Math.floor(ne*he),this.setViewport(0,0,F,ne)},this.getCurrentViewport=function(F){return F.copy(S)},this.getViewport=function(F){return F.copy(j)},this.setViewport=function(F,ne,he,fe){F.isVector4?j.set(F.x,F.y,F.z,F.w):j.set(F,ne,he,fe),X.viewport(S.copy(j).multiplyScalar(D).round())},this.getScissor=function(F){return F.copy(q)},this.setScissor=function(F,ne,he,fe){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,ne,he,fe),X.scissor(E.copy(q).multiplyScalar(D).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(F){X.setScissorTest(te=F)},this.setOpaqueSort=function(F){z=F},this.setTransparentSort=function(F){V=F},this.getClearColor=function(F){return F.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(F=!0,ne=!0,he=!0){let fe=0;if(F){let se=!1;if(C!==null){let Ie=C.texture.format;se=Ie===wc||Ie===Tc||Ie===Sc}if(se){let Ie=C.texture.type,Be=Ie===Wn||Ie===wi||Ie===zr||Ie===kr||Ie===bc||Ie===Mc,Ze=ge.getClearColor(),Fe=ge.getClearAlpha(),Je=Ze.r,ot=Ze.g,nt=Ze.b;Be?(g[0]=Je,g[1]=ot,g[2]=nt,g[3]=Fe,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Je,_[1]=ot,_[2]=nt,_[3]=Fe,N.clearBufferiv(N.COLOR,0,_))}else fe|=N.COLOR_BUFFER_BIT}ne&&(fe|=N.DEPTH_BUFFER_BIT),he&&(fe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),ge.dispose(),re.dispose(),Ce.dispose(),ee.dispose(),ce.dispose(),Se.dispose(),H.dispose(),Ue.dispose(),rt.dispose(),Y.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Pn),Ae.removeEventListener("sessionend",oa),mi.stop()};function De(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let F=ae.autoReset,ne=ze.enabled,he=ze.autoUpdate,fe=ze.needsUpdate,se=ze.type;$(),ae.autoReset=F,ze.enabled=ne,ze.autoUpdate=he,ze.needsUpdate=fe,ze.type=se}function Re(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function _e(F){let ne=F.target;ne.removeEventListener("dispose",_e),je(ne)}function je(F){ct(F),ee.remove(F)}function ct(F){let ne=ee.get(F).programs;ne!==void 0&&(ne.forEach(function(he){Y.releaseProgram(he)}),F.isShaderMaterial&&Y.releaseShaderCache(F))}this.renderBufferDirect=function(F,ne,he,fe,se,Ie){ne===null&&(ne=pe);let Be=se.isMesh&&se.matrixWorld.determinant()<0,Ze=to(F,ne,he,fe,se);X.setMaterial(fe,Be);let Fe=he.index,Je=1;if(fe.wireframe===!0){if(Fe=I.getWireframeAttribute(he),Fe===void 0)return;Je=2}let ot=he.drawRange,nt=he.attributes.position,ht=ot.start*Je,Et=(ot.start+ot.count)*Je;Ie!==null&&(ht=Math.max(ht,Ie.start*Je),Et=Math.min(Et,(Ie.start+Ie.count)*Je)),Fe!==null?(ht=Math.max(ht,0),Et=Math.min(Et,Fe.count)):nt!=null&&(ht=Math.max(ht,0),Et=Math.min(Et,nt.count));let Ot=Et-ht;if(Ot<0||Ot===1/0)return;Ue.setup(se,fe,Ze,he,Fe);let Ut,Ct=Ne;if(Fe!==null&&(Ut=B.get(Fe),Ct=Ke,Ct.setIndex(Ut)),se.isMesh)fe.wireframe===!0?(X.setLineWidth(fe.wireframeLinewidth*Qe()),Ct.setMode(N.LINES)):Ct.setMode(N.TRIANGLES);else if(se.isLine){let it=fe.linewidth;it===void 0&&(it=1),X.setLineWidth(it*Qe()),se.isLineSegments?Ct.setMode(N.LINES):se.isLineLoop?Ct.setMode(N.LINE_LOOP):Ct.setMode(N.LINE_STRIP)}else se.isPoints?Ct.setMode(N.POINTS):se.isSprite&&Ct.setMode(N.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let it=se._multiDrawStarts,Rt=se._multiDrawCounts,_t=se._multiDrawCount,Sn=Fe?B.get(Fe).bytesPerElement:1,si=ee.get(fe).currentProgram.getUniforms();for(let en=0;en<_t;en++)si.setValue(N,"_gl_DrawID",en),Ct.render(it[en]/Sn,Rt[en])}else if(se.isInstancedMesh)Ct.renderInstances(ht,Ot,se.count);else if(he.isInstancedBufferGeometry){let it=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Rt=Math.min(he.instanceCount,it);Ct.renderInstances(ht,Ot,Rt)}else Ct.render(ht,Ot)};function xt(F,ne,he){F.transparent===!0&&F.side===wt&&F.forceSinglePass===!1?(F.side=hn,F.needsUpdate=!0,sr(F,ne,he),F.side=Gn,F.needsUpdate=!0,sr(F,ne,he),F.side=wt):sr(F,ne,he)}this.compile=function(F,ne,he=null){he===null&&(he=F),h=Ce.get(he),h.init(ne),b.push(h),he.traverseVisible(function(se){se.isLight&&se.layers.test(ne.layers)&&(h.pushLight(se),se.castShadow&&h.pushShadow(se))}),F!==he&&F.traverseVisible(function(se){se.isLight&&se.layers.test(ne.layers)&&(h.pushLight(se),se.castShadow&&h.pushShadow(se))}),h.setupLights();let fe=new Set;return F.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ie=se.material;if(Ie)if(Array.isArray(Ie))for(let Be=0;Be<Ie.length;Be++){let Ze=Ie[Be];xt(Ze,he,se),fe.add(Ze)}else xt(Ie,he,se),fe.add(Ie)}),h=b.pop(),fe},this.compileAsync=function(F,ne,he=null){let fe=this.compile(F,ne,he);return new Promise(se=>{function Ie(){if(fe.forEach(function(Be){ee.get(Be).currentProgram.isReady()&&fe.delete(Be)}),fe.size===0){se(F);return}setTimeout(Ie,10)}xe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let At=null;function Zn(F){At&&At(F)}function Pn(){mi.stop()}function oa(){mi.start()}let mi=new Yd;mi.setAnimationLoop(Zn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(F){At=F,Ae.setAnimationLoop(F),F===null?mi.stop():mi.start()},Ae.addEventListener("sessionstart",Pn),Ae.addEventListener("sessionend",oa),this.render=function(F,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(ne),ne=Ae.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,ne,C),h=Ce.get(F,b.length),h.init(ne),b.push(h),G.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),K.setFromProjectionMatrix(G,hi,ne.reversedDepth),W=this.localClippingEnabled,ie=ye.init(this.clippingPlanes,W),m=re.get(F,v.length),m.init(),v.push(m),Ae.enabled===!0&&Ae.isPresenting===!0){let Ie=x.xr.getDepthSensingMesh();Ie!==null&&nr(Ie,ne,-1/0,x.sortObjects)}nr(F,ne,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(z,V),we=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,we&&ge.addToRenderList(m,F),this.info.render.frame++,ie===!0&&ye.beginShadows();let he=h.state.shadowsArray;ze.render(he,F,ne),ie===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=m.opaque,se=m.transmissive;if(h.setupLights(),ne.isArrayCamera){let Ie=ne.cameras;if(se.length>0)for(let Be=0,Ze=Ie.length;Be<Ze;Be++){let Fe=Ie[Be];_s(fe,se,F,Fe)}we&&ge.render(F);for(let Be=0,Ze=Ie.length;Be<Ze;Be++){let Fe=Ie[Be];ir(m,F,Fe,Fe.viewport)}}else se.length>0&&_s(fe,se,F,ne),we&&ge.render(F),ir(m,F,ne);C!==null&&T===0&&(ue.updateMultisampleRenderTarget(C),ue.updateRenderTargetMipmap(C)),F.isScene===!0&&F.onAfterRender(x,F,ne),Ue.resetDefaultState(),A=-1,y=null,b.pop(),b.length>0?(h=b[b.length-1],ie===!0&&ye.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function nr(F,ne,he,fe){if(F.visible===!1)return;if(F.layers.test(ne.layers)){if(F.isGroup)he=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ne);else if(F.isLight)h.pushLight(F),F.castShadow&&h.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||K.intersectsSprite(F)){fe&&de.setFromMatrixPosition(F.matrixWorld).applyMatrix4(G);let Be=H.update(F),Ze=F.material;Ze.visible&&m.push(F,Be,Ze,he,de.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||K.intersectsObject(F))){let Be=H.update(F),Ze=F.material;if(fe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),de.copy(F.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),de.copy(Be.boundingSphere.center)),de.applyMatrix4(F.matrixWorld).applyMatrix4(G)),Array.isArray(Ze)){let Fe=Be.groups;for(let Je=0,ot=Fe.length;Je<ot;Je++){let nt=Fe[Je],ht=Ze[nt.materialIndex];ht&&ht.visible&&m.push(F,Be,ht,he,de.z,nt)}}else Ze.visible&&m.push(F,Be,Ze,he,de.z,null)}}let Ie=F.children;for(let Be=0,Ze=Ie.length;Be<Ze;Be++)nr(Ie[Be],ne,he,fe)}function ir(F,ne,he,fe){let se=F.opaque,Ie=F.transmissive,Be=F.transparent;h.setupLightsView(he),ie===!0&&ye.setGlobalState(x.clippingPlanes,he),fe&&X.viewport(S.copy(fe)),se.length>0&&dn(se,ne,he),Ie.length>0&&dn(Ie,ne,he),Be.length>0&&dn(Be,ne,he),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function _s(F,ne,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[fe.id]===void 0&&(h.state.transmissionRenderTarget[fe.id]=new _n(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?ti:Wn,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let Ie=h.state.transmissionRenderTarget[fe.id],Be=fe.viewport||S;Ie.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let Ze=x.getRenderTarget(),Fe=x.getActiveCubeFace(),Je=x.getActiveMipmapLevel();x.setRenderTarget(Ie),x.getClearColor(P),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),we&&ge.render(he);let ot=x.toneMapping;x.toneMapping=Yi;let nt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),h.setupLightsView(fe),ie===!0&&ye.setGlobalState(x.clippingPlanes,fe),dn(F,he,fe),ue.updateMultisampleRenderTarget(Ie),ue.updateRenderTargetMipmap(Ie),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Et=0,Ot=ne.length;Et<Ot;Et++){let Ut=ne[Et],Ct=Ut.object,it=Ut.geometry,Rt=Ut.material,_t=Ut.group;if(Rt.side===wt&&Ct.layers.test(fe.layers)){let Sn=Rt.side;Rt.side=hn,Rt.needsUpdate=!0,aa(Ct,he,fe,it,Rt,_t),Rt.side=Sn,Rt.needsUpdate=!0,ht=!0}}ht===!0&&(ue.updateMultisampleRenderTarget(Ie),ue.updateRenderTargetMipmap(Ie))}x.setRenderTarget(Ze,Fe,Je),x.setClearColor(P,U),nt!==void 0&&(fe.viewport=nt),x.toneMapping=ot}function dn(F,ne,he){let fe=ne.isScene===!0?ne.overrideMaterial:null;for(let se=0,Ie=F.length;se<Ie;se++){let Be=F[se],Ze=Be.object,Fe=Be.geometry,Je=Be.group,ot=Be.material;ot.allowOverride===!0&&fe!==null&&(ot=fe),Ze.layers.test(he.layers)&&aa(Ze,ne,he,Fe,ot,Je)}}function aa(F,ne,he,fe,se,Ie){F.onBeforeRender(x,ne,he,fe,se,Ie),F.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),se.onBeforeRender(x,ne,he,fe,F,Ie),se.transparent===!0&&se.side===wt&&se.forceSinglePass===!1?(se.side=hn,se.needsUpdate=!0,x.renderBufferDirect(he,ne,fe,se,F,Ie),se.side=Gn,se.needsUpdate=!0,x.renderBufferDirect(he,ne,fe,se,F,Ie),se.side=wt):x.renderBufferDirect(he,ne,fe,se,F,Ie),F.onAfterRender(x,ne,he,fe,se,Ie)}function sr(F,ne,he){ne.isScene!==!0&&(ne=pe);let fe=ee.get(F),se=h.state.lights,Ie=h.state.shadowsArray,Be=se.state.version,Ze=Y.getParameters(F,se.state,Ie,ne,he),Fe=Y.getProgramCacheKey(Ze),Je=fe.programs;fe.environment=F.isMeshStandardMaterial?ne.environment:null,fe.fog=ne.fog,fe.envMap=(F.isMeshStandardMaterial?Se:ce).get(F.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&F.envMap===null?ne.environmentRotation:F.envMapRotation,Je===void 0&&(F.addEventListener("dispose",_e),Je=new Map,fe.programs=Je);let ot=Je.get(Fe);if(ot!==void 0){if(fe.currentProgram===ot&&fe.lightsStateVersion===Be)return la(F,Ze),ot}else Ze.uniforms=Y.getUniforms(F),F.onBeforeCompile(Ze,x),ot=Y.acquireProgram(Ze,Fe),Je.set(Fe,ot),fe.uniforms=Ze.uniforms;let nt=fe.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(nt.clippingPlanes=ye.uniform),la(F,Ze),fe.needsLights=Ln(F),fe.lightsStateVersion=Be,fe.needsLights&&(nt.ambientLightColor.value=se.state.ambient,nt.lightProbe.value=se.state.probe,nt.directionalLights.value=se.state.directional,nt.directionalLightShadows.value=se.state.directionalShadow,nt.spotLights.value=se.state.spot,nt.spotLightShadows.value=se.state.spotShadow,nt.rectAreaLights.value=se.state.rectArea,nt.ltc_1.value=se.state.rectAreaLTC1,nt.ltc_2.value=se.state.rectAreaLTC2,nt.pointLights.value=se.state.point,nt.pointLightShadows.value=se.state.pointShadow,nt.hemisphereLights.value=se.state.hemi,nt.directionalShadowMap.value=se.state.directionalShadowMap,nt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,nt.spotShadowMap.value=se.state.spotShadowMap,nt.spotLightMatrix.value=se.state.spotLightMatrix,nt.spotLightMap.value=se.state.spotLightMap,nt.pointShadowMap.value=se.state.pointShadowMap,nt.pointShadowMatrix.value=se.state.pointShadowMatrix),fe.currentProgram=ot,fe.uniformsList=null,ot}function ca(F){if(F.uniformsList===null){let ne=F.currentProgram.getUniforms();F.uniformsList=qr.seqWithValue(ne.seq,F.uniforms)}return F.uniformsList}function la(F,ne){let he=ee.get(F);he.outputColorSpace=ne.outputColorSpace,he.batching=ne.batching,he.batchingColor=ne.batchingColor,he.instancing=ne.instancing,he.instancingColor=ne.instancingColor,he.instancingMorph=ne.instancingMorph,he.skinning=ne.skinning,he.morphTargets=ne.morphTargets,he.morphNormals=ne.morphNormals,he.morphColors=ne.morphColors,he.morphTargetsCount=ne.morphTargetsCount,he.numClippingPlanes=ne.numClippingPlanes,he.numIntersection=ne.numClipIntersection,he.vertexAlphas=ne.vertexAlphas,he.vertexTangents=ne.vertexTangents,he.toneMapping=ne.toneMapping}function to(F,ne,he,fe,se){ne.isScene!==!0&&(ne=pe),ue.resetTextureUnits();let Ie=ne.fog,Be=fe.isMeshStandardMaterial?ne.environment:null,Ze=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:an,Fe=(fe.isMeshStandardMaterial?Se:ce).get(fe.envMap||Be),Je=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ot=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),nt=!!he.morphAttributes.position,ht=!!he.morphAttributes.normal,Et=!!he.morphAttributes.color,Ot=Yi;fe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ot=x.toneMapping);let Ut=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ct=Ut!==void 0?Ut.length:0,it=ee.get(fe),Rt=h.state.lights;if(ie===!0&&(W===!0||F!==y)){let Kt=F===y&&fe.id===A;ye.setState(fe,F,Kt)}let _t=!1;fe.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Rt.state.version||it.outputColorSpace!==Ze||se.isBatchedMesh&&it.batching===!1||!se.isBatchedMesh&&it.batching===!0||se.isBatchedMesh&&it.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&it.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&it.instancing===!1||!se.isInstancedMesh&&it.instancing===!0||se.isSkinnedMesh&&it.skinning===!1||!se.isSkinnedMesh&&it.skinning===!0||se.isInstancedMesh&&it.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&it.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&it.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&it.instancingMorph===!1&&se.morphTexture!==null||it.envMap!==Fe||fe.fog===!0&&it.fog!==Ie||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ye.numPlanes||it.numIntersection!==ye.numIntersection)||it.vertexAlphas!==Je||it.vertexTangents!==ot||it.morphTargets!==nt||it.morphNormals!==ht||it.morphColors!==Et||it.toneMapping!==Ot||it.morphTargetsCount!==Ct)&&(_t=!0):(_t=!0,it.__version=fe.version);let Sn=it.currentProgram;_t===!0&&(Sn=sr(fe,ne,se));let si=!1,en=!1,pn=!1,Pt=Sn.getUniforms(),Dn=it.uniforms;if(X.useProgram(Sn.program)&&(si=!0,en=!0,pn=!0),fe.id!==A&&(A=fe.id,en=!0),si||y!==F){X.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Pt.setValue(N,"projectionMatrix",F.projectionMatrix),Pt.setValue(N,"viewMatrix",F.matrixWorldInverse);let tn=Pt.map.cameraPosition;tn!==void 0&&tn.setValue(N,J.setFromMatrixPosition(F.matrixWorld)),Z.logarithmicDepthBuffer&&Pt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Pt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),y!==F&&(y=F,en=!0,pn=!0)}if(se.isSkinnedMesh){Pt.setOptional(N,se,"bindMatrix"),Pt.setOptional(N,se,"bindMatrixInverse");let Kt=se.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Pt.setValue(N,"boneTexture",Kt.boneTexture,ue))}se.isBatchedMesh&&(Pt.setOptional(N,se,"batchingTexture"),Pt.setValue(N,"batchingTexture",se._matricesTexture,ue),Pt.setOptional(N,se,"batchingIdTexture"),Pt.setValue(N,"batchingIdTexture",se._indirectTexture,ue),Pt.setOptional(N,se,"batchingColorTexture"),se._colorsTexture!==null&&Pt.setValue(N,"batchingColorTexture",se._colorsTexture,ue));let rn=he.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&ve.update(se,he,Sn),(en||it.receiveShadow!==se.receiveShadow)&&(it.receiveShadow=se.receiveShadow,Pt.setValue(N,"receiveShadow",se.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Dn.envMap.value=Fe,Dn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ne.environment!==null&&(Dn.envMapIntensity.value=ne.environmentIntensity),en&&(Pt.setValue(N,"toneMappingExposure",x.toneMappingExposure),it.needsLights&&rr(Dn,pn),Ie&&fe.fog===!0&&oe.refreshFogUniforms(Dn,Ie),oe.refreshMaterialUniforms(Dn,fe,D,O,h.state.transmissionRenderTarget[F.id]),qr.upload(N,ca(it),Dn,ue)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(qr.upload(N,ca(it),Dn,ue),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Pt.setValue(N,"center",se.center),Pt.setValue(N,"modelViewMatrix",se.modelViewMatrix),Pt.setValue(N,"normalMatrix",se.normalMatrix),Pt.setValue(N,"modelMatrix",se.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Kt=fe.uniformsGroups;for(let tn=0,lr=Kt.length;tn<lr;tn++){let zn=Kt[tn];rt.update(zn,Sn),rt.bind(zn,Sn)}}return Sn}function rr(F,ne){F.ambientLightColor.needsUpdate=ne,F.lightProbe.needsUpdate=ne,F.directionalLights.needsUpdate=ne,F.directionalLightShadows.needsUpdate=ne,F.pointLights.needsUpdate=ne,F.pointLightShadows.needsUpdate=ne,F.spotLights.needsUpdate=ne,F.spotLightShadows.needsUpdate=ne,F.rectAreaLights.needsUpdate=ne,F.hemisphereLights.needsUpdate=ne}function Ln(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(F,ne,he){let fe=ee.get(F);fe.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),ee.get(F.texture).__webglTexture=ne,ee.get(F.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:he,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ne){let he=ee.get(F);he.__webglFramebuffer=ne,he.__useDefaultFramebuffer=ne===void 0};let or=N.createFramebuffer();this.setRenderTarget=function(F,ne=0,he=0){C=F,M=ne,T=he;let fe=!0,se=null,Ie=!1,Be=!1;if(F){let Fe=ee.get(F);if(Fe.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(N.FRAMEBUFFER,null),fe=!1;else if(Fe.__webglFramebuffer===void 0)ue.setupRenderTarget(F);else if(Fe.__hasExternalTextures)ue.rebindTextures(F,ee.get(F.texture).__webglTexture,ee.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let nt=F.depthTexture;if(Fe.__boundDepthTexture!==nt){if(nt!==null&&ee.has(nt)&&(F.width!==nt.image.width||F.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(F)}}let Je=F.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Be=!0);let ot=ee.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ot[ne])?se=ot[ne][he]:se=ot[ne],Ie=!0):F.samples>0&&ue.useMultisampledRTT(F)===!1?se=ee.get(F).__webglMultisampledFramebuffer:Array.isArray(ot)?se=ot[he]:se=ot,S.copy(F.viewport),E.copy(F.scissor),R=F.scissorTest}else S.copy(j).multiplyScalar(D).floor(),E.copy(q).multiplyScalar(D).floor(),R=te;if(he!==0&&(se=or),X.bindFramebuffer(N.FRAMEBUFFER,se)&&fe&&X.drawBuffers(F,se),X.viewport(S),X.scissor(E),X.setScissorTest(R),Ie){let Fe=ee.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Fe.__webglTexture,he)}else if(Be){let Fe=ne;for(let Je=0;Je<F.textures.length;Je++){let ot=ee.get(F.textures[Je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Je,ot.__webglTexture,he,Fe)}}else if(F!==null&&he!==0){let Fe=ee.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,he)}A=-1},this.readRenderTargetPixels=function(F,ne,he,fe,se,Ie,Be,Ze=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be]),Fe){X.bindFramebuffer(N.FRAMEBUFFER,Fe);try{let Je=F.textures[Ze],ot=Je.format,nt=Je.type;if(!Z.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=F.width-fe&&he>=0&&he<=F.height-se&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ze),N.readPixels(ne,he,fe,se,Ye.convert(ot),Ye.convert(nt),Ie))}finally{let Je=C!==null?ee.get(C).__webglFramebuffer:null;X.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(F,ne,he,fe,se,Ie,Be,Ze=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be]),Fe)if(ne>=0&&ne<=F.width-fe&&he>=0&&he<=F.height-se){X.bindFramebuffer(N.FRAMEBUFFER,Fe);let Je=F.textures[Ze],ot=Je.format,nt=Je.type;if(!Z.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ze),N.readPixels(ne,he,fe,se,Ye.convert(ot),Ye.convert(nt),0);let Et=C!==null?ee.get(C).__webglFramebuffer:null;X.bindFramebuffer(N.FRAMEBUFFER,Et);let Ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yd(N,Ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.deleteBuffer(ht),N.deleteSync(Ot),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ne=null,he=0){let fe=Math.pow(2,-he),se=Math.floor(F.image.width*fe),Ie=Math.floor(F.image.height*fe),Be=ne!==null?ne.x:0,Ze=ne!==null?ne.y:0;ue.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,he,0,0,Be,Ze,se,Ie),X.unbindTexture()};let ar=N.createFramebuffer(),cr=N.createFramebuffer();this.copyTextureToTexture=function(F,ne,he=null,fe=null,se=0,Ie=null){Ie===null&&(se!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=se,se=0):Ie=0);let Be,Ze,Fe,Je,ot,nt,ht,Et,Ot,Ut=F.isCompressedTexture?F.mipmaps[Ie]:F.image;if(he!==null)Be=he.max.x-he.min.x,Ze=he.max.y-he.min.y,Fe=he.isBox3?he.max.z-he.min.z:1,Je=he.min.x,ot=he.min.y,nt=he.isBox3?he.min.z:0;else{let rn=Math.pow(2,-se);Be=Math.floor(Ut.width*rn),Ze=Math.floor(Ut.height*rn),F.isDataArrayTexture?Fe=Ut.depth:F.isData3DTexture?Fe=Math.floor(Ut.depth*rn):Fe=1,Je=0,ot=0,nt=0}fe!==null?(ht=fe.x,Et=fe.y,Ot=fe.z):(ht=0,Et=0,Ot=0);let Ct=Ye.convert(ne.format),it=Ye.convert(ne.type),Rt;ne.isData3DTexture?(ue.setTexture3D(ne,0),Rt=N.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(ue.setTexture2DArray(ne,0),Rt=N.TEXTURE_2D_ARRAY):(ue.setTexture2D(ne,0),Rt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ne.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ne.unpackAlignment);let _t=N.getParameter(N.UNPACK_ROW_LENGTH),Sn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),si=N.getParameter(N.UNPACK_SKIP_PIXELS),en=N.getParameter(N.UNPACK_SKIP_ROWS),pn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,ot),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let Pt=F.isDataArrayTexture||F.isData3DTexture,Dn=ne.isDataArrayTexture||ne.isData3DTexture;if(F.isDepthTexture){let rn=ee.get(F),Kt=ee.get(ne),tn=ee.get(rn.__renderTarget),lr=ee.get(Kt.__renderTarget);X.bindFramebuffer(N.READ_FRAMEBUFFER,tn.__webglFramebuffer),X.bindFramebuffer(N.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let zn=0;zn<Fe;zn++)Pt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ee.get(F).__webglTexture,se,nt+zn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ee.get(ne).__webglTexture,Ie,Ot+zn)),N.blitFramebuffer(Je,ot,Be,Ze,ht,Et,Be,Ze,N.DEPTH_BUFFER_BIT,N.NEAREST);X.bindFramebuffer(N.READ_FRAMEBUFFER,null),X.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(se!==0||F.isRenderTargetTexture||ee.has(F)){let rn=ee.get(F),Kt=ee.get(ne);X.bindFramebuffer(N.READ_FRAMEBUFFER,ar),X.bindFramebuffer(N.DRAW_FRAMEBUFFER,cr);for(let tn=0;tn<Fe;tn++)Pt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rn.__webglTexture,se,nt+tn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rn.__webglTexture,se),Dn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.__webglTexture,Ie,Ot+tn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,Ie),se!==0?N.blitFramebuffer(Je,ot,Be,Ze,ht,Et,Be,Ze,N.COLOR_BUFFER_BIT,N.NEAREST):Dn?N.copyTexSubImage3D(Rt,Ie,ht,Et,Ot+tn,Je,ot,Be,Ze):N.copyTexSubImage2D(Rt,Ie,ht,Et,Je,ot,Be,Ze);X.bindFramebuffer(N.READ_FRAMEBUFFER,null),X.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Dn?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Rt,Ie,ht,Et,Ot,Be,Ze,Fe,Ct,it,Ut.data):ne.isCompressedArrayTexture?N.compressedTexSubImage3D(Rt,Ie,ht,Et,Ot,Be,Ze,Fe,Ct,Ut.data):N.texSubImage3D(Rt,Ie,ht,Et,Ot,Be,Ze,Fe,Ct,it,Ut):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ie,ht,Et,Be,Ze,Ct,it,Ut.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ie,ht,Et,Ut.width,Ut.height,Ct,Ut.data):N.texSubImage2D(N.TEXTURE_2D,Ie,ht,Et,Be,Ze,Ct,it,Ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Sn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,si),N.pixelStorei(N.UNPACK_SKIP_ROWS,en),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pn),Ie===0&&ne.generateMipmaps&&N.generateMipmap(Rt),X.unbindTexture()},this.initRenderTarget=function(F){ee.get(F).__webglFramebuffer===void 0&&ue.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ue.setTextureCube(F,0):F.isData3DTexture?ue.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ue.setTexture2DArray(F,0):ue.setTexture2D(F,0),X.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,X.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};function Qs(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new vt,l=0;for(let u=0;u<s.length;++u){let d=s[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=$d(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][f]);let g=$d(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function $d(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Tt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Zu(s,e){if(e===Mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Gr||e===Yo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Gr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ci=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);o=Xi.resolveURL(l,this.path)}else o=Xi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Or(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ip){try{o[bt.KHR_BINARY_GLTF]=new gh(e)}catch(d){i&&i(d);return}r=JSON.parse(o[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Sh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case bt.KHR_MATERIALS_UNLIT:o[d]=new Qu;break;case bt.KHR_DRACO_MESH_COMPRESSION:o[d]=new xh(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:o[d]=new vh;break;case bt.KHR_MESH_QUANTIZATION:o[d]=new _h;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function __(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$u=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Te(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],an);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bo(u),l.distance=d;break;case"spot":l=new Oo(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Qu=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],an),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}},eh=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(a,a)}return Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ih=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],an)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],an),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ch=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],an),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fh=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},dh=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ph=class{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,i.mode,i.filter),p})})}else return null}},mh=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let g of d){let _=new st,m=new k,h=new cn,v=new k(1,1,1),b=new St(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),b.setMatrixAt(x,_.compose(m,h,v));for(let x in c)if(x==="_COLOR_0"){let w=c[x];b.instanceColor=new ls(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);mt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},ip="glTF",jo=12,Qd={JSON:1313821514,BIN:5130562},gh=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-jo,r=new DataView(e,jo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Qd.JSON){let l=new Uint8Array(e,jo+o,a);this.content=n.decode(l)}else if(c===Qd.BIN){let l=jo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=bh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=bh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Zr[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}d(p)},a,l,an,f)})})}},vh=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_h=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},ol=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,d=(n-t)/u,f=d*d,p=f*d,g=e*l,_=g-l,m=-2*p+3*f,h=p-f,v=1-m,b=h-f+d;for(let x=0;x!==a;x++){let w=o[_+x+a],M=o[_+x+c]*u,T=o[g+x+a],C=o[g+x]*u;r[x]=v*w+b*M+m*T+h*C}return r}},y_=new cn,yh=class extends ol{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return y_.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ep={9728:on,9729:qt,9984:_c,9985:Br,9986:qs,9987:On},tp={33071:vi,33648:as,10497:vn},ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b_={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Ps},Ku={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function er(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ei(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function S_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function T_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w_(s){let e,t=s.extensions&&s.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ju(t.attributes):e=s.indices+":"+Ju(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ju(s.targets[n]);return e}function Ju(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Mh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var E_=new st,Sh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new __,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Hs(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return er(r,a,i),Ei(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Xi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ju[i.type],a=Zr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Tt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ju[i.type],l=Zr[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(p&&p!==d){let h=Math.floor(f/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+h+":"+i.count,b=t.cache.get(v);b||(_=new l(a,h*p,i.count*p/u),b=new Lr(_,p/u),t.cache.add(v,b)),m=new Dr(b,c,f%p/u,g)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),m=new Tt(_,c,g);if(i.sparse!==void 0){let h=ju.SCALAR,v=Zr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new v(o[1],b,i.sparse.count*h),M=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=w.length;T<C;T++){let A=w[T];if(m.setX(A,M[T*c]),c>=2&&m.setY(A,M[T*c+1]),c>=3&&m.setZ(A,M[T*c+2]),c>=4&&m.setW(A,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=ep[f.magFilter]||qt,u.minFilter=ep[f.minFilter]||On,u.wrapS=tp[f.wrapS]||vn,u.wrapT=tp[f.wrapT]||vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==on&&u.minFilter!==qt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Yt(_);m.needsUpdate=!0,f(m)}),t.load(Xi.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Ei(d,o),d.userData.mimeType=o.mimeType||A_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new hs,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new us,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $e}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let d=i[bt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],an),a.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,It)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let u=r.alphaMode||Ku.OPAQUE;if(u===Ku.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ku.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yt){let d=r.emissiveFactor;a.emissive=new Te().setRGB(d[0],d[1],d[2],an)}return r.emissiveTexture!==void 0&&o!==yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Ei(d,r),t.associations.set(d,{materials:e}),r.extensions&&er(i,d,r),d})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return np(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=w_(l),d=i[u];if(d)o.push(d.promise);else{let f;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=np(new vt,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?M_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,g=u.length;p<g;p++){let _=u[p],m=o[p],h,v=l[p];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0)h=r.isSkinnedMesh===!0?new Eo(_,v):new ut(_,v),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===ni.TRIANGLE_STRIP?h.geometry=Zu(h.geometry,Yo):m.mode===ni.TRIANGLE_FAN&&(h.geometry=Zu(h.geometry,Gr));else if(m.mode===ni.LINES)h=new Fs(_,v);else if(m.mode===ni.LINE_STRIP)h=new Ns(_,v);else if(m.mode===ni.LINE_LOOP)h=new Ro(_,v);else if(m.mode===ni.POINTS)h=new Os(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&T_(h,r),h.name=t.createUniqueName(r.name||"mesh_"+e),Ei(h,r),m.extensions&&er(i,h,m),t.assignFinalMaterial(h),d.push(h)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&er(i,d[0],r),d[0];let f=new Ft;r.extensions&&er(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(qn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let f=new st;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Co(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,f=i.channels.length;d<f;d++){let p=i.channels[d],g=i.samplers[p.sampler],_=p.target,m=_.node,h=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],g=d[2],_=d[3],m=d[4],h=[];for(let b=0,x=f.length;b<x;b++){let w=f[b],M=p[b],T=g[b],C=_[b],A=m[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,M,T,C,A);if(y)for(let S=0;S<y.length;S++)h.push(y[S])}let v=new Uo(r,void 0,h);return Ei(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,E_)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ur:l.length>1?u=new Ft:l.length===1?u=l[0]:u=new mt,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Ei(u,r),r.extensions&&er(n,u,r),r.matrix!==void 0){let d=new st;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ft;n.name&&(r.name=i.createUniqueName(n.name)),Ei(r,n),n.extensions&&er(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);let l=u=>{let d=new Map;for(let[f,p]of i.associations)(f instanceof Nn||f instanceof Yt)&&d.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&d.set(f,p)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ms[r.path]===ms.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ms[r.path]){case ms.weights:l=yi;break;case ms.rotation:l=bi;break;case ms.translation:case ms.scale:l=Mi;break;default:switch(n.itemSize){case 1:l=yi;break;case 2:case 3:default:l=Mi;break}break}let u=i.interpolation!==void 0?b_[i.interpolation]:Ls,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+ms[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof bi?yh:ol;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C_(s,e,t){let n=e.attributes,i=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let u=Mh(Zr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let _=Mh(Zr[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Un;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function np(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=bh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Mt.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Ei(s,e),C_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?S_(s,e.targets,t):s})}var Ko=globalThis.maruAssets31["assets/HaesolLab-4ac50a797af3.glb"];var sp=globalThis.maruAssets31["assets/HaesolAtlas-79877bbd46d0.webp"];var Th=(s,e=s)=>Object.assign(document.createElement("canvas"),{width:s,height:e});async function rp(s){let e=2331,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,[n,i]=await Promise.all([new Ci().parseAsync(Ko.buffer.slice(Ko.byteOffset,Ko.byteOffset+Ko.byteLength),""),new fs().loadAsync(sp)]),r=new Ft;r.name="Haesol_50m",r.scale.setScalar(.04),r.position.set(1,0,1.5),r.rotation.y=Math.PI/2,s.add(r),r.visible=!1;function o(M,T,C=!1){let A=Th(512),y=A.getContext("2d"),S=i.width/2;if(y.drawImage(i,S*M+5,S*T+5,S-10,S-10,0,0,512,512),C){let R=y.getImageData(0,0,512,512),P=R.data;for(let U=0;U<P.length;U+=4)P[U+3]=Math.max(0,Math.min(255,(209-P[U])*5)),P[U]*=.82,P[U+1]*=.83,P[U+2]*=.96;y.putImageData(R,0,0)}let E=new En(A);return E.anisotropy=8,E.colorSpace=It,E.wrapS=E.wrapT=as,E}let a=o(0,0),c=o(1,0),l=o(0,1,!0),u=o(1,1),d=[],f=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(M=>{M.isMesh&&!M.name.startsWith("Avenue_")&&f.push(M)});for(let M of f){let T=M.name.split("_")[1],C=M.geometry,A=M.material.clone();if(M.material=A,M.castShadow=M.receiveShadow=!0,C.applyMatrix4(M.matrixWorld),/^(Layby|Sedan)_/.test(M.name)&&(C.translate(0,.407,0),M.name==="Layby_road")){let E=C.attributes.position;for(let R=0;R<E.count;R++)E.getY(R)<.8&&E.setY(R,-.05)}M.matrix.identity(),M.position.set(0,0,0),M.scale.setScalar(1),M.quaternion.identity(),r.add(M);let{position:y,normal:S}=C.attributes;if((T==="shell"||T==="seam"||T==="cap"||T==="pave"||T==="kerb")&&(A.onBeforeCompile=E=>{E.vertexShader=`varying vec3 bayPoint;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bayPoint=position;`),E.fragmentShader=`varying vec3 bayPoint;
`+E.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float foot=1.-smoothstep(.7,2.24,bayPoint.y);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        float patina=sin(bayPoint.x*22.+bayPoint.z*35.)*sin(bayPoint.y*2.3+bayPoint.z*.1);
        diffuseColor.rgb*=.96-.19*foot+.07*grain+.027*patina;
      `)}),T==="leaf"){M.visible=!1;continue}if(T==="brick"||T==="road"||T==="cafe"){let E=[];for(let R=0;R<y.count;R++){let P=y.getX(R),U=y.getY(R),L=y.getZ(R),O=Math.abs(S.getX(R))>.5?L:P,D=Math.abs(S.getY(R))>.5?L:U;if(T==="cafe")E.push((P-3.42)/9.08,(U-.96)/3.5);else{let z=T==="brick"?2.65:5.1;E.push(O/z,D/z)}}C.setAttribute("uv",new tt(E,2)),A.map=T==="brick"?a:T==="road"?c:u,A.color.setHex(T==="brick"?14268065:T==="road"?12368565:16179926),T==="cafe"?(A.emissiveMap=u,A.emissive.set(16772555),A.roughness=.28):(A.bumpMap=A.map,A.bumpScale=T==="brick"?.0025:.001,A.roughness=.84)}["glass","sky","night","room"].includes(T)&&!M.name.startsWith("Sedan")&&(A.metalness=.37,A.roughness=.17,A.envMapIntensity=1.55,T==="room"&&A.color.set(7892579),A.onBeforeCompile=E=>{E.vertexShader=`varying vec3 localPos;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),E.fragmentShader=`varying vec3 localPos;
`+E.fragmentShader.replace("#include <color_fragment>",`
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
    `)}),T==="paint"&&(A.metalness=.64,A.roughness=.21,A.envMapIntensity=2.1),["room","light","cafe"].includes(T)&&d.push([T,A])}function p(M,T,C,A,y,S,E,R,P){let U=Th(1536,Math.round(1536*S/y)),L=U.getContext("2d");L.fillStyle=E,L.fillRect(0,0,U.width,U.height),L.fillStyle=R,L.textAlign="center",L.textBaseline="middle",L.font="600 "+Math.round(P*U.height)+'px "Apple SD Gothic Neo",sans-serif',L.fillText(M,U.width/2,U.height*.535,U.width*.94);let O=new En(U);O.colorSpace=It,O.anisotropy=8;let D=new ut(new Vt(y,S),new $e({map:O,emissiveMap:O,emissive:16777215,emissiveIntensity:.64}));D.position.set(T,C,A),r.add(D)}p("\uD574 \uC194 \uC81C \uACFC     /     H A E S O L    B A K E R Y",12.5,4.995,8.276,18.88,.93,"#123831","#ffebc6",.66),p("107",-12.5,38.89,7.302,2.4,2.2,"#27343e","#fffae8",.45),p("\uD574 \uC194   1 0 7 \uB3D9",-12.5,4.06,9.51,5.91,.33,"#263038","#fff1ca",.86);let g=new St(new Vt(1,1),new $e({map:l,alphaTest:.43,side:wt,roughness:.89}),2200),_=new mt,m=new Te,h=0;for(let M of[-22,-3,1.65,23]){let T=7.27+t()*1.24;for(let C=0;C<368;C++){let A=C>=296,y=t()*6.283,S=Math.acos(2*t()-1),E=Math.pow(t(),.47)*(A?1.22:3.22)*(.92+.16*Math.sin(3*y+M)),R=A?.68:1+t()*1.32;_.position.set(M+E*Math.sin(S)*Math.cos(y),A?1.68+t()*.36:T+E*Math.cos(S)*.86,9.93+E*Math.sin(S)*Math.sin(y)),_.rotation.set(t()*2-1,t()*6.283,t()*3.42-1.73),_.scale.set(R,R,1),_.updateMatrix(),g.setMatrixAt(h,_.matrix),g.setColorAt(h++,m.setRGB(.69+t()*.51,.63+t()*.42,.49+t()*.5))}}g.name="Foliage",g.count=h,g.castShadow=g.receiveShadow=!0,r.add(g);let v=Th(128),b=v.getContext("2d"),x=b.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"#000d"),x.addColorStop(.52,"#0008"),x.addColorStop(1,"#0000"),b.fillStyle=x,b.fillRect(0,0,128,128);let w=new yt({map:new En(v),transparent:!0,opacity:.81,depthWrite:!1});for(let[M,T,C,A,y]of[[-12.5,0,.826,31,24],[12.5,0,.826,30,24],[7.45,15.06,.838,6.6,3.14],...[-22,-3,1.65,23].map(S=>[S,9.93,.87,5.5,5.5])]){let S=new ut(new Vt(A,y),w);S.rotation.x=-Math.PI/2,S.position.set(M,C,T),r.add(S)}return{lot:r,road:c,change(M,T){r.visible=M;for(let[C,A]of d)A.emissiveIntensity=C==="room"?.025+T*1.24:C==="light"?.17+T*1.8:.57+T*.98}}}var Jo=class s extends ut{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;let n=this,i=t.color!==void 0?new Te(t.color):new Te(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new xn,d=new k,f=new k,p=new k,g=new st,_=new k(0,0,-1),m=new pt,h=new k,v=new k,b=new pt,x=new st,w=this.camera,M=new _n(r,o,{samples:l,type:ti}),T=new Zt({name:c.name!==void 0?c.name:"unspecified",uniforms:Zs.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(C,A,y){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),h.subVectors(f,p),h.dot(d)>0===!0&&this.forceUpdate===!1)return;h.reflect(d).negate(),h.add(f),g.extractRotation(y.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(p),v.subVectors(f,_),v.reflect(d).negate(),v.add(f),w.position.copy(h),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(d),w.lookAt(v),w.far=y.far,w.updateMatrixWorld(),w.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let E=w.projectionMatrix;b.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],b.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],b.z=-1,b.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(b)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let R=C.getRenderTarget(),P=C.xr.enabled,U=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(M),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(A,w),C.xr.enabled=P,C.shadowMap.autoUpdate=U,C.setRenderTarget(R);let L=y.viewport;L!==void 0&&C.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var op=globalThis.maruAssets31["assets/asphalt_04-Diffuse-11a8132be695.jpg"];var ap=globalThis.maruAssets31["assets/asphalt_04-nor_gl-804dd3d88bb4.jpg"];var cp=globalThis.maruAssets31["assets/asphalt_04-arm-296f3945cbb5.jpg"];var lp=globalThis.maruAssets31["assets/brick_pavement_04-Diffuse-864871087e10.jpg"];var up=globalThis.maruAssets31["assets/brick_pavement_04-nor_gl-0c9968af9472.jpg"];var hp=globalThis.maruAssets31["assets/brick_pavement_04-arm-5b188809c5ac.jpg"];var fp=globalThis.maruAssets31["assets/red_brick-Diffuse-178d806eed47.jpg"];var dp=globalThis.maruAssets31["assets/red_brick-nor_gl-06bb33744805.jpg"];var pp=globalThis.maruAssets31["assets/red_brick-arm-fc724b936b72.jpg"];var mp=globalThis.maruAssets31["assets/day-4b4270b9e2dc.jpg"];var gp=globalThis.maruAssets31["assets/sunset-ff856ca46a58.jpg"];var xp=globalThis.maruAssets31["assets/night-339106d9dfa4.jpg"];var vp=globalThis.maruAssets31["assets/PavementAO-e12278f52c8a.png"];var $o=new k;function ii(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();let l=.5*o/(o+a),u=1-$o.angleTo(s)/c;return Math.sign($o[t])===1?u*l:a/(o+a)+l+l*(1-u)}var jr=class s extends ln{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,_=new k,m=.5/o;for(let h=0,v=0;h<d.length;h+=3,v+=2)switch(c.fromArray(d,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[h+0]=u.x*Math.sign(c.x)+l.x*r,d[h+1]=u.y*Math.sign(c.y)+l.y*r,d[h+2]=u.z*Math.sign(c.z)+l.z*r,f[h+0]=l.x,f[h+1]=l.y,f[h+2]=l.z,Math.floor(h/g)){case 0:_.set(1,0,0),p[v+0]=ii(_,l,"z","y",r,n),p[v+1]=1-ii(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),p[v+0]=1-ii(_,l,"z","y",r,n),p[v+1]=1-ii(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),p[v+0]=1-ii(_,l,"x","z",r,e),p[v+1]=ii(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[v+0]=1-ii(_,l,"x","z",r,e),p[v+1]=1-ii(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[v+0]=1-ii(_,l,"x","y",r,e),p[v+1]=1-ii(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),p[v+0]=ii(_,l,"x","y",r,e),p[v+1]=1-ii(_,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function _p(s,e){let t=new un({color:11452098,metalness:.64,roughness:.215,clearcoat:1,clearcoatRoughness:.092,envMapIntensity:1.66}),n=new un({color:2108984,metalness:.41,roughness:.078,clearcoat:1,envMapIntensity:1.36}),i=new $e({color:11646645,roughness:.26,metalness:.76}),r=new $e({color:1447961,roughness:.86}),o=new $e({color:1448476,roughness:.31,metalness:.32}),a=new $e({color:16777215,emissive:16773082}),c=new $e({color:12064007,emissive:16719117});e.push([a,"light"],[c,"rear"]);let l=new Map,u=(_,m,h=0,v=0,b=0,x=0,w=0)=>{l.has(_)||l.set(_,[]),m.rotateZ(x),m.rotateY(w),m.translate(h,v,b),m.index&&(m=m.toNonIndexed()),m.deleteAttribute("uv"),l.get(_).push(m)};function d(_,m,h,v,b,x,w,M=.014,T=0,C=0){u(_,new jr(b,x,w,2,M),m,h,v,T,C)}function f(_,m,h){let v=new pi(h.map(b=>new k(...b)));u(_,new Vs(v,h.length*4,m,6,!1))}function p(_,m,h,v){let b=new pi(m.map(([C,A,y])=>new k(C,A,y))).getPoints(48),x=new vt,w=[],M=[];b.forEach(({x:C,y:A,z:y},S)=>{for(let E=0;E<v.length;E++){let[R,P]=v[E];if(w.push(C,h+(A-h)*P,y*R),S){let U=(S-1)*v.length+E,L=(S-1)*v.length+(E+1)%v.length;M.push(U,L,U+v.length,L,L+v.length,U+v.length)}}});let T=(b.length-1)*v.length;for(let C=1;C<v.length-1;C++)M.push(0,C+1,C,T,T+C,T+C+1);x.setAttribute("position",new tt(w,3)),x.setIndex(M),x.computeVertexNormals(),u(_,x)}p(t,[[-2.4,.67,.72],[-2.37,.81,.815],[-2.23,.945,.924],[-1.99,.975,.967],[-1.51,.97,.993],[-.78,.942,.964],[.5,.898,.96],[1.43,.898,.986],[1.96,.821,.936],[2.274,.754,.879],[2.4,.624,.75]],.167,[[-.81,0],[-.956,.094],[-.99,.39],[-.995,.7],[-1,.76],[-.996,.789],[-.97,.805],[-.951,.902],[-.897,.963],[-.77,1],[0,1.02],[.77,1],[.897,.963],[.951,.902],[.97,.805],[.996,.789],[1,.76],[.995,.7],[.99,.39],[.956,.094],[.81,0]]),p(n,[[-1.94,.965,.806],[-1.45,1.141,.833],[-.73,1.437,.822],[-.37,1.508,.824],[.24,1.493,.843],[.56,1.408,.862],[1.345,.91,.859],[1.5,.844,.829]],.816,[[-.999,0],[-1,.124],[-.996,.19],[-.88,.84],[-.834,.92],[-.71,.961],[0,1],[.71,.961],[.834,.92],[.88,.84],[.996,.19],[1,.124],[.999,0]]),p(t,[[-.85,1.414,.66],[-.632,1.49,.692],[-.24,1.535,.711],[.094,1.532,.713],[.456,1.472,.687]],1.36,[[-.91,0],[-1,.51],[-.985,.71],[-.83,.89],[0,1],[.83,.89],[.985,.71],[1,.51],[.91,0]]),d(o,0,.188,0,4.36,.14,1.78,.05),d(o,2.388,.419,0,.052,.25,1.32,.038),d(i,2.409,.402,0,.047,.13,.47),d(o,-2.388,.451,0,.046,.216,.694),d(i,-2.418,.456,0,.023,.132,.47),d(c,-2.393,.706,0,.027,.037,1.52);for(let _ of[-1,1]){let m=h=>h.map(([v,b,x])=>[v,b,x*_]);f(t,.043,m([[-1.92,.94,.842],[-1.5,1.104,.76],[-.72,1.402,.691],[-.32,1.482,.68],[.325,1.454,.688],[.586,1.375,.71],[1.324,.895,.845]])),f(i,.013,m([[-1.85,.945,.86],[-.9,.93,.859],[.23,.901,.861],[1.245,.872,.882]])),f(o,.049,m([[-.242,.913,.83],[-.25,1.185,.787],[-.263,1.458,.698]])),f(o,.024,m([[-1.31,.957,.854],[-.913,1.322,.703]])),f(i,.017,m([[-1.2,.24,.951],[-.06,.22,.943],[1.15,.23,.952]]));for(let h of[-1.02,.06])d(i,h,.785,_*.968,.214,.033,.03,.013);d(o,.761,1.043,.912*_,.156,.068,.26),d(t,.757,1.092,1.047*_,.203,.124,.275,.054),d(o,.662,1.082,1.05*_,.024,.092,.208),f(a,.029,m([[2.39,.605,.416],[2.355,.635,.727],[2.205,.672,.882],[1.926,.719,.935]])),f(c,.052,m([[-2.388,.727,.547],[-2.331,.739,.868],[-2.066,.769,.967],[-1.92,.776,.961]]));for(let h of[-1.536,1.526]){let v=_*.989,b=.358;u(o,new Wt(.393,.393,.044,48).rotateX(Math.PI/2),h,b,v),u(r,new bn(.281,.075,12,48),h,b,v+_*.028),u(i,new bn(.234,.017,8,40),h,b,v+_*.079),u(i,new Wt(.063,.063,.13,24).rotateX(Math.PI/2),h,b,v+_*.046);for(let w=0;w<10;w++){let M=w*Math.PI*.2;d(i,h+Math.cos(M)*.136,b+Math.sin(M)*.136,v+_*.082,.187,.027,.019,.008,M+.136)}let x=Array.from({length:20},(w,M)=>[h+.402*Math.cos(Math.PI*M/19),b+.412*Math.sin(Math.PI*M/19),_*.988]);f(t,.029,x)}}for(let[_,m]of l){let h=new ut(Qs(m),_);h.position.set(7.45,.83,15.06),h.castShadow=h.receiveShadow=!0,h.name="Touring",s.add(h),m.forEach(v=>v.dispose())}}function yp(s,e,t){let n=61315,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=new mt,o=new Te,a=(S,E,R,P)=>{let U=new St(E,R,P.length);return U.name=S,P.forEach(([L,O,D,z,V,j,q,te=0,K=0,ie=0],W)=>{r.position.set(L,O,D),r.rotation.set(te,K,ie),r.scale.set(z,V,j),r.updateMatrix(),U.setMatrixAt(W,r.matrix),U.setColorAt(W,o.set(q))}),U.castShadow=U.receiveShadow=!0,s.add(U),U},c=[],l=[],u=[],d=[],f=[],p=[],g=10712913,_=2501417,m=15720639,h=14196311;for(let S=0;S<4;S++){let E=5.87+4.45*S;if(S===0||S===2){l.push([E,2.24,10.65,.037,2.78,.037,_]),f.push([E,3.32,10.65,1.78,.57,1.78,m]),l.push([E,3.015,10.65,1.784,.088,1.784,11963223],[E,3.633,10.65,.066,.116,.066,_]);for(let R=0;R<10;R++){let P=R*Math.PI/5;c.push([E+.8*Math.sin(P),3.2,10.65+.8*Math.cos(P),.036,.036,1.58,g,.284,P,0])}}for(let R of[-1,1]){l.push([E+R*.25,1.802,10.58,.068,.16,.068,m],[E+R*.25,1.887,10.58,.057,.005,.057,3282960]);for(let P=0;P<3;P++)p.push([E+R*1.18,1.48+P*.18,10.65,.07,.105,.58,g])}for(let R=0;R<2;R++){let P=E-.93+R*1.78;l.push([P,4.01,7.93,.015,.62,.015,_]),d.push([P,3.68,7.93,.14,.15,.14,16766093]),f.push([P,3.85,7.93,.25,.245,.25,7357480])}}for(let S=0;S<=18;S++)c.push([3.5+S,11.43,-6.53,.047,1.64,.047,_]);c.push([12.5,12.26,-6.53,18.1,.06,.06,_],[12.5,11.59,-6.53,18.15,.034,.034,_]);for(let S of[-1,1]){l.push([12.5+S*10.04,5.86,6.31,.087,9.84,.087,7303274]),c.push([12.5+S*9.92,5.45,-.21,.28,.18,14.2,_]);for(let E=0;E<12;E++){let R=4.2+E*3.08,P=-12.5+S*5.3;if(c.push([P,R+2.87,6.45,8.13,.085,.53,6579809]),i()>.33){let U=P+S*2.92;c.push([U,R+.52,6.72,1.05,.61,.51,13553090],[U,R+.52,6.99,.92,.49,.037,6582385]);for(let L=0;L<6;L++)p.push([U,R+.31+L*.08,7.013,.9,.019,.024,13486263])}if(i()>.45){let U=P-S*2;c.push([U,R+.31,6.74,1.66,.32,.47,7751470]);for(let L=0;L<25;L++)u.push([U+i()*1.53-.765,R+.48+i()*.18,6.74+i()*.31-.14,.23,.24,.22,i()>.4?5531175:3231530])}}}for(let S=-24.5;S<25;S++)c.push([S,.82,12.46,.981,.154,.18,12169379]);for(let S=-23;S<24;S+=8){c.push([S,.837,12.94,.9,.021,.42,_]);for(let E=0;E<13;E++)p.push([S-.411+E*.068,.853,12.94,.027,.014,.41,7369067])}let v=[[4.5,11.46,5.6,2.4],[20.5,11.46,5.6,2.4],[12.5,11.46,5.6,7.8],[-18.2,1.175,8.1,4.71],[-6.8,1.175,8.1,4.71],[3.27,1.18,10.7,1.12],[21.71,1.18,10.7,1.12],[12.56,1.14,8.91,1.11]];for(let[S,E,R,P]of v){c.push([S,E,R,P,.63,.88,6707013],[S,E+.31,R,P+.05,.064,.91,11047027]);for(let U=0;U<P*25;U++){let L=.17+i()*.23;u.push([S+(i()-.5)*P,E+.36+i()*.31,R+i()*.72-.36,L,L*.96,L,[6582850,3427620,4217906,5729843][U%4]])}}for(let S=0;S<2;S++){let E=8.15+S*8.97;c.push([E,1.57,8.25,.85,1.3,.08,12489822,-.18],[E,1.57,8.31,.725,1.155,.04,2437163,-.18],[E,1.57,8.03,.85,1.3,.07,g,.18]);for(let R=0;R<6;R++)p.push([E,1.829-R*.11,8.35+R*.02,R===0?.33:.5,R===0?.058:.018,.02,m,-.18])}let b=new $e({roughness:.68});a("Trim",new ln,b,c);let x=a("Fittings",new ln,b,p);a("CafeTables",new Wt(1,1,1,10),b,l),a("Canopies",new Wt(.15,1,1,10),new $e({side:wt}),f);let w=new $e({emissive:16756830});t.push([w,"light"]),a("Lanterns",new Cn(1,8,5),w,d);let M=[];for(let[S,E,R,P]of u)for(let U=0;U<(e?1:3);U++)M.push([S,E,R,2.54*P,2.41*P,1,[15396795,9351035,11585153,10136189][U],i()*1.84-1.12,i()*6.283,i()*2-1]);let T=s.getObjectByName("Foliage"),C=[];for(let S=0;S<4;S++){let E=[-22,-3,1.65,23][S],R=[7.91,7.36,8.89,7.72][S];for(let P=0;P<19;P++){let U=P*2.399,L=P/18,O=(2.37-.36*L)*Math.sin(L*2.25+.88),D=E+Math.cos(U)*O,z=9.93+Math.sin(U)*O,V=R-1.66+3.9*L+i()*.61;for(let j=0;j<(e?17:34);j++){let q=i()*6.283,te=.32+i()*1.19,K=.62+i()*.95;C.push([D+Math.cos(q)*te,V+i()*2.45-1.16,z+Math.sin(q)*te,K,K*.97,1,[10400901,11715969,16381868,13357451,15657132][Math.floor(i()*3+L*1.95)],i()*1.94-1,i()*6.283,i()*3.24-1.58])}}for(let P=0;P<80;P++)C.push([E+i()*2-1,1.78+i()*.46,9.93+i()*2-1,.8,.8,1,12371850,.12,i()*6.283,i()*4])}let A=a("Shrubs",T.geometry,T.material,M),y=a("Leaves",T.geometry,T.material,C);return y.material.alphaTest=.39,S=>{T.visible=S===0,y.visible=S!==0,A.visible=S!==0,x.visible=!e&&S>0}}var R_=s=>new fs().loadAsync(s);function bp(s,e){let t=document.createElement("canvas");return t.width=s.width/e,t.height=s.height/e,t.getContext("2d").drawImage(s,0,0,t.width,t.height),t}function I_(s,e){let t=bp(s,e?2:1),n=t.getContext("2d").getImageData(0,0,t.width,t.height).data,i=new Uint16Array(n.length),r=Ir.toHalfFloat(1),o=Array.from({length:256},(c,l)=>Ir.toHalfFloat(Math.min(20,(2**(l/25.5)-1)/16)));for(let c=0;c<i.length;c+=4)i[c]=o[n[c]],i[c+1]=o[n[c+1]],i[c+2]=o[n[c+2]],i[c+3]=r;let a=new di(i,t.width,t.height,Rn,ti);return a.mapping=ps,a.minFilter=a.magFilter=qt,a.wrapS=vn,a.flipY=!0,a.needsUpdate=!0,a}async function Mp(s,e,t){let n=e.lot;n.name="Haesol_C",n.visible=!1;let i=await Promise.all([op,ap,cp,lp,up,hp,fp,dp,pp,vp,mp,gp,xp].map(R_)),r=i.slice(10).map(O=>I_(O,t)),o=i.slice(0,10).map((O,D)=>{let z=new Yt(D!==9&&t?bp(O,2):O);return D!==9&&(z.wrapS=z.wrapT=vn,D%3===0&&(z.colorSpace=It)),z.anisotropy=t?4:12,z.needsUpdate=!0,z}),a=o[9];a.channel=1;let c={value:0},l=[],u=[],d=new Jo(new Vt(1,1),{textureWidth:t?512:1536,textureHeight:t?384:1024,multisample:0,clipBias:1e-4});d.rotation.y=Math.PI/2,d.position.set(1.286,0,0),d.updateMatrixWorld(!0);let f={value:new st},p={value:d.getRenderTarget().texture},g=new ut(new Vt(49.92,13.69).rotateX(-Math.PI/2).translate(0,.431,25),new $e);g.name="Avenue_road",g.receiveShadow=!0,n.add(g);function _(O,D,z,V,j,q){let te=O.geometry=O.geometry.clone(),K=te.attributes.position,ie=te.attributes.normal,W=[],G=[];for(let J=0;J<K.count;J++){let de=K.getX(J),pe=K.getY(J),we=K.getZ(J);W.push((Math.abs(ie.getX(J))>.5?we:de)/V,(Math.abs(ie.getY(J))>.5?-we:pe)/V),G.push((de+25)/50,(18.2-we)/25)}te.setAttribute("uv",new tt(W,2)),j&&te.setAttribute("uv1",new tt(G,2)),D.color.set(q),D.roughness=1,D.metalness=0,D.map=o[z],D.normalMap=o[z+1],D.roughnessMap=o[z+2],D.aoMap=j?a:o[z+2],D.aoMapIntensity=j?.9:.8,D.normalScale.setScalar(z===6?.73:.62),D.bumpMap=null,D.onBeforeCompile=J=>{J.uniforms.sunTime=c,J.vertexShader=`varying vec3 pLot;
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
    `)},D.customProgramCacheKey=()=>"surface-C-"+z}function m(O,D,z){l.push(O),D.roughness=z?.23:.17,D.metalness=.18,D.envMapIntensity=.6,z?(D.color.set(11707024),D.emissive.set(16764825)):O.name.endsWith("_room")?(D.color.set(8218969),D.emissive.set(16762754)):D.color.multiplyScalar(.47),D.onBeforeCompile=V=>{Object.assign(V.uniforms,{sunTime:c,mirrorMatrix:f,streetReflection:p}),V.vertexShader=`uniform mat4 mirrorMatrix;
varying vec4 projLot;
varying vec3 localLot;
varying float frontLot;
`+V.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      projLot=mirrorMatrix*modelMatrix*vec4(position,1.);localLot=position;frontLot=step(.87,normal.z);
    `),V.fragmentShader=`varying vec4 projLot;
varying vec3 localLot;
varying float frontLot;
uniform float sunTime;
uniform sampler2D streetReflection;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)},D.customProgramCacheKey=()=>"glass-C-"+Number(z)}n.traverse(O=>{if(!O.isMesh)return;if(O.name.startsWith("Sedan_")&&!t){O.visible=!1;return}let D=O.material=O.material.clone(),z=O.name.split("_")[1];z==="brick"&&_(O,D,6,2.5,!1,15981251),z==="road"&&_(O,D,0,5.4,O!==g,12960703),O.name.startsWith("Base_")&&_(O,D,3,3.6,!0,16776183),["room","light","cafe"].includes(z)&&u.push([D,z]),["room","sky","glass","night","cafe"].includes(z)&&!O.name.startsWith("Sedan_")&&m(O,D,z==="cafe"),z==="paint"&&(D.roughness=.15,D.metalness=.58,D.color.set(7637908)),z==="green"&&D.color.set(1913129),z==="cedar"&&D.color.set(8803644),(z==="bark"||z==="cedar")&&(D.onBeforeCompile=V=>{V.uniforms.micro={value:o[0]},V.vertexShader=`varying vec3 barkLot;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
barkLot=position;`),V.fragmentShader=`varying vec3 barkLot;
uniform sampler2D micro;
`+V.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 barkUV=vec2(barkLot.x+barkLot.z*.72,barkLot.y*.14);
        diffuseColor.rgb*=.43+2.68*texture2D(micro,barkUV*.87).rgb;
       `)}),(z==="shell"||z==="seam"||z==="cap")&&(D.onBeforeCompile=V=>{V.uniforms.micro={value:o[3]},V.vertexShader=`varying vec3 pat;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pat=position;`),V.fragmentShader=`varying vec3 pat;
uniform sampler2D micro;
`+V.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 surf=vec2(pat.x+pat.z,pat.y);
        float dust=texture2D(micro,surf*.22).g;
        float grooves=abs(fract((pat.y-4.2)/3.08)-.5);
        float age=.92+.25*dust-.15*smoothstep(.485,.5,grooves);
        diffuseColor.rgb*=age*(.69+.31*smoothstep(.75,3.8,pat.y));
     `)})}),t||_p(n,u);let h=yp(n,t,u),v=[],b=[],x=[];n.traverse(O=>{O.isMesh&&((/^(Layby_|Sedan_|Touring|Avenue_)/.test(O.name)||O.position.z>12.6)&&v.push([O,O.visible]),["Leaves","Shrubs","Foliage"].includes(O.name)&&b.push(O.material),/^(Avenue_road|Layby_road|Base_kerb|Base_pave)$/.test(O.name)&&x.push([O.material,O.material.color.clone()]))});let w={value:0};for(let O of new Set(b)){let D=O.onBeforeCompile.bind(O);O.customProgramCacheKey=()=>"haesol-seasonal31",O.onBeforeCompile=(z,V)=>{D(z,V),z.uniforms.foliageSeason=w,z.fragmentShader=`uniform float foliageSeason;
`+z.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float leafLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
       if(foliageSeason>2.5){
         diffuseColor.rgb=vec3(0.83,0.9,0.96)*min(1.0,0.25+leafLuma*1.4);
       }else if(foliageSeason>1.5){
         diffuseColor.rgb=vec3(1.0,0.35,0.065)*(0.13+leafLuma*1.65);
       }
     `)}}let M=new k,T=new k,C=new k,A=null,y=null,S=!0,E=-1/0,R="",P=-1,U=()=>f.value.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1);U();let L=t?195:78;return{get front(){return A},maps:o,attach(O){if(A=O,n.visible=!!O,S=!0,U(),!!O){n.position.set(O.x,0,O.z),n.rotation.y=O.angle;for(let[D,z]of v)D.visible=O.clear&&z;d.position.set(O.x+.286*O.u,0,O.z+.286*O.v),d.rotation.y=O.angle,d.updateMatrixWorld(!0),n.updateMatrixWorld(!0)}},update(O,D,z){let{lamps:V}=O,j=r[O.dark>.55?2:O.warm>.5?1:0];if(s.environment!==j&&(s.environment=j,s.userData.skyPhoto=j,s.userData.hours29=r,S=!0),!A)return;let q=D*2+Number(z);if(R!==q){R=q,w.value=D;for(let te of b)te.color.set([16777215,15005403,16777215,16777215][D]);for(let[te,K]of x)te.color.copy(K).multiplyScalar(z?.63:1),te.roughness=z?.42:1,D===3&&te.color.lerp(P_,.56);S=!0}if(Math.abs(O.hour-P)>.18&&(P=O.hour,S=!0),c.value!==V||!y){c.value=V;for(let[te,K]of u)te.emissiveIntensity=K==="room"?.028+V*1.02:K==="cafe"?.36+V*1.48:K==="light"?.62+V*3:.17+V*1.64}},reflect(O,D,z,V,j){if(!A)return;let q=A;T.copy(D.position).sub(n.position);let K=T.length()<(t?3.7:6.35)+(y?.65:0);if(K!==y&&(y=K,h(K?2:0),S=!0,O.shadowMap.needsUpdate=!0),!O.setRenderTarget)return;let ie=D.getWorldDirection(M),W=C.copy(n.position);if(W.y=.58,W.sub(D.position).normalize(),!K||T.x*q.u+T.z*q.v<=.29||ie.dot(W)<.13){E!==-1/0&&(U(),E=-1/0);return}if(S||(S=V),j-E<L||!S&&j-E<(t?1400:510))return;E=j,S=!1;let G=z.visible;z.visible=!1,l.forEach(de=>de.visible=!1);let J=O.shadowMap.needsUpdate;try{O.shadowMap.needsUpdate=!1,D.updateMatrixWorld(!0),d.onBeforeRender(O,s,D),f.value.copy(d.material.uniforms.textureMatrix.value).multiply(d.matrixWorld.clone().invert())}finally{z.visible=G,l.forEach(de=>de.visible=!0),O.shadowMap.needsUpdate=J}}}}var P_=new Te(15003387);function Sp(s){let{tiles:e}=s,{key:t,dirs:n}=City,i=(a,c,l)=>{let u=e[t(a,c)];return u?.t===l&&u.build==null&&City.tier(u)<4},r=null,o=1/0;for(let a of Object.values(e)){if(a.t!=="shop"||a.build!=null||City.tier(a)>3)continue;let{x:c,y:l}=a;for(let[u,d]of n){let f=c-d,p=l+u;if(!i(f,p,"home")||!i(c+u,l+d,"road")||!i(f+u,p+d,"road"))continue;let g=(c-1)**2+(l-1)**2+(u===1?0:.15);if(g>=o)continue;let m=[[c+u,l+d],[f+u,p+d]].every(([h,v])=>!s.civic.line.includes(t(h,v))&&!i(h+u,v+d,"road"));o=g,r={x:(c+f)/2,z:(l+p)/2,u,v:d,angle:Math.atan2(u,d),shop:t(c,l),home:t(f,p),clear:m}}}return r}function Tp(s,e){let t=s||{x:1,z:1.5,u:1,v:0},n=(i,r,o)=>[t.x+t.u*i-t.v*r,o,t.z+t.v*i+t.u*r];return{eye:n(1.27,.06,.248),target:n(.3,-.45,.194),fov:e?60:46}}var{sin:sn,cos:fn,PI:ta,atan2:al,hypot:Cp,min:L_,max:ll,abs:Eh}=Math,gs=k,Ch=-.154,wp=.04,In=(s,e,t)=>new gs(s,e,t);function ea(){let s=[];function e(c,l){let u=c.index?c.toNonIndexed():c;u.deleteAttribute("uv"),u.attributes.normal||u.computeVertexNormals();let d=new Te(l),f=new Float32Array(u.attributes.position.count*3);for(let p=0;p<f.length;p+=3)d.toArray(f,p);u.setAttribute("color",new Tt(f,3)),s.push(u)}function t(c,l,u){let d=new vt;d.setAttribute("position",new tt(c.flat(),3)),d.setIndex(l),e(d,u)}function n(c,l,u,d,f){t([c,l,u,d],[0,1,2,0,2,3],f)}function i(c,l,u,d,f,p,g,_=0){e(new ln(d,f,p).rotateZ(_).translate(c,l,u),g)}function r(c,l,u,d,f,p,g,_=0){e(new Cn(1,16,10).scale(d,f,p).rotateZ(_).translate(c,l,u),g)}function o(c,l,u,d,f=u){let p=In(...c),g=In(...l),_=g.clone().sub(p),m=p.add(g).multiplyScalar(.5),h=new Wt(f,u,_.length(),8);h.applyQuaternion(new cn().setFromUnitVectors(In(0,1,0),_.normalize())),e(h.translate(m.x,m.y,m.z),d)}function a(){let c=Qs(s);for(let l of s)l.dispose();return c}return{add:e,panel:n,box:i,ball:r,rod:o,finish:a}}var Yn=16053225,cl=1257282,Ap=1471096,Qo=1384742,ji=10069674,Ep=11632985;function D_(){let s=ea(),e=ea(),t=ea(),{panel:n,box:i,rod:r,ball:o}=s,a=[[-5.62,1.58,1.01],[-4.7,1.76,1.02],[-3.2,1.86,1.03],[-1,1.92,1.07],[1.3,1.91,1.11],[2.6,1.79,1.18],[3.73,1.56,1.29],[4.72,1.21,1.43],[5.48,.78,1.56],[6.08,.33,1.68],[6.43,.014,1.75]],c=([l,u,d],f)=>[[l-ll(0,l-3)*.39,-.75,0],[l-ll(0,l-3)*.23,-.13,u*.76*f],[l-ll(0,l-3)*.15,.12,u*.857*f],[l-.22,.29,u*.94*f],[l-.075,d-.31,u*.99*f],[l,d-.19,u*f],[l,d-.135,u*1.009*f],[l,d,u*f],[l,d,u*.91*f],[l,d-.033,0]];for(let l of[-1,1]){let u=[Qo,cl,2197387,cl,Yn,Qo,Yn,ji,Ep];for(let f=1;f<a.length;f++){let p=c(a[f-1],l),g=c(a[f],l);if(u.forEach((_,m)=>n(p[m],p[m+1],g[m+1],g[m],_)),f>=5){let _=m=>[m[0],m[1]+.68,m[2]];r(p[8],_(p[8]),.027,ji),r(_(p[8]),_(g[8]),.032,Yn),r([p[8][0],p[8][1]+.32,p[8][2]],[g[8][0],g[8][1]+.32,g[8][2]],.018,ji)}}for(let f of[0,a.length-1]){let p=c(a[f],l);for(let g=0;g<8;g++)n(p[g],p[g+1],[p[g+1][0],p[g+1][1],0],[p[g][0],p[g][1],0],cl)}for(let f=0;f<4;f++)o(-2.38+f*1.08,.655,l*1.845,.232,.111,.058,Qo);let d=l*1.38;n([-3.57,1.47,d],[2.9,1.47,d],[2.14,2.78,d*.9],[-3.38,2.78,d*.9],Qo);for(let f=0;f<6;f++){let p=-3.49+1.055*f,g=(_,m)=>[_,m,l*(1.41-(m-1.47)*.106)];e.panel(g(p,1.6),g(p+.957,1.6),g(p+.957-(f===5?.575:.024),2.67),g(p+.085,2.67),f%3?3364452:2375504),r(g(p,1.5),g(p+.074,2.77),.024,ji)}i(-.35,1.39,d,6.57,.26,.104,Yn),i(-.35,1.41,d+l*.06,6.61,.091,.035,Ap),i(-.52,2.825,l*1.476,7.07,.077,.06,Ap);for(let f=0;f<4;f++){let p=-5.41+.59*f;r([p,1.027,d*1.105],[p,1.86,d*1.105],.034,ji)}r([-5.42,1.85,d*1.105],[-3.49,1.85,d*1.105],.039,Yn);for(let f=0;f<2;f++)i(-4.94+.82*f,1.31,l*1.13,.72,.47,.59,13158071);s.add(new bn(.308,.075,8,28).translate(-2.58,1.65,l*1.47),15226658);for(let f=0;f<4;f++)i(-2.58+fn(f*ta/2)*.308,1.65+sn(f*ta/2)*.308,l*1.472,.14,.175,.16,Yn);t.ball(1.66,3.02,l*1.335,.09,.065,.071,l>0?3337394:16725029),r([-1.28,2.92,d*.42],[-.97,3.91,d*.33],.059,Yn),r([-.71,2.92,d*.42],[-.97,3.91,d*.33],.045,ji),r([-.98,3.91,d*.33],[-.98,3.91,0],.046,ji),r([-2.33,2.91,d*.73],[-2.7,4.58,d*.73],.024,cl,.011);for(let f of[-3.5,1.38])r([f,1.22,l*1.57],[f-.12,.45,l*1.95],.018,ji),o(f-.13,.56,l*1.94,.104,.324,.113,14672863,-.12)}i(-.355,1.205,0,6.49,.559,2.77,Yn),i(-.51,2.846,0,7.064,.165,2.964,Yn),i(-3.477,2.12,0,.14,1.32,2.58,Qo,-.14);for(let l of[-.83,0,.83])e.box(-3.58,2.113,l,.083,1.067,.74,3165272,-.14);for(let l of[-.68,.68])e.panel([2.965,1.48,l-.647],[2.965,1.48,l+.647],[2.15,2.774,l+.555],[2.15,2.774,l-.555],2638935);for(let l of[-1.36,0,1.36])r([2.97,1.474,l],[2.14,2.784,l*.915],.057,Yn);for(let l=-5;l<=5;l++)i(-4.78,1.015,l*.239,1.6,.016,.014,6308658);i(-5.72,.36,0,.72,.17,2.67,Ep);for(let l of[-.64,.64]){i(-1.18,2.973,l,2.61,.081,1.122,2111299);for(let u=-4;u<=4;u++)i(-1.18+u*.29,3.018,l,.011,.009,1.117,8426138)}return i(3.575,1.312,0,1.09,.113,1.41,Yn,.127),e.box(3.58,1.379,0,.901,.027,1.22,3495782,.127),r([1.1,2.93,0],[1.1,3.19,0],.324,Yn),r([-.98,3.91,0],[-1.172,4.53,0],.062,ji),r([-.98,3.95,0],[-.98,4.09,0],.26,Yn),t.ball(-1.176,4.55,0,.076,.095,.076,16773837),t.box(-3.712,2.783,0,.074,.041,1.67,16766360),[s.finish(),e.finish(),t.finish()]}function U_(){let s=ea(),{ball:e,rod:t,panel:n}=s,i=[[-.291,.022,.002,.003],[-.225,.018,.019,.027],[-.161,.009,.037,.047],[-.091,.003,.062,.066],[-.019,0,.079,.077],[.036,0,.079,.078],[.083,.003,.071,.069],[.114,.023,.056,.058],[.142,.045,.052,.051],[.168,.061,.056,.054],[.194,.067,.058,.056],[.22,.067,.052,.048],[.238,.063,.034,.035],[.251,.054,.019,.021],[.254,.052,.005,.009]],r=24,o=[],a=[],c=[],l=new Te;for(let[d,[f,p,g,_]]of i.entries())for(let m=0;m<r;m++){let h=m*2*ta/r,v=fn(h);o.push(f,p+g*v,_*sn(h));let b=f<.093&&v>.32;if(l.set(b?10793149:16250607).multiplyScalar(.94+.09*v+.019*sn(17*m+d*3)),c.push(l.r,l.g,l.b),d){let x=r*d+m,w=r*d+(m+1)%r;a.push(x-r,w-r,x,w-r,w,x)}}let u=new vt;u.setAttribute("position",new tt(o,3)),u.setIndex(a),u.computeVertexNormals(),u.setAttribute("color",new tt(c,3)),t([.225,.056,0],[.328,.054,0],.016,15706672,.0095),t([.329,.054,0],[.347,.039,0],.0106,13732398,.0025),t([.232,.041,0],[.337,.043,0],.008,13207076,.004),e(.31,.041,0,.011,.006,.009,12335904);for(let d of[-1,1])e(.207,.074,d*.052,.009,.008,.004,12943410),e(.207,.074,d*.054,.0075,.0075,.004,1906966),e(.21,.077,d*.057,.0019,.0019,.0012,16777215),e(.267,.059,d*.013,.005,.0017,.0016,6306086),t([-.072,-.041,.024*d],[-.206,-.028,.033*d],.006,12153397,.0035);for(let d=-5;d<=5;d++){let f=d*.016,p=.036-.012*Eh(d/5);n([-.13,.02,0],[-.298,p-.008,f-.021],[-.344+.0023*Eh(d),p,f],[-.302,p,f+.02],d%2?15986917:14672607)}return Qs([u.toNonIndexed(),s.finish()])}function N_(s,e){let t=ea();for(let f of[-1,1]){let p=[[.027,.077,-.125,.017],[.083,.098,-.131,.041],[.153,.103,-.136,.059],[.237,.079,-.131,.071],[.312,.055,-.123,.061],[.375,.05,-.11,.049],[.439,.051,-.094,.031],[.51,.029,-.101,.013],[.59,-.008,-.106,-.004],[.673,-.076,-.116,-.014],[.721,-.126,-.151,-.024]],g=([_,m,h,v],b)=>[m+(h-m)*b,v+.014*sn(ta*b),f*_];for(let _=1;_<p.length;_++){let m=p[_-1],h=p[_];for(let v=0;v<5;v++){let b=_>=10?3159616:v===4?14344421:_===9?6713985:10200754;t.panel(g(m,v/5),g(h,v/5),g(h,(v+1)/5),g(m,(v+1)/5),b)}}for(let _=0;_<24;_++){let m=_/23,h=.085+.581*m,v=p.findIndex(z=>z[0]>=h),b=p[v-1],x=(h-b[0])/(p[v][0]-b[0]),w=b.map((z,V)=>z+x*(p[v][V]-z)),M=w[2],T=w[3],C=qn.smoothstep(m,.61,1),A=M-.065-.026*C,y=T-.014-.012*C,S=h+.131*C,E=m>.76?_%2?2502718:2106672:_%3?15198438:13553617,R=[M+.049,T+.002,f*h],P=[M+.005,T+.001,f*(h-.024)],U=[M+.006,T+.002,f*(h+.024)],L=[A+.013,y+.003,f*(S-.016)],O=[A+.017,y+.003,f*(S+.016)],D=[A,y,f*S];t.panel(R,P,L,D,E),t.panel(R,D,O,U,E),_>18&&t.panel([A+.025,y+.005,f*(S-.004)],L,D,O,16119016)}}let n=t.finish(),i=n.attributes.position.array,r=n.attributes.color.array,o=new vt,a=new Float32Array(s*i.length),c=new Float32Array(a.length);for(let f=0;f<s;f++)c.set(r,f*r.length);let l=new Tt(a,3).setUsage(Xn);o.setAttribute("position",l),o.setAttribute("color",new Tt(c,3));let u=new ut(o,new $e({vertexColors:!0,side:wt,roughness:.84}));u.frustumCulled=!1,u.name="GullWings27",e.add(u);function d(f,p,g){let _=17.2*p+f*2.94+.36*sn(2.2*p+f),m=qn.smoothstep(sn(1.33*p+f*3.61)+.33*fn(.51*p+f),.04,.68),h=.07+.054*fn(p*1.91+f)+m*.687*sn(_),v=.025+m*(.913*sn(_-.85)-.108),b=.394*fn(h),x=.394*sn(h),w=g.elements;for(let M=0;M<i.length;M+=3){let T=M+f*i.length,C=Eh(i[M+2]),A=ll(0,C-.394),y=i[M]-.08*m*A*(1+fn(_)),S=i[M+1]+(A?x+sn(v)*A:sn(h)*C),E=Math.sign(i[M+2])*(A?b+fn(v)*A:C*fn(h));a[T]=y*w[0]+S*w[4]+E*w[8]+w[12],a[T+1]=y*w[1]+S*w[5]+E*w[9]+w[13],a[T+2]=y*w[2]+S*w[6]+E*w[10]+w[14]}}return{pose:d,finish(){l.needsUpdate=!0,o.computeVertexNormals()}}}var Rh=new pi([In(7.27,0,4.85),In(7.31,0,3.27),In(7.72,0,2.34),In(8.12,0,2.84),In(8.5,0,4.4),In(9.34,0,5.87),In(10.46,0,7.91),In(10.65,0,9.75),In(9.11,0,10.68),In(7.36,0,9.68),In(7.27,0,7.74)],!0);Rh.arcLengthDivisions=600;var F_=Rh.getLength(),O_=.292,Rp=(s,e)=>Rh.getPointAt(s-Math.floor(s),e);function Kr(s,e){return Rp(s*O_/F_,e)}function B_(s){for(let e=0;e<256;e++){Rp(e/256,wh);let t=Math.round(wh.x),n=Math.round(wh.z);if(s.tiles[City.key(t,n)]||City.land(t,n))return!0}return!1}var wh=In(0,0,0);function Ah(s,e,t){let n=.088+.045*s;return Kr(e-1.6-s*.69,t),t.x+=n*sn(e*.86+s*2.18)+.038*fn(e*1.72+s),t.z+=n*fn(e*.78+s*.68),t.y=Ch+.264+.042*s+.087*sn(e*.649+2.77*s)+.055*fn(e*1.11+s),t}function z_(s,e,t){let n=t?34:65,i=new Float32Array((n+1)*9),r=[],o=[];for(let g=0;g<=n;g++)for(let _=0;_<3;_++){if(r.push(_-1,g/n),_===2||g===n)continue;let m=g*3+_;o.push(m,m+3,m+1,m+1,m+3,m+4)}let a=new vt,c=new Tt(i,3).setUsage(Xn);a.setIndex(o),a.setAttribute("uv",new tt(r,2)),a.setAttribute("position",c);let l={t:{value:0},light:{value:1},noiseMap:{value:e}},u=new Zt({uniforms:l,transparent:!0,depthWrite:!1,side:wt,vertexShader:`varying vec2 wakeUV;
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
   }`}),d=new ut(a,u);d.name="CurvedWake27",d.frustumCulled=!1,d.renderOrder=1,s.add(d);let f=new gs,p=new gs;return function(g,_,m){if(d.visible=_,!!_){l.t.value=g,l.light.value=.84-m*.66;for(let h=0;h<=n;h++){let v=h/n,b=g+.69-6.96*v;Kr(b,f),Kr(b+.1,p);let x=p.x-f.x,w=p.z-f.z,M=(.023+.098*L_(1,v*6.5)+v*.419)/Cp(x,w);for(let T=-1;T<=1;T++){let C=(h*3+T+1)*3;i[C]=f.x-T*M*w,i[C+1]=Ch+.003,i[C+2]=f.z+T*M*x}}c.needsUpdate=!0}}}function Ip(s,e,t){let n=new Ft;n.name="HaesolBay27",s.add(n);let i=new $e({vertexColors:!0,side:wt,roughness:.35,metalness:.18}),r=new $e({vertexColors:!0,side:wt,roughness:.105,metalness:.51,envMapIntensity:1.65}),o={value:0};r.onBeforeCompile=x=>{x.uniforms.cabin27=o,x.vertexShader=`varying vec3 coord27;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     coord27=position;`),x.fragmentShader=`uniform float cabin27;varying vec3 coord27;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float stripe27=1.-smoothstep(.026,.082,abs(coord27.y-2.48));
     float light27=.6+.4*sin(floor((coord27.x+.33)*.972)*2.52);
     totalEmissiveRadiance+=vec3(.064,.126,.168)*(.27+.61*smoothstep(1.49,2.78,coord27.y))*(1.-cabin27);
     totalEmissiveRadiance+=vec3(1.,.57,.27)*(.06+.13*smoothstep(1.63,2.41,coord27.y)+.64*stripe27)*light27*cabin27;
   `)};let a=new yt({vertexColors:!0,side:wt}),c=D_().map((x,w)=>{let M=new St(x,[i,r,a][w],3);return M.name=["Launch27","Pilothouse27","NavLights27"][w],M.frustumCulled=!1,M.receiveShadow=w<2,n.add(M),M}),l=e?5:9,u=new St(U_(),new $e({vertexColors:!0,roughness:.88,side:wt}),l);u.name="Gulls27",u.frustumCulled=!1,n.add(u);let d=N_(l,n),f=z_(n,t,e),p=new mt,g=new gs,_=new gs,m=new gs,h={boat:new gs,gull:new gs,closed:!1,docked:!1};function v(x){h.closed=B_(x),h.docked=!x.blank&&!x.tiles["5,3"]&&!x.tiles["6,3"]}function b(x,w,M,T){if(n.visible=!M,!n.visible)return;let C=w?1.72:1,A=(S,E,R,P,U,L)=>{let O=3.17*x-.92*E-1.13*R,D=2.57*x+.72*E-1.65*R;p.position.set(E,Ch+C*(.0034*sn(O)+.0027*sn(D)),R);let z=-.017*fn(O)+.019*fn(D),V=-.022*fn(O)-.033*fn(D),j=(z*fn(P)-V*sn(P))*C,q=-(z*sn(P)+V*fn(P))*C+L;p.rotation.set(q,P,j+.012,"YXZ"),p.scale.setScalar(U*wp),p.updateMatrix();for(let te of c)te.setMatrixAt(S,p.matrix)},y=0;if(h.closed)h.boat.set(5.62,-.08,3);else{Kr(x,m),Kr(x-.14,g),Kr(x+.14,_);let S=-al(_.z-g.z,_.x-g.x),E=(_.z-m.z)*(m.x-g.x)-(_.x-m.x)*(m.z-g.z);A(y++,m.x,m.z,S,1,qn.clamp(E*220,-.065,.065)),h.boat.copy(p.position),h.boat.y+=.088}h.docked&&(A(y++,5.64,2.875,ta,.72,0),A(y++,5.63,3.119,0,.81,0));for(let S of c)S.count=y,S.instanceMatrix.needsUpdate=!0;a.color.setScalar(.54+T*3.6),o.value=T,f(x,!h.closed,T);for(let S=0;S<l;S++){Ah(S,x,m),Ah(S,x-.146,g),Ah(S,x+.146,_);let E=m.x-g.x,R=m.z-g.z,P=_.x-m.x,U=_.z-m.z,L=al(E*U-R*P,E*P+R*U);p.position.copy(m),S||h.gull.copy(m);let O=-al(R+U,E+P),D=al(_.y-g.y,Cp(E+P,R+U));p.rotation.set(qn.clamp(-L*2.16,-.58,.58),O,D*.58,"YXZ"),p.scale.setScalar(wp*(1.01+.045*sn(S*4.1))),p.updateMatrix(),u.setMatrixAt(S,p.matrix),d.pose(S,x,p.matrix)}u.instanceMatrix.needsUpdate=!0,d.finish()}return{reset:v,draw:b,target:h}}function Pp(s,e,t,n){function i(a,c,l,u,d,f,p,g="box"){n(g,s+(t?l:a),c,e+(t?a:l),t?f:u,d,t?u:f,p)}let r=556178,o=2439229;i(0,.047,.399,.485,.046,.176,12241355,"slab"),i(.041,.074,.4,.337,.025,.122,o);for(let a=0;a<8;a++)i(.193-a*.032,.087-a*.003,.401,.024,.008,.108,10595757);for(let a of[-1,1]){let c=.4+a*.076;i(-.043,.146,c,.356,.148,.009,8232620,"glass"),i(-.043,.151,c,.362,.009,.012,r);for(let l of[-1,0,1])i(-.046+l*.172,.141,c,.014,.176,.014,o)}i(-.034,.237,.402,.414,.021,.189,r),i(-.032,.251,.403,.364,.009,.135,10468546,"glass");for(let a=-1;a<=1;a++)i(-.038+a*.12,.257,.4,.009,.008,.179,15068910);i(.188,.163,.457,.012,.207,.012,o),i(.188,.273,.457,.091,.095,.025,549262);for(let a of[-1,1]){let c=.457+a*.015;i(.188,.281,c,.051,.042,.007,15794175,"lamp"),i(.188,.285,c+a*.005,.039,.017,.005,r),i(.188,.25,c,.059,.009,.007,15794175,"lamp")}}function Lp({scene:s,boxG:e,mobile:t,grain:n}){let i=new mt,r=new Te;function o(b,x,w=0,M=e){let T=new St(M,x,b);T.count=0,T.frustumCulled=!1,T.instanceMatrix.setUsage(Xn),T.renderOrder=w,s.add(T);function C(A,y,S,E,R,P,U,L=0,O=0,D=0){T.count>=b||(i.position.set(A,y,S),i.rotation.set(D,L,O,"YXZ"),i.scale.set(E,R,P),i.updateMatrix(),T.setMatrixAt(T.count,i.matrix),T.setColorAt(T.count++,r.set(U)))}return{node:T,add:C,begin(){T.count=0},end(){T.visible=T.count>0,T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0)}}}let a=new yt({depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),c=o(120,a,8),l=o(80,a,9,new Wt(.5,.5,1,24)),u=o(16,a,10),d=Ip(s,t,n),f=o(260,new $e({color:11591412,roughness:.13,metalness:.22,transparent:!0,opacity:.8,depthWrite:!1})),p=new vt,g=new Float32Array((t?850:2050)*3);for(let b=0;b<g.length;b+=3)g[b]=City.hash(351,b)*15-7.5,g[b+1]=City.hash(101,b)*6,g[b+2]=City.hash(78,b)*15-7.5;p.setAttribute("position",new Tt(g,3));let _=new Os(p,new hs({color:16055295,size:.035,transparent:!0,opacity:.91,depthWrite:!1}));_.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 f27=gl_PointCoord.xy-.5;
      f27=mat2(.798,.602,-.602,.798)*f27;
      diffuseColor.a*=1.-smoothstep(.16,.47,length(f27*vec2(1.54,.93)));
    `)},_.frustumCulled=!1,s.add(_);let m=[];function h(b,x){d.reset(b),c.begin(),l.begin(),f.begin(),m=[];let w=new Set(City.transfers(b));City.linesOf(b).forEach((M,T)=>{let C=T?x.traffic.active2:x.traffic.active1,A=C?T?16752686:50925:10005691,y=T*.012,S=[],E=0;for(let R=0;R<M.length;R++){let[P,U]=City.xy(M[R]),L=w.has(M[R]);if(T&&L||(l.add(P,.17+y,U,L?.5:.402,.022,L?.5:.402,T?4860424:537419),l.add(P,.19+y,U,L?.41:.323,.022,L?.41:.323,16449535)),l.add(P,.21+y+(T&&L?.012:0),U,T&&L?.13:L?.27:.186,.022,T&&L?.13:L?.27:.186,x.roads.has(M[R])?A:15746382),!R)continue;let[O,D]=City.xy(M[R-1]),z=Math.hypot(P-O,U-D),V=-Math.atan2(U-D,P-O),j=(q,te)=>c.add((O+P)/2,.143+y,(D+U)/2,z,.019,q,te,V);j(.175,T?4860424:473166),j(.108,A),S.push({x:O,z:D,dx:P-O,dz:U-D,length:z,angle:V,duration:1+z*.68}),E+=1+z*.68}C&&E&&m.push({track:S,lineTime:E,color:T?6042118:931149})});for(let M of x.traffic.flooded){let[T,C]=City.xy(M);f.add(T,.046,C,.96,.018,.96,4421525)}if(x.hazard?.active&&x.hazard.kind==="snow"&&!x.hazard.ready)for(let M of x.roads){let[T,C]=City.xy(M),A=x.roads.has(City.key(T,C+1));for(let y of[-1,1])f.add(T+(A?.267*y:0),.048,C+(A?0:.267*y),A?.118:.943,.036,A?.943:.118,16318463)}l.end(),c.end(),f.end()}function v(b,x,w,M,T,C,A,y,S,E){let R=!S&&x.hazard?.active?x.hazard.kind:"";if(c.node.visible=w&&c.node.count>0,l.node.visible=w&&l.node.count>0,u.begin(),w)for(let{track:P,lineTime:U,color:L}of m){let O=M%(U*2);O>U&&(O=2*U-O);for(let D of P){if(O>D.duration){O-=D.duration;continue}let z=City.clamp((O-.5)/(D.duration-1),0,1),V=z*z*(3-2*z);for(let j=-1;j<=1;j++){let q=City.clamp(V+.19*j/D.length,0,1),te=D.x+D.dx*q,K=D.z+D.dz*q;u.add(te,.25,K,.18,.044,.123,L,D.angle),u.add(te,.28,K,.146,.03,.084,16777215,D.angle)}break}}if(u.end(),_.visible=!y&&A!==1,_.visible&&(_.material.color.set(A===0?16763358:A===2?16094011:16055295),_.material.size=R==="snow"?.025:A===3?.012:.009,p.setDrawRange(0,Math.floor(g.length/3*(R==="snow"?1:A===3?.48:.18)))),_.visible){_.position.set(C.x,0,C.z);for(let P=0;P<g.length;P+=3)g[P+1]-=T*.69,g[P+1]<0&&(g[P+1]+=6),g[P]+=T*.163,g[P]>7.5&&(g[P]-=15);p.attributes.position.needsUpdate=!0}d.draw(M,y,R==="storm"||R==="snow",E)}return{render:v,rebuild:h,target:d.target}}function Up({scene:s,sun:e,sky:t,bounce:n,fog:i,palette:r,lamps:o,grain:a,mobile:c}){let l={day29:{value:null},sunset29:{value:null},night29:{value:null},photoEnv:{value:null},captureC:{value:0},dusk:{value:0},dark:{value:0},wet:{value:0},sunDir:{value:new k},clock:{value:0},clouds:{value:a}},u=new ut(new Cn(60,32,20),new Zt({side:hn,depthWrite:!1,depthTest:!0,uniforms:l,vertexShader:`varying vec3 direction;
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
   }`}));u.frustumCulled=!1,u.renderOrder=-100,s.add(u),s.background=null;let d=new Te,f=new Te,p=new Te,g=(m,h,v,b,x)=>m.copy(d.set(h)).multiplyScalar(x.day).add(f.set(v).multiplyScalar(x.warm)).add(p.set(b).multiplyScalar(x.dark)),_="";return function(h,v,b,x){let{day:w,warm:M,dark:T,hour:C}=h,A=(C-12)*Math.PI/12;l.dusk.value=M,l.dark.value=T,l.clock.value=x,l.wet.value=+b,l.sunDir.value.set(-Math.sin(A),Math.max(.317,Math.cos(A)*.99+.16),-.46-.37*M).normalize(),g(e.color,16772821,16753498,11258623,h),e.intensity=(3.87*w+4.36*M+.64*T)*(b?.26:1),g(t.color,13493503,11388651,11324148,h),g(t.groundColor,10063995,10514267,6518677,h),t.intensity=(1.08*w+.93*M+.72*T)*(b?1.23:1),n.intensity=.28*w+.17*M+.111*T,g(i.color,11388376,14330256,1715785,h),i.density=.0143+.0035*M+.012*T+.025*b,b&&i.color.lerp(d.set(T>.8?2570579:9149607),.48),s.environmentIntensity=(.48*w+.305*M+.082*T)*(b?.64:1),o.color.set(13161697).lerp(f.set(16764546),h.lamps).multiplyScalar(.34+h.lamps*2.86),r.evening.value=h.lamps;let y=s.userData.skyPhoto;if(l.captureC.value=y?1:0,l.photoEnv.value=y||null,y){let P=s.userData.hours29;l.day29.value=P[0],l.sunset29.value=P[1],l.night29.value=P[2];let U=Math.max(-1,Math.min(1,(C-12)/1.5)),L=e.shadow.camera.right<5;l.sunDir.value.set(U*(L?.42:-.95+.1*M),(L?1.02:.8)-.53*M,L?.86:.42+.1*M).lerp(Dp,T).normalize(),e.intensity=(4.55*w+3.55*M+.54*T)*(b?.26:1),t.intensity=(.56*w+.45*M+.58*T)*(b?1.23:1),s.environmentIntensity=(.5*w+.33*M+.079*T)*(b?.64:1),i.density=.0088+.0062*M+.0142*T+.03*b}let S=c?4:10,E=(y?"C":"base")+Math.floor(C*S)+","+Math.round(v.x/2)+","+Math.round(v.z/2)+e.shadow.camera.right*100;if(_===E)return!1;_=E;let R=(Math.floor(C*S)/S-12)*Math.PI/12;return e.target.position.copy(v),e.position.set(-Math.sin(R),Math.max(.317,Math.cos(R)*.99+.16),-.46-.37*M).lerp(Dp,T).normalize().multiplyScalar(18).add(v),y&&e.position.copy(l.sunDir.value).multiplyScalar(18).add(v),!0}}var Dp=new k(-.65,.32,-.73);var na=[[1,0],[0,1],[-1,0],[0,-1]],xs=(s,e)=>s+","+e;function ul(s,e,t){let n=(s+(e*7+t*3)%8+16)%16;return n<4.1?0:n<5.6?-1:n<9.7?1:n<11.2?-1:2}function hl(s){let{x:e,z:t,from:n,to:i,p:r}=s,[o,a]=na[n],[c,l]=na[i],u=.116;if(n===i)return[e+(r-.5)*o-u*a,t+(r-.5)*a+u*o,o,a];if((n+2)%4===i){let v=Math.PI*r,b=Math.cos(v),x=Math.sin(v);return[e+o*(-.5+.54*x)-a*u*b,t+a*(-.5+.54*x)+o*u*b,.54*b*o+u*x*a,.54*b*a-u*x*o]}let d=-.5*o-u*a,f=-.5*a+u*o,p=.5*c-u*l,g=.5*l+u*c,_=o?p:d,m=o?f:g,h=1-r;return[e+h*h*d+2*h*r*_+r*r*p,t+h*h*f+2*h*r*m+r*r*g,h*(_-d)+r*(p-_),h*(m-f)+r*(g-m)]}function Np(s,e){let t=new Map,n=new Set,i=[],r=[],o=[],a="",c=0,l=new Map,u=new Set;function d(m){l=m.traffic?.loads||new Map,u=m.traffic?.flooded||new Set}function f(m){d(m);let h=m.traffic?.active?Math.min(1,m.traffic.riders/Math.max(1,m.traffic.demand)):0,v=[...m.roads].join("|")+"#"+Math.round(h*5);if(v===a)return;a=v,n.clear(),i=[],r=[],o=[],t=new Map;let b=e?64:118;for(let x of m.roads){let[w,M]=x.split(",").map(Number),T=[0,1,2,3].filter(E=>m.roads.has(xs(w+na[E][0],M+na[E][1])));if(!T.length)continue;let C=T.length>=3,A={x:w,z:M,exit:T,junction:C,k:x};if(t.set(x,A),C&&o.push(A),T.length===2&&T[0]+2===T[1]&&r.length<(e?72:190)){let E=T[0],R=s(w,M,36)<(e?.55:.82)?2:1;for(let P=0;P<R;P++)r.push({x:w,z:M,axis:E,side:P===0?1:-1,phase:s(w,M,23+P),speed:.054+s(w,M,35+P)*.037})}if(C||i.length>=b||s(w,M,75)>(.44+.0045*(l.get(x)||0))*(1-.76*h))continue;let y=T[Math.floor(T.length*s(w,M,21))],S=T.find(E=>E!==y)??y;i.push({x:w,z:M,from:(S+2)%4,to:y,p:.12+s(w,M,77)*.69,bus:s(w,M,53)<.16,v:0,pace:.419+s(w,M,183)*.347,seq:0,brake:!1})}for(let x of o.slice(0,e?16:34)){let w=x.exit[Math.floor(s(x.x,x.z,24)*x.exit.length)];r.push({x:x.x,z:x.z,cross:!0,axis:(w+1)%2,side:w<2?1:-1,phase:s(x.x,x.z,17),reverse:!1})}}function p(m,h){return n.has(xs(m,h))?-1:ul(c,m,h)}function g(m,h=1){for(let v=m;v>1e-8;){let b=Math.min(.05,v);v-=b,c+=b;let x=new Map;for(let w of i){let M=xs(w.x,w.z);x.has(M)||x.set(M,[]),x.get(M).push(w)}for(let w of i){let[M,T]=na[w.to],C=w.x+M,A=w.z+T,y=xs(C,A),S=t.get(y);if(!S)continue;let E=1/0;S.junction&&ul(c,C,A)!==w.to%2&&(E=1-w.p-(w.bus?.116:.047));let P=x.get(y)||[];for(let K of P)if(S.junction||K.from===w.to){let ie=S.junction?1-w.p-.032:1-w.p+K.p-(w.bus||K.bus?.355:.249);E=Math.min(E,ie)}for(let K of x.get(xs(w.x,w.z))||[])w!==K&&K.p>w.p&&(w.to===K.to||w.from===K.from)&&(E=Math.min(E,K.p-w.p-(w.bus||K.bus?.345:.25)));let U=t.get(xs(w.x,w.z)).junction,L=xs(w.x,w.z),O=Math.max(l.get(L)||0,(l.get(y)||0)*.66)/100,D=U?Math.max(.65,w.pace):w.pace*h*(w.from===w.to?1:.68)*(1-.69*O*O)*(u.has(L)?.42:1),z=Math.min(D,Math.sqrt(1.86*Math.max(0,E)));if(w.brake=z<w.v-.02||z<.06,w.v+=Math.max(-1.17*b,Math.min(.64*b,z-w.v)),w.p+=Math.max(0,Math.min(w.v*b,E)),w.p<1)continue;let V=xs(w.x,w.z),j=x.get(V);j.splice(j.indexOf(w),1),x.has(y)||x.set(y,[]),x.get(y).push(w),w.x=C,w.z=A,w.p-=1,w.from=w.to;let q=S.exit.filter(K=>K!==(w.from+2)%4),te=s(C,A,384+w.seq++);w.to=q.length===0?(w.from+2)%4:q.includes(w.from)&&te<.65?w.from:q[Math.floor(s(C,A,w.seq+17)*q.length)]}for(let w of o){if(ul(c,w.x,w.z)!==2){n.delete(w.k);continue}if(!n.has(w.k)&&x.get(w.k)?.length){n.add(w.k);let M=r.find(T=>T.cross&&T.x===w.x&&T.z===w.z);M&&(M.skip=!0)}}for(let w of r)w.skip&&ul(c,w.x,w.z)!==2&&(w.skip=!1,w.reverse=!w.reverse)}}function _(m){let h,v;if(m.cross){let x=c+(m.x*7+m.z*3)%8+16,w=Math.floor(x/16)%2,M=m.skip?0:(x%16-11.45-m.phase*.27)/3.97;h=(Math.max(0,Math.min(1,M))-.5)*.628*(!!w!==m.reverse?-1:1),v=M>0&&M<1?1:0}else{let x=(m.phase+c*m.speed*.65)%2;h=(x>1?1.5-x:x-.5)*.958,v=x>1?-1:1}let b=m.side*(m.cross?.342:.302);return[m.x+(m.axis?b:h),m.z+(m.axis?h:b),v]}return{reset:f,density:d,step:g,walker:_,phase:p,get seconds(){return c},get cars(){return i},get people(){return r},get crossings(){return o}}}function Fp({scene:s,boxG:e,mobile:t,solid:n,streets25:i}){let r=new mt,o=new Te;function a(S,E,R){let P=new St(S,E,R);P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Xn),s.add(P);function U(L,O,D,z,V,j,q,te=0,K=0,ie=0){P.count>=R||(r.position.set(L,O,D),r.rotation.set(K,te,ie,"YXZ"),r.scale.set(z,V,j),r.updateMatrix(),P.setMatrixAt(P.count,r.matrix),P.setColorAt(P.count++,o.set(q)))}return{mesh:P,part:U,begin(){P.count=0},end(){P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0)}}}let c=document.createElement("canvas");c.width=c.height=96;let l=c.getContext("2d"),u=l.createRadialGradient(48,48,0,48,48,48);for(let[S,E]of[[0,1],[.13,.81],[.37,.44],[.72,.106],[1,0]])u.addColorStop(S,"rgba(255,255,255,"+E+")");l.fillStyle=u,l.fillRect(0,0,96,96);let d=new yt({map:new En(c),blending:Vo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,opacity:.58}),f=a(new Vt(1,1),d,t?655:1250),p=a(new Vt(1,1),new yt({map:d.map,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),210),g=a(e,n,t?1480:3200),_=a(new zs(.5,1,12),n,t?92:190),m=a(new Cn(.5,8,6),n,t?200:420),h=[],v=!1,b=a(e,new yt({toneMapped:!1}),650),x=[3362665,16378317,9911346,6125169,13739352,8560559,2107707,14538960],w=[],M="";function T(S){h=S.parks,v=S.houses.length>0;let E=[...S.roads].join("|");if(E!==M){M=E,w=[];for(let R of S.roads){let[P,U]=City.xy(R),L=City.dirs.reduce((D,[z,V],j)=>D+(S.roads.has(City.key(P+z,U+V))?1<<j:0),0);if(!City.land(P,U)){w.push([P,U,L===10,.285,6406097]);continue}if(L!==5&&L!==10)continue;let O=(P+U)%2===0?1:-1;w.push([P,U,L===10,-.205,16756065,.05*O])}}}let C=!1;function A(S,E,R,P,U,L,O){C=R,p.begin(),g.begin(),b.begin(),f.begin(),_.begin(),m.begin();let D=E.hour,z=D>=11&&D<14,V=D<6||D>=23,j=D>=17&&D<23,q=D>=6&&D<9||D>=17&&D<20,te=V?.105:q?1:z?.88:j?.69:.53;d.opacity=E.lamps*(R?.88:.78);let K=0;for(let ie of S.people){if(K++,!v||ie.phase>te)continue;let[W,G,J]=S.walker(ie);if((W-P.x)**2+(G-P.z)**2>(t?65:145))continue;let de=ie.cross?.019:.04;p.part(W,de+.001,G,.059,.039,1,1974558,0,-Math.PI/2);let pe=q||R||j&&K%3===2,we=J*Math.sin(U*(pe?10:6.7)+ie.phase*22)*(pe?1.29:.94),Qe=.018,N=.066+K%6*.0016,le=de+Math.abs(we)*.0012,xe=(ue,ce,Se,B,I,H,Y,oe=0)=>g.part(W+(ie.axis?-Se:ue),le+ce,G+(ie.axis?ue:Se),B,I,H,Y,ie.axis?-Math.PI/2:0,0,oe),Z=x[K%x.length],X=J<0?-1:1,ae=(ie.axis?-Math.PI/2:0)+(X<0?Math.PI:0);if(q&&K%3&&xe(-.007*X,N*.603,0,.007,.017,.012,K%2?2637132:8867379),(z||j)&&K%3===0&&xe(-.005,N*.274,.011,.009,.014,.006,16175513),!((W-O.x)**2+O.y**2+(G-O.z)**2<(t?22:46))||!i.person(W,G,le,ae,N,we*X,Z,K,Math.cos(U*(pe?10:6.7)+ie.phase*22)*Math.abs(J),pe)){xe(0,N*.57,0,Qe*.84,N*.39,Qe*1.26,Z),m.part(W,le+N*.864,G,.017,.02,.017,K%3?13407083:9526338),xe(-.001,N*.956,0,.018,.009,.017,K%4?3221799:10187602);for(let ue of[-1,1]){let ce=ue*we;xe(.008*ce,N*.21,ue*.005,.008,N*.394,.008,2700872,.51*ce),xe(.016*ce,N*.037,ue*.005,.012,.006,.009,K%2?15984859:1384228),xe(-.007*ce,N*.558,ue*.014,.007,N*.346,.007,Z,-.59*ce)}}R&&K%3&&(xe(.01,N*.903,.008,.0017,.054,.0017,3158840),_.part(W,le+N+.014,G,.071,.016,.071,K%2?4153462:14791539))}if(v&&!R&&(z||j))for(let ie of h){if(ie.v===9||(ie.x-P.x)**2+(ie.y-P.z)**2>100)continue;let W=ie.x+.16,G=ie.y-.04;if(!i.person(W,G,.094,Math.PI,.071,11494209,1,0,!1,!0)){g.part(W,.109,G,.02,.037,.026,11691335),m.part(W,.136,G,.019,.022,.019,13736310),g.part(W,.144,G,.02,.008,.022,3156005);for(let J of[-1,1])g.part(W-.016,.093,G+.006*J,.035,.009,.009,3425370),g.part(W-.032,.075,G+.006*J,.009,.035,.008,3425370),g.part(W-.008,.113,G+.015*J,.008,.027,.007,11691335,0,0,-.67)}if(j){let J=U*.39+ie.x,de=ie.x+.235*Math.sin(J),pe=ie.y+.235*Math.cos(J);if(!i.person(de,pe,.018,J,.069,Math.sin(U*9)*1.4,3372152,2,Math.cos(U*9),!0)){g.part(de,.071,pe,.016,.038,.023,3372152,J),m.part(de,.1,pe,.018,.02,.018,11761751);for(let we of[-1,1])g.part(de+.006*we*Math.sin(J),.038,pe+.006*we*Math.cos(J),.009,.036,.008,3425370,J,0,we*.79*Math.sin(U*9))}}}for(let ie of S.crossings){let W=S.phase(ie.x,ie.z);for(let G of[-1,1]){let J=ie.x+.303*G,de=ie.z+.3*G;b.part(J,.262,de+.022,.028,.021,.012,W===1?4980650:16726311),b.part(J+.023,.262,de,.013,.021,.028,W===0?4980650:16726311),b.part(J,.224,de+.023,.019,.012,.01,W===2?11403136:5060391)}}if(E.lamps>.001){for(let ie of Object.values(L.tiles)){if(ie.build==null){if(ie.t==="shop"||ie.t==="home")for(let[W,G]of City.dirs){if(L.tiles[City.key(ie.x+W,ie.y+G)]?.t!=="road")continue;let J=ie.x+.57*W,de=ie.y+.57*G;if(f.part(J,.044,de,.58,.48,1,ie.t==="shop"?14785613:7229236,0,-Math.PI/2),R&&ie.t==="shop"){let pe=-Math.atan2(O.z-de,O.x-J);f.part(J+.28*W,.022,de+.28*G,.53,.084,1,15771478,pe,-Math.PI/2)}}continue}for(let W of[-1,1])b.part(ie.x+W*.427,.337,ie.y-W*.375,.07,.038,.048,16768922),f.part(ie.x+W*.323,.027,ie.y-W*.305,.57,.53,1,16760953,0,-Math.PI/2);ie.t!=="park"&&b.part(ie.x-.38,1.157,ie.y-.352,.028,.031,.025,16730917)}for(let[ie,W,G,J,de,pe=0]of w)if(!((ie-P.x)**2+(W-P.z)**2>185)){if(f.part(ie+(G?J:pe),.028,W+(G?pe:J),1.07,.73,1,de,G?Math.PI/2:0,-Math.PI/2),R){let we=ie+(G?J:pe),Qe=W+(G?pe:J),N=-Math.atan2(O.z-Qe,O.x-we);f.part(we,.024,Qe,.67,.061,1,de,N,-Math.PI/2)}pe&&b.part(ie+(G?-.253:pe),.34,W+(G?pe:-.253),.029,.017,.029,16768935)}for(let[ie,W,G,J]of w)if(J>0)for(let de of[-1,1])b.part(ie+(G?de*.324:0),.106,W+(G?0:de*.324),.034,.023,.029,16766608)}p.end(),g.end(),b.end(),_.end(),m.end()}function y(S,E,R,P,U,L,O){if(d.opacity<.003)return;let D=S+R*(L*.5+.132),z=E+P*(L*.5+.132);if(f.part(D,.03,z,.531,.177,1,16774340,U,-Math.PI/2),C)for(let V of[-1,1])f.part(S+R*.173+V*P*.028,.022,E+P*.173-V*R*.028,.325,.042,1,16773052,U,-Math.PI/2),f.part(S-R*.127+V*P*.028,.022,E-P*.127-V*R*.028,.195,.033,1,O?16724499:9051154,U,-Math.PI/2);O&&f.part(S-R*(L*.5+.026),.028,E-P*(L*.5+.026),.12,.17,1,14036504,U,-Math.PI/2)}return{rebuild:T,update:A,headlamp:y,finish(){f.mesh.visible=d.opacity>.002,f.end()}}}function Op({shape:s,shadow:e,tree:t,heightMap:n,key:i,mobile:r,sign:o}){return function(f,p,g){let{x:_,y:m,t:h,v,l:b}=f,x=h==="home"&&(b>=2||v===3);if(!x&&(b!==1||!(h==="home"&&![5,7].includes(v)||h==="shop"||h==="mill"&&v%2===0)))return!1;let w=[[0,1],[1,0],[0,-1],[-1,0]],M=w.findIndex(([z,V])=>g[i(_+z,m+V)]?.t==="road");M<0&&(M=w.findIndex(([z,V])=>g[i(_+2*z,m+2*V)]?.t==="road"));let T=Math.max(0,M)*Math.PI/2,C=Math.cos(T),A=Math.sin(T),y=(z,V)=>[_+z*C+V*A,m+V*C-z*A];function S(z,V,j,q,te,K,ie,W="box",G=0){let[J,de]=y(z,j);s(W,J,V,de,q,te,K,ie,0,T,G)}function E(z,V,j,q,te,K){S(z,V,j,q,.018,te,K);for(let ie of[-1,1])S(z+ie*q*.46,V-.07,j,.013,.14,te*.82,3425610)}let R=(z,V,j,q=.037)=>{let[te,K]=y(z,V);t(te,K,j,q)},P=(z,V,j,q,te,K,ie)=>{for(let W=0;W<q;W++){let G=z+te*(W-(q-1)/2);S(G,V,j,K+.021,ie+.025,.023,3425610),S(G,V,j+.015,K,ie,.013,9548477,"glass"),r||S(G,V,j+.024,.007,ie,.006,3425610)}},U=(z,V,j,q,te)=>S(z,V,j,q,.032,te,15854039,"slab");function L(z,V,j,q,te,K){let G=[8885906,9211011,6588545,9803663,9210502][v%5];S(z,V+.004,j,q-.014,.008,te-.013,G,"slab");for(let J of[-1,1])S(z+q*.493*J,V+.021,j,.013,.042,te,14737108),S(z,V+.021,j+te*.493*J,q,.042,.013,14737108),r||S(z+q*.458*J,V+.009,j,.008,.004,te-.026,7831421);for(let J=0;J<K;J++){let de=z-q*.35+.096*J,pe=j-te*.315;if(S(de,V+.033,pe,.083,.044,.076,12305343),S(de,V+.058,pe,.059,.009,.059,3489856,"pole"),S(de,V+.064,pe,.016,.003,.016,10529704,"pole"),!r){for(let we=-2;we<=2;we++)S(de+.01*we,V+.065,pe,.002,.003,.049,7831421);S(de,V+.022,j-te*.192,.01,.013,.064,7831421)}}if(S(z-q*.14,V+.021,j-te*.123,q*.49,.011,.012,7831421),!r){S(z+q*.359,V+.087,j+te*.281,.007,.161,.007,7763832,"pole");for(let J of[0,.029,.052])S(z+q*.359,V+.154-J,j+te*.281,.071,.003,.005,9145993)}}let O=(z,V,j)=>{for(let q of[-1,1])S(z+q*.121,V,j,.228,.018,.139,2575465),S(z+q*.121,V+.01,j,.004,.004,.139,11520985)};S(0,.014,0,.986,.04,.986,12893874,"slab"),e(_,m,1.17,1.17,.036);let D=0;if(x){let z=3+b*2+v%3,V=.205+.137*z,j=[4677998,9659216,7633263][v%3];S(0,V*.5+.024,-.067,.734,V-.023,.436,14868437,"slab"),S(0,V*.5+.024,.153,.142,V,.056,j),S(0,.126,.189,.119,.172,.029,3425610,"glass"),S(0,.204,.241,.218,.025,.164,j),S(0,.039,.378,.143,.01,.241,14341574,"slab");for(let K of[-1,1]){S(K*.193,V*.5+.094,-.28,.115,V-.072,.142,13421510),S(K*.359,V*.5+.036,-.091,.027,V-.019,.42,j);for(let ie=0;ie<z;ie++){let W=.271+ie*.137;if(S(K*.214,W,.171,.266,.103,.064,6456729,"glass"),S(K*.214,W-.054,.184,.291,.023,.095,15854039),S(K*.214,W,.205,.009,.112,.009,15854039),S(K*.19,W,-.353,.084,.076,.016,9019570,"glass"),S(K*.374,W,-.197,.008,.086,.082,6518658,"glass"),!r){S(K*.214,W-.026,.226,.275,.006,.008,3425610);for(let G of[-1,1])S(K*.214+G*.098,W-.041,.225,.005,.035,.006,3425610);S(K*.387,W-.03,-.172,.033,.039,.065,11778743),S(K*.405,W-.03,-.172,.005,.029,.029,4805222)}}R(.291*K,.343,.32+.058*K),S(K*.354,V+.043,-.072,.026,.08,.485,15854039)}U(0,V+.015,-.072,.763,.489),L(0,V+.031,-.072,.723,.472,2),S(0,V+.081,-.129,.21,.132,.196,14210507),S(0,V+.154,-.129,.224,.018,.209,j);let[q,te]=y(0,.208);S(0,V-.055,.199,.294,.072,.016,3425610),o(8+Math.abs(_+m*3)%8,q,V-.055,te,.286,.067,T),p&&O(0,V+.073,.064),D=V+.165}else if(h==="home"&&(v===1||v===4||v===9)){for(let z of[-1,1]){let V=z*.173,j=z<0?.488:.439;S(V,.034+j/2,-.068,.341,j,.501,z<0?11298119:13081209,"brick"),U(V,j+.047,-.068,.35,.528),S(V,j+.075,-.068,.33,.028,.492,3425610,"roof"),P(V,j-.063,.186,2,.139,.087,.139),P(V+z*.066,.176,.187,1,0,.121,.124),S(V-z*.081,.142,.193,.103,.208,.026,3561307),S(V-z*.081,.18,.209,.049,.075,.012,12504270,"glass"),S(V-z*.081,.066,.243,.141,.058,.109,11709344,"slab"),S(V,.29,.222,.332,.017,.091,15854039),S(V,j+.122,-.18,.061,.107,.072,10047287,"brick"),S(V+z*.095,.082,.34,.157,.09,.146,6914116,"rock"),S(V-z*.081,.037,.391,.113,.006,.191,14273980,"slab")}R(-.401,.11,.362),R(.4,-.23,.462),p&&O(0,.598,-.038),D=.575}else if(h==="home"){let z=v%3===2?1:-1;S(0,.164,-.073,.678,.257,.541,3425610),P(0,.167,.203,4,.156,.136,.201),U(0,.313,-.034,.74,.664),S(.074*z,.427,-.118,.528,.204,.442,v===6?11968393:15854039,"slab"),P(.069*z,.438,.112,3,.143,.122,.122),U(.074*z,.544,-.118,.562,.481),L(.074*z,.56,-.118,.557,.47,1),S(-.246*z,.283,-.108,.111,.499,.362,10839360,"brick"),S(.04,.362,.282,.651,.088,.009,9547948,"glass"),S(.04,.41,.282,.66,.009,.016,3425610);for(let V=0;V<6;V++)S(z*(.201+V*.027),.172,.257,.012,.261,.042,10839360);for(let V=0;V<5;V++)S(-.144*z,.038,.237+V*.055,.141,.009,.041,15854039,"slab");S(.156*z,.049,.396,.319,.033,.142,7375172,"rock"),R(-.372*z,.258,.486),R(.393*z,-.23,.275),p?O(.065*z,.64,-.153):(S(.099,.59,-.217,.146,.065,.102,12105902),S(.099,.627,-.217,.091,.009,.091,3425610,"pole")),D=.57}else if(h==="shop"){let z=[1861992,12013364,14919212,3699579][v%4],V=v%2===0;S(0,.191,-.13,.781,.309,.476,v%3===0?11034438:14335126,"brick"),P(0,.164,.119,5,.148,.128,.208),S(0,.292,.146,.792,.075,.067,3425610);let[j,q]=y(0,.181);o((v+Math.abs(_+m))%8,j,.292,q,.783,.071,T),S(-.367,.159,.12,.02,.23,.046,3425610),S(.37,.134,.152,.015,.128,.022,15854039);for(let te=-5;te<=5;te++){let K=te%2?z:15854039;S(te*.069,.245,.217,.069,.018,.182,K),S(te*.069,.222,.306,.069,.044,.012,K)}V&&(S(0,.445,-.13,.745,.202,.427,11892824,"brick"),P(0,.447,.087,4,.165,.119,.123)),D=V?.574:.366,U(0,D,-.13,.8,.504),L(0,D+.016,-.13,.795,.496,2),p?O(-.071,D+.104,-.205):E(-.153,D+.151,-.17,.338,.252,10839360),S(.253,D+.043,-.24,.132,.051,.136,6313290),R(.253,-.24,.201,D+.067);for(let te of[-1,1]){S(.218*te,.087,.375,.019,.102,.019,3425610,"pole"),S(.218*te,.128,.375,.105,.012,.105,10839360,"pole");for(let K of[-1,1])S(.218*te+K*.091,.072,.375,.044,.069,.056,z)}R(.422,.145,.42),R(-.422,.232,.299)}else{S(-.079,.198,-.075,.593,.325,.581,10249805,"brick");for(let z=-1;z<=1;z++)S(-.078+.198*z,.403,-.075,.211,.039,.604,7504008,"roof",.33),S(.004+.198*z,.384,-.075,.022,.088,.576,10401732,"glass"),S(-.078+.198*z,.162,.221,.146,.229,.019,3425610);for(let z of[-1,1]){S(.326,.282,z*.163,.194,.496,.194,12764865,"pole");for(let V of[.106,.461,.535])S(.326,V,z*.163,.201,.023,.201,3425610,"pole")}p&&O(-.08,.469,-.088),D=.535}return n.set(i(_,m),D),!0}}function Bp(s,e,t,n){let i=new mt,r=new Te,o=t.clone();o.customProgramCacheKey=()=>"active-site",o.onBeforeCompile=(h,v)=>{t.onBeforeCompile(h,v),h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 corners=fract(maruPos.xz+.5)-.5;
      float d=min(length(corners-vec2(.427,-.375)),length(corners+vec2(.427,-.375)));
      totalEmissiveRadiance+=vec3(.52,.312,.11)*maruEvening*diffuseColor.rgb/(1.+5.*d+8.*abs(.337-maruPos.y));
      #include <roughnessmap_fragment>`)};let a=0,c=null,l=0,u="",d=-1,f=16494893,p=5397347,g=15789538,_=2831932;function m(h,v,b,x=!1){if(!h.length&&u==="")return;let w=h.map(M=>M.x+","+M.y+"-"+M.t+"-"+City.stage(M)+"-"+ +v.has(City.key(M.x,M.y))).join("|");if(!(!x&&w===u&&d===b)){if(w!==u||x){u=w;for(let M of h)n.set(City.key(M.x,M.y),M.t==="park"?.23:1.06)}if(d=b,!h.length){c&&(c.count=0);return}a<h.length&&(c&&(s.remove(c),c.dispose()),a=Math.max(4,h.length*2),c=new St(e,o,a*230),c.frustumCulled=!1,c.receiveShadow=c.castShadow=!0,c.instanceMatrix.setUsage(Xn),s.add(c)),l=0;for(let M of h){let T=City.key(M.x,M.y),C=City.stage(M),A=v.has(T),y=M.t==="park",S=M.build,E=S*1.3+City.hash(M.x,M.y)*4,R=(U,L,O,D,z,V,j,q=0,te=0)=>{i.position.set(U+M.x,L,O+M.y),i.rotation.set(0,te,q,"YXZ"),i.scale.set(D,z,V),i.updateMatrix(),c.setMatrixAt(l,i.matrix),c.setColorAt(l++,r.set(j))};R(0,.002,0,.974,.035,.974,y?8556626:10582608);for(let U of[-1,1]){R(U*.464,.061,0,.016,.096,.93,4809068),R(0,.068,U*.464,.93,.1,.016,14868431);for(let L=-4;L<=4;L++)R(L*.102,.068,U*.475,.048,.09,.01,A?13986337:12468282,-.27);R(.31*U,.048,0,.057,.05,.65,11116951),R(0,.048,U*.31,.61,.05,.057,11971488)}for(let U=0;U<3;U++)R(.3,.048+U*.043,.37,.2,.039,.073,10770225);for(let U of[-1,1]){let L=.173*Math.sin(E*.66+U*1.8)-.063,O=U*.406;for(let D of[-1,1])R(L+.012*D,.061,O,.013,.049,.019,_,D*.42*Math.cos(E*5)),R(L+.029*D,.112,O,.013,.045,.022,p,-D*.43*Math.cos(E*5));R(L,.109,O,.044,.052,.031,A?15429923:p),R(L,.106,O,.046,.01,.033,16773032),R(L,.148,O,.029,.031,.029,13208417),R(L,.168,O,.04,.017,.038,U>0?g:f),R(L,.162,O,.046,.007,.041,U>0?g:f),R(U*.427,.187,-U*.375,.014,.312,.014,p),R(U*.427,.337,-U*.375,.069,.043,.044,_),R(U*.427,.337,-U*.349,.062,.034,.013,A?16772254:13058861)}for(let U=0;U<3;U++){R(.303,.047+U*.034,-.383,.218,.031,.086,12039075);for(let L of[-1,1])R(.303+L*.067,.049+U*.034,-.383,.009,.033,.09,_)}if(y)for(let U=-1;U<=1;U++)R(U*.184,.044,-.1,.11,.07,.43,7884850),C&&R(U*.184,.143,-.1,.028,.168,.028,6310196),C===2&&R(U*.184,.22,-.1,.17,.17,.17,4749639);else{let U=M.t==="home"?2:3;if(C){for(let ie=0;ie<U;ie++){let W=Math.min(1,(S/City.durations[M.t]-.25)/.42*U-ie);if(W<=0)break;let G=.074+ie*.184;R(0,G,0,.66,.027,.61,11381929);for(let J of[-.29,0,.29])for(let de of[-.274,.274])R(J,G+.008+.09*W,de,.032,.18*W,.032,p);if(W<.9)break;R(0,G+.17,0,.666,.027,.604,12763322);for(let J of[-1,1])R(J*.293,G+.09,0,.012,.012,.567,p,0,0);if(C===2&&ie<.25+U*(S/City.durations[M.t]-.67)/.33){R(0,G+.087,0,.577,.148,.533,M.t==="home"?12683876:4941685);for(let J=-1;J<=1;J++)R(J*.185,G+.092,.269,.142,.096,.015,3163218);for(let J of[-1,1])R(J*.311,G+.097,0,.017,.073,.565,3246214)}}let K=Math.min(U+1,1+Math.ceil(U*(S/City.durations[M.t]-.25)/.42));for(let ie=-2;ie<=2;ie++)R(ie*.166,.044+.074*K,.334,.011,.148*K,.012,14343896);for(let ie=0;ie<K;ie++){R(0,.166+ie*.148,.334,.69,.012,.049,15386505);for(let W of[-1,1])R(W*.166,.102+ie*.148,.338,.36,.009,.009,g,(ie%2?-1:1)*W*.41)}}else{for(let ie=-3;ie<=3;ie++)R(ie*.087,.058,0,.009,.009,.55,p),R(0,.069,ie*.087,.55,.009,.009,p);R(-.09,.117,.07,.238,.08,.158,f),R(-.115,.19,.07,.123,.086,.138,_);for(let ie of[-1,1])R(-.09,.067,.07+ie*.072,.276,.066,.048,_);let K=.68+.3*Math.sin(E*1.75);R(.103*Math.cos(K)+.02,.15+.103*Math.sin(K),.07,.227,.037,.026,f,K),R(.02+.21*Math.cos(K),.06+.21*Math.sin(K),.07,.028,.208,.025,f,-.1),R(.044+.21*Math.cos(K),.052+.21*Math.sin(K),.07,.078,.057,.081,p)}let L=-.38,O=-.352;for(let K of[-1,1])R(L+.032*K,.522,O,.017,1.014,.055,f);for(let K=0;K<12;K++)R(L,.078+.077*K,O+.024,.103,.013,.014,f,K%2?.905:-.905);R(L,1.015,O,.136,.082,.098,_);let D=.79+.49*Math.sin(E*.55),z=Math.cos(D),V=Math.sin(D),j=(K,ie,W,G,J,de,pe=0)=>R(L+z*K,ie,O+V*K,W,G,J,de,pe,-D);j(.281,1.067,1.012,.032,.059,f),j(.275,1.123,.987,.014,.019,f);for(let K=0;K<14;K++)j(-.186+K*.071,1.095,.092,.012,.026,f,K%2?.66:-.66);j(-.16,1.01,.124,.1,.112,p),j(.072,1.017,.098,.078,.108,g);let q=.486+.153*Math.sin(E*.74),te=.103+(.5+.5*Math.sin(E*1.27))*(C?.206:.577);j(q,1.044,.074,.034,.058,_),j(q,1.028-te*.5,.008,te,.008,_),j(q,1.02-te,.024,.043,.024,f),j(q,.98-te,.134,.044,.09,10642745)}R(0,.138,.461,.787,.049,.024,_);let P=.757*Math.max(.012,S/City.durations[M.t]);R(-.38+P/2,.138,.477,P,.03,.011,A?f:13912634)}c.count=l,c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}}return m}var Bn=.13386880856760375,k_=.21*Bn;function zp({shape:s,pole:e,shadow:t,tree:n,heightMap:i,key:r,mobile:o}){return function(f,p,g,_){let{x:m,y:h,t:v,v:b}=f,x=City.tier(f),w=v==="home",M=p===3,T=N=>City.hash(m,h,N),C=(N,le)=>le[Math.floor(T(N)*le.length)],A=T(3201);if(A>.86)return _(f,p);let y=(w?["slab","wings","round"]:["curtain","frame","stack"])[Math.floor(A/.86*3)],S=(w?[0,4,9,15,21,28]:[0,6,12,17,23,30])[x]+b%3+(M?w?3:5:0),E=Math.max(4,Math.round(S*.154/Bn)),R=N=>k_+N*Bn,P=E*Bn,U=[[0,1],[1,0],[0,-1],[-1,0]],L=U.findIndex(([N,le])=>g[r(m+N,h+le)]?.t==="road");L<0&&(L=U.findIndex(([N,le])=>g[r(m+2*N,h+2*le)]?.t==="road")),L=Math.max(0,L);let O=L*Math.PI/2,D=Math.round(Math.cos(O)),z=Math.round(Math.sin(O)),V=(N,le)=>[m+N*D+le*z,h+le*D-N*z];function j(N,le,xe,Z,X,ae,ee,ue,ce=0){let[Se,B]=V(le,Z);s(N,Se,xe,B,L%2?ee:X,ae,L%2?X:ee,ue,0,ce)}let q=(N,le,xe,Z,X,ae,ee)=>j("box",N,le,xe,Z,X,ae,ee),te=(N,le,xe,Z,X,ae,ee)=>j("glass",N,le,xe,Z,X,ae,ee),K=(N,le,xe,Z,X,ae,ee=16767392)=>j("lamp",N,le,xe,Z,X,ae,ee),ie=(N,le,xe,Z,X,ae)=>j("pole",N,le,xe,Z,X,Z,ae),W=(N,le,xe,Z,X,ae,ee=8100440)=>j("shrub",N,le,xe,Z,X,ae,ee),G=(N,le,xe,Z=.03)=>{let[X,ae]=V(N,le);n(X,ae,xe,Z)};function J(N,le,xe,Z,X,ae=0){j("slab",N,le+.006,xe,Z-.02,.012,X-.02,C(81,[10132631,8884361,9407363]));for(let ce of[-1,1])q(N+ce*(Z*.5-.008),le+.024,xe,.016,.05,X,15526627),q(N,le+.024,xe+ce*(X*.5-.008),Z,.05,.016,15526627);let ee=Z*.34,ue=X*.4;if(q(N-Z*.14,le+.062,xe-X*.1,ee,.115,ue,13092543),q(N-Z*.14,le+.124,xe-X*.1,ee+.022,.012,ue+.022,6121580),!o)for(let ce=0;ce<3;ce++)ie(N+Z*(.13+.11*ce),le+.043,xe-X*.24,.06,.062,11909815),ie(N+Z*(.13+.11*ce),le+.076,xe-X*.24,.046,.006,2897467);if(ae===1){j("earthy",N+Z*.2,le+.018,xe+X*.17,Z*.42,.014,X*.44,8297052);for(let ce=0;ce<(o?2:4);ce++)W(N+Z*(.05+.1*ce),le+.045,xe+X*(.09+.16*(ce%2)),.085,.085,.085)}else if(ae===2)for(let ce of[-1,0,1])j("glass",N+Z*(.18+0*ce),le+.05,xe+X*(.17+.105*ce),Z*.42,.012,X*.085,1585484);else o||q(N+Z*.19,le+.035,xe+X*.2,Z*.31,.048,.052,11383471)}function de(N,le,xe,Z,X){if(x<4)return;let ae=x===5?16762995:11134719;for(let ee of[-1,1])K(N,le+.045,xe+ee*(X*.5+.004),Z,.009,.006,ae),K(N+ee*(Z*.5+.004),le+.045,xe,.006,.009,X,ae);if(x===5){e(...(ce=>[ce[0],le+.33,ce[1]])(V(N,xe)),.016,.42,11186611);let[ee,ue]=V(N,xe);s("lamp",ee,le+.55,ue,.022,.026,.022,16732224)}}function pe(N=12170150){if(j("slab",0,.006,0,.985,.042,.985,N),t(m,h,1.32,1.28,.031),!o)for(let le of[-1,1])for(let xe=0;xe<3;xe++)W(le*.445,.05,-.27+.16*xe,.085,.075,.13)}function we(N,le,xe){te(0,.12,le*.5+.004,N*.62,.17,.012,5928064),q(0,.213,le*.5+.055,N*.7,.016,.13,xe),K(0,.203,le*.5+.05,N*.56,.004,.07);for(let Z of[-1,1])ie(Z*N*.32,.115,le*.5+.108,.014,.18,6121580);j("slab",0,.03,le*.5+.12,.17,.008,.2,14209732)}let Qe=P;if(y==="slab"){pe();let N=C(11,[15723748,15327699,15001574]),le=C(12,[10377795,4154997,7174741,12618309,5724268]),xe=x>=3?[[-.02,-.225,1],[.02,.205,Math.max(.62,1-.09*(1+b%3))]]:[[0,-.03,1]];for(let[Z,X,ae]of xe){let ee=Math.max(4,Math.round(E*ae)),ue=ee*Bn,ce=.86,Se=.262;q(Z,ue*.5+.02,X,ce,ue,Se,N);for(let B of[-1,1])q(Z+B*(ce*.5+.004),ue*.5+.02,X+.035,.01,ue-.03,Se*.36,le),o||q(Z+B*(ce*.5+.003),ue-.12,X-.075,.012,.1,.055,le);q(Z,ue*.5+.06,X-Se*.5-.028,.125,ue+.09,.07,14210250),te(Z,ue*.5+.02,X-Se*.5-.066,.055,ue-.1,.012,7310233);for(let B of[-1,1]){te(Z+B*.213,ue*.5+.05,X+Se*.5+.003,.375,ue-.09,.016,9348783),te(Z+B*.235,ue*.5+.05,X-Se*.5-.003,.27,ue-.1,.014,8032411);for(let I=1;I<ee;I++){let H=R(I)+.004;q(Z+B*.213,H,X+Se*.5+.034,.39,.013,.072,N),j("box",Z+B*.213,H+.03,X+Se*.5+.068,.385,.045,.005,I%5===b%5?le:12438475),(!o||I%2)&&q(Z+B*.235,H,X-Se*.5-.012,.28,.02,.016,N)}for(let I of[-1,0,1])q(Z+B*.213+I*.19,ue*.5+.03,X+Se*.5+.03,.013,ue-.02,.074,N)}J(Z,ue+.02,X,ce,Se,X<0?2:0),ee===E&&(Qe=ue+.17,de(Z,ue+.02,X,ce,Se))}if(xe.length===1){j("earthy",0,.031,.33,.8,.012,.2,8297052);for(let Z of[-1,1])G(Z*.3,.34,.24)}else G(-.41,-.005,.2),G(.41,-.005,.2)}else if(y==="wings"){pe(11643549);let N=C(21,[15128771,14538187,13481887,15328732]),le=C(22,[8217680,5069408,9208436]);te(0,P*.5+.03,0,.4,P+.04,.4,7178132),[[0,.225,1],[.225,0,.93],[0,-.225,.985],[-.225,0,.87]].forEach(([Z,X,ae],ee)=>{let ue=Math.max(4,Math.round(E*ae)),ce=ue*Bn,Se=ee%2?.27:.37,B=ee%2?.37:.27;q(Z,ce*.5+.02,X,Se,ce,B,N);let I=ee%2?Math.sign(Z):Math.sign(X);for(let H of[-1,1])ee%2?(te(Z+I*(Se*.5+.002),ce*.5+.05,H*.105,.012,ce-.1,.105,9150633),te(Z+.02*I,ce*.5+.05,H*(B*.5+.002),.14,ce-.1,.012,9150633)):(te(H*.105,ce*.5+.05,X+I*(B*.5+.002),.105,ce-.1,.012,9150633),te(H*(Se*.5+.002),ce*.5+.05,X+.02*I,.012,ce-.1,.14,9150633));for(let H=1;H<ue;H++){let Y=R(H)+.004;ee%2?(q(Z+I*(Se*.5+.022),Y,0,.058,.013,.33,15526627),o||q(Z+I*(Se*.5+.048),Y+.028,0,.005,.044,.32,le)):(q(0,Y,X+I*(B*.5+.022),.33,.013,.058,15526627),o||q(0,Y+.028,X+I*(B*.5+.048),.32,.044,.005,le)),!o&&H%3===0&&q(Z,Y,X,Se+.012,.014,B+.012,le)}if(q(Z,ce+.028,X,Se+.03,.026,B+.03,le),ee!==0)for(let H of[-1,1])W(Z+(ee%2?0:H*.09),ce+.07,X+(ee%2?H*.09:0),.12,.08,.12)}),J(0,P+.045,0,.4,.42,0),de(0,P+.045,0,.4,.42),Qe=P+.19;for(let Z of[-1,1])for(let X of[-1,1])G(Z*.375,X*.375,.24+.07*T(30+Z*2+X));we(.36,.72,9859151)}else if(y==="round"){pe(12762288);let N=E,le=.335,xe=C(41,[15987178,15327958,14673638]),Z=C(42,[12160866,8032146,11038810]);j("drum",0,P*.5+.03,0,le*2,P-.02,le*2,8822954),ie(0,P*.5+.05,0,.2,P+.16,14012870);for(let X=1;X<=N;X++){let ae=R(X),ee=.5+.5*Math.sin(X*.52+b),ue=le*2+.1+.075*ee;j("disc",.012*Math.sin(X*.4),ae,.012*Math.cos(X*.4),ue,.02,ue,xe),j("rail",.012*Math.sin(X*.4),ae+.03,.012*Math.cos(X*.4),ue-.012,.042,ue-.012,X%6===0?Z:11059139)}if(!o)for(let X=0;X<8;X++){let ae=X*Math.PI/4+.39;ie((le+.012)*Math.cos(ae),P*.5+.03,(le+.012)*Math.sin(ae),.02,P,xe)}j("disc",0,P+.036,0,.72,.03,.72,xe),ie(0,P+.1,0,.34,.13,13223871),ie(0,P+.17,0,.38,.014,6121580);for(let X=0;X<(o?3:6);X++){let ae=X*1.047;W(.27*Math.cos(ae),P+.08,.27*Math.sin(ae),.12,.09,.12)}x>=4&&j("ring",0,P+.055,0,.735,.01,.735,x===5?16762995:11134719),Qe=P+.18,we(.42,.68,Z);for(let X of[-1,1])for(let ae of[-1,1])G(X*.39,ae*.39,.23+.09*T(50+X*2+ae))}else if(y==="curtain"){pe(10330269);let N=C(61,[2576227,3096914,2250330,4871513]),le=C(62,[13620952,10135210,12887159]),xe=Math.round(E*.34)*Bn,Z=.66,X=.6;te(-.04,P*.5+.02,0,Z-.08,P,X,N),te(.105,(P-xe)*.5+.02,0,.45,P-xe,X-.075,N);for(let ee=1;ee<E;ee++)ee%(o?4:2)===0&&(q(-.04,R(ee),0,Z-.068,.009,X+.012,7109505),ee*Bn<P-xe&&q(.105,R(ee),0,.462,.009,X-.063,7109505));let ae=o?4:7;for(let ee=0;ee<ae;ee++){let ue=ee/(ae-1)-.5;for(let ce of[-1,1])q(-.04+ue*(Z-.08),P*.5+.035,ce*(X*.5+.012),.009,P+.07,.026,le);ee<ae-1&&q(-.04-(Z-.08)*.5-.012,P*.5+.035,(ue+.5/ae)*X,.026,P+.07,.009,le)}for(let ee=0;ee<5;ee++)te(-.27+ee*.115,P+.03+(.24-.044*ee)*.5,0,.113,.24-.044*ee,X-.03,N);if(q(-.04,P+.018,0,Z-.05,.02,X+.03,6121580),J(.21,P-xe+.022,0,.23,X-.1,1),de(-.04,P-.02,0,Z-.07,X),we(.6,X,9136716),Qe=P+.27,te(.03,.1,.03,.82,.15,.78,4150881),q(.03,.182,.03,.85,.018,.81,13224902),!o)for(let ee=0;ee<4;ee++)W(.38,.215,-.25+.17*ee,.09,.07,.12)}else if(y==="frame"){pe(11184031);let N=C(71,[15789800,15063753,12017727,13225420]),le=C(72,[7035464,5136489,4016978]),xe=Math.max(3,Math.round(E*.58)),Z=Math.max(xe+1,Math.round(E*.84));for(let[X,ae,ee,ue]of[[0,xe,.78,.7],[xe,Z,.62,.58],[Z,E,.46,.44]]){if(ae<=X)continue;let ce=X*Bn+.02,Se=(ae-X)*Bn,B=ce+Se*.5;te(0,B,0,ee,Se,ue,le);let I=Math.round(ee/.125),H=Math.round(ue/.125);for(let Y=0;Y<=I;Y++)for(let oe of[-1,1])q((Y/I-.5)*ee,B,oe*(ue*.5+.012),.026,Se,.034,N);for(let Y=0;Y<=H;Y++)for(let oe of[-1,1])q(oe*(ee*.5+.012),B,(Y/H-.5)*ue,.034,Se,.026,N);for(let Y=X+1;Y<=ae;Y++)(Y%2===0||Y===ae)&&q(0,R(Y),0,ee+.05,Y===ae?.034:.024,ue+.05,N);if(ae<E)for(let Y of[-1,1])for(let oe of o?[0]:[-1,0,1])W(oe*ee*.33,ce+Se+.055,Y*(ue*.5-.022),.15,.075,.06);else J(0,ce+Se+.015,0,ee,ue,b%2?2:0),de(0,ce+Se+.015,0,ee+.04,ue+.04)}we(.66,.73,8085062),Qe=P+.18}else{pe(11776168);let N=C(91,[3894136,3496046,5533818]),le=C(92,[15790316,14208958,5003357]),xe=Math.min(5,2+Math.floor(E/9)),Z=Math.floor(E/xe),X=0;for(let ae=0;ae<xe;ae++){let ee=ae===xe-1?E-Z*ae:Z,ue=(ee-.62)*Bn,ce=.7-.028*ae,Se=.62-.02*ae,B=.062*Math.sin(ae*2.2+b),I=.055*Math.cos(ae*2.6+b),H=X*Bn+.02;te(B,H+ue*.5,I,ce,ue,Se,ae%2?N:4614777),q(B,H+.008,I,ce+.05,.03,Se+.05,le),q(B,H+ue,I,ce+.05,.034,Se+.05,le);for(let Y of[-1,1])for(let oe of[-1,1])q(B+Y*(ce*.5+.012),H+ue*.5,I+oe*(Se*.5+.012),.028,ue,.028,le);for(let Y=1;Y<ee;Y++)q(B,R(X+Y),I,ce+.014,.012,Se+.014,7636620);if(!o)for(let Y=-2;Y<=2;Y++)for(let oe of[-1,1])q(B+Y*ce*.18,H+ue*.5,I+oe*(Se*.5+.004),.007,ue,.012,9280929);if(X+=ee,ae<xe-1){te(B,X*Bn-.02,I,ce*.66,.62*Bn,Se*.66,2635839);for(let Y of[-1,1])for(let oe of[-1,1])W(B+oe*ce*.36,H+ue+.05,I+Y*Se*.36,.13,.085,.12)}else J(B,H+ue+.016,I,ce,Se,1),de(B,H+ue+.016,I,ce+.05,Se+.05),Qe=H+ue+.17}we(.6,.7,9662543)}i.set(r(m,h),Qe)}}function kp({shape:s,block:e,pole:t,tree:n,shadow:i,heightMap:r,key:o,mobile:a}){function f(h,v,b,x=.46){e(h,v,b,x+.029,.023,.272,7174008);for(let w=0;w<4;w++)s("glass",h+x*(w-1.5)/4,v+.028,b,x*.232,.017,.259,1651793,-.1);for(let w of[-1,1])e(h+x*.4*w,v-.036,b,.018,.087,.168,7174008)}function p(h,v){let{x:b,y:x,t:w,v:M,l:T}=h,C=r.get(o(b,x));if(w==="home"&&T===1&&M%3!==0){let A=.34+M%2*.147;for(let y of[-1,1])e(b+y*.34,A+.029,x,.016,.024,.637,4805464),t(b+y*.335,A*.5+.035,x-.286,.012,A,4805464);e(b-.373,.087,x-.121,.102,.109,.182,12303283);for(let y=0;y<4;y++)e(b-.429,.06+y*.02,x-.121,.012,.006,.133,7174008);if(s("lamp",b+.081,.197,x+.296,.018,.031,.018,16764038),v&&M%2===0)for(let y=-1;y<=1;y++)s("glass",b+.161,A+.164,x+y*.151,.246,.018,.141,1587541,0,0,-.48)}else if(w==="shop"||w==="school"||w==="clinic"||w==="mill"){if(v&&!(w==="clinic"||w==="mill")){f(b+.067,C+(T>1?.279:.175),x+.041,.467);for(let A of[-1,1])t(b+.067+A*.193,C+(T>1?.13:.085),x+.041,.017,T>1?.26:.17,7174008)}if(w==="mill"&&v>=1)for(let A=-1;A<=1;A++)s("glass",b+.242*A,.575,x+.096,.208,.025,.359,2373719,0,0,.19);if(w==="shop")for(let A of[-1,1])e(b+.391,.084,x+A*.233,.076,.091,.118,7824985),s("rock",b+.391,.154,x+A*.233,.121,.115,.136,5863488)}}function g(h,v,b,x,w){if(b!==5&&b!==10)return;let M=b===10,T=(C,A,y,S,E,R,P,U)=>s(C,h+(M?S:A),y,v+(M?A:S),M?P:E,R,M?E:P,U);if(!w&&!a&&City.hash(h,v,12)>.52&&(!x||(h+v)%3!==0)){for(let C=0;C<3;C++){let A=-.155+.041*C;for(let y of[-1,1])T("box",A,.051,.433+y*.025,.005,.064,.005,9477274);T("box",A,.084,.433,.005,.005,.055,9477274)}T("box",.101,.05,.435,.042,.067,.04,3758413),T("box",.101,.085,.435,.046,.008,.044,7507577),T("box",.101,.073,.413,.023,.011,.005,2371638)}if(x){if(!w&&(h+v)%3===0){T("glass",0,.137,.454,.393,.191,.012,5868947);for(let C of[-1,1])T("box",C*.19,.14,.423,.016,.21,.065,7174008);T("box",0,.25,.397,.434,.022,.175,14738396),T("glass",0,.267,.397,.385,.012,.122,1853278),T("box",-.035,.083,.411,.227,.018,.055,11764822),T("box",.31,.103,.399,.053,.126,.052,7174008),T("lamp",.31,.151,.399,.054,.021,.054,6811391)}if(x===3)for(let C of[-1,1]){for(let A=-2;A<=2;A++)T("lamp",A*.2,.0185,C*.243,.05,.0016,.003,14478574);w||T("lamp",0,.0425,C*.287,.986,.0015,.0018,13887208)}}}function _(h,v){let{x:b,y:x,t:w,v:M}=h,T=City.tier(h),C=w==="home",A=v===3,y=(C?[0,4,9,15,21,28]:[0,6,12,17,23,30])[T]+M%3+(A?C?3:5:0),S=[3560807,4417141,2377562,3498082][M%4],E=C?15130579:A?13163225:13025713;s("slab",b,.009,x,.971,.041,.971,11512216),i(b,x,1.33,1.27,.033);for(let D of[-1,1]){n(b+D*.379,x+.379,.3);for(let z=-1;z<=1;z++)s("shrub",b+.375*D,.075,x-.036+z*.16,.1,.1,.19,7179349)}let R=.74,P=.684,U=0,L=.154;for(let D=0;D<y;D++){let z=.117+L*D,V=D===3||D===8||D===14||D===19;V&&(R-=.077,P-=.072,U+=(M%2?1:-1)*.019);let j=b+U;if(s("glass",j,z,x,R,.147,P,S),e(j,z+.071,x,R+.055,.024,P+.053,E),D===0||V){e(j,z-.068,x,R+.144,.029,P+.166,E);for(let q of[-1,1])for(let te=-1;te<=1;te++)s("shrub",j+R*.33*te,z-.01,x+q*(P*.5+.042),R*.4,.09,.08,7639119)}C&&D%2===1&&e(j,z-.035,x+P/2+.037,R*.841,.036,.046,7575700);for(let q of[-1,1]){e(j+q*(R/2+.007),z,x,.026,.154,P*.2,C?11764822:7174008);for(let te of[-1,1])e(j+te*R*.452,z,x+q*P*.5,.023,.154,.025,E),A&&!C&&s("lamp",j+te*R*.422,z,x+q*(P*.5+.009),.011,.151,.012,6811391);A&&(V||D===y-1)&&(s("lamp",j,z+.051,x+q*(P*.5+.024),R+.039,.015,.009,6811391),s("lamp",j+q*(R*.5+.023),z+.051,x,.012,.015,P+.035,6811391))}}let O=.035+y*L;if(e(b+U,O+.048,x,R*.74,.092,P*.617,7174008),T>=4){let D=T===5?14136430:7528399;for(let z of[.017,.072])s("lamp",b+U,O+z,x,R+.054,.015,P+.04,D);if(T===5)for(let z of[-1,1])e(b+U+z*R*.42,O+.108,x,.025,.21,P*.8,D)}if(A&&!C){for(let D=0;D<3;D++){let z=R*(.67-D*.155);s("glass",b+U,O+.138+D*.106,x,z,.099,z,3498874),e(b+U,O+.191+D*.106,x,z+.025,.018,z+.025,14738396)}t(b+U,O+.535,x,.016,.276,7174008),s("lamp",b+U,O+.679,x,.027,.035,.027,16737864),O+=.67}else f(b+U,O+.154,x,R*.68),O+=.18;r.set(o(b,x),O)}let m=zp({shape:s,pole:t,shadow:i,tree:n,heightMap:r,key:o,mobile:a});return{upgrade:p,boulevard:g,tower:(h,v,b)=>m(h,v,b,_)}}function Vp(s){let e=new Ft,t=new $e({color:15856876,roughness:.38,metalness:.37}),n=new $e({color:1523793,metalness:.49,roughness:.18}),i=new yt({color:7599855}),r=(c,l,u,d,f,p,g,_)=>{let m=new ut(c,l);return m.position.set(u,d,f),m.scale.set(p,g,_),e.add(m),m},o=new Cn(.5,24,12),a=new bn(.093,.017,6,24);r(o,t,0,0,0,.731,.167,.227),r(o,n,.033,.032,0,.644,.138,.215);for(let c of[-1,1]){r(o,t,.042,-.019,.147*c,.231,.036,.332).rotation.y=c*.35;for(let l of[-1,1])r(a,t,l*.19,-.018,.205*c,1,1,1).rotation.x=Math.PI/2,r(a,i,l*.19,-.032,.205*c,.93,.93,.43).rotation.x=Math.PI/2;r(o,t,-.251,.071,.058*c,.115,.169,.021).rotation.z=.51}return s.add(e),e.visible=!1,(c,l)=>{if(e.visible=c===3,!e.visible)return;let u=l*.135+.8;e.position.set(3+6.45*Math.cos(u),4.28+.132*Math.sin(2*u),-1+4.85*Math.sin(u)),e.rotation.set(.082,-Math.atan2(4.85*Math.cos(u),-6.45*Math.sin(u)),.038,"YXZ")}}function Hp({shape:s,shadow:e,tree:t,heightMap:n,key:i,mobile:r}){let{PI:o,sin:a,cos:c}=Math,l=new $e({color:15856624,roughness:.38,metalness:.35}),u=new $e({color:16249834,roughness:.44,metalness:.04,side:wt}),d=new $e({color:12576490,roughness:.07,metalness:.25,transparent:!0,opacity:.27,side:wt,depthWrite:!1,envMapIntensity:1.8}),f=new yt({color:16777215}),p=new yt({color:16777215}),g=new $e({color:16777215,roughness:.3,metalness:.2}),_=new ln,m=new Wt(.5,.5,1,14),h=new ks(.5,2),v=new bn(.62,.011,6,r?48:84),b=new bn(.602,.006,5,r?48:84),x=new Cn(.455,r?24:40,r?10:18,0,o*2,0,o/2);function w(Z,X){let ae=new Vt(1,1,10,14),ee=ae.attributes.position;for(let ue=0;ue<ee.count;ue++){let ce=ee.getX(ue)+.5,Se=ee.getY(ue)+.5,B=X*Math.pow(1-Se,.72);ee.setXYZ(ue,ce*B,Se*Z,.17*X*a(o*ce)*a(o*(.12+Se*.8)))}return ae.computeVertexNormals(),ae}let M=[w(1.32,.62),w(1.02,.5),w(.74,.4)],T=new st,C=new cn,A=new yn;function y(Z){return Qs(Z.map(([X,ae,ee,ue,ce=1,Se=1,B=1,I=0,H=0,Y=0,oe])=>{let re=X.index?X.toNonIndexed():X.clone();if(re.deleteAttribute("uv"),re.applyMatrix4(T.compose(new k(ae,ee,ue),C.setFromEuler(A.set(I,H,Y)),new k(ce,Se,B))),oe!==void 0){let Ce=new Te(oe),ye=re.attributes.position.count,ze=new Float32Array(ye*3);for(let ge=0;ge<ye;ge++)ze.set([Ce.r,Ce.g,Ce.b],ge*3);re.setAttribute("color",new Tt(ze,3))}return re}))}let S=new $e({vertexColors:!0,roughness:.88}),E=r?12:18,R=[14966604,15970623,3646373,16052454,5210052,15306670],P=[];for(let Z of[-1,1])P.push([v,0,0,Z*.062]);for(let Z=0;Z<E;Z++){let X=2*o*Z/E;for(let ae of[-1,1])P.push([m,.31*c(X),.31*a(X),ae*.055,.006,.62,.006,0,0,X-o/2]);P.push([m,.62*c(X),.62*a(X),0,.01,.13,.01,o/2])}let U=y(P),L=y([-1,1].map(Z=>[b,0,0,Z*.066])),O=y([-1,1].flatMap(Z=>[...[-1,1].map(X=>[m,X*.17,.48,Z*.15,.032,1.003,.032,0,0,X*.355]),[_,0,.08,Z*.15,.44,.05,.05]]).concat([[m,0,.96,0,.085,.36,.085,o/2]])),D=r?8:14,z=y([...Array.from({length:D},(Z,X)=>[new bn(.458,.0048,4,18,o/2),0,.14,0,1,1.18,1,0,2*o*X/D,0]),...[[.18,.426],[.33,.316]].map(([Z,X])=>[new bn(X,.0045,4,36),0,.14+Z*1.18,0,1,1,1,o/2]),[m,0,.7,0,.04,.05,.04]]),V=[];for(let Z=0,X=r?30:78;Z<X;Z++){let ae=Z*2.4,ee=.4*Math.sqrt((Z+.5)/X),ue=.03+(Z%5===0?.24:.1)*(1-ee*1.5)*(.6+.7*City.hash(Z,3,71)),ce=.045+.05*City.hash(Z,5,72);V.push([h,ee*c(ae),.15+ue,ee*a(ae),ce,ce*.8,ce,Z,ae,0,Z%4===1?[15306670,15904846,16051424,13201328][(Z>>2)%4]:[4160830,6068810,7843413,3107651][Z%4]]),Z%5===0&&V.push([m,ee*c(ae),.14+ue*.5,ee*a(ae),.008,ue,.008,0,0,0,7032631])}let j=y(V),q=[2068371,2794404,15920608,15249482,14182218].map(Z=>new Te(Z)),te=new Te(15328730),K=new Te(4677995),ie=r?40:72,W=(()=>{let Z=r?6:10,X=[[.462,.05],[.47,.09],[.486,.178],[.466,.19]];for(let ce=0;ce<Z;ce++){let Se=.46-.205*ce/Z,B=.182-.108*ce/Z;X.push([Se,B],[Se-.205/Z,B])}X.push([.255,.06]);let ae=new Fr(X.map(([ce,Se])=>new He(ce,Se)),ie).toNonIndexed(),ee=ae.attributes.position,ue=[];ae.computeVertexNormals();for(let ce=0;ce<ee.count;ce+=6){let Se=0,B=0;for(let ye=0;ye<6;ye++)Se+=Math.hypot(ee.getX(ce+ye),ee.getZ(ce+ye))/6,B+=ee.getY(ce+ye)/6;let I=Math.atan2(ee.getZ(ce),ee.getX(ce)),H=Math.floor((I+o)*ie/o/2),Y=Se<.458&&B>.07,oe=H%(ie/8)===0,re=City.hash(H,Math.round(B*90),73),Ce=Y?oe?te:q[re>.88?4:re>.76?3:re>.6?2:re>.3?1:0]:Se>.44&&B>.075&&B<.18&&H%4?K:te;for(let ye=0;ye<6;ye++)ue.push(Ce.r,Ce.g,Ce.b)}return ae.setAttribute("color",new tt(ue,3)),ae})(),G=new Fr([[.392,.236],[.396,.243],[.45,.25],[.502,.226],[.5,.219],[.45,.241],[.392,.236]].map(([Z,X])=>new He(Z,X)),ie),J=y(Array.from({length:r?14:24},(Z,X,ae=r?14:24)=>{let ee=2*o*X/ae;return[m,.487*c(ee),.135,.487*a(ee),.009,.19,.009]})),de=new bn(.393,.004,5,ie),pe=(()=>{let Z=[],X=(ae,ee,ue,ce)=>Z.push([_,ae,.071,ee,ue,.002,ce,0,0,0,15988204]);Z.push([m,0,.061,0,.6,.012,.6,0,0,0,3897919]);for(let ae=0;ae<8;ae++)Z.push([_,-.1925+ae*.055,.066,0,.055,.008,.29,0,0,0,ae%2?5217352:6271061]);for(let ae of[-1,1]){X(0,ae*.13,.4,.004),X(ae*.2,0,.004,.264),X(ae*.145,0,.004,.13);for(let ee of[-1,1])X(ae*.172,ee*.065,.056,.004);for(let ee of[-1,1])Z.push([_,ae*.203,.086,ee*.02,.004,.03,.004,0,0,0,16777215]);Z.push([_,ae*.203,.101,0,.004,.004,.044,0,0,0,16777215])}X(0,0,.004,.264);for(let ae=0;ae<20;ae++){let ee=2*o*ae/20;Z.push([_,.04*c(ee),.071,.04*a(ee),.004,.002,.014,0,-ee,0,15988204])}if(!r)for(let ae=0;ae<22;ae++)Z.push([_,(City.hash(ae,1,74)-.5)*.34,.083,(City.hash(ae,2,74)-.5)*.22,.007,.024,.007,0,0,0,ae%2?14833482:16250866]);return y(Z)})(),we=new $e({vertexColors:!0,roughness:.8,side:wt,emissive:16771528,emissiveIntensity:0}),Qe=new $e({vertexColors:!0,roughness:.92,emissive:6068818,emissiveIntensity:0}),N=[],le=(Z,X,ae,ee,ue,ce,Se=1,B=1,I=1,H=0,Y=0,oe=0)=>{let re=new ut(X,ae);return re.position.set(ee,ue,ce),re.scale.set(Se,B,I),re.rotation.set(H,Y,oe),re.castShadow=ae!==d&&ae!==f&&ae!==p,re.receiveShadow=!0,Z.add(re),re};function xe(Z,X,ae){let{x:ee,y:ue}=Z,ce=new Ft;ce.position.set(ee,0,ue);let Se=[[0,1],[1,0],[0,-1],[-1,0]].findIndex(([Y,oe])=>ae[i(ee+Y,ue+oe)]?.t==="road"),B=Math.max(0,Se)*o/2;ce.rotation.y=B,X.add(ce),s("slab",ee,.008,ue,.985,.045,.985,13222837),e(ee,ue,1.25,1.25,.034);for(let Y of[-1,1])for(let oe of[-1,1])Z.m33!=="stadium"&&(Z.m33!=="tower"||Y*oe>0)&&t(ee+Y*.41,ue+oe*.41,.2,.03),s("lamp",ee+Y*.33,.1,ue+oe*.43,.014,.03,.014,16768166),s("pole",ee+Y*.33,.06,ue+oe*.43,.008,.08,.008,4871772);let I=1;if(Z.m33==="forum"){for(let Y=0;Y<3;Y++)H("slab",0,.05+Y*.024,0,.89-.065*Y,.026,.87-.065*Y,15656142);H("box",0,.274,-.04,.67,.335,.55,4351089);for(let Y=-3;Y<=3;Y++)H("pole",Y*.113,.269,.295,.032,.345,.032,16772031),H("lamp",Y*.1,.274,.238,.062,.195,.009,16764037);for(let Y=-2;Y<=2;Y++)for(let oe of[-1,1])H("pole",oe*.357,.264,Y*.118-.04,.032,.342,.032,16772572);H("slab",0,.443,0,.79,.044,.72,15658211),H("slab",0,.475,0,.735,.025,.663,12887411),H("drum",0,.535,0,.486,.115,.486,6651272);for(let Y=0;Y<10;Y++)H("disc",0,.6+Y*.022,0,Math.sqrt(1-(Y/10)**2)*.52,.024,Math.sqrt(1-(Y/10)**2)*.52,4689544);H("ring",0,.596,0,.53,.012,.53,16766349),H("pole",0,.914,0,.012,.242,.012,14400102),H("box",.067,.99,0,.13,.085,.009,1407340),H("lamp",0,1.044,0,.027,.027,.027,16763756),I=1.07}else if(Z.m33==="wheel"){let oe=new Ft;le(ce,O,l,0,0,0),oe.position.y=.96,ce.add(oe),le(oe,U,l,0,0,0),le(oe,L,f,0,0,0);let re=new St(h,g,E);re.castShadow=!0,re.frustumCulled=!1,oe.add(re);for(let Ce=0;Ce<E;Ce++)re.setColorAt(Ce,new Te(R[Ce%6]));N.push({wheel:oe,pods:re}),H("box",0,.075,.36,.34,.1,.13,15986144),H("lamp",0,.135,.36,.3,.012,.1,16767392),I=1.6}else if(Z.m33==="concert"){H("disc",0,.06,0,.86,.06,.86,12169376),H("disc",0,.1,-.02,.76,.03,.76,14604232),H("drum",0,.21,-.02,.66,.2,.66,7114136),H("disc",0,.325,-.02,.72,.035,.72,16052196);for(let Y=0;Y<(r?14:26);Y++){let oe=2*o*Y/(r?14:26);H("box",.345*c(oe),.21,-.02+.345*a(oe),.014,.2,.03,10513733,-oe)}H("ring",0,.35,-.02,.7,.008,.7,16767392),[[-.3,.33,-.13,0,.32],[-.12,.33,.02,1,.14],[.08,.33,.16,2,-.04]].forEach(([Y,oe,re,Ce,ye])=>{le(ce,M[Ce],u,Y,oe,re,1,1,1,0,ye,0),le(ce,m,l,Y,oe+[.69,.54,.4][Ce],re,.018,[1.42,1.1,.82][Ce],.018)}),I=1.7}else if(Z.m33==="stadium"){le(ce,W,we,0,0,0,1,1,.86),le(ce,pe,Qe,0,.004,0,.93,1,.93),le(ce,G,u,0,0,0,1,1,.86),le(ce,J,l,0,0,0,1,1,.86),le(ce,de,p,0,.235,0,1,.86,1,o/2),H("box",0,.1,.425,.2,.14,.07,2912120),H("lamp",0,.1,.462,.14,.07,.004,16767392),H("box",0,.178,.432,.26,.014,.09,15986661),H("box",-.41,.225,0,.016,.085,.16,1779760),H("lamp",-.4,.225,0,.004,.066,.142,11070719);for(let oe of[-1,1])for(let re of[-1,1])le(ce,m,l,oe*.42,.26,re*.39,.014,.48,.014,re*-.05,0,oe*.05),le(ce,_,l,oe*.41,.505,re*.377,.085,.05,.014,0,Math.atan2(-oe,-re),0),le(ce,_,p,oe*.404,.505,re*.37,.074,.04,.006,0,Math.atan2(-oe,-re),0);I=.55}else if(Z.m33==="tower"){let oe=r?10:16;H("disc",0,.07,0,.8,.09,.8,14276043),H("drum",0,.19,0,.58,.17,.58,6258056),H("disc",0,.285,0,.66,.03,.66,15921386),H("pole",0,5.4*.5,0,.11,5.4,.11,14672866);let re=Ce=>.105+.2*Math.pow(Math.abs(Ce-.62)/.62,1.7);for(let Ce of[-1,1])for(let ye=0;ye<oe;ye++)for(let ze=0;ze<8;ze++){let ge=ze/8,ve=(ze+1)/8,Ne=2*o*ye/oe+Ce*ge*2.1,Ke=2*o*ye/oe+Ce*ve*2.1,Ye=new k(re(ge)*c(Ne),.3+ge*(5.4-.6),re(ge)*a(Ne)),Ue=new k(re(ve)*c(Ke),.3+ve*(5.4-.6),re(ve)*a(Ke)),rt=Ye.clone().add(Ue).multiplyScalar(.5),$=Ue.clone().sub(Ye),Ae=$.length(),De=new yn().setFromQuaternion(new cn().setFromUnitVectors(new k(0,1,0),$.normalize()));s("pole",ee+rt.x,rt.y,ue+rt.z,.011,Ae,.011,15790831,De.x,De.y,De.z)}for(let Ce=1;Ce<6;Ce++)H("disc",0,.3+Ce*.78,0,.23,.012,.23,13028812);H("disc",0,5.4-.42,0,.5,.03,.5,16053230),H("drum",0,5.4-.32,0,.58,.17,.58,5534334),H("disc",0,5.4-.225,0,.68,.028,.68,16053230),H("drum",0,5.4-.14,0,.46,.13,.46,5534334),H("disc",0,5.4-.065,0,.52,.026,.52,16053230),H("ring",0,5.4-.25,0,.69,.012,.69,16762995),H("ring",0,5.4-.42,0,.51,.012,.51,10479359),H("pole",0,5.4+.4,0,.035,.9,.035,15264229),H("pole",0,5.4+.95,0,.014,.36,.014,14182988),H("lamp",0,5.4+1.14,0,.03,.035,.03,16732224),I=5.4+1.1}else H("disc",0,.055,0,.96,.05,.96,14209732),H("rail",0,.11,0,.925,.08,.925,15659242),H("ring",0,.155,0,.93,.008,.93,16769192),le(ce,x,d,0,.14,0,1,1.18,1).renderOrder=3,le(ce,z,l,0,0,0),le(ce,j,S,0,0,0),le(ce,h,p,0,.44,0,.045,.045,.045),H("box",0,.1,.47,.16,.12,.07,15855591),H("lamp",0,.1,.508,.07,.08,.004,16767392),I=.76;n.set(i(ee,ue),I);function H(Y,oe,re,Ce,ye,ze,ge,ve,Ne=0){let Ke=c(B),Ye=a(B);s(Y,ee+oe*Ke+Ce*Ye,re,ue+Ce*Ke-oe*Ye,ye,ze,ge,ve,0,B+Ne)}}return{place:xe,clear(){N=[]},step(Z,X){let ae=Z*.11;f.color.setHSL(Z*.021%1,.62,.62).multiplyScalar(.25+X*2.3),p.color.set(16767392).multiplyScalar(.3+2.4*X),we.emissiveIntensity=.1*X,Qe.emissiveIntensity=.75*X,d.opacity=.27+.1*X;for(let{wheel:ee,pods:ue}of N){ee.rotation.z=ae;for(let ce=0;ce<E;ce++){let Se=2*o*ce/E;T.compose(new k(.62*c(Se)-.075*a(ae),.62*a(Se)-.075*c(ae),0),C.setFromEuler(A.set(0,0,-ae)),new k(.085,.095,.085)),ue.setMatrixAt(ce,T)}ue.instanceMatrix.needsUpdate=!0}}}}function Gp({shape:s,block:e,pole:t,shadow:n,tree:i,rnd:r,heightMap:o,key:a}){let{PI:c,sin:l,cos:u,floor:d}=Math;function f(m,h,v){s("slab",m,0,h,.97,.03,.97,7769163);for(let b of[-1,1])e(m,.021,h,1.17,.018,.09,13483679,b*.785);for(let b=0;b<5;b++)i(m+u(b*1.256)*.357,h+l(b*1.256)*.355,.33+r()*.31);if(v===9)t(m,.07,h,.46,.115,13946294),t(m,.13,h,.392,.012,5224125),t(m,.18,h,.068,.18,14338467),t(m,.27,h,.18,.04,14997947);else for(let b of[-1,1])e(m+b*.16,.05,h,.05,.08,.25,11697222)}function p(m,h,v,b,x=!1){let w=4672333,M=12368302,T=14999764,C=(y,S,E,R,P,U,L,O)=>s(L===w?"asphalt":L===M?"slab":"box",m+(O?E:y),S,h+(O?y:E),O?U:R,P,O?R:U,L);s("asphalt",m,-.008,h,.55,.05,.55,w),b||s("slab",m,-.014,h,.99,.03,.99,8621413);let A=v.toString(2).split("1").length-1;for(let y=0;y<4;y++)if(v&1<<y){let S=y<2?1:-1,E=y%2;C(.37*S,.003,0,.27,.028,.55,w,E);for(let R of[-1,1])C(.393*S,.0175,.23*R,.218,.0013,.011,T,E),C(.39*S,.013,.318*R,.22,.052,.085,M,E);if(A>=3){C(.442*S,.0175,S*(E?1:-1)*.123,.021,.0013,.201,T,E);for(let R of[-1,1])C(.34*S,.041,.32*R,.074,.006,.042,14065988,E);for(let R=-3;R<=3;R++)C(.34*S,.0175,R*.057,.074,.0013,.027,T,E)}else{for(let R=0;R<3;R++)C((.085+R*.17)*S,.0175,0,.087,.0013,.009,15123043,E);for(let R of[-1,1])C(.14*S,.0175,R*.23,.278,.0013,.011,T,E),C(.135*S,.015,R*.316,.284,.045,.08,M,E)}}if(!b&&A>=3)for(let y of[-1,1])t(m+y*.303,.125,h+y*.3,.014,.225,4543329),e(m+y*.303,.25,h+y*.3,.04,.089,.038,2305332),e(m+y*.303,.3,h+y*.3,.056,.008,.063,2966083);if(!b&&A<=2){let y=v&2?1:0;if(v===5||v===10)for(let U of[-1,1]){C(0,.04,.344*U,.997,.004,.011,14724163,y),C(0,.034,.28*U,.996,.013,.011,9934738,y),C(-.207,.0175,.257*U,.086,.001,.028,2305587,y);for(let L=0;L<6;L++)C(-.243+L*.014,.018,.257*U,.005,.001,.026,9342344,y)}(m*3+h)%3===0&&t(m+(y?.115:0),.0178,h+(y?0:.115),.036,.0017,2698800);for(let U of[-1,1])C(.081,.037,U*.283,.057,.008,.019,4606025,y);let S=v&2?1:0,E=(m+h)%2===0?1:-1;if(!x)for(let U of[-1,1])i(m+(S?.414:.23*U),h+(S?.23*U:.414),.28+r()*.14);let R=m+(S?-.373:.05*E),P=h+(S?.05*E:-.373);t(R,.182,P,.009,.314,5464420),e(R+(S?.06:0),.343,P+(S?0:.06),S?.145:.021,.013,S?.021:.145,3622483),s("lamp",R+(S?.12:0),.337,P+(S?0:.12),S?.043:.017,.009,S?.017:.043,16771802);for(let U=0;U<3;U++){let L=-.36+.29*U;x||s("shrub",m+(S?.437:L),.05,h+(S?L:.437),S?.1:.17,.1,S?.17:.1,8231512)}}if(b){for(let y of[-1,1]){let S=v===10?1:0;C(0,.088,y*.333,1,.022,.018,11450292,S);for(let E=0;E<6;E++)C(-.47+E*.167,.067,y*.333,.011,.071,.011,5595237,S)}e(m,-.048,h,v===10?.68:1,.074,v===10?1:.68,6715009),e(m,-.163,h,.135,.26,.47,5400696)}}function g(m){let{x:h,y:v,t:b,v:x,l:w}=m,M=.55;if(s("slab",h,-.003,v,.98,.049,.98,12368560),s("slab",h,.025,v,.84,.014,.84,11053468),n(h,v,1.28,1.23,.034),b!=="wind"&&b!=="light")for(let T of[-1,1])n(h+.282*T,v,.49,.91,.035),n(h,v+.279*T,.91,.49,.035);if(b==="shop"&&x===4&&w===1){for(let T=0;T<3;T++){let C=.774-T*.083,A=.696-T*.048,y=.121+T*.16;s("glass",h-.018*T,y,v-.022*T,C,.15,A,5335156),e(h-.018*T,y+.071,v-.022*T,C+.092,.028,A+.107,14075824);for(let S=-6;S<=6;S++){let E=S*C/13;e(h+E-.018*T,y,v+A*.5+.014-.022*T,.012,.139,.04,10054467),e(h+C*.5+.015-.018*T,y,v+E*.84-.022*T,.039,.14,.012,11764818)}for(let S of[-1,1])e(h+S*.24,y+.096,v+A*.5+.023-.022*T,.14,.034,.047,6388290),e(h+C*.5+.02-.018*T,y+.096,v+S*.223,.052,.034,.174,5269048)}e(h-.136,.543,v-.03,.294,.107,.292,4740186);for(let T=-5;T<=5;T++)e(h+.11+T*.035,.639,v+.07,.015,.021,.32,10647109);for(let T of[-1,1])for(let C of[-1,1])t(h+.11+T*.17,.579,v+.07+C*.147,.014,.113,7625541);M=.65}else if(b==="hall")M=2.73;else if(b==="light"){t(h,.093,v,.428,.127,8947847);for(let T=0;T<36;T++)t(h,.156+T*.034,v,.354-T*.00445,.0346,d(T/9)%2?9714476:15789795);for(let T=0;T<5;T++){let C=T*1.44,A=.167-.02*T;e(h+A*l(C),.316+T*.214,v+A*u(C),.045,.097,.017,3226944,C),e(h+A*l(C),.266+T*.214,v+A*u(C),.061,.012,.034,10657426,C)}t(h,1.375,v,.247,.038,13422020),t(h,1.406,v,.34,.029,4541264),t(h,1.485,v,.17,.143,14921831);for(let T=0;T<16;T++){let C=c*T/8;t(h+.16*l(C),1.455,v+.16*u(C),.006,.085,3422529);let A=C+c/16;e(h+.16*l(A),1.498,v+.16*u(A),.067,.009,.009,3422529,A),T%2===0&&t(h+.087*l(C),1.505,v+.087*u(C),.014,.171,2568249)}t(h,1.586,v,.23,.029,3554885),s("pine",h,1.637,v,.254,.096,.254,9515287),t(h,1.719,v,.012,.116,4736840),e(h,.133,v+.168,.09,.167,.029,4341556),e(h,.058,v+.23,.118,.049,.134,11645353),s("brick",h-.29,.125,v-.203,.243,.213,.286,14602166);for(let T of[-1,1])s("roof",h-.29+T*.067,.266,v-.203,.166,.023,.332,10176821,0,0,-T*.43);s("glass",h-.29,.129,v-.054,.14,.082,.008,3626344),M=1.77}else if(b==="wind")t(h,.04,v,.32,.07,15264216),t(h,.745,v,.055,1.46,15461855),e(h,1.467,v,.115,.096,.213,15002600),M=1.54;else if(b==="mill"){s("brick",h,.26,v,.76,.46,.7,7890263);for(let T=-2;T<=2;T++)e(h+T*.135,.244,v+.357,.008,.384,.023,10132372),s("glass",h+.384,.31,v+T*.115,.018,.145,.099,4216671);for(let T=-1;T<=1;T++)s("roof",h+T*.244,.525,v,.256,.054,.74,11580852,0,0,.19),e(h+T*.244,.236,v+.36,.189,.254,.025,4477274);for(let T=0;T<2;T++)for(let C=0;C<5;C++)t(h+T*.18-.27,.596+C*.12,v-.237,.095,.12,C%2?12605506:15129534);M=1.12}else if(b==="home"&&w===1&&x%3!==0){let T=[15853519,13808018,15130313,15920607][x%4],C=[5796742,10050882,5465202,12280898,12417094][x%5],A=.34+x%2*.147;s(x%2?"brick":"box",h,A*.5+.03,v,.586,A,.54,T),e(h,.065,v,.605,.072,.555,9471609);for(let y=0;y<6;y++)e(h,A+.039+y*.023,v,.555-y*.091,.026,.536,T);e(h,A+.215,v,.037,.044,.667,C),e(h,.266,v+.323,.205,.028,.148,5523777),e(h,.057,v+.328,.231,.043,.104,10787980);for(let y of[-1,1]){s("roof",h+y*.168,A+.116,v,.386,.057,.645,C,0,0,-y*.48),e(h+y*.299,.244,v,.024,.14,.353,14933196);for(let S=-1;S<=1;S++)s("glass",h+y*.308,.244,v+S*.119,.018,.119,.098,3098703);e(h+y*.319,A+.047,v,.03,.036,.644,5133136);for(let S=0;S<=x%2;S++)e(h+y*.172,.21+S*.16,v+.28,.172,.112,.023,15591390),s("glass",h+y*.172,.21+S*.16,v+.294,.148,.088,.018,3098447),e(h+y*.172,.21+S*.16,v+.305,.01,.091,.01,14933972),e(h+y*.172,.155+S*.16,v+.299,.175,.016,.04,13289145);e(h+y*.315,.2,v+.24,.014,.336,.014,6185053)}e(h,.142,v+.275,.102,.211,.02,9002048),s("brick",h-.15,A+.176,v-.12,.07,.262,.087,11902856),e(h-.15,A+.306,v-.12,.085,.021,.101,5657682),e(h+.017,.142,v+.29,.04,.1,.006,5718062),e(h,.195,v+.294,.057,.044,.008,7897468),e(h,.045,v+.339,.12,.025,.224,13287335),M=A+.23;for(let y of[-1,1])e(h+.249*y,.077,v+.417,.298,.081,.042,7898429),e(h+.285*y,.19,v+.288,.018,.3,.016,16313560);if(x%2){s("glass",h+.18,A+.154,v-.02,.204,.023,.335,1587012,0,0,-.48);for(let y=-2;y<=2;y++)s("box",h+.184,A+.168,v-.02+y*.079,.201,.004,.005,10332327,0,0,-.48)}for(let y=-3;y<=3;y++)e(h+y*.076,.086,v-.409,.071,.09,.037,7430726)}else{let T=b==="home",C=b==="clinic",A=b==="school",y=w===3?16:w===2?8+x%4:C||A?4:T?3:2+x%3,S=w===3?.62:.63+x%3*.06,E=.596+x%2*.112,R=[13156790,14934485,14337970,7898249,10387564,12041665][x%6],P=T||x%3===0,U=C?12602946:A?14129220:x%2?10780760:6584193;for(let L=0;L<y;L++){let O=.127+L*.161;if((L===5||L===10)&&(S-=.055,E-=.055),!P&&w>1)for(let D=-4;D<=4;D++)e(h+D*S*.116,O,v+E*.5+.007,.006,.163,.019,8819605),e(h+S*.5+.007,O,v+D*E*.116,.019,.163,.006,9018276);if(T&&w>1){e(h-.126,O,v+E*.511,.069,.162,.063,12098433);for(let D=-3;D<=3;D++)e(h+.061+D*.061,O-.018,v+E*.5+.074,.005,.068,.007,3491142);e(h+.061,O+.014,v+E*.5+.074,.386,.009,.01,4741988),e(h+.061,O-.056,v+E*.5+.04,.393,.019,.096,12893352)}if(L===0&&e(h,.046,v,S+.061,.032,E+.071,6841436),P&&L>0&&L%2===1)for(let D of[-1,1]){e(h+D*S*.518,O-.013,v,.052,.024,E*.86,11646900),e(h+D*S*.569,O+.021,v,.008,.012,E*.86,2701111);for(let z=-2;z<=2;z++)e(h+D*S*.57,O,v+E*z*.197,.008,.047,.008,4737863)}s("glass",h,O,v,S,.17,E,[3560801,4613748,2506061,4812154][(x+L%3)%4]),e(h,O+.068,v,S+(P?.045:.014),P?.042:.018,E+(P?.045:.014),L===1?U:R);for(let D of[-1,1])P?(e(h+D*S*.414,O,v-E*.5,.073,.163,.026,R),e(h-S*.5,O,v+D*E*.353,.021,.163,.115,R)):(e(h+D*S*.423,O,v+E*.497,.027,.164,.034,4410188),e(h+S*.497,O,v+D*E*.438,.03,.164,.032,4804690));for(let D=-2;D<=2;D++)e(h+D*S*.228,O,v+E/2,.016,.139,.032,D%2===0?R:U),e(h+S/2,O,v+D*E*.228,.025,.143,.016,R);L%2===1&&y>=4&&P&&(e(h,O-.025,v+E/2+.038,S*.91,.024,.087,15394517),e(h,O+.014,v+E/2+.074,S*.91,.014,.021,5925738)),L%3===1&&P&&(e(h-.052,O+.092,v+E*.55,S*.77,.03,.07,5862473),e(h+S*.52,O+.093,v-.06,.068,.039,E*.65,6718024))}M=.032+y*.161,e(h,M,v,S*.91,.046,E*.88,9345176),e(h-.093,M+.053,v-.078,.245,.093,.19,R);for(let L=0;L<3;L++)e(h+.13,M+.047,v+L*.091-.11,.116,.054,.073,13817546);for(let L of[-1,1])e(h+L*S*.476,M+.035,v,.024,.074,E,13947848),e(h,M+.035,v+L*E*.476,S,.074,.024,14868434);for(let L=0;L<3;L++)t(h+.142,M+.084,v+L*.091-.11,.054,.014,4607310),e(h-.08,M+.069,v+.16+L*.028,.19,.012,.013,6844525);if(w===3){for(let L=0;L<4;L++)e(h-.04,M+.155,v+.184-L*.12,.446,.029,.056,4740962),e(h-.04,M+.127,v+.184-L*.12,.406,.018,.033,9872294);for(let L of[-1,1])e(h+L*.196,M+.084,v-.034,.012,.153,.435,13817546)}if(w>1&&t(h-.12,M+.2,v-.092,.012,.32,5397080),!T){for(let L=-1;L<=1;L++)e(h+L*.108,.118,v+E*.5+.029,.012,.16,.03,4206372);e(h,.037,v+E*.5+.052,.438,.047,.136,8879987)}if(C&&(e(h,M+.169,v,.232,.059,.045,14627872),e(h,M+.169,v,.064,.222,.045,14627872)),y<5)for(let L=-3;L<=3;L++)s("box",h+L*.074,.21,v+E*.5+.045,.075,.02,.102,L%2?16181964:U,.29)}if(!["light","hall","mill"].includes(b)){for(let T of[-1,1])i(h+.384*T,v+.349,.22+r()*.23);e(h-.4,.08,v-.095,.076,.098,.42,6323513)}o.set(a(h,v),M)}function _(m,h){for(let v of[-1,1]){for(let b=0;b<17;b++)e(m+.028+b*.047,-.069,h+v*.267,.045,.023,.132,b%3?11041111:10250051);for(let b=0;b<5;b++)t(m+.058+b*.184,-.144,h+v*.31,.022,.227,5199184),t(m+.058+b*.184,-.029,h+v*.31,.024,.013,14735034)}e(m-.148,-.031,h,.324,.04,.157,9663323);for(let v=-8;v<=8;v++)e(m+.035,-.066,h+v*.04,.147,.035,.039,9791305)}return{road:p,garden:f,building:g,wharf:_}}var Wp=globalThis.maruAssets31["assets/Facade27-e71705c93655.webp"];var Xp=globalThis.maruAssets31["assets/Basin26-3244aa50bbe5.webp"];var qp=globalThis.maruAssets31["assets/Masonry-3942e8f34608.webp"];var Yp=globalThis.maruAssets31["assets/Aggregate-3ffc06ab4e89.webp"];var Zp=globalThis.maruAssets31["assets/Roughcast-ef7ec169b506.webp"];var fl=class extends ut{constructor(e,t={}){super(e),this.isWater=!0;let n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,l=t.waterNormals!==void 0?t.waterNormals:null,u=t.sunDirection!==void 0?t.sunDirection:new k(.70707,.70707,0),d=new Te(t.sunColor!==void 0?t.sunColor:16777215),f=new Te(t.waterColor!==void 0?t.waterColor:8355711),p=t.eye!==void 0?t.eye:new k(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,_=t.side!==void 0?t.side:Gn,m=t.fog!==void 0?t.fog:!1,h=new xn,v=new k,b=new k,x=new k,w=new st,M=new k(0,0,-1),T=new pt,C=new k,A=new k,y=new pt,S=new st,E=new Ht,R=new _n(i,r),P={name:"MirrorShader",uniforms:Zs.merge([Oe.fog,Oe.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new st},sunColor:{value:new Te(8355711)},sunDirection:{value:new k(.70707,.70707,0)},eye:{value:new k},waterColor:{value:new Te(5592405)}}]),vertexShader:`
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
				}`},U=new Zt({name:P.name,uniforms:Zs.clone(P.uniforms),vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,lights:!0,side:_,fog:m});U.uniforms.mirrorSampler.value=R.texture,U.uniforms.textureMatrix.value=S,U.uniforms.alpha.value=a,U.uniforms.time.value=c,U.uniforms.normalSampler.value=l,U.uniforms.sunColor.value=d,U.uniforms.waterColor.value=f,U.uniforms.sunDirection.value=u,U.uniforms.distortionScale.value=g,U.uniforms.eye.value=p,n.material=U,n.onBeforeRender=function(L,O,D){if(b.setFromMatrixPosition(n.matrixWorld),x.setFromMatrixPosition(D.matrixWorld),w.extractRotation(n.matrixWorld),v.set(0,0,1),v.applyMatrix4(w),C.subVectors(b,x),C.dot(v)>0)return;C.reflect(v).negate(),C.add(b),w.extractRotation(D.matrixWorld),M.set(0,0,-1),M.applyMatrix4(w),M.add(x),A.subVectors(b,M),A.reflect(v).negate(),A.add(b),E.position.copy(C),E.up.set(0,1,0),E.up.applyMatrix4(w),E.up.reflect(v),E.lookAt(A),E.far=D.far,E.updateMatrixWorld(),E.projectionMatrix.copy(D.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(E.projectionMatrix),S.multiply(E.matrixWorldInverse),h.setFromNormalAndCoplanarPoint(v,b),h.applyMatrix4(E.matrixWorldInverse),T.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let z=E.projectionMatrix;y.x=(Math.sign(T.x)+z.elements[8])/z.elements[0],y.y=(Math.sign(T.y)+z.elements[9])/z.elements[5],y.z=-1,y.w=(1+z.elements[10])/z.elements[14],T.multiplyScalar(2/T.dot(y)),z.elements[2]=T.x,z.elements[6]=T.y,z.elements[10]=T.z+1-o,z.elements[14]=T.w,p.setFromMatrixPosition(D.matrixWorld);let V=L.getRenderTarget(),j=L.xr.enabled,q=L.shadowMap.autoUpdate;n.visible=!1,L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(R),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(O,E),n.visible=!0,L.xr.enabled=j,L.shadowMap.autoUpdate=q,L.setRenderTarget(V);let te=D.viewport;te!==void 0&&L.state.viewport(te)}}};var{PI:Ki,sin:tr,cos:Jr,floor:Ph,abs:V_,min:jp,max:Lh,pow:Dh}=Math;function Fh(s){let e=s;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function dl(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Oh(s,e=!0,t=!1){let n=new En(s.canvas);return e&&(n.colorSpace=It),t&&(n.wrapT=n.wrapS=vn),n.anisotropy=4,n}var Uh=Fh(62513),H_=Float32Array.from({length:65536},()=>Uh()),Nh=s=>s*s*(3-2*s),Ih=(s,e,t)=>s+(e-s)*t;function Bh(s,e,t){let n=Ph(s),i=Ph(e),r=Nh(s-n),o=Nh(e-i),a=(c,l)=>H_[((l&t-1)<<8)+(c&t-1)];return Ih(Ih(a(n,i),a(n+1,i),r),Ih(a(n,i+1),a(n+1,i+1),r),o)}function G_(){let e=new Uint8Array(589824);for(let n=0;n<384;n++)for(let i=0;i<384;i++){let r=i/384,o=n/384,a=4*(n*384+i),c=l=>Bh(r*l,o*l,l);e[a]=255*(.32*c(4)+.22*c(8)+.22*c(16)+.14*c(32)+.1*c(128)),e[a+1]=255*(.4*c(32)+.23*c(64)+.37*Uh()),e[a+2]=Uh()*255,e[a+3]=255}let t=new di(e,384,384);return t.wrapS=t.wrapT=vn,t.magFilter=qt,t.minFilter=On,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Kp(s){let e={value:0},t={value:0},n=Array.from({length:9},()=>({value:null}));function i(A){n.forEach((y,S)=>y.value=A[S]),t.value=1}function r(A){if(typeof Image>"u")return{value:null};let y=new Hs().load(A);return y.wrapS=y.wrapT=vn,y.flipY=!1,y.anisotropy=4,{value:y}}let o=r(Xp),a=r(Wp),c=r(qp),l=r(Yp),u=r(Zp),d=G_(),f={value:0},p={value:0};function g(A,y,S,E){let R=new $e({roughness:y,metalness:S}),P=A==="brick11",U=A==="tarmac11",L=A==="glazing22",O=A==="earth11",D=A==="granite11",z=P?c:U||O||D?l:u,V=P?"4.9":U?"2.3":O?".59":"1.86",j=A==="stoneSlabs11"||A==="deck26",q=P?6:U?0:j?3:-1,te=P?"1.18":U?".94":O||D?"1.25":".39";return R.customProgramCacheKey=()=>A,R.onBeforeCompile=K=>{q>=0&&Object.assign(K.uniforms,{scanReady:t,scanColor:n[q],scanNormal:n[q+1],scanPack:n[q+2]}),K.uniforms.facade27=a,K.uniforms.basin26=o,K.uniforms.microField=z,K.uniforms.clock25=e,K.uniforms.climate=s,K.uniforms.maruGrain={value:d},K.uniforms.maruEvening=p,K.uniforms.maruWet=f,K.vertexShader=`varying vec3 maruPos; varying vec3 maruFace; varying vec2 maruUV; varying vec3 local27;varying vec2 parcel27;
`+K.vertexShader.replace("#include <project_vertex>",`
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
       #include <project_vertex>`),K.fragmentShader=(q>=0?`uniform sampler2D scanColor,scanNormal,scanPack; uniform float scanReady;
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
     `+K.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       vec2 pMaru=abs(maruFace.y)>.55?maruPos.xz:vec2(abs(maruFace.x)>.6?maruPos.z:maruPos.x,maruPos.y);
       vec3 fibre=texture2D(maruGrain,pMaru*.74).rgb-.5;
       vec3 broad=texture2D(maruGrain,pMaru*.115).rgb-.5;
       vec3 micro25=texture2D(microField,pMaru*`+V+`).rgb-vec3(.50196);
       float cover25=texture2D(maruGrain,(maruPos.xz+vec2(-.071,.037)*clock25)*.009).r;
       float fade25=smoothstep(.05,1.4,maruPos.y);
       diffuseColor.rgb*=mix(.81,1.065,smoothstep(.36,.62,cover25));
       `+(L?"":`
       diffuseColor.rgb*=clamp(vec3(1.)+micro25.b*vec3(.86,.84,.79),vec3(.51),vec3(1.64));
       diffuseColor.rgb*=1.-.12*(1.-fade25)*(1.-abs(maruFace.y));
       `)+`
       `+E+(q<0?"":`
         vec2 tile29=pMaru*${P?"10.0":j?"6.9444":"4.63"};
         float weight29=scanReady*(1.-smoothstep(4.,17.,distance(maruPos,cameraPosition)));
         vec3 pigment29=texture2D(scanColor,tile29).rgb;
         vec3 finish29=texture2D(scanPack,tile29).rgb;
         vec2 relief29=texture2D(scanNormal,tile29).rg*2.-1.;
         vec3 paint29=${P?"pigment29*vec3(.85,.78,.71)+diffuseColor.rgb*.28":j?"diffuseColor.rgb*(.59+pigment29*1.33)+pigment29*.16":"diffuseColor.rgb*(.35+pigment29*1.64)+pigment29*.12*(1.-.64*maruWet)"};
         diffuseColor.rgb=mix(diffuseColor.rgb,paint29*(.62+.38*finish29.r),weight29*${j?".69":".84"});
       `)+(A==="glazing22"||A==="tarmac11"?"":`
       float accumulation=climate.w*smoothstep(.45,.86,maruFace.y)*smoothstep(-.49,.18,fibre.r+.31*broad.r);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.83,.87)+fibre.g*.13,accumulation*.93);
     `)),L||(K.fragmentShader=K.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       ${q<0?"":"roughnessFactor=mix(roughnessFactor,finish29.g,weight29*.68*(1.-.87*maruWet));"}
       roughnessFactor=clamp(roughnessFactor+.25*micro25.b+.115*broad.g-.12*maruWet*smoothstep(.12,.39,broad.r),.085,1.);
     `).replace("#include <normal_fragment_maps>",`
       #include <normal_fragment_maps>
       vec2 dSlope=micro25.rg*`+te+`;
       ${q<0?"":"dSlope=mix(dSlope,relief29*.62,weight29*.78);"}
       vec3 tangentOffset=abs(maruFace.y)>.55?vec3(dSlope.x,0.,dSlope.y):abs(maruFace.x)>.6?vec3(0.,dSlope.y,dSlope.x):vec3(dSlope.x,dSlope.y,0.);
       normal=normalize(normal+mat3(viewMatrix)*tangentOffset);
     `))},R}let _=g("earth11",.96,0,`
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
 `);_.vertexColors=!0;let m=g("concrete11",.78,.015,`
    vec3 cast26=study26(pMaru*vec2(.37,.29),vec2(.5,.0));
    float panel26=clamp(dot(cast26,vec3(.31,.56,.13))*1.75-.111,.58,1.26);
    diffuseColor.rgb*=mix(.99,panel26,smoothstep(.032,.64,maruPos.y));
    float runs=texture2D(maruGrain,pMaru*vec2(.68,.051)).g;
    float chalk=1.-.17*smoothstep(.49,.72,runs)*smoothstep(.05,.6,maruPos.y);
    diffuseColor.rgb*=mix(chalk,1.,abs(maruFace.y));
    float mDust=1.+.31*fibre.r+.11*fibre.g+.14*fibre.b+.15*broad.r;
    float mAO=mix(.74,1.,smoothstep(.01,.19,maruPos.y));
    diffuseColor.rgb*=max(.4,mDust)*mix(mAO,1.,smoothstep(.4,.95,maruFace.y));
 `),h=g("brick11",.94,0,`
    float patina=texture2D(maruGrain,pMaru*vec2(.71,.064)).g;
    diffuseColor.rgb*=.82+.24*patina+.16*broad.r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.395,.322,.253),smoothstep(.115,.31,micro25.b)*.68);
    diffuseColor.rgb*=.72+.28*smoothstep(.01,.28,maruPos.y);
 `),v=g("roof11",.81,.09,`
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
 `),w=g("tarmac11",.93,.035,`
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
 `),C=g("granite11",.9,0,`
    diffuseColor.rgb*=max(.25,.86+fibre.r*.8+fibre.g*.46+fibre.b*.19+maruFace.y*.16);
    diffuseColor.rgb*=.49+.51*smoothstep(-.145,-.03,maruPos.y);
 `);return{applyScans:i,facade:a,turf:T,wet:f,stone:m,rock:C,earth:_,deck:b,roof:v,glass:M,asphalt:w,pavement:x,brick:h,grain:d,evening:p,clock:e}}function W_(s,e){let t=dl(384),n=Fh(e),i=384;function r(c,l,u,d,f,p){t.lineWidth=f,t.strokeStyle=p,t.beginPath(),t.moveTo(c,l),t.lineTo(u,d),t.stroke()}function o(c,l,u,d,f,p){for(let g=0;g<p;g++){let _=n()*Ki*2,m=Math.sqrt(n()),h=c+u*Jr(_)*m,v=l+d*tr(_)*m,b=(n()-.5)*49,x=f+b-42*tr(_)*m,w=(.8+n()**2*3.7)*(s?.81:1);t.fillStyle="rgb("+[x*.91,x,x*.72].map(Math.round).join(",")+")",t.beginPath(),t.ellipse(h,v,w,w*(.58+n()*.45),_,0,Ki*2),t.fill()}}function a(c,l,u,d,f,p){let g=c+tr(u)*d,_=l-Jr(u)*d;if(r(c,l,g,_,f,"#614b37"),p===0){o(g,_,13+n()*8,9+n()*8,120+64*(1-_/i),62),o(g-2,_-5,12,8,165+n()*60,24);return}for(let m=-1;m<=1;m++)a(g,_,u*.82+m*.89+(n()-.5)*.51,d*(.52+n()*.22),f*.59,p-1)}if(s){r(192,383,189,24,5,"#5c4836");for(let c=0;c<34;c++){let l=324-c*9.1;for(let u of[-1,1]){let d=(.19+.81*(1-c/34))*(98+n()*75),f=(n()-.32)*46;r(192,l,192+u*d,l+f,2,"#574935");for(let p=0;p<14;p++){let g=p/14;o(192+g*d*u,l+f*g-n()*14,17,8+n()*10,105+c*1.2+37*g+n()*51,43)}}}}else{r(192,382,190,211,10,"#5f4934");for(let c=-4;c<=4;c++)a(191,239+n()*30,c*.277,61+n()*31,5,3);for(let c=0;c<41;c++){let l=Ki*2*n(),u=Math.sqrt(n()),d=192+Jr(l)*u*133,f=144+tr(l)*u*76;o(d,f,21+n()*22,14+n()*24,183-54*Math.sin(l)*u,176)}}return Oh(t)}function Jp(s,e){function t(o,a){let c=W_(o,a),l=new $e({map:c,roughness:.96,alphaTest:.36,side:wt,shadowSide:wt});return l.onBeforeCompile=u=>{u.uniforms.bayWind=s,u.uniforms.climate=e,u.vertexShader=`varying float species; uniform vec2 bayWind;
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
      normal*=faceDirection;`)},[new Vt(1,1),l]}let n=dl(96),i=n.createRadialGradient(48,48,0,48,48,48);i.addColorStop(0,"rgba(9,17,19,.77)"),i.addColorStop(.46,"rgba(14,24,28,.41)"),i.addColorStop(1,"rgba(23,28,23,0)"),n.fillStyle=i,n.fillRect(0,0,96,96);let r=new yt({transparent:!0,map:Oh(n),depthWrite:!1,toneMapped:!1});return{oak:t(!1,6821),elm:t(!1,233),fir:t(!0,113),ao:[new Vt(1,1),r]}}function $p(s=!1){let e=new ks(.5,s?1:2),t=e.attributes.position;for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i),a=t.getZ(i),c=.73+.46*Bh((r+o)*4,a*5,16);t.setXYZ(i,r*c+.083*o,Math.min(o*c,.356),a*c+.12*r)}e.computeVertexNormals();let n=e.attributes.normal;for(let i=0;i<t.count;i++){let r=new k().fromBufferAttribute(n,i),o=new k().fromBufferAttribute(t,i).normalize();r.lerp(o,.69).normalize(),n.setXYZ(i,r.x,r.y,r.z)}return e}function Qp(s){let e=new Te,t=new Te,n=dl(768,384),i=n.createImageData(768,384),r=[],o=new Te(2570547),a=new Te(16769960),c=new Te,l=new Te;function u(d){let f=+!!d;if(s.environmentIntensity=d?.25:.45,s.backgroundIntensity=d?1:1.09,r[f]){s.background=s.environment=r[f];return}e.set(d?16032108:13229289),t.set(d?4215931:4685490),l.set(d?16764568:16251644);for(let _=0;_<384;_++)for(let m=0;m<768;m++){let h=4*(_*768+m),v=m/768,b=(192-_)/192,x=M=>Bh(v*M,(b*.28+.21)*M,128),w=Nh(jp(1,Lh(0,(x(16)*.53+x(32)*.22+x(64)*.16+x(128)*.09-.48)*5.2)));if(c.copy(e).lerp(t,Dh(Lh(0,b),.63)).lerp(l,w*.76),b<0&&c.lerp(o,jp(1,-b*8)),d&&b>0){let M=Math.hypot((v-.157)*Ki*2,(b-.08)*Ki*.5);c.lerp(a,Math.exp(-M*6.1)*.86),c.lerp(new Te(1,1,.95),Math.exp(-M*M*1650))}c.convertLinearToSRGB(),i.data[h]=255*c.r,i.data[h+1]=255*c.g,i.data[h+2]=255*c.b,i.data[h+3]=255}n.putImageData(i,0,0);let p=dl(768,384);p.drawImage(n.canvas,0,0);let g=r[f]=Oh(p);g.mapping=ps,s.background=s.environment=g}return u(!1),u}function X_(){let e=new Float32Array(131072),t=Fh(9157),n=new Uint8Array(256*256*4);for(let o=0;o<44;o++){let a=2+Ph(Dh(t(),1.6)*30),c=.52+(t()-.5)*2.5,l=Math.round(a*Jr(c)),u=Math.round(a*tr(c)),d=Math.hypot(l,u)||1;if(!l&&!u)continue;let f=1/Dh(d,.62),p=t()*Ki*2,g=new Float32Array(256),_=new Float32Array(256);for(let m=0;m<256;m++){let h=2*Ki*l*m/256+p;g[m]=tr(h),_[m]=Jr(h)}for(let m=0;m<256;m++){let h=2*Ki*u*m/256,v=tr(h),b=Jr(h);for(let x=0;x<256;x++){let w=_[x]*b-g[x]*v,M=w*(1+.42*(g[x]*b+_[x]*v))*f,T=2*(m*256+x);e[T]+=M*l/d,e[T+1]+=M*u/d}}}let i=0;for(let o of e)i=Lh(i,V_(o));for(let o=0;o<256*256;o++)n[4*o]=127.5+127.5*e[2*o]/i,n[4*o+1]=127.5+127.5*e[2*o+1]/i,n[4*o+2]=255,n[4*o+3]=255;let r=new di(n,256,256);return r.wrapS=r.wrapT=vn,r.magFilter=qt,r.minFilter=On,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function e0({mobile:s,coast:e,grain:t}){let i=new Uint8Array(147456);for(let g=0;g<384;g++)for(let _=0;_<384;_++)i[g*384+_]=Math.round(255*e((_+.5)/384*42-21,(g+.5)/384*42-21));let r=new di(i,384,384,Hr);r.minFilter=r.magFilter=qt,r.needsUpdate=!0;let o=new fl(new Vt(140,140),{textureWidth:s?448:1024,textureHeight:s?288:640,waterNormals:X_(),waterColor:1725537,sunColor:16772297,distortionScale:1,fog:!0});o.rotation.x=-Ki/2,o.position.y=-.154,o.receiveShadow=!0;let a=o.material,c=a.uniforms;c.shore={value:r},c.broad32={value:t},c.twilight={value:0},c.darkness={value:0},a.fragmentShader=`uniform sampler2D shore,broad32; uniform float twilight,darkness;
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
 `+a.fragmentShader.slice(u);let d=o.onBeforeRender,f=!0,p=-1;return o.onBeforeRender=function(...g){!f&&Math.abs(p-c.time.value)<(s?.48:.24)||(p=c.time.value,f=!1,d.apply(this,g))},{mesh:o,step(g,_,m,h){c.time.value=g,c.twilight.value=_.warm,c.darkness.value=_.dark,c.sunDirection.value.copy(m.position).sub(m.target.position).normalize(),c.sunColor.value.copy(m.color).multiplyScalar(.08+.92*m.intensity/3.2),f=f||h}}}var t0=globalThis.maruAssets31["assets/Beacon-d3c9e7b4a219.glb"];var n0=globalThis.maruAssets31["assets/TideArch-4a62ac469341.glb"];function i0(s,e,t,n){let{sin:i,cos:r,atan2:o,hypot:a,PI:c}=Math,{clamp:l,key:u}=City,d=new Set,f=s.position.clone(),p=s.position.clone().set(0,0,0),g=p.clone(),_=!1,m=0,h=0,v=p.clone(),b=0,x=0;function w(q){_=!!q&&M===7,p.set(0,0,0),_&&(d.clear(),v.copy(f),b=A,x=y,m=o(f.x-1.55,f.z+.45),h=0)}let M=-1,T,C=0,A=0,y=0,S=0,E=0,R=null,P=1;function U(){s.near=M===9?.002:M===7?.03:M>=5?.006:.065,s.fov=M>=5?l((M>=8?s.aspect<.85?65:42:M===7?52:s.aspect<.85?78:65)/P,25,90):38,s.updateProjectionMatrix()}function L(q,te){if(d.clear(),w(!1),M=q,S=A=E=0,y=.058,R=null,P=1,U(),q<5)return;if(T=te.roads,q>=8){A=-1.13,y=q===9?-.194:-.263;return}if(q===7){f.set(5.3,3.75,6.42),A=-.44,y=-.433;return}if(q===6){let J=1/0;t.cars.forEach((de,pe)=>{let we=Math.hypot(de.x-2,de.z-1)+ +(de.from!==de.to)*2+Number(de.brake)*2;we<J&&(C=pe,J=we)}),y=.011;return}let K=[...T].map(City.xy).sort(([J,de],[pe,we])=>a(J-2,de-2)-a(pe-2,we-2))[0];if(!K)return;let[ie,W]=K,G=[3,0,2,1].find(J=>T.has(u(ie+City.dirs[J][0],W+City.dirs[J][1])))??3;A=[c/2,c,-c/2,0][G],f.set(ie+r(A)*.288,.112,W+i(A)*.288),y=.084}function O(){t.cars.length&&(C=(C+1)%t.cars.length),S=0,R=null}function D(q,te){_&&(q||te)&&w(!1),M===6?S=l(S+q,-1.45,1.45):A+=q,y=M>=8?l(y+te,-1.32,-.036):l(y+te,-1.47,1.32)}function z(q,te){te?(_&&w(!1),d.add(q)):d.delete(q)}function V(q,te){let K=Math.round(q),ie=Math.round(te);if(!T.has(u(K,ie)))return!1;let W=q-K,G=te-ie;return(Math.abs(W)<=.35||T.has(u(K+Math.sign(W),ie)))&&(Math.abs(G)<=.35||T.has(u(K,ie+Math.sign(G))))}function j(q){if(M<5)return;q=Math.min(.1,q);let te=W=>Number(d.has(W)),K=te("KeyW")-te("KeyS"),ie=te("KeyD")-te("KeyA");if(D((te("ArrowRight")-te("ArrowLeft"))*q*1.32,(te("ArrowUp")-te("ArrowDown"))*q*.92),M>=8){let W=M===9?n.gull:n.boat,G=(M===9?.145:1.065)*(s.aspect<.85?1.21:1),J=-i(A)*G*r(y),de=r(A)*G*r(y),pe=qn.smoothstep(W.x+J,8.32,9.38),we=1-qn.smoothstep(W.z+de,3.45,5.66),Qe=qn.smoothstep(W.x+J,10.47,11.78)*(1-qn.smoothstep(W.z+de,6.6,8.1)),N=-i(y)*G+(M===9?0:Math.max(pe*we,Qe)*.95);f.set(J,N,de).add(W)}else if(M===7&&_){h=Math.min(1,h+q*.4),m+=q*.075;let W=h*h*(3-2*h),G=7.92+.97*r(m*2)+(s.aspect<.85?1.64:0),J=4.42+.96*i(m*2-.82);g.set(1.55+G*i(m),J,-.45+G*r(m)),f.copy(v).lerp(g,W);let de=-m;A=b+W*o(i(de-b),r(de-b)),y=x+W*(-o(J-.69,G)-x)}else if(M===6){let W=t.cars[C]??t.cars[0];if(!W)return;let[G,J,de,pe]=hl(W),we=a(de,pe)||1,Qe=o(de,-pe);R===null&&(R=Qe),R+=o(i(Qe-R),r(Qe-R))*(1-Math.exp(-16*q)),A=R+S;let N=W.bus?.168:.116;f.set(G+de/we*N,W.bus?.139:.098,J+pe/we*N)}else{let W=q*(M===7?2.36:.192)/Math.max(1,a(K,ie)),G=f.x+W*(i(A)*K+r(A)*ie),J=f.z+W*(-r(A)*K+i(A)*ie);M===7?q>0&&(g.set((G-f.x)/q,1.94*(te("KeyE")-te("KeyQ")),(J-f.z)/q),p.lerp(g,1-Math.exp(-q*7.9)),f.addScaledVector(p,q),f.set(l(f.x,-20,20),l(f.y,.32,23),l(f.z,-19,19))):(V(G,f.z)&&(f.x=G),V(f.x,J)&&(f.z=J),(K||ie)&&(E+=q*9),f.y=.112+i(E)*.0021)}s.position.copy(f),s.rotation.order="YXZ",s.rotation.set(y,-A,0),M>=8&&s.lookAt(M===9?n.gull:n.boat),s.updateMatrixWorld(),e.set(f.x,0,f.z)}return{select:L,update:j,keyDown:z,driveNext:O,flight:w,get flying(){return _},release:()=>{d.clear(),p.set(0,0,0)},turn:D,scale(q){P=l(P*q,.72,2.8),U()},get active(){return M>=5},get current(){return M},get status(){if(M>=8)return M===9?"\uAC08\uB9E4\uAE30 \uCD94\uC801":"\uBCF4\uD2B8 \uCD94\uC801";if(M===6){let q=t.cars[C]??t.cars[0];return q?(q.bus?"\uC2DC\uB0B4\uBC84\uC2A4":C%7===2?"\uD0DD\uC2DC":C%7===4?"\uBC30\uC1A1\uCC28":"\uC2B9\uC6A9\uCC28")+"  \xB7  "+(q.v<.01?"\uC815\uCC28 \uC911":Math.round(90*q.v)+" km/h"):""}return M===7?"\uACE0\uB3C4 "+Math.round(f.y*25)+" m":""}}}function s0(s,e){let t=new He,n=!!s.setRenderTarget&&!!s.capabilities.isWebGL2,i=n&&s.extensions.has("EXT_color_buffer_float"),r=null,o={source25:{value:null},depth25:{value:null},pixel25:{value:new He},planes25:{value:new He},lighting25:{value:new k},film25:{value:0},aerial25:{value:1},amount25:{value:1}},a=new Us,c=new Wi(-1,1,1,-1,0,1),l=new ut(new Vt(2,2),new Zt({uniforms:o,depthTest:!1,depthWrite:!1,defines:{FAST25:e===1?1:0},vertexShader:`varying vec2 st;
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
    }`}));a.add(l);function u(d,f,p,g,_,m,h){if(!n||h===0||e===1&&!_&&!m){s.render(d,f);return}s.getDrawingBufferSize(t);let v=[0,115e4,26e5,51e5][e],b=Math.min(1,Math.sqrt(v/(t.x*t.y))),x=Math.max(1,Math.floor(t.x*b)),w=Math.max(1,Math.floor(t.y*b));if(r)(r.width!==x||r.height!==w)&&r.setSize(x,w);else{let M=Math.min(s.capabilities.maxSamples||0,e===1?2:4);r=new _n(x,w,{type:i?ti:Wn,samples:M,depthBuffer:!0,depthTexture:new Bs(x,w,wi)}),o.source25.value=r.texture,o.depth25.value=r.depthTexture}o.pixel25.value.set(1/x,1/w),o.planes25.value.set(f.near,f.far),o.lighting25.value.set(p.warm,p.lamps,+g),o.aerial25.value=f.position.y>1?1:.38,o.amount25.value=h===3?2:1,o.film25.value=h===3?.31:h===2?1:_||m?.22:0;try{s.setRenderTarget(r),s.render(d,f)}finally{s.setRenderTarget(null)}s.render(a,c)}return u}function r0(s,e,t){let n=340137,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,{PI:r,sin:o,cos:a,sqrt:c}=Math,l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d"),d=t?11:12;for(let x=0;x<d;x++){let w=x*2.4+i()*.7,M=x?26+70*c(i()):0,T=128+a(w)*M,C=128+o(w)*M,A=15+i()*17;u.beginPath(),u.lineWidth=1.7,u.moveTo(128,128),u.quadraticCurveTo(128+a(w+.4)*M*.5,128+o(w+.4)*M*.5,T,C),u.strokeStyle="#54452f",u.stroke();for(let y=0;y<46;y++){let S=i()*r*2,E=A*(.16+i()*1.05),R=T+a(S)*E*1.25,P=C+o(S)*E*.86,U=5.5+i()*6.2,L=84+Math.floor(112*i()+30*(1-P/256));u.save(),u.translate(R,P),u.rotate(S+(i()-.5)*1.7),u.fillStyle="rgb("+Math.floor(L*.93)+","+L+","+Math.floor(L*.76)+")",u.beginPath(),u.moveTo(-U,0),u.quadraticCurveTo(0,-U*.6,U,0),u.quadraticCurveTo(0,U*.6,-U,0),u.fill(),u.restore()}}let f=new En(l);f.colorSpace=It,f.anisotropy=4;let p=new $e({map:f,vertexColors:!0,side:wt,roughness:.91,alphaTest:.44,shadowSide:wt});p.onBeforeCompile=x=>{x.uniforms.weather25=e,x.uniforms.wind25=s,x.vertexShader=`uniform vec2 wind25;varying float tree25;varying float height25;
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
   `)};function g(x,w=!1){let M=[],T=[],C=[],A=[],y=[],S=w?t?15:18:t?46:128;for(let E=0;E<S;E++){let R=2.4*E+.28*i(),P=(E+.5)/S,U=.94+.18*o(4*R+.57)+.15*a(R*2-P),L=c(1-(P*2-1)**2*.94)*(w?.4*c(i()):(.1+c(i())*.25)*(x?.78:1.1))*U,O=w?new k(a(R)*L,(P-.5)*.62,o(R)*L):new k(a(R)*L+.077*(P-.51),.325+P*.63+.045*a(3*R),o(R)*L),D=new k(a(R),w?.9+P*.4:P*1.22-.16,o(R)).normalize(),z=w?.34+i()*.12:t?.135+i()*.075:.092+i()*.066,V=new yn(i()*2.8,i()*r*2,i()*r),j=M.length/3;for(let[q,te]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let K=new k(q*z,te*z*.91,0).applyEuler(V).add(O),ie=D.clone().lerp(new k(K.x,K.y-.43,K.z).normalize(),.55).normalize();M.push(K.x,K.y,K.z),C.push(.5+q*.5,.5+te*.5);let W=w?.72+P*.42+i()*.26:(t?.56:.42)+P*.5+L*1.05+i()*.3;A.push(W*.94,W,W*.86),y.push(ie.x,ie.y,ie.z)}T.push(j,j+1,j+2,j,j+2,j+3)}return _(M,T,C,y,A)}function _(x,w,M,T,C){let A=new vt;A.setIndex(w);for(let[y,S,E]of[["position",x,3],["uv",M,2],["normal",T,3],["color",C,3]])S.length&&A.setAttribute(y,new tt(S,E));return T.length||A.computeVertexNormals(),A}function m(){let x=[],w=[];function M(C,A,y,S){let E=A.clone().sub(C).normalize(),R=E.clone().cross(new k(1,0,0)).normalize(),P=E.clone().cross(R),U=x.length/3;for(let[L,O]of[[C,y],[A,S]])for(let D=0;D<5;D++){let z=D*r*.4,V=L.clone().addScaledVector(R,a(z)*O).addScaledVector(P,o(z)*O);x.push(...V.toArray())}for(let L=0;L<5;L++){let O=U+L,D=U+(L+1)%5;w.push(O,D,O+5,D,D+5,O+5)}}let T=k;M(new T(0,-.04,0),new T(.011,.37,0),.024,.014),M(new T(.011,.37,0),new T(-.038,.84,.012),.014,.004);for(let C=0;C<(t?5:9);C++){let A=C*2.4,y=.273+.033*C,S=new T(.006,y,0),E=new T(a(A)*.128,y+.155,o(A)*.128);M(S,E,.01,.005);for(let R of[-1,1])M(E,new T(.254*a(A+.32*R),y+.274,.254*o(A+.32*R)),.006,.0019)}return _(x,w,[],[],[])}function h(){let x=[],w=[],M=[];for(let T=0;T<(t?9:24);T++){let C=i()*6.283,A=.36+i()*.65,y=a(C)*i()*.39,S=o(C)*i()*.39,E=x.length/3,R=o(C)*.034,P=-a(C)*.034;x.push(y-R,0,S-P,y+R,0,S+P,y+.16*a(C),A,S+.16*o(C)),M.push(.24,.31,.19,.29,.36,.25,1.24,1.09,.73),w.push(E,E+1,E+2)}return _(x,w,[],[],M)}let v=new $e({vertexColors:!0,roughness:.93,side:wt});v.onBeforeCompile=x=>{x.uniforms.season25=e,x.fragmentShader=`uniform vec4 season25;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.251,.053),season25.z*.5);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.78,.82),season25.w*.89);`)};let b=p.clone();return b.defines={...b.defines,LOW32:""},b.onBeforeCompile=p.onBeforeCompile,b.customProgramCacheKey=()=>"shrub32",{shrub:[g(!1,!0),b],canopy:[g(!1),p],linden:[g(!0),p],branches:[m(),new $e({roughness:.91})],tuft:[h(),v]}}var ia=globalThis.maruAssets31["assets/Street25-8898dbf6bd79.glb"];var{PI:q_,cos:pl,sin:vs,abs:Y_,pow:Z_,sign:j_}=Math;function Gt(s,e=10,t=()=>1){let n=[],i=[],r=[];s.forEach(([c,l,u,d,f=.9],p)=>{for(let g=0;g<e;g++){let _=2*q_*g/e,m=v=>j_(v)*Z_(Y_(v),f);n.push(l+u*m(pl(_)),c,d*m(vs(_)));let h=t(p/(s.length-1),pl(_),vs(_),c);i.push(h,h,h)}if(p)for(let g=0;g<e;g++){let _=(p-1)*e+g,m=(p-1)*e+(g+1)%e;r.push(_,_+e,m,m,_+e,m+e)}});let o=s.at(-1)[0]>s[0][0];for(let[c,l]of[[0,o],[s.length-1,!o]]){let u=n.length/3,d=c*e,[f,p]=s[c];n.push(p,f,0),i.push(...i.slice(d*3,d*3+3));for(let g=0;g<e;g++)l?r.push(u,d+g,d+(g+1)%e):r.push(u,d+(g+1)%e,d+g)}if(!o)for(let c=0;c<r.length;c+=3)[r[c],r[c+1]]=[r[c+1],r[c]];let a=new vt;return a.setIndex(r),a.setAttribute("position",new tt(n,3)),a.setAttribute("color",new tt(i,3)),a.computeVertexNormals(),a}function o0(s,e=.05){let t=s.attributes.position;for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),o=t.getZ(n);if(r<.222||r>.3)continue;let a=Math.max(0,Math.min(1,(i-.03)/.05)),c=1-(r-.222)/.078;t.setY(n,r+c*(a*(.052-.045*Math.abs((o+.03)/.09))-(1-a)*e*Math.min(1,Math.abs(o)/.07)*(i>-.02?1:0))),t.setX(n,i+a*c*-.012)}return s.computeVertexNormals(),s}function $r(...s){let e=[],t=[],n=[],i=[];for(let o of s){let a=e.length/3;for(let[c,l]of[[e,"position"],[t,"normal"],[n,"color"]])for(let u of o.attributes[l].array)c.push(u);for(let c of o.index.array)i.push(c+a)}let r=new vt;r.setIndex(i);for(let[o,a]of[[e,"position"],[t,"normal"],[n,"color"]])r.setAttribute(a,new tt(o,3));return r}var Qr=(s,e,t,n)=>s.translate(e,t,n);function a0(){let s=(n,i,r,o)=>.93+.07*vs(o*34+r*3)-.13*Math.max(0,.13-n)/.13,e=(n,i,r,o)=>.95+.05*vs(o*41+i*4),t=n=>Qr(Gt([[-.034,0,.012,.006],[0,0,.019,.012],[.032,0,.013,.007]],6,()=>.86),0,.2,.079*n);return{Torso:Gt([[-.115,.002,.142,.174,.84],[-.09,.002,.149,.181,.84],[0,0,.131,.168,.86],[.12,-.004,.107,.143,.86],[.24,0,.113,.151,.86],[.36,.008,.123,.17,.85],[.44,.007,.12,.183,.88],[.487,.002,.106,.184,.92],[.525,-.004,.086,.143,.92],[.566,-.01,.066,.084,.95],[.585,-.01,.058,.066,1]],16,s),Collar:Gt([[.535,.004,.068,.078,1],[.565,-.002,.073,.08,1],[.6,-.012,.06,.064,1],[.612,-.012,.05,.054,1]],12,()=>1),Head:$r(Gt([[-.02,-.012,.048,.05,1],[.07,-.004,.045,.048,1],[.098,.018,.057,.05,.95],[.112,.036,.066,.05,.9],[.14,.03,.083,.063,.9],[.18,.018,.094,.073,.93],[.225,.01,.099,.077,.96],[.27,0,.097,.075,1],[.31,-.006,.08,.062,1],[.334,-.008,.046,.036,1]],14,(n,i,r,o)=>o<.09?.78:.97+.05*i),Qr(Gt([[-.02,0,.017,.013],[-.008,.004,.021,.015],[.03,-.007,.008,.007]],6,()=>.96),.111,.178,0),t(1),t(-1)),Face:$r(...[-1,1].flatMap(n=>[Qr(Gt([[-.006,0,.004,.011],[.006,0,.004,.011]],6),.101,.2,.031*n),Qr(Gt([[-.003,0,.004,.016],[.004,0,.003,.014]],6),.1,.224,.032*n)]),Qr(Gt([[-.002,0,.004,.019],[.003,0,.004,.017]],6),.1,.139,0)),HairShort:o0(Gt([[.145,-.062,.036,.055,.95],[.19,-.044,.066,.082,.95],[.235,-.022,.09,.087,.96],[.268,.006,.112,.087,.97],[.305,.004,.106,.08,1],[.338,-.004,.083,.064,1],[.355,-.008,.042,.036,1]],14,(n,i,r)=>.82+.3*n+.08*vs(r*19))),HairLong:o0(Gt([[-.03,-.07,.034,.068,.9],[.03,-.062,.05,.086,.9],[.1,-.05,.063,.093,.92],[.18,-.04,.076,.095,.95],[.235,-.018,.096,.092,.96],[.27,.006,.115,.09,.97],[.308,.004,.108,.083,1],[.34,-.004,.084,.066,1],[.356,-.008,.042,.036,1]],14,(n,i,r)=>.78+.32*n+.1*vs(r*17)),.03),Thigh:Gt([[.02,0,.06,.06,.95],[-.03,0,.084,.078,.9],[-.13,-.002,.083,.075,.9],[-.29,.004,.069,.06,.9],[-.4,.007,.059,.053,.92],[-.44,.005,.052,.047,.95]],10,(n,i,r,o)=>.72+.3*n+.03*vs(o*50)),Calf:Gt([[.03,.004,.055,.05,.95],[-.05,0,.056,.051,.92],[-.14,-.009,.059,.051,.92],[-.3,-.006,.05,.045,.9],[-.4,.004,.051,.046,.88],[-.425,.004,.05,.045,.88]],10,(n,i,r,o)=>1-.1*n+.05*vs(o*60)),Shoe:$r(Gt([[-.087,.05,.128,.045,.72],[-.068,.05,.13,.046,.72]],12,()=>1.9),Gt([[-.068,.05,.126,.044,.75],[-.04,.043,.114,.043,.8],[-.012,.018,.078,.041,.9],[.026,-.004,.052,.041,1]],12,()=>1)),Sleeve:Gt([[.056,0,.02,.014,1],[.045,0,.042,.032,1],[.018,0,.059,.047,1],[-.04,0,.062,.052,.96],[-.15,0,.054,.048,.94],[-.27,.002,.047,.043,.94],[-.31,.002,.043,.04,.95]],10,e),Forearm:Gt([[.03,0,.045,.041,1],[-.05,.002,.045,.041,.94],[-.18,.003,.039,.036,.93],[-.25,.002,.038,.035,.92],[-.262,.002,.035,.032,.92]],10,e),Hand:$r(Gt([[.012,0,.022,.018,1],[-.03,.002,.032,.017,.9],[-.07,.003,.034,.016,.88],[-.115,.006,.026,.013,.9],[-.145,.008,.014,.009,1]],8,()=>.97),Qr(Gt([[.02,0,.01,.009],[-.03,.008,.01,.009],[-.045,.01,.006,.006]],6,()=>.95),.032,-.05,0)),CoatTail:Gt([[-.08,0,.125,.174,.82],[-.22,-.004,.138,.182,.82],[-.38,-.01,.15,.19,.82],[-.43,-.01,.152,.192,.82]],16,(n,i,r)=>.94-.06*n+.09*pl(r*13)),Skirt:Gt([[0,0,.12,.158,.88],[-.12,0,.14,.18,.9],[-.32,0,.172,.212,.95],[-.42,0,.186,.224,.95]],20,(n,i,r)=>.9+.12*pl(i*21)),Pack:$r(Gt([[.07,-.19,.052,.105,.6],[.11,-.198,.075,.128,.6],[.27,-.2,.08,.13,.62],[.4,-.19,.068,.118,.68],[.45,-.17,.035,.08,.85]],12,n=>.9+.12*n),Gt([[.12,-.275,.018,.09,.6],[.25,-.28,.02,.092,.6]],8,()=>.82)),Tote:$r(Gt([[-.3,0,.055,.018,.6],[-.29,0,.13,.04,.55],[-.06,0,.125,.034,.55],[-.05,0,.11,.02,.6]],10,()=>1),Gt([[-.05,0,.05,.006,.5],[.1,0,.008,.006,.8]],6,()=>.85))}}function c0(s,e){let t={},n=new mt,i=new Te,r=new $e({roughness:.81}),o=new $e({roughness:.17,metalness:.3,envMapIntensity:1.75}),a=new $e({roughness:.1,metalness:.54,envMapIntensity:1.65}),c=a0(),l=6+Object.keys(c).length,u=new $e({roughness:.86,vertexColors:!0}),d=new Ci().parseAsync(ia.buffer.slice(ia.byteOffset,ia.byteOffset+ia.byteLength),"").then(b=>{b.scene.traverse(x=>{if(!x.isMesh)return;let w=/^(Saloon|Crossover)/.test(x.name);if(!w)return;let M=new St(x.geometry,w?x.name.endsWith("Glazing")?a:o:r,w?120:400);M.count=0,M.frustumCulled=!1,M.receiveShadow=!0,M.instanceMatrix.setUsage(Xn),t[x.name]=M,s.add(M)});for(let[x,w]of Object.entries(c)){let M=/^(Thigh|Calf|Shoe|Sleeve|Forearm|Hand)$/.test(x),T=new St(w,u,M?320:160);T.count=0,T.frustumCulled=!1,T.receiveShadow=!0,T.instanceMatrix.setUsage(Xn),t[x]=T,s.add(T)}if(Object.keys(t).length!==l)throw Error("Street asset mismatch");return e(),l});d.catch(b=>console.warn("\uAC70\uB9AC \uC0C1\uC138 \uBAA8\uB378\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694.",b.message));function f(b,x,w,M,T,C,A,y,S,E=0){let R=t[b];!R||R.count>=R.instanceMatrix.count||(n.position.set(x,w,M),n.scale.set(C,A,y),n.rotation.set(0,T,E,"YXZ"),n.updateMatrix(),R.setMatrixAt(R.count,n.matrix),R.setColorAt(R.count++,i.set(S)))}function p(b,x,w,M,T,C,A,y){if(!t.Saloon)return!1;let S=C?"Crossover":"Saloon",E=M/4.7,R=T/1.87;for(let U of["","Roof","Glazing"])f(S+U,b,.017,x,w,E,.04,R,U==="Glazing"?2375244:A);let P=C?.081:.075;for(let U of[-1,1]){y(.131*M,P-.013,U*T*.525,.012,.006,.009,A),y(.131*M,P-.014,U*T*.49,.009,.003,.008,2304306),y(.037*M,P-.026,U*T*.452,M*.51,.002,.002,1647917),y(-.016,P-.01,U*T*.434,.004,.018,.004,1910570),y(0,.054,U*T*.49,M*.67,.0023,.002,10334130),y(.001,.029,U*T*.49,M*.53,.004,.004,2107952);for(let L of[-1,1])y(L*.037-.018,.051,U*T*.498,.009,.0019,.002,13027523),y(L*M*.474,.044,U*.027,.011,.006,.014,L<0?10359830:14412013)}if(y(-.36*M,P-.014,0,.006,.003,.022,11347236),y(.488*M,.036,0,.005,.009,.051,1515811),y(.502*M,.037,0,.002,.005,.019,15132375),C)for(let U of[-1,1])y(-.031,P+.001,U*.024,.071,.003,.003,2766908);return!0}let g=[3095887,14208440,8141618,5202519,12094282,7176082,2303532,15526111,9072474,4151923,11032394,5920096],_=[2568255,4148579,2369066,7169367,9142896,4868686,5597054],m=[14922895,14066300,15713956,13209449],h=[1512207,2366231,3023130,4008478,5591116];function v(b,x,w,M,T,C,A,y,S,E,R=!1){if(!t.Torso)return!1;let P=.955+.018*(y*7%6),U=T/1.82*P,L=Math.cos(M),O=-Math.sin(M),D=m[y*5%4],z=h[y*3%5],V=_[y*11%7],j=R||E&&A===3372152?A:g[(y*5+(y>>3))%12],q=y%5===1||y%7===3,te=R||E?0:y%6===2?1:y%6===5&&q?2:0,K=R?0:.91,ie=R?-.08:E?-.085:-.028,W=R?0:.014*Math.abs(S),G=(pe,we,Qe,N,le,xe=0,Z=1,X=1)=>f(pe,b+U*(L*we-O*N),w+U*(Qe+W),x+U*(O*we+L*N),M,U*X,U,U*Z,le,xe),J=-ie*.55;G("Torso",0,K,0,j,ie,.97+.03*(y%3)),G("Collar",0,K,0,y%3?15789282:2830134,ie),G("Head",J,K+.527,0,D,-ie*.4),G("Face",J,K+.527,0,2759704,-ie*.4),G(q?"HairLong":"HairShort",J,K+.527,0,z,-ie*.4),te===1&&G("CoatTail",0,K,0,j,C*.05,1,1.06+.62*Math.abs(C)),te===2&&G("Skirt",0,K-.04,0,[3753564,7027517,4934469][y%3],C*.06,1,1+.5*Math.abs(C)),!R&&y%4===0&&G("Pack",J*.4,K,0,[2898501,8014388,5333322][y%3],ie);let de=te===2?.86:1;for(let pe of[-1,1]){let we=pe*C,Qe=R?1.5:.47*we*(te?.78:1),N=R?.015:Qe-(E?.82:.56)*Math.max(0,-pe*S)-.05,le=.415*Math.sin(Qe),xe=K-.415*Math.cos(Qe),Z=te===2;G("Thigh",0,K,.082*pe,Z?2894384:V,Qe,de),G("Calf",le,xe,.082*pe,Z?2894384:V,N,de),G("Shoe",le+.405*Math.sin(N),xe-.405*Math.cos(N),.082*pe,[12170408,2434859,6965044,9278103][y%4],R?0:Math.min(0,N)*.5+.1*Math.max(0,we));let X=R?.16:-.44*we-.03,ae=X+(R?1.23:E?1.25:.2+.16*Math.max(0,-we)),ee=-ie*.46,ue=K+.452,ce=ee+.29*Math.sin(X),Se=ue-.29*Math.cos(X);G("Sleeve",ee,ue,.176*pe,j,X),G("Forearm",ce,Se,.18*pe,j,ae);let B=ce+.255*Math.sin(ae),I=Se-.255*Math.cos(ae);G("Hand",B,I,.18*pe,D,ae),pe===1&&!R&&!E&&y%4===2&&G("Tote",B,I-.08,.2,[14273448,3360602,9190965][y%3],ae*.3)}return!0}return{vehicle:p,person:v,loaded:d,begin(){for(let b of Object.values(t))b.count=0},end(){for(let b of Object.values(t))b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0)}}}var sa=globalThis.maruAssets31["assets/Haesol26-5785894f60cc.glb"];function l0({style:s,palette:e,shape:t,shadow:n,tree:i,heightMap:r,key:o,mobile:a,sign:c,ready:l}){let u=new Map,d={};for(let[m,h]of Object.entries({Glass:e.glass,Wall:e.stone,Brick:e.brick,Deck:e.deck})){let v=h.clone();v.vertexColors=!0,v.onBeforeCompile=h.onBeforeCompile,v.customProgramCacheKey=()=>h.customProgramCacheKey()+"-26",d[m]=v}let f=new Ci().parseAsync(sa.buffer.slice(sa.byteOffset,sa.byteOffset+sa.byteLength),"").then(({scene:m})=>{let h={};if(m.traverse(v=>{var M;if(!v.isMesh)return;let b=/^(Maru|Pier|Corner|Villa)(Glass|Wall|Brick|Deck)$/.exec(v.name);if(!b||!v.geometry.attributes.color)throw Error("Unexpected building mesh "+v.name);let x=h[M=b[1]]??(h[M]=[]),w=v.geometry;w.computeBoundingBox(),w.attributes.uv||w.setAttribute("uv",new Tt(new Float32Array(w.attributes.position.count*2),2)),x.push([v.name,w,d[b[2]],w.boundingBox.max.y])}),Object.keys(h).length!==4||Object.values(h).flat().length!==14)throw Error("Incomplete building library");for(let[v,b]of Object.entries(h)){u.set(v,b);for(let[x,w,M]of b)if(x.endsWith("Glass")){let T=M.clone(),C=["Maru","Pier","Villa","Corner"].indexOf(v);T.onBeforeCompile=A=>{A.defines={...A.defines,FAMILY27:C},M.onBeforeCompile(A)},T.customProgramCacheKey=()=>M.customProgramCacheKey()+"-facade-"+C,s[x]=[w,T]}else s[x]=[w,M]}return l(),14});f.catch(m=>console.warn("\uD574\uC194\uB9CC \uAC74\uBB3C\uC744 \uAE30\uC874 \uBAA8\uB378\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",m.message));let{hash:p}=City,g=[16710905,15331574,15983316,16378854,14870501,15988203];function _(m,h,v){let{t:b,x,y:w,l:M,v:T}=m;if(!u.size||!["home","shop"].includes(b))return!1;let C=p(x,w,653),A=p(x,w,420),y;if(b==="home"?M>1||T===3?y=A>.21||M===3?"Maru":null:(T===1||T===4||T===7||C>.73)&&(y="Villa"):M>=2?y="Pier":(T%2===0||C>.59)&&(y="Corner"),!y||Math.abs(x)+Math.abs(w)>(a?13:22)&&C>.25)return!1;let S=[[0,1],[1,0],[0,-1],[-1,0]],E=S.findIndex(([G,J])=>v[o(x+G,w+J)]?.t==="road");E<0&&(E=S.findIndex(([G,J])=>v[o(x+2*G,w+2*J)]?.t==="road"));let R=Math.max(E,0)*Math.PI/2,P=Math.cos(R),U=Math.sin(R),L=(G,J)=>[x+G*P+J*U,w+J*P-G*U],O=(G,J,de,pe,we,Qe,N,le)=>{let[xe,Z]=L(J,pe);t(G,xe,de,Z,we,Qe,N,le,0,R)},D=y==="Maru"||y==="Pier",z=b==="shop",V=y==="Maru"?M===3?1.275:M===1?.76:.804+.438*C:y==="Pier"?M===3?1.22:.643+.491*C:.922+.19*C,j=(.912+.105*A)/25,q=(.901+p(x,w,55)*.112)/25,te=V/25,K=.036,ie=0;for(let[G,J,de,pe]of u.get(y)){let we=G.endsWith("Glass")?C<.42?12836326:16775660:g[(T+Math.abs(x+3*w))%g.length];O(G,0,K,0,j,te,q,we),ie=Math.max(ie,pe*te+K)}r.set(o(x,w),ie),O("slab",0,.013,0,.995,.045,.995,z?11709861:12565680),n(x,w,1.22,1.08,.037);let W=8+Math.abs(x+w*3)%8;if(y==="Corner"){let[G,J]=L(1.95*j,6.941*q);c((Math.abs(x-w)+T)%8,G,K+3.46*te,J,11.9*j,1.03*te,R)}else if(y==="Maru"){let[G,J]=L(0,6.27*q);O("box",0,K+39.51*te,5.5*q,6*j,1.47*te,1.48*q,2373961),c(W,G,K+39.51*te,J,5.84*j,1.28*te,R);for(let de of[-1,1]){let[pe,we]=L(de*10.089*j,-1.9*q);c(17+W-8,pe,K+32.85*te,we,3.38*q,3.45*te,R+de*Math.PI/2)}}if(h>0&&y==="Maru")for(let G=-2;G<=2;G++)O("glass",G*.109,K+43.1*te,.089,.105,.013,.093,2506581);for(let G of[-1,1]){let J=G*.389,[de,pe]=L(J,.401),we=(z?.204:.296)+p(x,w,88+G)*.183;if(O("box",J,.047,.401,.129,.025,.115,6846035),i(de,pe,we,.049),y==="Maru"){O("box",G*.23,.049,.319,.248,.019,.067,6714949);for(let Qe=0;Qe<4;Qe++)O("shrub",G*(.13+.059*Qe),.08,.32,.09,.08,.09,7902554)}}if(!z){for(let G=-1;G<=1;G++)O("slab",G*.049,.038,.386,.047,.005,.211,14933713);if(!D&&!a)for(let G of[-1,1]){let J=G*.21;for(let pe of[-1,1])O("box",J+pe*.071,.039,.167,.004,.004,.214,13880246);if(p(x,w,G+390)>.79)continue;let de=[14935264,4478049,9345438,2172722,13222577][(T+G+5)%5];O("box",J,.064,.172,.082,.034,.191,de),O("box",J,.088,.165,.073,.024,.107,2438203),O("box",J,.103,.163,.071,.006,.081,de);for(let pe of[-1,1])for(let we of[-1,1])O("box",J+pe*.037,.051,.17+we*.057,.015,.026,.031,1645602)}}return!0}return{loaded:f,place:_}}var{sin:zh,cos:K_,floor:u0,abs:h0,max:ra,min:ml}=Math;function eo(s){return s*s*(3-2*s)}function Ri(s,e){let t=u0(s),n=u0(e),i=eo(s-t),r=eo(e-n),o=City.hash;return(o(t,n,82)*(1-i)+o(t+1,n,82)*i)*(1-r)+(o(t,n+1,82)*(1-i)+o(t+1,n+1,82)*i)*r}function kh(s,e){let t=ra(h0(s),h0(e)),n=21.43+zh(.43*s+.38*e)*.77+1.33*(Ri(s*.25,e*.32)-.5);if(t<=19.6)return-.68;let i=eo(ml(1,ra(0,(t-19.6)/(n-19.6))));if(t<23.85)return-.68+i*.703;let r=t+.71*zh(.39*s-.62*e)+1.8*(Ri(s*.158,e*.14)-.5),o=eo(ml(1,ra(0,(t-23.85)/4.3))),a=eo(ml(1,ra(0,(r-23.7)/5.5))),c=eo(ml(1,ra(0,(r-31)/11))),l=s*.087+1.13*Ri(e*.079,s*.051),u=e*.087+1.31*Ri(s*.06,e*.1),d=Ri(l,u),f=Ri(l*2.46+3.85,u*2.46+1.27),p=Ri(l*5.77,u*5.77)*.39+Ri(l*13.53,u*13.53)*.15,g=(.41+d*2.33+f*.77)*a*(1-c*.87),_=(1.32+Ri(s*.068-7,e*.072)*4.13+3.72*d+1.41*f)*c;return-.68+i*.703+o*(g+_+p)}function f0(s,e,t,n,i){let r=new $e({roughness:.73,metalness:.06});r.onBeforeCompile=o=>{o.uniforms.time26=n.evening,o.uniforms.city27=n.facade,o.vertexShader=`varying vec3 farPos26;varying vec3 lot27;varying vec2 repeats27;varying vec2 farUV27;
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
    `)},e.farBuilding=[t,r];for(let o=0;o<3;o++){let a=o*Math.PI*.5,c=K_(a),l=zh(a);for(let u=-19;u<=19;u++){let d=Ri(u*.19,o*4.57);if(!(d<.235))for(let f=0;f<(i?2:3);f++){let p=City.hash(u,o*5+f,81),g=City.hash(u,o*5+f,37),_=u*1.04+f*.34,m=22.71+f*.867+.14*p,h=_*c-m*l,v=-_*l-m*c,b=kh(h,v);if(b>.66||b<0||p<.153)continue;let x=.34+(.35+p*(f===0?1.38:2.98))*d,w=[14473939,15922163,14015197,13746094][u+20+f&3],M=.64+g*.327,T=a+(g-.5)*.26;s("farBuilding",h,b+x*.5-.09,v,M,x+.18,.44+g*.136,w,0,T),s("box",h,b+x+.015,v,M+.016,.036,.471+g*.136,8753035,0,T),s("box",h+.099*c,b+x+.074,v-.099*l,.32,.119,.256,11907753,0,T),g>.37&&s("box",h-.22*c,b+x*.5,v+.22*l,.105,x+.08,.596,12040630,0,T)}}}}function d0(s,e){if(!s.houses.length)return[];let{dist:t}=City,n=(r,o)=>o.reduce((a,c)=>!a||t(r,c)<t(r,a)?c:a,null),i=[...s.houses].sort((r,o)=>t(r,{x:2,y:1})-t(o,{x:2,y:1}));return["\uC724\uC2AC","\uBBFC\uC7AC","\uC11C\uC740"].map((r,o)=>{let a=i[o%i.length],c=n(a,s.shops),l=n(a,s.parks),u=n(a,[s.shops,s.factories,s.schools][o]),d=["\uC0AC\uC9C4\uAC00","\uC815\uBE44\uC0AC","\uD559\uC0DD"][o],f=a,p="\uC9D1\uC5D0\uC11C \uC26C\uB294 \uC911";return e>=6&&e<9?(p=o===2?"\uB4F1\uAD50 \uC900\uBE44":"\uCD9C\uADFC \uC900\uBE44",e>7.5&&u&&(f=u,p=o===2?"\uB4F1\uAD63\uAE38":"\uCD9C\uADFC\uAE38")):e>=9&&e<17?e>=11&&e<14?o===1&&l?(f=l,p="\uACF5\uC6D0\uC5D0\uC11C \uB3C4\uC2DC\uB77D"):o===2?(f=u||a,p=u?"\uD559\uAD50\uC5D0\uC11C \uAE09\uC2DD":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):(f=c||a,p=c?"\uB2E8\uACE8 \uAC00\uAC8C\uC5D0\uC11C \uC810\uC2EC":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):u?(f=u,p=["\uACE8\uBAA9 \uC0AC\uC9C4 \uCD2C\uC601","\uC7A5\uBE44 \uC810\uAC80","\uC624\uD6C4 \uC218\uC5C5"][o],o===2&&e<11&&(p="\uC624\uC804 \uC218\uC5C5")):p=o===2?"\uC9D1\uC5D0\uC11C \uACF5\uBD80":"\uC9D1\uC5D0\uC11C \uC791\uC5C5":e>=17&&e<20?(f=e<18.5&&c?c:a,p=f===c?"\uC800\uB141 \uC7A5\uBCF4\uAE30":"\uC9D1\uC73C\uB85C \uB3CC\uC544\uAC00\uB294 \uAE38"):e>=20&&e<23&&l?(p=["\uC57C\uACBD \uCD2C\uC601","\uACF5\uC6D0 \uB2EC\uB9AC\uAE30","\uC800\uB141 \uC0B0\uCC45"][o],f=l):(e>=23||e<6)&&(p="\uCDE8\uCE68 \uC911"),{name:r,job:d,task:p,place:f}})}function p0(s){let e=["\uD30C\uB3C4\uCEE4\uD53C","\uD574\uC194\uC11C\uC810","\uC740\uD558\uBD84\uC2DD","\uB9C8\uB8E8\uC57D\uAD6D","\uD574\uC194\uC0AC\uC9C4\uAD00","\uBC14\uB2E4\uC2DD\uB2F9","\uB2EC\uBE5B\uC81C\uACFC","\uBB3C\uACB0\uC0C1\uD68C"],t=["#69412e","#204c56","#9b3420","#146653","#242c3d","#1d476a","#9b602b","#22423f"],n=document.createElement("canvas");n.width=1024,n.height=3072;let i=n.getContext("2d");i.textAlign="center",i.textBaseline="middle";for(let f=0;f<=24;f++){let p=f*114;if(f<16&&(i.fillStyle=f<8?t[f]:"#213648",i.fillRect(0,p,1024,110),i.fillStyle=f<8?"#ffc986":"#77ccb8",i.fillRect(16,p+8,6,94),i.fillRect(1002,p+8,6,94)),i.fillStyle="#fff7e9",i.font='bold 80px "Apple SD Gothic Neo","Malgun Gothic",sans-serif',f<8){let g=Array.from(e[f]);g.forEach((_,m)=>i.fillText(_,512+(m-(g.length-1)/2)*132,p+60))}else f<16?i.fillText("\uD574\uC194  "+(93+f)+"\uB3D9",512,p+60):f===16?i.fillText("30",512,p+56):(i.fillStyle="#273f50",i.font='bold 66px "Apple SD Gothic Neo",sans-serif',i.fillText(String(84+f),512,p+56))}let r=new En(n);r.colorSpace=It,r.anisotropy=4;let o=new ut(new vt,new yt({map:r,alphaTest:.45,toneMapped:!1}));s.add(o);let a=[],c=[],l=[];function u(f,p,g,_,m,h,v,b=!1){let x=a.length/3,w=Math.cos(v),M=Math.sin(v);for(let[T,C]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(p+T*m*w/2-(b?C*h*M/2:0),g+(b?0:C*h/2),_-T*m*M/2-(b?C*h*w/2:0)),c.push(.5+T*(f>=17?.08:b?.063:.498),1-(f*114+55-52*C)/n.height);l.push(x,x+1,x+2,x,x+2,x+3)}function d(){o.geometry.dispose(),o.geometry=new vt,o.geometry.setAttribute("position",new tt(a,3)),o.geometry.setAttribute("uv",new tt(c,2)),o.geometry.setIndex(l.slice()),o.visible=l.length>0,a.length=c.length=l.length=0}return{sign:u,flush:d}}window.makeHarbor=(s=0)=>{let{key:e,land:t,hash:n,clamp:i,dirs:r}=City,{sin:o,cos:a,PI:c,round:l,floor:u}=Math,d=document.getElementById("world"),f=matchMedia("(pointer:coarse)").matches,p=f&&Math.min(innerWidth,innerHeight)>=700,g=f?!p:innerWidth<800,_=s||(g?1:!p&&innerWidth>=1200&&globalThis.navigator?.hardwareConcurrency>=8?3:2),m=_===1,h=new sl({canvas:d,antialias:!0,powerPreference:m?"low-power":"high-performance",alpha:!1}),v=1,b=0,x=0,w=0,M=performance.now();function T(Q){let me=Q-w;w=Q,!(me<=0||me>240||Q-M<9e3)&&(x++,me>(m?46:41)&&b++,!(x<90)&&(b>54&&v>.73&&(v=Math.max(.72,v*.88),C(),h.setSize(innerWidth,innerHeight,!1),Ce.camera=!0),x=b=0))}function C(){let Q=[0,98e4,26e5,41e5][_];h.setPixelRatio(Math.min(devicePixelRatio,[0,1.2,1.72,2][_],Math.sqrt(Q/(innerWidth*innerHeight)))*v)}C(),h.shadowMap.enabled=!0,h.shadowMap.type=lc,h.toneMapping=xc,h.toneMappingExposure=.98;let A=s0(h,_),y=1;h.shadowMap.autoUpdate=!1,d.style.imageRendering="auto";let S=new Us,E=new Ht(38,1,.065,185),R=k;E.layers.enable(1);let P=new ko,U=new xn(new R(0,1,0),0),L=new R,O=.5,D=.69,z=12,V=12,j=1,q=!1,te=!1,K=!0,ie=new Ft,W=new Ft,G=new Ft;S.add(ie,W,G);let J=new Ao(11847631,.0205);S.fog=J,S.background=J.color;let de=new ds(16772051,3.14),pe=new No(13493242,9207662,1.06),we=new ds(12048639,.25);we.position.set(7,3,-8),de.castShadow=!0,de.shadow.mapSize.setScalar(Math.min(h.capabilities.maxTextureSize,[0,1536,3072,4096][_]));let Qe=[0,10,13,15][_];Object.assign(de.shadow.camera,{left:-Qe,right:Qe,top:Qe,bottom:-Qe,near:1,far:55}),de.shadow.bias=-78e-6,de.shadow.normalBias=.0024,de.shadow.radius=2.25,S.add(pe,de,de.target,we);let N={value:new pt},le=Kp(N),xe=p0(S);Qp(S);let Z=new ln,X=new Wt(.5,.5,1,12),ae=$p(m),ee=new zs(.5,1,16),ue={value:new He(0,.029)},ce=le.stone,Se=le.glass,B=Jp(ue,N),I=[8360538,6916178,10333033,5797710,6654307,11713652,9084505,10200422],H=new Te,Y=new mt,oe={box:[Z,ce],glass:[Z,Se],rock:[ae,le.rock],pine:[ee,ce],pole:[X,ce],brick:[Z,le.brick],slab:[Z,le.pavement],roof:[Z,le.roof],asphalt:[Z,le.asphalt],lamp:[Z,new yt({color:16768670})],...B,...r0(ue,N,m),earthy:[Z,le.turf],disc:[new Wt(.5,.5,1,m?20:36),ce],drum:[new Wt(.5,.5,1,m?20:36),Se],rail:[new Wt(.5,.5,1,m?20:36,1,!0),ce],ring:[new Wt(.5,.5,1,36,1,!0),new yt({color:16768670})]};oe.ring[1]=oe.lamp[1];let re=oe.lamp[1],Ce={camera:!0},ye={},ze=1;function ge(){return ze=Math.imul(ze,1664525)+1013904223>>>0,ze/4294967296}function ve(Q,me,Le,ke,et,Ee,be,Pe,Ve=0,We=0,Me=0){(ye[Q]??(ye[Q]=[])).push([me,Le,ke,et,Ee,be,Pe,Ve,We,Me])}function Ne(Q,me,Le,ke,et,Ee,be,Pe=0){ve("box",Q,me,Le,ke,et,Ee,be,0,Pe)}function Ke(Q,me,Le,ke,et,Ee){ve("pole",Q,me,Le,ke,et,ke,Ee)}function Ye(Q,me=!0){for(let[Le,ke]of Object.entries(ye)){let[et,Ee]=oe[Le],be=ke.length*(et.index?et.index.count:et.attributes.position.count)/3,Pe=new Map;if(be>14e3)for(let Ve of ke){let We=u((Ve[0]+60)/(me?9:24))+","+u((Ve[2]+60)/(me?9:24)),Me=Pe.get(We);Me||Pe.set(We,Me=[]),Me.push(Ve)}else Pe.set("all",ke);for(let Ve of Pe.values()){let We=new St(et,Ee,Ve.length);/^(Villa|Maru|Corner|Pier)/.test(Le)&&(We.name=Le),We.castShadow=me&&!["ao","lamp","tuft"].includes(Le),We.receiveShadow=Le!=="ao",We.frustumCulled=Pe.size>1,(Le==="tuft"||Le==="ao"||Le==="shrub")&&We.layers.set(1),Le==="ao"&&(We.renderOrder=-2),Ve.forEach(([Me,qe,at,Ge,lt,Bt,Xt,zt,Tn,io],xi)=>{Y.position.set(Me,qe,at),Y.rotation.set(zt,Tn,io),Y.scale.set(Ge,lt,Bt),Y.updateMatrix(),We.setMatrixAt(xi,Y.matrix),We.setColorAt(xi,H.set(Xt))}),We.frustumCulled&&(We.computeBoundingSphere(),We.boundingSphere.radius+=.2),Q.add(We)}}ye={}}function Ue(Q,me,Le,ke=Le,et=.004){ve("ao",Q,et,me,Le,ke,1,16777215,-c/2)}function rt(Q,me,Le=.5,ke=0,et=!0){let Ee=ge(),be=Ee<.31,Pe=ge()*c,Ve=be?"fir":Ee>.7?"elm":"oak",We=be?[4612686,4481870,5072472,5928267][u(ge()*4)]:I[u(ge()*8)],Me=(be?.55+ge()*.17:.71+ge()*.36)*Le,qe=.82+.44*n(u(Q*43),u(me*36),410);if(et&&!be&&Le>.2&&Math.abs(Q)+Math.abs(me)<(m?8:15)){let Ge=ke===0?.022:ke,lt=Me*qe*(ke===0?.78:1.05);ve("branches",Q,Ge,me,lt,Le,lt,5982523,0,Pe),ve(Ve==="elm"?"canopy":"linden",Q,Ge,me,lt,Le,lt,We,0,Pe),Ue(Q,me,lt*1.32,lt*1.21,ke===0?.041:Math.max(.002,ke+.003));return}if(et){Ke(Q,ke+Le*.24,me,Le*.036,Le*.48,6311993);let Ge=ke===0;Ue(Q,me,Me*1.36,Me*1.26,Ge?.041:.003)}let at=et?m?3:4:2;for(let Ge=0;Ge<at;Ge++){let lt=Pe+Ge*c/at;ve(Ve,Q,ke+Le*.53,me,Me*(.93+ge()*.14),Le*1.06,1,We,Ge%2?.081:-.081,lt,0)}et&&!be&&(ve(Ve,Q,ke+Le*.71,me,Me*.79,Me*.71,1,We,-c*.5+.16,Pe,0),m||ve(Ve,Q,ke+Le*.55,me,Me*.73,Me*.58,1,We,-c*.5+.42,Pe+1.7,0))}let $=le.earth,Ae=(Q,me)=>Q>4.71&&Q<6.38&&Math.abs(me-3)<.73;function De(Q,me){let Le=u(Q),ke=u(me),et=Q-Le,Ee=me-ke,be=(Pe,Ve)=>+t(Pe,Ve);return(be(Le,ke)*(1-et)+be(Le+1,ke)*et)*(1-Ee)+(be(Le,ke+1)*(1-et)+be(Le+1,ke+1)*et)*Ee}function Xe(Q,me){let Le=De(Q,me),ke=o(17*Q+me*5)*a(12*me-Q*3);return Math.max(Math.abs(Q),Math.abs(me))>19.6?kh(Q,me):Le>.6?-.014+(1-Le)*.02:-.02+(.6-Le)*(-.96+ke*.25)}function Re(){let Q=new Vt(96,96,m?248:412,m?248:412);Q.rotateX(-c/2);let me=Q.attributes.position,Le=[],ke=new Te;for(let Ee=0;Ee<me.count;Ee++){let be=me.getX(Ee),Pe=me.getZ(Ee),Ve=Xe(be,Pe);me.setY(Ee,Ve);let We=De(be,Pe);ke.set(Ve>.1?Ve>3.6?5465962:2705474:We>.68?8556884:We>.39?11312769:4292480);let Me=.91+.11*ge()+.12*o(be*2)*a(Pe*3)+.07*o(be*1.34+Pe*.88);ke.multiplyScalar(Me),Le.push(ke.r,ke.g,ke.b)}Q.setAttribute("color",new tt(Le,3)),Q.computeVertexNormals();let et=new ut(Q,$);et.receiveShadow=!0,ie.add(et);for(let Ee=0;Ee<(m?3300:6800);Ee++){let be=(ge()-.5)*71,Pe=(ge()-.5)*71,Ve=Xe(be,Pe);if(Ve>.38&&ge()<.78){let We=.184+ge()*.204,Me=m?2:4;for(let qe=0;qe<Me;qe++){let at=be+.306*o(qe*2.41)*ge(),Ge=Pe+.315*a(qe*2.41)*ge(),lt=Xe(at,Ge),Bt=We*(.65+.61*ge());ve(ge()>.54?"fir":"elm",at,lt+.198*Bt,Ge,Bt*.94,Bt*.921,1,[5006409,6718297,6322002,6783313][u(ge()*4)],0,ge()*c)}}else if(Ve<-.1&&Ve>-.28){if(Ae(be,Pe))continue;let We=ge()*.18+.036;ve("rock",be,Ve+.05,Pe,We,We*.83,We*.93,ge()<.5?7041382:9209457,ge(),ge(),ge())}}for(let Ee=-15;Ee<17;Ee++)for(let be=-14;be<=14;be++)if(t(Ee,be)){for(let[Pe,Ve]of r)if(!t(Ee+Pe,be+Ve))for(let We=0;We<16;We++){let Me=ge()-.5,qe=.5+ge()*.34,at=Ee+Pe*qe+Ve*Me,Ge=be+Ve*qe-Pe*Me,lt=.033+ge()**1.67*.201,Bt=Xe(at,Ge);Ae(at,Ge)||Bt<-.44||at>1.9&&at<10.7&&Math.abs(Ge+1)<.67||ve("rock",at,Math.max(Bt,-.215),Ge,lt*1.85,lt*.89,lt*1.5,[6446415,10789005,9079934,4413015][We%4],ge(),ge(),ge())}}f0(ve,oe,Z,le,m),Ye(ie,!1)}Re();let _e=new vt,je=m?1050:3400,ct=new Float32Array(je*6);for(let Q=0;Q<je;Q++){let me=(ge()-.5)*18,Le=ge()*7,ke=(ge()-.5)*18;ct.set([me,Le,ke,me+.026,Le-.113,ke+.009],6*Q)}_e.setAttribute("position",new Tt(ct,3));let xt=new Fs(_e,new us({color:13625582,transparent:!0,opacity:.29,depthWrite:!1}));xt.frustumCulled=!1,xt.visible=!1,S.add(xt);function At(Q){ne=Q,Zn(Q)}function Zn(Q){xt.visible=Q,le.wet.value=Q?1:0,le.asphalt.roughness=Q?.22:.93,le.pavement.roughness=Q?.39:.85,K=!0}let Pn=e0({mobile:m,coast:De,grain:le.grain});S.add(Pn.mesh);let oa=new Ci;function mi(Q,me,Le,ke=1){let et=new Ft;return et.position.set(me,.025,Le),S.add(et),et.scale.setScalar(ke),oa.parse(Q.buffer.slice(Q.byteOffset,Q.byteOffset+Q.byteLength),"",Ee=>{Ee.scene.traverse(be=>{if(be.isMesh){be.castShadow=be.receiveShadow=!0;let Pe=be.material.color.getHex();if([2705497,4355720,2705752].includes(Pe)||/294859|427688/.test(be.material.name)){let Ve=be.material.color.clone();be.material=Se.clone(),be.material.color.copy(Ve),be.material.onBeforeCompile=Se.onBeforeCompile,be.material.customProgramCacheKey=()=>"glass-landmark"}else{let Ve=be.material.color.clone();be.material=ce.clone(),be.material.color.copy(Ve),be.material.onBeforeCompile=ce.onBeforeCompile,be.material.customProgramCacheKey=()=>"cast-structure"}}}),et.add(Ee.scene),K=!0},Ee=>console.error("Model failed",Ee)),et}mi(t0,0,0,1.15);let nr=mi(n0,5.5,-1),ir=new yt({color:16768673});for(let Q of[-1,1]){let me=new pi(Array.from({length:57},(Le,ke)=>{let et=ke/56;return new R(6*et-3,.052+5.04*et*(1-et),Q*(.424-.066*o(c*et)))}));nr.add(new ut(new Vs(me,56,.009,5,!1),ir))}let _s=new ut(new Wt(.086,.086,.134,16),new yt({color:16765840}));_s.position.set(7,1.485,-5),S.add(_s);let dn=new Map,{garden:aa,road:sr,building:ca,wharf:la}=Gp({shape:ve,block:Ne,pole:Ke,shadow:Ue,tree:rt,rnd:ge,heightMap:dn,key:e}),to=[],rr="",Ln,or="",ar=[],cr=Lp({scene:S,boxG:Z,mobile:m,grain:le.grain}),F=null,ne=!1,he=c0(S,()=>K=!0),fe=Np(n,m),se=Fp({scene:S,boxG:Z,mobile:m,solid:ce,streets25:he}),Ie=Up({scene:S,sun:de,sky:pe,bounce:we,fog:J,palette:le,lamps:re,grain:le.grain,mobile:m}),Be=Op({shape:ve,block:Ne,pole:Ke,shadow:Ue,tree:rt,heightMap:dn,key:e,mobile:m,sign:xe.sign}),Ze=l0({style:oe,palette:le,shape:ve,shadow:Ue,tree:rt,heightMap:dn,key:e,mobile:m,sign:xe.sign,ready(){rr="",Ln&&ht&&xl(Ln,ht,jn)}}),Fe=i0(E,L,fe,cr.target),Je=null,ot=null,nt=rp(S).then(Q=>Mp(S,Q,m)).then(Q=>(ot=Q,le.applyScans(Q.maps),rr="",K=!0,Ln&&ht&&xl(Ln,ht,jn),!0)).catch(Q=>(console.warn("\uC2E4\uC0AC \uC7AC\uC9C8\uC744 \uC77D\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uAC74\uBB3C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",Q),!1)),ht,Et=-1,Ot=null,Ut=0,Ct=new jr(1,1,1,1,.16),it=Ct.clone(),Rt=it.getAttribute("position");for(let Q=0;Q<Rt.count;Q++){let me=Rt.getY(Q)+.5;Rt.setX(Q,Rt.getX(Q)*(1-.29*me)-.056*me),Rt.setZ(Q,Rt.getZ(Q)*(1-.139*me))}it.computeVertexNormals();let _t=new $e({roughness:.35,metalness:.24}),Sn=new $e({roughness:.18,metalness:.26}),si=new St(Ct,_t,120),en=new St(it,Sn,120),pn=new St(Z,_t,1200),Pt=new St(X,_t,480);S.add(pn,Pt),pn.frustumCulled=Pt.frustumCulled=!1,S.add(si,en),si.frustumCulled=en.frustumCulled=!1;let Dn=new $e({color:1514269,roughness:.82}),rn=new St(X,Dn,480),Kt=new St(Z,new yt,480),tn=new St(Ct,_t,120);for(let Q of[rn,Kt,tn])Q.frustumCulled=!1,S.add(Q);let lr=[15658730,1909030,11120563,16119022,5989226,2375775,14277593,9185826,3422526,13223354,3103324,12159804],zn=new St(oe.ao[0],oe.ao[1],120);zn.frustumCulled=!1,S.add(zn);let ys=new St(Z,_t,4560);ys.frustumCulled=!1,S.add(ys);function m0(Q,me,Le){let ke=me.hour>=6&&me.hour<9||me.hour>=17&&me.hour<20;he.begin(),fe.step(Q,(ke?.82:1)*(xt.visible?.89:1)),se.update(fe,me,xt.visible,L,Le,Ln,E.position);let et=0,Ee=0;ir.visible=_s.visible=me.lamps>.04,ir.color.set(10081791).multiplyScalar(me.lamps*1.56),_s.material.color.set(16764541).multiplyScalar(me.lamps*(1.8+Math.pow(Math.max(0,a(Le*1.5)),12)*5));let be=0;for(let Pe of fe.cars){let kn=function(kt,oi,Ms,Ss,ro,I0,P0,L0,qh,D0=!1){Y.position.set(Ve+Ms*Me-ro*qe,Ss,We+Ms*qe+ro*Me),Y.rotation.set(0,-Math.atan2(qe,Me),0),D0&&Y.rotateX(c/2),Y.scale.set(I0,P0,L0),Y.updateMatrix(),kt.setMatrixAt(oi,Y.matrix),qh!=null&&kt.setColorAt(oi,H.set(qh))},[Ve,We,Me,qe]=hl(Pe),at=-Math.atan2(qe,Me),Ge=Math.hypot(Me,qe)||1;Me/=Ge,qe/=Ge;let lt=!Pe.bus&&be%7===2,Bt=!Pe.bus&&be%7===4,Xt=!Pe.bus&&!lt&&(be%3===1||Bt),zt=Pe.bus?.318:Xt?.207:.188,Tn=Pe.bus?.096:Xt?.089:.081,io=Pe.bus?.084:Xt?.047:.037,xi=.044+io/2,$i=Pe.bus?jn>=2?1150875:2455205:lr[be%lr.length];lt&&($i=16162861),Bt&&($i=15132900),Y.position.set(Ve,.0183,We),Y.rotation.set(-c/2,0,at,"XYZ"),Y.scale.set(zt*1.39,Tn*1.72,1),Y.updateMatrix(),zn.setMatrixAt(be,Y.matrix),se.headlamp(Ve,We,Me,qe,at,zt,Pe.brake);let Kn=(...kt)=>kn(ys,et++,...kt),Jn=!Bt&&!Pe.bus&&he.vehicle(Ve,We,at,zt,Tn,Xt,$i,Kn);Jn||kn(si,Ee,0,xi-.012,0,zt,io,Tn,$i);let Pi=xi+io*.5-.012,so=Pe.bus?.041:.029;if(Jn||kn(en,Ee,-.007,Pi+so*.37,0,zt*(Pe.bus?.997:Xt?.804:.704),so,Tn*.951,2637903),Jn||kn(tn,Ee++,-.013,Pi+so*.88,0,zt*(Pe.bus?.776:Xt?.54:.452),.006,Tn*.788,$i),lt)Kn(-.017,Jn?.081:Pi+.033,0,.029,.006,.043,1581093),Kn(-.017,Jn?.086:Pi+.04,0,.025,.009,.035,16768899);else if(Bt){Kn(-.043,.109,0,.132,.094,.096,15263971),Kn(-.043,.107,0,.132,.012,.097,2316422),Kn(-.11,.112,0,.003,.077,.003,4544871);for(let kt of[-1,1])Kn(-.11,.103,.026*kt,.004,.059,.003,6779251)}else if(Pe.bus){for(let kt=0;kt<5;kt++)Kn(-.122+.051*kt,Pi+.014,0,.006,.038,.092,1054752);Kn(-.051,Pi+.043,0,.078,.011,.061,13096151),Kn(.015,.077,0,.271,.014,.097,15328463)}else be%2===0&&(Kn(-zt*.502,xi-.012,0,.006,.009,.026,7982305),Kn(-zt*.44,Pi+.003,0,.021,.005,.068,$i));for(let kt=0;kt<2;kt++){let oi=kt?1:-1;kn(pn,be*10+kt,oi*(zt*.5-.002),.042,0,.008,.01,Tn*.86,2370353),kn(pn,be*10+2+kt,-.013,Jn?.061:Pi+so*.33,oi*Tn*.437,.005,Jn?.018:so*.91,.005,Jn?2633778:$i),kn(pn,be*10+4+kt,zt*.185,Jn?.059:Pi+.003,oi*(Tn*.5+.003),.012,.006,.008,$i),kn(pn,be*10+6+kt,-zt*.182,Jn?.032:xi-.016,oi*Tn*.495,zt*.38,.003,.002,3555400)}kn(pn,be*10+8,zt*.489,xi-.012,0,.008,.012,Tn*.42,2369833),kn(pn,be*10+9,-zt*.499,xi-.012,0,.005,.009,.024,14802380);for(let kt=0;kt<4;kt++){let oi=kt%2?1:-1,Ms=kt>1?1:-1,Ss=Pe.bus?.019:Xt?.0158:.0141,ro=.017+Ss;kn(rn,4*be+kt,Ms*zt*.31,ro,oi*Tn*.474,Ss*2,.011,Ss*2,null,!0),kn(Pt,4*be+kt,Ms*zt*.31,ro,oi*(Tn*.474+.006),Ss*1.39,.002,Ss*1.39,9806505,!0),kn(Kt,4*be+kt,Ms*zt*.49,Jn?.045:xi-.01,oi*Tn*.337,.008,Jn?.004:.009,.017,Ms===1?te?16772543:14475740:Pe.brake?16722957:9442312)}be++}zn.count=be,zn.instanceMatrix.needsUpdate=!0,ys.count=et,ys.instanceMatrix.needsUpdate=!0,ys.instanceColor&&(ys.instanceColor.needsUpdate=!0),se.finish(),he.end();for(let Pe of[si,en,tn,rn,Kt,pn,Pt])Pe.count=Pe===pn?be*10:Pe===rn||Pe===Pt||Pe===Kt?be*4:Ee,Pe.instanceMatrix.needsUpdate=!0,Pe.instanceColor&&(Pe.instanceColor.needsUpdate=!0)}let Vh=Bp(S,Z,ce,dn),g0=Vp(S),{upgrade:x0,boulevard:v0,tower:_0}=kp({shape:ve,block:Ne,pole:Ke,tree:rt,shadow:Ue,heightMap:dn,key:e,mobile:m}),gl=Hp({shape:ve,shadow:Ue,tree:rt,heightMap:dn,key:e,mobile:m}),jn=0,y0=new $e({color:15657693});function xl(Q,me,Le=City.era(Q)){jn=Le,Ln=Q,ht=me,cr.rebuild(Q,me),fe.reset(me),or="";let ke=City.linesOf(Q).join("#")+"-"+jn+"-"+Q.blank+JSON.stringify(me.arr.map(Ee=>[Ee.x,Ee.y,Ee.t,City.tier(Ee),Ee.v,Ee.build!=null,Ee.m33]));if(ke===rr)return;rr=ke;for(let Ee of W.children)Ee.dispose?.();W.clear(),G.clear(),dn.clear(),to=[],ar=[],gl.clear(),se.rebuild(me);let et=new Set(City.stationsOf(Q));nr.visible=!Q.blank,Je=ot?Sp(Q):null,ot?.attach(Je);for(let Ee=-19;Ee<=19;Ee++)for(let be=-18;be<=18;be++){let Pe=e(Ee,be),Ve=Q.tiles[Pe],We=t(Ee,be);if(ze=u(n(Ee,be,5)*1e9),!Ve){if(!We)continue;let Me=r.some(([Ge,lt])=>Q.tiles[e(Ee+Ge,be+lt)]),qe=Math.abs(Ee)<=6&&Math.abs(be)<=6,at=u(Me?ge()*3:(qe?1:3)+ge()*4+o(Ee*.97+be*2.17)*2.8);m&&Math.abs(Ee)+Math.abs(be)>15&&(at=Math.ceil(at*.56));for(let Ge=0;Ge<at;Ge++){let lt=Ee+ge()*.84-.42,Bt=be+ge()*.84-.42;rt(lt,Bt,(.395+ge()*.487)*(Me?.78:1.01),-.05,Me||Math.abs(Ee)+Math.abs(be)<14)}if(!m&&Math.abs(Ee)+Math.abs(be)<14)for(let Ge=0;Ge<(Me?6:4);Ge++){let lt=Ee+ge()*.86-.43,Bt=be+ge()*.86-.43;rt(lt,Bt,.068+ge()*.12,-.012,!1)}if(Math.abs(Ee)+Math.abs(be)<(m?9:16))for(let Ge=0;Ge<(m?5:14);Ge++){let lt=Ee+ge()-.5,Bt=be+ge()-.5;if(De(lt,Bt)<.79)continue;let Xt=.036+.064*ge();ve("tuft",lt,-.018,Bt,.136,Xt,.136,I[u(ge()*8)],0,ge()*c)}!Me&&ge()<.24&&!Ae(Ee,be)&&ve("rock",Ee,-.012,be,.271,.145,.22,9145981,ge(),ge(),0);continue}if(Ve.build!=null){me.conn.has(Pe)||ar.push([Ee,be,1.26]);continue}if(Ve.t==="road"){let Me=0;r.forEach(([at,Ge],lt)=>{Q.tiles[e(Ee+at,be+Ge)]?.t==="road"&&(Me+=1<<lt)});let qe=et.has(Pe);if(sr(Ee,be,Me,!We,qe),(Me===5||Me===10)&&Math.abs(Ee+be)%3===1)for(let at of[-1,1]){let Ge=Me===5?at*c/2:at===1?0:c;xe.sign(16,Ee+.12*a(Ge)+.149*o(Ge),.0187,be+.12*o(Ge)-.149*a(Ge),.106,.18,-Ge,!0)}if(!qe&&We&&(Me===5||Me===10))for(let at=0;at<(m?4:10);at++){let Ge=at%2===0?1:-1,lt=ge()*.96-.48,Bt=Ge*(.406+ge()*.071);ve("tuft",Ee+(Me===5?lt:Bt),.002,be+(Me===5?Bt:lt),.092,.023+ge()*.02,.09,I[u(ge()*8)],0,ge()*c)}qe?Pp(Ee,be,!!(Me&2),ve):v0(Ee,be,Me,jn,!We)}else if(Ve.m33&&City.marks[Ve.m33])gl.place(Ve,G,Q.tiles);else if(Ve.t==="park"){aa(Ee,be,Ve.v);for(let Me=0;Me<(m?7:27);Me++){let qe=ge()*.85-.425,at=ge()*.85-.425;Math.abs(Math.abs(qe)-Math.abs(at))>.087&&qe*qe+at*at>.059&&ve("tuft",Ee+qe,.012,be+at,.14,.026+ge()*.044,.137,I[u(ge()*8)],0,ge()*c)}}else Je&&(Pe===Je.shop||Pe===Je.home)?dn.set(Pe,Pe===Je.shop?.5:1.78):City.district(Ve,jn)?_0(Ve,jn,Q.tiles):!Ze.place(Ve,jn,Q.tiles)&&!Be(Ve,jn,Q.tiles)&&(ca(Ve),x0(Ve,jn));if(me.conn.has(Pe)||ar.push([Ee,be,(dn.get(Pe)||.1)+.17]),Ve.t==="wind"){let Me=new Ft;Me.position.set(Ee,1.48,be+.11);for(let qe=0;qe<3;qe++){let at=qe*c*2/3,Ge=new ut(Z,y0);Ge.scale.set(.039,.537,.023),Ge.position.set(-o(at)*.28,a(at)*.28,0),Ge.rotation.z=at,Me.add(Ge)}G.add(Me),me.conn.has(Pe)&&to.push(Me)}}!Q.blank&&!Q.tiles["5,3"]&&!Q.tiles["6,3"]&&la(5.17,3),xe.flush(),Ye(W),Vh(me.sites,me.conn,-1,!0),K=!0,or=""}let no=new Ft;S.add(no);function Ji(Q,me,Le,ke=.05,et=.943,Ee=.017){if(!Q.length)return;let be=new yt({color:me,transparent:!0,opacity:Le,depthWrite:!1,depthTest:ke===.05}),Pe=new St(Z,be,Q.length);Pe.frustumCulled=!1,Q.forEach(([Ve,We,Me],qe)=>{Y.position.set(Ve,Me||ke,We),Y.rotation.set(0,0,0),Y.scale.set(et,Ee,et),Y.updateMatrix(),Pe.setMatrixAt(qe,Y.matrix)}),no.add(Pe)}let ua=[],Hh=[10682318,16738639].map(Q=>new yt({color:Q,transparent:!0,opacity:.69,depthTest:!1,depthWrite:!1}));function b0(Q,me,Le,ke,et){let Ee=me+q+(Q.used>Q.power);if(Ee!==or){for(let Me of no.children)Me.material.dispose(),Me.dispose();no.clear(),or=Ee;let Pe=[],Ve=[],We=[];if(me==="metro"){let Me=[];for(let[qe,at]of Q.traffic.loads)(at>=75?Ve:at>=40?Me:Pe).push(City.xy(qe));Ji(Pe,3989418,.5,.065,.61),Ji(Ve,16728622,.79,.065,.69),Ji(Me,16755995,.67,.065,.66)}else if(q||me!=="hand"&&me!=="clear"){for(let Me=-19;Me<=19;Me++)for(let qe=-18;qe<=18;qe++){let at=e(Me,qe);if(typeof q=="string"){let Ge=Ln.tiles[at],lt=City.served(Q,q,Me,qe);Ge?.t==="home"&&Ge.build==null?(lt&&Q.conn.has(at)?Pe:Ve).push([Me,qe]):t(Me,qe)&&lt&&We.push([Me,qe]);continue}if(q){Ln.tiles[at]&&(Q.conn.has(at)?Pe:Ve).push([Me,qe]);continue}Ln.tiles[at]||!t(Me,qe)&&me!=="road"||(me!=="road"&&r.some(([Ge,lt])=>Q.roads.has(e(Me+Ge,qe+lt))||Q.roads.has(e(Me+Ge*2,qe+lt*2))||Q.roads.has(e(Me+Ge+lt,qe+Ge+lt))||Q.roads.has(e(Me+Ge+lt,qe-Ge-lt)))?Pe.push([Me,qe]):We.push([Me,qe]))}Ji(Pe,3799739,.5,.062),Ji(Ve,16738644,.64,.063),Ji(We,typeof q=="string"?6086629:12244454,.18,.064)}Ji(ar,16736315,.98,.083,.116,.17),Q.used>Q.power&&Ji(Q.houses.slice(0,10).map(Me=>[Me.x,Me.y,dn.get(e(Me.x,Me.y))+.1]),16763698,.92,.082,.12,.15)}let be=et?.length?et:Le?[Le]:ke?[ke]:[];for(let Pe=0;Pe<Math.max(ua.length,be.length);Pe++){if(!ua[Pe]){let qe=new ut(Z,Hh[0]);qe.renderOrder=4,S.add(qe),ua.push(qe)}let Ve=ua[Pe];if(Ve.visible=!ri&&Pe<be.length,!Ve.visible)continue;let[We,Me]=be[Pe];Ve.position.set(We,.065,Me),Ve.scale.set(.99,.026,.99),Ve.material=Hh[(me==="metro"?City.quote(Ln,Q,e(We,Me)).error:me==="clear"||me!=="hand"&&(City.check(Ln,me,We,Me)||me!=="road"&&!City.accessRoad(Q.roads,We,Me)))?1:0],Ve.material.opacity=me==="hand"?.2:.68}}let Ii=!1;function gi(){if(Fe.active){Fe.update(0),Ce.camera=!0;return}z=V/j,E.position.set(L.x+o(O)*a(D)*z,(Ii?L.y:0)+o(D)*z,L.z+a(O)*a(D)*z),E.lookAt(L),E.updateMatrixWorld(),Ce.camera=!0}function M0(Q){Ut=typeof Q=="boolean"?Q?2:1:Q,K=!0}function Gh(){C(),E.aspect=innerWidth/innerHeight,Ii&&(E.fov=E.aspect<.85?60:46),E.updateProjectionMatrix(),h.setSize(innerWidth,innerHeight,!1);let Q=V;V=i(15.55/Math.sqrt(E.aspect*.68),13.35,16.75),Ii&&(j*=V/Q),gi()}function Wh(Q=0,me=0,Le=!1){L.set(Q+(Le?0:innerWidth<650?.68:2.22),0,me+(Le?0:-.13)),Le||(j=1,O=.57,D=innerWidth<650?.62:.552),gi()}let bs=null,ri=!1;function S0(Q){if(ri||(bs={aim:L.clone(),az:O,zoom:j,tilt:D}),ri=Q>=0,Ii=Q===4&&!!Je,Fe.select(Q,ht),Ii){let{eye:Le,target:ke,fov:et}=Tp(Je,E.aspect<.85);L.set(...ke);let Ee=new R(...Le).sub(L);O=Math.atan2(Ee.x,Ee.z),D=Math.asin(Ee.y/Ee.length()),j=V/Ee.length(),E.near=.018,E.fov=et,E.updateProjectionMatrix(),gi();return}if(Fe.active){gi();return}if(!ri){bs&&(L.copy(bs.aim),O=bs.az,j=bs.zoom,D=bs.tilt),bs=null,Et=-1,Ot=null,At(!1),gi();return}let me=E.aspect<.9;Q===0?(L.set(me?1.38:2.18,.29,-.56),O=.69,D=.392,j=me?.82:.97):Q===1?(L.set(me?4.51:4.35,.66,-.83),O=.72,D=.243,j=V/(me?11.2:8.37)):Q===4?(L.set(2,.24,1.27),O=.19,D=.182,j=V/(me?3.41:2.87)):Q===3?(L.set(5.11,.25,2.86),O=.56,D=.205,j=V/(me?5.8:4.42)):(L.set(.03,1.29,-.03),O=-.36,D=.251,j=V/(me?6.63:6.02)),gi()}function vl(Q,me){return P.setFromCamera({x:2*Q/innerWidth-1,y:1-2*me/innerHeight},E),P.ray.intersectPlane(U,new R)||L.clone()}let _l=new An,yl=new R;function T0(Q,me,Le=!1){let ke=vl(Q,me),et=l(ke.x),Ee=l(ke.z);if(Le){let be=E.position.distanceToSquared(ke);for(let[Pe,Ve]of dn){let We=Ln.tiles[Pe],Me=We.build!=null?.43:We.t==="wind"?.14:.35;_l.min.set(We.x-Me,0,We.y-Me),_l.max.set(We.x+Me,Ve,We.y+Me),P.ray.intersectBox(_l,yl)&&yl.distanceToSquared(E.position)<be&&(et=We.x,Ee=We.y,be=yl.distanceToSquared(E.position))}}return[et,Ee]}function Xh(){L.x=i(L.x,-19,19),L.z=i(L.z,-18,18),gi()}function w0(Q,me){if(Fe.active){Fe.turn(Q*.0048,-me*.0048);return}let Le=z*.689/innerHeight,ke=Le/Math.max(.26,o(D));L.x-=a(O)*Q*Le+o(O)*me*ke,L.z+=o(O)*Q*Le-a(O)*me*ke,Xh()}function A0(Q,me){if(Fe.active){Fe.turn(Q,-me);return}O+=Q,D=i(D+me,Ii?.015:ri?.16:.397,1.395),gi()}function E0(Q,me=innerWidth/2,Le=innerHeight/2){if(Fe.active){Fe.scale(Q);return}if(Ii){E.fov=i(2*Math.atan(Math.tan(E.fov*c/360)/Q)*180/c,13,98),E.updateProjectionMatrix(),Ce.camera=!0;return}let ke=vl(me,Le);j=i(j*Q,.45,5),gi(),L.add(ke.sub(vl(me,Le))),Xh()}function C0(Q){if(F=Q,Q==null)return;let me=E.aspect<.91;L.set(me?1.65:-.49,me?.44:.75,me?-.92:1.02),O=(me?.65:.79)+.105*Math.sin(Q*.084),D=me?.32:.228+.012*Math.sin(Q*.135),j=V/((me?14.51:12.32)+.46*Math.cos(Q*.112)),gi()}function R0(Q,me,Le,ke,et,Ee,be,Pe,Ve=ke){T(performance.now());let We=F!=null,Me=!ri&&me.hazard?.active?me.hazard.kind:"",qe=We?0:Et>=0?Et:City.season(Q);N.value.set(+(qe===0),+(qe===1),+(qe===2),+(qe===3||Me==="snow")),le.clock.value=Le,ue.value.set(Le,Me==="storm"?.185:Me==="snow"?.076:.043);let at=ne||Me==="storm"||!ri&&qe===1&&!Me&&Q.month%12===5&&Q.elapsed>3&&Q.elapsed<10;at!==xt.visible&&Zn(at);let Ge=We?City.lighting(Q,0,17.28):City.lighting(Q,Ut,Ot);te=Ge.lamps>.5,cr.render(Q,me,et==="metro"&&!ri,Le,ke,L,qe,at,ri,Ge.lamps),ot?.update(Ge,qe,xt.visible);let lt=Ii?3.3:Qe;de.shadow.camera.right!==lt&&(Object.assign(de.shadow.camera,{left:-lt,right:lt,top:lt,bottom:-lt}),de.shadow.camera.updateProjectionMatrix(),de.shadow.normalBias=Ii?95e-5:.0024,K=!0),Ie(Ge,L,xt.visible,Le)&&(K=!0),qe===3&&(J.color.lerp(H.set(12244709),.18*(1-Ge.dark)),pe.intensity*=1.1),Me==="heat"&&(J.color.lerp(H.set(16763275),.45*(1-Ge.dark)),J.density+=.018,de.color.lerp(H.set(16759928),.53*(1-Ge.dark))),Me==="snow"&&(J.color.lerp(H.set(12046558),.6*(1-Ge.dark)),J.density+=.038,pe.intensity*=1.19),Me==="storm"&&(de.intensity*=.72,J.density+=.012),me.sites.length&&Math.floor(Le*4)!==Math.floor((Le-ke)*4)&&(K=!0),Vh(me.sites,me.conn,Le),g0(jn,Le),gl.step(Le,Ge.lamps),m0(ke,Ge,Le),Fe.active&&(Fe.update(Ve),Ce.camera=!0);let Bt=Ce.camera||K;if(Pn.step(Le,Ge,de,Bt),Ce.camera=!1,to.forEach((Xt,zt)=>Xt.rotation.z=Le*.85+zt),xt.visible){xt.position.set(L.x,0,L.z);for(let Xt=0;Xt<ct.length;Xt+=6){let zt=ct[Xt+1]-ke*(Me==="storm"?5.4:3.43);ct[Xt+3]=ct[Xt]+(Me==="storm"?.092:.026),zt<-.16&&(zt+=7),ct[Xt+1]=zt,ct[Xt+4]=zt-.115}_e.attributes.position.needsUpdate=!0}no.visible=!ri&&!We,b0(me,et,Ee,be,Pe),K&&(h.shadowMap.needsUpdate=!0,K=!1),ot?.reflect(h,E,Pn.mesh,Bt,performance.now()),A(S,E,Ge,at,ri,We,y===1?3:y)}return Gh(),Wh(),{pin31(Q,me){let Le=new R(Q,.02,me).project(E);return[(Le.x+1)*innerWidth/2,(1-Le.y)*innerHeight/2]},canvas:d,get draw(){return{...h.info.render,...h.info.memory,programs:h.info.programs?.length}},resize:Gh,center:Wh,photoView:S0,title:C0,tour:Fe,level:_,materialsReady:nt,get hasFrontage(){return!!Je},modelsReady:he.loaded,buildingsReady:Ze.loaded,grade(Q){y=Q},residents:Q=>d0(ht,Q),preview(Q,me){Et=Q,Ot=me},available(Q){return Q===8?!cr.target.closed:Q===6?fe.cars.length>0:Q===5?ht.roads.size>0:!0},tileAt:T0,rebuild:xl,pan:w0,rotate:A0,magnify:E0,paint:R0,mode:M0,rain:At,get raining(){return ne},get showering(){return xt.visible},is3D:!0,get overlay(){return q},set overlay(Q){q=Q},get zoom(){return j},get night(){return te}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
