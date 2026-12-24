(()=>{var _f=0,$l=1,vf=2;var Ql=1,Ka=2,vi=3,Nn=0,on=1,Ct=2,Gi=0,Is=1,Ro=2,eu=3,tu=4,yf=5,rs=100,Mf=101,bf=102,Sf=103,Tf=104,wf=200,Af=201,Ef=202,Cf=203,Ta=204,wa=205,Rf=206,If=207,Pf=208,Lf=209,Df=210,Uf=211,Nf=212,Ff=213,Of=214,Ja=0,$a=1,Qa=2,Ps=3,ec=4,tc=5,nc=6,ic=7,nu=0,Bf=1,zf=2,Wi=0,kf=1,Vf=2,Hf=3,sc=4,Gf=5,Wf=6,Xf=7,kl="attached",qf="detached",iu=300,Ws=301,Xs=302,ds=303,rc=304,Io=306,vn=1e3,hi=1001,os=1002,tn=1003,oc=1004;var qs=1005;var qt=1006,Rr=1007;var Bn=1008;var zn=1009,su=1010,ru=1011,Ir=1012,ac=1013,yi=1014,Zn=1015,jn=1016,cc=1017,lc=1018,Pr=1020,ou=35902,au=35899,cu=1021,lu=1022,Sn=1023,xr=1026,Lr=1027,Dr=1028,uc=1029,uu=1030,hc=1031;var fc=1033,Po=33776,Lo=33777,Do=33778,Uo=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,_c=37492,vc=37496,yc=37808,Mc=37809,bc=37810,Sc=37811,Tc=37812,wc=37813,Ac=37814,Ec=37815,Cc=37816,Rc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Uc=36492,Nc=36494,Fc=36495,Oc=36283,Bc=36284,zc=36285,kc=36286;var Ls=2300,Ds=2301,Sa=2302,Vl=2400,Hl=2401,Gl=2402,Yf=2500;var hu=0,No=1,Ur=2,Zf=3200,jf=3201;var fu=0,Kf=1,Xi="",Et="srgb",nn="srgb-linear",ro="linear",Pt="srgb";var Rs=7680;var Wl=519,Jf=512,$f=513,Qf=514,du=515,ed=516,td=517,nd=518,id=519,Aa=35044,Kn=35048;var pu="300 es",ai=2e3,oo=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,to=Math.PI/180,Us=180/Math.PI;function ci(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function mu(s,e){return(s%e+e)%e}function fm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dm(s,e,t){return s!==e?(t-s)/(e-s):0}function no(s,e,t){return(1-t)*s+t*e}function pm(s,e,t,n){return no(s,e,1-Math.exp(-t*n))}function mm(s,e=1){return e-Math.abs(mu(s,e*2)-e)}function gm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _m(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vm(s,e){return s+Math.random()*(e-s)}function ym(s){return s*(.5-Math.random())}function Mm(s){s!==void 0&&(Lh=s);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(s){return s*to}function Sm(s){return s*Us}function Tm(s){return(s&s-1)===0&&s!==0}function wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Am(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Em(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function It(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:to,RAD2DEG:Us,generateUUID:ci,clamp:lt,euclideanModulo:mu,mapLinear:fm,inverseLerp:dm,lerp:no,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:_m,randFloat:vm,randFloatSpread:ym,seededRandom:Mm,degToRad:bm,radToDeg:Sm,isPowerOfTwo:Tm,ceilPowerOfTwo:wm,floorPowerOfTwo:Am,setQuaternionFromProperEuler:Em,normalize:It,denormalize:oi},Fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==f||l!==p||u!==g){let m=1-a,h=c*f+l*p+u*g+d*v,_=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,h*_);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let x=a*_;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,d=d*m+v*x,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),f=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=i+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new z,Dh=new En,at=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=i[0],m=i[3],h=i[6],_=i[1],y=i[4],x=i[7],w=i[2],T=i[5],A=i[8];return r[0]=o*v+a*_+c*w,r[3]=o*m+a*y+c*T,r[6]=o*h+a*x+c*A,r[1]=l*v+u*_+d*w,r[4]=l*m+u*y+d*T,r[7]=l*h+u*x+d*A,r[2]=f*v+p*_+g*w,r[5]=f*m+p*y+g*T,r[8]=f*h+p*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*d+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new at;function gu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sd(){let s=_r("canvas");return s.style.display="block",s}var Uh={};function vr(s){s in Uh||(Uh[s]=!0,console.warn(s))}function rd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(i.r=gr(i.r),i.g=gr(i.g),i.b=gr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nn]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}var gt=Cm();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nr,Ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=_r("canvas")),nr.width=e.width,nr.height=e.height;let i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rm=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fl(i[o].image)):r.push(fl(i[o]))}else r=fl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Im=0,dl=new z,Gt=class s extends Oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=hi,i=hi,r=qt,o=Bn,a=Sn,c=zn,l=s.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ci(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=iu;Gt.DEFAULT_ANISOTROPY=1;var ut=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,w=(h+1)/2,T=(u+f)/4,A=(d+v)/4,E=(g+m)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=T/i,r=E/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Gt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Qo.subVectors(this.max,Yr),ir.subVectors(e.a,Yr),sr.subVectors(e.b,Yr),rr.subVectors(e.c,Yr),$i.subVectors(sr,ir),Qi.subVectors(rr,sr),ws.subVectors(ir,rr);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-ws.z,ws.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,ws.z,0,-ws.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-ws.y,ws.x,0];return!pl(t,ir,sr,rr,Qo)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,ir,sr,rr,Qo))?!1:(ea.crossVectors($i,Qi),t=[ea.x,ea.y,ea.z],pl(t,ir,sr,rr,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new z,new z,new z,new z,new z,new z,new z,new z],ii=new z,$o=new yn,ir=new z,sr=new z,rr=new z,$i=new z,Qi=new z,ws=new z,Yr=new z,Qo=new z,ea=new z,As=new z;function pl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){As.fromArray(s,r);let a=i.x*Math.abs(As.x)+i.y*Math.abs(As.y)+i.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),u=n.dot(As);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Pm=new yn,Zr=new z,ml=new z,Cn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(ml)),this.expandByPoint(Zr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new z,gl=new z,ta=new z,es=new z,xl=new z,na=new z,_l=new z,as=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),es.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=es.dot(this.direction),c=-es.dot(ta),l=es.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*c-a,f=o*a-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let v=1/u;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(gl).addScaledVector(ta,f),p}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,i,r){xl.subVectors(t,e),na.subVectors(n,e),_l.crossVectors(xl,na);let o=this.direction.dot(_l),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(na.crossVectors(es,na));if(c<0)return null;let l=a*this.direction.dot(xl.cross(es));if(l<0||c+l>o)return null;let u=-a*es.dot(_l);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class s{constructor(e,t,n,i,r,o,a,c,l,u,d,f,p,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,d,f,p,g,v,m)}set(e,t,n,i,r,o,a,c,l,u,d,f,p,g,v,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=i,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,g=l*u,v=l*d;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,g=l*u,v=l*d;t[0]=f-v*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let i=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ts.crossVectors(n,Dn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ts.crossVectors(n,Dn)),ts.normalize(),ia.crossVectors(Dn,ts),i[0]=ts.x,i[4]=ia.x,i[8]=Dn.x,i[1]=ts.y,i[5]=ia.y,i[9]=Dn.y,i[2]=ts.z,i[6]=ia.z,i[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],h=n[14],_=n[3],y=n[7],x=n[11],w=n[15],T=i[0],A=i[4],E=i[8],S=i[12],b=i[1],M=i[5],C=i[9],R=i[13],U=i[2],L=i[6],P=i[10],O=i[14],N=i[3],B=i[7],k=i[11],W=i[15];return r[0]=o*T+a*b+c*U+l*N,r[4]=o*A+a*M+c*L+l*B,r[8]=o*E+a*C+c*P+l*k,r[12]=o*S+a*R+c*O+l*W,r[1]=u*T+d*b+f*U+p*N,r[5]=u*A+d*M+f*L+p*B,r[9]=u*E+d*C+f*P+p*k,r[13]=u*S+d*R+f*O+p*W,r[2]=g*T+v*b+m*U+h*N,r[6]=g*A+v*M+m*L+h*B,r[10]=g*E+v*C+m*P+h*k,r[14]=g*S+v*R+m*O+h*W,r[3]=_*T+y*b+x*U+w*N,r[7]=_*A+y*M+x*L+w*B,r[11]=_*E+y*C+x*P+w*k,r[15]=_*S+y*R+x*O+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*p-n*c*p)+v*(+t*c*p-t*l*f+r*o*f-i*o*p+i*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+h*(-i*a*u-t*c*d+t*a*f+i*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],h=e[15],_=d*m*l-v*f*l+v*c*p-a*m*p-d*c*h+a*f*h,y=g*f*l-u*m*l-g*c*p+o*m*p+u*c*h-o*f*h,x=u*v*l-g*d*l+g*a*p-o*v*p-u*a*h+o*d*h,w=g*d*c-u*v*c-g*a*f+o*v*f+u*a*m-o*d*m,T=t*_+n*y+i*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=_*A,e[1]=(v*f*r-d*m*r-v*i*p+n*m*p+d*i*h-n*f*h)*A,e[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*h+n*c*h)*A,e[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*p-n*c*p)*A,e[4]=y*A,e[5]=(u*m*r-g*f*r+g*i*p-t*m*p-u*i*h+t*f*h)*A,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*h-t*c*h)*A,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*p+t*c*p)*A,e[8]=x*A,e[9]=(g*d*r-u*v*r-g*n*p+t*v*p+u*n*h-t*d*h)*A,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*h+t*a*h)*A,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*p-t*a*p)*A,e[12]=w*A,e[13]=(u*v*i-g*d*i+g*n*f-t*v*f-u*n*m+t*d*m)*A,e[14]=(g*a*i-o*v*i-g*n*c+t*v*c+o*n*m-t*a*m)*A,e[15]=(o*d*i-u*a*i+u*n*c-t*d*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,g=r*d,v=o*u,m=o*d,h=a*d,_=c*l,y=c*u,x=c*d,w=n.x,T=n.y,A=n.z;return i[0]=(1-(v+h))*w,i[1]=(p+x)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(p-x)*T,i[5]=(1-(f+h))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(m-_)*A,i[10]=(1-(f+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=or.set(i[0],i[1],i[2]).length(),o=or.set(i[4],i[5],i[6]).length(),a=or.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],si.copy(this);let l=1/r,u=1/o,d=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ai,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===oo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ai,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ai)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===oo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new z,si=new et,Lm=new z(0,0,0),Dm=new z(1,1,1),ts=new z,ia=new z,Dn=new z,Oh=new et,Bh=new En,Fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Um=0,zh=new z,ar=new En,Pi=new et,sa=new z,jr=new z,Nm=new z,Fm=new En,kh=new z(1,0,0),Vh=new z(0,1,0),Hh=new z(0,0,1),Gh={type:"added"},Om={type:"removed"},cr={type:"childadded",child:null},vl={type:"childremoved",child:null},ht=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Fn,n=new En,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new at}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(jr,sa,this.up):Pi.lookAt(sa,jr,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),ar.setFromRotationMatrix(Pi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ht.DEFAULT_UP=new z(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new z,Li=new z,yl=new z,Di=new z,lr=new z,ur=new z,Wh=new z,Ml=new z,bl=new z,Sl=new z,Tl=new ut,wl=new ut,Al=new ut,ss=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ri.subVectors(i,t),Li.subVectors(n,t),yl.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Li),c=ri.dot(yl),l=Li.dot(Li),u=Li.dot(yl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Tl.setScalar(0),wl.setScalar(0),Al.setScalar(0),Tl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Tl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),Li.subVectors(e,t),ri.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;lr.subVectors(i,n),ur.subVectors(r,n),Ml.subVectors(e,n);let c=lr.dot(Ml),l=ur.dot(Ml);if(c<=0&&l<=0)return t.copy(n);bl.subVectors(e,i);let u=lr.dot(bl),d=ur.dot(bl);if(u>=0&&d<=u)return t.copy(i);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(lr,o);Sl.subVectors(e,r);let p=lr.dot(Sl),g=ur.dot(Sl);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ur,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Wh.subVectors(r,i),a=(d-u)/(d-u+(p-g)),t.copy(i).addScaledVector(Wh,a);let h=1/(m+v+f);return o=v*h,a=f*h,t.copy(n).addScaledVector(lr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ra={h:0,s:0,l:0};function El(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=mu(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return gt.workingToColorSpace(hn.copy(this),e),Math.round(lt(hn.r*255,0,255))*65536+Math.round(lt(hn.g*255,0,255))*256+Math.round(lt(hn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Et){gt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(ra);let n=no(ns.h,ra.h,t),i=no(ns.s,ra.s,t),r=no(ns.l,ra.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new _e;_e.NAMES=od;var Bm=0,Rn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Is,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=wa,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ni=zm();function zm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function km(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=lt(s,-65504,65504),Ni.floatView[0]=s;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function Vm(s){let e=s>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(s&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var br=class{static toHalfFloat(e){return km(e)}static fromHalfFloat(e){return Vm(e)}},Xt=new z,oa=new Fe,Hm=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Aa,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Aa&&(e.usage=this.usage),e}};var co=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gm=0,qn=new et,Cl=new ht,hr=new z,Un=new yn,Kr=new yn,$t=new z,xt=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?lo:co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Un.min,Kr.min),Un.expandByPoint($t),$t.addVectors(Un.max,Kr.max),Un.expandByPoint($t)):(Un.expandByPoint(Kr.min),Un.expandByPoint(Kr.max))}Un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)$t.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(e,l),$t.add(hr)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;let l=new z,u=new z,d=new z,f=new Fe,p=new Fe,g=new Fe,v=new z,m=new z;function h(E,S,b){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(l),d.sub(l),p.sub(f),g.sub(f);let M=1/(p.x*g.y-g.x*p.y);isFinite(M)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(M),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(M),a[E].add(v),a[S].add(v),a[b].add(v),c[E].add(m),c[S].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,S=_.length;E<S;++E){let b=_[E],M=b.start,C=b.count;for(let R=M,U=M+C;R<U;R+=3)h(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new z,x=new z,w=new z,T=new z;function A(E){w.fromBufferAttribute(i,E),T.copy(w);let S=a[E];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(T,S);let M=x.dot(c[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,M)}for(let E=0,S=_.length;E<S;++E){let b=_[E],M=b.start,C=b.count;for(let R=M,U=M+C;R<U;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new Tt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new et,Es=new as,aa=new Cn,qh=new z,ca=new z,la=new z,ua=new z,Rl=new z,ha=new z,Yh=new z,fa=new z,rt=class extends ht{constructor(e=new xt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Rl.fromBufferAttribute(d,e),o?ha.addScaledVector(Rl,u):ha.addScaledVector(Rl.sub(t),u))}t.add(ha)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(aa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(aa,qh)===null||Es.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],h=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,w=y;x<w;x+=3){let T=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);i=da(this,h,e,n,l,u,d,T,A,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=da(this,o,e,n,l,u,d,_,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],h=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,w=y;x<w;x+=3){let T=x,A=x+1,E=x+2;i=da(this,h,e,n,l,u,d,T,A,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let _=m,y=m+1,x=m+2;i=da(this,o,e,n,l,u,d,_,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Wm(s,e,t,n,i,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Nn,a),c===null)return null;fa.copy(a),fa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(fa);return l<t.near||l>t.far?null:{distance:l,point:fa.clone(),object:s}}function da(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ca),s.getVertexPosition(c,la),s.getVertexPosition(l,ua);let u=Wm(s,e,t,n,ca,la,ua,Yh);if(u){let d=new z;ss.getBarycoord(Yh,ca,la,ua,d),i&&(u.uv=ss.getInterpolatedAttribute(i,a,c,l,d,new Fe)),r&&(u.uv1=ss.getInterpolatedAttribute(r,a,c,l,d,new Fe)),o&&(u.normal=ss.getInterpolatedAttribute(o,a,c,l,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};ss.getNormal(ca,la,ua,f.normal),u.face=f,u.barycoord=d}return u}var Mn=class s extends xt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function g(v,m,h,_,y,x,w,T,A,E,S){let b=x/A,M=w/E,C=x/2,R=w/2,U=T/2,L=A+1,P=E+1,O=0,N=0,B=new z;for(let k=0;k<P;k++){let W=k*M-R;for(let Y=0;Y<L;Y++){let Q=Y*b-C;B[v]=Q*_,B[m]=W*y,B[h]=U,l.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[h]=T>0?1:-1,u.push(B.x,B.y,B.z),d.push(Y/A),d.push(1-k/E),O+=1}}for(let k=0;k<E;k++)for(let W=0;W<A;W++){let Y=f+W+L*k,Q=f+W+L*(k+1),J=f+(W+1)+L*(k+1),$=f+(W+1)+L*k;c.push(Y,Q,$),c.push(Q,J,$),N+=6}a.addGroup(p,N,S),p+=N,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=Ys(s[t]);for(let i in n)e[i]=n[i]}return e}function Xm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Zs={clone:Ys,merge:pn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},uo=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new z,Zh=new Fe,jh=new Fe,zt=class extends uo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,jh),t.subVectors(jh,Zh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,Ia=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(fr,dr,e,t);i.layers=this.layers,this.add(i);let r=new zt(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new zt(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new zt(fr,dr,e,t);a.layers=this.layers,this.add(a);let c=new zt(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new zt(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ho=class extends Gt{constructor(e=[],t=Ws,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ho(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Gi});r.uniforms.tEquirect.value=t;let o=new rt(i,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=qt),new Ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},kt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Aa,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new z,wr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),i=It(i,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Kh=new z,Jh=new ut,$h=new ut,jm=new z,Qh=new et,pa=new z,Il=new Cn,ef=new et,Pl=new as,po=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kl,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),e.ray.intersectsSphere(Il)!==!1&&(ef.copy(i).invert(),Pl.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Jh.fromBufferAttribute(i.attributes.skinIndex,e),$h.fromBufferAttribute(i.attributes.skinWeight,e),Kh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$h.getComponent(r);if(o!==0){let a=Jh.getComponent(r);Qh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(jm.copy(Kh).applyMatrix4(Qh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Gt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=tn,u=tn,d,f){super(null,o,a,c,l,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new et,Km=new et,mo=class s{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Km;tf.multiplyMatrices(a,t[r]),tf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new di(t,e,e,Sn,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},cs=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new et,nf=new et,ma=[],sf=new yn,Jm=new et,Jr=new rt,$r=new Cn,wt=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),sf.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),$r.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),nf.multiplyMatrices(n,pr),Jr.matrixWorld=nf,Jr.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,t.push(c)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(i*this.count),i,this.count,Dr,Zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ll=new z,$m=new z,Qm=new at,fn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ll.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qm.getNormalMatrix(e),i=this.coplanarPoint(Ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Cn,e0=new Fe(.5,.5),ga=new z,Er=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],h=r[11],_=r[12],y=r[13],x=r[14],w=r[15];if(i[0].setComponents(l-o,p-u,h-g,w-_).normalize(),i[1].setComponents(l+o,p+u,h+g,w+_).normalize(),i[2].setComponents(l+a,p+d,h+v,w+y).normalize(),i[3].setComponents(l-a,p-d,h-v,w-y).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,p-f,h-m,w-x).normalize();else if(i[4].setComponents(l-c,p-f,h-m,w-x).normalize(),t===ai)i[5].setComponents(l+c,p+f,h+m,w+x).normalize();else if(t===oo)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=e0.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ga.x=i.normal.x>0?e.max.x:e.min.x,ga.y=i.normal.y>0?e.max.y:e.min.y,ga.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ls=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new z,Da=new z,rf=new et,Qr=new as,xa=new Cn,Dl=new z,of=new z,Fs=class extends ht{constructor(e=new xt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)La.fromBufferAttribute(t,i-1),Da.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=La.distanceTo(Da);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(i),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;rf.copy(i).invert(),Qr.copy(e.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let h=u.getX(v),_=u.getX(v+1),y=_a(this,e,Qr,c,h,_,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),h=_a(this,e,Qr,c,v,m,g-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let h=_a(this,e,Qr,c,v,v+1,v);h&&t.push(h)}if(this.isLineLoop){let v=_a(this,e,Qr,c,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _a(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(La.fromBufferAttribute(a,i),Da.fromBufferAttribute(a,r),t.distanceSqToSegment(La,Da,Dl,of)>n)return;Dl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Dl);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var af=new z,cf=new z,Os=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)af.fromBufferAttribute(t,i),cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+af.distanceTo(cf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},us=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new et,Xl=new as,va=new Cn,ya=new z,Bs=class extends ht{constructor(e=new xt,t=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;lf.copy(i).invert(),Xl.copy(e.ray).applyMatrix4(lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let m=l.getX(g);ya.fromBufferAttribute(d,m),uf(ya,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,v=p;g<v;g++)ya.fromBufferAttribute(d,g),uf(ya,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uf(s,e,t,n,i,r,o){let a=Xl.distanceSqToPoint(s);if(a<t){let c=new z;Xl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bn=class extends Gt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends Gt{constructor(e,t,n=yi,i,r,o,a=tn,c=tn,l,u=xr,d=1){if(u!==xr&&u!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xo=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var sn=class s extends xt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],p=[],g=0,v=[],m=n/2,h=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function _(){let x=new z,w=new z,T=0,A=(t-e)/n;for(let E=0;E<=r;E++){let S=[],b=E/r,M=b*(t-e)+e;for(let C=0;C<=i;C++){let R=C/i,U=R*c+a,L=Math.sin(U),P=Math.cos(U);w.x=M*L,w.y=-b*n+m,w.z=M*P,d.push(w.x,w.y,w.z),x.set(L,A,P).normalize(),f.push(x.x,x.y,x.z),p.push(R,1-b),S.push(g++)}v.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){let b=v[S][E],M=v[S+1][E],C=v[S+1][E+1],R=v[S][E+1];(e>0||S!==0)&&(u.push(b,M,R),T+=3),(t>0||S!==r-1)&&(u.push(M,C,R),T+=3)}l.addGroup(h,T,0),h+=T}function y(x){let w=g,T=new Fe,A=new z,E=0,S=x===!0?e:t,b=x===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let M=g;for(let C=0;C<=i;C++){let U=C/i*c+a,L=Math.cos(U),P=Math.sin(U);A.x=S*P,A.y=m*b,A.z=S*L,d.push(A.x,A.y,A.z),f.push(0,b,0),T.x=L*.5+.5,T.y=P*.5*b+.5,p.push(T.x,T.y),g++}for(let C=0;C<i;C++){let R=w+C,U=M+C;x===!0?u.push(U,U+1,R):u.push(U+1,U,R),E+=3}l.addGroup(h,E,x===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class s extends sn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=class s extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new z,x=new z,w=new z;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],x),p(t[T+2],w),c(y,x,w,_)}function c(_,y,x,w){let T=w+1,A=[];for(let E=0;E<=T;E++){A[E]=[];let S=_.clone().lerp(x,E/T),b=y.clone().lerp(x,E/T),M=T-E;for(let C=0;C<=M;C++)C===0&&E===T?A[E][C]=S:A[E][C]=S.clone().lerp(b,C/M)}for(let E=0;E<T;E++)for(let S=0;S<2*(T-E)-1;S++){let b=Math.floor(S/2);S%2===0?(f(A[E][b+1]),f(A[E+1][b]),f(A[E][b])):(f(A[E][b+1]),f(A[E+1][b+1]),f(A[E+1][b]))}}function l(_){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let _=new z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=m(_)/2/Math.PI+.5,w=h(_)/Math.PI+.5;o.push(x,1-w)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],w=o[_+4],T=Math.max(y,x,w),A=Math.min(y,x,w);T>.9&&A<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let _=new z,y=new z,x=new z,w=new z,T=new Fe,A=new Fe,E=new Fe;for(let S=0,b=0;S<r.length;S+=9,b+=6){_.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),w.copy(_).add(y).add(x).divideScalar(3);let M=m(w);v(T,b+0,_,M),v(A,b+2,y,M),v(E,b+4,x,M)}}function v(_,y,x,w){w<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Fe:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,c=new et;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(lt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_o=class extends Yn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Fe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends _o{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ma=new z,Ul=new _u,Nl=new _u,Fl=new _u,li=class extends Yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Ma.subVectors(i[0],i[1]).add(i[0]),l=Ma);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ma.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ul.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,g,v,m),Nl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,g,v,m),Fl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Nl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Fl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Ul.calc(c),Nl.calc(c),Fl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function t0(s,e){let t=1-s;return t*t*e}function n0(s,e){return 2*(1-s)*s*e}function i0(s,e){return s*s*e}function io(s,e,t,n){return t0(s,e)+n0(s,t)+i0(s,n)}function s0(s,e){let t=1-s;return t*t*t*e}function r0(s,e){let t=1-s;return 3*t*t*s*e}function o0(s,e){return 3*(1-s)*s*s*e}function a0(s,e){return s*s*s*e}function so(s,e,t,n,i){return s0(s,e)+r0(s,t)+o0(s,n)+a0(s,i)}var Fa=class extends Yn{constructor(e=new Fe,t=new Fe,n=new Fe,i=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Fe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,i.x,r.x,o.x,a.x),so(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends Yn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,i.x,r.x,o.x,a.x),so(e,i.y,r.y,o.y,a.y),so(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends Yn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Yn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Yn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(io(e,i.x,r.x,o.x),io(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Yn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(io(e,i.x,r.x,o.x),io(e,i.y,r.y,o.y),io(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(hf(a,c.x,l.x,u.x,d.x),hf(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Fe().fromArray(i))}return this}},c0=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:li,CubicBezierCurve:Fa,CubicBezierCurve3:Oa,EllipseCurve:_o,LineCurve:Ba,LineCurve3:za,QuadraticBezierCurve:ka,QuadraticBezierCurve3:vo,SplineCurve:Va});var yo=class s extends Ua{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Vt=class s extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],v=[],m=[];for(let h=0;h<u;h++){let _=h*f-o;for(let y=0;y<l;y++){let x=y*d-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){let y=_+l*h,x=_+l*(h+1),w=_+1+l*(h+1),T=_+1+l*h;p.push(y,x,T),p.push(x,w,T)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var On=class s extends xt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new z,f=new z,p=[],g=[],v=[],m=[];for(let h=0;h<=n;h++){let _=[],y=h/n,x=0;h===0&&o===0?x=.5/t:h===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let T=w/t;d.x=-e*Math.cos(i+T*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(i+T*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-y),_.push(l++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<t;_++){let y=u[h][_+1],x=u[h][_],w=u[h+1][_],T=u[h+1][_+1];(h!==0||o>0)&&p.push(y,x,T),(h!==n-1||c<Math.PI)&&p.push(x,w,T)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class s extends xt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new z,d=new z,f=new z;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let v=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,h=(i+1)*(p-1)+g,_=(i+1)*p+g;o.push(v,m,_),o.push(m,h,_)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vs=class s extends xt{constructor(e=new vo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Fe,u=new z,d=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),h()}function m(y){u=e.getPointAt(y/t,u);let x=o.normals[y],w=o.binormals[y];for(let T=0;T<=i;T++){let A=T/i*Math.PI*2,E=Math.sin(A),S=-Math.cos(A);c.x=S*x.x+E*w.x,c.y=S*x.y+E*w.y,c.z=S*x.z+E*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let w=(i+1)*(y-1)+(x-1),T=(i+1)*y+(x-1),A=(i+1)*y+x,E=(i+1)*(y-1)+x;g.push(w,T,E),g.push(T,A,E)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)l.x=y/t,l.y=x/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new c0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var tt=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ha=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function l0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function u0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ff(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function ad(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,a=2*t-n;break;case Gl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hl:o=e,c=2*n-t;break;case Gl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,h=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let w=0;w!==a;++w)r[w]=h*o[u+w]+_*o[l+w]+y*o[c+w]+x*o[d+w];return r}},Xa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},qa=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&l0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ds;var zi=class extends In{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ls;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Mo.prototype.ValueTypeName="color";var mi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};mi.prototype.ValueTypeName="number";var Ya=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)En.slerpFlat(r,0,o,l-a,o,l,c);return r}},gi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends In{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ls;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};xi.prototype.ValueTypeName="vector";var bo=class{constructor(e="",t=-1,n=[],i=Yf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(f0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=u0(c);c=ff(c,1,u),l=ff(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=i[d];f||(i[d]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,p,g,v){if(p.length!==0){let m=[],h=[];ad(p,m,h,g),m.length!==0&&v.push(new d(f,m,h))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let f=l[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)p[f[g].morphTargets[v]]=-1;for(let v in p){let m=[],h=[];for(let _=0;_!==f[g].morphTargets.length;++_){let y=f[g];m.push(y.time),h.push(y.morphTarget===v?1:0)}i.push(new mi(".morphTargetInfluence["+v+"]",m,h))}c=p.length*o}else{let p=".bones["+t[d].name+"]";n(xi,p+".position",f,"pos",i),n(gi,p+".quaternion",f,"rot",i),n(xi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return xi;case"color":return Mo;case"quaternion":return gi;case"bool":case"boolean":return zi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function f0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=h0(s.type);if(s.times===void 0){let t=[],n=[];ad(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Za=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cd=new Za,_i=class{constructor(e){this.manager=e!==void 0?e:cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},ql=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:i});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ui[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,v=0,m=new ReadableStream({start(h){_();function _(){d.read().then(({done:y,value:x})=>{if(y)h.close();else{v+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let T=0,A=u.length;T<A;T++){let E=u[T];E.onProgress&&E.onProgress(w)}h.enqueue(x),_()}},y=>{h.error(y)})}}});return new Response(m)}else throw new ql(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{fi.add(`file:${e}`,l);let u=Ui[e];delete Ui[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Ui[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=new WeakMap,hs=class extends _i{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=mr.get(o);d===void 0&&(d=[],mr.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=_r("img");function c(){u(),t&&t(this);let d=mr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),fi.remove(`image:${e}`);let f=mr.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(d)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Hs=class extends _i{constructor(e){super(e)}load(e,t,n,i){let r=new Gt,o=new hs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Gs=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},So=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new et,df=new z,pf=new z,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=class extends To{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},wo=class extends Gs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Yl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new et,eo=new z,Bl=new z,Zl=class extends To{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(eo),Bl.copy(n.position),Bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bl),n.updateMatrixWorld(),i.makeTranslation(-eo.x,-eo.y,-eo.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf,n.coordinateSystem,n.reversedDepth)}},Ao=class extends Gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vi=class extends uo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jl=class extends To{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zl=new WeakMap,Eo=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(zl.has(o)===!0)i&&i(zl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),zl.set(c,l),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ja=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vu="\\[\\]\\.:\\/",d0=new RegExp("["+vu+"]","g"),yu="[^"+vu+"]",p0="[^"+vu.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",yu),g0=/(WCOD+)?/.source.replace("WCOD",p0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),v0=new RegExp("^"+m0+g0+x0+_0+"$"),y0=["material","materials","bones","map"],Kl=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Kl;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var gf=new et,Co=class{constructor(e,t,n=0,i=1/0){this.ray=new as(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(xf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Jl(e[i],this,n,t);return n.sort(xf),n}};function xf(s,e){return s.distance-e.distance}function Jl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],e,t,!0)}}function Mu(s,e,t,n){let i=M0(n);switch(t){case cu:return s*e;case Dr:return s*e/i.components*i.byteLength;case uc:return s*e/i.components*i.byteLength;case uu:return s*e*2/i.components*i.byteLength;case hc:return s*e*2/i.components*i.byteLength;case lu:return s*e*3/i.components*i.byteLength;case Sn:return s*e*4/i.components*i.byteLength;case fc:return s*e*4/i.components*i.byteLength;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Do:case Uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(s,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(s,8)*Math.max(e,8)/2;case xc:case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Nc:case Fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oc:case Bc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zc:case kc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M0(s){switch(s){case zn:case su:return{byteLength:1,components:1};case Ir:case ru:case jn:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case yi:case ac:case Zn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ld(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function S0(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,Z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,bg=`struct PhysicalMaterial {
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
}`,Sg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:T0,alphahash_pars_fragment:w0,alphamap_fragment:A0,alphamap_pars_fragment:E0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:I0,aomap_pars_fragment:P0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:U0,beginnormal_vertex:N0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:q0,common:Y0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:j0,displacementmap_pars_vertex:K0,displacementmap_vertex:J0,emissivemap_fragment:$0,emissivemap_pars_fragment:Q0,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:og,fog_vertex:ag,fog_pars_vertex:cg,fog_fragment:lg,fog_pars_fragment:ug,gradientmap_pars_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:dg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:vg,lights_phong_pars_fragment:yg,lights_physical_fragment:Mg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:Tg,lights_fragment_end:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Ig,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:kg,normal_fragment_begin:Vg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Kg,opaque_fragment:Jg,packing:$g,premultiplied_alpha_fragment:Qg,project_vertex:ex,dithering_fragment:tx,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:ax,shadowmask_pars_fragment:cx,skinbase_vertex:lx,skinning_pars_vertex:ux,skinning_vertex:hx,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:vx,uv_pars_vertex:yx,uv_vertex:Mx,worldpos_vertex:bx,background_vert:Sx,background_frag:Tx,backgroundCube_vert:wx,backgroundCube_frag:Ax,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Ix,distanceRGBA_vert:Px,distanceRGBA_frag:Lx,equirect_vert:Dx,equirect_frag:Ux,linedashed_vert:Nx,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:kx,meshmatcap_vert:Vx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:qx,meshphysical_vert:Yx,meshphysical_frag:Zx,meshtoon_vert:jx,meshtoon_frag:Kx,points_vert:Jx,points_frag:$x,shadow_vert:Qx,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},we={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Mi={basic:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new _e(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:pn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:pn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new _e(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:pn([we.points,we.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:pn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:pn([we.common,we.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:pn([we.sprite,we.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:pn([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:pn([we.lights,we.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Mi.physical={uniforms:pn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Vc={r:0,b:0,g:0},js=new Fn,i1=new et;function s1(s,e,t,n,i,r,o){let a=new _e(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,w=g(y);w===null?h(a,c):w&&w.isColor&&(h(w,1),x=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===Io)?(u===void 0&&(u=new rt(new Mn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ys(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),js.copy(x.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(js)),u.material.toneMapped=gt.getTransfer(w.colorSpace)!==Pt,(d!==w||f!==w.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=w,f=w.version,p=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new rt(new Vt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ys(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(w.colorSpace)!==Pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=w,f=w.version,p=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,x){y.getRGB(Vc,xu(s)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(a,c)},render:v,addToRenderList:m,dispose:_}}function r1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,M,C,R,U){let L=!1,P=d(R,C,M);r!==P&&(r=P,l(r.object)),L=p(b,R,C,U),L&&g(b,R,C,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(b,M,C,R),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function d(b,M,C){let R=C.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let L=U[M.id];L===void 0&&(L={},U[M.id]=L);let P=L[R];return P===void 0&&(P=f(c()),L[R]=P),P}function f(b){let M=[],C=[],R=[];for(let U=0;U<t;U++)M[U]=0,C[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:R,object:b,attributes:{},index:null}}function p(b,M,C,R){let U=r.attributes,L=M.attributes,P=0,O=C.getAttributes();for(let N in O)if(O[N].location>=0){let k=U[N],W=L[N];if(W===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;P++}return r.attributesNum!==P||r.index!==R}function g(b,M,C,R){let U={},L=M.attributes,P=0,O=C.getAttributes();for(let N in O)if(O[N].location>=0){let k=L[N];k===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),U[N]=W,P++}r.attributes=U,r.attributesNum=P,r.index=R}function v(){let b=r.newAttributes;for(let M=0,C=b.length;M<C;M++)b[M]=0}function m(b){h(b,0)}function h(b,M){let C=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;C[b]=1,R[b]===0&&(s.enableVertexAttribArray(b),R[b]=1),U[b]!==M&&(s.vertexAttribDivisor(b,M),U[b]=M)}function _(){let b=r.newAttributes,M=r.enabledAttributes;for(let C=0,R=M.length;C<R;C++)M[C]!==b[C]&&(s.disableVertexAttribArray(C),M[C]=0)}function y(b,M,C,R,U,L,P){P===!0?s.vertexAttribIPointer(b,M,C,U,L):s.vertexAttribPointer(b,M,C,R,U,L)}function x(b,M,C,R){v();let U=R.attributes,L=C.getAttributes(),P=M.defaultAttributeValues;for(let O in L){let N=L[O];if(N.location>=0){let B=U[O];if(B===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),B!==void 0){let k=B.normalized,W=B.itemSize,Y=e.get(B);if(Y===void 0)continue;let Q=Y.buffer,J=Y.type,$=Y.bytesPerElement,G=J===s.INT||J===s.UNSIGNED_INT||B.gpuType===ac;if(B.isInterleavedBufferAttribute){let H=B.data,q=H.stride,oe=B.offset;if(H.isInstancedInterleavedBuffer){for(let ce=0;ce<N.locationSize;ce++)h(N.location+ce,H.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ce=0;ce<N.locationSize;ce++)m(N.location+ce);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let ce=0;ce<N.locationSize;ce++)y(N.location+ce,W/N.locationSize,J,k,q*$,(oe+W/N.locationSize*ce)*$,G)}else{if(B.isInstancedBufferAttribute){for(let H=0;H<N.locationSize;H++)h(N.location+H,B.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let H=0;H<N.locationSize;H++)m(N.location+H);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let H=0;H<N.locationSize;H++)y(N.location+H,W/N.locationSize,J,k,W*$,W/N.locationSize*H*$,G)}}else if(P!==void 0){let k=P[O];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(N.location,k);break;case 3:s.vertexAttrib3fv(N.location,k);break;case 4:s.vertexAttrib4fv(N.location,k);break;default:s.vertexAttrib1fv(N.location,k)}}}}_()}function w(){E();for(let b in n){let M=n[b];for(let C in M){let R=M[C];for(let U in R)u(R[U].object),delete R[U];delete M[C]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let M=n[b.id];for(let C in M){let R=M[C];for(let U in R)u(R[U].object),delete R[U];delete M[C]}delete n[b.id]}function A(b){for(let M in n){let C=n[M];if(C[b.id]===void 0)continue;let R=C[b.id];for(let U in R)u(R[U].object),delete R[U];delete C[b.id]}}function E(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function o1(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zn&&!E)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),h=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function c1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,y=_*4,x=h.clippingState||null;c.value=x,x=u(g,f,y,p);for(let w=0;w!==y;++w)x[w]=t[w];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let h=p+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,x=p;y!==v;++y,x+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function l1(s){let e=new WeakMap;function t(o,a){return a===ds?o.mapping=Ws:a===rc&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ds||a===rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Pa(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fr=4,ld=[.125,.215,.35,.446,.526,.582],$s=20,bu=new Vi,ud=new _e,Su=null,Tu=0,wu=0,Au=!1,Js=(1+Math.sqrt(5))/2,Nr=1/Js,hd=[new z(-Js,Nr,0),new z(Js,Nr,0),new z(-Nr,0,Js),new z(Nr,0,Js),new z(0,Js,-Nr),new z(0,Js,Nr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],u1=new z,Wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=u1}=r;Su=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,Tu,wu),this._renderer.xr.enabled=Au,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:jn,format:Sn,colorSpace:nn,depthBuffer:!1},i=fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h1(r)),this._blurMaterial=f1(r,e,t)}return i}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,bu)}_sceneToCubeUV(e,t,n,i,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(ud),d.toneMapping=Wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let v=new _t({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new rt(new Mn,v),h=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,h=!0):(v.color.copy(ud),h=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;Hc(i,x*w,y>2?w:0,w,w),d.setRenderTarget(i),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ws||e.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Hc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hd[(i-r-1)%hd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new rt(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$s-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):$s;m>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);let h=[],_=0;for(let A=0;A<$s;++A){let E=A/v,S=Math.exp(-E*E/2);h.push(S),A===0?_+=S:A<m&&(_+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let x=this._sizeLods[i],w=3*x*(i>y-Fr?i-y+Fr:0),T=4*(this._cubeSize-x);Hc(t,w,T,3*x,2*x),c.setRenderTarget(t),c.render(d,bu)}};function h1(s){let e=[],t=[],n=[],i=s,r=s-Fr+1+ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Fr?c=ld[o-s+Fr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,h=1,_=new Float32Array(v*g*p),y=new Float32Array(m*g*p),x=new Float32Array(h*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,E=T>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];_.set(S,v*g*T),y.set(f,m*g*T);let b=[T,T,T,T,T,T];x.set(b,h*g*T)}let w=new xt;w.setAttribute("position",new Tt(_,v)),w.setAttribute("uv",new Tt(y,m)),w.setAttribute("faceIndex",new Tt(x,h)),e.push(w),i>Fr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fd(s,e,t){let n=new dn(s,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function f1(s,e,t){let n=new Float32Array($s),i=new z(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function dd(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function pd(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function d1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ds||c===rc,u=c===Ws||c===Xs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wc(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new Wc(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function p1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m1(s,e,t,n){let i={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let y=0,x=_.length;y<x;y+=3){let w=_[y+0],T=_[y+1],A=_[y+2];f.push(w,T,T,A,A,w)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let w=y+0,T=y+1,A=y+2;f.push(w,T,T,A,A,w)}}else return;let m=new(gu(f)?lo:co)(f,1);m.version=v;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function g1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/o,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let h=0;for(let _=0;_<g;_++)h+=p[_]*v[_];t.update(h,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function x1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function _1(s,e,t){let n=new WeakMap,i=new ut;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*d),A=new ao(T,x,w,d);A.type=Zn,A.needsUpdate=!0;let E=y*4;for(let b=0;b<d;b++){let M=m[b],C=h[b],R=_[b],U=x*w*4*b;for(let L=0;L<M.count;L++){let P=L*E;p===!0&&(i.fromBufferAttribute(M,L),T[U+P+0]=i.x,T[U+P+1]=i.y,T[U+P+2]=i.z,T[U+P+3]=0),g===!0&&(i.fromBufferAttribute(C,L),T[U+P+4]=i.x,T[U+P+5]=i.y,T[U+P+6]=i.z,T[U+P+7]=0),v===!0&&(i.fromBufferAttribute(R,L),T[U+P+8]=i.x,T[U+P+9]=i.y,T[U+P+10]=i.z,T[U+P+11]=R.itemSize===4?i.w:1)}}f={count:d,texture:A,size:new Fe(x,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function v1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Dd=new Gt,md=new zs(1,1),Ud=new ao,Nd=new Ra,Fd=new ho,gd=[],xd=[],_d=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function Br(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=gd[i];if(r===void 0&&(r=new Float32Array(i),gd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function qc(s,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function y1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function T1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;yd.set(n),s.uniformMatrix2fv(this.addr,!1,yd),jt(t,n)}}function w1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;vd.set(n),s.uniformMatrix3fv(this.addr,!1,vd),jt(t,n)}}function A1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;_d.set(n),s.uniformMatrix4fv(this.addr,!1,_d),jt(t,n)}}function E1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function C1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function R1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function I1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function P1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function L1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function D1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function U1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function N1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(md.compareFunction=du,r=md):r=Dd,t.setTexture2D(e||r,i)}function F1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Nd,i)}function O1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Fd,i)}function B1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ud,i)}function z1(s){switch(s){case 5126:return y1;case 35664:return M1;case 35665:return b1;case 35666:return S1;case 35674:return T1;case 35675:return w1;case 35676:return A1;case 5124:case 35670:return E1;case 35667:case 35671:return C1;case 35668:case 35672:return R1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return L1;case 36295:return D1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}function k1(s,e){s.uniform1fv(this.addr,e)}function V1(s,e){let t=Br(e,this.size,2);s.uniform2fv(this.addr,t)}function H1(s,e){let t=Br(e,this.size,3);s.uniform3fv(this.addr,t)}function G1(s,e){let t=Br(e,this.size,4);s.uniform4fv(this.addr,t)}function W1(s,e){let t=Br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function X1(s,e){let t=Br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function q1(s,e){let t=Br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Y1(s,e){s.uniform1iv(this.addr,e)}function Z1(s,e){s.uniform2iv(this.addr,e)}function j1(s,e){s.uniform3iv(this.addr,e)}function K1(s,e){s.uniform4iv(this.addr,e)}function J1(s,e){s.uniform1uiv(this.addr,e)}function $1(s,e){s.uniform2uiv(this.addr,e)}function Q1(s,e){s.uniform3uiv(this.addr,e)}function e_(s,e){s.uniform4uiv(this.addr,e)}function t_(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Dd,r[o])}function n_(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Nd,r[o])}function i_(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Fd,r[o])}function s_(s,e,t){let n=this.cache,i=e.length,r=qc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ud,r[o])}function r_(s){switch(s){case 5126:return k1;case 35664:return V1;case 35665:return H1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return j1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return $1;case 36295:return Q1;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z1(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Md(s,e){s.seq.push(e),s.map[e.id]=e}function o_(s,e,t){let n=s.name,i=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),o=Eu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Md(t,l===void 0?new Cu(a,s,e):new Ru(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Iu(a),Md(t,d)),t=d}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);o_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function bd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var a_=37297,c_=0;function l_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Sd=new at;function u_(s){gt._getMatrix(Sd,gt.workingColorSpace,s);let e=`mat3( ${Sd.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case ro:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Td(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+l_(s.getShaderSource(e),a)}else return r}function h_(s,e){let t=u_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f_(s,e){let t;switch(e){case kf:t="Linear";break;case Vf:t="Reinhard";break;case Hf:t="Cineon";break;case sc:t="ACESFilmic";break;case Wf:t="AgX";break;case Xf:t="Neutral";break;case Gf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new z;function d_(){gt.getLuminanceCoefficients(Gc);let s=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function m_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fo(s){return s!==""}function wd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(s){return s.replace(x_,v_)}var __=new Map;function v_(s,e){let t=ft[e];if(t===void 0){let n=__.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pu(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(s){return s.replace(y_,M_)}function M_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function b_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function S_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function w_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nu:e="ENVMAP_BLENDING_MULTIPLY";break;case Bf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function A_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function E_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=b_(t),l=S_(t),u=T_(t),d=w_(t),f=A_(t),p=p_(t),g=m_(r),v=i.createProgram(),m,h,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),h.length>0&&(h+=`
`)):(m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),h=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Wi?f_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Pu(o),o=wd(o,t),o=Ad(o,t),a=Pu(a),a=wd(a,t),a=Ad(a,t),o=Ed(o),a=Ed(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=_+m+o,x=_+h+a,w=bd(i,i.VERTEX_SHADER,y),T=bd(i,i.FRAGMENT_SHADER,x);i.attachShader(v,w),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(M){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(v)||"",R=i.getShaderInfoLog(w)||"",U=i.getShaderInfoLog(T)||"",L=C.trim(),P=R.trim(),O=U.trim(),N=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,w,T);else{let k=Td(i,w,"vertex"),W=Td(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+L+`
`+k+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||O==="")&&(B=!1);B&&(M.diagnostics={runnable:N,programLog:L,vertexShader:{log:P,prefix:m},fragmentShader:{log:O,prefix:h}})}i.deleteShader(w),i.deleteShader(T),E=new Or(i,v),S=g_(i,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,a_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}var C_=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Du(e),t.set(e,n)),n}},Du=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function R_(s,e,t,n,i,r,o){let a=new Mr,c=new Lu,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,M,C,R){let U=C.fog,L=R.geometry,P=S.isMeshStandardMaterial?C.environment:null,O=(S.isMeshStandardMaterial?t:e).get(S.envMap||P),N=O&&O.mapping===Io?O.image.height:null,B=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let k=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=k!==void 0?k.length:0,Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let Q,J,$,G;if(B){let St=Mi[B];Q=St.vertexShader,J=St.fragmentShader}else Q=S.vertexShader,J=S.fragmentShader,c.update(S),$=c.getVertexShaderID(S),G=c.getFragmentShaderID(S);let H=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),oe=R.isInstancedMesh===!0,ce=R.isBatchedMesh===!0,Ae=!!S.map,ot=!!S.matcap,V=!!O,vt=!!S.aoMap,Ge=!!S.lightMap,Ve=!!S.bumpMap,ye=!!S.normalMap,yt=!!S.displacementMap,Le=!!S.emissiveMap,je=!!S.metalnessMap,Ut=!!S.roughnessMap,Lt=S.anisotropy>0,F=S.clearcoat>0,I=S.dispersion>0,ee=S.iridescence>0,se=S.sheen>0,le=S.transmission>0,ie=Lt&&!!S.anisotropyMap,Be=F&&!!S.clearcoatMap,Me=F&&!!S.clearcoatNormalMap,ze=F&&!!S.clearcoatRoughnessMap,ke=ee&&!!S.iridescenceMap,de=ee&&!!S.iridescenceThicknessMap,Ie=se&&!!S.sheenColorMap,Qe=se&&!!S.sheenRoughnessMap,He=!!S.specularMap,Te=!!S.specularColorMap,Je=!!S.specularIntensityMap,X=le&&!!S.transmissionMap,me=le&&!!S.thicknessMap,Se=!!S.gradientMap,Ue=!!S.alphaMap,he=S.alphaTest>0,ae=!!S.alphaHash,Oe=!!S.extensions,nt=Wi;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(nt=s.toneMapping);let dt={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:J,defines:S.defines,customVertexShaderID:$,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ce,batchingColor:ce&&R._colorsTexture!==null,instancing:oe,instancingColor:oe&&R.instanceColor!==null,instancingMorph:oe&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?s.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:nn,alphaToCoverage:!!S.alphaToCoverage,map:Ae,matcap:ot,envMap:V,envMapMode:V&&O.mapping,envMapCubeUVHeight:N,aoMap:vt,lightMap:Ge,bumpMap:Ve,normalMap:ye,displacementMap:f&&yt,emissiveMap:Le,normalMapObjectSpace:ye&&S.normalMapType===Kf,normalMapTangentSpace:ye&&S.normalMapType===fu,metalnessMap:je,roughnessMap:Ut,anisotropy:Lt,anisotropyMap:ie,clearcoat:F,clearcoatMap:Be,clearcoatNormalMap:Me,clearcoatRoughnessMap:ze,dispersion:I,iridescence:ee,iridescenceMap:ke,iridescenceThicknessMap:de,sheen:se,sheenColorMap:Ie,sheenRoughnessMap:Qe,specularMap:He,specularColorMap:Te,specularIntensityMap:Je,transmission:le,transmissionMap:X,thicknessMap:me,gradientMap:Se,opaque:S.transparent===!1&&S.blending===Is&&S.alphaToCoverage===!1,alphaMap:Ue,alphaTest:he,alphaHash:ae,combine:S.combine,mapUv:Ae&&v(S.map.channel),aoMapUv:vt&&v(S.aoMap.channel),lightMapUv:Ge&&v(S.lightMap.channel),bumpMapUv:Ve&&v(S.bumpMap.channel),normalMapUv:ye&&v(S.normalMap.channel),displacementMapUv:yt&&v(S.displacementMap.channel),emissiveMapUv:Le&&v(S.emissiveMap.channel),metalnessMapUv:je&&v(S.metalnessMap.channel),roughnessMapUv:Ut&&v(S.roughnessMap.channel),anisotropyMapUv:ie&&v(S.anisotropyMap.channel),clearcoatMapUv:Be&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&v(S.sheenRoughnessMap.channel),specularMapUv:He&&v(S.specularMap.channel),specularColorMapUv:Te&&v(S.specularColorMap.channel),specularIntensityMapUv:Je&&v(S.specularIntensityMap.channel),transmissionMapUv:X&&v(S.transmissionMap.channel),thicknessMapUv:me&&v(S.thicknessMap.channel),alphaMapUv:Ue&&v(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||Lt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Ae||Ue),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&M.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ae&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Pt,decodeVideoTextureEmissive:Le&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ct,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function h(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let M in S.defines)b.push(M),b.push(S.defines[M]);return S.isRawShaderMaterial===!1&&(_(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=g[S.type],M;if(b){let C=Mi[b];M=Zs.clone(C.uniforms)}else M=S.uniforms;return M}function w(S,b){let M;for(let C=0,R=u.length;C<R;C++){let U=u[C];if(U.cacheKey===b){M=U,++M.usedTimes;break}}return M===void 0&&(M=new E_(s,b,S,r),u.push(M)),M}function T(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:E}}function I_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function P_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Rd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Id(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,p,g,v,m){let h=s[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=m),e++,h}function a(d,f,p,g,v,m){let h=o(d,f,p,g,v,m);p.transmission>0?n.push(h):p.transparent===!0?i.push(h):t.push(h)}function c(d,f,p,g,v,m){let h=o(d,f,p,g,v,m);p.transmission>0?n.unshift(h):p.transparent===!0?i.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||P_),n.length>1&&n.sort(f||Rd),i.length>1&&i.sort(f||Rd)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function L_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Id,s.set(n,[o])):i>=r.length?(o=new Id,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function D_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new _e};break;case"SpotLight":t={position:new z,direction:new z,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function U_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var N_=0;function F_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function O_(s){let e=new D_,t=U_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new et,o=new et;function a(l){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,_=0,y=0,x=0,w=0,T=0,A=0;l.sort(F_);for(let S=0,b=l.length;S<b;S++){let M=l[S],C=M.color,R=M.intensity,U=M.distance,L=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=C.r*R,d+=C.g*R,f+=C.b*R;else if(M.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(M.sh.coefficients[P],R);A++}else if(M.isDirectionalLight){let P=e.get(M);if(P.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let O=M.shadow,N=t.get(M);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=M.shadow.matrix,_++}n.directional[p]=P,p++}else if(M.isSpotLight){let P=e.get(M);P.position.setFromMatrixPosition(M.matrixWorld),P.color.copy(C).multiplyScalar(R),P.distance=U,P.coneCos=Math.cos(M.angle),P.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),P.decay=M.decay,n.spot[v]=P;let O=M.shadow;if(M.map&&(n.spotLightMap[w]=M.map,w++,O.updateMatrices(M),M.castShadow&&T++),n.spotLightMatrix[v]=O.matrix,M.castShadow){let N=t.get(M);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=L,x++}v++}else if(M.isRectAreaLight){let P=e.get(M);P.color.copy(C).multiplyScalar(R),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=P,m++}else if(M.isPointLight){let P=e.get(M);if(P.color.copy(M.color).multiplyScalar(M.intensity),P.distance=M.distance,P.decay=M.decay,M.castShadow){let O=M.shadow,N=t.get(M);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=M.shadow.matrix,y++}n.point[g]=P,g++}else if(M.isHemisphereLight){let P=e.get(M);P.skyColor.copy(M.color).multiplyScalar(R),P.groundColor.copy(M.groundColor).multiplyScalar(R),n.hemi[h]=P,h++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==h||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==x||E.numSpotMaps!==w||E.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=h,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=w,E.numLightProbes=A,n.version=N_++)}function c(l,u){let d=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let h=0,_=l.length;h<_;h++){let y=l[h];if(y.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Pd(s){let e=new O_(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function B_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Pd(s),e.set(i,[a])):r>=o.length?(a=new Pd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`;function V_(s,e,t){let n=new Er,i=new Fe,r=new Fe,o=new ut,a=new Ha({depthPacking:jf}),c=new Ga,l={},u=t.maxTextureSize,d={[Nn]:on,[on]:Nn,[Ct]:Ct},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let h=this.type;this.render=function(T,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),M=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Gi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=h!==vi&&this.type===vi,U=h===vi&&this.type!==vi;for(let L=0,P=T.length;L<P;L++){let O=T[L],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let B=N.getFrameExtents();if(i.multiply(B),r.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/B.x),i.x=r.x*B.x,N.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/B.y),i.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||R===!0||U===!0){let W=this.type!==vi?{minFilter:tn,magFilter:tn}:{};N.map!==null&&N.map.dispose(),N.map=new dn(i.x,i.y,W),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let k=N.getViewportCount();for(let W=0;W<k;W++){let Y=N.getViewport(W);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),C.viewport(o),N.updateMatrices(O,W),n=N.getFrustum(),x(A,E,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===vi&&_(N,E),N.needsUpdate=!1}h=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,M)};function _(T,A){let E=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,E,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,E,p,v,null)}function y(T,A,E,S){let b=null,M=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)b=M;else if(b=E.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=b.uuid,R=A.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let L=U[R];L===void 0&&(L=b.clone(),U[R]=L,A.addEventListener("dispose",w)),b=L}if(b.visible=A.visible,b.wireframe=A.wireframe,S===vi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=s.properties.get(b);C.light=E}return b}function x(T,A,E,S,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===vi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let R=e.update(T),U=T.material;if(Array.isArray(U)){let L=R.groups;for(let P=0,O=L.length;P<O;P++){let N=L[P],B=U[N.materialIndex];if(B&&B.visible){let k=y(T,B,S,b);T.onBeforeShadow(s,T,A,E,R,k,N),s.renderBufferDirect(E,null,R,k,T,N),T.onAfterShadow(s,T,A,E,R,k,N)}}}else if(U.visible){let L=y(T,U,S,b);T.onBeforeShadow(s,T,A,E,R,L,null),s.renderBufferDirect(E,null,R,L,T,null),T.onAfterShadow(s,T,A,E,R,L,null)}}let C=T.children;for(let R=0,U=C.length;R<U;R++)x(C[R],A,E,S,b)}function w(T){T.target.removeEventListener("dispose",w);for(let E in l){let S=l[E],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var H_={[Ja]:$a,[Qa]:nc,[ec]:ic,[Ps]:tc,[$a]:Ja,[nc]:Qa,[ic]:ec,[tc]:Ps};function G_(s,e){function t(){let X=!1,me=new ut,Se=null,Ue=new ut(0,0,0,0);return{setMask:function(he){Se!==he&&!X&&(s.colorMask(he,he,he,he),Se=he)},setLocked:function(he){X=he},setClear:function(he,ae,Oe,nt,dt){dt===!0&&(he*=nt,ae*=nt,Oe*=nt),me.set(he,ae,Oe,nt),Ue.equals(me)===!1&&(s.clearColor(he,ae,Oe,nt),Ue.copy(me))},reset:function(){X=!1,Se=null,Ue.set(-1,0,0,0)}}}function n(){let X=!1,me=!1,Se=null,Ue=null,he=null;return{setReversed:function(ae){if(me!==ae){let Oe=e.get("EXT_clip_control");ae?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),me=ae;let nt=he;he=null,this.setClear(nt)}},getReversed:function(){return me},setTest:function(ae){ae?H(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(ae){Se!==ae&&!X&&(s.depthMask(ae),Se=ae)},setFunc:function(ae){if(me&&(ae=H_[ae]),Ue!==ae){switch(ae){case Ja:s.depthFunc(s.NEVER);break;case $a:s.depthFunc(s.ALWAYS);break;case Qa:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case ec:s.depthFunc(s.EQUAL);break;case tc:s.depthFunc(s.GEQUAL);break;case nc:s.depthFunc(s.GREATER);break;case ic:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ue=ae}},setLocked:function(ae){X=ae},setClear:function(ae){he!==ae&&(me&&(ae=1-ae),s.clearDepth(ae),he=ae)},reset:function(){X=!1,Se=null,Ue=null,he=null,me=!1}}}function i(){let X=!1,me=null,Se=null,Ue=null,he=null,ae=null,Oe=null,nt=null,dt=null;return{setTest:function(St){X||(St?H(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(St){me!==St&&!X&&(s.stencilMask(St),me=St)},setFunc:function(St,Qn,Hn){(Se!==St||Ue!==Qn||he!==Hn)&&(s.stencilFunc(St,Qn,Hn),Se=St,Ue=Qn,he=Hn)},setOp:function(St,Qn,Hn){(ae!==St||Oe!==Qn||nt!==Hn)&&(s.stencilOp(St,Qn,Hn),ae=St,Oe=Qn,nt=Hn)},setLocked:function(St){X=St},setClear:function(St){dt!==St&&(s.clearStencil(St),dt=St)},reset:function(){X=!1,me=null,Se=null,Ue=null,he=null,ae=null,Oe=null,nt=null,dt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,h=null,_=null,y=null,x=null,w=null,T=null,A=new _e(0,0,0),E=0,S=!1,b=null,M=null,C=null,R=null,U=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,O=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=O>=2);let B=null,k={},W=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),Q=new ut().fromArray(W),J=new ut().fromArray(Y);function $(X,me,Se,Ue){let he=new Uint8Array(4),ae=s.createTexture();s.bindTexture(X,ae),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<Se;Oe++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Ue,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(me+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ae}let G={};G[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(s.DEPTH_TEST),o.setFunc(Ps),Ve(!1),ye($l),H(s.CULL_FACE),vt(Gi);function H(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function q(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function oe(X,me){return d[X]!==me?(s.bindFramebuffer(X,me),d[X]=me,X===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=me),X===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=me),!0):!1}function ce(X,me){let Se=p,Ue=!1;if(X){Se=f.get(me),Se===void 0&&(Se=[],f.set(me,Se));let he=X.textures;if(Se.length!==he.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let ae=0,Oe=he.length;ae<Oe;ae++)Se[ae]=s.COLOR_ATTACHMENT0+ae;Se.length=he.length,Ue=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,Ue=!0);Ue&&s.drawBuffers(Se)}function Ae(X){return g!==X?(s.useProgram(X),g=X,!0):!1}let ot={[rs]:s.FUNC_ADD,[Mf]:s.FUNC_SUBTRACT,[bf]:s.FUNC_REVERSE_SUBTRACT};ot[Sf]=s.MIN,ot[Tf]=s.MAX;let V={[wf]:s.ZERO,[Af]:s.ONE,[Ef]:s.SRC_COLOR,[Ta]:s.SRC_ALPHA,[Df]:s.SRC_ALPHA_SATURATE,[Pf]:s.DST_COLOR,[Rf]:s.DST_ALPHA,[Cf]:s.ONE_MINUS_SRC_COLOR,[wa]:s.ONE_MINUS_SRC_ALPHA,[Lf]:s.ONE_MINUS_DST_COLOR,[If]:s.ONE_MINUS_DST_ALPHA,[Uf]:s.CONSTANT_COLOR,[Nf]:s.ONE_MINUS_CONSTANT_COLOR,[Ff]:s.CONSTANT_ALPHA,[Of]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(X,me,Se,Ue,he,ae,Oe,nt,dt,St){if(X===Gi){v===!0&&(q(s.BLEND),v=!1);return}if(v===!1&&(H(s.BLEND),v=!0),X!==yf){if(X!==m||St!==S){if((h!==rs||x!==rs)&&(s.blendEquation(s.FUNC_ADD),h=rs,x=rs),St)switch(X){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFunc(s.ONE,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,y=null,w=null,T=null,A.set(0,0,0),E=0,m=X,S=St}return}he=he||me,ae=ae||Se,Oe=Oe||Ue,(me!==h||he!==x)&&(s.blendEquationSeparate(ot[me],ot[he]),h=me,x=he),(Se!==_||Ue!==y||ae!==w||Oe!==T)&&(s.blendFuncSeparate(V[Se],V[Ue],V[ae],V[Oe]),_=Se,y=Ue,w=ae,T=Oe),(nt.equals(A)===!1||dt!==E)&&(s.blendColor(nt.r,nt.g,nt.b,dt),A.copy(nt),E=dt),m=X,S=!1}function Ge(X,me){X.side===Ct?q(s.CULL_FACE):H(s.CULL_FACE);let Se=X.side===on;me&&(Se=!Se),Ve(Se),X.blending===Is&&X.transparent===!1?vt(Gi):vt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ue=X.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Le(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(X){b!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),b=X)}function ye(X){X!==_f?(H(s.CULL_FACE),X!==M&&(X===$l?s.cullFace(s.BACK):X===vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),M=X}function yt(X){X!==C&&(P&&s.lineWidth(X),C=X)}function Le(X,me,Se){X?(H(s.POLYGON_OFFSET_FILL),(R!==me||U!==Se)&&(s.polygonOffset(me,Se),R=me,U=Se)):q(s.POLYGON_OFFSET_FILL)}function je(X){X?H(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function Ut(X){X===void 0&&(X=s.TEXTURE0+L-1),B!==X&&(s.activeTexture(X),B=X)}function Lt(X,me,Se){Se===void 0&&(B===null?Se=s.TEXTURE0+L-1:Se=B);let Ue=k[Se];Ue===void 0&&(Ue={type:void 0,texture:void 0},k[Se]=Ue),(Ue.type!==X||Ue.texture!==me)&&(B!==Se&&(s.activeTexture(Se),B=Se),s.bindTexture(X,me||G[X]),Ue.type=X,Ue.texture=me)}function F(){let X=k[B];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function I(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function le(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(X){Q.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Q.copy(X))}function Qe(X){J.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function He(X,me){let Se=l.get(me);Se===void 0&&(Se=new WeakMap,l.set(me,Se));let Ue=Se.get(X);Ue===void 0&&(Ue=s.getUniformBlockIndex(me,X.name),Se.set(X,Ue))}function Te(X,me){let Ue=l.get(me).get(X);c.get(me)!==Ue&&(s.uniformBlockBinding(me,Ue,X.__bindingPointIndex),c.set(me,Ue))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},B=null,k={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,h=null,_=null,y=null,x=null,w=null,T=null,A=new _e(0,0,0),E=0,S=!1,b=null,M=null,C=null,R=null,U=null,Q.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:q,bindFramebuffer:oe,drawBuffers:ce,useProgram:Ae,setBlending:vt,setMaterial:Ge,setFlipSided:Ve,setCullFace:ye,setLineWidth:yt,setPolygonOffset:Le,setScissorTest:je,activeTexture:Ut,bindTexture:Lt,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:ee,texImage2D:ke,texImage3D:de,updateUBOMapping:He,uniformBlockBinding:Te,texStorage2D:Me,texStorage3D:ze,texSubImage2D:se,texSubImage3D:le,compressedTexSubImage2D:ie,compressedTexSubImage3D:Be,scissor:Ie,viewport:Qe,reset:Je}}function W_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,I){return p?new OffscreenCanvas(F,I):_r("canvas")}function v(F,I,ee){let se=1,le=Lt(F);if((le.width>ee||le.height>ee)&&(se=ee/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ie=Math.floor(se*le.width),Be=Math.floor(se*le.height);d===void 0&&(d=g(ie,Be));let Me=I?g(ie,Be):d;return Me.width=ie,Me.height=Be,Me.getContext("2d").drawImage(F,0,0,ie,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ie+"x"+Be+")."),Me}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function h(F){s.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(F,I,ee,se,le=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ie=I;if(I===s.RED&&(ee===s.FLOAT&&(ie=s.R32F),ee===s.HALF_FLOAT&&(ie=s.R16F),ee===s.UNSIGNED_BYTE&&(ie=s.R8)),I===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ie=s.R8UI),ee===s.UNSIGNED_SHORT&&(ie=s.R16UI),ee===s.UNSIGNED_INT&&(ie=s.R32UI),ee===s.BYTE&&(ie=s.R8I),ee===s.SHORT&&(ie=s.R16I),ee===s.INT&&(ie=s.R32I)),I===s.RG&&(ee===s.FLOAT&&(ie=s.RG32F),ee===s.HALF_FLOAT&&(ie=s.RG16F),ee===s.UNSIGNED_BYTE&&(ie=s.RG8)),I===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ie=s.RG8UI),ee===s.UNSIGNED_SHORT&&(ie=s.RG16UI),ee===s.UNSIGNED_INT&&(ie=s.RG32UI),ee===s.BYTE&&(ie=s.RG8I),ee===s.SHORT&&(ie=s.RG16I),ee===s.INT&&(ie=s.RG32I)),I===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),ee===s.UNSIGNED_INT&&(ie=s.RGB32UI),ee===s.BYTE&&(ie=s.RGB8I),ee===s.SHORT&&(ie=s.RGB16I),ee===s.INT&&(ie=s.RGB32I)),I===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),ee===s.UNSIGNED_INT&&(ie=s.RGBA32UI),ee===s.BYTE&&(ie=s.RGBA8I),ee===s.SHORT&&(ie=s.RGBA16I),ee===s.INT&&(ie=s.RGBA32I)),I===s.RGB&&(ee===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(ie=s.R11F_G11F_B10F)),I===s.RGBA){let Be=le?ro:gt.getTransfer(se);ee===s.FLOAT&&(ie=s.RGBA32F),ee===s.HALF_FLOAT&&(ie=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(ie=Be===Pt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(F,I){let ee;return F?I===null||I===yi||I===Pr?ee=s.DEPTH24_STENCIL8:I===Zn?ee=s.DEPTH32F_STENCIL8:I===Ir&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===yi||I===Pr?ee=s.DEPTH_COMPONENT24:I===Zn?ee=s.DEPTH_COMPONENT32F:I===Ir&&(ee=s.DEPTH_COMPONENT16),ee}function w(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==tn&&F.minFilter!==qt?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function T(F){let I=F.target;I.removeEventListener("dispose",T),E(I),I.isVideoTexture&&u.delete(I)}function A(F){let I=F.target;I.removeEventListener("dispose",A),b(I)}function E(F){let I=n.get(F);if(I.__webglInit===void 0)return;let ee=F.source,se=f.get(ee);if(se){let le=se[I.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(F),Object.keys(se).length===0&&f.delete(ee)}n.remove(F)}function S(F){let I=n.get(F);s.deleteTexture(I.__webglTexture);let ee=F.source,se=f.get(ee);delete se[I.__cacheKey],o.memory.textures--}function b(F){let I=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(I.__webglFramebuffer[se]))for(let le=0;le<I.__webglFramebuffer[se].length;le++)s.deleteFramebuffer(I.__webglFramebuffer[se][le]);else s.deleteFramebuffer(I.__webglFramebuffer[se]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[se])}else{if(Array.isArray(I.__webglFramebuffer))for(let se=0;se<I.__webglFramebuffer.length;se++)s.deleteFramebuffer(I.__webglFramebuffer[se]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let se=0;se<I.__webglColorRenderbuffer.length;se++)I.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[se]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ee=F.textures;for(let se=0,le=ee.length;se<le;se++){let ie=n.get(ee[se]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(ee[se])}n.remove(F)}let M=0;function C(){M=0}function R(){let F=M;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),M+=1,F}function U(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function L(F,I){let ee=n.get(F);if(F.isVideoTexture&&je(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){let se=F.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(ee,F,I);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+I)}function P(F,I){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){G(ee,F,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+I)}function O(F,I){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){G(ee,F,I);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+I)}function N(F,I){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){H(ee,F,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+I)}let B={[vn]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[os]:s.MIRRORED_REPEAT},k={[tn]:s.NEAREST,[oc]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[qt]:s.LINEAR,[Rr]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},W={[Jf]:s.NEVER,[id]:s.ALWAYS,[$f]:s.LESS,[du]:s.LEQUAL,[Qf]:s.EQUAL,[nd]:s.GEQUAL,[ed]:s.GREATER,[td]:s.NOTEQUAL};function Y(F,I){if(I.type===Zn&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===qt||I.magFilter===Rr||I.magFilter===qs||I.magFilter===Bn||I.minFilter===qt||I.minFilter===Rr||I.minFilter===qs||I.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,B[I.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,B[I.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,B[I.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,k[I.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,k[I.minFilter]),I.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,W[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===tn||I.minFilter!==qs&&I.minFilter!==Bn||I.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Q(F,I){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",T));let se=I.source,le=f.get(se);le===void 0&&(le={},f.set(se,le));let ie=U(I);if(ie!==F.__cacheKey){le[ie]===void 0&&(le[ie]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),le[ie].usedTimes++;let Be=le[F.__cacheKey];Be!==void 0&&(le[F.__cacheKey].usedTimes--,Be.usedTimes===0&&S(I)),F.__cacheKey=ie,F.__webglTexture=le[ie].texture}return ee}function J(F,I,ee){return Math.floor(Math.floor(F/ee)/I)}function $(F,I,ee,se){let ie=F.updateRanges;if(ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,ee,se,I.data);else{ie.sort((de,Ie)=>de.start-Ie.start);let Be=0;for(let de=1;de<ie.length;de++){let Ie=ie[Be],Qe=ie[de],He=Ie.start+Ie.count,Te=J(Qe.start,I.width,4),Je=J(Ie.start,I.width,4);Qe.start<=He+1&&Te===Je&&J(Qe.start+Qe.count-1,I.width,4)===Te?Ie.count=Math.max(Ie.count,Qe.start+Qe.count-Ie.start):(++Be,ie[Be]=Qe)}ie.length=Be+1;let Me=s.getParameter(s.UNPACK_ROW_LENGTH),ze=s.getParameter(s.UNPACK_SKIP_PIXELS),ke=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let de=0,Ie=ie.length;de<Ie;de++){let Qe=ie[de],He=Math.floor(Qe.start/4),Te=Math.ceil(Qe.count/4),Je=He%I.width,X=Math.floor(He/I.width),me=Te,Se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Je),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,Je,X,me,Se,ee,se,I.data)}F.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,ke)}}function G(F,I,ee){let se=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(se=s.TEXTURE_3D);let le=Q(F,I),ie=I.source;t.bindTexture(se,F.__webglTexture,s.TEXTURE0+ee);let Be=n.get(ie);if(ie.version!==Be.__version||le===!0){t.activeTexture(s.TEXTURE0+ee);let Me=gt.getPrimaries(gt.workingColorSpace),ze=I.colorSpace===Xi?null:gt.getPrimaries(I.colorSpace),ke=I.colorSpace===Xi||Me===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let de=v(I.image,!1,i.maxTextureSize);de=Ut(I,de);let Ie=r.convert(I.format,I.colorSpace),Qe=r.convert(I.type),He=y(I.internalFormat,Ie,Qe,I.colorSpace,I.isVideoTexture);Y(se,I);let Te,Je=I.mipmaps,X=I.isVideoTexture!==!0,me=Be.__version===void 0||le===!0,Se=ie.dataReady,Ue=w(I,de);if(I.isDepthTexture)He=x(I.format===Lr,I.type),me&&(X?t.texStorage2D(s.TEXTURE_2D,1,He,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,He,de.width,de.height,0,Ie,Qe,null));else if(I.isDataTexture)if(Je.length>0){X&&me&&t.texStorage2D(s.TEXTURE_2D,Ue,He,Je[0].width,Je[0].height);for(let he=0,ae=Je.length;he<ae;he++)Te=Je[he],X?Se&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Te.width,Te.height,Ie,Qe,Te.data):t.texImage2D(s.TEXTURE_2D,he,He,Te.width,Te.height,0,Ie,Qe,Te.data);I.generateMipmaps=!1}else X?(me&&t.texStorage2D(s.TEXTURE_2D,Ue,He,de.width,de.height),Se&&$(I,de,Ie,Qe)):t.texImage2D(s.TEXTURE_2D,0,He,de.width,de.height,0,Ie,Qe,de.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){X&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,He,Je[0].width,Je[0].height,de.depth);for(let he=0,ae=Je.length;he<ae;he++)if(Te=Je[he],I.format!==Sn)if(Ie!==null)if(X){if(Se)if(I.layerUpdates.size>0){let Oe=Mu(Te.width,Te.height,I.format,I.type);for(let nt of I.layerUpdates){let dt=Te.data.subarray(nt*Oe/Te.data.BYTES_PER_ELEMENT,(nt+1)*Oe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,nt,Te.width,Te.height,1,Ie,dt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Te.width,Te.height,de.depth,Ie,Te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,He,Te.width,Te.height,de.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Te.width,Te.height,de.depth,Ie,Qe,Te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,He,Te.width,Te.height,de.depth,0,Ie,Qe,Te.data)}else{X&&me&&t.texStorage2D(s.TEXTURE_2D,Ue,He,Je[0].width,Je[0].height);for(let he=0,ae=Je.length;he<ae;he++)Te=Je[he],I.format!==Sn?Ie!==null?X?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Te.width,Te.height,Ie,Te.data):t.compressedTexImage2D(s.TEXTURE_2D,he,He,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Se&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Te.width,Te.height,Ie,Qe,Te.data):t.texImage2D(s.TEXTURE_2D,he,He,Te.width,Te.height,0,Ie,Qe,Te.data)}else if(I.isDataArrayTexture)if(X){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ue,He,de.width,de.height,de.depth),Se)if(I.layerUpdates.size>0){let he=Mu(de.width,de.height,I.format,I.type);for(let ae of I.layerUpdates){let Oe=de.data.subarray(ae*he/de.data.BYTES_PER_ELEMENT,(ae+1)*he/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,de.width,de.height,1,Ie,Qe,Oe)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ie,Qe,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,de.width,de.height,de.depth,0,Ie,Qe,de.data);else if(I.isData3DTexture)X?(me&&t.texStorage3D(s.TEXTURE_3D,Ue,He,de.width,de.height,de.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ie,Qe,de.data)):t.texImage3D(s.TEXTURE_3D,0,He,de.width,de.height,de.depth,0,Ie,Qe,de.data);else if(I.isFramebufferTexture){if(me)if(X)t.texStorage2D(s.TEXTURE_2D,Ue,He,de.width,de.height);else{let he=de.width,ae=de.height;for(let Oe=0;Oe<Ue;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,He,he,ae,0,Ie,Qe,null),he>>=1,ae>>=1}}else if(Je.length>0){if(X&&me){let he=Lt(Je[0]);t.texStorage2D(s.TEXTURE_2D,Ue,He,he.width,he.height)}for(let he=0,ae=Je.length;he<ae;he++)Te=Je[he],X?Se&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ie,Qe,Te):t.texImage2D(s.TEXTURE_2D,he,He,Ie,Qe,Te);I.generateMipmaps=!1}else if(X){if(me){let he=Lt(de);t.texStorage2D(s.TEXTURE_2D,Ue,He,he.width,he.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Qe,de)}else t.texImage2D(s.TEXTURE_2D,0,He,Ie,Qe,de);m(I)&&h(se),Be.__version=ie.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function H(F,I,ee){if(I.image.length!==6)return;let se=Q(F,I),le=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ee);let ie=n.get(le);if(le.version!==ie.__version||se===!0){t.activeTexture(s.TEXTURE0+ee);let Be=gt.getPrimaries(gt.workingColorSpace),Me=I.colorSpace===Xi?null:gt.getPrimaries(I.colorSpace),ze=I.colorSpace===Xi||Be===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let ke=I.isCompressedTexture||I.image[0].isCompressedTexture,de=I.image[0]&&I.image[0].isDataTexture,Ie=[];for(let ae=0;ae<6;ae++)!ke&&!de?Ie[ae]=v(I.image[ae],!0,i.maxCubemapSize):Ie[ae]=de?I.image[ae].image:I.image[ae],Ie[ae]=Ut(I,Ie[ae]);let Qe=Ie[0],He=r.convert(I.format,I.colorSpace),Te=r.convert(I.type),Je=y(I.internalFormat,He,Te,I.colorSpace),X=I.isVideoTexture!==!0,me=ie.__version===void 0||se===!0,Se=le.dataReady,Ue=w(I,Qe);Y(s.TEXTURE_CUBE_MAP,I);let he;if(ke){X&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,Je,Qe.width,Qe.height);for(let ae=0;ae<6;ae++){he=Ie[ae].mipmaps;for(let Oe=0;Oe<he.length;Oe++){let nt=he[Oe];I.format!==Sn?He!==null?X?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,0,0,nt.width,nt.height,He,nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,Je,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,0,0,nt.width,nt.height,He,Te,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,Je,nt.width,nt.height,0,He,Te,nt.data)}}}else{if(he=I.mipmaps,X&&me){he.length>0&&Ue++;let ae=Lt(Ie[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,Je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(de){X?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ie[ae].width,Ie[ae].height,He,Te,Ie[ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Ie[ae].width,Ie[ae].height,0,He,Te,Ie[ae].data);for(let Oe=0;Oe<he.length;Oe++){let dt=he[Oe].image[ae].image;X?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,0,0,dt.width,dt.height,He,Te,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,Je,dt.width,dt.height,0,He,Te,dt.data)}}else{X?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,Te,Ie[ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,He,Te,Ie[ae]);for(let Oe=0;Oe<he.length;Oe++){let nt=he[Oe];X?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,0,0,He,Te,nt.image[ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,Je,He,Te,nt.image[ae])}}}m(I)&&h(s.TEXTURE_CUBE_MAP),ie.__version=le.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function q(F,I,ee,se,le,ie){let Be=r.convert(ee.format,ee.colorSpace),Me=r.convert(ee.type),ze=y(ee.internalFormat,Be,Me,ee.colorSpace),ke=n.get(I),de=n.get(ee);if(de.__renderTarget=I,!ke.__hasExternalTextures){let Ie=Math.max(1,I.width>>ie),Qe=Math.max(1,I.height>>ie);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,ie,ze,Ie,Qe,I.depth,0,Be,Me,null):t.texImage2D(le,ie,ze,Ie,Qe,0,Be,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Le(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,le,de.__webglTexture,0,yt(I)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,le,de.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(F,I,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,F),I.depthBuffer){let se=I.depthTexture,le=se&&se.isDepthTexture?se.type:null,ie=x(I.stencilBuffer,le),Be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=yt(I);Le(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,ie,I.width,I.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ie,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ie,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,F)}else{let se=I.textures;for(let le=0;le<se.length;le++){let ie=se[le],Be=r.convert(ie.format,ie.colorSpace),Me=r.convert(ie.type),ze=y(ie.internalFormat,Be,Me,ie.colorSpace),ke=yt(I);ee&&Le(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ze,I.width,I.height):Le(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,ze,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ze,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(I.depthTexture);se.__renderTarget=I,(!se.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let le=se.__webglTexture,ie=yt(I);if(I.depthTexture.format===xr)Le(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(I.depthTexture.format===Lr)Le(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ae(F){let I=n.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let se=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),se){let le=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),I.__depthDisposeCallback=le}I.__boundDepthTexture=se}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let se=F.texture.mipmaps;se&&se.length>0?ce(I.__webglFramebuffer[0],F):ce(I.__webglFramebuffer,F)}else if(ee){I.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[se]),I.__webglDepthbuffer[se]===void 0)I.__webglDepthbuffer[se]=s.createRenderbuffer(),oe(I.__webglDepthbuffer[se],F,!1);else{let le=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=I.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,ie)}}else{let se=F.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),oe(I.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,ie)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(F,I,ee){let se=n.get(F);I!==void 0&&q(se.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Ae(F)}function V(F){let I=F.texture,ee=n.get(F),se=n.get(I);F.addEventListener("dispose",A);let le=F.textures,ie=F.isWebGLCubeRenderTarget===!0,Be=le.length>1;if(Be||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=I.version,o.memory.textures++),ie){ee.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(I.mipmaps&&I.mipmaps.length>0){ee.__webglFramebuffer[Me]=[];for(let ze=0;ze<I.mipmaps.length;ze++)ee.__webglFramebuffer[Me][ze]=s.createFramebuffer()}else ee.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Me=0;Me<I.mipmaps.length;Me++)ee.__webglFramebuffer[Me]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Be)for(let Me=0,ze=le.length;Me<ze;Me++){let ke=n.get(le[Me]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&Le(F)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Me=0;Me<le.length;Me++){let ze=le[Me];ee.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Me]);let ke=r.convert(ze.format,ze.colorSpace),de=r.convert(ze.type),Ie=y(ze.internalFormat,ke,de,ze.colorSpace,F.isXRRenderTarget===!0),Qe=yt(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,Ie,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),Y(s.TEXTURE_CUBE_MAP,I);for(let Me=0;Me<6;Me++)if(I.mipmaps&&I.mipmaps.length>0)for(let ze=0;ze<I.mipmaps.length;ze++)q(ee.__webglFramebuffer[Me][ze],F,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ze);else q(ee.__webglFramebuffer[Me],F,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(I)&&h(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Me=0,ze=le.length;Me<ze;Me++){let ke=le[Me],de=n.get(ke),Ie=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ie=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ie,de.__webglTexture),Y(Ie,ke),q(ee.__webglFramebuffer,F,ke,s.COLOR_ATTACHMENT0+Me,Ie,0),m(ke)&&h(Ie)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,se.__webglTexture),Y(Me,I),I.mipmaps&&I.mipmaps.length>0)for(let ze=0;ze<I.mipmaps.length;ze++)q(ee.__webglFramebuffer[ze],F,I,s.COLOR_ATTACHMENT0,Me,ze);else q(ee.__webglFramebuffer,F,I,s.COLOR_ATTACHMENT0,Me,0);m(I)&&h(Me),t.unbindTexture()}F.depthBuffer&&Ae(F)}function vt(F){let I=F.textures;for(let ee=0,se=I.length;ee<se;ee++){let le=I[ee];if(m(le)){let ie=_(F),Be=n.get(le).__webglTexture;t.bindTexture(ie,Be),h(ie),t.unbindTexture()}}}let Ge=[],Ve=[];function ye(F){if(F.samples>0){if(Le(F)===!1){let I=F.textures,ee=F.width,se=F.height,le=s.COLOR_BUFFER_BIT,ie=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=n.get(F),Me=I.length>1;if(Me)for(let ke=0;ke<I.length;ke++)t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let ze=F.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ke=0;ke<I.length;ke++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[ke]);let de=n.get(I[ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,ee,se,0,0,ee,se,le,s.NEAREST),c===!0&&(Ge.length=0,Ve.length=0,Ge.push(s.COLOR_ATTACHMENT0+ke),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Ge.push(ie),Ve.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let ke=0;ke<I.length;ke++){t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,Be.__webglColorRenderbuffer[ke]);let de=n.get(I[ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function yt(F){return Math.min(i.maxSamples,F.samples)}function Le(F){let I=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function je(F){let I=o.render.frame;u.get(F)!==I&&(u.set(F,I),F.update())}function Ut(F,I){let ee=F.colorSpace,se=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==nn&&ee!==Xi&&(gt.getTransfer(ee)===Pt?(se!==Sn||le!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),I}function Lt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=ot,this.setupRenderTarget=V,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Le}function X_(s,e){function t(n,i=Xi){let r,o=gt.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===cc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return s.BYTE;if(n===ru)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===ac)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===jn)return s.HALF_FLOAT;if(n===cu)return s.ALPHA;if(n===lu)return s.RGB;if(n===Sn)return s.RGBA;if(n===xr)return s.DEPTH_COMPONENT;if(n===Lr)return s.DEPTH_STENCIL;if(n===Dr)return s.RED;if(n===uc)return s.RED_INTEGER;if(n===uu)return s.RG;if(n===hc)return s.RG_INTEGER;if(n===fc)return s.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===Uo)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===_c||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===_c)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===Mc||n===bc||n===Sc||n===Tc||n===wc||n===Ac||n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Nc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===zc||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Uu,h={},_=t.getContextAttributes(),y=null,x=null,w=[],T=[],A=new Fe,E=null,S=new zt;S.viewport=new ut;let b=new zt;b.viewport=new ut;let M=[S,b],C=new ja,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let H=w[G];return H===void 0&&(H=new Sr,w[G]=H),H.getTargetRaySpace()},this.getControllerGrip=function(G){let H=w[G];return H===void 0&&(H=new Sr,w[G]=H),H.getGripSpace()},this.getHand=function(G){let H=w[G];return H===void 0&&(H=new Sr,w[G]=H),H.getHandSpace()};function L(G){let H=T.indexOf(G.inputSource);if(H===-1)return;let q=w[H];q!==void 0&&(q.update(G.inputSource,G.frame,l||o),q.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",O);for(let G=0;G<w.length;G++){let H=T[G];H!==null&&(T[G]=null,w[G].disconnect(H))}R=null,U=null,m.reset();for(let G in h)delete h[G];e.setRenderTarget(y),p=null,f=null,d=null,i=null,x=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",P),i.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,oe=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=_.stencil?Lr:xr,oe=_.stencil?Pr:yi);let Ae={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new dn(f.textureWidth,f.textureHeight,{format:Sn,type:zn,depthTexture:new zs(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new dn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(G){for(let H=0;H<G.removed.length;H++){let q=G.removed[H],oe=T.indexOf(q);oe>=0&&(T[oe]=null,w[oe].disconnect(q))}for(let H=0;H<G.added.length;H++){let q=G.added[H],oe=T.indexOf(q);if(oe===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=T.length){T.push(q),oe=Ae;break}else if(T[Ae]===null){T[Ae]=q,oe=Ae;break}if(oe===-1)break}let ce=w[oe];ce&&ce.connect(q)}}let N=new z,B=new z;function k(G,H,q){N.setFromMatrixPosition(H.matrixWorld),B.setFromMatrixPosition(q.matrixWorld);let oe=N.distanceTo(B),ce=H.projectionMatrix.elements,Ae=q.projectionMatrix.elements,ot=ce[14]/(ce[10]-1),V=ce[14]/(ce[10]+1),vt=(ce[9]+1)/ce[5],Ge=(ce[9]-1)/ce[5],Ve=(ce[8]-1)/ce[0],ye=(Ae[8]+1)/Ae[0],yt=ot*Ve,Le=ot*ye,je=oe/(-Ve+ye),Ut=je*-Ve;if(H.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ut),G.translateZ(je),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ce[10]===-1)G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Lt=ot+je,F=V+je,I=yt-Ut,ee=Le+(oe-Ut),se=vt*V/F*Lt,le=Ge*V/F*Lt;G.projectionMatrix.makePerspective(I,ee,se,le,Lt,F),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function W(G,H){H===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(H.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let H=G.near,q=G.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(q=m.depthFar)),C.near=b.near=S.near=H,C.far=b.far=S.far=q,(R!==C.near||U!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,U=C.far),C.layers.mask=G.layers.mask|6,S.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let oe=G.parent,ce=C.cameras;W(C,oe);for(let Ae=0;Ae<ce.length;Ae++)W(ce[Ae],oe);ce.length===2?k(C,S,b):C.projectionMatrix.copy(S.projectionMatrix),Y(G,C,oe)};function Y(G,H,q){q===null?G.matrix.copy(H.matrixWorld):(G.matrix.copy(q.matrixWorld),G.matrix.invert(),G.matrix.multiply(H.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(H.projectionMatrix),G.projectionMatrixInverse.copy(H.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Us*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(G){return h[G]};let Q=null;function J(G,H){if(u=H.getViewerPose(l||o),g=H,u!==null){let q=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let oe=!1;q.length!==C.cameras.length&&(C.cameras.length=0,oe=!0);for(let V=0;V<q.length;V++){let vt=q[V],Ge=null;if(p!==null)Ge=p.getViewport(vt);else{let ye=d.getViewSubImage(f,vt);Ge=ye.viewport,V===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let Ve=M[V];Ve===void 0&&(Ve=new zt,Ve.layers.enable(V),Ve.viewport=new ut,M[V]=Ve),Ve.matrix.fromArray(vt.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(vt.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),V===0&&(C.matrix.copy(Ve.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),oe===!0&&C.cameras.push(Ve)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let V=d.getDepthInformation(q[0]);V&&V.isValid&&V.texture&&m.init(V,i.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let V=0;V<q.length;V++){let vt=q[V].camera;if(vt){let Ge=h[vt];Ge||(Ge=new xo,h[vt]=Ge);let Ve=d.getCameraImage(vt);Ge.sourceTexture=Ve}}}}for(let q=0;q<w.length;q++){let oe=T[q],ce=w[q];oe!==null&&ce!==void 0&&ce.update(oe,H,l||o)}Q&&Q(G,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let $=new Ld;$.setAnimationLoop(J),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}},Ks=new Fn,Z_=new et;function j_(s,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,xu(s)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function i(m,h,_,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,_,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===on&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===on&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let _=e.get(h),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,Ks.copy(x),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Ks)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,_,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,_){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let _=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=i[_.id];x===void 0&&(g(_),x=u(_),i[_.id]=x,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let T=e.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function u(_){let y=d();_.__bindingPointIndex=y;let x=s.createBuffer(),w=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],x=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){let E=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,b=E.length;S<b;S++){let M=E[S];if(p(M,T,S,w)===!0){let C=M.__offset,R=Array.isArray(M.value)?M.value:[M.value],U=0;for(let L=0;L<R.length;L++){let P=R[L],O=v(P);typeof P=="number"||typeof P=="boolean"?(M.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,C+U,M.__data)):P.isMatrix3?(M.__data[0]=P.elements[0],M.__data[1]=P.elements[1],M.__data[2]=P.elements[2],M.__data[3]=0,M.__data[4]=P.elements[3],M.__data[5]=P.elements[4],M.__data[6]=P.elements[5],M.__data[7]=0,M.__data[8]=P.elements[6],M.__data[9]=P.elements[7],M.__data[10]=P.elements[8],M.__data[11]=0):(P.toArray(M.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,M.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,y,x,w){let T=_.value,A=y+"_"+x;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let E=w[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return w[A]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(_){let y=_.uniforms,x=0,w=16;for(let A=0,E=y.length;A<E;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,M=S.length;b<M;b++){let C=S[b],R=Array.isArray(C.value)?C.value:[C.value];for(let U=0,L=R.length;U<L;U++){let P=R[U],O=v(P),N=x%w,B=N%O.boundary,k=N+B;x+=B,k!==0&&w-k<O.storage&&(x+=w-k),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=O.storage}}}let T=x%w;return T>0&&(x+=w-T),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function h(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:h}}var Xc=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,h=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=Et;let T=0,A=0,E=null,S=-1,b=null,M=new ut,C=new ut,R=null,U=new _e(0),L=0,P=t.width,O=t.height,N=1,B=null,k=null,W=new ut(0,0,P,O),Y=new ut(0,0,P,O),Q=!1,J=new Er,$=!1,G=!1,H=new et,q=new z,oe=new ut,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function ot(){return E===null?N:1}let V=n;function vt(D,Z){return t.getContext(D,Z)}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),V===null){let Z="webgl2";if(V=vt(Z,D),V===null)throw vt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ge,Ve,ye,yt,Le,je,Ut,Lt,F,I,ee,se,le,ie,Be,Me,ze,ke,de,Ie,Qe,He,Te,Je;function X(){Ge=new p1(V),Ge.init(),He=new X_(V,Ge),Ve=new a1(V,Ge,e,He),ye=new G_(V,Ge),Ve.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),yt=new x1(V),Le=new I_,je=new W_(V,Ge,ye,Le,Ve,He,yt),Ut=new l1(x),Lt=new d1(x),F=new S0(V),Te=new r1(V,F),I=new m1(V,F,yt,Te),ee=new v1(V,I,F,yt),de=new _1(V,Ve,je),Me=new c1(Le),se=new R_(x,Ut,Lt,Ge,Ve,Te,Me),le=new j_(x,Le),ie=new L_,Be=new B_(Ge),ke=new s1(x,Ut,Lt,ye,ee,p,c),ze=new V_(x,ee,Ve),Je=new K_(V,yt,Ve,ye),Ie=new o1(V,Ge,yt),Qe=new g1(V,Ge,yt),yt.programs=se.programs,x.capabilities=Ve,x.extensions=Ge,x.properties=Le,x.renderLists=ie,x.shadowMap=ze,x.state=ye,x.info=yt}X();let me=new Nu(x,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let D=Ge.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ge.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(D){D!==void 0&&(N=D,this.setSize(P,O,!1))},this.getSize=function(D){return D.set(P,O)},this.setSize=function(D,Z,ne=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,O=Z,t.width=Math.floor(D*N),t.height=Math.floor(Z*N),ne===!0&&(t.style.width=D+"px",t.style.height=Z+"px"),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(P*N,O*N).floor()},this.setDrawingBufferSize=function(D,Z,ne){P=D,O=Z,N=ne,t.width=Math.floor(D*ne),t.height=Math.floor(Z*ne),this.setViewport(0,0,D,Z)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(W)},this.setViewport=function(D,Z,ne,te){D.isVector4?W.set(D.x,D.y,D.z,D.w):W.set(D,Z,ne,te),ye.viewport(M.copy(W).multiplyScalar(N).round())},this.getScissor=function(D){return D.copy(Y)},this.setScissor=function(D,Z,ne,te){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,Z,ne,te),ye.scissor(C.copy(Y).multiplyScalar(N).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(D){ye.setScissorTest(Q=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){k=D},this.getClearColor=function(D){return D.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,ne=!0){let te=0;if(D){let K=!1;if(E!==null){let fe=E.texture.format;K=fe===fc||fe===hc||fe===uc}if(K){let fe=E.texture.type,Ce=fe===zn||fe===yi||fe===Ir||fe===Pr||fe===cc||fe===lc,Ne=ke.getClearColor(),De=ke.getClearAlpha(),qe=Ne.r,$e=Ne.g,Ke=Ne.b;Ce?(g[0]=qe,g[1]=$e,g[2]=Ke,g[3]=De,V.clearBufferuiv(V.COLOR,0,g)):(v[0]=qe,v[1]=$e,v[2]=Ke,v[3]=De,V.clearBufferiv(V.COLOR,0,v))}else te|=V.COLOR_BUFFER_BIT}Z&&(te|=V.DEPTH_BUFFER_BIT),ne&&(te|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ke.dispose(),ie.dispose(),Be.dispose(),Le.dispose(),Ut.dispose(),Lt.dispose(),ee.dispose(),Te.dispose(),Je.dispose(),se.dispose(),me.dispose(),me.removeEventListener("sessionstart",Hn),me.removeEventListener("sessionend",jo),ei.stop()};function Se(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=yt.autoReset,Z=ze.enabled,ne=ze.autoUpdate,te=ze.needsUpdate,K=ze.type;X(),yt.autoReset=D,ze.enabled=Z,ze.autoUpdate=ne,ze.needsUpdate=te,ze.type=K}function he(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){let Z=D.target;Z.removeEventListener("dispose",ae),Oe(Z)}function Oe(D){nt(D),Le.remove(D)}function nt(D){let Z=Le.get(D).programs;Z!==void 0&&(Z.forEach(function(ne){se.releaseProgram(ne)}),D.isShaderMaterial&&se.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,ne,te,K,fe){Z===null&&(Z=ce);let Ce=K.isMesh&&K.matrixWorld.determinant()<0,Ne=ji(D,Z,ne,te,K);ye.setMaterial(te,Ce);let De=ne.index,qe=1;if(te.wireframe===!0){if(De=I.getWireframeAttribute(ne),De===void 0)return;qe=2}let $e=ne.drawRange,Ke=ne.attributes.position,ct=$e.start*qe,Mt=($e.start+$e.count)*qe;fe!==null&&(ct=Math.max(ct,fe.start*qe),Mt=Math.min(Mt,(fe.start+fe.count)*qe)),De!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,De.count)):Ke!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,Ke.count));let bt=Mt-ct;if(bt<0||bt===1/0)return;Te.setup(K,te,Ne,ne,De);let At,Rt=Ie;if(De!==null&&(At=F.get(De),Rt=Qe,Rt.setIndex(At)),K.isMesh)te.wireframe===!0?(ye.setLineWidth(te.wireframeLinewidth*ot()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(K.isLine){let Ye=te.linewidth;Ye===void 0&&(Ye=1),ye.setLineWidth(Ye*ot()),K.isLineSegments?Rt.setMode(V.LINES):K.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else K.isPoints?Rt.setMode(V.POINTS):K.isSprite&&Rt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ye=K._multiDrawStarts,Dt=K._multiDrawCounts,mt=K._multiDrawCount,cn=De?F.get(De).bytesPerElement:1,Gn=Le.get(te).currentProgram.getUniforms();for(let Ht=0;Ht<mt;Ht++)Gn.setValue(V,"_gl_DrawID",Ht),Rt.render(Ye[Ht]/cn,Dt[Ht])}else if(K.isInstancedMesh)Rt.renderInstances(ct,bt,K.count);else if(ne.isInstancedBufferGeometry){let Ye=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Dt=Math.min(ne.instanceCount,Ye);Rt.renderInstances(ct,bt,Dt)}else Rt.render(ct,bt)};function dt(D,Z,ne){D.transparent===!0&&D.side===Ct&&D.forceSinglePass===!1?(D.side=on,D.needsUpdate=!0,vs(D,Z,ne),D.side=Nn,D.needsUpdate=!0,vs(D,Z,ne),D.side=Ct):vs(D,Z,ne)}this.compile=function(D,Z,ne=null){ne===null&&(ne=D),h=Be.get(ne),h.init(Z),y.push(h),ne.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(h.pushLight(K),K.castShadow&&h.pushShadow(K))}),D!==ne&&D.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(h.pushLight(K),K.castShadow&&h.pushShadow(K))}),h.setupLights();let te=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let fe=K.material;if(fe)if(Array.isArray(fe))for(let Ce=0;Ce<fe.length;Ce++){let Ne=fe[Ce];dt(Ne,ne,K),te.add(Ne)}else dt(fe,ne,K),te.add(fe)}),h=y.pop(),te},this.compileAsync=function(D,Z,ne=null){let te=this.compile(D,Z,ne);return new Promise(K=>{function fe(){if(te.forEach(function(Ce){Le.get(Ce).currentProgram.isReady()&&te.delete(Ce)}),te.size===0){K(D);return}setTimeout(fe,10)}Ge.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let St=null;function Qn(D){St&&St(D)}function Hn(){ei.stop()}function jo(){ei.start()}let ei=new Ld;ei.setAnimationLoop(Qn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(D){St=D,me.setAnimationLoop(D),D===null?ei.stop():ei.start()},me.addEventListener("sessionstart",Hn),me.addEventListener("sessionend",jo),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(Z),Z=me.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,Z,E),h=Be.get(D,y.length),h.init(Z),y.push(h),H.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(H,ai,Z.reversedDepth),G=this.localClippingEnabled,$=Me.init(this.clippingPlanes,G),m=ie.get(D,_.length),m.init(),_.push(m),me.enabled===!0&&me.isPresenting===!0){let fe=x.xr.getDepthSensingMesh();fe!==null&&Yi(fe,Z,-1/0,x.sortObjects)}Yi(D,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(B,k),Ae=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ae&&ke.addToRenderList(m,D),this.info.render.frame++,$===!0&&Me.beginShadows();let ne=h.state.shadowsArray;ze.render(ne,D,Z),$===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,K=m.transmissive;if(h.setupLights(),Z.isArrayCamera){let fe=Z.cameras;if(K.length>0)for(let Ce=0,Ne=fe.length;Ce<Ne;Ce++){let De=fe[Ce];xs(te,K,D,De)}Ae&&ke.render(D);for(let Ce=0,Ne=fe.length;Ce<Ne;Ce++){let De=fe[Ce];mn(m,D,De,De.viewport)}}else K.length>0&&xs(te,K,D,Z),Ae&&ke.render(D),mn(m,D,Z);E!==null&&A===0&&(je.updateMultisampleRenderTarget(E),je.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(x,D,Z),Te.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],$===!0&&Me.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Yi(D,Z,ne,te){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)ne=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)h.pushLight(D),D.castShadow&&h.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||J.intersectsSprite(D)){te&&oe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(H);let Ce=ee.update(D),Ne=D.material;Ne.visible&&m.push(D,Ce,Ne,ne,oe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||J.intersectsObject(D))){let Ce=ee.update(D),Ne=D.material;if(te&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),oe.copy(D.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),oe.copy(Ce.boundingSphere.center)),oe.applyMatrix4(D.matrixWorld).applyMatrix4(H)),Array.isArray(Ne)){let De=Ce.groups;for(let qe=0,$e=De.length;qe<$e;qe++){let Ke=De[qe],ct=Ne[Ke.materialIndex];ct&&ct.visible&&m.push(D,Ce,ct,ne,oe.z,Ke)}}else Ne.visible&&m.push(D,Ce,Ne,ne,oe.z,null)}}let fe=D.children;for(let Ce=0,Ne=fe.length;Ce<Ne;Ce++)Yi(fe[Ce],Z,ne,te)}function mn(D,Z,ne,te){let K=D.opaque,fe=D.transmissive,Ce=D.transparent;h.setupLightsView(ne),$===!0&&Me.setGlobalState(x.clippingPlanes,ne),te&&ye.viewport(M.copy(te)),K.length>0&&wi(K,Z,ne),fe.length>0&&wi(fe,Z,ne),Ce.length>0&&wi(Ce,Z,ne),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function xs(D,Z,ne,te){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[te.id]===void 0&&(h.state.transmissionRenderTarget[te.id]=new dn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?jn:zn,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let fe=h.state.transmissionRenderTarget[te.id],Ce=te.viewport||M;fe.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);let Ne=x.getRenderTarget(),De=x.getActiveCubeFace(),qe=x.getActiveMipmapLevel();x.setRenderTarget(fe),x.getClearColor(U),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Ae&&ke.render(ne);let $e=x.toneMapping;x.toneMapping=Wi;let Ke=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),h.setupLightsView(te),$===!0&&Me.setGlobalState(x.clippingPlanes,te),wi(D,ne,te),je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Mt=0,bt=Z.length;Mt<bt;Mt++){let At=Z[Mt],Rt=At.object,Ye=At.geometry,Dt=At.material,mt=At.group;if(Dt.side===Ct&&Rt.layers.test(te.layers)){let cn=Dt.side;Dt.side=on,Dt.needsUpdate=!0,_s(Rt,ne,te,Ye,Dt,mt),Dt.side=cn,Dt.needsUpdate=!0,ct=!0}}ct===!0&&(je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe))}x.setRenderTarget(Ne,De,qe),x.setClearColor(U,L),Ke!==void 0&&(te.viewport=Ke),x.toneMapping=$e}function wi(D,Z,ne){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,fe=D.length;K<fe;K++){let Ce=D[K],Ne=Ce.object,De=Ce.geometry,qe=Ce.group,$e=Ce.material;$e.allowOverride===!0&&te!==null&&($e=te),Ne.layers.test(ne.layers)&&_s(Ne,Z,ne,De,$e,qe)}}function _s(D,Z,ne,te,K,fe){D.onBeforeRender(x,Z,ne,te,K,fe),D.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(x,Z,ne,te,D,fe),K.transparent===!0&&K.side===Ct&&K.forceSinglePass===!1?(K.side=on,K.needsUpdate=!0,x.renderBufferDirect(ne,Z,te,K,D,fe),K.side=Nn,K.needsUpdate=!0,x.renderBufferDirect(ne,Z,te,K,D,fe),K.side=Ct):x.renderBufferDirect(ne,Z,te,K,D,fe),D.onAfterRender(x,Z,ne,te,K,fe)}function vs(D,Z,ne){Z.isScene!==!0&&(Z=ce);let te=Le.get(D),K=h.state.lights,fe=h.state.shadowsArray,Ce=K.state.version,Ne=se.getParameters(D,K.state,fe,Z,ne),De=se.getProgramCacheKey(Ne),qe=te.programs;te.environment=D.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(D.isMeshStandardMaterial?Lt:Ut).get(D.envMap||te.environment),te.envMapRotation=te.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,qe===void 0&&(D.addEventListener("dispose",ae),qe=new Map,te.programs=qe);let $e=qe.get(De);if($e!==void 0){if(te.currentProgram===$e&&te.lightsStateVersion===Ce)return Zi(D,Ne),$e}else Ne.uniforms=se.getUniforms(D),D.onBeforeCompile(Ne,x),$e=se.acquireProgram(Ne,De),qe.set(De,$e),te.uniforms=Ne.uniforms;let Ke=te.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ke.clippingPlanes=Me.uniform),Zi(D,Ne),te.needsLights=il(D),te.lightsStateVersion=Ce,te.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.lightProbe.value=K.state.probe,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.directionalShadowMap.value=K.state.directionalShadowMap,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotShadowMap.value=K.state.spotShadowMap,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMap.value=K.state.pointShadowMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=$e,te.uniformsList=null,$e}function er(D){if(D.uniformsList===null){let Z=D.currentProgram.getUniforms();D.uniformsList=Or.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function Zi(D,Z){let ne=Le.get(D);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.batchingColor=Z.batchingColor,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.instancingMorph=Z.instancingMorph,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function ji(D,Z,ne,te,K){Z.isScene!==!0&&(Z=ce),je.resetTextureUnits();let fe=Z.fog,Ce=te.isMeshStandardMaterial?Z.environment:null,Ne=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:nn,De=(te.isMeshStandardMaterial?Lt:Ut).get(te.envMap||Ce),qe=te.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,$e=!!ne.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ke=!!ne.morphAttributes.position,ct=!!ne.morphAttributes.normal,Mt=!!ne.morphAttributes.color,bt=Wi;te.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(bt=x.toneMapping);let At=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Rt=At!==void 0?At.length:0,Ye=Le.get(te),Dt=h.state.lights;if($===!0&&(G===!0||D!==b)){let en=D===b&&te.id===S;Me.setState(te,D,en)}let mt=!1;te.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Dt.state.version||Ye.outputColorSpace!==Ne||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==De||te.fog===!0&&Ye.fog!==fe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Me.numPlanes||Ye.numIntersection!==Me.numIntersection)||Ye.vertexAlphas!==qe||Ye.vertexTangents!==$e||Ye.morphTargets!==Ke||Ye.morphNormals!==ct||Ye.morphColors!==Mt||Ye.toneMapping!==bt||Ye.morphTargetsCount!==Rt)&&(mt=!0):(mt=!0,Ye.__version=te.version);let cn=Ye.currentProgram;mt===!0&&(cn=vs(te,Z,K));let Gn=!1,Ht=!1,ys=!1,Ot=cn.getUniforms(),wn=Ye.uniforms;if(ye.useProgram(cn.program)&&(Gn=!0,Ht=!0,ys=!0),te.id!==S&&(S=te.id,Ht=!0),Gn||b!==D){ye.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ot.setValue(V,"projectionMatrix",D.projectionMatrix),Ot.setValue(V,"viewMatrix",D.matrixWorldInverse);let ln=Ot.map.cameraPosition;ln!==void 0&&ln.setValue(V,q.setFromMatrixPosition(D.matrixWorld)),Ve.logarithmicDepthBuffer&&Ot.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ot.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,Ht=!0,ys=!0)}if(K.isSkinnedMesh){Ot.setOptional(V,K,"bindMatrix"),Ot.setOptional(V,K,"bindMatrixInverse");let en=K.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ot.setValue(V,"boneTexture",en.boneTexture,je))}K.isBatchedMesh&&(Ot.setOptional(V,K,"batchingTexture"),Ot.setValue(V,"batchingTexture",K._matricesTexture,je),Ot.setOptional(V,K,"batchingIdTexture"),Ot.setValue(V,"batchingIdTexture",K._indirectTexture,je),Ot.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&Ot.setValue(V,"batchingColorTexture",K._colorsTexture,je));let An=ne.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&de.update(K,ne,cn),(Ht||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,Ot.setValue(V,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(wn.envMap.value=De,wn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(wn.envMapIntensity.value=Z.environmentIntensity),Ht&&(Ot.setValue(V,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&tr(wn,ys),fe&&te.fog===!0&&le.refreshFogUniforms(wn,fe),le.refreshMaterialUniforms(wn,te,N,O,h.state.transmissionRenderTarget[D.id]),Or.upload(V,er(Ye),wn,je)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Or.upload(V,er(Ye),wn,je),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ot.setValue(V,"center",K.center),Ot.setValue(V,"modelViewMatrix",K.modelViewMatrix),Ot.setValue(V,"normalMatrix",K.normalMatrix),Ot.setValue(V,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let en=te.uniformsGroups;for(let ln=0,xn=en.length;ln<xn;ln++){let Ai=en[ln];Je.update(Ai,cn),Je.bind(Ai,cn)}}return cn}function tr(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function il(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,Z,ne){let te=Le.get(D);te.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Le.get(D.texture).__webglTexture=Z,Le.get(D.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ne,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Z){let ne=Le.get(D);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0};let sl=V.createFramebuffer();this.setRenderTarget=function(D,Z=0,ne=0){E=D,T=Z,A=ne;let te=!0,K=null,fe=!1,Ce=!1;if(D){let De=Le.get(D);if(De.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(V.FRAMEBUFFER,null),te=!1;else if(De.__webglFramebuffer===void 0)je.setupRenderTarget(D);else if(De.__hasExternalTextures)je.rebindTextures(D,Le.get(D.texture).__webglTexture,Le.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ke=D.depthTexture;if(De.__boundDepthTexture!==Ke){if(Ke!==null&&Le.has(Ke)&&(D.width!==Ke.image.width||D.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(D)}}let qe=D.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let $e=Le.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?K=$e[Z][ne]:K=$e[Z],fe=!0):D.samples>0&&je.useMultisampledRTT(D)===!1?K=Le.get(D).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[ne]:K=$e,M.copy(D.viewport),C.copy(D.scissor),R=D.scissorTest}else M.copy(W).multiplyScalar(N).floor(),C.copy(Y).multiplyScalar(N).floor(),R=Q;if(ne!==0&&(K=sl),ye.bindFramebuffer(V.FRAMEBUFFER,K)&&te&&ye.drawBuffers(D,K),ye.viewport(M),ye.scissor(C),ye.setScissorTest(R),fe){let De=Le.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,De.__webglTexture,ne)}else if(Ce){let De=Z;for(let qe=0;qe<D.textures.length;qe++){let $e=Le.get(D.textures[qe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qe,$e.__webglTexture,ne,De)}}else if(D!==null&&ne!==0){let De=Le.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,ne)}S=-1},this.readRenderTargetPixels=function(D,Z,ne,te,K,fe,Ce,Ne=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Le.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){ye.bindFramebuffer(V.FRAMEBUFFER,De);try{let qe=D.textures[Ne],$e=qe.format,Ke=qe.type;if(!Ve.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-te&&ne>=0&&ne<=D.height-K&&(D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne),V.readPixels(Z,ne,te,K,He.convert($e),He.convert(Ke),fe))}finally{let qe=E!==null?Le.get(E).__webglFramebuffer:null;ye.bindFramebuffer(V.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(D,Z,ne,te,K,fe,Ce,Ne=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Le.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(Z>=0&&Z<=D.width-te&&ne>=0&&ne<=D.height-K){ye.bindFramebuffer(V.FRAMEBUFFER,De);let qe=D.textures[Ne],$e=qe.format,Ke=qe.type;if(!Ve.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.bufferData(V.PIXEL_PACK_BUFFER,fe.byteLength,V.STREAM_READ),D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne),V.readPixels(Z,ne,te,K,He.convert($e),He.convert(Ke),0);let Mt=E!==null?Le.get(E).__webglFramebuffer:null;ye.bindFramebuffer(V.FRAMEBUFFER,Mt);let bt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await rd(V,bt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ct),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,fe),V.deleteBuffer(ct),V.deleteSync(bt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Z=null,ne=0){let te=Math.pow(2,-ne),K=Math.floor(D.image.width*te),fe=Math.floor(D.image.height*te),Ce=Z!==null?Z.x:0,Ne=Z!==null?Z.y:0;je.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ce,Ne,K,fe),ye.unbindTexture()};let Ko=V.createFramebuffer(),gn=V.createFramebuffer();this.copyTextureToTexture=function(D,Z,ne=null,te=null,K=0,fe=null){fe===null&&(K!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=K,K=0):fe=0);let Ce,Ne,De,qe,$e,Ke,ct,Mt,bt,At=D.isCompressedTexture?D.mipmaps[fe]:D.image;if(ne!==null)Ce=ne.max.x-ne.min.x,Ne=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,$e=ne.min.y,Ke=ne.isBox3?ne.min.z:0;else{let An=Math.pow(2,-K);Ce=Math.floor(At.width*An),Ne=Math.floor(At.height*An),D.isDataArrayTexture?De=At.depth:D.isData3DTexture?De=Math.floor(At.depth*An):De=1,qe=0,$e=0,Ke=0}te!==null?(ct=te.x,Mt=te.y,bt=te.z):(ct=0,Mt=0,bt=0);let Rt=He.convert(Z.format),Ye=He.convert(Z.type),Dt;Z.isData3DTexture?(je.setTexture3D(Z,0),Dt=V.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(je.setTexture2DArray(Z,0),Dt=V.TEXTURE_2D_ARRAY):(je.setTexture2D(Z,0),Dt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let mt=V.getParameter(V.UNPACK_ROW_LENGTH),cn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Gn=V.getParameter(V.UNPACK_SKIP_PIXELS),Ht=V.getParameter(V.UNPACK_SKIP_ROWS),ys=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,At.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),V.pixelStorei(V.UNPACK_SKIP_ROWS,$e),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ke);let Ot=D.isDataArrayTexture||D.isData3DTexture,wn=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){let An=Le.get(D),en=Le.get(Z),ln=Le.get(An.__renderTarget),xn=Le.get(en.__renderTarget);ye.bindFramebuffer(V.READ_FRAMEBUFFER,ln.__webglFramebuffer),ye.bindFramebuffer(V.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Ai=0;Ai<De;Ai++)Ot&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(D).__webglTexture,K,Ke+Ai),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(Z).__webglTexture,fe,bt+Ai)),V.blitFramebuffer(qe,$e,Ce,Ne,ct,Mt,Ce,Ne,V.DEPTH_BUFFER_BIT,V.NEAREST);ye.bindFramebuffer(V.READ_FRAMEBUFFER,null),ye.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||Le.has(D)){let An=Le.get(D),en=Le.get(Z);ye.bindFramebuffer(V.READ_FRAMEBUFFER,Ko),ye.bindFramebuffer(V.DRAW_FRAMEBUFFER,gn);for(let ln=0;ln<De;ln++)Ot?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,An.__webglTexture,K,Ke+ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,An.__webglTexture,K),wn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,fe,bt+ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,fe),K!==0?V.blitFramebuffer(qe,$e,Ce,Ne,ct,Mt,Ce,Ne,V.COLOR_BUFFER_BIT,V.NEAREST):wn?V.copyTexSubImage3D(Dt,fe,ct,Mt,bt+ln,qe,$e,Ce,Ne):V.copyTexSubImage2D(Dt,fe,ct,Mt,qe,$e,Ce,Ne);ye.bindFramebuffer(V.READ_FRAMEBUFFER,null),ye.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else wn?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(Dt,fe,ct,Mt,bt,Ce,Ne,De,Rt,Ye,At.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,fe,ct,Mt,bt,Ce,Ne,De,Rt,At.data):V.texSubImage3D(Dt,fe,ct,Mt,bt,Ce,Ne,De,Rt,Ye,At):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,fe,ct,Mt,Ce,Ne,Rt,Ye,At.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,fe,ct,Mt,At.width,At.height,Rt,At.data):V.texSubImage2D(V.TEXTURE_2D,fe,ct,Mt,Ce,Ne,Rt,Ye,At);V.pixelStorei(V.UNPACK_ROW_LENGTH,mt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,cn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Gn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ht),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ys),fe===0&&Z.generateMipmaps&&V.generateMipmap(Dt),ye.unbindTexture()},this.initRenderTarget=function(D){Le.get(D).__webglFramebuffer===void 0&&je.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?je.setTextureCube(D,0):D.isData3DTexture?je.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?je.setTexture2DArray(D,0):je.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){T=0,A=0,E=null,ye.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function Oo(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new xt,l=0;for(let u=0;u<s.length;++u){let d=s[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Od(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][f]);let g=Od(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Od(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Tt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);a.setComponent(f+d,g,v)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Ou(s,e){if(e===hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ur||e===No){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ur)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Si=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Hi.extractUrlBase(e);o=Hi.resolveURL(l,this.path)}else o=Hi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Cr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hd){try{o[pt.KHR_BINARY_GLTF]=new rh(e)}catch(d){i&&i(d);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case pt.KHR_MATERIALS_UNLIT:o[d]=new Hu;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[d]=new oh(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[d]=new ah;break;case pt.KHR_MESH_QUANTIZATION:o[d]=new ch;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function J_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vu=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],nn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new fs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ao(u),l.distance=d;break;case"spot":l=new wo(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Hu=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let i=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(a,a)}return Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},th=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},nh=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ih=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,i.mode,i.filter),p})})}else return null}},sh=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let g of d){let v=new et,m=new z,h=new En,_=new z(1,1,1),y=new wt(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,v.compose(m,h,_));for(let x in c)if(x==="_COLOR_0"){let w=c[x];y.instanceColor=new cs(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);ht.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Hd="glTF",Bo=12,Bd={JSON:1313821514,BIN:5130562},rh=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Bo,r=new DataView(e,Bo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Bd.JSON){let l=new Uint8Array(e,Bo+o,a);this.content=n.decode(l)}else if(c===Bd.BIN){let l=Bo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},oh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=uh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=uh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=zr[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let v=p.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}d(p)},a,l,nn,f)})})}},ah=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ch=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Yc=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,d=(n-t)/u,f=d*d,p=f*d,g=e*l,v=g-l,m=-2*p+3*f,h=p-f,_=1-m,y=h-f+d;for(let x=0;x!==a;x++){let w=o[v+x+a],T=o[v+x+c]*u,A=o[g+x+a],E=o[g+x]*u;r[x]=_*w+y*T+m*A+h*E}return r}},$_=new En,lh=class extends Yc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $_.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zd={9728:tn,9729:qt,9984:oc,9985:Rr,9986:qs,9987:Bn},kd={33071:hi,33648:os,10497:vn},Bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Q_={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ev(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),s.DefaultMaterial}function Qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function nv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iv(s){let e,t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ku(t.attributes):e=s.indices+":"+ku(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ku(s.targets[n]);return e}function ku(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function hh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rv=new et,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Hs(this.options.manager):this.textureLoader=new Eo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Qs(r,a,i),bi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Hi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Bu[i.type],a=zr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Tt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Bu[i.type],l=zr[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(p&&p!==d){let h=Math.floor(f/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+h+":"+i.count,y=t.cache.get(_);y||(v=new l(a,h*p,i.count*p/u),y=new Tr(v,p/u),t.cache.add(_,y)),m=new wr(y,c,f%p/u,g)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),m=new Tt(v,c,g);if(i.sparse!==void 0){let h=Bu.SCALAR,_=zr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new _(o[1],y,i.sparse.count*h),T=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,E=w.length;A<E;A++){let S=w[A];if(m.setX(S,T[A*c]),c>=2&&m.setY(S,T[A*c+1]),c>=3&&m.setZ(S,T[A*c+2]),c>=4&&m.setW(S,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=zd[f.magFilter]||qt,u.minFilter=zd[f.minFilter]||Bn,u.wrapS=kd[f.wrapS]||vn,u.wrapT=kd[f.wrapT]||vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==qt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Gt(v);m.needsUpdate=!0,f(m)}),t.load(Hi.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),bi(d,o),d.userData.mimeType=o.mimeType||sv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new us,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ls,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let d=i[pt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Et)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let u=r.alphaMode||zu.OPAQUE;if(u===zu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===zu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==_t&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==_t&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==_t){let d=r.emissiveFactor;a.emissive=new _e().setRGB(d[0],d[1],d[2],nn)}return r.emissiveTexture!==void 0&&o!==_t&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),bi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Qs(i,d,r),d})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=iv(l),d=i[u];if(d)o.push(d.promise);else{let f;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Vd(new xt,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?ev(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,g=u.length;p<g;p++){let v=u[p],m=o[p],h,_=l[p];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0)h=r.isSkinnedMesh===!0?new po(v,_):new rt(v,_),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===Jn.TRIANGLE_STRIP?h.geometry=Ou(h.geometry,No):m.mode===Jn.TRIANGLE_FAN&&(h.geometry=Ou(h.geometry,Ur));else if(m.mode===Jn.LINES)h=new Os(v,_);else if(m.mode===Jn.LINE_STRIP)h=new Fs(v,_);else if(m.mode===Jn.LINE_LOOP)h=new go(v,_);else if(m.mode===Jn.POINTS)h=new Bs(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&nv(h,r),h.name=t.createUniqueName(r.name||"mesh_"+e),bi(h,r),m.extensions&&Qs(i,h,m),t.assignFinalMaterial(h),d.push(h)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Qs(i,d[0],r),d[0];let f=new kt;r.extensions&&Qs(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(kn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let f=new et;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new mo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,f=i.channels.length;d<f;d++){let p=i.channels[d],g=i.samplers[p.sampler],v=p.target,m=v.node,h=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",_)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],g=d[2],v=d[3],m=d[4],h=[];for(let y=0,x=f.length;y<x;y++){let w=f[y],T=p[y],A=g[y],E=v[y],S=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,T,A,E,S);if(b)for(let M=0;M<b.length;M++)h.push(b[M])}let _=new bo(r,void 0,h);return bi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,rv)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ar:l.length>1?u=new kt:l.length===1?u=l[0]:u=new ht,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),bi(u,r),r.extensions&&Qs(n,u,r),r.matrix!==void 0){let d=new et;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kt;n.name&&(r.name=i.createUniqueName(n.name)),bi(r,n),n.extensions&&Qs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);let l=u=>{let d=new Map;for(let[f,p]of i.associations)(f instanceof Rn||f instanceof Gt)&&d.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&d.set(f,p)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ps[r.path]===ps.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ps[r.path]){case ps.weights:l=mi;break;case ps.rotation:l=gi;break;case ps.translation:case ps.scale:l=xi;break;default:switch(n.itemSize){case 1:l=mi;break;case 2:case 3:default:l=xi;break}break}let u=i.interpolation!==void 0?Q_[i.interpolation]:Ds,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+ps[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof gi?lh:Yc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ov(s,e,t){let n=e.attributes,i=new yn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let u=hh(zr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let v=hh(zr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Cn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Vd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=uh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return gt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),bi(s,e),ov(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tv(s,e.targets,t):s})}var zo=globalThis.maruAssets31["assets/HaesolLab-4ac50a797af3.glb"];var Gd=globalThis.maruAssets31["assets/HaesolAtlas-78ff7f8e8f11.png"];var dh=(s,e=s)=>Object.assign(document.createElement("canvas"),{width:s,height:e});async function Wd(s){let e=2331,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,[n,i]=await Promise.all([new Si().parseAsync(zo.buffer.slice(zo.byteOffset,zo.byteOffset+zo.byteLength),""),new hs().loadAsync(Gd)]),r=new kt;r.name="Haesol_50m",r.scale.setScalar(.04),r.position.set(1,0,1.5),r.rotation.y=Math.PI/2,s.add(r),r.visible=!1;function o(T,A,E=!1){let S=dh(512),b=S.getContext("2d"),M=i.width/2;if(b.drawImage(i,M*T+5,M*A+5,M-10,M-10,0,0,512,512),E){let R=b.getImageData(0,0,512,512),U=R.data;for(let L=0;L<U.length;L+=4)U[L+3]=Math.max(0,Math.min(255,(209-U[L])*5)),U[L]*=.82,U[L+1]*=.83,U[L+2]*=.96;b.putImageData(R,0,0)}let C=new bn(S);return C.anisotropy=8,C.colorSpace=Et,C.wrapS=C.wrapT=os,C}let a=o(0,0),c=o(1,0),l=o(0,1,!0),u=o(1,1),d=[],f=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(T=>{T.isMesh&&!T.name.startsWith("Avenue_")&&f.push(T)});for(let T of f){let A=T.name.split("_")[1],E=T.geometry,S=T.material.clone();if(T.material=S,T.castShadow=T.receiveShadow=!0,E.applyMatrix4(T.matrixWorld),/^(Layby|Sedan)_/.test(T.name)&&(E.translate(0,.407,0),T.name==="Layby_road")){let C=E.attributes.position;for(let R=0;R<C.count;R++)C.getY(R)<.8&&C.setY(R,-.05)}T.matrix.identity(),T.position.set(0,0,0),T.scale.setScalar(1),T.quaternion.identity(),r.add(T);let{position:b,normal:M}=E.attributes;if((A==="shell"||A==="seam"||A==="cap"||A==="pave"||A==="kerb")&&(S.onBeforeCompile=C=>{C.vertexShader=`varying vec3 bayPoint;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bayPoint=position;`),C.fragmentShader=`varying vec3 bayPoint;
`+C.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float foot=1.-smoothstep(.7,2.24,bayPoint.y);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        float patina=sin(bayPoint.x*22.+bayPoint.z*35.)*sin(bayPoint.y*2.3+bayPoint.z*.1);
        diffuseColor.rgb*=.96-.19*foot+.07*grain+.027*patina;
      `)}),A==="leaf"){T.visible=!1;continue}if(A==="brick"||A==="road"||A==="cafe"){let C=[];for(let R=0;R<b.count;R++){let U=b.getX(R),L=b.getY(R),P=b.getZ(R),O=Math.abs(M.getX(R))>.5?P:U,N=Math.abs(M.getY(R))>.5?P:L;if(A==="cafe")C.push((U-3.42)/9.08,(L-.96)/3.5);else{let B=A==="brick"?2.65:5.1;C.push(O/B,N/B)}}E.setAttribute("uv",new it(C,2)),S.map=A==="brick"?a:A==="road"?c:u,S.color.setHex(A==="brick"?14268065:A==="road"?12368565:16179926),A==="cafe"?(S.emissiveMap=u,S.emissive.set(16772555),S.roughness=.28):(S.bumpMap=S.map,S.bumpScale=A==="brick"?.0025:.001,S.roughness=.84)}["glass","sky","night","room"].includes(A)&&!T.name.startsWith("Sedan")&&(S.metalness=.37,S.roughness=.17,S.envMapIntensity=1.55,A==="room"&&S.color.set(7892579),S.onBeforeCompile=C=>{C.vertexShader=`varying vec3 localPos;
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
    `)}),A==="paint"&&(S.metalness=.64,S.roughness=.21,S.envMapIntensity=2.1),["room","light","cafe"].includes(A)&&d.push([A,S])}function p(T,A,E,S,b,M,C,R,U){let L=dh(1536,Math.round(1536*M/b)),P=L.getContext("2d");P.fillStyle=C,P.fillRect(0,0,L.width,L.height),P.fillStyle=R,P.textAlign="center",P.textBaseline="middle",P.font="600 "+Math.round(U*L.height)+'px "Apple SD Gothic Neo",sans-serif',P.fillText(T,L.width/2,L.height*.535,L.width*.94);let O=new bn(L);O.colorSpace=Et,O.anisotropy=8;let N=new rt(new Vt(b,M),new tt({map:O,emissiveMap:O,emissive:16777215,emissiveIntensity:.64}));N.position.set(A,E,S),r.add(N)}p("\uD574 \uC194 \uC81C \uACFC     /     H A E S O L    B A K E R Y",12.5,4.995,8.276,18.88,.93,"#123831","#ffebc6",.66),p("107",-12.5,38.89,7.302,2.4,2.2,"#27343e","#fffae8",.45),p("\uD574 \uC194   1 0 7 \uB3D9",-12.5,4.06,9.51,5.91,.33,"#263038","#fff1ca",.86);let g=new wt(new Vt(1,1),new tt({map:l,alphaTest:.43,side:Ct,roughness:.89}),2200),v=new ht,m=new _e,h=0;for(let T of[-22,-3,1.65,23]){let A=7.27+t()*1.24;for(let E=0;E<368;E++){let S=E>=296,b=t()*6.283,M=Math.acos(2*t()-1),C=Math.pow(t(),.47)*(S?1.22:3.22)*(.92+.16*Math.sin(3*b+T)),R=S?.68:1+t()*1.32;v.position.set(T+C*Math.sin(M)*Math.cos(b),S?1.68+t()*.36:A+C*Math.cos(M)*.86,9.93+C*Math.sin(M)*Math.sin(b)),v.rotation.set(t()*2-1,t()*6.283,t()*3.42-1.73),v.scale.set(R,R,1),v.updateMatrix(),g.setMatrixAt(h,v.matrix),g.setColorAt(h++,m.setRGB(.69+t()*.51,.63+t()*.42,.49+t()*.5))}}g.name="Foliage",g.count=h,g.castShadow=g.receiveShadow=!0,r.add(g);let _=dh(128),y=_.getContext("2d"),x=y.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"#000d"),x.addColorStop(.52,"#0008"),x.addColorStop(1,"#0000"),y.fillStyle=x,y.fillRect(0,0,128,128);let w=new _t({map:new bn(_),transparent:!0,opacity:.81,depthWrite:!1});for(let[T,A,E,S,b]of[[-12.5,0,.826,31,24],[12.5,0,.826,30,24],[7.45,15.06,.838,6.6,3.14],...[-22,-3,1.65,23].map(M=>[M,9.93,.87,5.5,5.5])]){let M=new rt(new Vt(S,b),w);M.rotation.x=-Math.PI/2,M.position.set(T,E,A),r.add(M)}return{lot:r,road:c,change(T,A){r.visible=T;for(let[E,S]of d)S.emissiveIntensity=E==="room"?.025+A*1.24:E==="light"?.17+A*1.8:.57+A*.98}}}var ko=class s extends rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new zt;let n=this,i=t.color!==void 0?new _e(t.color):new _e(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new fn,d=new z,f=new z,p=new z,g=new et,v=new z(0,0,-1),m=new ut,h=new z,_=new z,y=new ut,x=new et,w=this.camera,T=new dn(r,o,{samples:l,type:jn}),A=new Wt({name:c.name!==void 0?c.name:"unspecified",uniforms:Zs.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(E,S,b){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),h.subVectors(f,p),h.dot(d)>0===!0&&this.forceUpdate===!1)return;h.reflect(d).negate(),h.add(f),g.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(p),_.subVectors(f,v),_.reflect(d).negate(),_.add(f),w.position.copy(h),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(d),w.lookAt(_),w.far=b.far,w.updateMatrixWorld(),w.projectionMatrix.copy(b.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=w.projectionMatrix;y.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],y.z=-1,y.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(y)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;let R=E.getRenderTarget(),U=E.xr.enabled,L=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(T),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(S,w),E.xr.enabled=U,E.shadowMap.autoUpdate=L,E.setRenderTarget(R);let P=b.viewport;P!==void 0&&E.state.viewport(P),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};ko.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Xd=globalThis.maruAssets31["assets/asphalt_04-Diffuse-11a8132be695.jpg"];var qd=globalThis.maruAssets31["assets/asphalt_04-nor_gl-804dd3d88bb4.jpg"];var Yd=globalThis.maruAssets31["assets/asphalt_04-arm-296f3945cbb5.jpg"];var Zd=globalThis.maruAssets31["assets/brick_pavement_04-Diffuse-864871087e10.jpg"];var jd=globalThis.maruAssets31["assets/brick_pavement_04-nor_gl-0c9968af9472.jpg"];var Kd=globalThis.maruAssets31["assets/brick_pavement_04-arm-5b188809c5ac.jpg"];var Jd=globalThis.maruAssets31["assets/red_brick-Diffuse-178d806eed47.jpg"];var $d=globalThis.maruAssets31["assets/red_brick-nor_gl-06bb33744805.jpg"];var Qd=globalThis.maruAssets31["assets/red_brick-arm-fc724b936b72.jpg"];var ep=globalThis.maruAssets31["assets/day-4b4270b9e2dc.jpg"];var tp=globalThis.maruAssets31["assets/sunset-ff856ca46a58.jpg"];var np=globalThis.maruAssets31["assets/night-339106d9dfa4.jpg"];var ip=globalThis.maruAssets31["assets/PavementAO-e12278f52c8a.png"];var Vo=new z;function $n(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Vo.copy(e),Vo[n]=0,Vo.normalize();let l=.5*o/(o+a),u=1-Vo.angleTo(s)/c;return Math.sign(Vo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var kr=class s extends Mn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,v=new z,m=.5/o;for(let h=0,_=0;h<d.length;h+=3,_+=2)switch(c.fromArray(d,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[h+0]=u.x*Math.sign(c.x)+l.x*r,d[h+1]=u.y*Math.sign(c.y)+l.y*r,d[h+2]=u.z*Math.sign(c.z)+l.z*r,f[h+0]=l.x,f[h+1]=l.y,f[h+2]=l.z,Math.floor(h/g)){case 0:v.set(1,0,0),p[_+0]=$n(v,l,"z","y",r,n),p[_+1]=1-$n(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),p[_+0]=1-$n(v,l,"z","y",r,n),p[_+1]=1-$n(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),p[_+0]=1-$n(v,l,"x","z",r,e),p[_+1]=$n(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[_+0]=1-$n(v,l,"x","z",r,e),p[_+1]=1-$n(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[_+0]=1-$n(v,l,"x","y",r,e),p[_+1]=1-$n(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),p[_+0]=$n(v,l,"x","y",r,e),p[_+1]=1-$n(v,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function sp(s,e){let t=new rn({color:11452098,metalness:.64,roughness:.215,clearcoat:1,clearcoatRoughness:.092,envMapIntensity:1.66}),n=new rn({color:2108984,metalness:.41,roughness:.078,clearcoat:1,envMapIntensity:1.36}),i=new tt({color:11646645,roughness:.26,metalness:.76}),r=new tt({color:1447961,roughness:.86}),o=new tt({color:1448476,roughness:.31,metalness:.32}),a=new tt({color:16777215,emissive:16773082}),c=new tt({color:12064007,emissive:16719117});e.push([a,"light"],[c,"rear"]);let l=new Map,u=(v,m,h=0,_=0,y=0,x=0,w=0)=>{l.has(v)||l.set(v,[]),m.rotateZ(x),m.rotateY(w),m.translate(h,_,y),m.index&&(m=m.toNonIndexed()),m.deleteAttribute("uv"),l.get(v).push(m)};function d(v,m,h,_,y,x,w,T=.014,A=0,E=0){u(v,new kr(y,x,w,2,T),m,h,_,A,E)}function f(v,m,h){let _=new li(h.map(y=>new z(...y)));u(v,new Vs(_,h.length*4,m,6,!1))}function p(v,m,h,_){let y=new li(m.map(([E,S,b])=>new z(E,S,b))).getPoints(48),x=new xt,w=[],T=[];y.forEach(({x:E,y:S,z:b},M)=>{for(let C=0;C<_.length;C++){let[R,U]=_[C];if(w.push(E,h+(S-h)*U,b*R),M){let L=(M-1)*_.length+C,P=(M-1)*_.length+(C+1)%_.length;T.push(L,P,L+_.length,P,P+_.length,L+_.length)}}});let A=(y.length-1)*_.length;for(let E=1;E<_.length-1;E++)T.push(0,E+1,E,A,A+E,A+E+1);x.setAttribute("position",new it(w,3)),x.setIndex(T),x.computeVertexNormals(),u(v,x)}p(t,[[-2.4,.67,.72],[-2.37,.81,.815],[-2.23,.945,.924],[-1.99,.975,.967],[-1.51,.97,.993],[-.78,.942,.964],[.5,.898,.96],[1.43,.898,.986],[1.96,.821,.936],[2.274,.754,.879],[2.4,.624,.75]],.167,[[-.81,0],[-.956,.094],[-.99,.39],[-.995,.7],[-1,.76],[-.996,.789],[-.97,.805],[-.951,.902],[-.897,.963],[-.77,1],[0,1.02],[.77,1],[.897,.963],[.951,.902],[.97,.805],[.996,.789],[1,.76],[.995,.7],[.99,.39],[.956,.094],[.81,0]]),p(n,[[-1.94,.965,.806],[-1.45,1.141,.833],[-.73,1.437,.822],[-.37,1.508,.824],[.24,1.493,.843],[.56,1.408,.862],[1.345,.91,.859],[1.5,.844,.829]],.816,[[-.999,0],[-1,.124],[-.996,.19],[-.88,.84],[-.834,.92],[-.71,.961],[0,1],[.71,.961],[.834,.92],[.88,.84],[.996,.19],[1,.124],[.999,0]]),p(t,[[-.85,1.414,.66],[-.632,1.49,.692],[-.24,1.535,.711],[.094,1.532,.713],[.456,1.472,.687]],1.36,[[-.91,0],[-1,.51],[-.985,.71],[-.83,.89],[0,1],[.83,.89],[.985,.71],[1,.51],[.91,0]]),d(o,0,.188,0,4.36,.14,1.78,.05),d(o,2.388,.419,0,.052,.25,1.32,.038),d(i,2.409,.402,0,.047,.13,.47),d(o,-2.388,.451,0,.046,.216,.694),d(i,-2.418,.456,0,.023,.132,.47),d(c,-2.393,.706,0,.027,.037,1.52);for(let v of[-1,1]){let m=h=>h.map(([_,y,x])=>[_,y,x*v]);f(t,.043,m([[-1.92,.94,.842],[-1.5,1.104,.76],[-.72,1.402,.691],[-.32,1.482,.68],[.325,1.454,.688],[.586,1.375,.71],[1.324,.895,.845]])),f(i,.013,m([[-1.85,.945,.86],[-.9,.93,.859],[.23,.901,.861],[1.245,.872,.882]])),f(o,.049,m([[-.242,.913,.83],[-.25,1.185,.787],[-.263,1.458,.698]])),f(o,.024,m([[-1.31,.957,.854],[-.913,1.322,.703]])),f(i,.017,m([[-1.2,.24,.951],[-.06,.22,.943],[1.15,.23,.952]]));for(let h of[-1.02,.06])d(i,h,.785,v*.968,.214,.033,.03,.013);d(o,.761,1.043,.912*v,.156,.068,.26),d(t,.757,1.092,1.047*v,.203,.124,.275,.054),d(o,.662,1.082,1.05*v,.024,.092,.208),f(a,.029,m([[2.39,.605,.416],[2.355,.635,.727],[2.205,.672,.882],[1.926,.719,.935]])),f(c,.052,m([[-2.388,.727,.547],[-2.331,.739,.868],[-2.066,.769,.967],[-1.92,.776,.961]]));for(let h of[-1.536,1.526]){let _=v*.989,y=.358;u(o,new sn(.393,.393,.044,48).rotateX(Math.PI/2),h,y,_),u(r,new pi(.281,.075,12,48),h,y,_+v*.028),u(i,new pi(.234,.017,8,40),h,y,_+v*.079),u(i,new sn(.063,.063,.13,24).rotateX(Math.PI/2),h,y,_+v*.046);for(let w=0;w<10;w++){let T=w*Math.PI*.2;d(i,h+Math.cos(T)*.136,y+Math.sin(T)*.136,_+v*.082,.187,.027,.019,.008,T+.136)}let x=Array.from({length:20},(w,T)=>[h+.402*Math.cos(Math.PI*T/19),y+.412*Math.sin(Math.PI*T/19),v*.988]);f(t,.029,x)}}for(let[v,m]of l){let h=new rt(Oo(m),v);h.position.set(7.45,.83,15.06),h.castShadow=h.receiveShadow=!0,h.name="Touring",s.add(h),m.forEach(_=>_.dispose())}}function rp(s,e,t){let n=61315,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=new ht,o=new _e,a=(M,C,R,U)=>{let L=new wt(C,R,U.length);return L.name=M,U.forEach(([P,O,N,B,k,W,Y,Q=0,J=0,$=0],G)=>{r.position.set(P,O,N),r.rotation.set(Q,J,$),r.scale.set(B,k,W),r.updateMatrix(),L.setMatrixAt(G,r.matrix),L.setColorAt(G,o.set(Y))}),L.castShadow=L.receiveShadow=!0,s.add(L),L},c=[],l=[],u=[],d=[],f=[],p=[],g=10712913,v=2501417,m=15720639,h=14196311;for(let M=0;M<4;M++){let C=5.87+4.45*M;if(M===0||M===2){l.push([C,2.24,10.65,.037,2.78,.037,v]),f.push([C,3.32,10.65,1.78,.57,1.78,m]),l.push([C,3.015,10.65,1.784,.088,1.784,11963223],[C,3.633,10.65,.066,.116,.066,v]);for(let R=0;R<10;R++){let U=R*Math.PI/5;c.push([C+.8*Math.sin(U),3.2,10.65+.8*Math.cos(U),.036,.036,1.58,g,.284,U,0])}}for(let R of[-1,1]){l.push([C+R*.25,1.802,10.58,.068,.16,.068,m],[C+R*.25,1.887,10.58,.057,.005,.057,3282960]);for(let U=0;U<3;U++)p.push([C+R*1.18,1.48+U*.18,10.65,.07,.105,.58,g])}for(let R=0;R<2;R++){let U=C-.93+R*1.78;l.push([U,4.01,7.93,.015,.62,.015,v]),d.push([U,3.68,7.93,.14,.15,.14,16766093]),f.push([U,3.85,7.93,.25,.245,.25,7357480])}}for(let M=0;M<=18;M++)c.push([3.5+M,11.43,-6.53,.047,1.64,.047,v]);c.push([12.5,12.26,-6.53,18.1,.06,.06,v],[12.5,11.59,-6.53,18.15,.034,.034,v]);for(let M of[-1,1]){l.push([12.5+M*10.04,5.86,6.31,.087,9.84,.087,7303274]),c.push([12.5+M*9.92,5.45,-.21,.28,.18,14.2,v]);for(let C=0;C<12;C++){let R=4.2+C*3.08,U=-12.5+M*5.3;if(c.push([U,R+2.87,6.45,8.13,.085,.53,6579809]),i()>.33){let L=U+M*2.92;c.push([L,R+.52,6.72,1.05,.61,.51,13553090],[L,R+.52,6.99,.92,.49,.037,6582385]);for(let P=0;P<6;P++)p.push([L,R+.31+P*.08,7.013,.9,.019,.024,13486263])}if(i()>.45){let L=U-M*2;c.push([L,R+.31,6.74,1.66,.32,.47,7751470]);for(let P=0;P<25;P++)u.push([L+i()*1.53-.765,R+.48+i()*.18,6.74+i()*.31-.14,.23,.24,.22,i()>.4?5531175:3231530])}}}for(let M=-24.5;M<25;M++)c.push([M,.82,12.46,.981,.154,.18,12169379]);for(let M=-23;M<24;M+=8){c.push([M,.837,12.94,.9,.021,.42,v]);for(let C=0;C<13;C++)p.push([M-.411+C*.068,.853,12.94,.027,.014,.41,7369067])}let _=[[4.5,11.46,5.6,2.4],[20.5,11.46,5.6,2.4],[12.5,11.46,5.6,7.8],[-18.2,1.175,8.1,4.71],[-6.8,1.175,8.1,4.71],[3.27,1.18,10.7,1.12],[21.71,1.18,10.7,1.12],[12.56,1.14,8.91,1.11]];for(let[M,C,R,U]of _){c.push([M,C,R,U,.63,.88,6707013],[M,C+.31,R,U+.05,.064,.91,11047027]);for(let L=0;L<U*25;L++){let P=.17+i()*.23;u.push([M+(i()-.5)*U,C+.36+i()*.31,R+i()*.72-.36,P,P*.96,P,[6582850,3427620,4217906,5729843][L%4]])}}for(let M=0;M<2;M++){let C=8.15+M*8.97;c.push([C,1.57,8.25,.85,1.3,.08,12489822,-.18],[C,1.57,8.31,.725,1.155,.04,2437163,-.18],[C,1.57,8.03,.85,1.3,.07,g,.18]);for(let R=0;R<6;R++)p.push([C,1.829-R*.11,8.35+R*.02,R===0?.33:.5,R===0?.058:.018,.02,m,-.18])}let y=new tt({roughness:.68});a("Trim",new Mn,y,c);let x=a("Fittings",new Mn,y,p);a("CafeTables",new sn(1,1,1,10),y,l),a("Canopies",new sn(.15,1,1,10),new tt({side:Ct}),f);let w=new tt({emissive:16756830});t.push([w,"light"]),a("Lanterns",new On(1,8,5),w,d);let T=[];for(let[M,C,R,U]of u)for(let L=0;L<(e?1:3);L++)T.push([M,C,R,2.54*U,2.41*U,1,[15396795,9351035,11585153,10136189][L],i()*1.84-1.12,i()*6.283,i()*2-1]);let A=s.getObjectByName("Foliage"),E=[];for(let M=0;M<4;M++){let C=[-22,-3,1.65,23][M],R=[7.91,7.36,8.89,7.72][M];for(let U=0;U<19;U++){let L=U*2.399,P=U/18,O=(2.37-.36*P)*Math.sin(P*2.25+.88),N=C+Math.cos(L)*O,B=9.93+Math.sin(L)*O,k=R-1.66+3.9*P+i()*.61;for(let W=0;W<(e?17:34);W++){let Y=i()*6.283,Q=.32+i()*1.19,J=.62+i()*.95;E.push([N+Math.cos(Y)*Q,k+i()*2.45-1.16,B+Math.sin(Y)*Q,J,J*.97,1,[10400901,11715969,16381868,13357451,15657132][Math.floor(i()*3+P*1.95)],i()*1.94-1,i()*6.283,i()*3.24-1.58])}}for(let U=0;U<80;U++)E.push([C+i()*2-1,1.78+i()*.46,9.93+i()*2-1,.8,.8,1,12371850,.12,i()*6.283,i()*4])}let S=a("Shrubs",A.geometry,A.material,T),b=a("Leaves",A.geometry,A.material,E);return b.material.alphaTest=.39,M=>{A.visible=M===0,b.visible=M!==0,S.visible=M!==0,x.visible=!e&&M>0}}var av=s=>new hs().loadAsync(s);function op(s,e){let t=document.createElement("canvas");return t.width=s.width/e,t.height=s.height/e,t.getContext("2d").drawImage(s,0,0,t.width,t.height),t}function cv(s,e){let t=op(s,e?2:1),n=t.getContext("2d").getImageData(0,0,t.width,t.height).data,i=new Uint16Array(n.length),r=br.toHalfFloat(1),o=Array.from({length:256},(c,l)=>br.toHalfFloat(Math.min(20,(2**(l/25.5)-1)/16)));for(let c=0;c<i.length;c+=4)i[c]=o[n[c]],i[c+1]=o[n[c+1]],i[c+2]=o[n[c+2]],i[c+3]=r;let a=new di(i,t.width,t.height,Sn,jn);return a.mapping=ds,a.minFilter=a.magFilter=qt,a.wrapS=vn,a.flipY=!0,a.needsUpdate=!0,a}async function ap(s,e,t){let n=e.lot;n.name="Haesol_C",n.visible=!1;let i=await Promise.all([Xd,qd,Yd,Zd,jd,Kd,Jd,$d,Qd,ip,ep,tp,np].map(av)),r=i.slice(10).map(O=>cv(O,t)),o=i.slice(0,10).map((O,N)=>{let B=new Gt(N!==9&&t?op(O,2):O);return N!==9&&(B.wrapS=B.wrapT=vn,N%3===0&&(B.colorSpace=Et)),B.anisotropy=t?4:12,B.needsUpdate=!0,B}),a=o[9];a.channel=1;let c={value:0},l=[],u=[],d=new ko(new Vt(1,1),{textureWidth:t?512:1536,textureHeight:t?384:1024,multisample:0,clipBias:1e-4});d.rotation.y=Math.PI/2,d.position.set(1.286,0,0),d.updateMatrixWorld(!0);let f={value:new et},p={value:d.getRenderTarget().texture},g=new rt(new Vt(49.92,13.69).rotateX(-Math.PI/2).translate(0,.431,25),new tt);g.name="Avenue_road",g.receiveShadow=!0,n.add(g);function v(O,N,B,k,W,Y){let Q=O.geometry=O.geometry.clone(),J=Q.attributes.position,$=Q.attributes.normal,G=[],H=[];for(let q=0;q<J.count;q++){let oe=J.getX(q),ce=J.getY(q),Ae=J.getZ(q);G.push((Math.abs($.getX(q))>.5?Ae:oe)/k,(Math.abs($.getY(q))>.5?-Ae:ce)/k),H.push((oe+25)/50,(18.2-Ae)/25)}Q.setAttribute("uv",new it(G,2)),W&&Q.setAttribute("uv1",new it(H,2)),N.color.set(Y),N.roughness=1,N.metalness=0,N.map=o[B],N.normalMap=o[B+1],N.roughnessMap=o[B+2],N.aoMap=W?a:o[B+2],N.aoMapIntensity=W?.9:.8,N.normalScale.setScalar(B===6?.73:.62),N.bumpMap=null,N.onBeforeCompile=q=>{q.uniforms.sunTime=c,q.vertexShader=`varying vec3 pLot;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pLot=position;`),q.fragmentShader=`varying vec3 pLot;
uniform float sunTime;
`+q.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float patchiness=sin(2.84*pLot.x+sin(4.61*pLot.z))*sin(pLot.y+1.96*pLot.z);
     diffuseColor.rgb*=.94+.06*patchiness;
     ${B===0?`
      float wheel=abs(abs(abs(pLot.z-25.)-2.98)-.83);
      float roadEdge=min(abs(pLot.z-12.51),abs(pLot.z-18.1));
      diffuseColor.rgb*=.77+.23*smoothstep(.01,.65,wheel);
      diffuseColor.rgb*=.66+.34*smoothstep(.0,.37,roadEdge);
      float pool=max(0.,1.-length((pLot.xz-vec2(12.5,12.1))*vec2(.083,.25)));
      totalEmissiveRadiance+=vec3(.18,.085,.032)*pool*pool*sunTime;`:B===3?`
      float bakery=max(0.,1.-abs(pLot.z-7.2)*.22)*smoothstep(2.6,4.,pLot.x)*(1.-smoothstep(21.,22.6,pLot.x));
      float lobby=max(0.,1.-length((pLot.xz-vec2(-12.5,7.25))*vec2(.24,.234)));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.5,.69,.22)*(bakery*bakery+lobby)*sunTime;
      diffuseColor.rgb=diffuseColor.rgb*1.55+vec3(.044,.046,.046);
      diffuseColor.rgb*=.67+.33*smoothstep(.0,.76,abs(pLot.z-7.));`:`
      diffuseColor.rgb*=.62+.38*smoothstep(.85,2.5,pLot.y);
      diffuseColor.rgb*=.75+.25*smoothstep(.0,.4,abs(pLot.y-9.3));`}
    `)},N.customProgramCacheKey=()=>"surface-C-"+B}function m(O,N,B){l.push(O),N.roughness=B?.23:.17,N.metalness=.18,N.envMapIntensity=.6,B?(N.color.set(11707024),N.emissive.set(16764825)):O.name.endsWith("_room")?(N.color.set(8218969),N.emissive.set(16762754)):N.color.multiplyScalar(.47),N.onBeforeCompile=k=>{Object.assign(k.uniforms,{sunTime:c,mirrorMatrix:f,streetReflection:p}),k.vertexShader=`uniform mat4 mirrorMatrix;
varying vec4 projLot;
varying vec3 localLot;
varying float frontLot;
`+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      projLot=mirrorMatrix*modelMatrix*vec4(position,1.);localLot=position;frontLot=step(.87,normal.z);
    `),k.fragmentShader=`varying vec4 projLot;
varying vec3 localLot;
varying float frontLot;
uniform float sunTime;
uniform sampler2D streetReflection;
`+k.fragmentShader.replace("#include <opaque_fragment>",`
       vec2 storey=vec2((localLot.x+12.5)*.794,(localLot.y-4.2)/3.08);
       vec2 pane=fract(storey);
       float variation=fract(sin(dot(floor(storey),vec2(75.71,39.05)))*20913.452);
       vec2 reflected=projLot.w>0.?projLot.xy/max(.00001,projLot.w):vec2(-1.);reflected+=.0016*sin(localLot.xy*vec2(4.7,2.2)+variation*3.);
       vec3 street=texture2D(streetReflection,clamp(reflected,.001,.999)).rgb;
       float valid=step(0.,min(min(reflected.x,reflected.y),min(1.-reflected.x,1.-reflected.y)))*frontLot;
       float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
       ${B?`
          outgoingLight=mix(outgoingLight,street*vec3(.63,.77,.86),valid*(.305+.5*grazing));`:`
          float curtain=step(.72,variation)*smoothstep(.58,.82,pane.y+.54*variation)*step(4.19,localLot.y);
          float weave=.62+.27*smoothstep(.23,.62,fract(15.*localLot.y+.07));
          outgoingLight=mix(outgoingLight*(.56+.58*variation),vec3(.37,.315,.25)*weave*(1.-.78*sunTime),curtain*.72);
          float room=step(.11,totalEmissiveRadiance.r);
          outgoingLight=mix(outgoingLight,street*vec3(.48,.64,.75),valid*clamp(.42+.36*grazing+.14*variation-.24*room,.14,.9));
          outgoingLight*=.84+.16*smoothstep(.0,.09,abs(pane.y-.89));`}
       #include <opaque_fragment>
    `)},N.customProgramCacheKey=()=>"glass-C-"+Number(B)}n.traverse(O=>{if(!O.isMesh)return;if(O.name.startsWith("Sedan_")&&!t){O.visible=!1;return}let N=O.material=O.material.clone(),B=O.name.split("_")[1];B==="brick"&&v(O,N,6,2.5,!1,15981251),B==="road"&&v(O,N,0,5.4,O!==g,12960703),O.name.startsWith("Base_")&&v(O,N,3,3.6,!0,16776183),["room","light","cafe"].includes(B)&&u.push([N,B]),["room","sky","glass","night","cafe"].includes(B)&&!O.name.startsWith("Sedan_")&&m(O,N,B==="cafe"),B==="paint"&&(N.roughness=.15,N.metalness=.58,N.color.set(7637908)),B==="green"&&N.color.set(1913129),B==="cedar"&&N.color.set(8803644),(B==="bark"||B==="cedar")&&(N.onBeforeCompile=k=>{k.uniforms.micro={value:o[0]},k.vertexShader=`varying vec3 barkLot;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
barkLot=position;`),k.fragmentShader=`varying vec3 barkLot;
uniform sampler2D micro;
`+k.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 barkUV=vec2(barkLot.x+barkLot.z*.72,barkLot.y*.14);
        diffuseColor.rgb*=.43+2.68*texture2D(micro,barkUV*.87).rgb;
       `)}),(B==="shell"||B==="seam"||B==="cap")&&(N.onBeforeCompile=k=>{k.uniforms.micro={value:o[3]},k.vertexShader=`varying vec3 pat;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pat=position;`),k.fragmentShader=`varying vec3 pat;
uniform sampler2D micro;
`+k.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 surf=vec2(pat.x+pat.z,pat.y);
        float dust=texture2D(micro,surf*.22).g;
        float grooves=abs(fract((pat.y-4.2)/3.08)-.5);
        float age=.92+.25*dust-.15*smoothstep(.485,.5,grooves);
        diffuseColor.rgb*=age*(.69+.31*smoothstep(.75,3.8,pat.y));
     `)})}),t||sp(n,u);let h=rp(n,t,u),_=[],y=[],x=[];n.traverse(O=>{O.isMesh&&((/^(Layby_|Sedan_|Touring|Avenue_)/.test(O.name)||O.position.z>12.6)&&_.push([O,O.visible]),["Leaves","Shrubs","Foliage"].includes(O.name)&&y.push(O.material),/^(Avenue_road|Layby_road|Base_kerb|Base_pave)$/.test(O.name)&&x.push([O.material,O.material.color.clone()]))});let w={value:0};for(let O of new Set(y)){let N=O.onBeforeCompile.bind(O);O.customProgramCacheKey=()=>"haesol-seasonal31",O.onBeforeCompile=(B,k)=>{N(B,k),B.uniforms.foliageSeason=w,B.fragmentShader=`uniform float foliageSeason;
`+B.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float leafLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
       if(foliageSeason>2.5){
         diffuseColor.rgb=vec3(0.83,0.9,0.96)*min(1.0,0.25+leafLuma*1.4);
       }else if(foliageSeason>1.5){
         diffuseColor.rgb=vec3(1.0,0.35,0.065)*(0.13+leafLuma*1.65);
       }
     `)}}let T=new z,A=new z,E=new z,S=null,b=null,M=!0,C=-1/0,R="",U=-1,L=()=>f.value.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1);L();let P=t?195:78;return{get front(){return S},maps:o,attach(O){if(S=O,n.visible=!!O,M=!0,L(),!!O){n.position.set(O.x,0,O.z),n.rotation.y=O.angle;for(let[N,B]of _)N.visible=O.clear&&B;d.position.set(O.x+.286*O.u,0,O.z+.286*O.v),d.rotation.y=O.angle,d.updateMatrixWorld(!0),n.updateMatrixWorld(!0)}},update(O,N,B){let{lamps:k}=O,W=r[O.dark>.55?2:O.warm>.5?1:0];if(s.environment!==W&&(s.environment=W,s.userData.skyPhoto=W,s.userData.hours29=r,M=!0),!S)return;let Y=N*2+Number(B);if(R!==Y){R=Y,w.value=N;for(let Q of y)Q.color.set([16777215,15005403,16777215,16777215][N]);for(let[Q,J]of x)Q.color.copy(J).multiplyScalar(B?.63:1),Q.roughness=B?.42:1,N===3&&Q.color.lerp(lv,.56);M=!0}if(Math.abs(O.hour-U)>.18&&(U=O.hour,M=!0),c.value!==k||!b){c.value=k;for(let[Q,J]of u)Q.emissiveIntensity=J==="room"?.028+k*1.02:J==="cafe"?.36+k*1.48:J==="light"?.62+k*3:.17+k*1.64}},reflect(O,N,B,k,W){if(!S)return;let Y=S;A.copy(N.position).sub(n.position);let J=A.length()<(t?3.7:6.35)+(b?.65:0);if(J!==b&&(b=J,h(J?2:0),M=!0,O.shadowMap.needsUpdate=!0),!O.setRenderTarget)return;let $=N.getWorldDirection(T),G=E.copy(n.position);if(G.y=.58,G.sub(N.position).normalize(),!J||A.x*Y.u+A.z*Y.v<=.29||$.dot(G)<.13){C!==-1/0&&(L(),C=-1/0);return}if(M||(M=k),W-C<P||!M&&W-C<(t?1400:510))return;C=W,M=!1;let H=B.visible;B.visible=!1,l.forEach(oe=>oe.visible=!1);let q=O.shadowMap.needsUpdate;try{O.shadowMap.needsUpdate=!1,N.updateMatrixWorld(!0),d.onBeforeRender(O,s,N),f.value.copy(d.material.uniforms.textureMatrix.value).multiply(d.matrixWorld.clone().invert())}finally{B.visible=H,l.forEach(oe=>oe.visible=!0),O.shadowMap.needsUpdate=q}}}}var lv=new _e(15003387);function cp(s){let{tiles:e}=s,{key:t,dirs:n}=City,i=(a,c,l)=>{let u=e[t(a,c)];return u?.t===l&&u.build==null&&City.tier(u)<4},r=null,o=1/0;for(let a of Object.values(e)){if(a.t!=="shop"||a.build!=null||City.tier(a)>3)continue;let{x:c,y:l}=a;for(let[u,d]of n){let f=c-d,p=l+u;if(!i(f,p,"home")||!i(c+u,l+d,"road")||!i(f+u,p+d,"road"))continue;let g=(c-1)**2+(l-1)**2+(u===1?0:.15);if(g>=o)continue;let m=[[c+u,l+d],[f+u,p+d]].every(([h,_])=>!s.civic.line.includes(t(h,_))&&!i(h+u,_+d,"road"));o=g,r={x:(c+f)/2,z:(l+p)/2,u,v:d,angle:Math.atan2(u,d),shop:t(c,l),home:t(f,p),clear:m}}}return r}function lp(s,e){let t=s||{x:1,z:1.5,u:1,v:0},n=(i,r,o)=>[t.x+t.u*i-t.v*r,o,t.z+t.v*i+t.u*r];return{eye:n(1.27,.06,.248),target:n(.3,-.45,.194),fov:e?60:46}}var{sin:Qt,cos:an,PI:Wo,atan2:Zc,hypot:dp,min:uv,max:Kc,abs:gh}=Math,ms=z,xh=-.154,up=.04,Tn=(s,e,t)=>new ms(s,e,t);function Go(){let s=[];function e(c,l){let u=c.index?c.toNonIndexed():c;u.deleteAttribute("uv"),u.attributes.normal||u.computeVertexNormals();let d=new _e(l),f=new Float32Array(u.attributes.position.count*3);for(let p=0;p<f.length;p+=3)d.toArray(f,p);u.setAttribute("color",new Tt(f,3)),s.push(u)}function t(c,l,u){let d=new xt;d.setAttribute("position",new it(c.flat(),3)),d.setIndex(l),e(d,u)}function n(c,l,u,d,f){t([c,l,u,d],[0,1,2,0,2,3],f)}function i(c,l,u,d,f,p,g,v=0){e(new Mn(d,f,p).rotateZ(v).translate(c,l,u),g)}function r(c,l,u,d,f,p,g,v=0){e(new On(1,16,10).scale(d,f,p).rotateZ(v).translate(c,l,u),g)}function o(c,l,u,d,f=u){let p=Tn(...c),g=Tn(...l),v=g.clone().sub(p),m=p.add(g).multiplyScalar(.5),h=new sn(f,u,v.length(),8);h.applyQuaternion(new En().setFromUnitVectors(Tn(0,1,0),v.normalize())),e(h.translate(m.x,m.y,m.z),d)}function a(){let c=Oo(s);for(let l of s)l.dispose();return c}return{add:e,panel:n,box:i,ball:r,rod:o,finish:a}}var Vn=16053225,jc=1257282,hp=1471096,Ho=1384742,qi=10069674,fp=11632985;function hv(){let s=Go(),e=Go(),t=Go(),{panel:n,box:i,rod:r,ball:o}=s,a=[[-5.62,1.58,1.01],[-4.7,1.76,1.02],[-3.2,1.86,1.03],[-1,1.92,1.07],[1.3,1.91,1.11],[2.6,1.79,1.18],[3.73,1.56,1.29],[4.72,1.21,1.43],[5.48,.78,1.56],[6.08,.33,1.68],[6.43,.014,1.75]],c=([l,u,d],f)=>[[l-Kc(0,l-3)*.39,-.75,0],[l-Kc(0,l-3)*.23,-.13,u*.76*f],[l-Kc(0,l-3)*.15,.12,u*.857*f],[l-.22,.29,u*.94*f],[l-.075,d-.31,u*.99*f],[l,d-.19,u*f],[l,d-.135,u*1.009*f],[l,d,u*f],[l,d,u*.91*f],[l,d-.033,0]];for(let l of[-1,1]){let u=[Ho,jc,2197387,jc,Vn,Ho,Vn,qi,fp];for(let f=1;f<a.length;f++){let p=c(a[f-1],l),g=c(a[f],l);if(u.forEach((v,m)=>n(p[m],p[m+1],g[m+1],g[m],v)),f>=5){let v=m=>[m[0],m[1]+.68,m[2]];r(p[8],v(p[8]),.027,qi),r(v(p[8]),v(g[8]),.032,Vn),r([p[8][0],p[8][1]+.32,p[8][2]],[g[8][0],g[8][1]+.32,g[8][2]],.018,qi)}}for(let f of[0,a.length-1]){let p=c(a[f],l);for(let g=0;g<8;g++)n(p[g],p[g+1],[p[g+1][0],p[g+1][1],0],[p[g][0],p[g][1],0],jc)}for(let f=0;f<4;f++)o(-2.38+f*1.08,.655,l*1.845,.232,.111,.058,Ho);let d=l*1.38;n([-3.57,1.47,d],[2.9,1.47,d],[2.14,2.78,d*.9],[-3.38,2.78,d*.9],Ho);for(let f=0;f<6;f++){let p=-3.49+1.055*f,g=(v,m)=>[v,m,l*(1.41-(m-1.47)*.106)];e.panel(g(p,1.6),g(p+.957,1.6),g(p+.957-(f===5?.575:.024),2.67),g(p+.085,2.67),f%3?3364452:2375504),r(g(p,1.5),g(p+.074,2.77),.024,qi)}i(-.35,1.39,d,6.57,.26,.104,Vn),i(-.35,1.41,d+l*.06,6.61,.091,.035,hp),i(-.52,2.825,l*1.476,7.07,.077,.06,hp);for(let f=0;f<4;f++){let p=-5.41+.59*f;r([p,1.027,d*1.105],[p,1.86,d*1.105],.034,qi)}r([-5.42,1.85,d*1.105],[-3.49,1.85,d*1.105],.039,Vn);for(let f=0;f<2;f++)i(-4.94+.82*f,1.31,l*1.13,.72,.47,.59,13158071);s.add(new pi(.308,.075,8,28).translate(-2.58,1.65,l*1.47),15226658);for(let f=0;f<4;f++)i(-2.58+an(f*Wo/2)*.308,1.65+Qt(f*Wo/2)*.308,l*1.472,.14,.175,.16,Vn);t.ball(1.66,3.02,l*1.335,.09,.065,.071,l>0?3337394:16725029),r([-1.28,2.92,d*.42],[-.97,3.91,d*.33],.059,Vn),r([-.71,2.92,d*.42],[-.97,3.91,d*.33],.045,qi),r([-.98,3.91,d*.33],[-.98,3.91,0],.046,qi),r([-2.33,2.91,d*.73],[-2.7,4.58,d*.73],.024,jc,.011);for(let f of[-3.5,1.38])r([f,1.22,l*1.57],[f-.12,.45,l*1.95],.018,qi),o(f-.13,.56,l*1.94,.104,.324,.113,14672863,-.12)}i(-.355,1.205,0,6.49,.559,2.77,Vn),i(-.51,2.846,0,7.064,.165,2.964,Vn),i(-3.477,2.12,0,.14,1.32,2.58,Ho,-.14);for(let l of[-.83,0,.83])e.box(-3.58,2.113,l,.083,1.067,.74,3165272,-.14);for(let l of[-.68,.68])e.panel([2.965,1.48,l-.647],[2.965,1.48,l+.647],[2.15,2.774,l+.555],[2.15,2.774,l-.555],2638935);for(let l of[-1.36,0,1.36])r([2.97,1.474,l],[2.14,2.784,l*.915],.057,Vn);for(let l=-5;l<=5;l++)i(-4.78,1.015,l*.239,1.6,.016,.014,6308658);i(-5.72,.36,0,.72,.17,2.67,fp);for(let l of[-.64,.64]){i(-1.18,2.973,l,2.61,.081,1.122,2111299);for(let u=-4;u<=4;u++)i(-1.18+u*.29,3.018,l,.011,.009,1.117,8426138)}return i(3.575,1.312,0,1.09,.113,1.41,Vn,.127),e.box(3.58,1.379,0,.901,.027,1.22,3495782,.127),r([1.1,2.93,0],[1.1,3.19,0],.324,Vn),r([-.98,3.91,0],[-1.172,4.53,0],.062,qi),r([-.98,3.95,0],[-.98,4.09,0],.26,Vn),t.ball(-1.176,4.55,0,.076,.095,.076,16773837),t.box(-3.712,2.783,0,.074,.041,1.67,16766360),[s.finish(),e.finish(),t.finish()]}function fv(){let s=Go(),{ball:e,rod:t,panel:n}=s,i=[[-.291,.022,.002,.003],[-.225,.018,.019,.027],[-.161,.009,.037,.047],[-.091,.003,.062,.066],[-.019,0,.079,.077],[.036,0,.079,.078],[.083,.003,.071,.069],[.114,.023,.056,.058],[.142,.045,.052,.051],[.168,.061,.056,.054],[.194,.067,.058,.056],[.22,.067,.052,.048],[.238,.063,.034,.035],[.251,.054,.019,.021],[.254,.052,.005,.009]],r=24,o=[],a=[],c=[],l=new _e;for(let[d,[f,p,g,v]]of i.entries())for(let m=0;m<r;m++){let h=m*2*Wo/r,_=an(h);o.push(f,p+g*_,v*Qt(h));let y=f<.093&&_>.32;if(l.set(y?10793149:16250607).multiplyScalar(.94+.09*_+.019*Qt(17*m+d*3)),c.push(l.r,l.g,l.b),d){let x=r*d+m,w=r*d+(m+1)%r;a.push(x-r,w-r,x,w-r,w,x)}}let u=new xt;u.setAttribute("position",new it(o,3)),u.setIndex(a),u.computeVertexNormals(),u.setAttribute("color",new it(c,3)),t([.225,.056,0],[.328,.054,0],.016,15706672,.0095),t([.329,.054,0],[.347,.039,0],.0106,13732398,.0025),t([.232,.041,0],[.337,.043,0],.008,13207076,.004),e(.31,.041,0,.011,.006,.009,12335904);for(let d of[-1,1])e(.207,.074,d*.052,.009,.008,.004,12943410),e(.207,.074,d*.054,.0075,.0075,.004,1906966),e(.21,.077,d*.057,.0019,.0019,.0012,16777215),e(.267,.059,d*.013,.005,.0017,.0016,6306086),t([-.072,-.041,.024*d],[-.206,-.028,.033*d],.006,12153397,.0035);for(let d=-5;d<=5;d++){let f=d*.016,p=.036-.012*gh(d/5);n([-.13,.02,0],[-.298,p-.008,f-.021],[-.344+.0023*gh(d),p,f],[-.302,p,f+.02],d%2?15986917:14672607)}return Oo([u.toNonIndexed(),s.finish()])}function dv(s,e){let t=Go();for(let f of[-1,1]){let p=[[.027,.077,-.125,.017],[.083,.098,-.131,.041],[.153,.103,-.136,.059],[.237,.079,-.131,.071],[.312,.055,-.123,.061],[.375,.05,-.11,.049],[.439,.051,-.094,.031],[.51,.029,-.101,.013],[.59,-.008,-.106,-.004],[.673,-.076,-.116,-.014],[.721,-.126,-.151,-.024]],g=([v,m,h,_],y)=>[m+(h-m)*y,_+.014*Qt(Wo*y),f*v];for(let v=1;v<p.length;v++){let m=p[v-1],h=p[v];for(let _=0;_<5;_++){let y=v>=10?3159616:_===4?14344421:v===9?6713985:10200754;t.panel(g(m,_/5),g(h,_/5),g(h,(_+1)/5),g(m,(_+1)/5),y)}}for(let v=0;v<24;v++){let m=v/23,h=.085+.581*m,_=p.findIndex(B=>B[0]>=h),y=p[_-1],x=(h-y[0])/(p[_][0]-y[0]),w=y.map((B,k)=>B+x*(p[_][k]-B)),T=w[2],A=w[3],E=kn.smoothstep(m,.61,1),S=T-.065-.026*E,b=A-.014-.012*E,M=h+.131*E,C=m>.76?v%2?2502718:2106672:v%3?15198438:13553617,R=[T+.049,A+.002,f*h],U=[T+.005,A+.001,f*(h-.024)],L=[T+.006,A+.002,f*(h+.024)],P=[S+.013,b+.003,f*(M-.016)],O=[S+.017,b+.003,f*(M+.016)],N=[S,b,f*M];t.panel(R,U,P,N,C),t.panel(R,N,O,L,C),v>18&&t.panel([S+.025,b+.005,f*(M-.004)],P,N,O,16119016)}}let n=t.finish(),i=n.attributes.position.array,r=n.attributes.color.array,o=new xt,a=new Float32Array(s*i.length),c=new Float32Array(a.length);for(let f=0;f<s;f++)c.set(r,f*r.length);let l=new Tt(a,3).setUsage(Kn);o.setAttribute("position",l),o.setAttribute("color",new Tt(c,3));let u=new rt(o,new tt({vertexColors:!0,side:Ct,roughness:.84}));u.frustumCulled=!1,u.name="GullWings27",e.add(u);function d(f,p,g){let v=17.2*p+f*2.94+.36*Qt(2.2*p+f),m=kn.smoothstep(Qt(1.33*p+f*3.61)+.33*an(.51*p+f),.04,.68),h=.07+.054*an(p*1.91+f)+m*.687*Qt(v),_=.025+m*(.913*Qt(v-.85)-.108),y=.394*an(h),x=.394*Qt(h),w=g.elements;for(let T=0;T<i.length;T+=3){let A=T+f*i.length,E=gh(i[T+2]),S=Kc(0,E-.394),b=i[T]-.08*m*S*(1+an(v)),M=i[T+1]+(S?x+Qt(_)*S:Qt(h)*E),C=Math.sign(i[T+2])*(S?y+an(_)*S:E*an(h));a[A]=b*w[0]+M*w[4]+C*w[8]+w[12],a[A+1]=b*w[1]+M*w[5]+C*w[9]+w[13],a[A+2]=b*w[2]+M*w[6]+C*w[10]+w[14]}}return{pose:d,finish(){l.needsUpdate=!0,o.computeVertexNormals()}}}var _h=new li([Tn(7.27,0,4.85),Tn(7.31,0,3.27),Tn(7.72,0,2.34),Tn(8.12,0,2.84),Tn(8.5,0,4.4),Tn(9.34,0,5.87),Tn(10.46,0,7.91),Tn(10.65,0,9.75),Tn(9.11,0,10.68),Tn(7.36,0,9.68),Tn(7.27,0,7.74)],!0);_h.arcLengthDivisions=600;var pv=_h.getLength(),mv=.292,pp=(s,e)=>_h.getPointAt(s-Math.floor(s),e);function Vr(s,e){return pp(s*mv/pv,e)}function gv(s){for(let e=0;e<256;e++){pp(e/256,ph);let t=Math.round(ph.x),n=Math.round(ph.z);if(s.tiles[City.key(t,n)]||City.land(t,n))return!0}return!1}var ph=Tn(0,0,0);function mh(s,e,t){let n=.088+.045*s;return Vr(e-1.6-s*.69,t),t.x+=n*Qt(e*.86+s*2.18)+.038*an(e*1.72+s),t.z+=n*an(e*.78+s*.68),t.y=xh+.264+.042*s+.087*Qt(e*.649+2.77*s)+.055*an(e*1.11+s),t}function xv(s,e,t){let n=t?34:65,i=new Float32Array((n+1)*9),r=[],o=[];for(let g=0;g<=n;g++)for(let v=0;v<3;v++){if(r.push(v-1,g/n),v===2||g===n)continue;let m=g*3+v;o.push(m,m+3,m+1,m+1,m+3,m+4)}let a=new xt,c=new Tt(i,3).setUsage(Kn);a.setIndex(o),a.setAttribute("uv",new it(r,2)),a.setAttribute("position",c);let l={t:{value:0},light:{value:1},noiseMap:{value:e}},u=new Wt({uniforms:l,transparent:!0,depthWrite:!1,side:Ct,vertexShader:`varying vec2 wakeUV;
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
   }`}),d=new rt(a,u);d.name="CurvedWake27",d.frustumCulled=!1,d.renderOrder=1,s.add(d);let f=new ms,p=new ms;return function(g,v,m){if(d.visible=v,!!v){l.t.value=g,l.light.value=.84-m*.66;for(let h=0;h<=n;h++){let _=h/n,y=g+.69-6.96*_;Vr(y,f),Vr(y+.1,p);let x=p.x-f.x,w=p.z-f.z,T=(.023+.098*uv(1,_*6.5)+_*.419)/dp(x,w);for(let A=-1;A<=1;A++){let E=(h*3+A+1)*3;i[E]=f.x-A*T*w,i[E+1]=xh+.003,i[E+2]=f.z+A*T*x}}c.needsUpdate=!0}}}function mp(s,e,t){let n=new kt;n.name="HaesolBay27",s.add(n);let i=new tt({vertexColors:!0,side:Ct,roughness:.35,metalness:.18}),r=new tt({vertexColors:!0,side:Ct,roughness:.105,metalness:.51,envMapIntensity:1.65}),o={value:0};r.onBeforeCompile=x=>{x.uniforms.cabin27=o,x.vertexShader=`varying vec3 coord27;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     coord27=position;`),x.fragmentShader=`uniform float cabin27;varying vec3 coord27;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float stripe27=1.-smoothstep(.026,.082,abs(coord27.y-2.48));
     float light27=.6+.4*sin(floor((coord27.x+.33)*.972)*2.52);
     totalEmissiveRadiance+=vec3(.064,.126,.168)*(.27+.61*smoothstep(1.49,2.78,coord27.y))*(1.-cabin27);
     totalEmissiveRadiance+=vec3(1.,.57,.27)*(.06+.13*smoothstep(1.63,2.41,coord27.y)+.64*stripe27)*light27*cabin27;
   `)};let a=new _t({vertexColors:!0,side:Ct}),c=hv().map((x,w)=>{let T=new wt(x,[i,r,a][w],3);return T.name=["Launch27","Pilothouse27","NavLights27"][w],T.frustumCulled=!1,T.receiveShadow=w<2,n.add(T),T}),l=e?5:9,u=new wt(fv(),new tt({vertexColors:!0,roughness:.88,side:Ct}),l);u.name="Gulls27",u.frustumCulled=!1,n.add(u);let d=dv(l,n),f=xv(n,t,e),p=new ht,g=new ms,v=new ms,m=new ms,h={boat:new ms,gull:new ms,closed:!1,docked:!1};function _(x){h.closed=gv(x),h.docked=!x.blank&&!x.tiles["5,3"]&&!x.tiles["6,3"]}function y(x,w,T,A){if(n.visible=!T,!n.visible)return;let E=w?1.72:1,S=(M,C,R,U,L,P)=>{let O=3.17*x-.92*C-1.13*R,N=2.57*x+.72*C-1.65*R;p.position.set(C,xh+E*(.0034*Qt(O)+.0027*Qt(N)),R);let B=-.017*an(O)+.019*an(N),k=-.022*an(O)-.033*an(N),W=(B*an(U)-k*Qt(U))*E,Y=-(B*Qt(U)+k*an(U))*E+P;p.rotation.set(Y,U,W+.012,"YXZ"),p.scale.setScalar(L*up),p.updateMatrix();for(let Q of c)Q.setMatrixAt(M,p.matrix)},b=0;if(h.closed)h.boat.set(5.62,-.08,3);else{Vr(x,m),Vr(x-.14,g),Vr(x+.14,v);let M=-Zc(v.z-g.z,v.x-g.x),C=(v.z-m.z)*(m.x-g.x)-(v.x-m.x)*(m.z-g.z);S(b++,m.x,m.z,M,1,kn.clamp(C*220,-.065,.065)),h.boat.copy(p.position),h.boat.y+=.088}h.docked&&(S(b++,5.64,2.875,Wo,.72,0),S(b++,5.63,3.119,0,.81,0));for(let M of c)M.count=b,M.instanceMatrix.needsUpdate=!0;a.color.setScalar(.54+A*3.6),o.value=A,f(x,!h.closed,A);for(let M=0;M<l;M++){mh(M,x,m),mh(M,x-.146,g),mh(M,x+.146,v);let C=m.x-g.x,R=m.z-g.z,U=v.x-m.x,L=v.z-m.z,P=Zc(C*L-R*U,C*U+R*L);p.position.copy(m),M||h.gull.copy(m);let O=-Zc(R+L,C+U),N=Zc(v.y-g.y,dp(C+U,R+L));p.rotation.set(kn.clamp(-P*2.16,-.58,.58),O,N*.58,"YXZ"),p.scale.setScalar(up*(1.01+.045*Qt(M*4.1))),p.updateMatrix(),u.setMatrixAt(M,p.matrix),d.pose(M,x,p.matrix)}u.instanceMatrix.needsUpdate=!0,d.finish()}return{reset:_,draw:y,target:h}}function gp(s,e,t,n){function i(a,c,l,u,d,f,p,g="box"){n(g,s+(t?l:a),c,e+(t?a:l),t?f:u,d,t?u:f,p)}let r=556178,o=2439229;i(0,.047,.399,.485,.046,.176,12241355,"slab"),i(.041,.074,.4,.337,.025,.122,o);for(let a=0;a<8;a++)i(.193-a*.032,.087-a*.003,.401,.024,.008,.108,10595757);for(let a of[-1,1]){let c=.4+a*.076;i(-.043,.146,c,.356,.148,.009,8232620,"glass"),i(-.043,.151,c,.362,.009,.012,r);for(let l of[-1,0,1])i(-.046+l*.172,.141,c,.014,.176,.014,o)}i(-.034,.237,.402,.414,.021,.189,r),i(-.032,.251,.403,.364,.009,.135,10468546,"glass");for(let a=-1;a<=1;a++)i(-.038+a*.12,.257,.4,.009,.008,.179,15068910);i(.188,.163,.457,.012,.207,.012,o),i(.188,.273,.457,.091,.095,.025,549262);for(let a of[-1,1]){let c=.457+a*.015;i(.188,.281,c,.051,.042,.007,15794175,"lamp"),i(.188,.285,c+a*.005,.039,.017,.005,r),i(.188,.25,c,.059,.009,.007,15794175,"lamp")}}function xp({scene:s,boxG:e,mobile:t,grain:n}){let i=new ht,r=new _e;function o(x,w,T=0,A=e){let E=new wt(A,w,x);E.count=0,E.frustumCulled=!1,E.instanceMatrix.setUsage(Kn),E.renderOrder=T,s.add(E);function S(b,M,C,R,U,L,P,O=0,N=0,B=0){E.count>=x||(i.position.set(b,M,C),i.rotation.set(B,O,N,"YXZ"),i.scale.set(R,U,L),i.updateMatrix(),E.setMatrixAt(E.count,i.matrix),E.setColorAt(E.count++,r.set(P)))}return{node:E,add:S,begin(){E.count=0},end(){E.visible=E.count>0,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0)}}}let a=new _t({depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),c=o(120,a,8),l=o(36,a,9,new sn(.5,.5,1,24)),u=o(16,a,10),d=mp(s,t,n),f=o(260,new tt({color:11591412,roughness:.13,metalness:.22,transparent:!0,opacity:.8,depthWrite:!1})),p=new xt,g=new Float32Array((t?850:2050)*3);for(let x=0;x<g.length;x+=3)g[x]=City.hash(351,x)*15-7.5,g[x+1]=City.hash(101,x)*6,g[x+2]=City.hash(78,x)*15-7.5;p.setAttribute("position",new Tt(g,3));let v=new Bs(p,new us({color:16055295,size:.035,transparent:!0,opacity:.91,depthWrite:!1}));v.material.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 f27=gl_PointCoord.xy-.5;
      f27=mat2(.798,.602,-.602,.798)*f27;
      diffuseColor.a*=1.-smoothstep(.16,.47,length(f27*vec2(1.54,.93)));
    `)},v.frustumCulled=!1,s.add(v);let m=[],h=0;function _(x,w){d.reset(x),c.begin(),l.begin(),f.begin(),m=[],h=0;let T=x.civic.line,A=w.traffic.active?50925:10005691;for(let E=0;E<T.length;E++){let[S,b]=City.xy(T[E]);if(l.add(S,.17,b,.402,.022,.402,537419),l.add(S,.19,b,.323,.022,.323,16449535),l.add(S,.21,b,.186,.022,.186,w.roads.has(T[E])?A:15746382),!E)continue;let[M,C]=City.xy(T[E-1]),R=Math.hypot(S-M,b-C),U=-Math.atan2(b-C,S-M),L=(P,O)=>c.add((M+S)/2,.143,(C+b)/2,R,.019,P,O,U);L(.175,473166),L(.108,A),m.push({x:M,z:C,dx:S-M,dz:b-C,length:R,angle:U,duration:1+R*.68}),h+=1+R*.68}for(let E of w.traffic.flooded){let[S,b]=City.xy(E);f.add(S,.046,b,.96,.018,.96,4421525)}if(w.hazard?.active&&w.hazard.kind==="snow"&&!w.hazard.ready)for(let E of w.roads){let[S,b]=City.xy(E),M=w.roads.has(City.key(S,b+1));for(let C of[-1,1])f.add(S+(M?.267*C:0),.048,b+(M?0:.267*C),M?.118:.943,.036,M?.943:.118,16318463)}l.end(),c.end(),f.end()}function y(x,w,T,A,E,S,b,M,C,R){let U=!C&&w.hazard?.active?w.hazard.kind:"";if(c.node.visible=T&&c.node.count>0,l.node.visible=T&&l.node.count>0,u.begin(),T&&h&&w.traffic.active){let L=A%(h*2);L>h&&(L=2*h-L);for(let P of m){if(L>P.duration){L-=P.duration;continue}let O=City.clamp((L-.5)/(P.duration-1),0,1),N=O*O*(3-2*O);for(let B=-1;B<=1;B++){let k=City.clamp(N+.19*B/P.length,0,1),W=P.x+P.dx*k,Y=P.z+P.dz*k;u.add(W,.25,Y,.18,.044,.123,931149,P.angle),u.add(W,.28,Y,.146,.03,.084,16777215,P.angle)}break}}if(u.end(),v.visible=!M&&b!==1,v.visible&&(v.material.color.set(b===0?16763358:b===2?16094011:16055295),v.material.size=U==="snow"?.025:b===3?.012:.009,p.setDrawRange(0,Math.floor(g.length/3*(U==="snow"?1:b===3?.48:.18)))),v.visible){v.position.set(S.x,0,S.z);for(let L=0;L<g.length;L+=3)g[L+1]-=E*.69,g[L+1]<0&&(g[L+1]+=6),g[L]+=E*.163,g[L]>7.5&&(g[L]-=15);p.attributes.position.needsUpdate=!0}d.draw(A,M,U==="storm"||U==="snow",R)}return{render:y,rebuild:_,target:d.target}}function vp({scene:s,sun:e,sky:t,bounce:n,fog:i,palette:r,lamps:o,grain:a,mobile:c}){let l={day29:{value:null},sunset29:{value:null},night29:{value:null},photoEnv:{value:null},captureC:{value:0},dusk:{value:0},dark:{value:0},wet:{value:0},sunDir:{value:new z},clock:{value:0},clouds:{value:a}},u=new rt(new On(60,32,20),new Wt({side:on,depthWrite:!1,depthTest:!0,uniforms:l,vertexShader:`varying vec3 direction;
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
   }`}));u.frustumCulled=!1,u.renderOrder=-100,s.add(u),s.background=null;let d=new _e,f=new _e,p=new _e,g=(m,h,_,y,x)=>m.copy(d.set(h)).multiplyScalar(x.day).add(f.set(_).multiplyScalar(x.warm)).add(p.set(y).multiplyScalar(x.dark)),v="";return function(h,_,y,x){let{day:w,warm:T,dark:A,hour:E}=h,S=(E-12)*Math.PI/12;l.dusk.value=T,l.dark.value=A,l.clock.value=x,l.wet.value=+y,l.sunDir.value.set(-Math.sin(S),Math.max(.317,Math.cos(S)*.99+.16),-.46-.37*T).normalize(),g(e.color,16772821,16753498,11258623,h),e.intensity=(3.87*w+4.36*T+.64*A)*(y?.26:1),g(t.color,13493503,11388651,11324148,h),g(t.groundColor,10063995,10514267,6518677,h),t.intensity=(1.08*w+.93*T+.72*A)*(y?1.23:1),n.intensity=.28*w+.17*T+.111*A,g(i.color,11388376,14330256,1715785,h),i.density=.0143+.0035*T+.012*A+.025*y,y&&i.color.lerp(d.set(A>.8?2570579:9149607),.48),s.environmentIntensity=(.48*w+.305*T+.082*A)*(y?.64:1),o.color.set(13161697).lerp(f.set(16764546),h.lamps).multiplyScalar(1+h.lamps*2.2),r.evening.value=h.lamps;let b=s.userData.skyPhoto;if(l.captureC.value=b?1:0,l.photoEnv.value=b||null,b){let U=s.userData.hours29;l.day29.value=U[0],l.sunset29.value=U[1],l.night29.value=U[2];let L=Math.max(-1,Math.min(1,(E-12)/1.5));l.sunDir.value.set(L*(.63+.16*T),.91-.67*T,.68-.06*T).lerp(_p,A).normalize(),e.intensity=(3.55*w+3.02*T+.54*A)*(y?.26:1),t.intensity=(.62*w+.48*T+.42*A)*(y?1.23:1),s.environmentIntensity=(.51*w+.335*T+.079*A)*(y?.64:1),i.density=.02+.008*T+.011*A+.025*y}let M=c?4:10,C=(b?"C":"base")+Math.floor(E*M)+","+Math.round(_.x/2)+","+Math.round(_.z/2)+e.shadow.camera.right*100;if(v===C)return!1;v=C;let R=(Math.floor(E*M)/M-12)*Math.PI/12;return e.target.position.copy(_),e.position.set(-Math.sin(R),Math.max(.317,Math.cos(R)*.99+.16),-.46-.37*T).lerp(_p,A).normalize().multiplyScalar(18).add(_),b&&e.position.copy(l.sunDir.value).multiplyScalar(18).add(_),!0}}var _p=new z(-.65,.32,-.73);var Xo=[[1,0],[0,1],[-1,0],[0,-1]],gs=(s,e)=>s+","+e;function Jc(s,e,t){let n=(s+(e*7+t*3)%8+16)%16;return n<4.1?0:n<5.6?-1:n<9.7?1:n<11.2?-1:2}function $c(s){let{x:e,z:t,from:n,to:i,p:r}=s,[o,a]=Xo[n],[c,l]=Xo[i],u=.116;if(n===i)return[e+(r-.5)*o-u*a,t+(r-.5)*a+u*o,o,a];if((n+2)%4===i){let _=Math.PI*r,y=Math.cos(_),x=Math.sin(_);return[e+o*(-.5+.54*x)-a*u*y,t+a*(-.5+.54*x)+o*u*y,.54*y*o+u*x*a,.54*y*a-u*x*o]}let d=-.5*o-u*a,f=-.5*a+u*o,p=.5*c-u*l,g=.5*l+u*c,v=o?p:d,m=o?f:g,h=1-r;return[e+h*h*d+2*h*r*v+r*r*p,t+h*h*f+2*h*r*m+r*r*g,h*(v-d)+r*(p-v),h*(m-f)+r*(g-m)]}function yp(s,e){let t=new Map,n=new Set,i=[],r=[],o=[],a="",c=0,l=new Map,u=new Set;function d(m){l=m.traffic?.loads||new Map,u=m.traffic?.flooded||new Set}function f(m){d(m);let h=m.traffic?.active?Math.min(1,m.traffic.riders/Math.max(1,m.traffic.demand)):0,_=[...m.roads].join("|")+"#"+Math.round(h*5);if(_===a)return;a=_,n.clear(),i=[],r=[],o=[],t=new Map;let y=e?64:118;for(let x of m.roads){let[w,T]=x.split(",").map(Number),A=[0,1,2,3].filter(C=>m.roads.has(gs(w+Xo[C][0],T+Xo[C][1])));if(!A.length)continue;let E=A.length>=3,S={x:w,z:T,exit:A,junction:E,k:x};if(t.set(x,S),E&&o.push(S),A.length===2&&A[0]+2===A[1]&&r.length<(e?65:138)){let C=A[0],R=s(w,T,36)<.48?2:1;for(let U=0;U<R;U++)r.push({x:w,z:T,axis:C,side:U===0?1:-1,phase:s(w,T,23+U),speed:.054+s(w,T,35+U)*.037})}if(E||i.length>=y||s(w,T,75)>(.44+.0045*(l.get(x)||0))*(1-.76*h))continue;let b=A[Math.floor(A.length*s(w,T,21))],M=A.find(C=>C!==b)??b;i.push({x:w,z:T,from:(M+2)%4,to:b,p:.12+s(w,T,77)*.69,bus:s(w,T,53)<.16,v:0,pace:.419+s(w,T,183)*.347,seq:0,brake:!1})}for(let x of o.slice(0,e?16:34)){let w=x.exit[Math.floor(s(x.x,x.z,24)*x.exit.length)];r.push({x:x.x,z:x.z,cross:!0,axis:(w+1)%2,side:w<2?1:-1,phase:s(x.x,x.z,17),reverse:!1})}}function p(m,h){return n.has(gs(m,h))?-1:Jc(c,m,h)}function g(m,h=1){for(let _=m;_>1e-8;){let y=Math.min(.05,_);_-=y,c+=y;let x=new Map;for(let w of i){let T=gs(w.x,w.z);x.has(T)||x.set(T,[]),x.get(T).push(w)}for(let w of i){let[T,A]=Xo[w.to],E=w.x+T,S=w.z+A,b=gs(E,S),M=t.get(b);if(!M)continue;let C=1/0;M.junction&&Jc(c,E,S)!==w.to%2&&(C=1-w.p-(w.bus?.116:.047));let U=x.get(b)||[];for(let J of U)if(M.junction||J.from===w.to){let $=M.junction?1-w.p-.032:1-w.p+J.p-(w.bus||J.bus?.355:.249);C=Math.min(C,$)}for(let J of x.get(gs(w.x,w.z))||[])w!==J&&J.p>w.p&&(w.to===J.to||w.from===J.from)&&(C=Math.min(C,J.p-w.p-(w.bus||J.bus?.345:.25)));let L=t.get(gs(w.x,w.z)).junction,P=gs(w.x,w.z),O=Math.max(l.get(P)||0,(l.get(b)||0)*.66)/100,N=L?Math.max(.65,w.pace):w.pace*h*(w.from===w.to?1:.68)*(1-.69*O*O)*(u.has(P)?.42:1),B=Math.min(N,Math.sqrt(1.86*Math.max(0,C)));if(w.brake=B<w.v-.02||B<.06,w.v+=Math.max(-1.17*y,Math.min(.64*y,B-w.v)),w.p+=Math.max(0,Math.min(w.v*y,C)),w.p<1)continue;let k=gs(w.x,w.z),W=x.get(k);W.splice(W.indexOf(w),1),x.has(b)||x.set(b,[]),x.get(b).push(w),w.x=E,w.z=S,w.p-=1,w.from=w.to;let Y=M.exit.filter(J=>J!==(w.from+2)%4),Q=s(E,S,384+w.seq++);w.to=Y.length===0?(w.from+2)%4:Y.includes(w.from)&&Q<.65?w.from:Y[Math.floor(s(E,S,w.seq+17)*Y.length)]}for(let w of o){if(Jc(c,w.x,w.z)!==2){n.delete(w.k);continue}if(!n.has(w.k)&&x.get(w.k)?.length){n.add(w.k);let T=r.find(A=>A.cross&&A.x===w.x&&A.z===w.z);T&&(T.skip=!0)}}for(let w of r)w.skip&&Jc(c,w.x,w.z)!==2&&(w.skip=!1,w.reverse=!w.reverse)}}function v(m){let h,_;if(m.cross){let x=c+(m.x*7+m.z*3)%8+16,w=Math.floor(x/16)%2,T=m.skip?0:(x%16-11.45-m.phase*.27)/3.97;h=(Math.max(0,Math.min(1,T))-.5)*.628*(!!w!==m.reverse?-1:1),_=T>0&&T<1?1:0}else{let x=(m.phase+c*m.speed*.65)%2;h=(x>1?1.5-x:x-.5)*.958,_=x>1?-1:1}let y=m.side*(m.cross?.342:.302);return[m.x+(m.axis?y:h),m.z+(m.axis?h:y),_]}return{reset:f,density:d,step:g,walker:v,phase:p,get seconds(){return c},get cars(){return i},get people(){return r},get crossings(){return o}}}function Mp({scene:s,boxG:e,mobile:t,solid:n,streets25:i}){let r=new ht,o=new _e;function a(M,C,R){let U=new wt(M,C,R);U.count=0,U.frustumCulled=!1,U.instanceMatrix.setUsage(Kn),s.add(U);function L(P,O,N,B,k,W,Y,Q=0,J=0,$=0){U.count>=R||(r.position.set(P,O,N),r.rotation.set(J,Q,$,"YXZ"),r.scale.set(B,k,W),r.updateMatrix(),U.setMatrixAt(U.count,r.matrix),U.setColorAt(U.count++,o.set(Y)))}return{mesh:U,part:L,begin(){U.count=0},end(){U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0)}}}let c=document.createElement("canvas");c.width=c.height=96;let l=c.getContext("2d"),u=l.createRadialGradient(48,48,0,48,48,48);for(let[M,C]of[[0,1],[.13,.81],[.37,.44],[.72,.106],[1,0]])u.addColorStop(M,"rgba(255,255,255,"+C+")");l.fillStyle=u,l.fillRect(0,0,96,96);let d=new _t({map:new bn(c),blending:Ro,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,opacity:.58}),f=a(new Vt(1,1),d,t?655:1250),p=a(new Vt(1,1),new _t({map:d.map,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),210),g=a(e,n,t?1480:3200),v=a(new ks(.5,1,12),n,t?92:190),m=a(new On(.5,8,6),n,t?200:420),h=[],_=!1,y=a(e,new _t({toneMapped:!1}),650),x=[3362665,16378317,9911346,6125169,13739352,8560559,2107707,14538960],w=[],T="";function A(M){h=M.parks,_=M.houses.length>0;let C=[...M.roads].join("|");if(C!==T){T=C,w=[];for(let R of M.roads){let[U,L]=City.xy(R),P=City.dirs.reduce((N,[B,k],W)=>N+(M.roads.has(City.key(U+B,L+k))?1<<W:0),0);if(!City.land(U,L)){w.push([U,L,P===10,.285,6406097]);continue}if(P!==5&&P!==10)continue;let O=(U+L)%2===0?1:-1;w.push([U,L,P===10,-.205,16756065,.05*O])}}}let E=!1;function S(M,C,R,U,L,P,O){E=R,p.begin(),g.begin(),y.begin(),f.begin(),v.begin(),m.begin();let N=C.hour,B=N>=11&&N<14,k=N<6||N>=23,W=N>=17&&N<23,Y=N>=6&&N<9||N>=17&&N<20,Q=k?.105:Y?1:B?.88:W?.69:.53;d.opacity=C.lamps*(R?.88:.78);let J=0;for(let $ of M.people){if(J++,!_||$.phase>Q)continue;let[G,H,q]=M.walker($);if((G-U.x)**2+(H-U.z)**2>(t?65:145))continue;let oe=$.cross?.019:.04;p.part(G,oe+.001,H,.059,.039,1,1974558,0,-Math.PI/2);let ce=Y||R||W&&J%3===2,Ae=q*Math.sin(L*(ce?10:6.7)+$.phase*22)*(ce?1.29:.94),ot=.018,V=.066+J%6*.0016,vt=oe+Math.abs(Ae)*.0012,Ge=(Le,je,Ut,Lt,F,I,ee,se=0)=>g.part(G+($.axis?-Ut:Le),vt+je,H+($.axis?Le:Ut),Lt,F,I,ee,$.axis?-Math.PI/2:0,0,se),Ve=x[J%x.length],ye=q<0?-1:1,yt=($.axis?-Math.PI/2:0)+(ye<0?Math.PI:0);if(Y&&J%3&&Ge(-.007*ye,V*.603,0,.007,.017,.012,J%2?2637132:8867379),(B||W)&&J%3===0&&Ge(-.005,V*.274,.011,.009,.014,.006,16175513),!i.person(G,H,vt,yt,V,Ae*ye,Ve,J,Math.cos(L*(ce?10:6.7)+$.phase*22)*Math.abs(q),ce)){Ge(0,V*.57,0,ot*.84,V*.39,ot*1.26,Ve),m.part(G,vt+V*.864,H,.017,.02,.017,J%3?13407083:9526338),Ge(-.001,V*.956,0,.018,.009,.017,J%4?3221799:10187602);for(let Le of[-1,1]){let je=Le*Ae;Ge(.008*je,V*.21,Le*.005,.008,V*.394,.008,2700872,.51*je),Ge(.016*je,V*.037,Le*.005,.012,.006,.009,J%2?15984859:1384228),Ge(-.007*je,V*.558,Le*.014,.007,V*.346,.007,Ve,-.59*je)}}R&&J%3&&(Ge(.01,V*.903,.008,.0017,.054,.0017,3158840),v.part(G,vt+V+.014,H,.071,.016,.071,J%2?4153462:14791539))}if(_&&!R&&(B||W))for(let $ of h){if($.v===9||($.x-U.x)**2+($.y-U.z)**2>100)continue;let G=$.x+.16,H=$.y-.04;if(!i.person(G,H,.094,Math.PI,.071,11494209,1,0,!1,!0)){g.part(G,.109,H,.02,.037,.026,11691335),m.part(G,.136,H,.019,.022,.019,13736310),g.part(G,.144,H,.02,.008,.022,3156005);for(let q of[-1,1])g.part(G-.016,.093,H+.006*q,.035,.009,.009,3425370),g.part(G-.032,.075,H+.006*q,.009,.035,.008,3425370),g.part(G-.008,.113,H+.015*q,.008,.027,.007,11691335,0,0,-.67)}if(W){let q=L*.39+$.x,oe=$.x+.235*Math.sin(q),ce=$.y+.235*Math.cos(q);if(!i.person(oe,ce,.018,q,.069,Math.sin(L*9)*1.4,3372152,2,Math.cos(L*9),!0)){g.part(oe,.071,ce,.016,.038,.023,3372152,q),m.part(oe,.1,ce,.018,.02,.018,11761751);for(let Ae of[-1,1])g.part(oe+.006*Ae*Math.sin(q),.038,ce+.006*Ae*Math.cos(q),.009,.036,.008,3425370,q,0,Ae*.79*Math.sin(L*9))}}}for(let $ of M.crossings){let G=M.phase($.x,$.z);for(let H of[-1,1]){let q=$.x+.303*H,oe=$.z+.3*H;y.part(q,.262,oe+.022,.028,.021,.012,G===1?4980650:16726311),y.part(q+.023,.262,oe,.013,.021,.028,G===0?4980650:16726311),y.part(q,.224,oe+.023,.019,.012,.01,G===2?11403136:5060391)}}if(C.lamps>.001){for(let $ of Object.values(P.tiles)){if($.build==null){if($.t==="shop"||$.t==="home")for(let[G,H]of City.dirs){if(P.tiles[City.key($.x+G,$.y+H)]?.t!=="road")continue;let q=$.x+.57*G,oe=$.y+.57*H;if(f.part(q,.044,oe,.58,.48,1,$.t==="shop"?14785613:7229236,0,-Math.PI/2),R&&$.t==="shop"){let ce=-Math.atan2(O.z-oe,O.x-q);f.part(q+.28*G,.022,oe+.28*H,.53,.084,1,15771478,ce,-Math.PI/2)}}continue}for(let G of[-1,1])y.part($.x+G*.427,.337,$.y-G*.375,.07,.038,.048,16768922),f.part($.x+G*.323,.027,$.y-G*.305,.57,.53,1,16760953,0,-Math.PI/2);$.t!=="park"&&y.part($.x-.38,1.157,$.y-.352,.028,.031,.025,16730917)}for(let[$,G,H,q,oe,ce=0]of w)if(!(($-U.x)**2+(G-U.z)**2>185)){if(f.part($+(H?q:ce),.028,G+(H?ce:q),1.07,.73,1,oe,H?Math.PI/2:0,-Math.PI/2),R){let Ae=$+(H?q:ce),ot=G+(H?ce:q),V=-Math.atan2(O.z-ot,O.x-Ae);f.part(Ae,.024,ot,.67,.061,1,oe,V,-Math.PI/2)}ce&&y.part($+(H?-.253:ce),.34,G+(H?ce:-.253),.029,.017,.029,16768935)}for(let[$,G,H,q]of w)if(q>0)for(let oe of[-1,1])y.part($+(H?oe*.324:0),.106,G+(H?0:oe*.324),.034,.023,.029,16766608)}p.end(),g.end(),y.end(),v.end(),m.end()}function b(M,C,R,U,L,P,O){if(d.opacity<.003)return;let N=M+R*(P*.5+.132),B=C+U*(P*.5+.132);if(f.part(N,.03,B,.531,.177,1,16774340,L,-Math.PI/2),E)for(let k of[-1,1])f.part(M+R*.173+k*U*.028,.022,C+U*.173-k*R*.028,.325,.042,1,16773052,L,-Math.PI/2),f.part(M-R*.127+k*U*.028,.022,C-U*.127-k*R*.028,.195,.033,1,O?16724499:9051154,L,-Math.PI/2);O&&f.part(M-R*(P*.5+.026),.028,C-U*(P*.5+.026),.12,.17,1,14036504,L,-Math.PI/2)}return{rebuild:A,update:S,headlamp:b,finish(){f.mesh.visible=d.opacity>.002,f.end()}}}function bp({shape:s,shadow:e,tree:t,heightMap:n,key:i,mobile:r,sign:o}){return function(f,p,g){let{x:v,y:m,t:h,v:_,l:y}=f,x=h==="home"&&(y>=2||_===3);if(!x&&(y!==1||!(h==="home"&&![5,7].includes(_)||h==="shop"||h==="mill"&&_%2===0)))return!1;let w=[[0,1],[1,0],[0,-1],[-1,0]],T=w.findIndex(([B,k])=>g[i(v+B,m+k)]?.t==="road");T<0&&(T=w.findIndex(([B,k])=>g[i(v+2*B,m+2*k)]?.t==="road"));let A=Math.max(0,T)*Math.PI/2,E=Math.cos(A),S=Math.sin(A),b=(B,k)=>[v+B*E+k*S,m+k*E-B*S];function M(B,k,W,Y,Q,J,$,G="box",H=0){let[q,oe]=b(B,W);s(G,q,k,oe,Y,Q,J,$,0,A,H)}function C(B,k,W,Y,Q,J){M(B,k,W,Y,.018,Q,J);for(let $ of[-1,1])M(B+$*Y*.46,k-.07,W,.013,.14,Q*.82,3425610)}let R=(B,k,W,Y=.037)=>{let[Q,J]=b(B,k);t(Q,J,W,Y)},U=(B,k,W,Y,Q,J,$)=>{for(let G=0;G<Y;G++){let H=B+Q*(G-(Y-1)/2);M(H,k,W,J+.021,$+.025,.023,3425610),M(H,k,W+.015,J,$,.013,9548477,"glass"),r||M(H,k,W+.024,.007,$,.006,3425610)}},L=(B,k,W,Y,Q)=>M(B,k,W,Y,.032,Q,15854039,"slab");function P(B,k,W,Y,Q,J){let H=[8885906,9211011,6588545,9803663,9210502][_%5];M(B,k+.004,W,Y-.014,.008,Q-.013,H,"slab");for(let q of[-1,1])M(B+Y*.493*q,k+.021,W,.013,.042,Q,14737108),M(B,k+.021,W+Q*.493*q,Y,.042,.013,14737108),r||M(B+Y*.458*q,k+.009,W,.008,.004,Q-.026,7831421);for(let q=0;q<J;q++){let oe=B-Y*.35+.096*q,ce=W-Q*.315;if(M(oe,k+.033,ce,.083,.044,.076,12305343),M(oe,k+.058,ce,.059,.009,.059,3489856,"pole"),M(oe,k+.064,ce,.016,.003,.016,10529704,"pole"),!r){for(let Ae=-2;Ae<=2;Ae++)M(oe+.01*Ae,k+.065,ce,.002,.003,.049,7831421);M(oe,k+.022,W-Q*.192,.01,.013,.064,7831421)}}if(M(B-Y*.14,k+.021,W-Q*.123,Y*.49,.011,.012,7831421),!r){M(B+Y*.359,k+.087,W+Q*.281,.007,.161,.007,7763832,"pole");for(let q of[0,.029,.052])M(B+Y*.359,k+.154-q,W+Q*.281,.071,.003,.005,9145993)}}let O=(B,k,W)=>{for(let Y of[-1,1])M(B+Y*.121,k,W,.228,.018,.139,2575465),M(B+Y*.121,k+.01,W,.004,.004,.139,11520985)};M(0,.014,0,.986,.04,.986,12893874,"slab"),e(v,m,1.17,1.17,.036);let N=0;if(x){let B=3+y*2+_%3,k=.205+.137*B,W=[4677998,9659216,7633263][_%3];M(0,k*.5+.024,-.067,.734,k-.023,.436,14868437,"slab"),M(0,k*.5+.024,.153,.142,k,.056,W),M(0,.126,.189,.119,.172,.029,3425610,"glass"),M(0,.204,.241,.218,.025,.164,W),M(0,.039,.378,.143,.01,.241,14341574,"slab");for(let J of[-1,1]){M(J*.193,k*.5+.094,-.28,.115,k-.072,.142,13421510),M(J*.359,k*.5+.036,-.091,.027,k-.019,.42,W);for(let $=0;$<B;$++){let G=.271+$*.137;if(M(J*.214,G,.171,.266,.103,.064,6456729,"glass"),M(J*.214,G-.054,.184,.291,.023,.095,15854039),M(J*.214,G,.205,.009,.112,.009,15854039),M(J*.19,G,-.353,.084,.076,.016,9019570,"glass"),M(J*.374,G,-.197,.008,.086,.082,6518658,"glass"),!r){M(J*.214,G-.026,.226,.275,.006,.008,3425610);for(let H of[-1,1])M(J*.214+H*.098,G-.041,.225,.005,.035,.006,3425610);M(J*.387,G-.03,-.172,.033,.039,.065,11778743),M(J*.405,G-.03,-.172,.005,.029,.029,4805222)}}R(.291*J,.343,.32+.058*J),M(J*.354,k+.043,-.072,.026,.08,.485,15854039)}L(0,k+.015,-.072,.763,.489),P(0,k+.031,-.072,.723,.472,2),M(0,k+.081,-.129,.21,.132,.196,14210507),M(0,k+.154,-.129,.224,.018,.209,W);let[Y,Q]=b(0,.208);M(0,k-.055,.199,.294,.072,.016,3425610),o(8+Math.abs(v+m*3)%8,Y,k-.055,Q,.286,.067,A),p&&O(0,k+.073,.064),N=k+.165}else if(h==="home"&&(_===1||_===4||_===9)){for(let B of[-1,1]){let k=B*.173,W=B<0?.488:.439;M(k,.034+W/2,-.068,.341,W,.501,B<0?11298119:13081209,"brick"),L(k,W+.047,-.068,.35,.528),M(k,W+.075,-.068,.33,.028,.492,3425610,"roof"),U(k,W-.063,.186,2,.139,.087,.139),U(k+B*.066,.176,.187,1,0,.121,.124),M(k-B*.081,.142,.193,.103,.208,.026,3561307),M(k-B*.081,.18,.209,.049,.075,.012,12504270,"glass"),M(k-B*.081,.066,.243,.141,.058,.109,11709344,"slab"),M(k,.29,.222,.332,.017,.091,15854039),M(k,W+.122,-.18,.061,.107,.072,10047287,"brick"),M(k+B*.095,.082,.34,.157,.09,.146,6914116,"rock"),M(k-B*.081,.037,.391,.113,.006,.191,14273980,"slab")}R(-.401,.11,.362),R(.4,-.23,.462),p&&O(0,.598,-.038),N=.575}else if(h==="home"){let B=_%3===2?1:-1;M(0,.164,-.073,.678,.257,.541,3425610),U(0,.167,.203,4,.156,.136,.201),L(0,.313,-.034,.74,.664),M(.074*B,.427,-.118,.528,.204,.442,_===6?11968393:15854039,"slab"),U(.069*B,.438,.112,3,.143,.122,.122),L(.074*B,.544,-.118,.562,.481),P(.074*B,.56,-.118,.557,.47,1),M(-.246*B,.283,-.108,.111,.499,.362,10839360,"brick"),M(.04,.362,.282,.651,.088,.009,9547948,"glass"),M(.04,.41,.282,.66,.009,.016,3425610);for(let k=0;k<6;k++)M(B*(.201+k*.027),.172,.257,.012,.261,.042,10839360);for(let k=0;k<5;k++)M(-.144*B,.038,.237+k*.055,.141,.009,.041,15854039,"slab");M(.156*B,.049,.396,.319,.033,.142,7375172,"rock"),R(-.372*B,.258,.486),R(.393*B,-.23,.275),p?O(.065*B,.64,-.153):(M(.099,.59,-.217,.146,.065,.102,12105902),M(.099,.627,-.217,.091,.009,.091,3425610,"pole")),N=.57}else if(h==="shop"){let B=[1861992,12013364,14919212,3699579][_%4],k=_%2===0;M(0,.191,-.13,.781,.309,.476,_%3===0?11034438:14335126,"brick"),U(0,.164,.119,5,.148,.128,.208),M(0,.292,.146,.792,.075,.067,3425610);let[W,Y]=b(0,.181);o((_+Math.abs(v+m))%8,W,.292,Y,.783,.071,A),M(-.367,.159,.12,.02,.23,.046,3425610),M(.37,.134,.152,.015,.128,.022,15854039);for(let Q=-5;Q<=5;Q++){let J=Q%2?B:15854039;M(Q*.069,.245,.217,.069,.018,.182,J),M(Q*.069,.222,.306,.069,.044,.012,J)}k&&(M(0,.445,-.13,.745,.202,.427,11892824,"brick"),U(0,.447,.087,4,.165,.119,.123)),N=k?.574:.366,L(0,N,-.13,.8,.504),P(0,N+.016,-.13,.795,.496,2),p?O(-.071,N+.104,-.205):C(-.153,N+.151,-.17,.338,.252,10839360),M(.253,N+.043,-.24,.132,.051,.136,6313290),R(.253,-.24,.201,N+.067);for(let Q of[-1,1]){M(.218*Q,.087,.375,.019,.102,.019,3425610,"pole"),M(.218*Q,.128,.375,.105,.012,.105,10839360,"pole");for(let J of[-1,1])M(.218*Q+J*.091,.072,.375,.044,.069,.056,B)}R(.422,.145,.42),R(-.422,.232,.299)}else{M(-.079,.198,-.075,.593,.325,.581,10249805,"brick");for(let B=-1;B<=1;B++)M(-.078+.198*B,.403,-.075,.211,.039,.604,7504008,"roof",.33),M(.004+.198*B,.384,-.075,.022,.088,.576,10401732,"glass"),M(-.078+.198*B,.162,.221,.146,.229,.019,3425610);for(let B of[-1,1]){M(.326,.282,B*.163,.194,.496,.194,12764865,"pole");for(let k of[.106,.461,.535])M(.326,k,B*.163,.201,.023,.201,3425610,"pole")}p&&O(-.08,.469,-.088),N=.535}return n.set(i(v,m),N),!0}}function Sp(s,e,t,n){let i=new ht,r=new _e,o=t.clone();o.customProgramCacheKey=()=>"active-site",o.onBeforeCompile=(h,_)=>{t.onBeforeCompile(h,_),h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 corners=fract(maruPos.xz+.5)-.5;
      float d=min(length(corners-vec2(.427,-.375)),length(corners+vec2(.427,-.375)));
      totalEmissiveRadiance+=vec3(.52,.312,.11)*maruEvening*diffuseColor.rgb/(1.+5.*d+8.*abs(.337-maruPos.y));
      #include <roughnessmap_fragment>`)};let a=0,c=null,l=0,u="",d=-1,f=16494893,p=5397347,g=15789538,v=2831932;function m(h,_,y,x=!1){if(!h.length&&u==="")return;let w=h.map(T=>T.x+","+T.y+"-"+T.t+"-"+City.stage(T)+"-"+ +_.has(City.key(T.x,T.y))).join("|");if(!(!x&&w===u&&d===y)){if(w!==u||x){u=w;for(let T of h)n.set(City.key(T.x,T.y),T.t==="park"?.23:1.06)}if(d=y,!h.length){c&&(c.count=0);return}a<h.length&&(c&&(s.remove(c),c.dispose()),a=Math.max(4,h.length*2),c=new wt(e,o,a*230),c.frustumCulled=!1,c.receiveShadow=c.castShadow=!0,c.instanceMatrix.setUsage(Kn),s.add(c)),l=0;for(let T of h){let A=City.key(T.x,T.y),E=City.stage(T),S=_.has(A),b=T.t==="park",M=T.build,C=M*1.3+City.hash(T.x,T.y)*4,R=(L,P,O,N,B,k,W,Y=0,Q=0)=>{i.position.set(L+T.x,P,O+T.y),i.rotation.set(0,Q,Y,"YXZ"),i.scale.set(N,B,k),i.updateMatrix(),c.setMatrixAt(l,i.matrix),c.setColorAt(l++,r.set(W))};R(0,.002,0,.974,.035,.974,b?8556626:10582608);for(let L of[-1,1]){R(L*.464,.061,0,.016,.096,.93,4809068),R(0,.068,L*.464,.93,.1,.016,14868431);for(let P=-4;P<=4;P++)R(P*.102,.068,L*.475,.048,.09,.01,S?13986337:12468282,-.27);R(.31*L,.048,0,.057,.05,.65,11116951),R(0,.048,L*.31,.61,.05,.057,11971488)}for(let L=0;L<3;L++)R(.3,.048+L*.043,.37,.2,.039,.073,10770225);for(let L of[-1,1]){let P=.173*Math.sin(C*.66+L*1.8)-.063,O=L*.406;for(let N of[-1,1])R(P+.012*N,.061,O,.013,.049,.019,v,N*.42*Math.cos(C*5)),R(P+.029*N,.112,O,.013,.045,.022,p,-N*.43*Math.cos(C*5));R(P,.109,O,.044,.052,.031,S?15429923:p),R(P,.106,O,.046,.01,.033,16773032),R(P,.148,O,.029,.031,.029,13208417),R(P,.168,O,.04,.017,.038,L>0?g:f),R(P,.162,O,.046,.007,.041,L>0?g:f),R(L*.427,.187,-L*.375,.014,.312,.014,p),R(L*.427,.337,-L*.375,.069,.043,.044,v),R(L*.427,.337,-L*.349,.062,.034,.013,S?16772254:13058861)}for(let L=0;L<3;L++){R(.303,.047+L*.034,-.383,.218,.031,.086,12039075);for(let P of[-1,1])R(.303+P*.067,.049+L*.034,-.383,.009,.033,.09,v)}if(b)for(let L=-1;L<=1;L++)R(L*.184,.044,-.1,.11,.07,.43,7884850),E&&R(L*.184,.143,-.1,.028,.168,.028,6310196),E===2&&R(L*.184,.22,-.1,.17,.17,.17,4749639);else{let L=T.t==="home"?2:3;if(E){for(let $=0;$<L;$++){let G=Math.min(1,(M/City.durations[T.t]-.25)/.42*L-$);if(G<=0)break;let H=.074+$*.184;R(0,H,0,.66,.027,.61,11381929);for(let q of[-.29,0,.29])for(let oe of[-.274,.274])R(q,H+.008+.09*G,oe,.032,.18*G,.032,p);if(G<.9)break;R(0,H+.17,0,.666,.027,.604,12763322);for(let q of[-1,1])R(q*.293,H+.09,0,.012,.012,.567,p,0,0);if(E===2&&$<.25+L*(M/City.durations[T.t]-.67)/.33){R(0,H+.087,0,.577,.148,.533,T.t==="home"?12683876:4941685);for(let q=-1;q<=1;q++)R(q*.185,H+.092,.269,.142,.096,.015,3163218);for(let q of[-1,1])R(q*.311,H+.097,0,.017,.073,.565,3246214)}}let J=Math.min(L+1,1+Math.ceil(L*(M/City.durations[T.t]-.25)/.42));for(let $=-2;$<=2;$++)R($*.166,.044+.074*J,.334,.011,.148*J,.012,14343896);for(let $=0;$<J;$++){R(0,.166+$*.148,.334,.69,.012,.049,15386505);for(let G of[-1,1])R(G*.166,.102+$*.148,.338,.36,.009,.009,g,($%2?-1:1)*G*.41)}}else{for(let $=-3;$<=3;$++)R($*.087,.058,0,.009,.009,.55,p),R(0,.069,$*.087,.55,.009,.009,p);R(-.09,.117,.07,.238,.08,.158,f),R(-.115,.19,.07,.123,.086,.138,v);for(let $ of[-1,1])R(-.09,.067,.07+$*.072,.276,.066,.048,v);let J=.68+.3*Math.sin(C*1.75);R(.103*Math.cos(J)+.02,.15+.103*Math.sin(J),.07,.227,.037,.026,f,J),R(.02+.21*Math.cos(J),.06+.21*Math.sin(J),.07,.028,.208,.025,f,-.1),R(.044+.21*Math.cos(J),.052+.21*Math.sin(J),.07,.078,.057,.081,p)}let P=-.38,O=-.352;for(let J of[-1,1])R(P+.032*J,.522,O,.017,1.014,.055,f);for(let J=0;J<12;J++)R(P,.078+.077*J,O+.024,.103,.013,.014,f,J%2?.905:-.905);R(P,1.015,O,.136,.082,.098,v);let N=.79+.49*Math.sin(C*.55),B=Math.cos(N),k=Math.sin(N),W=(J,$,G,H,q,oe,ce=0)=>R(P+B*J,$,O+k*J,G,H,q,oe,ce,-N);W(.281,1.067,1.012,.032,.059,f),W(.275,1.123,.987,.014,.019,f);for(let J=0;J<14;J++)W(-.186+J*.071,1.095,.092,.012,.026,f,J%2?.66:-.66);W(-.16,1.01,.124,.1,.112,p),W(.072,1.017,.098,.078,.108,g);let Y=.486+.153*Math.sin(C*.74),Q=.103+(.5+.5*Math.sin(C*1.27))*(E?.206:.577);W(Y,1.044,.074,.034,.058,v),W(Y,1.028-Q*.5,.008,Q,.008,v),W(Y,1.02-Q,.024,.043,.024,f),W(Y,.98-Q,.134,.044,.09,10642745)}R(0,.138,.461,.787,.049,.024,v);let U=.757*Math.max(.012,M/City.durations[T.t]);R(-.38+U/2,.138,.477,U,.03,.011,S?f:13912634)}c.count=l,c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}}return m}function Tp({shape:s,block:e,pole:t,tree:n,shadow:i,heightMap:r,key:o,mobile:a}){function f(m,h,_,y=.46){e(m,h,_,y+.029,.023,.272,7174008);for(let x=0;x<4;x++)s("glass",m+y*(x-1.5)/4,h+.028,_,y*.232,.017,.259,1651793,-.1);for(let x of[-1,1])e(m+y*.4*x,h-.036,_,.018,.087,.168,7174008)}function p(m,h){let{x:_,y,t:x,v:w,l:T}=m,A=r.get(o(_,y));if(x==="home"&&T===1&&w%3!==0){let E=.34+w%2*.147;for(let S of[-1,1])e(_+S*.34,E+.029,y,.016,.024,.637,4805464),t(_+S*.335,E*.5+.035,y-.286,.012,E,4805464);e(_-.373,.087,y-.121,.102,.109,.182,12303283);for(let S=0;S<4;S++)e(_-.429,.06+S*.02,y-.121,.012,.006,.133,7174008);if(s("lamp",_+.081,.197,y+.296,.018,.031,.018,16764038),h&&w%2===0)for(let S=-1;S<=1;S++)s("glass",_+.161,E+.164,y+S*.151,.246,.018,.141,1587541,0,0,-.48)}else if(x==="shop"||x==="school"||x==="clinic"||x==="mill"){if(h&&!(x==="clinic"||x==="mill")){f(_+.067,A+(T>1?.279:.175),y+.041,.467);for(let E of[-1,1])t(_+.067+E*.193,A+(T>1?.13:.085),y+.041,.017,T>1?.26:.17,7174008)}if(x==="mill"&&h>=1)for(let E=-1;E<=1;E++)s("glass",_+.242*E,.575,y+.096,.208,.025,.359,2373719,0,0,.19);if(x==="shop")for(let E of[-1,1])e(_+.391,.084,y+E*.233,.076,.091,.118,7824985),s("rock",_+.391,.154,y+E*.233,.121,.115,.136,5863488)}}function g(m,h,_,y,x){if(_!==5&&_!==10)return;let w=_===10,T=(A,E,S,b,M,C,R,U)=>s(A,m+(w?b:E),S,h+(w?E:b),w?R:M,C,w?M:R,U);if(!x&&!a&&City.hash(m,h,12)>.68&&(!y||(m+h)%3!==0)){for(let A=0;A<3;A++){let E=-.155+.041*A;for(let S of[-1,1])T("box",E,.051,.433+S*.025,.005,.064,.005,9477274);T("box",E,.084,.433,.005,.005,.055,9477274)}T("box",.101,.05,.435,.042,.067,.04,3758413),T("box",.101,.085,.435,.046,.008,.044,7507577),T("box",.101,.073,.413,.023,.011,.005,2371638)}if(y){if(!x&&(m+h)%3===0){T("glass",0,.137,.454,.393,.191,.012,5868947);for(let A of[-1,1])T("box",A*.19,.14,.423,.016,.21,.065,7174008);T("box",0,.25,.397,.434,.022,.175,14738396),T("glass",0,.267,.397,.385,.012,.122,1853278),T("box",-.035,.083,.411,.227,.018,.055,11764822),T("box",.31,.103,.399,.053,.126,.052,7174008),T("lamp",.31,.151,.399,.054,.021,.054,6811391)}if(y===3)for(let A of[-1,1]){T("lamp",0,.028,A*.209,.977,.008,.012,6811391);for(let E of[-1,0,1])T("lamp",E*.333,.043,A*.28,.091,.009,.016,6802661)}}}function v(m,h){let{x:_,y,t:x,v:w}=m,T=City.tier(m),A=x==="home",E=h===3,S=(A?[0,4,9,15,21,28]:[0,6,12,17,23,30])[T]+w%3+(E?A?3:5:0),b=[3560807,4417141,2377562,3498082][w%4],M=A?15130579:E?13163225:13025713;s("slab",_,.009,y,.971,.041,.971,11512216),i(_,y,1.33,1.27,.033);for(let O of[-1,1])n(_+O*.379,y+.379,.3),e(_+.361*O,.077,y-.036,.079,.083,.465,5338195);let C=.74,R=.684,U=0,L=.154;for(let O=0;O<S;O++){let N=.117+L*O,B=O===3||O===8||O===14||O===19;B&&(C-=.077,R-=.072,U+=(w%2?1:-1)*.019);let k=_+U;if(s("glass",k,N,y,C,.147,R,b),e(k,N+.071,y,C+.055,.024,R+.053,M),O===0||B){e(k,N-.068,y,C+.144,.029,R+.166,M);for(let W of[-1,1])if(e(k,N-.043,y+W*(R*.5+.042),C+.088,.039,.066,5272382),!a)for(let Y=-1;Y<=1;Y++)s("rock",k+C*.31*Y,N-.015,y+W*(R*.5+.046),.121,.074,.068,6915403)}A&&O%2===1&&e(k,N-.035,y+R/2+.037,C*.841,.036,.046,7575700);for(let W of[-1,1]){e(k+W*(C/2+.007),N,y,.026,.154,R*.2,A?11764822:7174008);for(let Y of[-1,1])e(k+Y*C*.452,N,y+W*R*.5,.023,.154,.025,M),E&&!A&&s("lamp",k+Y*C*.422,N,y+W*(R*.5+.009),.011,.151,.012,6811391);E&&(B||O===S-1)&&(s("lamp",k,N+.051,y+W*(R*.5+.024),C+.039,.015,.009,6811391),s("lamp",k+W*(C*.5+.023),N+.051,y,.012,.015,R+.035,6811391))}}let P=.035+S*L;if(e(_+U,P+.048,y,C*.74,.092,R*.617,7174008),T>=4){let O=T===5?14136430:7528399;for(let N of[.017,.072])s("lamp",_+U,P+N,y,C+.054,.015,R+.04,O);if(T===5)for(let N of[-1,1])e(_+U+N*C*.42,P+.108,y,.025,.21,R*.8,O)}if(E&&!A){for(let O=0;O<3;O++){let N=C*(.67-O*.155);s("glass",_+U,P+.138+O*.106,y,N,.099,N,3498874),e(_+U,P+.191+O*.106,y,N+.025,.018,N+.025,14738396)}t(_+U,P+.535,y,.016,.276,7174008),s("lamp",_+U,P+.679,y,.027,.035,.027,16737864),P+=.67}else f(_+U,P+.154,y,C*.68),P+=.18;r.set(o(_,y),P)}return{upgrade:p,boulevard:g,tower:v}}function wp(s){let e=new kt,t=new tt({color:15856876,roughness:.38,metalness:.37}),n=new tt({color:1523793,metalness:.49,roughness:.18}),i=new _t({color:7599855}),r=(c,l,u,d,f,p,g,v)=>{let m=new rt(c,l);return m.position.set(u,d,f),m.scale.set(p,g,v),e.add(m),m},o=new On(.5,24,12),a=new pi(.093,.017,6,24);r(o,t,0,0,0,.731,.167,.227),r(o,n,.033,.032,0,.644,.138,.215);for(let c of[-1,1]){r(o,t,.042,-.019,.147*c,.231,.036,.332).rotation.y=c*.35;for(let l of[-1,1])r(a,t,l*.19,-.018,.205*c,1,1,1).rotation.x=Math.PI/2,r(a,i,l*.19,-.032,.205*c,.93,.93,.43).rotation.x=Math.PI/2;r(o,t,-.251,.071,.058*c,.115,.169,.021).rotation.z=.51}return s.add(e),e.visible=!1,(c,l)=>{if(e.visible=c===3,!e.visible)return;let u=l*.135+.8;e.position.set(3+6.45*Math.cos(u),4.28+.132*Math.sin(2*u),-1+4.85*Math.sin(u)),e.rotation.set(.082,-Math.atan2(4.85*Math.cos(u),-6.45*Math.sin(u)),.038,"YXZ")}}function Ap({shape:s,block:e,pole:t,shadow:n,tree:i,rnd:r,heightMap:o,key:a}){let{PI:c,sin:l,cos:u,floor:d}=Math;function f(m,h,_){s("slab",m,0,h,.97,.03,.97,7769163);for(let y of[-1,1])e(m,.021,h,1.17,.018,.09,13483679,y*.785);for(let y=0;y<5;y++)i(m+u(y*1.256)*.357,h+l(y*1.256)*.355,.33+r()*.31);if(_===9)t(m,.07,h,.46,.115,13946294),t(m,.13,h,.392,.012,5224125),t(m,.18,h,.068,.18,14338467),t(m,.27,h,.18,.04,14997947);else for(let y of[-1,1])e(m+y*.16,.05,h,.05,.08,.25,11697222)}function p(m,h,_,y,x=!1){let w=4672333,T=12368302,A=14999764,E=(b,M,C,R,U,L,P,O)=>s(P===w?"asphalt":P===T?"slab":"box",m+(O?C:b),M,h+(O?b:C),O?L:R,U,O?R:L,P);s("asphalt",m,-.008,h,.55,.05,.55,w),y||s("slab",m,-.014,h,.99,.03,.99,8621413);let S=_.toString(2).split("1").length-1;for(let b=0;b<4;b++)if(_&1<<b){let M=b<2?1:-1,C=b%2;E(.37*M,.003,0,.27,.028,.55,w,C);for(let R of[-1,1])E(.393*M,.0175,.23*R,.218,.0013,.011,A,C),E(.39*M,.013,.318*R,.22,.052,.085,T,C);if(S>=3){E(.442*M,.0175,M*(C?1:-1)*.123,.021,.0013,.201,A,C);for(let R of[-1,1])E(.34*M,.041,.32*R,.074,.006,.042,14065988,C);for(let R=-3;R<=3;R++)E(.34*M,.0175,R*.057,.074,.0013,.027,A,C)}else{for(let R=0;R<3;R++)E((.085+R*.17)*M,.0175,0,.087,.0013,.009,15123043,C);for(let R of[-1,1])E(.14*M,.0175,R*.23,.278,.0013,.011,A,C),E(.135*M,.015,R*.316,.284,.045,.08,T,C)}}if(!y&&S>=3)for(let b of[-1,1])t(m+b*.303,.125,h+b*.3,.014,.225,4543329),e(m+b*.303,.25,h+b*.3,.04,.089,.038,2305332),e(m+b*.303,.3,h+b*.3,.056,.008,.063,2966083);if(!y&&S<=2){let b=_&2?1:0;if(_===5||_===10)for(let L of[-1,1]){E(0,.04,.344*L,.997,.004,.011,14724163,b),E(0,.034,.28*L,.996,.013,.011,9934738,b),E(-.207,.0175,.257*L,.086,.001,.028,2305587,b);for(let P=0;P<6;P++)E(-.243+P*.014,.018,.257*L,.005,.001,.026,9342344,b)}(m*3+h)%3===0&&t(m+(b?.115:0),.0178,h+(b?0:.115),.036,.0017,2698800);for(let L of[-1,1])E(.081,.037,L*.283,.057,.008,.019,4606025,b);let M=_&2?1:0,C=(m+h)%2===0?1:-1;if(!x)for(let L of[-1,1])i(m+(M?.414:.23*L),h+(M?.23*L:.414),.28+r()*.14);let R=m+(M?-.373:.05*C),U=h+(M?.05*C:-.373);t(R,.182,U,.009,.314,5464420),e(R+(M?.06:0),.343,U+(M?0:.06),M?.145:.021,.013,M?.021:.145,3622483),s("lamp",R+(M?.12:0),.337,U+(M?0:.12),M?.043:.017,.009,M?.017:.043,16771802);for(let L=0;L<3;L++){let P=-.36+.29*L;x||s("rock",m+(M?.422:P),.045,h+(M?P:.427),.138,.09,.134,6583863)}}if(y){for(let b of[-1,1]){let M=_===10?1:0;E(0,.088,b*.333,1,.022,.018,11450292,M);for(let C=0;C<6;C++)E(-.47+C*.167,.067,b*.333,.011,.071,.011,5595237,M)}e(m,-.048,h,_===10?.68:1,.074,_===10?1:.68,6715009),e(m,-.163,h,.135,.26,.47,5400696)}}function g(m){let{x:h,y:_,t:y,v:x,l:w}=m,T=.55;if(s("slab",h,-.003,_,.98,.049,.98,12368560),s("slab",h,.025,_,.84,.014,.84,11053468),n(h,_,1.28,1.23,.034),y!=="wind"&&y!=="light")for(let A of[-1,1])n(h+.282*A,_,.49,.91,.035),n(h,_+.279*A,.91,.49,.035);if(y==="shop"&&x===4&&w===1){for(let A=0;A<3;A++){let E=.774-A*.083,S=.696-A*.048,b=.121+A*.16;s("glass",h-.018*A,b,_-.022*A,E,.15,S,5335156),e(h-.018*A,b+.071,_-.022*A,E+.092,.028,S+.107,14075824);for(let M=-6;M<=6;M++){let C=M*E/13;e(h+C-.018*A,b,_+S*.5+.014-.022*A,.012,.139,.04,10054467),e(h+E*.5+.015-.018*A,b,_+C*.84-.022*A,.039,.14,.012,11764818)}for(let M of[-1,1])e(h+M*.24,b+.096,_+S*.5+.023-.022*A,.14,.034,.047,6388290),e(h+E*.5+.02-.018*A,b+.096,_+M*.223,.052,.034,.174,5269048)}e(h-.136,.543,_-.03,.294,.107,.292,4740186);for(let A=-5;A<=5;A++)e(h+.11+A*.035,.639,_+.07,.015,.021,.32,10647109);for(let A of[-1,1])for(let E of[-1,1])t(h+.11+A*.17,.579,_+.07+E*.147,.014,.113,7625541);T=.65}else if(y==="hall")T=2.73;else if(y==="light"){t(h,.093,_,.428,.127,8947847);for(let A=0;A<36;A++)t(h,.156+A*.034,_,.354-A*.00445,.0346,d(A/9)%2?9714476:15789795);for(let A=0;A<5;A++){let E=A*1.44,S=.167-.02*A;e(h+S*l(E),.316+A*.214,_+S*u(E),.045,.097,.017,3226944,E),e(h+S*l(E),.266+A*.214,_+S*u(E),.061,.012,.034,10657426,E)}t(h,1.375,_,.247,.038,13422020),t(h,1.406,_,.34,.029,4541264),t(h,1.485,_,.17,.143,14921831);for(let A=0;A<16;A++){let E=c*A/8;t(h+.16*l(E),1.455,_+.16*u(E),.006,.085,3422529);let S=E+c/16;e(h+.16*l(S),1.498,_+.16*u(S),.067,.009,.009,3422529,S),A%2===0&&t(h+.087*l(E),1.505,_+.087*u(E),.014,.171,2568249)}t(h,1.586,_,.23,.029,3554885),s("pine",h,1.637,_,.254,.096,.254,9515287),t(h,1.719,_,.012,.116,4736840),e(h,.133,_+.168,.09,.167,.029,4341556),e(h,.058,_+.23,.118,.049,.134,11645353),s("brick",h-.29,.125,_-.203,.243,.213,.286,14602166);for(let A of[-1,1])s("roof",h-.29+A*.067,.266,_-.203,.166,.023,.332,10176821,0,0,-A*.43);s("glass",h-.29,.129,_-.054,.14,.082,.008,3626344),T=1.77}else if(y==="wind")t(h,.04,_,.32,.07,15264216),t(h,.745,_,.055,1.46,15461855),e(h,1.467,_,.115,.096,.213,15002600),T=1.54;else if(y==="mill"){s("brick",h,.26,_,.76,.46,.7,7890263);for(let A=-2;A<=2;A++)e(h+A*.135,.244,_+.357,.008,.384,.023,10132372),s("glass",h+.384,.31,_+A*.115,.018,.145,.099,4216671);for(let A=-1;A<=1;A++)s("roof",h+A*.244,.525,_,.256,.054,.74,11580852,0,0,.19),e(h+A*.244,.236,_+.36,.189,.254,.025,4477274);for(let A=0;A<2;A++)for(let E=0;E<5;E++)t(h+A*.18-.27,.596+E*.12,_-.237,.095,.12,E%2?12605506:15129534);T=1.12}else if(y==="home"&&w===1&&x%3!==0){let A=[15853519,13808018,15130313,15920607][x%4],E=[5796742,10050882,5465202,12280898,12417094][x%5],S=.34+x%2*.147;s(x%2?"brick":"box",h,S*.5+.03,_,.586,S,.54,A),e(h,.065,_,.605,.072,.555,9471609);for(let b=0;b<6;b++)e(h,S+.039+b*.023,_,.555-b*.091,.026,.536,A);e(h,S+.215,_,.037,.044,.667,E),e(h,.266,_+.323,.205,.028,.148,5523777),e(h,.057,_+.328,.231,.043,.104,10787980);for(let b of[-1,1]){s("roof",h+b*.168,S+.116,_,.386,.057,.645,E,0,0,-b*.48),e(h+b*.299,.244,_,.024,.14,.353,14933196);for(let M=-1;M<=1;M++)s("glass",h+b*.308,.244,_+M*.119,.018,.119,.098,3098703);e(h+b*.319,S+.047,_,.03,.036,.644,5133136);for(let M=0;M<=x%2;M++)e(h+b*.172,.21+M*.16,_+.28,.172,.112,.023,15591390),s("glass",h+b*.172,.21+M*.16,_+.294,.148,.088,.018,3098447),e(h+b*.172,.21+M*.16,_+.305,.01,.091,.01,14933972),e(h+b*.172,.155+M*.16,_+.299,.175,.016,.04,13289145);e(h+b*.315,.2,_+.24,.014,.336,.014,6185053)}e(h,.142,_+.275,.102,.211,.02,9002048),s("brick",h-.15,S+.176,_-.12,.07,.262,.087,11902856),e(h-.15,S+.306,_-.12,.085,.021,.101,5657682),e(h+.017,.142,_+.29,.04,.1,.006,5718062),e(h,.195,_+.294,.057,.044,.008,7897468),e(h,.045,_+.339,.12,.025,.224,13287335),T=S+.23;for(let b of[-1,1])e(h+.249*b,.077,_+.417,.298,.081,.042,7898429),e(h+.285*b,.19,_+.288,.018,.3,.016,16313560);if(x%2){s("glass",h+.18,S+.154,_-.02,.204,.023,.335,1587012,0,0,-.48);for(let b=-2;b<=2;b++)s("box",h+.184,S+.168,_-.02+b*.079,.201,.004,.005,10332327,0,0,-.48)}for(let b=-3;b<=3;b++)e(h+b*.076,.086,_-.409,.071,.09,.037,7430726)}else{let A=y==="home",E=y==="clinic",S=y==="school",b=w===3?16:w===2?8+x%4:E||S?4:A?3:2+x%3,M=w===3?.62:.63+x%3*.06,C=.596+x%2*.112,R=[13156790,14934485,14337970,7898249,10387564,12041665][x%6],U=A||x%3===0,L=E?12602946:S?14129220:x%2?10780760:6584193;for(let P=0;P<b;P++){let O=.127+P*.161;if((P===5||P===10)&&(M-=.055,C-=.055),!U&&w>1)for(let N=-4;N<=4;N++)e(h+N*M*.116,O,_+C*.5+.007,.006,.163,.019,8819605),e(h+M*.5+.007,O,_+N*C*.116,.019,.163,.006,9018276);if(A&&w>1){e(h-.126,O,_+C*.511,.069,.162,.063,12098433);for(let N=-3;N<=3;N++)e(h+.061+N*.061,O-.018,_+C*.5+.074,.005,.068,.007,3491142);e(h+.061,O+.014,_+C*.5+.074,.386,.009,.01,4741988),e(h+.061,O-.056,_+C*.5+.04,.393,.019,.096,12893352)}if(P===0&&e(h,.046,_,M+.061,.032,C+.071,6841436),U&&P>0&&P%2===1)for(let N of[-1,1]){e(h+N*M*.518,O-.013,_,.052,.024,C*.86,11646900),e(h+N*M*.569,O+.021,_,.008,.012,C*.86,2701111);for(let B=-2;B<=2;B++)e(h+N*M*.57,O,_+C*B*.197,.008,.047,.008,4737863)}s("glass",h,O,_,M,.17,C,[3560801,4613748,2506061,4812154][(x+P%3)%4]),e(h,O+.068,_,M+(U?.045:.014),U?.042:.018,C+(U?.045:.014),P===1?L:R);for(let N of[-1,1])U?(e(h+N*M*.414,O,_-C*.5,.073,.163,.026,R),e(h-M*.5,O,_+N*C*.353,.021,.163,.115,R)):(e(h+N*M*.423,O,_+C*.497,.027,.164,.034,4410188),e(h+M*.497,O,_+N*C*.438,.03,.164,.032,4804690));for(let N=-2;N<=2;N++)e(h+N*M*.228,O,_+C/2,.016,.139,.032,N%2===0?R:L),e(h+M/2,O,_+N*C*.228,.025,.143,.016,R);P%2===1&&b>=4&&U&&(e(h,O-.025,_+C/2+.038,M*.91,.024,.087,15394517),e(h,O+.014,_+C/2+.074,M*.91,.014,.021,5925738)),P%3===1&&U&&(e(h-.052,O+.092,_+C*.55,M*.77,.03,.07,5862473),e(h+M*.52,O+.093,_-.06,.068,.039,C*.65,6718024))}T=.032+b*.161,e(h,T,_,M*.91,.046,C*.88,9345176),e(h-.093,T+.053,_-.078,.245,.093,.19,R);for(let P=0;P<3;P++)e(h+.13,T+.047,_+P*.091-.11,.116,.054,.073,13817546);for(let P of[-1,1])e(h+P*M*.476,T+.035,_,.024,.074,C,13947848),e(h,T+.035,_+P*C*.476,M,.074,.024,14868434);for(let P=0;P<3;P++)t(h+.142,T+.084,_+P*.091-.11,.054,.014,4607310),e(h-.08,T+.069,_+.16+P*.028,.19,.012,.013,6844525);if(w===3){for(let P=0;P<4;P++)e(h-.04,T+.155,_+.184-P*.12,.446,.029,.056,4740962),e(h-.04,T+.127,_+.184-P*.12,.406,.018,.033,9872294);for(let P of[-1,1])e(h+P*.196,T+.084,_-.034,.012,.153,.435,13817546)}if(w>1&&t(h-.12,T+.2,_-.092,.012,.32,5397080),!A){for(let P=-1;P<=1;P++)e(h+P*.108,.118,_+C*.5+.029,.012,.16,.03,4206372);e(h,.037,_+C*.5+.052,.438,.047,.136,8879987)}if(E&&(e(h,T+.169,_,.232,.059,.045,14627872),e(h,T+.169,_,.064,.222,.045,14627872)),b<5)for(let P=-3;P<=3;P++)s("box",h+P*.074,.21,_+C*.5+.045,.075,.02,.102,P%2?16181964:L,.29)}if(!["light","hall","mill"].includes(y)){for(let A of[-1,1])i(h+.384*A,_+.349,.22+r()*.23);e(h-.4,.08,_-.095,.076,.098,.42,6323513)}o.set(a(h,_),T)}function v(m,h){for(let _ of[-1,1]){for(let y=0;y<17;y++)e(m+.028+y*.047,-.069,h+_*.267,.045,.023,.132,y%3?11041111:10250051);for(let y=0;y<5;y++)t(m+.058+y*.184,-.144,h+_*.31,.022,.227,5199184),t(m+.058+y*.184,-.029,h+_*.31,.024,.013,14735034)}e(m-.148,-.031,h,.324,.04,.157,9663323);for(let _=-8;_<=8;_++)e(m+.035,-.066,h+_*.04,.147,.035,.039,9791305)}return{road:p,garden:f,building:g,wharf:v}}var Ep=globalThis.maruAssets31["assets/Facade27-e71705c93655.webp"];var Cp=globalThis.maruAssets31["assets/Basin26-3244aa50bbe5.webp"];var Rp=globalThis.maruAssets31["assets/Masonry-3942e8f34608.webp"];var Ip=globalThis.maruAssets31["assets/Aggregate-3ffc06ab4e89.webp"];var Pp=globalThis.maruAssets31["assets/Roughcast-ef7ec169b506.webp"];var Qc=class extends rt{constructor(e,t={}){super(e),this.isWater=!0;let n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,l=t.waterNormals!==void 0?t.waterNormals:null,u=t.sunDirection!==void 0?t.sunDirection:new z(.70707,.70707,0),d=new _e(t.sunColor!==void 0?t.sunColor:16777215),f=new _e(t.waterColor!==void 0?t.waterColor:8355711),p=t.eye!==void 0?t.eye:new z(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,v=t.side!==void 0?t.side:Nn,m=t.fog!==void 0?t.fog:!1,h=new fn,_=new z,y=new z,x=new z,w=new et,T=new z(0,0,-1),A=new ut,E=new z,S=new z,b=new ut,M=new et,C=new zt,R=new dn(i,r),U={name:"MirrorShader",uniforms:Zs.merge([we.fog,we.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new et},sunColor:{value:new _e(8355711)},sunDirection:{value:new z(.70707,.70707,0)},eye:{value:new z},waterColor:{value:new _e(5592405)}}]),vertexShader:`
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
				}`},L=new Wt({name:U.name,uniforms:Zs.clone(U.uniforms),vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,lights:!0,side:v,fog:m});L.uniforms.mirrorSampler.value=R.texture,L.uniforms.textureMatrix.value=M,L.uniforms.alpha.value=a,L.uniforms.time.value=c,L.uniforms.normalSampler.value=l,L.uniforms.sunColor.value=d,L.uniforms.waterColor.value=f,L.uniforms.sunDirection.value=u,L.uniforms.distortionScale.value=g,L.uniforms.eye.value=p,n.material=L,n.onBeforeRender=function(P,O,N){if(y.setFromMatrixPosition(n.matrixWorld),x.setFromMatrixPosition(N.matrixWorld),w.extractRotation(n.matrixWorld),_.set(0,0,1),_.applyMatrix4(w),E.subVectors(y,x),E.dot(_)>0)return;E.reflect(_).negate(),E.add(y),w.extractRotation(N.matrixWorld),T.set(0,0,-1),T.applyMatrix4(w),T.add(x),S.subVectors(y,T),S.reflect(_).negate(),S.add(y),C.position.copy(E),C.up.set(0,1,0),C.up.applyMatrix4(w),C.up.reflect(_),C.lookAt(S),C.far=N.far,C.updateMatrixWorld(),C.projectionMatrix.copy(N.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),h.setFromNormalAndCoplanarPoint(_,y),h.applyMatrix4(C.matrixWorldInverse),A.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=C.projectionMatrix;b.x=(Math.sign(A.x)+B.elements[8])/B.elements[0],b.y=(Math.sign(A.y)+B.elements[9])/B.elements[5],b.z=-1,b.w=(1+B.elements[10])/B.elements[14],A.multiplyScalar(2/A.dot(b)),B.elements[2]=A.x,B.elements[6]=A.y,B.elements[10]=A.z+1-o,B.elements[14]=A.w,p.setFromMatrixPosition(N.matrixWorld);let k=P.getRenderTarget(),W=P.xr.enabled,Y=P.shadowMap.autoUpdate;n.visible=!1,P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(R),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(O,C),n.visible=!0,P.xr.enabled=W,P.shadowMap.autoUpdate=Y,P.setRenderTarget(k);let Q=N.viewport;Q!==void 0&&P.state.viewport(Q)}}};var{PI:Hr,sin:el,cos:vh,floor:Lp,abs:Mb,min:Dp,max:Up,pow:_v}=Math;function Np(s){let e=s;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function tl(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Sh(s,e=!0,t=!1){let n=new bn(s.canvas);return e&&(n.colorSpace=Et),t&&(n.wrapT=n.wrapS=vn),n.anisotropy=4,n}var Mh=Np(62513),vv=Float32Array.from({length:65536},()=>Mh()),bh=s=>s*s*(3-2*s),yh=(s,e,t)=>s+(e-s)*t;function Th(s,e,t){let n=Lp(s),i=Lp(e),r=bh(s-n),o=bh(e-i),a=(c,l)=>vv[((l&t-1)<<8)+(c&t-1)];return yh(yh(a(n,i),a(n+1,i),r),yh(a(n,i+1),a(n+1,i+1),r),o)}function yv(){let e=new Uint8Array(589824);for(let n=0;n<384;n++)for(let i=0;i<384;i++){let r=i/384,o=n/384,a=4*(n*384+i),c=l=>Th(r*l,o*l,l);e[a]=255*(.32*c(4)+.22*c(8)+.22*c(16)+.14*c(32)+.1*c(128)),e[a+1]=255*(.4*c(32)+.23*c(64)+.37*Mh()),e[a+2]=Mh()*255,e[a+3]=255}let t=new di(e,384,384);return t.wrapS=t.wrapT=vn,t.magFilter=qt,t.minFilter=Bn,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Fp(s){let e={value:0},t={value:0},n=Array.from({length:9},()=>({value:null}));function i(E){n.forEach((S,b)=>S.value=E[b]),t.value=1}function r(E){if(typeof Image>"u")return{value:null};let S=new Hs().load(E);return S.wrapS=S.wrapT=vn,S.flipY=!1,S.anisotropy=4,{value:S}}let o=r(Cp),a=r(Ep),c=r(Rp),l=r(Ip),u=r(Pp),d=yv(),f={value:0},p={value:0};function g(E,S,b,M){let C=new tt({roughness:S,metalness:b}),R=E==="brick11",U=E==="tarmac11",L=E==="glazing22",P=E==="earth11",O=E==="granite11",N=R?c:U||P||O?l:u,B=R?"4.9":U?"2.3":P?".59":"1.86",k=E==="stoneSlabs11"||E==="deck26",W=R?6:U?0:k?3:-1,Y=R?"1.18":U?".94":P||O?"1.25":".39";return C.customProgramCacheKey=()=>E,C.onBeforeCompile=Q=>{W>=0&&Object.assign(Q.uniforms,{scanReady:t,scanColor:n[W],scanNormal:n[W+1],scanPack:n[W+2]}),Q.uniforms.facade27=a,Q.uniforms.basin26=o,Q.uniforms.microField=N,Q.uniforms.clock25=e,Q.uniforms.climate=s,Q.uniforms.maruGrain={value:d},Q.uniforms.maruEvening=p,Q.uniforms.maruWet=f,Q.vertexShader=`varying vec3 maruPos; varying vec3 maruFace; varying vec2 maruUV; varying vec3 local27;varying vec2 parcel27;
`+Q.vertexShader.replace("#include <project_vertex>",`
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
       #include <project_vertex>`),Q.fragmentShader=(W>=0?`uniform sampler2D scanColor,scanNormal,scanPack; uniform float scanReady;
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
     `+Q.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       vec2 pMaru=abs(maruFace.y)>.55?maruPos.xz:vec2(abs(maruFace.x)>.6?maruPos.z:maruPos.x,maruPos.y);
       vec3 fibre=texture2D(maruGrain,pMaru*.74).rgb-.5;
       vec3 broad=texture2D(maruGrain,pMaru*.115).rgb-.5;
       vec3 micro25=texture2D(microField,pMaru*`+B+`).rgb-vec3(.50196);
       float cover25=texture2D(maruGrain,(maruPos.xz+vec2(-.071,.037)*clock25)*.009).r;
       float fade25=smoothstep(.05,1.4,maruPos.y);
       diffuseColor.rgb*=mix(.81,1.065,smoothstep(.36,.62,cover25));
       `+(L?"":`
       diffuseColor.rgb*=clamp(vec3(1.)+micro25.b*vec3(.86,.84,.79),vec3(.51),vec3(1.64));
       diffuseColor.rgb*=1.-.12*(1.-fade25)*(1.-abs(maruFace.y));
       `)+`
       `+M+(W<0?"":`
         vec2 tile29=pMaru*${R?"10.0":k?"6.9444":"4.63"};
         float weight29=scanReady*(1.-smoothstep(4.,17.,distance(maruPos,cameraPosition)));
         vec3 pigment29=texture2D(scanColor,tile29).rgb;
         vec3 finish29=texture2D(scanPack,tile29).rgb;
         vec2 relief29=texture2D(scanNormal,tile29).rg*2.-1.;
         vec3 paint29=${R?"pigment29*vec3(.85,.78,.71)+diffuseColor.rgb*.28":k?"diffuseColor.rgb*(.59+pigment29*1.33)+pigment29*.16":"diffuseColor.rgb*(.35+pigment29*1.64)+pigment29*.12*(1.-.64*maruWet)"};
         diffuseColor.rgb=mix(diffuseColor.rgb,paint29*(.62+.38*finish29.r),weight29*${k?".69":".84"});
       `)+(E==="glazing22"||E==="tarmac11"?"":`
       float accumulation=climate.w*smoothstep(.45,.86,maruFace.y)*smoothstep(-.49,.18,fibre.r+.31*broad.r);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.83,.87)+fibre.g*.13,accumulation*.93);
     `)),L||(Q.fragmentShader=Q.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       ${W<0?"":"roughnessFactor=mix(roughnessFactor,finish29.g,weight29*.68*(1.-.87*maruWet));"}
       roughnessFactor=clamp(roughnessFactor+.25*micro25.b+.115*broad.g-.12*maruWet*smoothstep(.12,.39,broad.r),.085,1.);
     `).replace("#include <normal_fragment_maps>",`
       #include <normal_fragment_maps>
       vec2 dSlope=micro25.rg*`+Y+`;
       ${W<0?"":"dSlope=mix(dSlope,relief29*.62,weight29*.78);"}
       vec3 tangentOffset=abs(maruFace.y)>.55?vec3(dSlope.x,0.,dSlope.y):abs(maruFace.x)>.6?vec3(0.,dSlope.y,dSlope.x):vec3(dSlope.x,dSlope.y,0.);
       normal=normalize(normal+mat3(viewMatrix)*tangentOffset);
     `))},C}let v=g("earth11",.96,0,`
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
 `),h=g("brick11",.94,0,`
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
 `),y=g("deck26",.93,.018,`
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
 `),T=g("glazing22",.15,.39,`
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
    diffuseColor.rgb*=mix(vec3(.61,.73,.84),vec3(.34,.41,.49),maruEvening);
    diffuseColor.rgb*=1.-.5*lintel-.18*curtain;
 `),A=g("granite11",.9,0,`
    diffuseColor.rgb*=max(.25,.86+fibre.r*.8+fibre.g*.46+fibre.b*.19+maruFace.y*.16);
    diffuseColor.rgb*=.49+.51*smoothstep(-.145,-.03,maruPos.y);
 `);return{applyScans:i,facade:a,wet:f,stone:m,rock:A,earth:v,deck:y,roof:_,glass:T,asphalt:w,pavement:x,brick:h,grain:d,evening:p,clock:e}}function Mv(s,e){let t=tl(384),n=Np(e),i=384;function r(c,l,u,d,f,p){t.lineWidth=f,t.strokeStyle=p,t.beginPath(),t.moveTo(c,l),t.lineTo(u,d),t.stroke()}function o(c,l,u,d,f,p){for(let g=0;g<p;g++){let v=n()*Hr*2,m=Math.sqrt(n()),h=c+u*vh(v)*m,_=l+d*el(v)*m,y=(n()-.5)*49,x=f+y-42*el(v)*m,w=(.8+n()**2*3.7)*(s?.81:1);t.fillStyle="rgb("+[x*.91,x,x*.72].map(Math.round).join(",")+")",t.beginPath(),t.ellipse(h,_,w,w*(.58+n()*.45),v,0,Hr*2),t.fill()}}function a(c,l,u,d,f,p){let g=c+el(u)*d,v=l-vh(u)*d;if(r(c,l,g,v,f,"#614b37"),p===0){o(g,v,13+n()*8,9+n()*8,120+64*(1-v/i),62),o(g-2,v-5,12,8,165+n()*60,24);return}for(let m=-1;m<=1;m++)a(g,v,u*.82+m*.89+(n()-.5)*.51,d*(.52+n()*.22),f*.59,p-1)}if(s){r(192,383,189,24,5,"#5c4836");for(let c=0;c<34;c++){let l=324-c*9.1;for(let u of[-1,1]){let d=(.19+.81*(1-c/34))*(98+n()*75),f=(n()-.32)*46;r(192,l,192+u*d,l+f,2,"#574935");for(let p=0;p<14;p++){let g=p/14;o(192+g*d*u,l+f*g-n()*14,17,8+n()*10,105+c*1.2+37*g+n()*51,43)}}}}else{r(192,382,190,211,10,"#5f4934");for(let c=-4;c<=4;c++)a(191,239+n()*30,c*.277,61+n()*31,5,3);for(let c=0;c<41;c++){let l=Hr*2*n(),u=Math.sqrt(n()),d=192+vh(l)*u*133,f=144+el(l)*u*76;o(d,f,21+n()*22,14+n()*24,183-54*Math.sin(l)*u,176)}}return Sh(t)}function Op(s,e){function t(o,a){let c=Mv(o,a),l=new tt({map:c,roughness:.96,alphaTest:.36,side:Ct,shadowSide:Ct});return l.onBeforeCompile=u=>{u.uniforms.bayWind=s,u.uniforms.climate=e,u.vertexShader=`varying float species; uniform vec2 bayWind;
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
      normal*=faceDirection;`)},[new Vt(1,1),l]}let n=tl(96),i=n.createRadialGradient(48,48,0,48,48,48);i.addColorStop(0,"rgba(9,17,19,.77)"),i.addColorStop(.46,"rgba(14,24,28,.41)"),i.addColorStop(1,"rgba(23,28,23,0)"),n.fillStyle=i,n.fillRect(0,0,96,96);let r=new _t({transparent:!0,map:Sh(n),depthWrite:!1,toneMapped:!1});return{oak:t(!1,6821),elm:t(!1,233),fir:t(!0,113),ao:[new Vt(1,1),r]}}function Bp(s=!1){let e=new yo(.5,s?1:2),t=e.attributes.position;for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i),a=t.getZ(i),c=.73+.46*Th((r+o)*4,a*5,16);t.setXYZ(i,r*c+.083*o,Math.min(o*c,.356),a*c+.12*r)}e.computeVertexNormals();let n=e.attributes.normal;for(let i=0;i<t.count;i++){let r=new z().fromBufferAttribute(n,i),o=new z().fromBufferAttribute(t,i).normalize();r.lerp(o,.69).normalize(),n.setXYZ(i,r.x,r.y,r.z)}return e}function zp(s){let e=new _e,t=new _e,n=tl(768,384),i=n.createImageData(768,384),r=[],o=new _e(2570547),a=new _e(16769960),c=new _e,l=new _e;function u(d){let f=+!!d;if(s.environmentIntensity=d?.25:.45,s.backgroundIntensity=d?1:1.09,r[f]){s.background=s.environment=r[f];return}e.set(d?16032108:13229289),t.set(d?4215931:4685490),l.set(d?16764568:16251644);for(let v=0;v<384;v++)for(let m=0;m<768;m++){let h=4*(v*768+m),_=m/768,y=(192-v)/192,x=T=>Th(_*T,(y*.28+.21)*T,128),w=bh(Dp(1,Up(0,(x(16)*.53+x(32)*.22+x(64)*.16+x(128)*.09-.48)*5.2)));if(c.copy(e).lerp(t,_v(Up(0,y),.63)).lerp(l,w*.76),y<0&&c.lerp(o,Dp(1,-y*8)),d&&y>0){let T=Math.hypot((_-.157)*Hr*2,(y-.08)*Hr*.5);c.lerp(a,Math.exp(-T*6.1)*.86),c.lerp(new _e(1,1,.95),Math.exp(-T*T*1650))}c.convertLinearToSRGB(),i.data[h]=255*c.r,i.data[h+1]=255*c.g,i.data[h+2]=255*c.b,i.data[h+3]=255}n.putImageData(i,0,0);let p=tl(768,384);p.drawImage(n.canvas,0,0);let g=r[f]=Sh(p);g.mapping=ds,s.background=s.environment=g}return u(!1),u}function kp({mobile:s,coast:e,grain:t}){let i=new Uint8Array(147456);for(let g=0;g<384;g++)for(let v=0;v<384;v++)i[g*384+v]=Math.round(255*e((v+.5)/384*42-21,(g+.5)/384*42-21));let r=new di(i,384,384,Dr);r.minFilter=r.magFilter=qt,r.needsUpdate=!0;let o=new Qc(new Vt(140,140),{textureWidth:s?384:896,textureHeight:s?256:512,waterNormals:t,waterColor:1725537,sunColor:16772297,distortionScale:1,fog:!0});o.rotation.x=-Hr/2,o.position.y=-.154,o.receiveShadow=!0;let a=o.material,c=a.uniforms;c.shore={value:r},c.twilight={value:0},c.darkness={value:0},a.fragmentShader=`uniform sampler2D shore; uniform float twilight,darkness;
`+a.fragmentShader;let l=a.fragmentShader.indexOf("vec4 noise = getNoise("),u=a.fragmentShader.indexOf("gl_FragColor = vec4( outgoingLight",l);if(l<0||u<l)throw Error("Water shader dependency changed");a.fragmentShader=a.fragmentShader.slice(0,l)+`
 vec2 p=worldPosition.xz;
 vec2 flow=vec2(.021,-.043)*time;
 vec3 n0=texture2D(normalSampler,p*vec2(.092,.223)+flow*.39).rgb-.5;
 vec3 n1=texture2D(normalSampler,p*vec2(.34,.56)-flow*.49+n0.xy*.029).rgb-.5;
 vec3 n2=texture2D(normalSampler,(p.yx*.61-vec2(.017,.032)*time)+n1.xy*.018).rgb-.5;
 vec2 wave=n0.rg*.53+n1.rg*.42+n2.gr*.19;
 float ripple27=sin(p.y*26.5+p.x*4.8+n0.x*4.+time*3.28);
 float riffle27=sin(p.x*61.-p.y*29.+n1.y*6.-time*4.15);
 wave+=vec2(.092*ripple27-.046*riffle27,.087*riffle27+.084*ripple27);
 wave+=vec2(.047*sin(3.17*time-.92*p.x-1.13*p.y),.086*sin(2.57*time+.72*p.x-1.65*p.y));
 vec3 N=normalize(vec3(wave.x*.44,1.,wave.y*.72));
 vec3 V=normalize(eye-worldPosition.xyz);
 float fresnel=.116+.815*pow(1.-clamp(dot(N,V),0.,1.),3.4);
 vec2 uv=mirrorCoord.xy/mirrorCoord.w;
 vec3 refl=texture2D(mirrorSampler,clamp(uv+wave*.021,vec2(.004),vec2(.996))).rgb;
 float wet=texture2D(shore,p/42.+.5).r;
 float shallows=smoothstep(.01,.48,wet+n0.r*.13);
 float froth=smoothstep(.276,.48,wet+wave.y*.27+n1.g*.12);
 float glitter=pow(max(0.,dot(reflect(-sunDirection,N),V)),255.);
 float shadow=mix(.26,1.,getShadowMask());
 vec3 deep=mix(vec3(.014,.082,.106),vec3(.029,.070,.091),twilight);
 vec3 scatter=mix(deep,vec3(.103,.309,.267),shallows)*(.89+n0.r*.33+n1.r*.35);
 scatter*=mix(vec3(1.),vec3(.064,.121,.19),darkness);
 vec3 outgoingLight=mix(scatter*shadow,refl,min(.94,fresnel+.22*darkness));
 float cap27=smoothstep(.48,.62,wave.y+.21*n1.r)*smoothstep(.08,.28,V.y);
 outgoingLight+=sunColor*shadow*(glitter*2.38+.12*cap27);
 outgoingLight+=vec3(.025,.033,.039)*shadow*(1.-darkness)*(.6+.4*ripple27)*smoothstep(-.12,.19,n0.g);
 outgoingLight+=vec3(.67,.85,.87)*froth*(.54+n2.g)*shadow*(1.-darkness*.92);
 `+a.fragmentShader.slice(u);let d=o.onBeforeRender,f=!0,p=-1;return o.onBeforeRender=function(...g){!f&&Math.abs(p-c.time.value)<(s?.48:.24)||(p=c.time.value,f=!1,d.apply(this,g))},{mesh:o,step(g,v,m,h){c.time.value=g,c.twilight.value=v.warm,c.darkness.value=v.dark,c.sunDirection.value.copy(m.position).sub(m.target.position).normalize(),c.sunColor.value.copy(m.color).multiplyScalar(.08+.92*m.intensity/3.2),f=f||h}}}var Vp=globalThis.maruAssets31["assets/Beacon-d3c9e7b4a219.glb"];var Hp=globalThis.maruAssets31["assets/TideArch-4a62ac469341.glb"];function Gp(s,e,t,n){let{sin:i,cos:r,atan2:o,hypot:a,PI:c}=Math,{clamp:l,key:u}=City,d=new Set,f=s.position.clone(),p=s.position.clone().set(0,0,0),g=p.clone(),v=!1,m=0,h=0,_=p.clone(),y=0,x=0;function w(Y){v=!!Y&&T===7,p.set(0,0,0),v&&(d.clear(),_.copy(f),y=S,x=b,m=o(f.x-1.55,f.z+.45),h=0)}let T=-1,A,E=0,S=0,b=0,M=0,C=0,R=null,U=1;function L(){s.near=T===9?.002:T===7?.03:T>=5?.006:.065,s.fov=T>=5?l((T>=8?s.aspect<.85?65:42:T===7?52:s.aspect<.85?78:65)/U,25,90):38,s.updateProjectionMatrix()}function P(Y,Q){if(d.clear(),w(!1),T=Y,M=S=C=0,b=.058,R=null,U=1,L(),Y<5)return;if(A=Q.roads,Y>=8){S=-1.13,b=Y===9?-.194:-.263;return}if(Y===7){f.set(5.3,3.75,6.42),S=-.44,b=-.433;return}if(Y===6){let q=1/0;t.cars.forEach((oe,ce)=>{let Ae=Math.hypot(oe.x-2,oe.z-1)+ +(oe.from!==oe.to)*2+Number(oe.brake)*2;Ae<q&&(E=ce,q=Ae)}),b=.011;return}let J=[...A].map(City.xy).sort(([q,oe],[ce,Ae])=>a(q-2,oe-2)-a(ce-2,Ae-2))[0];if(!J)return;let[$,G]=J,H=[3,0,2,1].find(q=>A.has(u($+City.dirs[q][0],G+City.dirs[q][1])))??3;S=[c/2,c,-c/2,0][H],f.set($+r(S)*.288,.112,G+i(S)*.288),b=.084}function O(){t.cars.length&&(E=(E+1)%t.cars.length),M=0,R=null}function N(Y,Q){v&&(Y||Q)&&w(!1),T===6?M=l(M+Y,-1.45,1.45):S+=Y,b=T>=8?l(b+Q,-1.32,-.036):l(b+Q,-1.47,1.32)}function B(Y,Q){Q?(v&&w(!1),d.add(Y)):d.delete(Y)}function k(Y,Q){let J=Math.round(Y),$=Math.round(Q);if(!A.has(u(J,$)))return!1;let G=Y-J,H=Q-$;return(Math.abs(G)<=.35||A.has(u(J+Math.sign(G),$)))&&(Math.abs(H)<=.35||A.has(u(J,$+Math.sign(H))))}function W(Y){if(T<5)return;Y=Math.min(.1,Y);let Q=G=>Number(d.has(G)),J=Q("KeyW")-Q("KeyS"),$=Q("KeyD")-Q("KeyA");if(N((Q("ArrowRight")-Q("ArrowLeft"))*Y*1.32,(Q("ArrowUp")-Q("ArrowDown"))*Y*.92),T>=8){let G=T===9?n.gull:n.boat,H=(T===9?.145:1.065)*(s.aspect<.85?1.21:1),q=-i(S)*H*r(b),oe=r(S)*H*r(b),ce=kn.smoothstep(G.x+q,8.32,9.38),Ae=1-kn.smoothstep(G.z+oe,3.45,5.66),ot=kn.smoothstep(G.x+q,10.47,11.78)*(1-kn.smoothstep(G.z+oe,6.6,8.1)),V=-i(b)*H+(T===9?0:Math.max(ce*Ae,ot)*.95);f.set(q,V,oe).add(G)}else if(T===7&&v){h=Math.min(1,h+Y*.4),m+=Y*.075;let G=h*h*(3-2*h),H=7.92+.97*r(m*2)+(s.aspect<.85?1.64:0),q=4.42+.96*i(m*2-.82);g.set(1.55+H*i(m),q,-.45+H*r(m)),f.copy(_).lerp(g,G);let oe=-m;S=y+G*o(i(oe-y),r(oe-y)),b=x+G*(-o(q-.69,H)-x)}else if(T===6){let G=t.cars[E]??t.cars[0];if(!G)return;let[H,q,oe,ce]=$c(G),Ae=a(oe,ce)||1,ot=o(oe,-ce);R===null&&(R=ot),R+=o(i(ot-R),r(ot-R))*(1-Math.exp(-16*Y)),S=R+M;let V=G.bus?.168:.116;f.set(H+oe/Ae*V,G.bus?.139:.098,q+ce/Ae*V)}else{let G=Y*(T===7?2.36:.192)/Math.max(1,a(J,$)),H=f.x+G*(i(S)*J+r(S)*$),q=f.z+G*(-r(S)*J+i(S)*$);T===7?Y>0&&(g.set((H-f.x)/Y,1.94*(Q("KeyE")-Q("KeyQ")),(q-f.z)/Y),p.lerp(g,1-Math.exp(-Y*7.9)),f.addScaledVector(p,Y),f.set(l(f.x,-20,20),l(f.y,.32,23),l(f.z,-19,19))):(k(H,f.z)&&(f.x=H),k(f.x,q)&&(f.z=q),(J||$)&&(C+=Y*9),f.y=.112+i(C)*.0021)}s.position.copy(f),s.rotation.order="YXZ",s.rotation.set(b,-S,0),T>=8&&s.lookAt(T===9?n.gull:n.boat),s.updateMatrixWorld(),e.set(f.x,0,f.z)}return{select:P,update:W,keyDown:B,driveNext:O,flight:w,get flying(){return v},release:()=>{d.clear(),p.set(0,0,0)},turn:N,scale(Y){U=l(U*Y,.72,2.8),L()},get active(){return T>=5},get current(){return T},get status(){if(T>=8)return T===9?"\uAC08\uB9E4\uAE30 \uCD94\uC801":"\uBCF4\uD2B8 \uCD94\uC801";if(T===6){let Y=t.cars[E]??t.cars[0];return Y?(Y.bus?"\uC2DC\uB0B4\uBC84\uC2A4":E%7===2?"\uD0DD\uC2DC":E%7===4?"\uBC30\uC1A1\uCC28":"\uC2B9\uC6A9\uCC28")+"  \xB7  "+(Y.v<.01?"\uC815\uCC28 \uC911":Math.round(90*Y.v)+" km/h"):""}return T===7?"\uACE0\uB3C4 "+Math.round(f.y*25)+" m":""}}}function Wp(s,e){let t=new Fe,n=!!s.setRenderTarget&&!!s.capabilities.isWebGL2,i=n&&s.extensions.has("EXT_color_buffer_float"),r=null,o={source25:{value:null},depth25:{value:null},pixel25:{value:new Fe},planes25:{value:new Fe},lighting25:{value:new z},film25:{value:0},aerial25:{value:1},amount25:{value:1}},a=new Ns,c=new Vi(-1,1,1,-1,0,1),l=new rt(new Vt(2,2),new Wt({uniforms:o,depthTest:!1,depthWrite:!1,defines:{FAST25:e===1?1:0},vertexShader:`varying vec2 st;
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
      c*=1.-min(.39,occlusion*.063);
      #endif
      c+=halation*(.048+.071*warm+.19*night+.051*wet);
      float l=lum(c);
      float horizon=smoothstep(6.,39.,z)*(1.-smoothstep(110.,176.,z));
      vec3 air=mix(vec3(.49,.61,.72),vec3(.875,.481,.267),warm);
      air=mix(air,vec3(.032,.076,.152),night);
      c=mix(c,air,horizon*(.072+.092*wet+.049*warm)*aerial25);
      vec3 cool=vec3(.946,.994,1.047),gold=vec3(1.027,1.005,.967);
      c*=mix(cool,gold,smoothstep(.04,.65,l));
      c=mix(vec3(lum(c)),c,.934-.008*warm);
      c=mix(c,c*vec3(1.107,1.034,.98),warm*smoothstep(.135,.66,lum(c)));
      c*=mix(1.,.97+.06*smoothstep(.031,.26,lum(c)),1.-night);
      c*=1.055-.29*dot(st-.5,st-.5);
      c+=vec3(.0021,.0028,.0034);
      if(amount25>1.5){
        float haze=smoothstep(2.6,17.,z)*(1.-smoothstep(39.,80.,z));
        c=mix(c,air,haze*(.069+.068*warm));
        c-=halation*(.017+.033*warm+.067*night);
        c*=.945+.061*smoothstep(.085,.57,l);
        c*=mix(vec3(.88,.96,1.02),vec3(1.027,1.,.97),smoothstep(.02,.42,l));
        c=mix(vec3(lum(c)),c,.92);
        c*=1.01-.19*dot(st-.5,st-.5);
      }
      c=max(c,vec3(.0));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
      gl_FragColor.rgb+=grain*.006;
    }`}));a.add(l);function u(d,f,p,g,v,m,h){if(!n||h===0||e===1&&!v&&!m){s.render(d,f);return}s.getDrawingBufferSize(t);let _=[0,115e4,26e5,51e5][e],y=Math.min(1,Math.sqrt(_/(t.x*t.y))),x=Math.max(1,Math.floor(t.x*y)),w=Math.max(1,Math.floor(t.y*y));if(r)(r.width!==x||r.height!==w)&&r.setSize(x,w);else{let T=e===3&&s.capabilities.maxSamples>=4?4:0;r=new dn(x,w,{type:i?jn:zn,samples:T,depthBuffer:!0,depthTexture:new zs(x,w,yi)}),o.source25.value=r.texture,o.depth25.value=r.depthTexture}o.pixel25.value.set(1/x,1/w),o.planes25.value.set(f.near,f.far),o.lighting25.value.set(p.warm,p.lamps,+g),o.aerial25.value=f.position.y>1?1:.38,o.amount25.value=h===3?2:1,o.film25.value=h===3?.31:h===2?1:v||m?.22:0;try{s.setRenderTarget(r),s.render(d,f)}finally{s.setRenderTarget(null)}s.render(a,c)}return u}function Xp(s,e,t){let n=340137,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,{PI:r,sin:o,cos:a,sqrt:c}=Math,l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d");function d(y,x,w,T,A){let E=y+a(w)*T,S=x+o(w)*T;if(u.beginPath(),u.lineWidth=A*.77+.6,u.moveTo(y,x),u.lineTo(E,S),u.strokeStyle="#554332",u.stroke(),A>0)for(let b of[-1,0,1])d(E,S,w+(i()-.5)*.59+b*.86,T*(.62+i()*.27),A-1);else for(let b=0;b<28;b++){let M=i()*r*2,C=c(i())*21,R=102+Math.floor(132*i()+16*a(M)),U=E+C*a(M),L=S+C*o(M);u.beginPath(),u.ellipse(U,L,1.46+i()*3.32,.85+i()*1.98,M,0,r*2),u.fillStyle="rgb("+Math.floor(R*.92)+","+R+","+Math.floor(R*.75)+")",u.fill()}}for(let y=0;y<7;y++)d(128,136,r*2*y/7,25+i()*15,3);for(let y=0;y<26;y++){let x=i()*r*2,w=c(i())*70,T=128+a(x)*w,A=126+o(x)*w;for(let E=0;E<86;E++){let S=r*2*i(),b=c(i())*(11+23*i()),M=99+Math.floor(119*i()+19*a(S));u.fillStyle="rgb("+Math.floor(M*.925)+","+M+","+Math.floor(M*.807)+")",u.beginPath(),u.ellipse(T+a(S)*b,A+o(S)*b,1.3+3.8*i(),1.24+2.3*i(),S,0,r*2),u.fill()}}let f=new bn(l);f.colorSpace=Et,f.anisotropy=4;let p=new tt({map:f,vertexColors:!0,side:Ct,roughness:.91,alphaTest:.32,shadowSide:Ct});p.onBeforeCompile=y=>{y.uniforms.weather25=e,y.uniforms.wind25=s,y.vertexShader=`uniform vec2 wind25;varying float tree25;varying float height25;
`+y.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 place25=instanceMatrix[3].xz;
    tree25=fract(sin(dot(place25,vec2(7.483,35.14)))*5734.33);
    height25=position.y;
    float gust=sin(dot(place25,vec2(.82,.43))+wind25.x*1.52);
    transformed.xz+=position.y*position.y*wind25.y*vec2(.48*gust,.22*sin(gust*3.+wind25.x*1.36));
   `),y.fragmentShader=`uniform vec4 weather25;varying float tree25;varying float height25;
`+y.fragmentShader.replace("#include <color_fragment>",`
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
   `)};function g(y){let x=[],w=[],T=[],A=[],E=[],S=t?32:58;for(let b=0;b<S;b++){let M=2.4*b+.28*i(),C=(b+.5)/S,R=.94+.18*o(4*M+.57)+.15*a(M*2-C),U=c(1-(C*2-1)**2)*(.131+i()*.211)*(y?.78:1.12)*R,L=new z(a(M)*U+.077*(C-.51),.338+C*.614+.039*a(3*M),o(M)*U),P=new z(a(M),C*1.22-.16,o(M)).normalize(),O=(.099+i()*.091)*(t?1.21:1.09),N=new Fn(i()*2.8,i()*r*2,i()*r),B=x.length/3;for(let[k,W]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Y=new z(k*O,W*O*.91,0).applyEuler(N).add(L),Q=P.clone().lerp(new z(Y.x,Y.y-.43,Y.z).normalize(),.55).normalize();x.push(Y.x,Y.y,Y.z),T.push(.5+k*.5,.5+W*.5);let J=.46+C*.51+U*.84+i()*.244;A.push(J*.94,J,J*.86),E.push(Q.x,Q.y,Q.z)}w.push(B,B+1,B+2,B,B+2,B+3)}return v(x,w,T,E,A)}function v(y,x,w,T,A){let E=new xt;E.setIndex(x);for(let[S,b,M]of[["position",y,3],["uv",w,2],["normal",T,3],["color",A,3]])b.length&&E.setAttribute(S,new it(b,M));return T.length||E.computeVertexNormals(),E}function m(){let y=[],x=[];function w(A,E,S,b){let M=E.clone().sub(A).normalize(),C=M.clone().cross(new z(1,0,0)).normalize(),R=M.clone().cross(C),U=y.length/3;for(let[L,P]of[[A,S],[E,b]])for(let O=0;O<5;O++){let N=O*r*.4,B=L.clone().addScaledVector(C,a(N)*P).addScaledVector(R,o(N)*P);y.push(...B.toArray())}for(let L=0;L<5;L++){let P=U+L,O=U+(L+1)%5;x.push(P,O,P+5,O,O+5,P+5)}}let T=z;w(new T(0,-.04,0),new T(.011,.37,0),.024,.014),w(new T(.011,.37,0),new T(-.038,.84,.012),.014,.004);for(let A=0;A<(t?5:9);A++){let E=A*2.4,S=.273+.033*A,b=new T(.006,S,0),M=new T(a(E)*.128,S+.155,o(E)*.128);w(b,M,.01,.005);for(let C of[-1,1])w(M,new T(.254*a(E+.32*C),S+.274,.254*o(E+.32*C)),.006,.0019)}return v(y,x,[],[],[])}function h(){let y=[],x=[],w=[];for(let T=0;T<(t?9:24);T++){let A=i()*6.283,E=.36+i()*.65,S=a(A)*i()*.39,b=o(A)*i()*.39,M=y.length/3,C=o(A)*.034,R=-a(A)*.034;y.push(S-C,0,b-R,S+C,0,b+R,S+.16*a(A),E,b+.16*o(A)),w.push(.24,.31,.19,.29,.36,.25,1.24,1.09,.73),x.push(M,M+1,M+2)}return v(y,x,[],[],w)}let _=new tt({vertexColors:!0,roughness:.93,side:Ct});return _.onBeforeCompile=y=>{y.uniforms.season25=e,y.fragmentShader=`uniform vec4 season25;
`+y.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.251,.053),season25.z*.5);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.78,.82),season25.w*.89);`)},{canopy:[g(!1),p],linden:[g(!0),p],branches:[m(),new tt({roughness:.91})],tuft:[h(),_]}}var qo=globalThis.maruAssets31["assets/Street25-8898dbf6bd79.glb"];function qp(s,e){let t={},n=new ht,i=new _e,r=new tt({roughness:.81}),o=new tt({roughness:.22,metalness:.38,envMapIntensity:1.35}),a=new tt({roughness:.1,metalness:.54,envMapIntensity:1.65}),c=15,l=new Si().parseAsync(qo.buffer.slice(qo.byteOffset,qo.byteOffset+qo.byteLength),"").then(p=>{if(p.scene.traverse(g=>{if(!g.isMesh)return;let v=/^(Saloon|Crossover)/.test(g.name),m=new wt(g.geometry,v?g.name.endsWith("Glazing")?a:o:r,v?120:400);m.count=0,m.frustumCulled=!1,m.receiveShadow=!0,m.instanceMatrix.setUsage(Kn),t[g.name]=m,s.add(m)}),Object.keys(t).length!==c)throw Error("Street asset mismatch");return e(),c});l.catch(p=>console.warn("\uAC70\uB9AC \uC0C1\uC138 \uBAA8\uB378\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694.",p.message));function u(p,g,v,m,h,_,y,x,w,T=0){let A=t[p];!A||A.count>=A.instanceMatrix.count||(n.position.set(g,v,m),n.scale.set(_,y,x),n.rotation.set(0,h,T,"YXZ"),n.updateMatrix(),A.setMatrixAt(A.count,n.matrix),A.setColorAt(A.count++,i.set(w)))}function d(p,g,v,m,h,_,y,x){if(!t.Saloon)return!1;let w=_?"Crossover":"Saloon",T=m/4.7,A=h/1.87;for(let S of["","Roof","Glazing"])u(w+S,p,.017,g,v,T,.04,A,S==="Glazing"?2375244:y);let E=_?.081:.075;for(let S of[-1,1]){x(.131*m,E-.013,S*h*.525,.012,.006,.009,y),x(.131*m,E-.014,S*h*.49,.009,.003,.008,2304306),x(.037*m,E-.026,S*h*.452,m*.51,.002,.002,1647917),x(-.016,E-.01,S*h*.434,.004,.018,.004,1910570),x(0,.054,S*h*.49,m*.67,.0023,.002,10334130),x(.001,.029,S*h*.49,m*.53,.004,.004,2107952);for(let b of[-1,1])x(b*.037-.018,.051,S*h*.498,.009,.0019,.002,13027523),x(b*m*.474,.044,S*.027,.011,.006,.014,b<0?10359830:14412013)}if(x(-.36*m,E-.014,0,.006,.003,.022,11347236),x(.488*m,.036,0,.005,.009,.051,1515811),x(.502*m,.037,0,.002,.005,.019,15132375),_)for(let S of[-1,1])x(-.031,E+.001,S*.024,.071,.003,.003,2766908);return!0}function f(p,g,v,m,h,_,y,x,w,T,A=!1){if(!t.Coat)return!1;let E=h/1.82,S=Math.cos(m),b=-Math.sin(m),M=[13671027,11302741,14858130,12288605][x%4],C=[2173495,4736068,3426145,6185053,7758677][x%5],R=[2235418,3155496,3812126,6312519][x%4],U=A?0:.91,L=A?-.08:T?-.095:-.035,P=(O,N,B,k,W,Y=0,Q=1)=>u(O,p+E*(S*N-b*k),v+E*B,g+E*(b*N+S*k),m,E,E,E*Q,W,Y);P("Coat",0,U,0,y,L,.95+.05*(x%3)),P("Head",-L*.53,U+.54,0,M,-L*.35),P("Hair",-L*.53,U+.54,0,R,-L*.35);for(let O of[-1,1]){let N=O*_,B=A?1.5:.49*N,k=A?.015:B-(T?.73:.5)*Math.max(0,-O*w)-.049,W=.417*Math.sin(B),Y=U-.417*Math.cos(B);P("Thigh",0,U,.087*O,C,B),P("Calf",W,Y,.087*O,C,k),P("Shoe",W+.408*Math.sin(k),Y-.408*Math.cos(k),.087*O,x%3?2303528:15196370,A?0:Math.min(0,k)*.46);let Q=A?.16:-.41*N-.05,J=Q+(A?1.23:T?1.04:.35),$=-L*.51,G=U+.518,H=$+.292*Math.sin(Q),q=G-.292*Math.cos(Q);P("Sleeve",$,G,.196*O,y,Q),P("Forearm",H,q,.196*O,y,J),P("Hand",H+.258*Math.sin(J),q-.258*Math.cos(J),.196*O,M,J)}return!0}return{vehicle:d,person:f,loaded:l,begin(){for(let p of Object.values(t))p.count=0},end(){for(let p of Object.values(t))p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}}var Yo=globalThis.maruAssets31["assets/Haesol26-5785894f60cc.glb"];function Yp({style:s,palette:e,shape:t,shadow:n,tree:i,heightMap:r,key:o,mobile:a,sign:c,ready:l}){let u=new Map,d={};for(let[m,h]of Object.entries({Glass:e.glass,Wall:e.stone,Brick:e.brick,Deck:e.deck})){let _=h.clone();_.vertexColors=!0,_.onBeforeCompile=h.onBeforeCompile,_.customProgramCacheKey=()=>h.customProgramCacheKey()+"-26",d[m]=_}let f=new Si().parseAsync(Yo.buffer.slice(Yo.byteOffset,Yo.byteOffset+Yo.byteLength),"").then(({scene:m})=>{let h={};if(m.traverse(_=>{var T;if(!_.isMesh)return;let y=/^(Maru|Pier|Corner|Villa)(Glass|Wall|Brick|Deck)$/.exec(_.name);if(!y||!_.geometry.attributes.color)throw Error("Unexpected building mesh "+_.name);let x=h[T=y[1]]??(h[T]=[]),w=_.geometry;w.computeBoundingBox(),w.attributes.uv||w.setAttribute("uv",new Tt(new Float32Array(w.attributes.position.count*2),2)),x.push([_.name,w,d[y[2]],w.boundingBox.max.y])}),Object.keys(h).length!==4||Object.values(h).flat().length!==14)throw Error("Incomplete building library");for(let[_,y]of Object.entries(h)){u.set(_,y);for(let[x,w,T]of y)if(x.endsWith("Glass")){let A=T.clone(),E=["Maru","Pier","Villa","Corner"].indexOf(_);A.onBeforeCompile=S=>{S.defines={...S.defines,FAMILY27:E},T.onBeforeCompile(S)},A.customProgramCacheKey=()=>T.customProgramCacheKey()+"-facade-"+E,s[x]=[w,A]}else s[x]=[w,T]}return l(),14});f.catch(m=>console.warn("\uD574\uC194\uB9CC \uAC74\uBB3C\uC744 \uAE30\uC874 \uBAA8\uB378\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",m.message));let{hash:p}=City,g=[16710905,15331574,15983316,16378854,14870501,15988203];function v(m,h,_){let{t:y,x,y:w,l:T,v:A}=m;if(!u.size||!["home","shop"].includes(y))return!1;let E=p(x,w,653),S=p(x,w,420),b;if(y==="home"?T>1||A===3?b=S>.21||T===3?"Maru":null:(A===1||A===4||A===7||E>.73)&&(b="Villa"):T>=2?b="Pier":(A%2===0||E>.59)&&(b="Corner"),!b||Math.abs(x)+Math.abs(w)>(a?13:22)&&E>.25)return!1;let M=[[0,1],[1,0],[0,-1],[-1,0]],C=M.findIndex(([H,q])=>_[o(x+H,w+q)]?.t==="road");C<0&&(C=M.findIndex(([H,q])=>_[o(x+2*H,w+2*q)]?.t==="road"));let R=Math.max(C,0)*Math.PI/2,U=Math.cos(R),L=Math.sin(R),P=(H,q)=>[x+H*U+q*L,w+q*U-H*L],O=(H,q,oe,ce,Ae,ot,V,vt)=>{let[Ge,Ve]=P(q,ce);t(H,Ge,oe,Ve,Ae,ot,V,vt,0,R)},N=b==="Maru"||b==="Pier",B=y==="shop",k=b==="Maru"?T===3?1.275:T===1?.76:.804+.438*E:b==="Pier"?T===3?1.22:.643+.491*E:.922+.19*E,W=(.912+.105*S)/25,Y=(.901+p(x,w,55)*.112)/25,Q=k/25,J=.036,$=0;for(let[H,q,oe,ce]of u.get(b)){let Ae=H.endsWith("Glass")?E<.42?12836326:16775660:g[(A+Math.abs(x+3*w))%g.length];O(H,0,J,0,W,Q,Y,Ae),$=Math.max($,ce*Q+J)}r.set(o(x,w),$),O("slab",0,.013,0,.995,.045,.995,B?11709861:12565680),n(x,w,1.22,1.08,.037);let G=8+Math.abs(x+w*3)%8;if(b==="Corner"){let[H,q]=P(1.95*W,6.941*Y);c((Math.abs(x-w)+A)%8,H,J+3.46*Q,q,11.9*W,1.03*Q,R)}else if(b==="Maru"){let[H,q]=P(0,6.27*Y);O("box",0,J+39.51*Q,5.5*Y,6*W,1.47*Q,1.48*Y,2373961),c(G,H,J+39.51*Q,q,5.84*W,1.28*Q,R);for(let oe of[-1,1]){let[ce,Ae]=P(oe*10.089*W,-1.9*Y);c(17+G-8,ce,J+32.85*Q,Ae,3.38*Y,3.45*Q,R+oe*Math.PI/2)}}if(h>0&&b==="Maru")for(let H=-2;H<=2;H++)O("glass",H*.109,J+43.1*Q,.089,.105,.013,.093,2506581);for(let H of[-1,1]){let q=H*.389,[oe,ce]=P(q,.401),Ae=(B?.204:.296)+p(x,w,88+H)*.183;if(O("box",q,.047,.401,.129,.025,.115,6846035),i(oe,ce,Ae,.049),b==="Maru"){O("box",H*.23,.049,.319,.248,.019,.067,6714949);for(let ot=0;ot<4;ot++)O("rock",H*(.13+.059*ot),.071,.32,.078,.057,.081,5731140)}}if(!B){for(let H=-1;H<=1;H++)O("slab",H*.049,.038,.386,.047,.005,.211,14933713);if(!N&&!a)for(let H of[-1,1]){let q=H*.21;for(let ce of[-1,1])O("box",q+ce*.071,.039,.167,.004,.004,.214,13880246);if(p(x,w,H+390)>.79)continue;let oe=[14935264,4478049,9345438,2172722,13222577][(A+H+5)%5];O("box",q,.064,.172,.082,.034,.191,oe),O("box",q,.088,.165,.073,.024,.107,2438203),O("box",q,.103,.163,.071,.006,.081,oe);for(let ce of[-1,1])for(let Ae of[-1,1])O("box",q+ce*.037,.051,.17+Ae*.057,.015,.026,.031,1645602)}}return!0}return{loaded:f,place:v}}var{sin:wh,cos:bv,floor:Zp,abs:jp,max:Zo,min:nl}=Math;function Gr(s){return s*s*(3-2*s)}function Ti(s,e){let t=Zp(s),n=Zp(e),i=Gr(s-t),r=Gr(e-n),o=City.hash;return(o(t,n,82)*(1-i)+o(t+1,n,82)*i)*(1-r)+(o(t,n+1,82)*(1-i)+o(t+1,n+1,82)*i)*r}function Ah(s,e){let t=Zo(jp(s),jp(e)),n=21.43+wh(.43*s+.38*e)*.77+1.33*(Ti(s*.25,e*.32)-.5);if(t<=19.6)return-.68;let i=Gr(nl(1,Zo(0,(t-19.6)/(n-19.6))));if(t<23.85)return-.68+i*.703;let r=t+.71*wh(.39*s-.62*e)+1.8*(Ti(s*.158,e*.14)-.5),o=Gr(nl(1,Zo(0,(t-23.85)/4.3))),a=Gr(nl(1,Zo(0,(r-23.7)/5.5))),c=Gr(nl(1,Zo(0,(r-31)/11))),l=s*.087+1.13*Ti(e*.079,s*.051),u=e*.087+1.31*Ti(s*.06,e*.1),d=Ti(l,u),f=Ti(l*2.46+3.85,u*2.46+1.27),p=Ti(l*5.77,u*5.77)*.39+Ti(l*13.53,u*13.53)*.15,g=(.41+d*2.33+f*.77)*a*(1-c*.87),v=(1.32+Ti(s*.068-7,e*.072)*4.13+3.72*d+1.41*f)*c;return-.68+i*.703+o*(g+v+p)}function Kp(s,e,t,n,i){let r=new tt({roughness:.73,metalness:.06});r.onBeforeCompile=o=>{o.uniforms.time26=n.evening,o.uniforms.city27=n.facade,o.vertexShader=`varying vec3 farPos26;varying vec3 lot27;varying vec2 repeats27;varying vec2 farUV27;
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
    `)},e.farBuilding=[t,r];for(let o=0;o<3;o++){let a=o*Math.PI*.5,c=bv(a),l=wh(a);for(let u=-19;u<=19;u++){let d=Ti(u*.19,o*4.57);if(!(d<.235))for(let f=0;f<(i?2:3);f++){let p=City.hash(u,o*5+f,81),g=City.hash(u,o*5+f,37),v=u*1.04+f*.34,m=22.71+f*.867+.14*p,h=v*c-m*l,_=-v*l-m*c,y=Ah(h,_);if(y>.66||y<0||p<.153)continue;let x=.34+(.35+p*(f===0?1.38:2.98))*d,w=[14473939,15922163,14015197,13746094][u+20+f&3],T=.64+g*.327,A=a+(g-.5)*.26;s("farBuilding",h,y+x*.5-.09,_,T,x+.18,.44+g*.136,w,0,A),s("box",h,y+x+.015,_,T+.016,.036,.471+g*.136,8753035,0,A),s("box",h+.099*c,y+x+.074,_-.099*l,.32,.119,.256,11907753,0,A),g>.37&&s("box",h-.22*c,y+x*.5,_+.22*l,.105,x+.08,.596,12040630,0,A)}}}}function Jp(s,e){if(!s.houses.length)return[];let{dist:t}=City,n=(r,o)=>o.reduce((a,c)=>!a||t(r,c)<t(r,a)?c:a,null),i=[...s.houses].sort((r,o)=>t(r,{x:2,y:1})-t(o,{x:2,y:1}));return["\uC724\uC2AC","\uBBFC\uC7AC","\uC11C\uC740"].map((r,o)=>{let a=i[o%i.length],c=n(a,s.shops),l=n(a,s.parks),u=n(a,[s.shops,s.factories,s.schools][o]),d=["\uC0AC\uC9C4\uAC00","\uC815\uBE44\uC0AC","\uD559\uC0DD"][o],f=a,p="\uC9D1\uC5D0\uC11C \uC26C\uB294 \uC911";return e>=6&&e<9?(p=o===2?"\uB4F1\uAD50 \uC900\uBE44":"\uCD9C\uADFC \uC900\uBE44",e>7.5&&u&&(f=u,p=o===2?"\uB4F1\uAD63\uAE38":"\uCD9C\uADFC\uAE38")):e>=9&&e<17?e>=11&&e<14?o===1&&l?(f=l,p="\uACF5\uC6D0\uC5D0\uC11C \uB3C4\uC2DC\uB77D"):o===2?(f=u||a,p=u?"\uD559\uAD50\uC5D0\uC11C \uAE09\uC2DD":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):(f=c||a,p=c?"\uB2E8\uACE8 \uAC00\uAC8C\uC5D0\uC11C \uC810\uC2EC":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):u?(f=u,p=["\uACE8\uBAA9 \uC0AC\uC9C4 \uCD2C\uC601","\uC7A5\uBE44 \uC810\uAC80","\uC624\uD6C4 \uC218\uC5C5"][o],o===2&&e<11&&(p="\uC624\uC804 \uC218\uC5C5")):p=o===2?"\uC9D1\uC5D0\uC11C \uACF5\uBD80":"\uC9D1\uC5D0\uC11C \uC791\uC5C5":e>=17&&e<20?(f=e<18.5&&c?c:a,p=f===c?"\uC800\uB141 \uC7A5\uBCF4\uAE30":"\uC9D1\uC73C\uB85C \uB3CC\uC544\uAC00\uB294 \uAE38"):e>=20&&e<23&&l?(p=["\uC57C\uACBD \uCD2C\uC601","\uACF5\uC6D0 \uB2EC\uB9AC\uAE30","\uC800\uB141 \uC0B0\uCC45"][o],f=l):(e>=23||e<6)&&(p="\uCDE8\uCE68 \uC911"),{name:r,job:d,task:p,place:f}})}function $p(s){let e=["\uD30C\uB3C4\uCEE4\uD53C","\uD574\uC194\uC11C\uC810","\uC740\uD558\uBD84\uC2DD","\uB9C8\uB8E8\uC57D\uAD6D","\uD574\uC194\uC0AC\uC9C4\uAD00","\uBC14\uB2E4\uC2DD\uB2F9","\uB2EC\uBE5B\uC81C\uACFC","\uBB3C\uACB0\uC0C1\uD68C"],t=["#69412e","#204c56","#9b3420","#146653","#242c3d","#1d476a","#9b602b","#22423f"],n=document.createElement("canvas");n.width=1024,n.height=3072;let i=n.getContext("2d");i.textAlign="center",i.textBaseline="middle";for(let f=0;f<=24;f++){let p=f*114;if(f<16&&(i.fillStyle=f<8?t[f]:"#213648",i.fillRect(0,p,1024,110),i.fillStyle=f<8?"#ffc986":"#77ccb8",i.fillRect(16,p+8,6,94),i.fillRect(1002,p+8,6,94)),i.fillStyle="#fff7e9",i.font='bold 80px "Apple SD Gothic Neo","Malgun Gothic",sans-serif',f<8){let g=Array.from(e[f]);g.forEach((v,m)=>i.fillText(v,512+(m-(g.length-1)/2)*132,p+60))}else f<16?i.fillText("\uD574\uC194  "+(93+f)+"\uB3D9",512,p+60):f===16?i.fillText("30",512,p+56):(i.fillStyle="#273f50",i.font='bold 66px "Apple SD Gothic Neo",sans-serif',i.fillText(String(84+f),512,p+56))}let r=new bn(n);r.colorSpace=Et,r.anisotropy=4;let o=new rt(new xt,new _t({map:r,alphaTest:.45,toneMapped:!1}));s.add(o);let a=[],c=[],l=[];function u(f,p,g,v,m,h,_,y=!1){let x=a.length/3,w=Math.cos(_),T=Math.sin(_);for(let[A,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(p+A*m*w/2-(y?E*h*T/2:0),g+(y?0:E*h/2),v-A*m*T/2-(y?E*h*w/2:0)),c.push(.5+A*(f>=17?.08:y?.063:.498),1-(f*114+55-52*E)/n.height);l.push(x,x+1,x+2,x,x+2,x+3)}function d(){o.geometry.dispose(),o.geometry=new xt,o.geometry.setAttribute("position",new it(a,3)),o.geometry.setAttribute("uv",new it(c,2)),o.geometry.setIndex(l.slice()),o.visible=l.length>0,a.length=c.length=l.length=0}return{sign:u,flush:d}}window.makeHarbor=(s=0)=>{let{key:e,land:t,hash:n,clamp:i,dirs:r}=City,{sin:o,cos:a,PI:c,round:l,floor:u}=Math,d=document.getElementById("world"),f=matchMedia("(pointer:coarse)").matches||innerWidth<800,p=s||(f?1:innerWidth>=1200&&globalThis.navigator?.hardwareConcurrency>=8?3:2),g=p===1,v=new Xc({canvas:d,antialias:!g,powerPreference:g?"low-power":"high-performance",alpha:!1});function m(){let j=[0,98e4,26e5,41e5][p];v.setPixelRatio(Math.min(devicePixelRatio,[0,1.2,1.72,2][p],Math.sqrt(j/(innerWidth*innerHeight))))}m(),v.shadowMap.enabled=!0,v.shadowMap.type=Ka,v.toneMapping=sc,v.toneMappingExposure=.98;let h=Wp(v,p),_=1;v.shadowMap.autoUpdate=!1,d.style.imageRendering="auto";let y=new Ns,x=new zt(38,1,.065,185),w=z,T=new Co,A=new fn(new w(0,1,0),0),E=new w,S=.5,b=.69,M=12,C=12,R=1,U=!1,L=!1,P=!0,O=new kt,N=new kt,B=new kt;y.add(O,N,B);let k=new fo(11847631,.0205);y.fog=k,y.background=k.color;let W=new fs(16772051,3.14),Y=new So(13493242,9207662,1.06),Q=new fs(12048639,.25);Q.position.set(7,3,-8),W.castShadow=!0,W.shadow.mapSize.setScalar(Math.min(v.capabilities.maxTextureSize,[0,1024,2048,4096][p])),Object.assign(W.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:55}),W.shadow.bias=-78e-6,W.shadow.normalBias=.0024,W.shadow.radius=2.25,y.add(Y,W,W.target,Q);let J={value:new ut},$=Fp(J),G=$p(y);zp(y);let H=new Mn,q=new sn(.5,.5,1,12),oe=Bp(g),ce=new ks(.5,1,16),Ae={value:new Fe(0,.029)},ot=$.stone,V=$.glass,vt=Op(Ae,J),Ge=[8360538,6916178,10333033,5797710,6654307,11713652,9084505,10200422],Ve=new _e,ye=new ht,yt={box:[H,ot],glass:[H,V],rock:[oe,$.rock],pine:[ce,ot],pole:[q,ot],brick:[H,$.brick],slab:[H,$.pavement],roof:[H,$.roof],asphalt:[H,$.asphalt],lamp:[H,new _t({color:16768670})],...vt,...Xp(Ae,J,g)},Le=yt.lamp[1],je={camera:!0},Ut={},Lt=1;function F(){return Lt=Math.imul(Lt,1664525)+1013904223>>>0,Lt/4294967296}function I(j,re,ve,Pe,ge,be,ue,xe,Ze=0,Ee=0,pe=0){(Ut[j]??(Ut[j]=[])).push([re,ve,Pe,ge,be,ue,xe,Ze,Ee,pe])}function ee(j,re,ve,Pe,ge,be,ue,xe=0){I("box",j,re,ve,Pe,ge,be,ue,0,xe)}function se(j,re,ve,Pe,ge,be){I("pole",j,re,ve,Pe,ge,Pe,be)}function le(j,re=!0){for(let[ve,Pe]of Object.entries(Ut)){let[ge,be]=yt[ve],ue=new wt(ge,be,Pe.length);/^(Villa|Maru|Corner|Pier)/.test(ve)&&(ue.name=ve),ue.castShadow=re&&!["ao","lamp","tuft"].includes(ve),ue.receiveShadow=ve!=="ao",ue.frustumCulled=!1,ve==="ao"&&(ue.renderOrder=-2),Pe.forEach(([xe,Ze,Ee,pe,Re,Xe,We,st,Jt,Yt],Nt)=>{ye.position.set(xe,Ze,Ee),ye.rotation.set(st,Jt,Yt),ye.scale.set(pe,Re,Xe),ye.updateMatrix(),ue.setMatrixAt(Nt,ye.matrix),ue.setColorAt(Nt,Ve.set(We))}),j.add(ue)}Ut={}}function ie(j,re,ve,Pe=ve,ge=.004){I("ao",j,ge,re,ve,Pe,1,16777215,-c/2)}function Be(j,re,ve=.5,Pe=0,ge=!0){let be=F(),ue=be<.31,xe=F()*c,Ze=ue?"fir":be>.7?"elm":"oak",Ee=ue?[4612686,4481870,5072472,5928267][u(F()*4)]:Ge[u(F()*8)],pe=(ue?.55+F()*.17:.71+F()*.36)*ve,Re=.82+.44*n(u(j*43),u(re*36),410);if(ge&&!ue&&ve>.2&&Math.abs(j)+Math.abs(re)<(g?8:15)){let We=Pe===0?.022:Pe,st=pe*Re*(Pe===0?.78:1.05);I("branches",j,We,re,st,ve,st,5982523,0,xe),I(Ze==="elm"?"canopy":"linden",j,We,re,st,ve,st,Ee,0,xe),ie(j,re,st*1.32,st*1.21,Pe===0?.041:Math.max(.002,Pe+.003));return}if(ge){se(j,Pe+ve*.24,re,ve*.036,ve*.48,6311993);let We=Pe===0;ie(j,re,pe*1.36,pe*1.26,We?.041:.003)}let Xe=ge?g?3:4:2;for(let We=0;We<Xe;We++){let st=xe+We*c/Xe;I(Ze,j,Pe+ve*.53,re,pe*(.93+F()*.14),ve*1.06,1,Ee,We%2?.081:-.081,st,0)}ge&&!ue&&(I(Ze,j,Pe+ve*.71,re,pe*.79,pe*.71,1,Ee,-c*.5+.16,xe,0),g||I(Ze,j,Pe+ve*.55,re,pe*.73,pe*.58,1,Ee,-c*.5+.42,xe+1.7,0))}let Me=$.earth,ze=(j,re)=>j>4.71&&j<6.38&&Math.abs(re-3)<.73;function ke(j,re){let ve=u(j),Pe=u(re),ge=j-ve,be=re-Pe,ue=(xe,Ze)=>+t(xe,Ze);return(ue(ve,Pe)*(1-ge)+ue(ve+1,Pe)*ge)*(1-be)+(ue(ve,Pe+1)*(1-ge)+ue(ve+1,Pe+1)*ge)*be}function de(j,re){let ve=ke(j,re),Pe=o(17*j+re*5)*a(12*re-j*3);return Math.max(Math.abs(j),Math.abs(re))>19.6?Ah(j,re):ve>.6?-.014+(1-ve)*.02:-.02+(.6-ve)*(-.96+Pe*.25)}function Ie(){let j=new Vt(96,96,g?248:412,g?248:412);j.rotateX(-c/2);let re=j.attributes.position,ve=[],Pe=new _e;for(let be=0;be<re.count;be++){let ue=re.getX(be),xe=re.getZ(be),Ze=de(ue,xe);re.setY(be,Ze);let Ee=ke(ue,xe);Pe.set(Ze>.1?Ze>3.6?5465962:2705474:Ee>.68?8556884:Ee>.39?11312769:4292480);let pe=.91+.11*F()+.12*o(ue*2)*a(xe*3)+.07*o(ue*1.34+xe*.88);Pe.multiplyScalar(pe),ve.push(Pe.r,Pe.g,Pe.b)}j.setAttribute("color",new it(ve,3)),j.computeVertexNormals();let ge=new rt(j,Me);ge.receiveShadow=!0,O.add(ge);for(let be=0;be<(g?3300:6800);be++){let ue=(F()-.5)*71,xe=(F()-.5)*71,Ze=de(ue,xe);if(Ze>.38&&F()<.78){let Ee=.184+F()*.204,pe=g?2:4;for(let Re=0;Re<pe;Re++){let Xe=ue+.306*o(Re*2.41)*F(),We=xe+.315*a(Re*2.41)*F(),st=de(Xe,We),Jt=Ee*(.65+.61*F());I(F()>.54?"fir":"elm",Xe,st+.198*Jt,We,Jt*.94,Jt*.921,1,[5006409,6718297,6322002,6783313][u(F()*4)],0,F()*c)}}else if(Ze<-.1&&Ze>-.28){if(ze(ue,xe))continue;let Ee=F()*.18+.036;I("rock",ue,Ze+.05,xe,Ee,Ee*.83,Ee*.93,F()<.5?7041382:9209457,F(),F(),F())}}for(let be=-15;be<17;be++)for(let ue=-14;ue<=14;ue++)if(t(be,ue)){for(let[xe,Ze]of r)if(!t(be+xe,ue+Ze))for(let Ee=0;Ee<16;Ee++){let pe=F()-.5,Re=.5+F()*.34,Xe=be+xe*Re+Ze*pe,We=ue+Ze*Re-xe*pe,st=.033+F()**1.67*.201,Jt=de(Xe,We);ze(Xe,We)||Jt<-.44||Xe>1.9&&Xe<10.7&&Math.abs(We+1)<.67||I("rock",Xe,Math.max(Jt,-.215),We,st*1.85,st*.89,st*1.5,[6446415,10789005,9079934,4413015][Ee%4],F(),F(),F())}}Kp(I,yt,H,$,g),le(O,!1)}Ie();let Qe=new xt,He=g?1050:3400,Te=new Float32Array(He*6);for(let j=0;j<He;j++){let re=(F()-.5)*18,ve=F()*7,Pe=(F()-.5)*18;Te.set([re,ve,Pe,re+.026,ve-.113,Pe+.009],6*j)}Qe.setAttribute("position",new Tt(Te,3));let Je=new Os(Qe,new ls({color:13625582,transparent:!0,opacity:.29,depthWrite:!1}));Je.frustumCulled=!1,Je.visible=!1,y.add(Je);function X(j){er=j,me(j)}function me(j){Je.visible=j,$.wet.value=j?1:0,$.asphalt.roughness=j?.22:.93,$.pavement.roughness=j?.39:.85,P=!0}let Se=kp({mobile:g,coast:ke,grain:$.grain});y.add(Se.mesh);let Ue=new Si;function he(j,re,ve,Pe=1){let ge=new kt;return ge.position.set(re,.025,ve),y.add(ge),ge.scale.setScalar(Pe),Ue.parse(j.buffer.slice(j.byteOffset,j.byteOffset+j.byteLength),"",be=>{be.scene.traverse(ue=>{if(ue.isMesh){ue.castShadow=ue.receiveShadow=!0;let xe=ue.material.color.getHex();if([2705497,4355720,2705752].includes(xe)||/294859|427688/.test(ue.material.name)){let Ze=ue.material.color.clone();ue.material=V.clone(),ue.material.color.copy(Ze),ue.material.onBeforeCompile=V.onBeforeCompile,ue.material.customProgramCacheKey=()=>"glass-landmark"}else{let Ze=ue.material.color.clone();ue.material=ot.clone(),ue.material.color.copy(Ze),ue.material.onBeforeCompile=ot.onBeforeCompile,ue.material.customProgramCacheKey=()=>"cast-structure"}}}),ge.add(be.scene),P=!0},be=>console.error("Model failed",be)),ge}he(Vp,0,0,1.15);let ae=he(Hp,5.5,-1),Oe=new _t({color:16768673});for(let j of[-1,1]){let re=new li(Array.from({length:57},(ve,Pe)=>{let ge=Pe/56;return new w(6*ge-3,.052+5.04*ge*(1-ge),j*(.424-.066*o(c*ge)))}));ae.add(new rt(new Vs(re,56,.009,5,!1),Oe))}let nt=new rt(new sn(.086,.086,.134,16),new _t({color:16765840}));nt.position.set(7,1.485,-5),y.add(nt);let dt=new Map,{garden:St,road:Qn,building:Hn,wharf:jo}=Ap({shape:I,block:ee,pole:se,shadow:ie,tree:Be,rnd:F,heightMap:dt,key:e}),ei=[],Yi="",mn,xs="",wi=[],_s=xp({scene:y,boxG:H,mobile:g,grain:$.grain}),vs=null,er=!1,Zi=qp(y,()=>P=!0),ji=yp(n,g),tr=Mp({scene:y,boxG:H,mobile:g,solid:ot,streets25:Zi}),il=vp({scene:y,sun:W,sky:Y,bounce:Q,fog:k,palette:$,lamps:Le,grain:$.grain,mobile:g}),sl=bp({shape:I,block:ee,pole:se,shadow:ie,tree:Be,heightMap:dt,key:e,mobile:g,sign:G.sign}),Ko=Yp({style:yt,palette:$,shape:I,shadow:ie,tree:Be,heightMap:dt,key:e,mobile:g,sign:G.sign,ready(){Yi="",mn&&te&&rl(mn,te,xn)}}),gn=Gp(x,E,ji,_s.target),D=null,Z=null,ne=Wd(y).then(j=>ap(y,j,g)).then(j=>(Z=j,$.applyScans(j.maps),Yi="",P=!0,mn&&te&&rl(mn,te,xn),!0)).catch(j=>(console.warn("\uC2E4\uC0AC \uC7AC\uC9C8\uC744 \uC77D\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uAC74\uBB3C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",j),!1)),te,K=-1,fe=null,Ce=0,Ne=new kr(1,1,1,1,.16),De=Ne.clone(),qe=De.getAttribute("position");for(let j=0;j<qe.count;j++){let re=qe.getY(j)+.5;qe.setX(j,qe.getX(j)*(1-.29*re)-.056*re),qe.setZ(j,qe.getZ(j)*(1-.139*re))}De.computeVertexNormals();let $e=new tt({roughness:.35,metalness:.24}),Ke=new tt({roughness:.18,metalness:.26}),ct=new wt(Ne,$e,120),Mt=new wt(De,Ke,120),bt=new wt(H,$e,1200),At=new wt(q,$e,480);y.add(bt,At),bt.frustumCulled=At.frustumCulled=!1,y.add(ct,Mt),ct.frustumCulled=Mt.frustumCulled=!1;let Rt=new tt({color:1514269,roughness:.82}),Ye=new wt(q,Rt,480),Dt=new wt(H,new _t,480),mt=new wt(Ne,$e,120);for(let j of[Ye,Dt,mt])j.frustumCulled=!1,y.add(j);let cn=[15263452,2636882,15906633,11221290,6845570,16447471,11843256,2372403],Gn=new wt(yt.ao[0],yt.ao[1],120);Gn.frustumCulled=!1,y.add(Gn);let Ht=new wt(H,$e,4560);Ht.frustumCulled=!1,y.add(Ht);function ys(j,re,ve){let Pe=re.hour>=6&&re.hour<9||re.hour>=17&&re.hour<20;Zi.begin(),ji.step(j,(Pe?.82:1)*(Je.visible?.89:1)),tr.update(ji,re,Je.visible,E,ve,mn,x.position);let ge=0,be=0;Oe.visible=nt.visible=re.lamps>.04,Oe.color.set(10081791).multiplyScalar(re.lamps*1.56),nt.material.color.set(16764541).multiplyScalar(re.lamps*(1.8+Math.pow(Math.max(0,a(ve*1.5)),12)*5));let ue=0;for(let xe of ji.cars){let Ln=function(Bt,ni,Ss,Ts,qr,cm,lm,um,Ph,hm=!1){ye.position.set(Ze+Ss*pe-qr*Re,Ts,Ee+Ss*Re+qr*pe),ye.rotation.set(0,-Math.atan2(Re,pe),0),hm&&ye.rotateX(c/2),ye.scale.set(cm,lm,um),ye.updateMatrix(),Bt.setMatrixAt(ni,ye.matrix),Ph!=null&&Bt.setColorAt(ni,Ve.set(Ph))},[Ze,Ee,pe,Re]=$c(xe),Xe=-Math.atan2(Re,pe),We=Math.hypot(pe,Re)||1;pe/=We,Re/=We;let st=!xe.bus&&ue%7===2,Jt=!xe.bus&&ue%7===4,Yt=!xe.bus&&!st&&(ue%3===1||Jt),Nt=xe.bus?.318:Yt?.207:.188,Pn=xe.bus?.096:Yt?.089:.081,ll=xe.bus?.084:Yt?.047:.037,bs=.044+ll/2,Ji=xe.bus?xn>=2?1150875:2455205:cn[ue%cn.length];st&&(Ji=16162861),Jt&&(Ji=15132900),ye.position.set(Ze,.0183,Ee),ye.rotation.set(-c/2,0,Xe,"XYZ"),ye.scale.set(Nt*1.39,Pn*1.72,1),ye.updateMatrix(),Gn.setMatrixAt(ue,ye.matrix),tr.headlamp(Ze,Ee,pe,Re,Xe,Nt,xe.brake);let Wn=(...Bt)=>Ln(Ht,ge++,...Bt),Xn=!Jt&&!xe.bus&&Zi.vehicle(Ze,Ee,Xe,Nt,Pn,Yt,Ji,Wn);Xn||Ln(ct,be,0,bs-.012,0,Nt,ll,Pn,Ji);let Ci=bs+ll*.5-.012,Xr=xe.bus?.041:.029;if(Xn||Ln(Mt,be,-.007,Ci+Xr*.37,0,Nt*(xe.bus?.997:Yt?.804:.704),Xr,Pn*.951,2637903),Xn||Ln(mt,be++,-.013,Ci+Xr*.88,0,Nt*(xe.bus?.776:Yt?.54:.452),.006,Pn*.788,Ji),st)Wn(-.017,Xn?.081:Ci+.033,0,.029,.006,.043,1581093),Wn(-.017,Xn?.086:Ci+.04,0,.025,.009,.035,16768899);else if(Jt){Wn(-.043,.109,0,.132,.094,.096,15263971),Wn(-.043,.107,0,.132,.012,.097,2316422),Wn(-.11,.112,0,.003,.077,.003,4544871);for(let Bt of[-1,1])Wn(-.11,.103,.026*Bt,.004,.059,.003,6779251)}else if(xe.bus){for(let Bt=0;Bt<5;Bt++)Wn(-.122+.051*Bt,Ci+.014,0,.006,.038,.092,1054752);Wn(-.051,Ci+.043,0,.078,.011,.061,13096151),Wn(.015,.077,0,.271,.014,.097,15328463)}else ue%2===0&&(Wn(-Nt*.502,bs-.012,0,.006,.009,.026,7982305),Wn(-Nt*.44,Ci+.003,0,.021,.005,.068,Ji));for(let Bt=0;Bt<2;Bt++){let ni=Bt?1:-1;Ln(bt,ue*10+Bt,ni*(Nt*.5-.002),.042,0,.008,.01,Pn*.86,2370353),Ln(bt,ue*10+2+Bt,-.013,Xn?.061:Ci+Xr*.33,ni*Pn*.437,.005,Xn?.018:Xr*.91,.005,Xn?2633778:Ji),Ln(bt,ue*10+4+Bt,Nt*.185,Xn?.059:Ci+.003,ni*(Pn*.5+.003),.012,.006,.008,Ji),Ln(bt,ue*10+6+Bt,-Nt*.182,Xn?.032:bs-.016,ni*Pn*.495,Nt*.38,.003,.002,3555400)}Ln(bt,ue*10+8,Nt*.489,bs-.012,0,.008,.012,Pn*.42,2369833),Ln(bt,ue*10+9,-Nt*.499,bs-.012,0,.005,.009,.024,14802380);for(let Bt=0;Bt<4;Bt++){let ni=Bt%2?1:-1,Ss=Bt>1?1:-1,Ts=xe.bus?.019:Yt?.0158:.0141,qr=.017+Ts;Ln(Ye,4*ue+Bt,Ss*Nt*.31,qr,ni*Pn*.474,Ts*2,.011,Ts*2,null,!0),Ln(At,4*ue+Bt,Ss*Nt*.31,qr,ni*(Pn*.474+.006),Ts*1.39,.002,Ts*1.39,9806505,!0),Ln(Dt,4*ue+Bt,Ss*Nt*.49,Xn?.045:bs-.01,ni*Pn*.337,.008,Xn?.004:.009,.017,Ss===1?L?16772543:14475740:xe.brake?16722957:9442312)}ue++}Gn.count=ue,Gn.instanceMatrix.needsUpdate=!0,Ht.count=ge,Ht.instanceMatrix.needsUpdate=!0,Ht.instanceColor&&(Ht.instanceColor.needsUpdate=!0),tr.finish(),Zi.end();for(let xe of[ct,Mt,mt,Ye,Dt,bt,At])xe.count=xe===bt?ue*10:xe===Ye||xe===At||xe===Dt?ue*4:be,xe.instanceMatrix.needsUpdate=!0,xe.instanceColor&&(xe.instanceColor.needsUpdate=!0)}let Ot=Sp(y,H,ot,dt),wn=wp(y),{upgrade:An,boulevard:en,tower:ln}=Tp({shape:I,block:ee,pole:se,tree:Be,shadow:ie,heightMap:dt,key:e,mobile:g}),xn=0,Ai=new tt({color:15657693});function rl(j,re,ve=City.era(j)){xn=ve,mn=j,te=re,_s.rebuild(j,re),ji.reset(re),xs="";let Pe=j.civic.line.join("|")+"-"+xn+"-"+j.blank+JSON.stringify(re.arr.map(ge=>[ge.x,ge.y,ge.t,City.tier(ge),ge.v,ge.build!=null]));if(Pe!==Yi){Yi=Pe;for(let ge of N.children)ge.dispose?.();N.clear(),B.clear(),dt.clear(),ei=[],wi=[],tr.rebuild(re),ae.visible=!j.blank,D=Z?cp(j):null,Z?.attach(D);for(let ge=-19;ge<=19;ge++)for(let be=-18;be<=18;be++){let ue=e(ge,be),xe=j.tiles[ue],Ze=t(ge,be);if(Lt=u(n(ge,be,5)*1e9),!xe){if(!Ze)continue;let Ee=r.some(([Xe,We])=>j.tiles[e(ge+Xe,be+We)]),pe=Math.abs(ge)<=6&&Math.abs(be)<=6,Re=u(Ee?F()*3:(pe?1:3)+F()*4+o(ge*.97+be*2.17)*2.8);g&&Math.abs(ge)+Math.abs(be)>15&&(Re=Math.ceil(Re*.56));for(let Xe=0;Xe<Re;Xe++){let We=ge+F()*.84-.42,st=be+F()*.84-.42;Be(We,st,(.395+F()*.487)*(Ee?.78:1.01),-.05,Ee||Math.abs(ge)+Math.abs(be)<14)}if(!g&&Math.abs(ge)+Math.abs(be)<14)for(let Xe=0;Xe<(Ee?6:4);Xe++){let We=ge+F()*.86-.43,st=be+F()*.86-.43;Be(We,st,.068+F()*.12,-.012,!1)}if(Math.abs(ge)+Math.abs(be)<(g?9:16))for(let Xe=0;Xe<(g?5:14);Xe++){let We=ge+F()-.5,st=be+F()-.5;if(ke(We,st)<.79)continue;let Jt=.036+.064*F();I("tuft",We,-.018,st,.136,Jt,.136,Ge[u(F()*8)],0,F()*c)}!Ee&&F()<.24&&!ze(ge,be)&&I("rock",ge,-.012,be,.271,.145,.22,9145981,F(),F(),0);continue}if(xe.build!=null){re.conn.has(ue)||wi.push([ge,be,1.26]);continue}if(xe.t==="road"){let Ee=0;r.forEach(([Re,Xe],We)=>{j.tiles[e(ge+Re,be+Xe)]?.t==="road"&&(Ee+=1<<We)});let pe=j.civic.line.includes(ue);if(Qn(ge,be,Ee,!Ze,pe),(Ee===5||Ee===10)&&Math.abs(ge+be)%3===1)for(let Re of[-1,1]){let Xe=Ee===5?Re*c/2:Re===1?0:c;G.sign(16,ge+.12*a(Xe)+.149*o(Xe),.0187,be+.12*o(Xe)-.149*a(Xe),.106,.18,-Xe,!0)}if(!pe&&Ze&&(Ee===5||Ee===10))for(let Re=0;Re<(g?4:10);Re++){let Xe=Re%2===0?1:-1,We=F()*.96-.48,st=Xe*(.406+F()*.071);I("tuft",ge+(Ee===5?We:st),.002,be+(Ee===5?st:We),.092,.023+F()*.02,.09,Ge[u(F()*8)],0,F()*c)}pe?gp(ge,be,!!(Ee&2),I):en(ge,be,Ee,xn,!Ze)}else if(xe.t==="park"){St(ge,be,xe.v);for(let Ee=0;Ee<(g?7:27);Ee++){let pe=F()*.85-.425,Re=F()*.85-.425;Math.abs(Math.abs(pe)-Math.abs(Re))>.087&&pe*pe+Re*Re>.059&&I("tuft",ge+pe,.012,be+Re,.14,.026+F()*.044,.137,Ge[u(F()*8)],0,F()*c)}}else D&&(ue===D.shop||ue===D.home)?dt.set(ue,ue===D.shop?.5:1.78):City.district(xe,xn)?ln(xe):!Ko.place(xe,xn,j.tiles)&&!sl(xe,xn,j.tiles)&&(Hn(xe),An(xe,xn));if(re.conn.has(ue)||wi.push([ge,be,(dt.get(ue)||.1)+.17]),xe.t==="wind"){let Ee=new kt;Ee.position.set(ge,1.48,be+.11);for(let pe=0;pe<3;pe++){let Re=pe*c*2/3,Xe=new rt(H,Ai);Xe.scale.set(.039,.537,.023),Xe.position.set(-o(Re)*.28,a(Re)*.28,0),Xe.rotation.z=Re,Ee.add(Xe)}B.add(Ee),re.conn.has(ue)&&ei.push(Ee)}}!j.blank&&!j.tiles["5,3"]&&!j.tiles["6,3"]&&jo(5.17,3),G.flush(),le(N),Ot(re.sites,re.conn,-1,!0),P=!0,xs=""}}let Wr=new kt;y.add(Wr);function Ki(j,re,ve,Pe=.05,ge=.943,be=.017){if(!j.length)return;let ue=new _t({color:re,transparent:!0,opacity:ve,depthWrite:!1,depthTest:Pe===.05}),xe=new wt(H,ue,j.length);xe.frustumCulled=!1,j.forEach(([Ze,Ee,pe],Re)=>{ye.position.set(Ze,pe||Pe,Ee),ye.rotation.set(0,0,0),ye.scale.set(ge,be,ge),ye.updateMatrix(),xe.setMatrixAt(Re,ye.matrix)}),Wr.add(xe)}let Jo=[],Eh=[10682318,16738639].map(j=>new _t({color:j,transparent:!0,opacity:.69,depthTest:!1,depthWrite:!1}));function Qp(j,re,ve,Pe,ge){let be=re+U+(j.used>j.power);if(be!==xs){for(let pe of Wr.children)pe.material.dispose(),pe.dispose();Wr.clear(),xs=be;let xe=[],Ze=[],Ee=[];if(re==="metro"){let pe=[];for(let[Re,Xe]of j.traffic.loads)(Xe>=75?Ze:Xe>=40?pe:xe).push(City.xy(Re));Ki(xe,3989418,.5,.065,.61),Ki(Ze,16728622,.79,.065,.69),Ki(pe,16755995,.67,.065,.66)}else if(U||re!=="hand"&&re!=="clear"){for(let pe=-19;pe<=19;pe++)for(let Re=-18;Re<=18;Re++){let Xe=e(pe,Re);if(typeof U=="string"){let We=mn.tiles[Xe],st=City.served(j,U,pe,Re);We?.t==="home"&&We.build==null?(st&&j.conn.has(Xe)?xe:Ze).push([pe,Re]):t(pe,Re)&&st&&Ee.push([pe,Re]);continue}if(U){mn.tiles[Xe]&&(j.conn.has(Xe)?xe:Ze).push([pe,Re]);continue}mn.tiles[Xe]||!t(pe,Re)&&re!=="road"||(re!=="road"&&r.some(([We,st])=>j.roads.has(e(pe+We,Re+st))||j.roads.has(e(pe+We*2,Re+st*2))||j.roads.has(e(pe+We+st,Re+We+st))||j.roads.has(e(pe+We+st,Re-We-st)))?xe.push([pe,Re]):Ee.push([pe,Re]))}Ki(xe,3799739,.5,.062),Ki(Ze,16738644,.64,.063),Ki(Ee,typeof U=="string"?6086629:12244454,.18,.064)}Ki(wi,16736315,.98,.083,.116,.17),j.used>j.power&&Ki(j.houses.slice(0,10).map(pe=>[pe.x,pe.y,dt.get(e(pe.x,pe.y))+.1]),16763698,.92,.082,.12,.15)}let ue=ge?.length?ge:ve?[ve]:Pe?[Pe]:[];for(let xe=0;xe<Math.max(Jo.length,ue.length);xe++){if(!Jo[xe]){let Re=new rt(H,Eh[0]);Re.renderOrder=4,y.add(Re),Jo.push(Re)}let Ze=Jo[xe];if(Ze.visible=!ti&&xe<ue.length,!Ze.visible)continue;let[Ee,pe]=ue[xe];Ze.position.set(Ee,.065,pe),Ze.scale.set(.99,.026,.99),Ze.material=Eh[(re==="metro"?City.quote(mn,j,e(Ee,pe)).error:re==="clear"||re!=="hand"&&(City.check(mn,re,Ee,pe)||re!=="road"&&!City.accessRoad(j.roads,Ee,pe)))?1:0],Ze.material.opacity=re==="hand"?.2:.68}}let Ei=!1;function ui(){if(gn.active){gn.update(0),je.camera=!0;return}M=C/R,x.position.set(E.x+o(S)*a(b)*M,(Ei?E.y:0)+o(b)*M,E.z+a(S)*a(b)*M),x.lookAt(E),x.updateMatrixWorld(),je.camera=!0}function em(j){Ce=typeof j=="boolean"?j?2:1:j,P=!0}function Ch(){m(),x.aspect=innerWidth/innerHeight,Ei&&(x.fov=x.aspect<.85?60:46),x.updateProjectionMatrix(),v.setSize(innerWidth,innerHeight,!1);let j=C;C=i(15.55/Math.sqrt(x.aspect*.68),13.35,16.75),Ei&&(R*=C/j),ui()}function Rh(j=0,re=0,ve=!1){E.set(j+(ve?0:innerWidth<650?.68:2.22),0,re+(ve?0:-.13)),ve||(R=1,S=.57,b=innerWidth<650?.62:.552),ui()}let Ms=null,ti=!1;function tm(j){if(ti||(Ms={aim:E.clone(),az:S,zoom:R,tilt:b}),ti=j>=0,Ei=j===4&&!!D,gn.select(j,te),Ei){let{eye:ve,target:Pe,fov:ge}=lp(D,x.aspect<.85);E.set(...Pe);let be=new w(...ve).sub(E);S=Math.atan2(be.x,be.z),b=Math.asin(be.y/be.length()),R=C/be.length(),x.near=.018,x.fov=ge,x.updateProjectionMatrix(),ui();return}if(gn.active){ui();return}if(!ti){Ms&&(E.copy(Ms.aim),S=Ms.az,R=Ms.zoom,b=Ms.tilt),Ms=null,K=-1,fe=null,X(!1),ui();return}let re=x.aspect<.9;j===0?(E.set(re?1.38:2.18,.29,-.56),S=.69,b=.392,R=re?.82:.97):j===1?(E.set(re?4.51:4.35,.66,-.83),S=.72,b=.243,R=C/(re?11.2:8.37)):j===4?(E.set(2,.24,1.27),S=.19,b=.182,R=C/(re?3.41:2.87)):j===3?(E.set(5.11,.25,2.86),S=.56,b=.205,R=C/(re?5.8:4.42)):(E.set(.03,1.29,-.03),S=-.36,b=.251,R=C/(re?6.63:6.02)),ui()}function ol(j,re){return T.setFromCamera({x:2*j/innerWidth-1,y:1-2*re/innerHeight},x),T.ray.intersectPlane(A,new w)||E.clone()}let al=new yn,cl=new w;function nm(j,re,ve=!1){let Pe=ol(j,re),ge=l(Pe.x),be=l(Pe.z);if(ve){let ue=x.position.distanceToSquared(Pe);for(let[xe,Ze]of dt){let Ee=mn.tiles[xe],pe=Ee.build!=null?.43:Ee.t==="wind"?.14:.35;al.min.set(Ee.x-pe,0,Ee.y-pe),al.max.set(Ee.x+pe,Ze,Ee.y+pe),T.ray.intersectBox(al,cl)&&cl.distanceToSquared(x.position)<ue&&(ge=Ee.x,be=Ee.y,ue=cl.distanceToSquared(x.position))}}return[ge,be]}function Ih(){E.x=i(E.x,-19,19),E.z=i(E.z,-18,18),ui()}function im(j,re){if(gn.active){gn.turn(j*.0048,-re*.0048);return}let ve=M*.689/innerHeight,Pe=ve/Math.max(.26,o(b));E.x-=a(S)*j*ve+o(S)*re*Pe,E.z+=o(S)*j*ve-a(S)*re*Pe,Ih()}function sm(j,re){if(gn.active){gn.turn(j,-re);return}S+=j,b=i(b+re,Ei?.015:ti?.16:.397,1.395),ui()}function rm(j,re=innerWidth/2,ve=innerHeight/2){if(gn.active){gn.scale(j);return}if(Ei){x.fov=i(2*Math.atan(Math.tan(x.fov*c/360)/j)*180/c,13,98),x.updateProjectionMatrix(),je.camera=!0;return}let Pe=ol(re,ve);R=i(R*j,.45,5),ui(),E.add(Pe.sub(ol(re,ve))),Ih()}function om(j){if(vs=j,j==null)return;let re=x.aspect<.91;E.set(re?1.65:-.49,re?.44:.75,re?-.92:1.02),S=(re?.65:.79)+.105*Math.sin(j*.084),b=re?.32:.228+.012*Math.sin(j*.135),R=C/((re?14.51:12.32)+.46*Math.cos(j*.112)),ui()}function am(j,re,ve,Pe,ge,be,ue,xe,Ze=Pe){let Ee=vs!=null,pe=!ti&&re.hazard?.active?re.hazard.kind:"",Re=Ee?0:K>=0?K:City.season(j);J.value.set(+(Re===0),+(Re===1),+(Re===2),+(Re===3||pe==="snow")),$.clock.value=ve,Ae.value.set(ve,pe==="storm"?.185:pe==="snow"?.076:.043);let Xe=er||pe==="storm"||!ti&&Re===1&&!pe&&j.month%12===5&&j.elapsed>3&&j.elapsed<10;Xe!==Je.visible&&me(Xe);let We=Ee?City.lighting(j,0,17.28):City.lighting(j,Ce,fe);L=We.lamps>.5,_s.render(j,re,ge==="metro"&&!ti,ve,Pe,E,Re,Xe,ti,We.lamps),Z?.update(We,Re,Je.visible);let st=Ei?3.3:10;W.shadow.camera.right!==st&&(Object.assign(W.shadow.camera,{left:-st,right:st,top:st,bottom:-st}),W.shadow.camera.updateProjectionMatrix(),W.shadow.normalBias=Ei?95e-5:.0024,P=!0),il(We,E,Je.visible,ve)&&(P=!0),Re===3&&(k.color.lerp(Ve.set(12244709),.18*(1-We.dark)),Y.intensity*=1.1),pe==="heat"&&(k.color.lerp(Ve.set(16763275),.45*(1-We.dark)),k.density+=.018,W.color.lerp(Ve.set(16759928),.53*(1-We.dark))),pe==="snow"&&(k.color.lerp(Ve.set(12046558),.6*(1-We.dark)),k.density+=.038,Y.intensity*=1.19),pe==="storm"&&(W.intensity*=.72,k.density+=.012),re.sites.length&&Math.floor(ve*4)!==Math.floor((ve-Pe)*4)&&(P=!0),Ot(re.sites,re.conn,ve),wn(xn,ve),ys(Pe,We,ve),gn.active&&(gn.update(Ze),je.camera=!0);let Jt=je.camera||P;if(Se.step(ve,We,W,Jt),je.camera=!1,ei.forEach((Yt,Nt)=>Yt.rotation.z=ve*.85+Nt),Je.visible){Je.position.set(E.x,0,E.z);for(let Yt=0;Yt<Te.length;Yt+=6){let Nt=Te[Yt+1]-Pe*(pe==="storm"?5.4:3.43);Te[Yt+3]=Te[Yt]+(pe==="storm"?.092:.026),Nt<-.16&&(Nt+=7),Te[Yt+1]=Nt,Te[Yt+4]=Nt-.115}Qe.attributes.position.needsUpdate=!0}Wr.visible=!ti&&!Ee,Qp(re,ge,be,ue,xe),P&&(v.shadowMap.needsUpdate=!0,P=!1),Z?.reflect(v,x,Se.mesh,Jt,performance.now()),h(y,x,We,Xe,ti,Ee,_===1?3:_)}return Ch(),Rh(),{pin31(j,re){let ve=new w(j,.02,re).project(x);return[(ve.x+1)*innerWidth/2,(1-ve.y)*innerHeight/2]},canvas:d,resize:Ch,center:Rh,photoView:tm,title:om,tour:gn,level:p,materialsReady:ne,get hasFrontage(){return!!D},modelsReady:Zi.loaded,buildingsReady:Ko.loaded,grade(j){_=j},residents:j=>Jp(te,j),preview(j,re){K=j,fe=re},available(j){return j===8?!_s.target.closed:j===6?ji.cars.length>0:j===5?te.roads.size>0:!0},tileAt:nm,rebuild:rl,pan:im,rotate:sm,magnify:rm,paint:am,mode:em,rain:X,get raining(){return er},is3D:!0,get overlay(){return U},set overlay(j){U=j},get zoom(){return R},get night(){return L}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
