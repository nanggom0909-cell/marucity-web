(()=>{var wf=0,tu=1,Af=2;var nu=1,ic=2,Mi=3,Bn=0,un=1,Ct=2,Xi=0,Cs=1,No=2,iu=3,su=4,Ef=5,os=100,Cf=101,Rf=102,If=103,Pf=104,Lf=200,Df=201,Uf=202,Nf=203,Pa=204,La=205,Ff=206,Of=207,Bf=208,zf=209,kf=210,Vf=211,Hf=212,Gf=213,Wf=214,sc=0,rc=1,oc=2,Rs=3,ac=4,cc=5,lc=6,uc=7,ru=0,Xf=1,qf=2,qi=0,Yf=1,Zf=2,jf=3,hc=4,Kf=5,Jf=6,$f=7,Gl="attached",Qf="detached",ou=300,Hs=301,Gs=302,ps=303,fc=304,Fo=306,gn=1e3,mi=1001,as=1002,an=1003,dc=1004;var Ws=1005;var Ht=1006,Lr=1007;var Pn=1008;var Vn=1009,au=1010,cu=1011,Dr=1012,pc=1013,Si=1014,jn=1015,Kn=1016,mc=1017,gc=1018,Ur=1020,lu=35902,uu=35899,hu=1021,fu=1022,Tn=1023,yr=1026,Nr=1027,Fr=1028,xc=1029,du=1030,_c=1031;var vc=1033,Oo=33776,Bo=33777,zo=33778,ko=33779,yc=35840,bc=35841,Mc=35842,Sc=35843,Tc=36196,wc=37492,Ac=37496,Ec=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,Lc=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Vc=36492,Hc=36494,Gc=36495,Wc=36283,Xc=36284,qc=36285,Yc=36286;var Is=2300,Ps=2301,Ia=2302,Wl=2400,Xl=2401,ql=2402,ed=2500;var pu=0,Vo=1,Or=2,td=3200,nd=3201;var mu=0,id=1,Yi="",Et="srgb",cn="srgb-linear",ho="linear",Lt="srgb";var Es=7680;var Yl=519,sd=512,rd=513,od=514,gu=515,ad=516,cd=517,ld=518,ud=519,Da=35044,Jn=35048;var xu="300 es",li=2e3,fo=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,ao=Math.PI/180,Ls=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[s&255]+dn[s>>8&255]+dn[s>>16&255]+dn[s>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function dt(s,e,t){return Math.max(e,Math.min(t,s))}function _u(s,e){return(s%e+e)%e}function Mm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Sm(s,e,t){return s!==e?(t-s)/(e-s):0}function co(s,e,t){return(1-t)*s+t*e}function Tm(s,e,t,n){return co(s,e,1-Math.exp(-t*n))}function wm(s,e=1){return e-Math.abs(_u(s,e*2)-e)}function Am(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Em(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Cm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Rm(s,e){return s+Math.random()*(e-s)}function Im(s){return s*(.5-Math.random())}function Pm(s){s!==void 0&&(zh=s);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(s){return s*ao}function Dm(s){return s*Ls}function Um(s){return(s&s-1)===0&&s!==0}function Nm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Om(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ci(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Hn={DEG2RAD:ao,RAD2DEG:Ls,generateUUID:ui,clamp:dt,euclideanModulo:_u,mapLinear:Mm,inverseLerp:Sm,lerp:co,damp:Tm,pingpong:wm,smoothstep:Am,smootherstep:Em,randInt:Cm,randFloat:Rm,randFloatSpread:Im,seededRandom:Pm,degToRad:Lm,radToDeg:Dm,isPowerOfTwo:Um,ceilPowerOfTwo:Nm,floorPowerOfTwo:Fm,setQuaternionFromProperEuler:Om,normalize:Pt,denormalize:ci},Xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==f||l!==p||u!==g){let m=1-a,h=c*f+l*p+u*g+d*_,v=h>=0?1:-1,S=1-h*h;if(S>Number.EPSILON){let w=Math.sqrt(S),T=Math.atan2(w,h*v);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let x=a*v;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,d=d*m+_*x,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=w,l*=w,u*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),f=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=i+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new k,kh=new En,ht=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=i[0],m=i[3],h=i[6],v=i[1],S=i[4],x=i[7],w=i[2],T=i[5],A=i[8];return r[0]=o*_+a*v+c*w,r[3]=o*m+a*S+c*T,r[6]=o*h+a*x+c*A,r[1]=l*_+u*v+d*w,r[4]=l*m+u*S+d*T,r[7]=l*h+u*x+d*A,r[2]=f*_+p*v+g*w,r[5]=f*m+p*S+g*T,r[8]=f*h+p*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*d+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new ht;function vu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hd(){let s=br("canvas");return s.style.display="block",s}var Vh={};function Mr(s){s in Vh||(Vh[s]=!0,console.warn(s))}function fd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hh=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let s={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?ho:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[cn]:{primaries:e,whitePoint:n,transfer:ho,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}var vt=Bm();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=br("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,Sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ml(i[o].image)):r.push(ml(i[o]))}else r=ml(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var km=0,gl=new k,Gt=class s extends zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=mi,i=mi,r=Ht,o=Pn,a=Tn,c=Vn,l=s.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ui(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case as:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case as:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=ou;Gt.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(p+1)/2,w=(h+1)/2,T=(u+f)/4,A=(d+_)/4,E=(g+m)/4;return S>x&&S>w?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=T/n,r=A/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=T/i,r=E/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=E/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(f-u)/v,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Gt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),oa.subVectors(this.max,Qr),or.subVectors(e.a,Qr),ar.subVectors(e.b,Qr),cr.subVectors(e.c,Qr),Qi.subVectors(ar,or),es.subVectors(cr,ar),Ss.subVectors(or,cr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return!xl(t,or,ar,cr,oa)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,or,ar,cr,oa))?!1:(aa.crossVectors(Qi,es),t=[aa.x,aa.y,aa.z],xl(t,or,ar,cr,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new k,new k,new k,new k,new k,new k,new k,new k],ri=new k,ra=new bn,or=new k,ar=new k,cr=new k,Qi=new k,es=new k,Ss=new k,Qr=new k,oa=new k,aa=new k,Ts=new k;function xl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ts.fromArray(s,r);let a=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Vm=new bn,eo=new k,_l=new k,Cn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(eo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(_l)),this.expandByPoint(eo.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new k,vl=new k,ca=new k,ts=new k,yl=new k,la=new k,bl=new k,cs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vl.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ca),a=ts.dot(this.direction),c=-ts.dot(ca),l=ts.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*c-a,f=o*a-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(vl).addScaledVector(ca,f),p}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,i,r){yl.subVectors(t,e),la.subVectors(n,e),bl.crossVectors(yl,la);let o=this.direction.dot(bl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(la.crossVectors(ts,la));if(c<0)return null;let l=a*this.direction.dot(yl.cross(ts));if(l<0||c+l>o)return null;let u=-a*ts.dot(bl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class s{constructor(e,t,n,i,r,o,a,c,l,u,d,f,p,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,d,f,p,g,_,m)}set(e,t,n,i,r,o,a,c,l,u,d,f,p,g,_,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=i,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Gm)}lookAt(e,t,n){let i=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ns.crossVectors(n,Fn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ns.crossVectors(n,Fn)),ns.normalize(),ua.crossVectors(Fn,ns),i[0]=ns.x,i[4]=ua.x,i[8]=Fn.x,i[1]=ns.y,i[5]=ua.y,i[9]=Fn.y,i[2]=ns.z,i[6]=ua.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],v=n[3],S=n[7],x=n[11],w=n[15],T=i[0],A=i[4],E=i[8],b=i[12],y=i[1],M=i[5],C=i[9],I=i[13],P=i[2],L=i[6],D=i[10],B=i[14],U=i[3],O=i[7],V=i[11],X=i[15];return r[0]=o*T+a*y+c*P+l*U,r[4]=o*A+a*M+c*L+l*O,r[8]=o*E+a*C+c*D+l*V,r[12]=o*b+a*I+c*B+l*X,r[1]=u*T+d*y+f*P+p*U,r[5]=u*A+d*M+f*L+p*O,r[9]=u*E+d*C+f*D+p*V,r[13]=u*b+d*I+f*B+p*X,r[2]=g*T+_*y+m*P+h*U,r[6]=g*A+_*M+m*L+h*O,r[10]=g*E+_*C+m*D+h*V,r[14]=g*b+_*I+m*B+h*X,r[3]=v*T+S*y+x*P+w*U,r[7]=v*A+S*M+x*L+w*O,r[11]=v*E+S*C+x*D+w*V,r[15]=v*b+S*I+x*B+w*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-i*o*p+i*l*u-r*c*u)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+h*(-i*a*u-t*c*d+t*a*f+i*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],v=d*m*l-_*f*l+_*c*p-a*m*p-d*c*h+a*f*h,S=g*f*l-u*m*l-g*c*p+o*m*p+u*c*h-o*f*h,x=u*_*l-g*d*l+g*a*p-o*_*p-u*a*h+o*d*h,w=g*d*c-u*_*c-g*a*f+o*_*f+u*a*m-o*d*m,T=t*v+n*S+i*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=v*A,e[1]=(_*f*r-d*m*r-_*i*p+n*m*p+d*i*h-n*f*h)*A,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*h+n*c*h)*A,e[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*p-n*c*p)*A,e[4]=S*A,e[5]=(u*m*r-g*f*r+g*i*p-t*m*p-u*i*h+t*f*h)*A,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*h-t*c*h)*A,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*p+t*c*p)*A,e[8]=x*A,e[9]=(g*d*r-u*_*r-g*n*p+t*_*p+u*n*h-t*d*h)*A,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*h+t*a*h)*A,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*p-t*a*p)*A,e[12]=w*A,e[13]=(u*_*i-g*d*i+g*n*f-t*_*f-u*n*m+t*d*m)*A,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*A,e[15]=(o*d*i-u*a*i+u*n*c-t*d*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,g=r*d,_=o*u,m=o*d,h=a*d,v=c*l,S=c*u,x=c*d,w=n.x,T=n.y,A=n.z;return i[0]=(1-(_+h))*w,i[1]=(p+x)*w,i[2]=(g-S)*w,i[3]=0,i[4]=(p-x)*T,i[5]=(1-(f+h))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+S)*A,i[9]=(m-v)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=lr.set(i[0],i[1],i[2]).length(),o=lr.set(i[4],i[5],i[6]).length(),a=lr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],oi.copy(this);let l=1/r,u=1/o,d=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=li,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=li,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===li)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===fo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new k,oi=new it,Hm=new k(0,0,0),Gm=new k(1,1,1),ns=new k,ua=new k,Fn=new k,Wh=new it,Xh=new En,zn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,qh=new k,ur=new En,Di=new it,ha=new k,to=new k,Xm=new k,qm=new En,Yh=new k(1,0,0),Zh=new k(0,1,0),jh=new k(0,0,1),Kh={type:"added"},Ym={type:"removed"},hr={type:"childadded",child:null},Ml={type:"childremoved",child:null},mt=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new zn,n=new En,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new it},normalMatrix:{value:new ht}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(to,ha,this.up):Di.lookAt(ha,to,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),ur.setFromRotationMatrix(Di),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new k(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new k,Ui=new k,Sl=new k,Ni=new k,fr=new k,dr=new k,Jh=new k,Tl=new k,wl=new k,Al=new k,El=new pt,Cl=new pt,Rl=new pt,rs=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ai.subVectors(e,t),i.cross(ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ai.subVectors(i,t),Ui.subVectors(n,t),Sl.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Ui),c=ai.dot(Sl),l=Ui.dot(Ui),u=Ui.dot(Sl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return El.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),El.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Rl,r.z),o}static isFrontFacing(e,t,n,i){return ai.subVectors(n,t),Ui.subVectors(e,t),ai.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;fr.subVectors(i,n),dr.subVectors(r,n),Tl.subVectors(e,n);let c=fr.dot(Tl),l=dr.dot(Tl);if(c<=0&&l<=0)return t.copy(n);wl.subVectors(e,i);let u=fr.dot(wl),d=dr.dot(wl);if(u>=0&&d<=u)return t.copy(i);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fr,o);Al.subVectors(e,r);let p=fr.dot(Al),g=dr.dot(Al);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(dr,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Jh.subVectors(r,i),a=(d-u)/(d-u+(p-g)),t.copy(i).addScaledVector(Jh,a);let h=1/(m+_+f);return o=_*h,a=f*h,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Il(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=vt.workingColorSpace){if(e=_u(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Il(o,r,e+1/3),this.g=Il(o,r,e),this.b=Il(o,r,e-1/3)}return vt.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return vt.workingToColorSpace(pn.copy(this),e),Math.round(dt(pn.r*255,0,255))*65536+Math.round(dt(pn.g*255,0,255))*256+Math.round(dt(pn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(pn.copy(this),t);let n=pn.r,i=pn.g,r=pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Et){vt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,i=pn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(fa);let n=co(is.h,fa.h,t),i=co(is.s,fa.s,t),r=co(is.l,fa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ce;Ce.NAMES=dd;var Zm=0,Rn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Cs,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oi=jm();function jm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Km(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=dt(s,-65504,65504),Oi.floatView[0]=s;let e=Oi.uint32View[0],t=e>>23&511;return Oi.baseTable[t]+((e&8388607)>>Oi.shiftTable[t])}function Jm(s){let e=s>>10;return Oi.uint32View[0]=Oi.mantissaTable[Oi.offsetTable[e]+(s&1023)]+Oi.exponentTable[e],Oi.floatView[0]}var wr=class{static toHalfFloat(e){return Km(e)}static fromHalfFloat(e){return Jm(e)}},Yt=new k,da=new Xe,$m=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Da,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Da&&(e.usage=this.usage),e}};var mo=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=0,Yn=new it,Pl=new mt,pr=new k,On=new bn,no=new bn,nn=new k,bt=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vu(e)?go:mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(On.min,no.min),On.expandByPoint(nn),nn.addVectors(On.max,no.max),On.expandByPoint(nn)):(On.expandByPoint(no.min),On.expandByPoint(no.max))}On.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),nn.add(pr)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new k,c[E]=new k;let l=new k,u=new k,d=new k,f=new Xe,p=new Xe,g=new Xe,_=new k,m=new k;function h(E,b,y){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(l),d.sub(l),p.sub(f),g.sub(f);let M=1/(p.x*g.y-g.x*p.y);isFinite(M)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(M),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(M),a[E].add(_),a[b].add(_),a[y].add(_),c[E].add(m),c[b].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,b=v.length;E<b;++E){let y=v[E],M=y.start,C=y.count;for(let I=M,P=M+C;I<P;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new k,x=new k,w=new k,T=new k;function A(E){w.fromBufferAttribute(i,E),T.copy(w);let b=a[E];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(T,b);let M=x.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,M)}for(let E=0,b=v.length;E<b;++E){let y=v[E],M=y.start,C=y.count;for(let I=M,P=M+C;I<P;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,d=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new Tt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new it,ws=new cs,pa=new Cn,Qh=new k,ma=new k,ga=new k,xa=new k,Ll=new k,_a=new k,ef=new k,va=new k,ut=class extends mt{constructor(e=new bt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ll.fromBufferAttribute(d,e),o?_a.addScaledVector(Ll,u):_a.addScaledVector(Ll.sub(t),u))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(pa.containsPoint(ws.origin)===!1&&(ws.intersectSphere(pa,Qh)===null||ws.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&($h.copy(r).invert(),ws.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,w=S;x<w;x+=3){let T=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);i=ya(this,h,e,n,l,u,d,T,A,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let v=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);i=ya(this,o,e,n,l,u,d,v,S,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,w=S;x<w;x+=3){let T=x,A=x+1,E=x+2;i=ya(this,h,e,n,l,u,d,T,A,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){let v=m,S=m+1,x=m+2;i=ya(this,o,e,n,l,u,d,v,S,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function e0(s,e,t,n,i,r,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Bn,a),c===null)return null;va.copy(a),va.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:s}}function ya(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ma),s.getVertexPosition(c,ga),s.getVertexPosition(l,xa);let u=e0(s,e,t,n,ma,ga,xa,ef);if(u){let d=new k;rs.getBarycoord(ef,ma,ga,xa,d),i&&(u.uv=rs.getInterpolatedAttribute(i,a,c,l,d,new Xe)),r&&(u.uv1=rs.getInterpolatedAttribute(r,a,c,l,d,new Xe)),o&&(u.normal=rs.getInterpolatedAttribute(o,a,c,l,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};rs.getNormal(ma,ga,xa,f.normal),u.face=f,u.barycoord=d}return u}var Mn=class s extends bt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function g(_,m,h,v,S,x,w,T,A,E,b){let y=x/A,M=w/E,C=x/2,I=w/2,P=T/2,L=A+1,D=E+1,B=0,U=0,O=new k;for(let V=0;V<D;V++){let X=V*M-I;for(let W=0;W<L;W++){let Q=W*y-C;O[_]=Q*v,O[m]=X*S,O[h]=P,l.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[h]=T>0?1:-1,u.push(O.x,O.y,O.z),d.push(W/A),d.push(1-V/E),B+=1}}for(let V=0;V<E;V++)for(let X=0;X<A;X++){let W=f+X+L*V,Q=f+X+L*(V+1),Z=f+(X+1)+L*(V+1),te=f+(X+1)+L*V;c.push(W,Q,te),c.push(Q,Z,te),U+=6}a.addGroup(p,U,b),p+=U,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=Xs(s[t]);for(let i in n)e[i]=n[i]}return e}function t0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var qs={clone:Xs,merge:_n},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xo=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new k,tf=new Xe,nf=new Xe,zt=class extends xo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,Oa=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(mr,gr,e,t);i.layers=this.layers,this.add(i);let r=new zt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new zt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new zt(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new zt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new zt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends Gt{constructor(e=[],t=Hs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _o(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Xi});r.uniforms.tEquirect.value=t;let o=new ut(i,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Ht),new Oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},kt=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new k,Cr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var sf=new k,rf=new pt,of=new pt,r0=new k,af=new it,ba=new k,Dl=new Cn,cf=new it,Ul=new cs,yo=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gl,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ba),this.boundingSphere.expandByPoint(ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(i),e.ray.intersectsSphere(Dl)!==!1&&(cf.copy(i).invert(),Ul.copy(e.ray).applyMatrix4(cf),!(this.boundingBox!==null&&Ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ul)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;rf.fromBufferAttribute(i.attributes.skinIndex,e),of.fromBufferAttribute(i.attributes.skinWeight,e),sf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=of.getComponent(r);if(o!==0){let a=rf.getComponent(r);af.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(r0.copy(sf).applyMatrix4(af),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends Gt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=an,u=an,d,f){super(null,o,a,c,l,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lf=new it,o0=new it,bo=class s{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:o0;lf.multiplyMatrices(a,t[r]),lf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,Tn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ls=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new it,uf=new it,Ma=[],hf=new bn,a0=new it,io=new ut,so=new Cn,wt=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,a0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),hf.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),so.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xr),uf.multiplyMatrices(n,xr),io.matrixWorld=uf,io.raycast(e,Ma);for(let o=0,a=Ma.length;o<a;o++){let c=Ma[o];c.instanceId=r,c.object=this,t.push(c)}Ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(i*this.count),i,this.count,Fr,jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nl=new k,c0=new k,l0=new ht,mn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Nl.subVectors(n,t).cross(c0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l0.getNormalMatrix(e),i=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Cn,u0=new Xe(.5,.5),Sa=new k,Ir=class{constructor(e=new mn,t=new mn,n=new mn,i=new mn,r=new mn,o=new mn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],h=r[11],v=r[12],S=r[13],x=r[14],w=r[15];if(i[0].setComponents(l-o,p-u,h-g,w-v).normalize(),i[1].setComponents(l+o,p+u,h+g,w+v).normalize(),i[2].setComponents(l+a,p+d,h+_,w+S).normalize(),i[3].setComponents(l-a,p-d,h-_,w-S).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,p-f,h-m,w-x).normalize();else if(i[4].setComponents(l-c,p-f,h-m,w-x).normalize(),t===li)i[5].setComponents(l+c,p+f,h+m,w+x).normalize();else if(t===fo)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=u0.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Sa.x=i.normal.x>0?e.max.x:e.min.x,Sa.y=i.normal.y>0?e.max.y:e.min.y,Sa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new k,ka=new k,ff=new it,ro=new cs,Ta=new Cn,Fl=new k,df=new k,Us=class extends mt{constructor(e=new bt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)za.fromBufferAttribute(t,i-1),ka.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=za.distanceTo(ka);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;ff.copy(i).invert(),ro.copy(e.ray).applyMatrix4(ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let h=u.getX(_),v=u.getX(_+1),S=wa(this,e,ro,c,h,v,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(p),h=wa(this,e,ro,c,_,m,g-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let h=wa(this,e,ro,c,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=wa(this,e,ro,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(za.fromBufferAttribute(a,i),ka.fromBufferAttribute(a,r),t.distanceSqToSegment(za,ka,Fl,df)>n)return;Fl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Fl);if(!(l<e.near||l>e.far))return{distance:l,point:df.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var pf=new k,mf=new k,Ns=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)pf.fromBufferAttribute(t,i),mf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pf.distanceTo(mf);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hs=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gf=new it,Zl=new cs,Aa=new Cn,Ea=new k,Fs=class extends mt{constructor(e=new bt,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;gf.copy(i).invert(),Zl.copy(e.ray).applyMatrix4(gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){let m=l.getX(g);Ea.fromBufferAttribute(d,m),xf(Ea,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,_=p;g<_;g++)Ea.fromBufferAttribute(d,g),xf(Ea,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xf(s,e,t,n,i,r,o){let a=Zl.distanceSqToPoint(s);if(a<t){let c=new k;Zl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sn=class extends Gt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends Gt{constructor(e,t,n=Si,i,r,o,a=an,c=an,l,u=yr,d=1){if(u!==yr&&u!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},So=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xt=class s extends bt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],p=[],g=0,_=[],m=n/2,h=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2));function v(){let x=new k,w=new k,T=0,A=(t-e)/n;for(let E=0;E<=r;E++){let b=[],y=E/r,M=y*(t-e)+e;for(let C=0;C<=i;C++){let I=C/i,P=I*c+a,L=Math.sin(P),D=Math.cos(P);w.x=M*L,w.y=-y*n+m,w.z=M*D,d.push(w.x,w.y,w.z),x.set(L,A,D).normalize(),f.push(x.x,x.y,x.z),p.push(I,1-y),b.push(g++)}_.push(b)}for(let E=0;E<i;E++)for(let b=0;b<r;b++){let y=_[b][E],M=_[b+1][E],C=_[b+1][E+1],I=_[b][E+1];(e>0||b!==0)&&(u.push(y,M,I),T+=3),(t>0||b!==r-1)&&(u.push(M,C,I),T+=3)}l.addGroup(h,T,0),h+=T}function S(x){let w=g,T=new Xe,A=new k,E=0,b=x===!0?e:t,y=x===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let M=g;for(let C=0;C<=i;C++){let P=C/i*c+a,L=Math.cos(P),D=Math.sin(P);A.x=b*D,A.y=m*y,A.z=b*L,d.push(A.x,A.y,A.z),f.push(0,y,0),T.x=L*.5+.5,T.y=D*.5*y+.5,p.push(T.x,T.y),g++}for(let C=0;C<i;C++){let I=w+C,P=M+C;x===!0?u.push(P,P+1,I):u.push(P+1,P,I),E+=3}l.addGroup(h,E,x===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class s extends Xt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Va=class s extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new k,x=new k,w=new k;for(let T=0;T<t.length;T+=3)p(t[T+0],S),p(t[T+1],x),p(t[T+2],w),c(S,x,w,v)}function c(v,S,x,w){let T=w+1,A=[];for(let E=0;E<=T;E++){A[E]=[];let b=v.clone().lerp(x,E/T),y=S.clone().lerp(x,E/T),M=T-E;for(let C=0;C<=M;C++)C===0&&E===T?A[E][C]=b:A[E][C]=b.clone().lerp(y,C/M)}for(let E=0;E<T;E++)for(let b=0;b<2*(T-E)-1;b++){let y=Math.floor(b/2);b%2===0?(f(A[E][y+1]),f(A[E+1][y]),f(A[E][y])):(f(A[E][y+1]),f(A[E+1][y+1]),f(A[E+1][y]))}}function l(v){let S=new k;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){let v=new k;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=m(v)/2/Math.PI+.5,w=h(v)/Math.PI+.5;o.push(x,1-w)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],w=o[v+4],T=Math.max(S,x,w),A=Math.min(S,x,w);T>.9&&A<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){let x=v*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let v=new k,S=new k,x=new k,w=new k,T=new Xe,A=new Xe,E=new Xe;for(let b=0,y=0;b<r.length;b+=9,y+=6){v.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),w.copy(v).add(S).add(x).divideScalar(3);let M=m(w);_(T,y+0,v,M),_(A,y+2,S,M),_(E,y+4,x,M)}}function _(v,S,x,w){w<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Xe:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],r=[],o=[],a=new k,c=new it;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(dt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},To=class extends Zn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Xe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ha=class extends To{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ca=new k,Ol=new bu,Bl=new bu,zl=new bu,fi=class extends Zn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Ca.subVectors(i[0],i[1]).add(i[0]),l=Ca);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ca.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ol.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,g,_,m),Bl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,g,_,m),zl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Bl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),zl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Ol.calc(c),Bl.calc(c),zl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _f(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function h0(s,e){let t=1-s;return t*t*e}function f0(s,e){return 2*(1-s)*s*e}function d0(s,e){return s*s*e}function lo(s,e,t,n){return h0(s,e)+f0(s,t)+d0(s,n)}function p0(s,e){let t=1-s;return t*t*t*e}function m0(s,e){let t=1-s;return 3*t*t*s*e}function g0(s,e){return 3*(1-s)*s*s*e}function x0(s,e){return s*s*s*e}function uo(s,e,t,n,i){return p0(s,e)+m0(s,t)+g0(s,n)+x0(s,i)}var Ga=class extends Zn{constructor(e=new Xe,t=new Xe,n=new Xe,i=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Xe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,i.x,r.x,o.x,a.x),uo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Zn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,i.x,r.x,o.x,a.x),uo(e,i.y,r.y,o.y,a.y),uo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Zn{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Zn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Zn{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,i.x,r.x,o.x),lo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Zn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,i.x,r.x,o.x),lo(e,i.y,r.y,o.y),lo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(_f(a,c.x,l.x,u.x,d.x),_f(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Xe().fromArray(i))}return this}},_0=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:fi,CubicBezierCurve:Ga,CubicBezierCurve3:Wa,EllipseCurve:To,LineCurve:Xa,LineCurve3:qa,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:wo,SplineCurve:Za});var Ao=class s extends Va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Vt=class s extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){let v=h*f-o;for(let S=0;S<l;S++){let x=S*d-r;g.push(x,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let v=0;v<a;v++){let S=v+l*h,x=v+l*(h+1),w=v+1+l*(h+1),T=v+1+l*h;p.push(S,x,T),p.push(x,w,T)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var kn=class s extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new k,f=new k,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){let v=[],S=h/n,x=0;h===0&&o===0?x=.5/t:h===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let T=w/t;d.x=-e*Math.cos(i+T*r)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(i+T*r)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(T+x,1-S),v.push(l++)}u.push(v)}for(let h=0;h<n;h++)for(let v=0;v<t;v++){let S=u[h][v+1],x=u[h][v],w=u[h+1][v],T=u[h+1][v+1];(h!==0||o>0)&&p.push(S,x,T),(h!==n-1||c<Math.PI)&&p.push(x,w,T)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class s extends bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new k,d=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let _=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,h=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(_,m,v),o.push(m,h,v)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zs=class s extends bt{constructor(e=new wo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Xe,u=new k,d=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),v(),h()}function m(S){u=e.getPointAt(S/t,u);let x=o.normals[S],w=o.binormals[S];for(let T=0;T<=i;T++){let A=T/i*Math.PI*2,E=Math.sin(A),b=-Math.cos(A);c.x=b*x.x+E*w.x,c.y=b*x.y+E*w.y,c.z=b*x.z+E*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function h(){for(let S=1;S<=t;S++)for(let x=1;x<=i;x++){let w=(i+1)*(S-1)+(x-1),T=(i+1)*S+(x-1),A=(i+1)*S+x,E=(i+1)*(S-1)+x;g.push(w,T,E),g.push(T,A,E)}}function v(){for(let S=0;S<=t;S++)for(let x=0;x<=i;x++)l.x=S/t,l.y=x/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new _0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rt=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ja=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function v0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function y0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function vf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function pd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ja=class extends ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,a=2*t-n;break;case ql:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=e,c=2*n-t;break;case ql:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,h=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let w=0;w!==a;++w)r[w]=h*o[u+w]+v*o[l+w]+S*o[c+w]+x*o[d+w];return r}},$a=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},Qa=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&v0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ps;var Vi=class extends In{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Is;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Eo.prototype.ValueTypeName="color";var _i=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};_i.prototype.ValueTypeName="number";var ec=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)En.slerpFlat(r,0,o,l-a,o,l,c);return r}},vi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends In{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Is;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};yi.prototype.ValueTypeName="vector";var Co=class{constructor(e="",t=-1,n=[],i=ed){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(M0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=y0(c);c=vf(c,1,u),l=vf(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=i[d];f||(i[d]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,p,g,_){if(p.length!==0){let m=[],h=[];pd(p,m,h,g),m.length!==0&&_.push(new d(f,m,h))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let f=l[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)p[f[g].morphTargets[_]]=-1;for(let _ in p){let m=[],h=[];for(let v=0;v!==f[g].morphTargets.length;++v){let S=f[g];m.push(S.time),h.push(S.morphTarget===_?1:0)}i.push(new _i(".morphTargetInfluence["+_+"]",m,h))}c=p.length*o}else{let p=".bones["+t[d].name+"]";n(yi,p+".position",f,"pos",i),n(vi,p+".quaternion",f,"rot",i),n(yi,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Eo;case"quaternion":return vi;case"bool":case"boolean":return Vi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function M0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=b0(s.type);if(s.times===void 0){let t=[],n=[];pd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var gi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},tc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},md=new tc,bi=class{constructor(e){this.manager=e!==void 0?e:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},jl=class extends Error{constructor(e,t){super(e),this.response=t}},Pr=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:i});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Fi[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,_=0,m=new ReadableStream({start(h){v();function v(){d.read().then(({done:S,value:x})=>{if(S)h.close();else{_+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let T=0,A=u.length;T<A;T++){let E=u[T];E.onProgress&&E.onProgress(w)}h.enqueue(x),v()}},S=>{h.error(S)})}}});return new Response(m)}else throw new jl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{gi.add(`file:${e}`,l);let u=Fi[e];delete Fi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,fs=class extends bi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=_r.get(o);d===void 0&&(d=[],_r.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=br("img");function c(){u(),t&&t(this);let d=_r.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),gi.remove(`image:${e}`);let f=_r.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(d)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ks=class extends bi{constructor(e){super(e)}load(e,t,n,i){let r=new Gt,o=new fs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Vs=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ro=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new it,yf=new k,bf=new k,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kl=class extends Io{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ls*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Po=class extends Vs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mf=new it,oo=new k,Vl=new k,Jl=class extends Io{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(oo),Vl.copy(n.position),Vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vl),n.updateMatrixWorld(),i.makeTranslation(-oo.x,-oo.y,-oo.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}},Lo=class extends Vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gi=class extends xo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$l=class extends Io{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Hl=new WeakMap,Do=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Hl.has(o)===!0)i&&i(Hl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Hl.set(c,l),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mu="\\[\\]\\.:\\/",S0=new RegExp("["+Mu+"]","g"),Su="[^"+Mu+"]",T0="[^"+Mu.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Su),A0=/(WCOD+)?/.source.replace("WCOD",T0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),R0=new RegExp("^"+w0+A0+E0+C0+"$"),I0=["material","materials","bones","map"],Ql=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(e){let t=R0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);I0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Ql;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var Sf=new it,Uo=class{constructor(e,t,n=0,i=1/0){this.ray=new cs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,n=[]){return eu(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)eu(e[i],this,n,t);return n.sort(Tf),n}};function Tf(s,e){return s.distance-e.distance}function eu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)eu(r[o],e,t,!0)}}function Tu(s,e,t,n){let i=P0(n);switch(t){case hu:return s*e;case Fr:return s*e/i.components*i.byteLength;case xc:return s*e/i.components*i.byteLength;case du:return s*e*2/i.components*i.byteLength;case _c:return s*e*2/i.components*i.byteLength;case fu:return s*e*3/i.components*i.byteLength;case Tn:return s*e*4/i.components*i.byteLength;case vc:return s*e*4/i.components*i.byteLength;case Oo:case Bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zo:case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bc:case Sc:return Math.max(s,16)*Math.max(e,8)/4;case yc:case Mc:return Math.max(s,8)*Math.max(e,8)/2;case Tc:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Hc:case Gc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qc:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(s){switch(s){case Vn:case au:return{byteLength:1,components:1};case Dr:case cu:case Kn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Si:case pc:case jn:return{byteLength:4,components:1};case lu:case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function D0(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ox=`#define TOON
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
}`,ax=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:U0,alphahash_pars_fragment:N0,alphamap_fragment:F0,alphamap_pars_fragment:O0,alphatest_fragment:B0,alphatest_pars_fragment:z0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:$0,color_fragment:Q0,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:cg,emissivemap_pars_fragment:lg,colorspace_fragment:ug,colorspace_pars_fragment:hg,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:_g,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Tg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ug,lights_fragment_end:Ng,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Zg,morphtarget_pars_vertex:jg,morphtarget_vertex:Kg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Qg,normal_pars_vertex:e1,normal_vertex:t1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:c1,premultiplied_alpha_fragment:l1,project_vertex:u1,dithering_fragment:h1,dithering_pars_fragment:f1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:_1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:b1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:T1,tonemapping_fragment:w1,tonemapping_pars_fragment:A1,transmission_fragment:E1,transmission_pars_fragment:C1,uv_pars_fragment:R1,uv_pars_vertex:I1,uv_vertex:P1,worldpos_vertex:L1,background_vert:D1,background_frag:U1,backgroundCube_vert:N1,backgroundCube_frag:F1,cube_vert:O1,cube_frag:B1,depth_vert:z1,depth_frag:k1,distanceRGBA_vert:V1,distanceRGBA_frag:H1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:Z1,meshlambert_vert:j1,meshlambert_frag:K1,meshmatcap_vert:J1,meshmatcap_frag:$1,meshnormal_vert:Q1,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:ax,points_frag:cx,shadow_vert:lx,shadow_frag:ux,sprite_vert:hx,sprite_frag:fx},Ne={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ti={basic:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:_n([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:_n([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:_n([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:_n([Ne.points,Ne.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:_n([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:_n([Ne.common,Ne.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:_n([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:_n([Ne.sprite,Ne.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:_n([Ne.common,Ne.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:_n([Ne.lights,Ne.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ti.physical={uniforms:_n([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Zc={r:0,b:0,g:0},Ys=new zn,dx=new it;function px(s,e,t,n,i,r,o){let a=new Ce(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function _(S){let x=!1,w=g(S);w===null?h(a,c):w&&w.isColor&&(h(w,1),x=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===Fo)?(u===void 0&&(u=new ut(new Mn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Xs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ys.copy(x.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Ys)),u.material.toneMapped=vt.getTransfer(w.colorSpace)!==Lt,(d!==w||f!==w.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=w,f=w.version,p=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ut(new Vt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Xs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=vt.getTransfer(w.colorSpace)!==Lt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=w,f=w.version,p=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function h(S,x){S.getRGB(Zc,yu(s)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,h(a,c)},render:_,addToRenderList:m,dispose:v}}function mx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,M,C,I,P){let L=!1,D=d(I,C,M);r!==D&&(r=D,l(r.object)),L=p(y,I,C,P),L&&g(y,I,C,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(y,M,C,I),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function d(y,M,C){let I=C.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let L=P[M.id];L===void 0&&(L={},P[M.id]=L);let D=L[I];return D===void 0&&(D=f(c()),L[I]=D),D}function f(y){let M=[],C=[],I=[];for(let P=0;P<t;P++)M[P]=0,C[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:I,object:y,attributes:{},index:null}}function p(y,M,C,I){let P=r.attributes,L=M.attributes,D=0,B=C.getAttributes();for(let U in B)if(B[U].location>=0){let V=P[U],X=L[U];if(X===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),V===void 0||V.attribute!==X||X&&V.data!==X.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function g(y,M,C,I){let P={},L=M.attributes,D=0,B=C.getAttributes();for(let U in B)if(B[U].location>=0){let V=L[U];V===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));let X={};X.attribute=V,V&&V.data&&(X.data=V.data),P[U]=X,D++}r.attributes=P,r.attributesNum=D,r.index=I}function _(){let y=r.newAttributes;for(let M=0,C=y.length;M<C;M++)y[M]=0}function m(y){h(y,0)}function h(y,M){let C=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;C[y]=1,I[y]===0&&(s.enableVertexAttribArray(y),I[y]=1),P[y]!==M&&(s.vertexAttribDivisor(y,M),P[y]=M)}function v(){let y=r.newAttributes,M=r.enabledAttributes;for(let C=0,I=M.length;C<I;C++)M[C]!==y[C]&&(s.disableVertexAttribArray(C),M[C]=0)}function S(y,M,C,I,P,L,D){D===!0?s.vertexAttribIPointer(y,M,C,P,L):s.vertexAttribPointer(y,M,C,I,P,L)}function x(y,M,C,I){_();let P=I.attributes,L=C.getAttributes(),D=M.defaultAttributeValues;for(let B in L){let U=L[B];if(U.location>=0){let O=P[B];if(O===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),O!==void 0){let V=O.normalized,X=O.itemSize,W=e.get(O);if(W===void 0)continue;let Q=W.buffer,Z=W.type,te=W.bytesPerElement,H=Z===s.INT||Z===s.UNSIGNED_INT||O.gpuType===pc;if(O.isInterleavedBufferAttribute){let G=O.data,j=G.stride,ue=O.offset;if(G.isInstancedInterleavedBuffer){for(let fe=0;fe<U.locationSize;fe++)h(U.location+fe,G.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let fe=0;fe<U.locationSize;fe++)m(U.location+fe);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let fe=0;fe<U.locationSize;fe++)S(U.location+fe,X/U.locationSize,Z,V,j*te,(ue+X/U.locationSize*fe)*te,H)}else{if(O.isInstancedBufferAttribute){for(let G=0;G<U.locationSize;G++)h(U.location+G,O.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let G=0;G<U.locationSize;G++)m(U.location+G);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let G=0;G<U.locationSize;G++)S(U.location+G,X/U.locationSize,Z,V,X*te,X/U.locationSize*G*te,H)}}else if(D!==void 0){let V=D[B];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(U.location,V);break;case 3:s.vertexAttrib3fv(U.location,V);break;case 4:s.vertexAttrib4fv(U.location,V);break;default:s.vertexAttrib1fv(U.location,V)}}}}v()}function w(){E();for(let y in n){let M=n[y];for(let C in M){let I=M[C];for(let P in I)u(I[P].object),delete I[P];delete M[C]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let M=n[y.id];for(let C in M){let I=M[C];for(let P in I)u(I[P].object),delete I[P];delete M[C]}delete n[y.id]}function A(y){for(let M in n){let C=n[M];if(C[y.id]===void 0)continue;let I=C[y.id];for(let P in I)u(I[P].object),delete I[P];delete C[y.id]}}function E(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function gx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Tn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==jn&&!E)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),h=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function _x(s){let e=this,t=null,n=0,i=!1,r=!1,o=new mn,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,S=v*4,x=h.clippingState||null;c.value=x,x=u(g,f,S,p);for(let w=0;w!==S;++w)x[w]=t[w];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let h=p+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,x=p;S!==_;++S,x+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function vx(s){let e=new WeakMap;function t(o,a){return a===ps?o.mapping=Hs:a===fc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ps||a===fc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ba(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zr=4,gd=[.125,.215,.35,.446,.526,.582],Ks=20,wu=new Gi,xd=new Ce,Au=null,Eu=0,Cu=0,Ru=!1,js=(1+Math.sqrt(5))/2,Br=1/js,_d=[new k(-js,Br,0),new k(js,Br,0),new k(-Br,0,js),new k(Br,0,js),new k(0,js,-Br),new k(0,js,Br),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],yx=new k,Jc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=yx}=r;Au=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Au,Eu,Cu),this._renderer.xr.enabled=Ru,e.scissorTest=!1,jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Au=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Kn,format:Tn,colorSpace:cn,depthBuffer:!1},i=vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bx(r)),this._blurMaterial=Mx(r,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,wu)}_sceneToCubeUV(e,t,n,i,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(xd),d.toneMapping=qi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let _=new yt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new ut(new Mn,_),h=!1,v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,h=!0):(_.color.copy(xd),h=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let w=this._cubeSize;jc(i,x*w,S>2?w:0,w,w),d.setRenderTarget(i),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Hs||e.mapping===Gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;jc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,wu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_d[(i-r-1)%_d.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ut(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ks-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Ks;m>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);let h=[],v=0;for(let A=0;A<Ks;++A){let E=A/_,b=Math.exp(-E*E/2);h.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<h.length;A++)h[A]=h[A]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let x=this._sizeLods[i],w=3*x*(i>S-zr?i-S+zr:0),T=4*(this._cubeSize-x);jc(t,w,T,3*x,2*x),c.setRenderTarget(t),c.render(d,wu)}};function bx(s){let e=[],t=[],n=[],i=s,r=s-zr+1+gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-zr?c=gd[o-s+zr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,h=1,v=new Float32Array(_*g*p),S=new Float32Array(m*g*p),x=new Float32Array(h*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,E=T>2?0:-1,b=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];v.set(b,_*g*T),S.set(f,m*g*T);let y=[T,T,T,T,T,T];x.set(y,h*g*T)}let w=new bt;w.setAttribute("position",new Tt(v,_)),w.setAttribute("uv",new Tt(S,m)),w.setAttribute("faceIndex",new Tt(x,h)),e.push(w),i>zr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vd(s,e,t){let n=new xn(s,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Mx(s,e,t){let n=new Float32Array(Ks),i=new k(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function yd(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function bd(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function Sx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ps||c===fc,u=c===Hs||c===Gs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Jc(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new Jc(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wx(s,e,t,n){let i={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let S=0,x=v.length;S<x;S+=3){let w=v[S+0],T=v[S+1],A=v[S+2];f.push(w,T,T,A,A,w)}}else if(g!==void 0){let v=g.array;_=g.version;for(let S=0,x=v.length/3-1;S<x;S+=3){let w=S+0,T=S+1,A=S+2;f.push(w,T,T,A,A,w)}}else return;let m=new(vu(f)?go:mo)(f,1);m.version=_;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Ax(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let h=0;for(let v=0;v<g;v++)h+=p[v]*_[v];t.update(h,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ex(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cx(s,e,t){let n=new WeakMap,i=new pt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*d),A=new po(T,x,w,d);A.type=jn,A.needsUpdate=!0;let E=S*4;for(let y=0;y<d;y++){let M=m[y],C=h[y],I=v[y],P=x*w*4*y;for(let L=0;L<M.count;L++){let D=L*E;p===!0&&(i.fromBufferAttribute(M,L),T[P+D+0]=i.x,T[P+D+1]=i.y,T[P+D+2]=i.z,T[P+D+3]=0),g===!0&&(i.fromBufferAttribute(C,L),T[P+D+4]=i.x,T[P+D+5]=i.y,T[P+D+6]=i.z,T[P+D+7]=0),_===!0&&(i.fromBufferAttribute(I,L),T[P+D+8]=i.x,T[P+D+9]=i.y,T[P+D+10]=i.z,T[P+D+11]=I.itemSize===4?i.w:1)}}f={count:d,texture:A,size:new Xe(x,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Rx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var kd=new Gt,Md=new Os(1,1),Vd=new po,Hd=new Fa,Gd=new _o,Sd=[],Td=[],wd=new Float32Array(16),Ad=new Float32Array(9),Ed=new Float32Array(4);function Vr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Sd[i];if(r===void 0&&(r=new Float32Array(i),Sd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qc(s,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ix(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Jt(t,e)}}function Lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Jt(t,e)}}function Dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Jt(t,e)}}function Ux(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Ed.set(n),s.uniformMatrix2fv(this.addr,!1,Ed),Jt(t,n)}}function Nx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Ad.set(n),s.uniformMatrix3fv(this.addr,!1,Ad),Jt(t,n)}}function Fx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;wd.set(n),s.uniformMatrix4fv(this.addr,!1,wd),Jt(t,n)}}function Ox(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Jt(t,e)}}function zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Jt(t,e)}}function kx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Jt(t,e)}}function Vx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Jt(t,e)}}function Gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Jt(t,e)}}function Wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Jt(t,e)}}function Xx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Md.compareFunction=gu,r=Md):r=kd,t.setTexture2D(e||r,i)}function qx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hd,i)}function Yx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gd,i)}function Zx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vd,i)}function jx(s){switch(s){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Ux;case 35675:return Nx;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Vx;case 36294:return Hx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Kx(s,e){s.uniform1fv(this.addr,e)}function Jx(s,e){let t=Vr(e,this.size,2);s.uniform2fv(this.addr,t)}function $x(s,e){let t=Vr(e,this.size,3);s.uniform3fv(this.addr,t)}function Qx(s,e){let t=Vr(e,this.size,4);s.uniform4fv(this.addr,t)}function e_(s,e){let t=Vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function t_(s,e){let t=Vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function n_(s,e){let t=Vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function i_(s,e){s.uniform1iv(this.addr,e)}function s_(s,e){s.uniform2iv(this.addr,e)}function r_(s,e){s.uniform3iv(this.addr,e)}function o_(s,e){s.uniform4iv(this.addr,e)}function a_(s,e){s.uniform1uiv(this.addr,e)}function c_(s,e){s.uniform2uiv(this.addr,e)}function l_(s,e){s.uniform3uiv(this.addr,e)}function u_(s,e){s.uniform4uiv(this.addr,e)}function h_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kd,r[o])}function f_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hd,r[o])}function d_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gd,r[o])}function p_(s,e,t){let n=this.cache,i=e.length,r=Qc(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Vd,r[o])}function m_(s){switch(s){case 5126:return Kx;case 35664:return Jx;case 35665:return $x;case 35666:return Qx;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jx(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Cd(s,e){s.seq.push(e),s.map[e.id]=e}function g_(s,e,t){let n=s.name,i=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Cd(t,l===void 0?new Pu(a,s,e):new Lu(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Du(a),Cd(t,d)),t=d}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);g_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Rd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var x_=37297,__=0;function v_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Id=new ht;function y_(s){vt._getMatrix(Id,vt.workingColorSpace,s);let e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(s)){case ho:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v_(s.getShaderSource(e),a)}else return r}function b_(s,e){let t=y_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M_(s,e){let t;switch(e){case Yf:t="Linear";break;case Zf:t="Reinhard";break;case jf:t="Cineon";break;case hc:t="ACESFilmic";break;case Jf:t="AgX";break;case $f:t="Neutral";break;case Kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new k;function S_(){vt.getLuminanceCoefficients(Kc);let s=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function w_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ho(s){return s!==""}function Ld(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(s){return s.replace(E_,R_)}var C_=new Map;function R_(s,e){let t=gt[e];if(t===void 0){let n=C_.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(s){return s.replace(I_,P_)}function P_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function L_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function D_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function N_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ru:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case qf:e="ENVMAP_BLENDING_ADD";break}return e}function F_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=L_(t),l=D_(t),u=U_(t),d=N_(t),f=F_(t),p=T_(t),g=w_(r),_=i.createProgram(),m,h,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),h.length>0&&(h+=`
`)):(m=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),h=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?gt.tonemapping_pars_fragment:"",t.toneMapping!==qi?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Uu(o),o=Ld(o,t),o=Dd(o,t),a=Uu(a),a=Ld(a,t),a=Dd(a,t),o=Ud(o),a=Ud(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=v+m+o,x=v+h+a,w=Rd(i,i.VERTEX_SHADER,S),T=Rd(i,i.FRAGMENT_SHADER,x);i.attachShader(_,w),i.attachShader(_,T),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(M){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(_)||"",I=i.getShaderInfoLog(w)||"",P=i.getShaderInfoLog(T)||"",L=C.trim(),D=I.trim(),B=P.trim(),U=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,T);else{let V=Pd(i,w,"vertex"),X=Pd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+L+`
`+V+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||B==="")&&(O=!1);O&&(M.diagnostics={runnable:U,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:h}})}i.deleteShader(w),i.deleteShader(T),E=new kr(i,_),b=A_(i,_)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,x_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var B_=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function z_(s,e,t,n,i,r,o){let a=new Tr,c=new Nu,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,M,C,I){let P=C.fog,L=I.geometry,D=b.isMeshStandardMaterial?C.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||D),U=B&&B.mapping===Fo?B.image.height:null,O=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=V!==void 0?V.length:0,W=0;L.morphAttributes.position!==void 0&&(W=1),L.morphAttributes.normal!==void 0&&(W=2),L.morphAttributes.color!==void 0&&(W=3);let Q,Z,te,H;if(O){let Mt=Ti[O];Q=Mt.vertexShader,Z=Mt.fragmentShader}else Q=b.vertexShader,Z=b.fragmentShader,c.update(b),te=c.getVertexShaderID(b),H=c.getFragmentShaderID(b);let G=s.getRenderTarget(),j=s.state.buffers.depth.getReversed(),ue=I.isInstancedMesh===!0,fe=I.isBatchedMesh===!0,Ie=!!b.map,Ye=!!b.matcap,F=!!B,he=!!b.aoMap,me=!!b.lightMap,ae=!!b.bumpMap,ee=!!b.normalMap,Ae=!!b.displacementMap,ie=!!b.emissiveMap,ge=!!b.metalnessMap,Le=!!b.roughnessMap,Ge=b.anisotropy>0,z=b.clearcoat>0,R=b.dispersion>0,q=b.iridescence>0,ne=b.sheen>0,de=b.transmission>0,le=Ge&&!!b.anisotropyMap,Ze=z&&!!b.clearcoatMap,re=z&&!!b.clearcoatNormalMap,Ue=z&&!!b.clearcoatRoughnessMap,je=q&&!!b.iridescenceMap,ye=q&&!!b.iridescenceThicknessMap,Oe=ne&&!!b.sheenColorMap,nt=ne&&!!b.sheenRoughnessMap,qe=!!b.specularMap,Fe=!!b.specularColorMap,lt=!!b.specularIntensityMap,Y=de&&!!b.transmissionMap,be=de&&!!b.thicknessMap,De=!!b.gradientMap,We=!!b.alphaMap,_e=b.alphaTest>0,pe=!!b.alphaHash,ze=!!b.extensions,at=qi;b.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(at=s.toneMapping);let Rt={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:Q,fragmentShader:Z,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:fe,batchingColor:fe&&I._colorsTexture!==null,instancing:ue,instancingColor:ue&&I.instanceColor!==null,instancingMorph:ue&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:cn,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:Ye,envMap:F,envMapMode:F&&B.mapping,envMapCubeUVHeight:U,aoMap:he,lightMap:me,bumpMap:ae,normalMap:ee,displacementMap:f&&Ae,emissiveMap:ie,normalMapObjectSpace:ee&&b.normalMapType===id,normalMapTangentSpace:ee&&b.normalMapType===mu,metalnessMap:ge,roughnessMap:Le,anisotropy:Ge,anisotropyMap:le,clearcoat:z,clearcoatMap:Ze,clearcoatNormalMap:re,clearcoatRoughnessMap:Ue,dispersion:R,iridescence:q,iridescenceMap:je,iridescenceThicknessMap:ye,sheen:ne,sheenColorMap:Oe,sheenRoughnessMap:nt,specularMap:qe,specularColorMap:Fe,specularIntensityMap:lt,transmission:de,transmissionMap:Y,thicknessMap:be,gradientMap:De,opaque:b.transparent===!1&&b.blending===Cs&&b.alphaToCoverage===!1,alphaMap:We,alphaTest:_e,alphaHash:pe,combine:b.combine,mapUv:Ie&&_(b.map.channel),aoMapUv:he&&_(b.aoMap.channel),lightMapUv:me&&_(b.lightMap.channel),bumpMapUv:ae&&_(b.bumpMap.channel),normalMapUv:ee&&_(b.normalMap.channel),displacementMapUv:Ae&&_(b.displacementMap.channel),emissiveMapUv:ie&&_(b.emissiveMap.channel),metalnessMapUv:ge&&_(b.metalnessMap.channel),roughnessMapUv:Le&&_(b.roughnessMap.channel),anisotropyMapUv:le&&_(b.anisotropyMap.channel),clearcoatMapUv:Ze&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:nt&&_(b.sheenRoughnessMap.channel),specularMapUv:qe&&_(b.specularMap.channel),specularColorMapUv:Fe&&_(b.specularColorMap.channel),specularIntensityMapUv:lt&&_(b.specularIntensityMap.channel),transmissionMapUv:Y&&_(b.transmissionMap.channel),thicknessMapUv:be&&_(b.thicknessMap.channel),alphaMapUv:We&&_(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ee||Ge),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ie||We),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&M.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&vt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&vt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ct,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function h(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let M in b.defines)y.push(M),y.push(b.defines[M]);return b.isRawShaderMaterial===!1&&(v(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function v(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let y=g[b.type],M;if(y){let C=Ti[y];M=qs.clone(C.uniforms)}else M=b.uniforms;return M}function w(b,y){let M;for(let C=0,I=u.length;C<I;C++){let P=u[C];if(P.cacheKey===y){M=P,++M.usedTimes;break}}return M===void 0&&(M=new O_(s,y,b,r),u.push(M)),M}function T(b){if(--b.usedTimes===0){let y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:E}}function k_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function V_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Fd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Od(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,p,g,_,m){let h=s[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function a(d,f,p,g,_,m){let h=o(d,f,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?i.push(h):t.push(h)}function c(d,f,p,g,_,m){let h=o(d,f,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?i.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||V_),n.length>1&&n.sort(f||Fd),i.length>1&&i.sort(f||Fd)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function H_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Od,s.set(n,[o])):i>=r.length?(o=new Od,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function G_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ce};break;case"SpotLight":t={position:new k,direction:new k,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function W_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var X_=0;function q_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Y_(s){let e=new G_,t=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,r=new it,o=new it;function a(l){let u=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,v=0,S=0,x=0,w=0,T=0,A=0;l.sort(q_);for(let b=0,y=l.length;b<y;b++){let M=l[b],C=M.color,I=M.intensity,P=M.distance,L=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=C.r*I,d+=C.g*I,f+=C.b*I;else if(M.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(M.sh.coefficients[D],I);A++}else if(M.isDirectionalLight){let D=e.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let B=M.shadow,U=t.get(M);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=M.shadow.matrix,v++}n.directional[p]=D,p++}else if(M.isSpotLight){let D=e.get(M);D.position.setFromMatrixPosition(M.matrixWorld),D.color.copy(C).multiplyScalar(I),D.distance=P,D.coneCos=Math.cos(M.angle),D.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),D.decay=M.decay,n.spot[_]=D;let B=M.shadow;if(M.map&&(n.spotLightMap[w]=M.map,w++,B.updateMatrices(M),M.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,M.castShadow){let U=t.get(M);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=L,x++}_++}else if(M.isRectAreaLight){let D=e.get(M);D.color.copy(C).multiplyScalar(I),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=D,m++}else if(M.isPointLight){let D=e.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),D.distance=M.distance,D.decay=M.decay,M.castShadow){let B=M.shadow,U=t.get(M);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=M.shadow.matrix,S++}n.point[g]=D,g++}else if(M.isHemisphereLight){let D=e.get(M);D.skyColor.copy(M.color).multiplyScalar(I),D.groundColor.copy(M.groundColor).multiplyScalar(I),n.hemi[h]=D,h++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==h||E.numDirectionalShadows!==v||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==w||E.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.directionalLength=p,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=h,E.numDirectionalShadows=v,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=w,E.numLightProbes=A,n.version=X_++)}function c(l,u){let d=0,f=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let h=0,v=l.length;h<v;h++){let S=l[h];if(S.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Bd(s){let e=new Y_(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Z_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Bd(s),e.set(i,[a])):r>=o.length?(a=new Bd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`;function J_(s,e,t){let n=new Ir,i=new Xe,r=new Xe,o=new pt,a=new ja({depthPacking:nd}),c=new Ka,l={},u=t.maxTextureSize,d={[Bn]:un,[un]:Bn,[Ct]:Ct},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:j_,fragmentShader:K_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let h=this.type;this.render=function(T,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),M=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Xi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=h!==Mi&&this.type===Mi,P=h===Mi&&this.type!==Mi;for(let L=0,D=T.length;L<D;L++){let B=T[L],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let O=U.getFrameExtents();if(i.multiply(O),r.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/O.x),i.x=r.x*O.x,U.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/O.y),i.y=r.y*O.y,U.mapSize.y=r.y)),U.map===null||I===!0||P===!0){let X=this.type!==Mi?{minFilter:an,magFilter:an}:{};U.map!==null&&U.map.dispose(),U.map=new xn(i.x,i.y,X),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();let V=U.getViewportCount();for(let X=0;X<V;X++){let W=U.getViewport(X);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o),U.updateMatrices(B,X),n=U.getFrustum(),x(A,E,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===Mi&&v(U,E),U.needsUpdate=!1}h=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,M)};function v(T,A){let E=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,E,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,E,p,_,null)}function S(T,A,E,b){let y=null,M=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)y=M;else if(y=E.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=y.uuid,I=A.uuid,P=l[C];P===void 0&&(P={},l[C]=P);let L=P[I];L===void 0&&(L=y.clone(),P[I]=L,A.addEventListener("dispose",w)),y=L}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Mi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=s.properties.get(y);C.light=E}return y}function x(T,A,E,b,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Mi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=e.update(T),P=T.material;if(Array.isArray(P)){let L=I.groups;for(let D=0,B=L.length;D<B;D++){let U=L[D],O=P[U.materialIndex];if(O&&O.visible){let V=S(T,O,b,y);T.onBeforeShadow(s,T,A,E,I,V,U),s.renderBufferDirect(E,null,I,V,T,U),T.onAfterShadow(s,T,A,E,I,V,U)}}}else if(P.visible){let L=S(T,P,b,y);T.onBeforeShadow(s,T,A,E,I,L,null),s.renderBufferDirect(E,null,I,L,T,null),T.onAfterShadow(s,T,A,E,I,L,null)}}let C=T.children;for(let I=0,P=C.length;I<P;I++)x(C[I],A,E,b,y)}function w(T){T.target.removeEventListener("dispose",w);for(let E in l){let b=l[E],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var $_={[sc]:rc,[oc]:lc,[ac]:uc,[Rs]:cc,[rc]:sc,[lc]:oc,[uc]:ac,[cc]:Rs};function Q_(s,e){function t(){let Y=!1,be=new pt,De=null,We=new pt(0,0,0,0);return{setMask:function(_e){De!==_e&&!Y&&(s.colorMask(_e,_e,_e,_e),De=_e)},setLocked:function(_e){Y=_e},setClear:function(_e,pe,ze,at,Rt){Rt===!0&&(_e*=at,pe*=at,ze*=at),be.set(_e,pe,ze,at),We.equals(be)===!1&&(s.clearColor(_e,pe,ze,at),We.copy(be))},reset:function(){Y=!1,De=null,We.set(-1,0,0,0)}}}function n(){let Y=!1,be=!1,De=null,We=null,_e=null;return{setReversed:function(pe){if(be!==pe){let ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),be=pe;let at=_e;_e=null,this.setClear(at)}},getReversed:function(){return be},setTest:function(pe){pe?G(s.DEPTH_TEST):j(s.DEPTH_TEST)},setMask:function(pe){De!==pe&&!Y&&(s.depthMask(pe),De=pe)},setFunc:function(pe){if(be&&(pe=$_[pe]),We!==pe){switch(pe){case sc:s.depthFunc(s.NEVER);break;case rc:s.depthFunc(s.ALWAYS);break;case oc:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case ac:s.depthFunc(s.EQUAL);break;case cc:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}We=pe}},setLocked:function(pe){Y=pe},setClear:function(pe){_e!==pe&&(be&&(pe=1-pe),s.clearDepth(pe),_e=pe)},reset:function(){Y=!1,De=null,We=null,_e=null,be=!1}}}function i(){let Y=!1,be=null,De=null,We=null,_e=null,pe=null,ze=null,at=null,Rt=null;return{setTest:function(Mt){Y||(Mt?G(s.STENCIL_TEST):j(s.STENCIL_TEST))},setMask:function(Mt){be!==Mt&&!Y&&(s.stencilMask(Mt),be=Mt)},setFunc:function(Mt,ei,Dn){(De!==Mt||We!==ei||_e!==Dn)&&(s.stencilFunc(Mt,ei,Dn),De=Mt,We=ei,_e=Dn)},setOp:function(Mt,ei,Dn){(pe!==Mt||ze!==ei||at!==Dn)&&(s.stencilOp(Mt,ei,Dn),pe=Mt,ze=ei,at=Dn)},setLocked:function(Mt){Y=Mt},setClear:function(Mt){Rt!==Mt&&(s.clearStencil(Mt),Rt=Mt)},reset:function(){Y=!1,be=null,De=null,We=null,_e=null,pe=null,ze=null,at=null,Rt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,v=null,S=null,x=null,w=null,T=null,A=new Ce(0,0,0),E=0,b=!1,y=null,M=null,C=null,I=null,P=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=B>=2);let O=null,V={},X=s.getParameter(s.SCISSOR_BOX),W=s.getParameter(s.VIEWPORT),Q=new pt().fromArray(X),Z=new pt().fromArray(W);function te(Y,be,De,We){let _e=new Uint8Array(4),pe=s.createTexture();s.bindTexture(Y,pe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<De;ze++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(be,0,s.RGBA,1,1,We,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(be+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return pe}let H={};H[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),H[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),H[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(s.DEPTH_TEST),o.setFunc(Rs),ae(!1),ee(tu),G(s.CULL_FACE),he(Xi);function G(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function j(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function ue(Y,be){return d[Y]!==be?(s.bindFramebuffer(Y,be),d[Y]=be,Y===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=be),Y===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=be),!0):!1}function fe(Y,be){let De=p,We=!1;if(Y){De=f.get(be),De===void 0&&(De=[],f.set(be,De));let _e=Y.textures;if(De.length!==_e.length||De[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,ze=_e.length;pe<ze;pe++)De[pe]=s.COLOR_ATTACHMENT0+pe;De.length=_e.length,We=!0}}else De[0]!==s.BACK&&(De[0]=s.BACK,We=!0);We&&s.drawBuffers(De)}function Ie(Y){return g!==Y?(s.useProgram(Y),g=Y,!0):!1}let Ye={[os]:s.FUNC_ADD,[Cf]:s.FUNC_SUBTRACT,[Rf]:s.FUNC_REVERSE_SUBTRACT};Ye[If]=s.MIN,Ye[Pf]=s.MAX;let F={[Lf]:s.ZERO,[Df]:s.ONE,[Uf]:s.SRC_COLOR,[Pa]:s.SRC_ALPHA,[kf]:s.SRC_ALPHA_SATURATE,[Bf]:s.DST_COLOR,[Ff]:s.DST_ALPHA,[Nf]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[zf]:s.ONE_MINUS_DST_COLOR,[Of]:s.ONE_MINUS_DST_ALPHA,[Vf]:s.CONSTANT_COLOR,[Hf]:s.ONE_MINUS_CONSTANT_COLOR,[Gf]:s.CONSTANT_ALPHA,[Wf]:s.ONE_MINUS_CONSTANT_ALPHA};function he(Y,be,De,We,_e,pe,ze,at,Rt,Mt){if(Y===Xi){_===!0&&(j(s.BLEND),_=!1);return}if(_===!1&&(G(s.BLEND),_=!0),Y!==Ef){if(Y!==m||Mt!==b){if((h!==os||x!==os)&&(s.blendEquation(s.FUNC_ADD),h=os,x=os),Mt)switch(Y){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case No:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case No:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,S=null,w=null,T=null,A.set(0,0,0),E=0,m=Y,b=Mt}return}_e=_e||be,pe=pe||De,ze=ze||We,(be!==h||_e!==x)&&(s.blendEquationSeparate(Ye[be],Ye[_e]),h=be,x=_e),(De!==v||We!==S||pe!==w||ze!==T)&&(s.blendFuncSeparate(F[De],F[We],F[pe],F[ze]),v=De,S=We,w=pe,T=ze),(at.equals(A)===!1||Rt!==E)&&(s.blendColor(at.r,at.g,at.b,Rt),A.copy(at),E=Rt),m=Y,b=!1}function me(Y,be){Y.side===Ct?j(s.CULL_FACE):G(s.CULL_FACE);let De=Y.side===un;be&&(De=!De),ae(De),Y.blending===Cs&&Y.transparent===!1?he(Xi):he(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let We=Y.stencilWrite;a.setTest(We),We&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ie(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):j(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(Y){y!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),y=Y)}function ee(Y){Y!==wf?(G(s.CULL_FACE),Y!==M&&(Y===tu?s.cullFace(s.BACK):Y===Af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):j(s.CULL_FACE),M=Y}function Ae(Y){Y!==C&&(D&&s.lineWidth(Y),C=Y)}function ie(Y,be,De){Y?(G(s.POLYGON_OFFSET_FILL),(I!==be||P!==De)&&(s.polygonOffset(be,De),I=be,P=De)):j(s.POLYGON_OFFSET_FILL)}function ge(Y){Y?G(s.SCISSOR_TEST):j(s.SCISSOR_TEST)}function Le(Y){Y===void 0&&(Y=s.TEXTURE0+L-1),O!==Y&&(s.activeTexture(Y),O=Y)}function Ge(Y,be,De){De===void 0&&(O===null?De=s.TEXTURE0+L-1:De=O);let We=V[De];We===void 0&&(We={type:void 0,texture:void 0},V[De]=We),(We.type!==Y||We.texture!==be)&&(O!==De&&(s.activeTexture(De),O=De),s.bindTexture(Y,be||H[Y]),We.type=Y,We.texture=be)}function z(){let Y=V[O];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ze(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function re(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ue(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function je(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(Y){Q.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function nt(Y){Z.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function qe(Y,be){let De=l.get(be);De===void 0&&(De=new WeakMap,l.set(be,De));let We=De.get(Y);We===void 0&&(We=s.getUniformBlockIndex(be,Y.name),De.set(Y,We))}function Fe(Y,be){let We=l.get(be).get(Y);c.get(be)!==We&&(s.uniformBlockBinding(be,We,Y.__bindingPointIndex),c.set(be,We))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},O=null,V={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,v=null,S=null,x=null,w=null,T=null,A=new Ce(0,0,0),E=0,b=!1,y=null,M=null,C=null,I=null,P=null,Q.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:j,bindFramebuffer:ue,drawBuffers:fe,useProgram:Ie,setBlending:he,setMaterial:me,setFlipSided:ae,setCullFace:ee,setLineWidth:Ae,setPolygonOffset:ie,setScissorTest:ge,activeTexture:Le,bindTexture:Ge,unbindTexture:z,compressedTexImage2D:R,compressedTexImage3D:q,texImage2D:je,texImage3D:ye,updateUBOMapping:qe,uniformBlockBinding:Fe,texStorage2D:re,texStorage3D:Ue,texSubImage2D:ne,texSubImage3D:de,compressedTexSubImage2D:le,compressedTexSubImage3D:Ze,scissor:Oe,viewport:nt,reset:lt}}function ev(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,R){return p?new OffscreenCanvas(z,R):br("canvas")}function _(z,R,q){let ne=1,de=Ge(z);if((de.width>q||de.height>q)&&(ne=q/Math.max(de.width,de.height)),ne<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let le=Math.floor(ne*de.width),Ze=Math.floor(ne*de.height);d===void 0&&(d=g(le,Ze));let re=R?g(le,Ze):d;return re.width=le,re.height=Ze,re.getContext("2d").drawImage(z,0,0,le,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+le+"x"+Ze+")."),re}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),z;return z}function m(z){return z.generateMipmaps}function h(z){s.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(z,R,q,ne,de=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let le=R;if(R===s.RED&&(q===s.FLOAT&&(le=s.R32F),q===s.HALF_FLOAT&&(le=s.R16F),q===s.UNSIGNED_BYTE&&(le=s.R8)),R===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(le=s.R8UI),q===s.UNSIGNED_SHORT&&(le=s.R16UI),q===s.UNSIGNED_INT&&(le=s.R32UI),q===s.BYTE&&(le=s.R8I),q===s.SHORT&&(le=s.R16I),q===s.INT&&(le=s.R32I)),R===s.RG&&(q===s.FLOAT&&(le=s.RG32F),q===s.HALF_FLOAT&&(le=s.RG16F),q===s.UNSIGNED_BYTE&&(le=s.RG8)),R===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(le=s.RG8UI),q===s.UNSIGNED_SHORT&&(le=s.RG16UI),q===s.UNSIGNED_INT&&(le=s.RG32UI),q===s.BYTE&&(le=s.RG8I),q===s.SHORT&&(le=s.RG16I),q===s.INT&&(le=s.RG32I)),R===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(le=s.RGB8UI),q===s.UNSIGNED_SHORT&&(le=s.RGB16UI),q===s.UNSIGNED_INT&&(le=s.RGB32UI),q===s.BYTE&&(le=s.RGB8I),q===s.SHORT&&(le=s.RGB16I),q===s.INT&&(le=s.RGB32I)),R===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),q===s.UNSIGNED_INT&&(le=s.RGBA32UI),q===s.BYTE&&(le=s.RGBA8I),q===s.SHORT&&(le=s.RGBA16I),q===s.INT&&(le=s.RGBA32I)),R===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),R===s.RGBA){let Ze=de?ho:vt.getTransfer(ne);q===s.FLOAT&&(le=s.RGBA32F),q===s.HALF_FLOAT&&(le=s.RGBA16F),q===s.UNSIGNED_BYTE&&(le=Ze===Lt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(z,R){let q;return z?R===null||R===Si||R===Ur?q=s.DEPTH24_STENCIL8:R===jn?q=s.DEPTH32F_STENCIL8:R===Dr&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Si||R===Ur?q=s.DEPTH_COMPONENT24:R===jn?q=s.DEPTH_COMPONENT32F:R===Dr&&(q=s.DEPTH_COMPONENT16),q}function w(z,R){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==an&&z.minFilter!==Ht?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function T(z){let R=z.target;R.removeEventListener("dispose",T),E(R),R.isVideoTexture&&u.delete(R)}function A(z){let R=z.target;R.removeEventListener("dispose",A),y(R)}function E(z){let R=n.get(z);if(R.__webglInit===void 0)return;let q=z.source,ne=f.get(q);if(ne){let de=ne[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(z),Object.keys(ne).length===0&&f.delete(q)}n.remove(z)}function b(z){let R=n.get(z);s.deleteTexture(R.__webglTexture);let q=z.source,ne=f.get(q);delete ne[R.__cacheKey],o.memory.textures--}function y(z){let R=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(R.__webglFramebuffer[ne]))for(let de=0;de<R.__webglFramebuffer[ne].length;de++)s.deleteFramebuffer(R.__webglFramebuffer[ne][de]);else s.deleteFramebuffer(R.__webglFramebuffer[ne]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ne])}else{if(Array.isArray(R.__webglFramebuffer))for(let ne=0;ne<R.__webglFramebuffer.length;ne++)s.deleteFramebuffer(R.__webglFramebuffer[ne]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ne=0;ne<R.__webglColorRenderbuffer.length;ne++)R.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ne]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let q=z.textures;for(let ne=0,de=q.length;ne<de;ne++){let le=n.get(q[ne]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(q[ne])}n.remove(z)}let M=0;function C(){M=0}function I(){let z=M;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),M+=1,z}function P(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function L(z,R){let q=n.get(z);if(z.isVideoTexture&&ge(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&q.__version!==z.version){let ne=z.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,z,R);return}}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+R)}function D(z,R){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){H(q,z,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+R)}function B(z,R){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){H(q,z,R);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+R)}function U(z,R){let q=n.get(z);if(z.version>0&&q.__version!==z.version){G(q,z,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+R)}let O={[gn]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[as]:s.MIRRORED_REPEAT},V={[an]:s.NEAREST,[dc]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[Lr]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},X={[sd]:s.NEVER,[ud]:s.ALWAYS,[rd]:s.LESS,[gu]:s.LEQUAL,[od]:s.EQUAL,[ld]:s.GEQUAL,[ad]:s.GREATER,[cd]:s.NOTEQUAL};function W(z,R){if(R.type===jn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ht||R.magFilter===Lr||R.magFilter===Ws||R.magFilter===Pn||R.minFilter===Ht||R.minFilter===Lr||R.minFilter===Ws||R.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,O[R.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,O[R.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,O[R.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,V[R.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,X[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===an||R.minFilter!==Ws&&R.minFilter!==Pn||R.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Q(z,R){let q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",T));let ne=R.source,de=f.get(ne);de===void 0&&(de={},f.set(ne,de));let le=P(R);if(le!==z.__cacheKey){de[le]===void 0&&(de[le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),de[le].usedTimes++;let Ze=de[z.__cacheKey];Ze!==void 0&&(de[z.__cacheKey].usedTimes--,Ze.usedTimes===0&&b(R)),z.__cacheKey=le,z.__webglTexture=de[le].texture}return q}function Z(z,R,q){return Math.floor(Math.floor(z/q)/R)}function te(z,R,q,ne){let le=z.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,q,ne,R.data);else{le.sort((ye,Oe)=>ye.start-Oe.start);let Ze=0;for(let ye=1;ye<le.length;ye++){let Oe=le[Ze],nt=le[ye],qe=Oe.start+Oe.count,Fe=Z(nt.start,R.width,4),lt=Z(Oe.start,R.width,4);nt.start<=qe+1&&Fe===lt&&Z(nt.start+nt.count-1,R.width,4)===Fe?Oe.count=Math.max(Oe.count,nt.start+nt.count-Oe.start):(++Ze,le[Ze]=nt)}le.length=Ze+1;let re=s.getParameter(s.UNPACK_ROW_LENGTH),Ue=s.getParameter(s.UNPACK_SKIP_PIXELS),je=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ye=0,Oe=le.length;ye<Oe;ye++){let nt=le[ye],qe=Math.floor(nt.start/4),Fe=Math.ceil(nt.count/4),lt=qe%R.width,Y=Math.floor(qe/R.width),be=Fe,De=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(s.TEXTURE_2D,0,lt,Y,be,De,q,ne,R.data)}z.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,re),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,je)}}function H(z,R,q){let ne=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ne=s.TEXTURE_3D);let de=Q(z,R),le=R.source;t.bindTexture(ne,z.__webglTexture,s.TEXTURE0+q);let Ze=n.get(le);if(le.version!==Ze.__version||de===!0){t.activeTexture(s.TEXTURE0+q);let re=vt.getPrimaries(vt.workingColorSpace),Ue=R.colorSpace===Yi?null:vt.getPrimaries(R.colorSpace),je=R.colorSpace===Yi||re===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ye=_(R.image,!1,i.maxTextureSize);ye=Le(R,ye);let Oe=r.convert(R.format,R.colorSpace),nt=r.convert(R.type),qe=S(R.internalFormat,Oe,nt,R.colorSpace,R.isVideoTexture);W(ne,R);let Fe,lt=R.mipmaps,Y=R.isVideoTexture!==!0,be=Ze.__version===void 0||de===!0,De=le.dataReady,We=w(R,ye);if(R.isDepthTexture)qe=x(R.format===Nr,R.type),be&&(Y?t.texStorage2D(s.TEXTURE_2D,1,qe,ye.width,ye.height):t.texImage2D(s.TEXTURE_2D,0,qe,ye.width,ye.height,0,Oe,nt,null));else if(R.isDataTexture)if(lt.length>0){Y&&be&&t.texStorage2D(s.TEXTURE_2D,We,qe,lt[0].width,lt[0].height);for(let _e=0,pe=lt.length;_e<pe;_e++)Fe=lt[_e],Y?De&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Fe.width,Fe.height,Oe,nt,Fe.data):t.texImage2D(s.TEXTURE_2D,_e,qe,Fe.width,Fe.height,0,Oe,nt,Fe.data);R.generateMipmaps=!1}else Y?(be&&t.texStorage2D(s.TEXTURE_2D,We,qe,ye.width,ye.height),De&&te(R,ye,Oe,nt)):t.texImage2D(s.TEXTURE_2D,0,qe,ye.width,ye.height,0,Oe,nt,ye.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Y&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,qe,lt[0].width,lt[0].height,ye.depth);for(let _e=0,pe=lt.length;_e<pe;_e++)if(Fe=lt[_e],R.format!==Tn)if(Oe!==null)if(Y){if(De)if(R.layerUpdates.size>0){let ze=Tu(Fe.width,Fe.height,R.format,R.type);for(let at of R.layerUpdates){let Rt=Fe.data.subarray(at*ze/Fe.data.BYTES_PER_ELEMENT,(at+1)*ze/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,at,Fe.width,Fe.height,1,Oe,Rt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Fe.width,Fe.height,ye.depth,Oe,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,qe,Fe.width,Fe.height,ye.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?De&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Fe.width,Fe.height,ye.depth,Oe,nt,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,qe,Fe.width,Fe.height,ye.depth,0,Oe,nt,Fe.data)}else{Y&&be&&t.texStorage2D(s.TEXTURE_2D,We,qe,lt[0].width,lt[0].height);for(let _e=0,pe=lt.length;_e<pe;_e++)Fe=lt[_e],R.format!==Tn?Oe!==null?Y?De&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Fe.width,Fe.height,Oe,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,qe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?De&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Fe.width,Fe.height,Oe,nt,Fe.data):t.texImage2D(s.TEXTURE_2D,_e,qe,Fe.width,Fe.height,0,Oe,nt,Fe.data)}else if(R.isDataArrayTexture)if(Y){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,qe,ye.width,ye.height,ye.depth),De)if(R.layerUpdates.size>0){let _e=Tu(ye.width,ye.height,R.format,R.type);for(let pe of R.layerUpdates){let ze=ye.data.subarray(pe*_e/ye.data.BYTES_PER_ELEMENT,(pe+1)*_e/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,ye.width,ye.height,1,Oe,nt,ze)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Oe,nt,ye.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,qe,ye.width,ye.height,ye.depth,0,Oe,nt,ye.data);else if(R.isData3DTexture)Y?(be&&t.texStorage3D(s.TEXTURE_3D,We,qe,ye.width,ye.height,ye.depth),De&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Oe,nt,ye.data)):t.texImage3D(s.TEXTURE_3D,0,qe,ye.width,ye.height,ye.depth,0,Oe,nt,ye.data);else if(R.isFramebufferTexture){if(be)if(Y)t.texStorage2D(s.TEXTURE_2D,We,qe,ye.width,ye.height);else{let _e=ye.width,pe=ye.height;for(let ze=0;ze<We;ze++)t.texImage2D(s.TEXTURE_2D,ze,qe,_e,pe,0,Oe,nt,null),_e>>=1,pe>>=1}}else if(lt.length>0){if(Y&&be){let _e=Ge(lt[0]);t.texStorage2D(s.TEXTURE_2D,We,qe,_e.width,_e.height)}for(let _e=0,pe=lt.length;_e<pe;_e++)Fe=lt[_e],Y?De&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Oe,nt,Fe):t.texImage2D(s.TEXTURE_2D,_e,qe,Oe,nt,Fe);R.generateMipmaps=!1}else if(Y){if(be){let _e=Ge(ye);t.texStorage2D(s.TEXTURE_2D,We,qe,_e.width,_e.height)}De&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,nt,ye)}else t.texImage2D(s.TEXTURE_2D,0,qe,Oe,nt,ye);m(R)&&h(ne),Ze.__version=le.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function G(z,R,q){if(R.image.length!==6)return;let ne=Q(z,R),de=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+q);let le=n.get(de);if(de.version!==le.__version||ne===!0){t.activeTexture(s.TEXTURE0+q);let Ze=vt.getPrimaries(vt.workingColorSpace),re=R.colorSpace===Yi?null:vt.getPrimaries(R.colorSpace),Ue=R.colorSpace===Yi||Ze===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let je=R.isCompressedTexture||R.image[0].isCompressedTexture,ye=R.image[0]&&R.image[0].isDataTexture,Oe=[];for(let pe=0;pe<6;pe++)!je&&!ye?Oe[pe]=_(R.image[pe],!0,i.maxCubemapSize):Oe[pe]=ye?R.image[pe].image:R.image[pe],Oe[pe]=Le(R,Oe[pe]);let nt=Oe[0],qe=r.convert(R.format,R.colorSpace),Fe=r.convert(R.type),lt=S(R.internalFormat,qe,Fe,R.colorSpace),Y=R.isVideoTexture!==!0,be=le.__version===void 0||ne===!0,De=de.dataReady,We=w(R,nt);W(s.TEXTURE_CUBE_MAP,R);let _e;if(je){Y&&be&&t.texStorage2D(s.TEXTURE_CUBE_MAP,We,lt,nt.width,nt.height);for(let pe=0;pe<6;pe++){_e=Oe[pe].mipmaps;for(let ze=0;ze<_e.length;ze++){let at=_e[ze];R.format!==Tn?qe!==null?Y?De&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,0,0,at.width,at.height,qe,at.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,lt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,0,0,at.width,at.height,qe,Fe,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,lt,at.width,at.height,0,qe,Fe,at.data)}}}else{if(_e=R.mipmaps,Y&&be){_e.length>0&&We++;let pe=Ge(Oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,We,lt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ye){Y?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Oe[pe].width,Oe[pe].height,qe,Fe,Oe[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,lt,Oe[pe].width,Oe[pe].height,0,qe,Fe,Oe[pe].data);for(let ze=0;ze<_e.length;ze++){let Rt=_e[ze].image[pe].image;Y?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,0,0,Rt.width,Rt.height,qe,Fe,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,lt,Rt.width,Rt.height,0,qe,Fe,Rt.data)}}else{Y?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,qe,Fe,Oe[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,lt,qe,Fe,Oe[pe]);for(let ze=0;ze<_e.length;ze++){let at=_e[ze];Y?De&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,0,0,qe,Fe,at.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,lt,qe,Fe,at.image[pe])}}}m(R)&&h(s.TEXTURE_CUBE_MAP),le.__version=de.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function j(z,R,q,ne,de,le){let Ze=r.convert(q.format,q.colorSpace),re=r.convert(q.type),Ue=S(q.internalFormat,Ze,re,q.colorSpace),je=n.get(R),ye=n.get(q);if(ye.__renderTarget=R,!je.__hasExternalTextures){let Oe=Math.max(1,R.width>>le),nt=Math.max(1,R.height>>le);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,le,Ue,Oe,nt,R.depth,0,Ze,re,null):t.texImage2D(de,le,Ue,Oe,nt,0,Ze,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),ie(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,de,ye.__webglTexture,0,Ae(R)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,de,ye.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(z,R,q){if(s.bindRenderbuffer(s.RENDERBUFFER,z),R.depthBuffer){let ne=R.depthTexture,de=ne&&ne.isDepthTexture?ne.type:null,le=x(R.stencilBuffer,de),Ze=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=Ae(R);ie(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,le,R.width,R.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,le,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,le,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ze,s.RENDERBUFFER,z)}else{let ne=R.textures;for(let de=0;de<ne.length;de++){let le=ne[de],Ze=r.convert(le.format,le.colorSpace),re=r.convert(le.type),Ue=S(le.internalFormat,Ze,re,le.colorSpace),je=Ae(R);q&&ie(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,je,Ue,R.width,R.height):ie(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je,Ue,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function fe(z,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(R.depthTexture);ne.__renderTarget=R,(!ne.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),L(R.depthTexture,0);let de=ne.__webglTexture,le=Ae(R);if(R.depthTexture.format===yr)ie(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0);else if(R.depthTexture.format===Nr)ie(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ie(z){let R=n.get(z),q=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let ne=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ne){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ne.removeEventListener("dispose",de)};ne.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=ne}if(z.depthTexture&&!R.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ne=z.texture.mipmaps;ne&&ne.length>0?fe(R.__webglFramebuffer[0],z):fe(R.__webglFramebuffer,z)}else if(q){R.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ne]),R.__webglDepthbuffer[ne]===void 0)R.__webglDepthbuffer[ne]=s.createRenderbuffer(),ue(R.__webglDepthbuffer[ne],z,!1);else{let de=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,le)}}else{let ne=z.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ue(R.__webglDepthbuffer,z,!1);else{let de=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,le)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(z,R,q){let ne=n.get(z);R!==void 0&&j(ne.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Ie(z)}function F(z){let R=z.texture,q=n.get(z),ne=n.get(R);z.addEventListener("dispose",A);let de=z.textures,le=z.isWebGLCubeRenderTarget===!0,Ze=de.length>1;if(Ze||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=R.version,o.memory.textures++),le){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let Ue=0;Ue<R.mipmaps.length;Ue++)q.__webglFramebuffer[re][Ue]=s.createFramebuffer()}else q.__webglFramebuffer[re]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)q.__webglFramebuffer[re]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ze)for(let re=0,Ue=de.length;re<Ue;re++){let je=n.get(de[re]);je.__webglTexture===void 0&&(je.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&ie(z)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<de.length;re++){let Ue=de[re];q.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[re]);let je=r.convert(Ue.format,Ue.colorSpace),ye=r.convert(Ue.type),Oe=S(Ue.internalFormat,je,ye,Ue.colorSpace,z.isXRRenderTarget===!0),nt=Ae(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,Oe,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,q.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(q.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),W(s.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ue=0;Ue<R.mipmaps.length;Ue++)j(q.__webglFramebuffer[re][Ue],z,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ue);else j(q.__webglFramebuffer[re],z,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(R)&&h(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let re=0,Ue=de.length;re<Ue;re++){let je=de[re],ye=n.get(je),Oe=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Oe=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Oe,ye.__webglTexture),W(Oe,je),j(q.__webglFramebuffer,z,je,s.COLOR_ATTACHMENT0+re,Oe,0),m(je)&&h(Oe)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(re=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,ne.__webglTexture),W(re,R),R.mipmaps&&R.mipmaps.length>0)for(let Ue=0;Ue<R.mipmaps.length;Ue++)j(q.__webglFramebuffer[Ue],z,R,s.COLOR_ATTACHMENT0,re,Ue);else j(q.__webglFramebuffer,z,R,s.COLOR_ATTACHMENT0,re,0);m(R)&&h(re),t.unbindTexture()}z.depthBuffer&&Ie(z)}function he(z){let R=z.textures;for(let q=0,ne=R.length;q<ne;q++){let de=R[q];if(m(de)){let le=v(z),Ze=n.get(de).__webglTexture;t.bindTexture(le,Ze),h(le),t.unbindTexture()}}}let me=[],ae=[];function ee(z){if(z.samples>0){if(ie(z)===!1){let R=z.textures,q=z.width,ne=z.height,de=s.COLOR_BUFFER_BIT,le=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ze=n.get(z),re=R.length>1;if(re)for(let je=0;je<R.length;je++)t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer);let Ue=z.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let je=0;je<R.length;je++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ze.__webglColorRenderbuffer[je]);let ye=n.get(R[je]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ye,0)}s.blitFramebuffer(0,0,q,ne,0,0,q,ne,de,s.NEAREST),c===!0&&(me.length=0,ae.length=0,me.push(s.COLOR_ATTACHMENT0+je),z.depthBuffer&&z.resolveDepthBuffer===!1&&(me.push(le),ae.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ae)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let je=0;je<R.length;je++){t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.RENDERBUFFER,Ze.__webglColorRenderbuffer[je]);let ye=n.get(R[je]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+je,s.TEXTURE_2D,ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let R=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ae(z){return Math.min(i.maxSamples,z.samples)}function ie(z){let R=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ge(z){let R=o.render.frame;u.get(z)!==R&&(u.set(z,R),z.update())}function Le(z,R){let q=z.colorSpace,ne=z.format,de=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||q!==cn&&q!==Yi&&(vt.getTransfer(q)===Lt?(ne!==Tn||de!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),R}function Ge(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=Ye,this.setupRenderTarget=F,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ie}function tv(s,e){function t(n,i=Yi){let r,o=vt.getTransfer(i);if(n===Vn)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return s.BYTE;if(n===cu)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===hu)return s.ALPHA;if(n===fu)return s.RGB;if(n===Tn)return s.RGBA;if(n===yr)return s.DEPTH_COMPONENT;if(n===Nr)return s.DEPTH_STENCIL;if(n===Fr)return s.RED;if(n===xc)return s.RED_INTEGER;if(n===du)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===vc)return s.RGBA_INTEGER;if(n===Oo||n===Bo||n===zo||n===ko)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===bc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===wc||n===Ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===wc)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Hc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new So(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends zi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ou,h={},v=t.getContextAttributes(),S=null,x=null,w=[],T=[],A=new Xe,E=null,b=new zt;b.viewport=new pt;let y=new zt;y.viewport=new pt;let M=[b,y],C=new nc,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let G=w[H];return G===void 0&&(G=new Ar,w[H]=G),G.getTargetRaySpace()},this.getControllerGrip=function(H){let G=w[H];return G===void 0&&(G=new Ar,w[H]=G),G.getGripSpace()},this.getHand=function(H){let G=w[H];return G===void 0&&(G=new Ar,w[H]=G),G.getHandSpace()};function L(H){let G=T.indexOf(H.inputSource);if(G===-1)return;let j=w[G];j!==void 0&&(j.update(H.inputSource,H.frame,l||o),j.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",B);for(let H=0;H<w.length;H++){let G=T[H];G!==null&&(T[H]=null,w[H].disconnect(G))}I=null,P=null,m.reset();for(let H in h)delete h[H];e.setRenderTarget(S),p=null,f=null,d=null,i=null,x=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",D),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ue=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?Nr:yr,ue=v.stencil?Ur:Si);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new xn(f.textureWidth,f.textureHeight,{format:Tn,type:Vn,depthTexture:new Os(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new xn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(H){for(let G=0;G<H.removed.length;G++){let j=H.removed[G],ue=T.indexOf(j);ue>=0&&(T[ue]=null,w[ue].disconnect(j))}for(let G=0;G<H.added.length;G++){let j=H.added[G],ue=T.indexOf(j);if(ue===-1){for(let Ie=0;Ie<w.length;Ie++)if(Ie>=T.length){T.push(j),ue=Ie;break}else if(T[Ie]===null){T[Ie]=j,ue=Ie;break}if(ue===-1)break}let fe=w[ue];fe&&fe.connect(j)}}let U=new k,O=new k;function V(H,G,j){U.setFromMatrixPosition(G.matrixWorld),O.setFromMatrixPosition(j.matrixWorld);let ue=U.distanceTo(O),fe=G.projectionMatrix.elements,Ie=j.projectionMatrix.elements,Ye=fe[14]/(fe[10]-1),F=fe[14]/(fe[10]+1),he=(fe[9]+1)/fe[5],me=(fe[9]-1)/fe[5],ae=(fe[8]-1)/fe[0],ee=(Ie[8]+1)/Ie[0],Ae=Ye*ae,ie=Ye*ee,ge=ue/(-ae+ee),Le=ge*-ae;if(G.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Le),H.translateZ(ge),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),fe[10]===-1)H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Ge=Ye+ge,z=F+ge,R=Ae-Le,q=ie+(ue-Le),ne=he*F/z*Ge,de=me*F/z*Ge;H.projectionMatrix.makePerspective(R,q,ne,de,Ge,z),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function X(H,G){G===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(G.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let G=H.near,j=H.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(j=m.depthFar)),C.near=y.near=b.near=G,C.far=y.far=b.far=j,(I!==C.near||P!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,P=C.far),C.layers.mask=H.layers.mask|6,b.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let ue=H.parent,fe=C.cameras;X(C,ue);for(let Ie=0;Ie<fe.length;Ie++)X(fe[Ie],ue);fe.length===2?V(C,b,y):C.projectionMatrix.copy(b.projectionMatrix),W(H,C,ue)};function W(H,G,j){j===null?H.matrix.copy(G.matrixWorld):(H.matrix.copy(j.matrixWorld),H.matrix.invert(),H.matrix.multiply(G.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ls*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(H){return h[H]};let Q=null;function Z(H,G){if(u=G.getViewerPose(l||o),g=G,u!==null){let j=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ue=!1;j.length!==C.cameras.length&&(C.cameras.length=0,ue=!0);for(let F=0;F<j.length;F++){let he=j[F],me=null;if(p!==null)me=p.getViewport(he);else{let ee=d.getViewSubImage(f,he);me=ee.viewport,F===0&&(e.setRenderTargetTextures(x,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(x))}let ae=M[F];ae===void 0&&(ae=new zt,ae.layers.enable(F),ae.viewport=new pt,M[F]=ae),ae.matrix.fromArray(he.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(he.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(me.x,me.y,me.width,me.height),F===0&&(C.matrix.copy(ae.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ue===!0&&C.cameras.push(ae)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let F=d.getDepthInformation(j[0]);F&&F.isValid&&F.texture&&m.init(F,i.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let F=0;F<j.length;F++){let he=j[F].camera;if(he){let me=h[he];me||(me=new So,h[he]=me);let ae=d.getCameraImage(he);me.sourceTexture=ae}}}}for(let j=0;j<w.length;j++){let ue=T[j],fe=w[j];ue!==null&&fe!==void 0&&fe.update(ue,G,l||o)}Q&&Q(H,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let te=new zd;te.setAnimationLoop(Z),this.setAnimationLoop=function(H){Q=H},this.dispose=function(){}}},Zs=new zn,sv=new it;function rv(s,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,yu(s)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function i(m,h,v,S,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,v,S):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===un&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===un&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let v=e.get(h),S=v.envMap,x=v.envMapRotation;S&&(m.envMap.value=S,Zs.copy(x),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Zs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,v,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=S*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,v){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){let v=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ov(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){let x=S.program;n.uniformBlockBinding(v,x)}function l(v,S){let x=i[v.id];x===void 0&&(g(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(v,w);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function u(v){let S=d();v.__bindingPointIndex=S;let x=s.createBuffer(),w=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let S=i[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,A=x.length;T<A;T++){let E=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,y=E.length;b<y;b++){let M=E[b];if(p(M,T,b,w)===!0){let C=M.__offset,I=Array.isArray(M.value)?M.value:[M.value],P=0;for(let L=0;L<I.length;L++){let D=I[L],B=_(D);typeof D=="number"||typeof D=="boolean"?(M.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,C+P,M.__data)):D.isMatrix3?(M.__data[0]=D.elements[0],M.__data[1]=D.elements[1],M.__data[2]=D.elements[2],M.__data[3]=0,M.__data[4]=D.elements[3],M.__data[5]=D.elements[4],M.__data[6]=D.elements[5],M.__data[7]=0,M.__data[8]=D.elements[6],M.__data[9]=D.elements[7],M.__data[10]=D.elements[8],M.__data[11]=0):(D.toArray(M.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,M.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,S,x,w){let T=v.value,A=S+"_"+x;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let E=w[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return w[A]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(v){let S=v.uniforms,x=0,w=16;for(let A=0,E=S.length;A<E;A++){let b=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,M=b.length;y<M;y++){let C=b[y],I=Array.isArray(C.value)?C.value:[C.value];for(let P=0,L=I.length;P<L;P++){let D=I[P],B=_(D),U=x%w,O=U%B.boundary,V=U+O;x+=O,V!==0&&w-V<B.storage&&(x+=w-V),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=B.storage}}}let T=x%w;return T>0&&(x+=w-T),v.__size=x,v.__cache={},this}function _(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){let S=v.target;S.removeEventListener("dispose",m);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function h(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:h}}var $c=class{constructor(e={}){let{canvas:t=hd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,h=null,v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=Et;let T=0,A=0,E=null,b=-1,y=null,M=new pt,C=new pt,I=null,P=new Ce(0),L=0,D=t.width,B=t.height,U=1,O=null,V=null,X=new pt(0,0,D,B),W=new pt(0,0,D,B),Q=!1,Z=new Ir,te=!1,H=!1,G=new it,j=new k,ue=new pt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ye(){return E===null?U:1}let F=n;function he(N,J){return t.getContext(N,J)}try{let N={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){let J="webgl2";if(F=he(J,N),F===null)throw he(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let me,ae,ee,Ae,ie,ge,Le,Ge,z,R,q,ne,de,le,Ze,re,Ue,je,ye,Oe,nt,qe,Fe,lt;function Y(){me=new Tx(F),me.init(),qe=new tv(F,me),ae=new xx(F,me,e,qe),ee=new Q_(F,me),ae.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),Ae=new Ex(F),ie=new k_,ge=new ev(F,me,ee,ie,ae,qe,Ae),Le=new vx(x),Ge=new Sx(x),z=new D0(F),Fe=new mx(F,z),R=new wx(F,z,Ae,Fe),q=new Rx(F,R,z,Ae),ye=new Cx(F,ae,ge),re=new _x(ie),ne=new z_(x,Le,Ge,me,ae,Fe,re),de=new rv(x,ie),le=new H_,Ze=new Z_(me),je=new px(x,Le,Ge,ee,q,p,c),Ue=new J_(x,q,ae),lt=new ov(F,Ae,ae,ee),Oe=new gx(F,me,Ae),nt=new Ax(F,me,Ae),Ae.programs=ne.programs,x.capabilities=ae,x.extensions=me,x.properties=ie,x.renderLists=le,x.shadowMap=Ue,x.state=ee,x.info=Ae}Y();let be=new Bu(x,F);this.xr=be,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let N=me.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=me.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(N){N!==void 0&&(U=N,this.setSize(D,B,!1))},this.getSize=function(N){return N.set(D,B)},this.setSize=function(N,J,se=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,B=J,t.width=Math.floor(N*U),t.height=Math.floor(J*U),se===!0&&(t.style.width=N+"px",t.style.height=J+"px"),this.setViewport(0,0,N,J)},this.getDrawingBufferSize=function(N){return N.set(D*U,B*U).floor()},this.setDrawingBufferSize=function(N,J,se){D=N,B=J,U=se,t.width=Math.floor(N*se),t.height=Math.floor(J*se),this.setViewport(0,0,N,J)},this.getCurrentViewport=function(N){return N.copy(M)},this.getViewport=function(N){return N.copy(X)},this.setViewport=function(N,J,se,oe){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,J,se,oe),ee.viewport(M.copy(X).multiplyScalar(U).round())},this.getScissor=function(N){return N.copy(W)},this.setScissor=function(N,J,se,oe){N.isVector4?W.set(N.x,N.y,N.z,N.w):W.set(N,J,se,oe),ee.scissor(C.copy(W).multiplyScalar(U).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(N){ee.setScissorTest(Q=N)},this.setOpaqueSort=function(N){O=N},this.setTransparentSort=function(N){V=N},this.getClearColor=function(N){return N.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(N=!0,J=!0,se=!0){let oe=0;if(N){let $=!1;if(E!==null){let Me=E.texture.format;$=Me===vc||Me===_c||Me===xc}if($){let Me=E.texture.type,Re=Me===Vn||Me===Si||Me===Dr||Me===Ur||Me===mc||Me===gc,Ve=je.getClearColor(),He=je.getClearAlpha(),st=Ve.r,tt=Ve.g,Je=Ve.b;Re?(g[0]=st,g[1]=tt,g[2]=Je,g[3]=He,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=st,_[1]=tt,_[2]=Je,_[3]=He,F.clearBufferiv(F.COLOR,0,_))}else oe|=F.COLOR_BUFFER_BIT}J&&(oe|=F.DEPTH_BUFFER_BIT),se&&(oe|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),je.dispose(),le.dispose(),Ze.dispose(),ie.dispose(),Le.dispose(),Ge.dispose(),q.dispose(),Fe.dispose(),lt.dispose(),ne.dispose(),be.dispose(),be.removeEventListener("sessionstart",Dn),be.removeEventListener("sessionend",Yr),ti.stop()};function De(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let N=Ae.autoReset,J=Ue.enabled,se=Ue.autoUpdate,oe=Ue.needsUpdate,$=Ue.type;Y(),Ae.autoReset=N,Ue.enabled=J,Ue.autoUpdate=se,Ue.needsUpdate=oe,Ue.type=$}function _e(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pe(N){let J=N.target;J.removeEventListener("dispose",pe),ze(J)}function ze(N){at(N),ie.remove(N)}function at(N){let J=ie.get(N).programs;J!==void 0&&(J.forEach(function(se){ne.releaseProgram(se)}),N.isShaderMaterial&&ne.releaseShaderCache(N))}this.renderBufferDirect=function(N,J,se,oe,$,Me){J===null&&(J=fe);let Re=$.isMesh&&$.matrixWorld.determinant()<0,Ve=An(N,J,se,oe,$);ee.setMaterial(oe,Re);let He=se.index,st=1;if(oe.wireframe===!0){if(He=R.getWireframeAttribute(se),He===void 0)return;st=2}let tt=se.drawRange,Je=se.attributes.position,ft=tt.start*st,At=(tt.start+tt.count)*st;Me!==null&&(ft=Math.max(ft,Me.start*st),At=Math.min(At,(Me.start+Me.count)*st)),He!==null?(ft=Math.max(ft,0),At=Math.min(At,He.count)):Je!=null&&(ft=Math.max(ft,0),At=Math.min(At,Je.count));let Nt=At-ft;if(Nt<0||Nt===1/0)return;Fe.setup($,oe,Ve,se,He);let It,St=Oe;if(He!==null&&(It=z.get(He),St=nt,St.setIndex(It)),$.isMesh)oe.wireframe===!0?(ee.setLineWidth(oe.wireframeLinewidth*Ye()),St.setMode(F.LINES)):St.setMode(F.TRIANGLES);else if($.isLine){let Qe=oe.linewidth;Qe===void 0&&(Qe=1),ee.setLineWidth(Qe*Ye()),$.isLineSegments?St.setMode(F.LINES):$.isLineLoop?St.setMode(F.LINE_LOOP):St.setMode(F.LINE_STRIP)}else $.isPoints?St.setMode(F.POINTS):$.isSprite&&St.setMode(F.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))St.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Qe=$._multiDrawStarts,Bt=$._multiDrawCounts,xt=$._multiDrawCount,Qt=He?z.get(He).bytesPerElement:1,rn=ie.get(oe).currentProgram.getUniforms();for(let Zt=0;Zt<xt;Zt++)rn.setValue(F,"_gl_DrawID",Zt),St.render(Qe[Zt]/Qt,Bt[Zt])}else if($.isInstancedMesh)St.renderInstances(ft,Nt,$.count);else if(se.isInstancedBufferGeometry){let Qe=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Bt=Math.min(se.instanceCount,Qe);St.renderInstances(ft,Nt,Bt)}else St.render(ft,Nt)};function Rt(N,J,se){N.transparent===!0&&N.side===Ct&&N.forceSinglePass===!1?(N.side=un,N.needsUpdate=!0,er(N,J,se),N.side=Bn,N.needsUpdate=!0,er(N,J,se),N.side=Ct):er(N,J,se)}this.compile=function(N,J,se=null){se===null&&(se=N),h=Ze.get(se),h.init(J),S.push(h),se.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(h.pushLight($),$.castShadow&&h.pushShadow($))}),N!==se&&N.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(h.pushLight($),$.castShadow&&h.pushShadow($))}),h.setupLights();let oe=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Me=$.material;if(Me)if(Array.isArray(Me))for(let Re=0;Re<Me.length;Re++){let Ve=Me[Re];Rt(Ve,se,$),oe.add(Ve)}else Rt(Me,se,$),oe.add(Me)}),h=S.pop(),oe},this.compileAsync=function(N,J,se=null){let oe=this.compile(N,J,se);return new Promise($=>{function Me(){if(oe.forEach(function(Re){ie.get(Re).currentProgram.isReady()&&oe.delete(Re)}),oe.size===0){$(N);return}setTimeout(Me,10)}me.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Mt=null;function ei(N){Mt&&Mt(N)}function Dn(){ti.stop()}function Yr(){ti.start()}let ti=new zd;ti.setAnimationLoop(ei),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(N){Mt=N,be.setAnimationLoop(N),N===null?ti.stop():ti.start()},be.addEventListener("sessionstart",Dn),be.addEventListener("sessionend",Yr),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(J),J=be.getCamera()),N.isScene===!0&&N.onBeforeRender(x,N,J,E),h=Ze.get(N,S.length),h.init(J),S.push(h),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(G,li,J.reversedDepth),H=this.localClippingEnabled,te=re.init(this.clippingPlanes,H),m=le.get(N,v.length),m.init(),v.push(m),be.enabled===!0&&be.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&Ki(Me,J,-1/0,x.sortObjects)}Ki(N,J,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(O,V),Ie=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ie&&je.addToRenderList(m,N),this.info.render.frame++,te===!0&&re.beginShadows();let se=h.state.shadowsArray;Ue.render(se,N,J),te===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,$=m.transmissive;if(h.setupLights(),J.isArrayCamera){let Me=J.cameras;if($.length>0)for(let Re=0,Ve=Me.length;Re<Ve;Re++){let He=Me[Re];ta(oe,$,N,He)}Ie&&je.render(N);for(let Re=0,Ve=Me.length;Re<Ve;Re++){let He=Me[Re];Un(m,N,He,He.viewport)}}else $.length>0&&ta(oe,$,N,J),Ie&&je.render(N),Un(m,N,J);E!==null&&A===0&&(ge.updateMultisampleRenderTarget(E),ge.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(x,N,J),Fe.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(h=S[S.length-1],te===!0&&re.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ki(N,J,se,oe){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)se=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLight)h.pushLight(N),N.castShadow&&h.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Z.intersectsSprite(N)){oe&&ue.setFromMatrixPosition(N.matrixWorld).applyMatrix4(G);let Re=q.update(N),Ve=N.material;Ve.visible&&m.push(N,Re,Ve,se,ue.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Z.intersectsObject(N))){let Re=q.update(N),Ve=N.material;if(oe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ue.copy(N.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ue.copy(Re.boundingSphere.center)),ue.applyMatrix4(N.matrixWorld).applyMatrix4(G)),Array.isArray(Ve)){let He=Re.groups;for(let st=0,tt=He.length;st<tt;st++){let Je=He[st],ft=Ve[Je.materialIndex];ft&&ft.visible&&m.push(N,Re,ft,se,ue.z,Je)}}else Ve.visible&&m.push(N,Re,Ve,se,ue.z,null)}}let Me=N.children;for(let Re=0,Ve=Me.length;Re<Ve;Re++)Ki(Me[Re],J,se,oe)}function Un(N,J,se,oe){let $=N.opaque,Me=N.transmissive,Re=N.transparent;h.setupLightsView(se),te===!0&&re.setGlobalState(x.clippingPlanes,se),oe&&ee.viewport(M.copy(oe)),$.length>0&&Qs($,J,se),Me.length>0&&Qs(Me,J,se),Re.length>0&&Qs(Re,J,se),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ta(N,J,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[oe.id]===void 0&&(h.state.transmissionRenderTarget[oe.id]=new xn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Kn:Vn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Me=h.state.transmissionRenderTarget[oe.id],Re=oe.viewport||M;Me.setSize(Re.z*x.transmissionResolutionScale,Re.w*x.transmissionResolutionScale);let Ve=x.getRenderTarget(),He=x.getActiveCubeFace(),st=x.getActiveMipmapLevel();x.setRenderTarget(Me),x.getClearColor(P),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Ie&&je.render(se);let tt=x.toneMapping;x.toneMapping=qi;let Je=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),h.setupLightsView(oe),te===!0&&re.setGlobalState(x.clippingPlanes,oe),Qs(N,se,oe),ge.updateMultisampleRenderTarget(Me),ge.updateRenderTargetMipmap(Me),me.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let At=0,Nt=J.length;At<Nt;At++){let It=J[At],St=It.object,Qe=It.geometry,Bt=It.material,xt=It.group;if(Bt.side===Ct&&St.layers.test(oe.layers)){let Qt=Bt.side;Bt.side=un,Bt.needsUpdate=!0,na(St,se,oe,Qe,Bt,xt),Bt.side=Qt,Bt.needsUpdate=!0,ft=!0}}ft===!0&&(ge.updateMultisampleRenderTarget(Me),ge.updateRenderTargetMipmap(Me))}x.setRenderTarget(Ve,He,st),x.setClearColor(P,L),Je!==void 0&&(oe.viewport=Je),x.toneMapping=tt}function Qs(N,J,se){let oe=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Me=N.length;$<Me;$++){let Re=N[$],Ve=Re.object,He=Re.geometry,st=Re.group,tt=Re.material;tt.allowOverride===!0&&oe!==null&&(tt=oe),Ve.layers.test(se.layers)&&na(Ve,J,se,He,tt,st)}}function na(N,J,se,oe,$,Me){N.onBeforeRender(x,J,se,oe,$,Me),N.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(x,J,se,oe,N,Me),$.transparent===!0&&$.side===Ct&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,x.renderBufferDirect(se,J,oe,$,N,Me),$.side=Bn,$.needsUpdate=!0,x.renderBufferDirect(se,J,oe,$,N,Me),$.side=Ct):x.renderBufferDirect(se,J,oe,$,N,Me),N.onAfterRender(x,J,se,oe,$,Me)}function er(N,J,se){J.isScene!==!0&&(J=fe);let oe=ie.get(N),$=h.state.lights,Me=h.state.shadowsArray,Re=$.state.version,Ve=ne.getParameters(N,$.state,Me,J,se),He=ne.getProgramCacheKey(Ve),st=oe.programs;oe.environment=N.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(N.isMeshStandardMaterial?Ge:Le).get(N.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&N.envMap===null?J.environmentRotation:N.envMapRotation,st===void 0&&(N.addEventListener("dispose",pe),st=new Map,oe.programs=st);let tt=st.get(He);if(tt!==void 0){if(oe.currentProgram===tt&&oe.lightsStateVersion===Re)return _s(N,Ve),tt}else Ve.uniforms=ne.getUniforms(N),N.onBeforeCompile(Ve,x),tt=ne.acquireProgram(Ve,He),st.set(He,tt),oe.uniforms=Ve.uniforms;let Je=oe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Je.clippingPlanes=re.uniform),_s(N,Ve),oe.needsLights=ir(N),oe.lightsStateVersion=Re,oe.needsLights&&(Je.ambientLightColor.value=$.state.ambient,Je.lightProbe.value=$.state.probe,Je.directionalLights.value=$.state.directional,Je.directionalLightShadows.value=$.state.directionalShadow,Je.spotLights.value=$.state.spot,Je.spotLightShadows.value=$.state.spotShadow,Je.rectAreaLights.value=$.state.rectArea,Je.ltc_1.value=$.state.rectAreaLTC1,Je.ltc_2.value=$.state.rectAreaLTC2,Je.pointLights.value=$.state.point,Je.pointLightShadows.value=$.state.pointShadow,Je.hemisphereLights.value=$.state.hemi,Je.directionalShadowMap.value=$.state.directionalShadowMap,Je.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Je.spotShadowMap.value=$.state.spotShadowMap,Je.spotLightMatrix.value=$.state.spotLightMatrix,Je.spotLightMap.value=$.state.spotLightMap,Je.pointShadowMap.value=$.state.pointShadowMap,Je.pointShadowMatrix.value=$.state.pointShadowMatrix),oe.currentProgram=tt,oe.uniformsList=null,tt}function tr(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=kr.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function _s(N,J){let se=ie.get(N);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.batchingColor=J.batchingColor,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.instancingMorph=J.instancingMorph,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function An(N,J,se,oe,$){J.isScene!==!0&&(J=fe),ge.resetTextureUnits();let Me=J.fog,Re=oe.isMeshStandardMaterial?J.environment:null,Ve=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:cn,He=(oe.isMeshStandardMaterial?Ge:Le).get(oe.envMap||Re),st=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,tt=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Je=!!se.morphAttributes.position,ft=!!se.morphAttributes.normal,At=!!se.morphAttributes.color,Nt=qi;oe.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Nt=x.toneMapping);let It=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,St=It!==void 0?It.length:0,Qe=ie.get(oe),Bt=h.state.lights;if(te===!0&&(H===!0||N!==y)){let en=N===y&&oe.id===b;re.setState(oe,N,en)}let xt=!1;oe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Bt.state.version||Qe.outputColorSpace!==Ve||$.isBatchedMesh&&Qe.batching===!1||!$.isBatchedMesh&&Qe.batching===!0||$.isBatchedMesh&&Qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Qe.instancing===!1||!$.isInstancedMesh&&Qe.instancing===!0||$.isSkinnedMesh&&Qe.skinning===!1||!$.isSkinnedMesh&&Qe.skinning===!0||$.isInstancedMesh&&Qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Qe.instancingMorph===!1&&$.morphTexture!==null||Qe.envMap!==He||oe.fog===!0&&Qe.fog!==Me||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==re.numPlanes||Qe.numIntersection!==re.numIntersection)||Qe.vertexAlphas!==st||Qe.vertexTangents!==tt||Qe.morphTargets!==Je||Qe.morphNormals!==ft||Qe.morphColors!==At||Qe.toneMapping!==Nt||Qe.morphTargetsCount!==St)&&(xt=!0):(xt=!0,Qe.__version=oe.version);let Qt=Qe.currentProgram;xt===!0&&(Qt=er(oe,J,$));let rn=!1,Zt=!1,vs=!1,Dt=Qt.getUniforms(),on=Qe.uniforms;if(ee.useProgram(Qt.program)&&(rn=!0,Zt=!0,vs=!0),oe.id!==b&&(b=oe.id,Zt=!0),rn||y!==N){ee.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Dt.setValue(F,"projectionMatrix",N.projectionMatrix),Dt.setValue(F,"viewMatrix",N.matrixWorldInverse);let qt=Dt.map.cameraPosition;qt!==void 0&&qt.setValue(F,j.setFromMatrixPosition(N.matrixWorld)),ae.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",N.isOrthographicCamera===!0),y!==N&&(y=N,Zt=!0,vs=!0)}if($.isSkinnedMesh){Dt.setOptional(F,$,"bindMatrix"),Dt.setOptional(F,$,"bindMatrixInverse");let en=$.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Dt.setValue(F,"boneTexture",en.boneTexture,ge))}$.isBatchedMesh&&(Dt.setOptional(F,$,"batchingTexture"),Dt.setValue(F,"batchingTexture",$._matricesTexture,ge),Dt.setOptional(F,$,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",$._indirectTexture,ge),Dt.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",$._colorsTexture,ge));let fn=se.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ye.update($,se,Qt),(Zt||Qe.receiveShadow!==$.receiveShadow)&&(Qe.receiveShadow=$.receiveShadow,Dt.setValue(F,"receiveShadow",$.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(on.envMap.value=He,on.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&J.environment!==null&&(on.envMapIntensity.value=J.environmentIntensity),Zt&&(Dt.setValue(F,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&nr(on,vs),Me&&oe.fog===!0&&de.refreshFogUniforms(on,Me),de.refreshMaterialUniforms(on,oe,U,B,h.state.transmissionRenderTarget[N.id]),kr.upload(F,tr(Qe),on,ge)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(kr.upload(F,tr(Qe),on,ge),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Dt.setValue(F,"center",$.center),Dt.setValue(F,"modelViewMatrix",$.modelViewMatrix),Dt.setValue(F,"normalMatrix",$.normalMatrix),Dt.setValue(F,"modelMatrix",$.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let en=oe.uniformsGroups;for(let qt=0,ni=en.length;qt<ni;qt++){let Ci=en[qt];lt.update(Ci,Qt),lt.bind(Ci,Qt)}}return Qt}function nr(N,J){N.ambientLightColor.needsUpdate=J,N.lightProbe.needsUpdate=J,N.directionalLights.needsUpdate=J,N.directionalLightShadows.needsUpdate=J,N.pointLights.needsUpdate=J,N.pointLightShadows.needsUpdate=J,N.spotLights.needsUpdate=J,N.spotLightShadows.needsUpdate=J,N.rectAreaLights.needsUpdate=J,N.hemisphereLights.needsUpdate=J}function ir(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,J,se){let oe=ie.get(N);oe.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ie.get(N.texture).__webglTexture=J,ie.get(N.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:se,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,J){let se=ie.get(N);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0};let sr=F.createFramebuffer();this.setRenderTarget=function(N,J=0,se=0){E=N,T=J,A=se;let oe=!0,$=null,Me=!1,Re=!1;if(N){let He=ie.get(N);if(He.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(F.FRAMEBUFFER,null),oe=!1;else if(He.__webglFramebuffer===void 0)ge.setupRenderTarget(N);else if(He.__hasExternalTextures)ge.rebindTextures(N,ie.get(N.texture).__webglTexture,ie.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Je=N.depthTexture;if(He.__boundDepthTexture!==Je){if(Je!==null&&ie.has(Je)&&(N.width!==Je.image.width||N.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(N)}}let st=N.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Re=!0);let tt=ie.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(tt[J])?$=tt[J][se]:$=tt[J],Me=!0):N.samples>0&&ge.useMultisampledRTT(N)===!1?$=ie.get(N).__webglMultisampledFramebuffer:Array.isArray(tt)?$=tt[se]:$=tt,M.copy(N.viewport),C.copy(N.scissor),I=N.scissorTest}else M.copy(X).multiplyScalar(U).floor(),C.copy(W).multiplyScalar(U).floor(),I=Q;if(se!==0&&($=sr),ee.bindFramebuffer(F.FRAMEBUFFER,$)&&oe&&ee.drawBuffers(N,$),ee.viewport(M),ee.scissor(C),ee.setScissorTest(I),Me){let He=ie.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,He.__webglTexture,se)}else if(Re){let He=J;for(let st=0;st<N.textures.length;st++){let tt=ie.get(N.textures[st]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+st,tt.__webglTexture,se,He)}}else if(N!==null&&se!==0){let He=ie.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,se)}b=-1},this.readRenderTargetPixels=function(N,J,se,oe,$,Me,Re,Ve=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Re!==void 0&&(He=He[Re]),He){ee.bindFramebuffer(F.FRAMEBUFFER,He);try{let st=N.textures[Ve],tt=st.format,Je=st.type;if(!ae.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=N.width-oe&&se>=0&&se<=N.height-$&&(N.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve),F.readPixels(J,se,oe,$,qe.convert(tt),qe.convert(Je),Me))}finally{let st=E!==null?ie.get(E).__webglFramebuffer:null;ee.bindFramebuffer(F.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(N,J,se,oe,$,Me,Re,Ve=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Re!==void 0&&(He=He[Re]),He)if(J>=0&&J<=N.width-oe&&se>=0&&se<=N.height-$){ee.bindFramebuffer(F.FRAMEBUFFER,He);let st=N.textures[Ve],tt=st.format,Je=st.type;if(!ae.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),N.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve),F.readPixels(J,se,oe,$,qe.convert(tt),qe.convert(Je),0);let At=E!==null?ie.get(E).__webglFramebuffer:null;ee.bindFramebuffer(F.FRAMEBUFFER,At);let Nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await fd(F,Nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.deleteBuffer(ft),F.deleteSync(Nt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,J=null,se=0){let oe=Math.pow(2,-se),$=Math.floor(N.image.width*oe),Me=Math.floor(N.image.height*oe),Re=J!==null?J.x:0,Ve=J!==null?J.y:0;ge.setTexture2D(N,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,Re,Ve,$,Me),ee.unbindTexture()};let ia=F.createFramebuffer(),Zr=F.createFramebuffer();this.copyTextureToTexture=function(N,J,se=null,oe=null,$=0,Me=null){Me===null&&($!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=$,$=0):Me=0);let Re,Ve,He,st,tt,Je,ft,At,Nt,It=N.isCompressedTexture?N.mipmaps[Me]:N.image;if(se!==null)Re=se.max.x-se.min.x,Ve=se.max.y-se.min.y,He=se.isBox3?se.max.z-se.min.z:1,st=se.min.x,tt=se.min.y,Je=se.isBox3?se.min.z:0;else{let fn=Math.pow(2,-$);Re=Math.floor(It.width*fn),Ve=Math.floor(It.height*fn),N.isDataArrayTexture?He=It.depth:N.isData3DTexture?He=Math.floor(It.depth*fn):He=1,st=0,tt=0,Je=0}oe!==null?(ft=oe.x,At=oe.y,Nt=oe.z):(ft=0,At=0,Nt=0);let St=qe.convert(J.format),Qe=qe.convert(J.type),Bt;J.isData3DTexture?(ge.setTexture3D(J,0),Bt=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ge.setTexture2DArray(J,0),Bt=F.TEXTURE_2D_ARRAY):(ge.setTexture2D(J,0),Bt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);let xt=F.getParameter(F.UNPACK_ROW_LENGTH),Qt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),rn=F.getParameter(F.UNPACK_SKIP_PIXELS),Zt=F.getParameter(F.UNPACK_SKIP_ROWS),vs=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,It.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,st),F.pixelStorei(F.UNPACK_SKIP_ROWS,tt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);let Dt=N.isDataArrayTexture||N.isData3DTexture,on=J.isDataArrayTexture||J.isData3DTexture;if(N.isDepthTexture){let fn=ie.get(N),en=ie.get(J),qt=ie.get(fn.__renderTarget),ni=ie.get(en.__renderTarget);ee.bindFramebuffer(F.READ_FRAMEBUFFER,qt.__webglFramebuffer),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let Ci=0;Ci<He;Ci++)Dt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ie.get(N).__webglTexture,$,Je+Ci),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ie.get(J).__webglTexture,Me,Nt+Ci)),F.blitFramebuffer(st,tt,Re,Ve,ft,At,Re,Ve,F.DEPTH_BUFFER_BIT,F.NEAREST);ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||N.isRenderTargetTexture||ie.has(N)){let fn=ie.get(N),en=ie.get(J);ee.bindFramebuffer(F.READ_FRAMEBUFFER,ia),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,Zr);for(let qt=0;qt<He;qt++)Dt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,$,Je+qt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,$),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,en.__webglTexture,Me,Nt+qt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,en.__webglTexture,Me),$!==0?F.blitFramebuffer(st,tt,Re,Ve,ft,At,Re,Ve,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(Bt,Me,ft,At,Nt+qt,st,tt,Re,Ve):F.copyTexSubImage2D(Bt,Me,ft,At,st,tt,Re,Ve);ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?N.isDataTexture||N.isData3DTexture?F.texSubImage3D(Bt,Me,ft,At,Nt,Re,Ve,He,St,Qe,It.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,Me,ft,At,Nt,Re,Ve,He,St,It.data):F.texSubImage3D(Bt,Me,ft,At,Nt,Re,Ve,He,St,Qe,It):N.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,ft,At,Re,Ve,St,Qe,It.data):N.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,ft,At,It.width,It.height,St,It.data):F.texSubImage2D(F.TEXTURE_2D,Me,ft,At,Re,Ve,St,Qe,It);F.pixelStorei(F.UNPACK_ROW_LENGTH,xt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,rn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vs),Me===0&&J.generateMipmaps&&F.generateMipmap(Bt),ee.unbindTexture()},this.initRenderTarget=function(N){ie.get(N).__webglFramebuffer===void 0&&ge.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ge.setTextureCube(N,0):N.isData3DTexture?ge.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ge.setTexture2DArray(N,0):ge.setTexture2D(N,0),ee.unbindTexture()},this.resetState=function(){T=0,A=0,E=null,ee.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};function Go(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new bt,l=0;for(let u=0;u<s.length;++u){let d=s[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Wd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][f]);let g=Wd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Wd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Tt(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function ku(s,e){if(e===pu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Or||e===Vo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Or)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ai=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Wi.extractUrlBase(e);o=Wi.resolveURL(l,this.path)}else o=Wi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Pr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jd){try{o[_t.KHR_BINARY_GLTF]=new ch(e)}catch(d){i&&i(d);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new mh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case _t.KHR_MATERIALS_UNLIT:o[d]=new Xu;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[d]=new lh(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[d]=new uh;break;case _t.KHR_MESH_QUANTIZATION:o[d]=new hh;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function av(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wu=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],cn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Lo(u),l.distance=d;break;case"spot":l=new Po(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Xu=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(i)}},qu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(a,a)}return Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ju=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},eh=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},sh=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},rh=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},oh=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,i.mode,i.filter),p})})}else return null}},ah=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let g of d){let _=new it,m=new k,h=new En,v=new k(1,1,1),S=new wt(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&h.fromBufferAttribute(c.ROTATION,x),c.SCALE&&v.fromBufferAttribute(c.SCALE,x),S.setMatrixAt(x,_.compose(m,h,v));for(let x in c)if(x==="_COLOR_0"){let w=c[x];S.instanceColor=new ls(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);mt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),p.push(S)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},jd="glTF",Wo=12,Xd={JSON:1313821514,BIN:5130562},ch=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wo,r=new DataView(e,Wo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Xd.JSON){let l=new Uint8Array(e,Wo+o,a);this.content=n.decode(l)}else if(c===Xd.BIN){let l=Wo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=dh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=dh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Hr[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let _=p.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}d(p)},a,l,cn,f)})})}},uh=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hh=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},el=class extends ki{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,d=(n-t)/u,f=d*d,p=f*d,g=e*l,_=g-l,m=-2*p+3*f,h=p-f,v=1-m,S=h-f+d;for(let x=0;x!==a;x++){let w=o[_+x+a],T=o[_+x+c]*u,A=o[g+x+a],E=o[g+x]*u;r[x]=v*w+S*T+m*A+h*E}return r}},cv=new En,fh=class extends el{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return cv.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qd={9728:an,9729:Ht,9984:dc,9985:Lr,9986:Ws,9987:Pn},Yd={33071:mi,33648:as,10497:gn},Vu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lv={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Is},Hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),s.DefaultMaterial}function Js(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function fv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dv(s){let e,t=s.extensions&&s.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gu(t.attributes):e=s.indices+":"+Gu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Gu(s.targets[n]);return e}function Gu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ph(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mv=new it,mh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new av,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ks(this.options.manager):this.textureLoader=new Do(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Js(r,a,i),wi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Wi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Vu[i.type],a=Hr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Tt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Vu[i.type],l=Hr[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(p&&p!==d){let h=Math.floor(f/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+h+":"+i.count,S=t.cache.get(v);S||(_=new l(a,h*p,i.count*p/u),S=new Er(_,p/u),t.cache.add(v,S)),m=new Cr(S,c,f%p/u,g)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),m=new Tt(_,c,g);if(i.sparse!==void 0){let h=Vu.SCALAR,v=Hr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new v(o[1],S,i.sparse.count*h),T=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,E=w.length;A<E;A++){let b=w[A];if(m.setX(b,T[A*c]),c>=2&&m.setY(b,T[A*c+1]),c>=3&&m.setZ(b,T[A*c+2]),c>=4&&m.setW(b,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=qd[f.magFilter]||Ht,u.minFilter=qd[f.minFilter]||Pn,u.wrapS=Yd[f.wrapS]||gn,u.wrapT=Yd[f.wrapT]||gn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==an&&u.minFilter!==Ht,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Gt(_);m.needsUpdate=!0,f(m)}),t.load(Wi.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),wi(d,o),d.userData.mimeType=o.mimeType||pv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new hs,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new us,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){let d=i[_t.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],cn),a.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Et)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let u=r.alphaMode||Hu.OPAQUE;if(u===Hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Hu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yt){let d=r.emissiveFactor;a.emissive=new Ce().setRGB(d[0],d[1],d[2],cn)}return r.emissiveTexture!==void 0&&o!==yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),wi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Js(i,d,r),d})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Zd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=dv(l),d=i[u];if(d)o.push(d.promise);else{let f;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Zd(new bt,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?uv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,g=u.length;p<g;p++){let _=u[p],m=o[p],h,v=l[p];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)h=r.isSkinnedMesh===!0?new yo(_,v):new ut(_,v),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?h.geometry=ku(h.geometry,Vo):m.mode===$n.TRIANGLE_FAN&&(h.geometry=ku(h.geometry,Or));else if(m.mode===$n.LINES)h=new Ns(_,v);else if(m.mode===$n.LINE_STRIP)h=new Us(_,v);else if(m.mode===$n.LINE_LOOP)h=new Mo(_,v);else if(m.mode===$n.POINTS)h=new Fs(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&fv(h,r),h.name=t.createUniqueName(r.name||"mesh_"+e),wi(h,r),m.extensions&&Js(i,h,m),t.assignFinalMaterial(h),d.push(h)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Js(i,d[0],r),d[0];let f=new kt;r.extensions&&Js(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Hn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let f=new it;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new bo(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,f=i.channels.length;d<f;d++){let p=i.channels[d],g=i.samplers[p.sampler],_=p.target,m=_.node,h=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",h)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],g=d[2],_=d[3],m=d[4],h=[];for(let S=0,x=f.length;S<x;S++){let w=f[S],T=p[S],A=g[S],E=_[S],b=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let y=n._createAnimationTracks(w,T,A,E,b);if(y)for(let M=0;M<y.length;M++)h.push(y[M])}let v=new Co(r,void 0,h);return wi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,mv)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Rr:l.length>1?u=new kt:l.length===1?u=l[0]:u=new mt,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),wi(u,r),r.extensions&&Js(n,u,r),r.matrix!==void 0){let d=new it;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kt;n.name&&(r.name=i.createUniqueName(n.name)),wi(r,n),n.extensions&&Js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);let l=u=>{let d=new Map;for(let[f,p]of i.associations)(f instanceof Rn||f instanceof Gt)&&d.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&d.set(f,p)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ms[r.path]===ms.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ms[r.path]){case ms.weights:l=_i;break;case ms.rotation:l=vi;break;case ms.translation:case ms.scale:l=yi;break;default:switch(n.itemSize){case 1:l=_i;break;case 2:case 3:default:l=yi;break}break}let u=i.interpolation!==void 0?lv[i.interpolation]:Ps,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+ms[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ph(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof vi?fh:el;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gv(s,e,t){let n=e.attributes,i=new bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let u=ph(Hr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let _=ph(Hr[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Cn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Zd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=dh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return vt.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),wi(s,e),gv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?hv(s,e.targets,t):s})}var Xo=globalThis.maruAssets31["assets/HaesolLab-4ac50a797af3.glb"];var Kd=globalThis.maruAssets31["assets/HaesolAtlas-79877bbd46d0.webp"];var gh=(s,e=s)=>Object.assign(document.createElement("canvas"),{width:s,height:e});async function Jd(s){let e=2331,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,[n,i]=await Promise.all([new Ai().parseAsync(Xo.buffer.slice(Xo.byteOffset,Xo.byteOffset+Xo.byteLength),""),new fs().loadAsync(Kd)]),r=new kt;r.name="Haesol_50m",r.scale.setScalar(.04),r.position.set(1,0,1.5),r.rotation.y=Math.PI/2,s.add(r),r.visible=!1;function o(T,A,E=!1){let b=gh(512),y=b.getContext("2d"),M=i.width/2;if(y.drawImage(i,M*T+5,M*A+5,M-10,M-10,0,0,512,512),E){let I=y.getImageData(0,0,512,512),P=I.data;for(let L=0;L<P.length;L+=4)P[L+3]=Math.max(0,Math.min(255,(209-P[L])*5)),P[L]*=.82,P[L+1]*=.83,P[L+2]*=.96;y.putImageData(I,0,0)}let C=new Sn(b);return C.anisotropy=8,C.colorSpace=Et,C.wrapS=C.wrapT=as,C}let a=o(0,0),c=o(1,0),l=o(0,1,!0),u=o(1,1),d=[],f=[];n.scene.updateMatrixWorld(!0),n.scene.traverse(T=>{T.isMesh&&!T.name.startsWith("Avenue_")&&f.push(T)});for(let T of f){let A=T.name.split("_")[1],E=T.geometry,b=T.material.clone();if(T.material=b,T.castShadow=T.receiveShadow=!0,E.applyMatrix4(T.matrixWorld),/^(Layby|Sedan)_/.test(T.name)&&(E.translate(0,.407,0),T.name==="Layby_road")){let C=E.attributes.position;for(let I=0;I<C.count;I++)C.getY(I)<.8&&C.setY(I,-.05)}T.matrix.identity(),T.position.set(0,0,0),T.scale.setScalar(1),T.quaternion.identity(),r.add(T);let{position:y,normal:M}=E.attributes;if((A==="shell"||A==="seam"||A==="cap"||A==="pave"||A==="kerb")&&(b.onBeforeCompile=C=>{C.vertexShader=`varying vec3 bayPoint;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bayPoint=position;`),C.fragmentShader=`varying vec3 bayPoint;
`+C.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float foot=1.-smoothstep(.7,2.24,bayPoint.y);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        float patina=sin(bayPoint.x*22.+bayPoint.z*35.)*sin(bayPoint.y*2.3+bayPoint.z*.1);
        diffuseColor.rgb*=.96-.19*foot+.07*grain+.027*patina;
      `)}),A==="leaf"){T.visible=!1;continue}if(A==="brick"||A==="road"||A==="cafe"){let C=[];for(let I=0;I<y.count;I++){let P=y.getX(I),L=y.getY(I),D=y.getZ(I),B=Math.abs(M.getX(I))>.5?D:P,U=Math.abs(M.getY(I))>.5?D:L;if(A==="cafe")C.push((P-3.42)/9.08,(L-.96)/3.5);else{let O=A==="brick"?2.65:5.1;C.push(B/O,U/O)}}E.setAttribute("uv",new ot(C,2)),b.map=A==="brick"?a:A==="road"?c:u,b.color.setHex(A==="brick"?14268065:A==="road"?12368565:16179926),A==="cafe"?(b.emissiveMap=u,b.emissive.set(16772555),b.roughness=.28):(b.bumpMap=b.map,b.bumpScale=A==="brick"?.0025:.001,b.roughness=.84)}["glass","sky","night","room"].includes(A)&&!T.name.startsWith("Sedan")&&(b.metalness=.37,b.roughness=.17,b.envMapIntensity=1.55,A==="room"&&b.color.set(7892579),b.onBeforeCompile=C=>{C.vertexShader=`varying vec3 localPos;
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
    `)}),A==="paint"&&(b.metalness=.64,b.roughness=.21,b.envMapIntensity=2.1),["room","light","cafe"].includes(A)&&d.push([A,b])}function p(T,A,E,b,y,M,C,I,P){let L=gh(1536,Math.round(1536*M/y)),D=L.getContext("2d");D.fillStyle=C,D.fillRect(0,0,L.width,L.height),D.fillStyle=I,D.textAlign="center",D.textBaseline="middle",D.font="600 "+Math.round(P*L.height)+'px "Apple SD Gothic Neo",sans-serif',D.fillText(T,L.width/2,L.height*.535,L.width*.94);let B=new Sn(L);B.colorSpace=Et,B.anisotropy=8;let U=new ut(new Vt(y,M),new rt({map:B,emissiveMap:B,emissive:16777215,emissiveIntensity:.64}));U.position.set(A,E,b),r.add(U)}p("\uD574 \uC194 \uC81C \uACFC     /     H A E S O L    B A K E R Y",12.5,4.995,8.276,18.88,.93,"#123831","#ffebc6",.66),p("107",-12.5,38.89,7.302,2.4,2.2,"#27343e","#fffae8",.45),p("\uD574 \uC194   1 0 7 \uB3D9",-12.5,4.06,9.51,5.91,.33,"#263038","#fff1ca",.86);let g=new wt(new Vt(1,1),new rt({map:l,alphaTest:.43,side:Ct,roughness:.89}),2200),_=new mt,m=new Ce,h=0;for(let T of[-22,-3,1.65,23]){let A=7.27+t()*1.24;for(let E=0;E<368;E++){let b=E>=296,y=t()*6.283,M=Math.acos(2*t()-1),C=Math.pow(t(),.47)*(b?1.22:3.22)*(.92+.16*Math.sin(3*y+T)),I=b?.68:1+t()*1.32;_.position.set(T+C*Math.sin(M)*Math.cos(y),b?1.68+t()*.36:A+C*Math.cos(M)*.86,9.93+C*Math.sin(M)*Math.sin(y)),_.rotation.set(t()*2-1,t()*6.283,t()*3.42-1.73),_.scale.set(I,I,1),_.updateMatrix(),g.setMatrixAt(h,_.matrix),g.setColorAt(h++,m.setRGB(.69+t()*.51,.63+t()*.42,.49+t()*.5))}}g.name="Foliage",g.count=h,g.castShadow=g.receiveShadow=!0,r.add(g);let v=gh(128),S=v.getContext("2d"),x=S.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"#000d"),x.addColorStop(.52,"#0008"),x.addColorStop(1,"#0000"),S.fillStyle=x,S.fillRect(0,0,128,128);let w=new yt({map:new Sn(v),transparent:!0,opacity:.81,depthWrite:!1});for(let[T,A,E,b,y]of[[-12.5,0,.826,31,24],[12.5,0,.826,30,24],[7.45,15.06,.838,6.6,3.14],...[-22,-3,1.65,23].map(M=>[M,9.93,.87,5.5,5.5])]){let M=new ut(new Vt(b,y),w);M.rotation.x=-Math.PI/2,M.position.set(T,E,A),r.add(M)}return{lot:r,road:c,change(T,A){r.visible=T;for(let[E,b]of d)b.emissiveIntensity=E==="room"?.025+A*1.24:E==="light"?.17+A*1.8:.57+A*.98}}}var qo=class s extends ut{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new zt;let n=this,i=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new mn,d=new k,f=new k,p=new k,g=new it,_=new k(0,0,-1),m=new pt,h=new k,v=new k,S=new pt,x=new it,w=this.camera,T=new xn(r,o,{samples:l,type:Kn}),A=new Wt({name:c.name!==void 0?c.name:"unspecified",uniforms:qs.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(E,b,y){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),h.subVectors(f,p),h.dot(d)>0===!0&&this.forceUpdate===!1)return;h.reflect(d).negate(),h.add(f),g.extractRotation(y.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(p),v.subVectors(f,_),v.reflect(d).negate(),v.add(f),w.position.copy(h),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(d),w.lookAt(v),w.far=y.far,w.updateMatrixWorld(),w.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=w.projectionMatrix;S.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],S.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],S.z=-1,S.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(S)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;let I=E.getRenderTarget(),P=E.xr.enabled,L=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(T),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,w),E.xr.enabled=P,E.shadowMap.autoUpdate=L,E.setRenderTarget(I);let D=y.viewport;D!==void 0&&E.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};qo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var $d=globalThis.maruAssets31["assets/asphalt_04-Diffuse-11a8132be695.jpg"];var Qd=globalThis.maruAssets31["assets/asphalt_04-nor_gl-804dd3d88bb4.jpg"];var ep=globalThis.maruAssets31["assets/asphalt_04-arm-296f3945cbb5.jpg"];var tp=globalThis.maruAssets31["assets/brick_pavement_04-Diffuse-864871087e10.jpg"];var np=globalThis.maruAssets31["assets/brick_pavement_04-nor_gl-0c9968af9472.jpg"];var ip=globalThis.maruAssets31["assets/brick_pavement_04-arm-5b188809c5ac.jpg"];var sp=globalThis.maruAssets31["assets/red_brick-Diffuse-178d806eed47.jpg"];var rp=globalThis.maruAssets31["assets/red_brick-nor_gl-06bb33744805.jpg"];var op=globalThis.maruAssets31["assets/red_brick-arm-fc724b936b72.jpg"];var ap=globalThis.maruAssets31["assets/day-4b4270b9e2dc.jpg"];var cp=globalThis.maruAssets31["assets/sunset-ff856ca46a58.jpg"];var lp=globalThis.maruAssets31["assets/night-339106d9dfa4.jpg"];var up=globalThis.maruAssets31["assets/PavementAO-e12278f52c8a.png"];var Yo=new k;function Qn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Yo.copy(e),Yo[n]=0,Yo.normalize();let l=.5*o/(o+a),u=1-Yo.angleTo(s)/c;return Math.sign(Yo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Gr=class s extends Mn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,_=new k,m=.5/o;for(let h=0,v=0;h<d.length;h+=3,v+=2)switch(c.fromArray(d,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[h+0]=u.x*Math.sign(c.x)+l.x*r,d[h+1]=u.y*Math.sign(c.y)+l.y*r,d[h+2]=u.z*Math.sign(c.z)+l.z*r,f[h+0]=l.x,f[h+1]=l.y,f[h+2]=l.z,Math.floor(h/g)){case 0:_.set(1,0,0),p[v+0]=Qn(_,l,"z","y",r,n),p[v+1]=1-Qn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),p[v+0]=1-Qn(_,l,"z","y",r,n),p[v+1]=1-Qn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),p[v+0]=1-Qn(_,l,"x","z",r,e),p[v+1]=Qn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[v+0]=1-Qn(_,l,"x","z",r,e),p[v+1]=1-Qn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[v+0]=1-Qn(_,l,"x","y",r,e),p[v+1]=1-Qn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),p[v+0]=Qn(_,l,"x","y",r,e),p[v+1]=1-Qn(_,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function hp(s,e){let t=new ln({color:11452098,metalness:.64,roughness:.215,clearcoat:1,clearcoatRoughness:.092,envMapIntensity:1.66}),n=new ln({color:2108984,metalness:.41,roughness:.078,clearcoat:1,envMapIntensity:1.36}),i=new rt({color:11646645,roughness:.26,metalness:.76}),r=new rt({color:1447961,roughness:.86}),o=new rt({color:1448476,roughness:.31,metalness:.32}),a=new rt({color:16777215,emissive:16773082}),c=new rt({color:12064007,emissive:16719117});e.push([a,"light"],[c,"rear"]);let l=new Map,u=(_,m,h=0,v=0,S=0,x=0,w=0)=>{l.has(_)||l.set(_,[]),m.rotateZ(x),m.rotateY(w),m.translate(h,v,S),m.index&&(m=m.toNonIndexed()),m.deleteAttribute("uv"),l.get(_).push(m)};function d(_,m,h,v,S,x,w,T=.014,A=0,E=0){u(_,new Gr(S,x,w,2,T),m,h,v,A,E)}function f(_,m,h){let v=new fi(h.map(S=>new k(...S)));u(_,new zs(v,h.length*4,m,6,!1))}function p(_,m,h,v){let S=new fi(m.map(([E,b,y])=>new k(E,b,y))).getPoints(48),x=new bt,w=[],T=[];S.forEach(({x:E,y:b,z:y},M)=>{for(let C=0;C<v.length;C++){let[I,P]=v[C];if(w.push(E,h+(b-h)*P,y*I),M){let L=(M-1)*v.length+C,D=(M-1)*v.length+(C+1)%v.length;T.push(L,D,L+v.length,D,D+v.length,L+v.length)}}});let A=(S.length-1)*v.length;for(let E=1;E<v.length-1;E++)T.push(0,E+1,E,A,A+E,A+E+1);x.setAttribute("position",new ot(w,3)),x.setIndex(T),x.computeVertexNormals(),u(_,x)}p(t,[[-2.4,.67,.72],[-2.37,.81,.815],[-2.23,.945,.924],[-1.99,.975,.967],[-1.51,.97,.993],[-.78,.942,.964],[.5,.898,.96],[1.43,.898,.986],[1.96,.821,.936],[2.274,.754,.879],[2.4,.624,.75]],.167,[[-.81,0],[-.956,.094],[-.99,.39],[-.995,.7],[-1,.76],[-.996,.789],[-.97,.805],[-.951,.902],[-.897,.963],[-.77,1],[0,1.02],[.77,1],[.897,.963],[.951,.902],[.97,.805],[.996,.789],[1,.76],[.995,.7],[.99,.39],[.956,.094],[.81,0]]),p(n,[[-1.94,.965,.806],[-1.45,1.141,.833],[-.73,1.437,.822],[-.37,1.508,.824],[.24,1.493,.843],[.56,1.408,.862],[1.345,.91,.859],[1.5,.844,.829]],.816,[[-.999,0],[-1,.124],[-.996,.19],[-.88,.84],[-.834,.92],[-.71,.961],[0,1],[.71,.961],[.834,.92],[.88,.84],[.996,.19],[1,.124],[.999,0]]),p(t,[[-.85,1.414,.66],[-.632,1.49,.692],[-.24,1.535,.711],[.094,1.532,.713],[.456,1.472,.687]],1.36,[[-.91,0],[-1,.51],[-.985,.71],[-.83,.89],[0,1],[.83,.89],[.985,.71],[1,.51],[.91,0]]),d(o,0,.188,0,4.36,.14,1.78,.05),d(o,2.388,.419,0,.052,.25,1.32,.038),d(i,2.409,.402,0,.047,.13,.47),d(o,-2.388,.451,0,.046,.216,.694),d(i,-2.418,.456,0,.023,.132,.47),d(c,-2.393,.706,0,.027,.037,1.52);for(let _ of[-1,1]){let m=h=>h.map(([v,S,x])=>[v,S,x*_]);f(t,.043,m([[-1.92,.94,.842],[-1.5,1.104,.76],[-.72,1.402,.691],[-.32,1.482,.68],[.325,1.454,.688],[.586,1.375,.71],[1.324,.895,.845]])),f(i,.013,m([[-1.85,.945,.86],[-.9,.93,.859],[.23,.901,.861],[1.245,.872,.882]])),f(o,.049,m([[-.242,.913,.83],[-.25,1.185,.787],[-.263,1.458,.698]])),f(o,.024,m([[-1.31,.957,.854],[-.913,1.322,.703]])),f(i,.017,m([[-1.2,.24,.951],[-.06,.22,.943],[1.15,.23,.952]]));for(let h of[-1.02,.06])d(i,h,.785,_*.968,.214,.033,.03,.013);d(o,.761,1.043,.912*_,.156,.068,.26),d(t,.757,1.092,1.047*_,.203,.124,.275,.054),d(o,.662,1.082,1.05*_,.024,.092,.208),f(a,.029,m([[2.39,.605,.416],[2.355,.635,.727],[2.205,.672,.882],[1.926,.719,.935]])),f(c,.052,m([[-2.388,.727,.547],[-2.331,.739,.868],[-2.066,.769,.967],[-1.92,.776,.961]]));for(let h of[-1.536,1.526]){let v=_*.989,S=.358;u(o,new Xt(.393,.393,.044,48).rotateX(Math.PI/2),h,S,v),u(r,new xi(.281,.075,12,48),h,S,v+_*.028),u(i,new xi(.234,.017,8,40),h,S,v+_*.079),u(i,new Xt(.063,.063,.13,24).rotateX(Math.PI/2),h,S,v+_*.046);for(let w=0;w<10;w++){let T=w*Math.PI*.2;d(i,h+Math.cos(T)*.136,S+Math.sin(T)*.136,v+_*.082,.187,.027,.019,.008,T+.136)}let x=Array.from({length:20},(w,T)=>[h+.402*Math.cos(Math.PI*T/19),S+.412*Math.sin(Math.PI*T/19),_*.988]);f(t,.029,x)}}for(let[_,m]of l){let h=new ut(Go(m),_);h.position.set(7.45,.83,15.06),h.castShadow=h.receiveShadow=!0,h.name="Touring",s.add(h),m.forEach(v=>v.dispose())}}function fp(s,e,t){let n=61315,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=new mt,o=new Ce,a=(M,C,I,P)=>{let L=new wt(C,I,P.length);return L.name=M,P.forEach(([D,B,U,O,V,X,W,Q=0,Z=0,te=0],H)=>{r.position.set(D,B,U),r.rotation.set(Q,Z,te),r.scale.set(O,V,X),r.updateMatrix(),L.setMatrixAt(H,r.matrix),L.setColorAt(H,o.set(W))}),L.castShadow=L.receiveShadow=!0,s.add(L),L},c=[],l=[],u=[],d=[],f=[],p=[],g=10712913,_=2501417,m=15720639,h=14196311;for(let M=0;M<4;M++){let C=5.87+4.45*M;if(M===0||M===2){l.push([C,2.24,10.65,.037,2.78,.037,_]),f.push([C,3.32,10.65,1.78,.57,1.78,m]),l.push([C,3.015,10.65,1.784,.088,1.784,11963223],[C,3.633,10.65,.066,.116,.066,_]);for(let I=0;I<10;I++){let P=I*Math.PI/5;c.push([C+.8*Math.sin(P),3.2,10.65+.8*Math.cos(P),.036,.036,1.58,g,.284,P,0])}}for(let I of[-1,1]){l.push([C+I*.25,1.802,10.58,.068,.16,.068,m],[C+I*.25,1.887,10.58,.057,.005,.057,3282960]);for(let P=0;P<3;P++)p.push([C+I*1.18,1.48+P*.18,10.65,.07,.105,.58,g])}for(let I=0;I<2;I++){let P=C-.93+I*1.78;l.push([P,4.01,7.93,.015,.62,.015,_]),d.push([P,3.68,7.93,.14,.15,.14,16766093]),f.push([P,3.85,7.93,.25,.245,.25,7357480])}}for(let M=0;M<=18;M++)c.push([3.5+M,11.43,-6.53,.047,1.64,.047,_]);c.push([12.5,12.26,-6.53,18.1,.06,.06,_],[12.5,11.59,-6.53,18.15,.034,.034,_]);for(let M of[-1,1]){l.push([12.5+M*10.04,5.86,6.31,.087,9.84,.087,7303274]),c.push([12.5+M*9.92,5.45,-.21,.28,.18,14.2,_]);for(let C=0;C<12;C++){let I=4.2+C*3.08,P=-12.5+M*5.3;if(c.push([P,I+2.87,6.45,8.13,.085,.53,6579809]),i()>.33){let L=P+M*2.92;c.push([L,I+.52,6.72,1.05,.61,.51,13553090],[L,I+.52,6.99,.92,.49,.037,6582385]);for(let D=0;D<6;D++)p.push([L,I+.31+D*.08,7.013,.9,.019,.024,13486263])}if(i()>.45){let L=P-M*2;c.push([L,I+.31,6.74,1.66,.32,.47,7751470]);for(let D=0;D<25;D++)u.push([L+i()*1.53-.765,I+.48+i()*.18,6.74+i()*.31-.14,.23,.24,.22,i()>.4?5531175:3231530])}}}for(let M=-24.5;M<25;M++)c.push([M,.82,12.46,.981,.154,.18,12169379]);for(let M=-23;M<24;M+=8){c.push([M,.837,12.94,.9,.021,.42,_]);for(let C=0;C<13;C++)p.push([M-.411+C*.068,.853,12.94,.027,.014,.41,7369067])}let v=[[4.5,11.46,5.6,2.4],[20.5,11.46,5.6,2.4],[12.5,11.46,5.6,7.8],[-18.2,1.175,8.1,4.71],[-6.8,1.175,8.1,4.71],[3.27,1.18,10.7,1.12],[21.71,1.18,10.7,1.12],[12.56,1.14,8.91,1.11]];for(let[M,C,I,P]of v){c.push([M,C,I,P,.63,.88,6707013],[M,C+.31,I,P+.05,.064,.91,11047027]);for(let L=0;L<P*25;L++){let D=.17+i()*.23;u.push([M+(i()-.5)*P,C+.36+i()*.31,I+i()*.72-.36,D,D*.96,D,[6582850,3427620,4217906,5729843][L%4]])}}for(let M=0;M<2;M++){let C=8.15+M*8.97;c.push([C,1.57,8.25,.85,1.3,.08,12489822,-.18],[C,1.57,8.31,.725,1.155,.04,2437163,-.18],[C,1.57,8.03,.85,1.3,.07,g,.18]);for(let I=0;I<6;I++)p.push([C,1.829-I*.11,8.35+I*.02,I===0?.33:.5,I===0?.058:.018,.02,m,-.18])}let S=new rt({roughness:.68});a("Trim",new Mn,S,c);let x=a("Fittings",new Mn,S,p);a("CafeTables",new Xt(1,1,1,10),S,l),a("Canopies",new Xt(.15,1,1,10),new rt({side:Ct}),f);let w=new rt({emissive:16756830});t.push([w,"light"]),a("Lanterns",new kn(1,8,5),w,d);let T=[];for(let[M,C,I,P]of u)for(let L=0;L<(e?1:3);L++)T.push([M,C,I,2.54*P,2.41*P,1,[15396795,9351035,11585153,10136189][L],i()*1.84-1.12,i()*6.283,i()*2-1]);let A=s.getObjectByName("Foliage"),E=[];for(let M=0;M<4;M++){let C=[-22,-3,1.65,23][M],I=[7.91,7.36,8.89,7.72][M];for(let P=0;P<19;P++){let L=P*2.399,D=P/18,B=(2.37-.36*D)*Math.sin(D*2.25+.88),U=C+Math.cos(L)*B,O=9.93+Math.sin(L)*B,V=I-1.66+3.9*D+i()*.61;for(let X=0;X<(e?17:34);X++){let W=i()*6.283,Q=.32+i()*1.19,Z=.62+i()*.95;E.push([U+Math.cos(W)*Q,V+i()*2.45-1.16,O+Math.sin(W)*Q,Z,Z*.97,1,[10400901,11715969,16381868,13357451,15657132][Math.floor(i()*3+D*1.95)],i()*1.94-1,i()*6.283,i()*3.24-1.58])}}for(let P=0;P<80;P++)E.push([C+i()*2-1,1.78+i()*.46,9.93+i()*2-1,.8,.8,1,12371850,.12,i()*6.283,i()*4])}let b=a("Shrubs",A.geometry,A.material,T),y=a("Leaves",A.geometry,A.material,E);return y.material.alphaTest=.39,M=>{A.visible=M===0,y.visible=M!==0,b.visible=M!==0,x.visible=!e&&M>0}}var xv=s=>new fs().loadAsync(s);function dp(s,e){let t=document.createElement("canvas");return t.width=s.width/e,t.height=s.height/e,t.getContext("2d").drawImage(s,0,0,t.width,t.height),t}function _v(s,e){let t=dp(s,e?2:1),n=t.getContext("2d").getImageData(0,0,t.width,t.height).data,i=new Uint16Array(n.length),r=wr.toHalfFloat(1),o=Array.from({length:256},(c,l)=>wr.toHalfFloat(Math.min(20,(2**(l/25.5)-1)/16)));for(let c=0;c<i.length;c+=4)i[c]=o[n[c]],i[c+1]=o[n[c+1]],i[c+2]=o[n[c+2]],i[c+3]=r;let a=new hi(i,t.width,t.height,Tn,Kn);return a.mapping=ps,a.minFilter=a.magFilter=Ht,a.wrapS=gn,a.flipY=!0,a.needsUpdate=!0,a}async function pp(s,e,t){let n=e.lot;n.name="Haesol_C",n.visible=!1;let i=await Promise.all([$d,Qd,ep,tp,np,ip,sp,rp,op,up,ap,cp,lp].map(xv)),r=i.slice(10).map(B=>_v(B,t)),o=i.slice(0,10).map((B,U)=>{let O=new Gt(U!==9&&t?dp(B,2):B);return U!==9&&(O.wrapS=O.wrapT=gn,U%3===0&&(O.colorSpace=Et)),O.anisotropy=t?4:12,O.needsUpdate=!0,O}),a=o[9];a.channel=1;let c={value:0},l=[],u=[],d=new qo(new Vt(1,1),{textureWidth:t?512:1536,textureHeight:t?384:1024,multisample:0,clipBias:1e-4});d.rotation.y=Math.PI/2,d.position.set(1.286,0,0),d.updateMatrixWorld(!0);let f={value:new it},p={value:d.getRenderTarget().texture},g=new ut(new Vt(49.92,13.69).rotateX(-Math.PI/2).translate(0,.431,25),new rt);g.name="Avenue_road",g.receiveShadow=!0,n.add(g);function _(B,U,O,V,X,W){let Q=B.geometry=B.geometry.clone(),Z=Q.attributes.position,te=Q.attributes.normal,H=[],G=[];for(let j=0;j<Z.count;j++){let ue=Z.getX(j),fe=Z.getY(j),Ie=Z.getZ(j);H.push((Math.abs(te.getX(j))>.5?Ie:ue)/V,(Math.abs(te.getY(j))>.5?-Ie:fe)/V),G.push((ue+25)/50,(18.2-Ie)/25)}Q.setAttribute("uv",new ot(H,2)),X&&Q.setAttribute("uv1",new ot(G,2)),U.color.set(W),U.roughness=1,U.metalness=0,U.map=o[O],U.normalMap=o[O+1],U.roughnessMap=o[O+2],U.aoMap=X?a:o[O+2],U.aoMapIntensity=X?.9:.8,U.normalScale.setScalar(O===6?.73:.62),U.bumpMap=null,U.onBeforeCompile=j=>{j.uniforms.sunTime=c,j.vertexShader=`varying vec3 pLot;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pLot=position;`),j.fragmentShader=`varying vec3 pLot;
uniform float sunTime;
`+j.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float patchiness=sin(2.84*pLot.x+sin(4.61*pLot.z))*sin(pLot.y+1.96*pLot.z);
     diffuseColor.rgb*=.94+.06*patchiness;
     ${O===0?`
      float wheel=abs(abs(abs(pLot.z-25.)-2.98)-.83);
      float roadEdge=min(abs(pLot.z-12.51),abs(pLot.z-18.1));
      diffuseColor.rgb*=.77+.23*smoothstep(.01,.65,wheel);
      diffuseColor.rgb*=.66+.34*smoothstep(.0,.37,roadEdge);
      float pool=max(0.,1.-length((pLot.xz-vec2(12.5,12.1))*vec2(.083,.25)));
      totalEmissiveRadiance+=vec3(.18,.085,.032)*pool*pool*sunTime;`:O===3?`
      float bakery=max(0.,1.-abs(pLot.z-7.2)*.22)*smoothstep(2.6,4.,pLot.x)*(1.-smoothstep(21.,22.6,pLot.x));
      float lobby=max(0.,1.-length((pLot.xz-vec2(-12.5,7.25))*vec2(.24,.234)));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.5,.69,.22)*(bakery*bakery+lobby)*sunTime;
      diffuseColor.rgb=diffuseColor.rgb*1.55+vec3(.044,.046,.046);
      diffuseColor.rgb*=.67+.33*smoothstep(.0,.76,abs(pLot.z-7.));`:`
      diffuseColor.rgb*=.62+.38*smoothstep(.85,2.5,pLot.y);
      diffuseColor.rgb*=.75+.25*smoothstep(.0,.4,abs(pLot.y-9.3));`}
    `)},U.customProgramCacheKey=()=>"surface-C-"+O}function m(B,U,O){l.push(B),U.roughness=O?.23:.17,U.metalness=.18,U.envMapIntensity=.6,O?(U.color.set(11707024),U.emissive.set(16764825)):B.name.endsWith("_room")?(U.color.set(8218969),U.emissive.set(16762754)):U.color.multiplyScalar(.47),U.onBeforeCompile=V=>{Object.assign(V.uniforms,{sunTime:c,mirrorMatrix:f,streetReflection:p}),V.vertexShader=`uniform mat4 mirrorMatrix;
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
       ${O?`
          outgoingLight=mix(outgoingLight,street*vec3(.63,.77,.86),valid*(.305+.5*grazing));`:`
          float curtain=step(.72,variation)*smoothstep(.58,.82,pane.y+.54*variation)*step(4.19,localLot.y);
          float weave=.62+.27*smoothstep(.23,.62,fract(15.*localLot.y+.07));
          outgoingLight=mix(outgoingLight*(.56+.58*variation),vec3(.37,.315,.25)*weave*(1.-.78*sunTime),curtain*.72);
          float room=step(.11,totalEmissiveRadiance.r);
          outgoingLight=mix(outgoingLight,street*vec3(.48,.64,.75),valid*clamp(.42+.36*grazing+.14*variation-.24*room,.14,.9));
          outgoingLight*=.84+.16*smoothstep(.0,.09,abs(pane.y-.89));`}
       #include <opaque_fragment>
    `)},U.customProgramCacheKey=()=>"glass-C-"+Number(O)}n.traverse(B=>{if(!B.isMesh)return;if(B.name.startsWith("Sedan_")&&!t){B.visible=!1;return}let U=B.material=B.material.clone(),O=B.name.split("_")[1];O==="brick"&&_(B,U,6,2.5,!1,15981251),O==="road"&&_(B,U,0,5.4,B!==g,12960703),B.name.startsWith("Base_")&&_(B,U,3,3.6,!0,16776183),["room","light","cafe"].includes(O)&&u.push([U,O]),["room","sky","glass","night","cafe"].includes(O)&&!B.name.startsWith("Sedan_")&&m(B,U,O==="cafe"),O==="paint"&&(U.roughness=.15,U.metalness=.58,U.color.set(7637908)),O==="green"&&U.color.set(1913129),O==="cedar"&&U.color.set(8803644),(O==="bark"||O==="cedar")&&(U.onBeforeCompile=V=>{V.uniforms.micro={value:o[0]},V.vertexShader=`varying vec3 barkLot;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
barkLot=position;`),V.fragmentShader=`varying vec3 barkLot;
uniform sampler2D micro;
`+V.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 barkUV=vec2(barkLot.x+barkLot.z*.72,barkLot.y*.14);
        diffuseColor.rgb*=.43+2.68*texture2D(micro,barkUV*.87).rgb;
       `)}),(O==="shell"||O==="seam"||O==="cap")&&(U.onBeforeCompile=V=>{V.uniforms.micro={value:o[3]},V.vertexShader=`varying vec3 pat;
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
     `)})}),t||hp(n,u);let h=fp(n,t,u),v=[],S=[],x=[];n.traverse(B=>{B.isMesh&&((/^(Layby_|Sedan_|Touring|Avenue_)/.test(B.name)||B.position.z>12.6)&&v.push([B,B.visible]),["Leaves","Shrubs","Foliage"].includes(B.name)&&S.push(B.material),/^(Avenue_road|Layby_road|Base_kerb|Base_pave)$/.test(B.name)&&x.push([B.material,B.material.color.clone()]))});let w={value:0};for(let B of new Set(S)){let U=B.onBeforeCompile.bind(B);B.customProgramCacheKey=()=>"haesol-seasonal31",B.onBeforeCompile=(O,V)=>{U(O,V),O.uniforms.foliageSeason=w,O.fragmentShader=`uniform float foliageSeason;
`+O.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float leafLuma=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
       if(foliageSeason>2.5){
         diffuseColor.rgb=vec3(0.83,0.9,0.96)*min(1.0,0.25+leafLuma*1.4);
       }else if(foliageSeason>1.5){
         diffuseColor.rgb=vec3(1.0,0.35,0.065)*(0.13+leafLuma*1.65);
       }
     `)}}let T=new k,A=new k,E=new k,b=null,y=null,M=!0,C=-1/0,I="",P=-1,L=()=>f.value.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1);L();let D=t?195:78;return{get front(){return b},maps:o,attach(B){if(b=B,n.visible=!!B,M=!0,L(),!!B){n.position.set(B.x,0,B.z),n.rotation.y=B.angle;for(let[U,O]of v)U.visible=B.clear&&O;d.position.set(B.x+.286*B.u,0,B.z+.286*B.v),d.rotation.y=B.angle,d.updateMatrixWorld(!0),n.updateMatrixWorld(!0)}},update(B,U,O){let{lamps:V}=B,X=r[B.dark>.55?2:B.warm>.5?1:0];if(s.environment!==X&&(s.environment=X,s.userData.skyPhoto=X,s.userData.hours29=r,M=!0),!b)return;let W=U*2+Number(O);if(I!==W){I=W,w.value=U;for(let Q of S)Q.color.set([16777215,15005403,16777215,16777215][U]);for(let[Q,Z]of x)Q.color.copy(Z).multiplyScalar(O?.63:1),Q.roughness=O?.42:1,U===3&&Q.color.lerp(vv,.56);M=!0}if(Math.abs(B.hour-P)>.18&&(P=B.hour,M=!0),c.value!==V||!y){c.value=V;for(let[Q,Z]of u)Q.emissiveIntensity=Z==="room"?.028+V*1.02:Z==="cafe"?.36+V*1.48:Z==="light"?.62+V*3:.17+V*1.64}},reflect(B,U,O,V,X){if(!b)return;let W=b;A.copy(U.position).sub(n.position);let Z=A.length()<(t?3.7:6.35)+(y?.65:0);if(Z!==y&&(y=Z,h(Z?2:0),M=!0,B.shadowMap.needsUpdate=!0),!B.setRenderTarget)return;let te=U.getWorldDirection(T),H=E.copy(n.position);if(H.y=.58,H.sub(U.position).normalize(),!Z||A.x*W.u+A.z*W.v<=.29||te.dot(H)<.13){C!==-1/0&&(L(),C=-1/0);return}if(M||(M=V),X-C<D||!M&&X-C<(t?1400:510))return;C=X,M=!1;let G=O.visible;O.visible=!1,l.forEach(ue=>ue.visible=!1);let j=B.shadowMap.needsUpdate;try{B.shadowMap.needsUpdate=!1,U.updateMatrixWorld(!0),d.onBeforeRender(B,s,U),f.value.copy(d.material.uniforms.textureMatrix.value).multiply(d.matrixWorld.clone().invert())}finally{O.visible=G,l.forEach(ue=>ue.visible=!0),B.shadowMap.needsUpdate=j}}}}var vv=new Ce(15003387);function mp(s){let{tiles:e}=s,{key:t,dirs:n}=City,i=(a,c,l)=>{let u=e[t(a,c)];return u?.t===l&&u.build==null&&City.tier(u)<4},r=null,o=1/0;for(let a of Object.values(e)){if(a.t!=="shop"||a.build!=null||City.tier(a)>3)continue;let{x:c,y:l}=a;for(let[u,d]of n){let f=c-d,p=l+u;if(!i(f,p,"home")||!i(c+u,l+d,"road")||!i(f+u,p+d,"road"))continue;let g=(c-1)**2+(l-1)**2+(u===1?0:.15);if(g>=o)continue;let m=[[c+u,l+d],[f+u,p+d]].every(([h,v])=>!s.civic.line.includes(t(h,v))&&!i(h+u,v+d,"road"));o=g,r={x:(c+f)/2,z:(l+p)/2,u,v:d,angle:Math.atan2(u,d),shop:t(c,l),home:t(f,p),clear:m}}}return r}function gp(s,e){let t=s||{x:1,z:1.5,u:1,v:0},n=(i,r,o)=>[t.x+t.u*i-t.v*r,o,t.z+t.v*i+t.u*r];return{eye:n(1.27,.06,.248),target:n(.3,-.45,.194),fov:e?60:46}}var{sin:sn,cos:hn,PI:Ko,atan2:tl,hypot:yp,min:yv,max:il,abs:vh}=Math,gs=k,yh=-.154,xp=.04,wn=(s,e,t)=>new gs(s,e,t);function jo(){let s=[];function e(c,l){let u=c.index?c.toNonIndexed():c;u.deleteAttribute("uv"),u.attributes.normal||u.computeVertexNormals();let d=new Ce(l),f=new Float32Array(u.attributes.position.count*3);for(let p=0;p<f.length;p+=3)d.toArray(f,p);u.setAttribute("color",new Tt(f,3)),s.push(u)}function t(c,l,u){let d=new bt;d.setAttribute("position",new ot(c.flat(),3)),d.setIndex(l),e(d,u)}function n(c,l,u,d,f){t([c,l,u,d],[0,1,2,0,2,3],f)}function i(c,l,u,d,f,p,g,_=0){e(new Mn(d,f,p).rotateZ(_).translate(c,l,u),g)}function r(c,l,u,d,f,p,g,_=0){e(new kn(1,16,10).scale(d,f,p).rotateZ(_).translate(c,l,u),g)}function o(c,l,u,d,f=u){let p=wn(...c),g=wn(...l),_=g.clone().sub(p),m=p.add(g).multiplyScalar(.5),h=new Xt(f,u,_.length(),8);h.applyQuaternion(new En().setFromUnitVectors(wn(0,1,0),_.normalize())),e(h.translate(m.x,m.y,m.z),d)}function a(){let c=Go(s);for(let l of s)l.dispose();return c}return{add:e,panel:n,box:i,ball:r,rod:o,finish:a}}var Gn=16053225,nl=1257282,_p=1471096,Zo=1384742,Zi=10069674,vp=11632985;function bv(){let s=jo(),e=jo(),t=jo(),{panel:n,box:i,rod:r,ball:o}=s,a=[[-5.62,1.58,1.01],[-4.7,1.76,1.02],[-3.2,1.86,1.03],[-1,1.92,1.07],[1.3,1.91,1.11],[2.6,1.79,1.18],[3.73,1.56,1.29],[4.72,1.21,1.43],[5.48,.78,1.56],[6.08,.33,1.68],[6.43,.014,1.75]],c=([l,u,d],f)=>[[l-il(0,l-3)*.39,-.75,0],[l-il(0,l-3)*.23,-.13,u*.76*f],[l-il(0,l-3)*.15,.12,u*.857*f],[l-.22,.29,u*.94*f],[l-.075,d-.31,u*.99*f],[l,d-.19,u*f],[l,d-.135,u*1.009*f],[l,d,u*f],[l,d,u*.91*f],[l,d-.033,0]];for(let l of[-1,1]){let u=[Zo,nl,2197387,nl,Gn,Zo,Gn,Zi,vp];for(let f=1;f<a.length;f++){let p=c(a[f-1],l),g=c(a[f],l);if(u.forEach((_,m)=>n(p[m],p[m+1],g[m+1],g[m],_)),f>=5){let _=m=>[m[0],m[1]+.68,m[2]];r(p[8],_(p[8]),.027,Zi),r(_(p[8]),_(g[8]),.032,Gn),r([p[8][0],p[8][1]+.32,p[8][2]],[g[8][0],g[8][1]+.32,g[8][2]],.018,Zi)}}for(let f of[0,a.length-1]){let p=c(a[f],l);for(let g=0;g<8;g++)n(p[g],p[g+1],[p[g+1][0],p[g+1][1],0],[p[g][0],p[g][1],0],nl)}for(let f=0;f<4;f++)o(-2.38+f*1.08,.655,l*1.845,.232,.111,.058,Zo);let d=l*1.38;n([-3.57,1.47,d],[2.9,1.47,d],[2.14,2.78,d*.9],[-3.38,2.78,d*.9],Zo);for(let f=0;f<6;f++){let p=-3.49+1.055*f,g=(_,m)=>[_,m,l*(1.41-(m-1.47)*.106)];e.panel(g(p,1.6),g(p+.957,1.6),g(p+.957-(f===5?.575:.024),2.67),g(p+.085,2.67),f%3?3364452:2375504),r(g(p,1.5),g(p+.074,2.77),.024,Zi)}i(-.35,1.39,d,6.57,.26,.104,Gn),i(-.35,1.41,d+l*.06,6.61,.091,.035,_p),i(-.52,2.825,l*1.476,7.07,.077,.06,_p);for(let f=0;f<4;f++){let p=-5.41+.59*f;r([p,1.027,d*1.105],[p,1.86,d*1.105],.034,Zi)}r([-5.42,1.85,d*1.105],[-3.49,1.85,d*1.105],.039,Gn);for(let f=0;f<2;f++)i(-4.94+.82*f,1.31,l*1.13,.72,.47,.59,13158071);s.add(new xi(.308,.075,8,28).translate(-2.58,1.65,l*1.47),15226658);for(let f=0;f<4;f++)i(-2.58+hn(f*Ko/2)*.308,1.65+sn(f*Ko/2)*.308,l*1.472,.14,.175,.16,Gn);t.ball(1.66,3.02,l*1.335,.09,.065,.071,l>0?3337394:16725029),r([-1.28,2.92,d*.42],[-.97,3.91,d*.33],.059,Gn),r([-.71,2.92,d*.42],[-.97,3.91,d*.33],.045,Zi),r([-.98,3.91,d*.33],[-.98,3.91,0],.046,Zi),r([-2.33,2.91,d*.73],[-2.7,4.58,d*.73],.024,nl,.011);for(let f of[-3.5,1.38])r([f,1.22,l*1.57],[f-.12,.45,l*1.95],.018,Zi),o(f-.13,.56,l*1.94,.104,.324,.113,14672863,-.12)}i(-.355,1.205,0,6.49,.559,2.77,Gn),i(-.51,2.846,0,7.064,.165,2.964,Gn),i(-3.477,2.12,0,.14,1.32,2.58,Zo,-.14);for(let l of[-.83,0,.83])e.box(-3.58,2.113,l,.083,1.067,.74,3165272,-.14);for(let l of[-.68,.68])e.panel([2.965,1.48,l-.647],[2.965,1.48,l+.647],[2.15,2.774,l+.555],[2.15,2.774,l-.555],2638935);for(let l of[-1.36,0,1.36])r([2.97,1.474,l],[2.14,2.784,l*.915],.057,Gn);for(let l=-5;l<=5;l++)i(-4.78,1.015,l*.239,1.6,.016,.014,6308658);i(-5.72,.36,0,.72,.17,2.67,vp);for(let l of[-.64,.64]){i(-1.18,2.973,l,2.61,.081,1.122,2111299);for(let u=-4;u<=4;u++)i(-1.18+u*.29,3.018,l,.011,.009,1.117,8426138)}return i(3.575,1.312,0,1.09,.113,1.41,Gn,.127),e.box(3.58,1.379,0,.901,.027,1.22,3495782,.127),r([1.1,2.93,0],[1.1,3.19,0],.324,Gn),r([-.98,3.91,0],[-1.172,4.53,0],.062,Zi),r([-.98,3.95,0],[-.98,4.09,0],.26,Gn),t.ball(-1.176,4.55,0,.076,.095,.076,16773837),t.box(-3.712,2.783,0,.074,.041,1.67,16766360),[s.finish(),e.finish(),t.finish()]}function Mv(){let s=jo(),{ball:e,rod:t,panel:n}=s,i=[[-.291,.022,.002,.003],[-.225,.018,.019,.027],[-.161,.009,.037,.047],[-.091,.003,.062,.066],[-.019,0,.079,.077],[.036,0,.079,.078],[.083,.003,.071,.069],[.114,.023,.056,.058],[.142,.045,.052,.051],[.168,.061,.056,.054],[.194,.067,.058,.056],[.22,.067,.052,.048],[.238,.063,.034,.035],[.251,.054,.019,.021],[.254,.052,.005,.009]],r=24,o=[],a=[],c=[],l=new Ce;for(let[d,[f,p,g,_]]of i.entries())for(let m=0;m<r;m++){let h=m*2*Ko/r,v=hn(h);o.push(f,p+g*v,_*sn(h));let S=f<.093&&v>.32;if(l.set(S?10793149:16250607).multiplyScalar(.94+.09*v+.019*sn(17*m+d*3)),c.push(l.r,l.g,l.b),d){let x=r*d+m,w=r*d+(m+1)%r;a.push(x-r,w-r,x,w-r,w,x)}}let u=new bt;u.setAttribute("position",new ot(o,3)),u.setIndex(a),u.computeVertexNormals(),u.setAttribute("color",new ot(c,3)),t([.225,.056,0],[.328,.054,0],.016,15706672,.0095),t([.329,.054,0],[.347,.039,0],.0106,13732398,.0025),t([.232,.041,0],[.337,.043,0],.008,13207076,.004),e(.31,.041,0,.011,.006,.009,12335904);for(let d of[-1,1])e(.207,.074,d*.052,.009,.008,.004,12943410),e(.207,.074,d*.054,.0075,.0075,.004,1906966),e(.21,.077,d*.057,.0019,.0019,.0012,16777215),e(.267,.059,d*.013,.005,.0017,.0016,6306086),t([-.072,-.041,.024*d],[-.206,-.028,.033*d],.006,12153397,.0035);for(let d=-5;d<=5;d++){let f=d*.016,p=.036-.012*vh(d/5);n([-.13,.02,0],[-.298,p-.008,f-.021],[-.344+.0023*vh(d),p,f],[-.302,p,f+.02],d%2?15986917:14672607)}return Go([u.toNonIndexed(),s.finish()])}function Sv(s,e){let t=jo();for(let f of[-1,1]){let p=[[.027,.077,-.125,.017],[.083,.098,-.131,.041],[.153,.103,-.136,.059],[.237,.079,-.131,.071],[.312,.055,-.123,.061],[.375,.05,-.11,.049],[.439,.051,-.094,.031],[.51,.029,-.101,.013],[.59,-.008,-.106,-.004],[.673,-.076,-.116,-.014],[.721,-.126,-.151,-.024]],g=([_,m,h,v],S)=>[m+(h-m)*S,v+.014*sn(Ko*S),f*_];for(let _=1;_<p.length;_++){let m=p[_-1],h=p[_];for(let v=0;v<5;v++){let S=_>=10?3159616:v===4?14344421:_===9?6713985:10200754;t.panel(g(m,v/5),g(h,v/5),g(h,(v+1)/5),g(m,(v+1)/5),S)}}for(let _=0;_<24;_++){let m=_/23,h=.085+.581*m,v=p.findIndex(O=>O[0]>=h),S=p[v-1],x=(h-S[0])/(p[v][0]-S[0]),w=S.map((O,V)=>O+x*(p[v][V]-O)),T=w[2],A=w[3],E=Hn.smoothstep(m,.61,1),b=T-.065-.026*E,y=A-.014-.012*E,M=h+.131*E,C=m>.76?_%2?2502718:2106672:_%3?15198438:13553617,I=[T+.049,A+.002,f*h],P=[T+.005,A+.001,f*(h-.024)],L=[T+.006,A+.002,f*(h+.024)],D=[b+.013,y+.003,f*(M-.016)],B=[b+.017,y+.003,f*(M+.016)],U=[b,y,f*M];t.panel(I,P,D,U,C),t.panel(I,U,B,L,C),_>18&&t.panel([b+.025,y+.005,f*(M-.004)],D,U,B,16119016)}}let n=t.finish(),i=n.attributes.position.array,r=n.attributes.color.array,o=new bt,a=new Float32Array(s*i.length),c=new Float32Array(a.length);for(let f=0;f<s;f++)c.set(r,f*r.length);let l=new Tt(a,3).setUsage(Jn);o.setAttribute("position",l),o.setAttribute("color",new Tt(c,3));let u=new ut(o,new rt({vertexColors:!0,side:Ct,roughness:.84}));u.frustumCulled=!1,u.name="GullWings27",e.add(u);function d(f,p,g){let _=17.2*p+f*2.94+.36*sn(2.2*p+f),m=Hn.smoothstep(sn(1.33*p+f*3.61)+.33*hn(.51*p+f),.04,.68),h=.07+.054*hn(p*1.91+f)+m*.687*sn(_),v=.025+m*(.913*sn(_-.85)-.108),S=.394*hn(h),x=.394*sn(h),w=g.elements;for(let T=0;T<i.length;T+=3){let A=T+f*i.length,E=vh(i[T+2]),b=il(0,E-.394),y=i[T]-.08*m*b*(1+hn(_)),M=i[T+1]+(b?x+sn(v)*b:sn(h)*E),C=Math.sign(i[T+2])*(b?S+hn(v)*b:E*hn(h));a[A]=y*w[0]+M*w[4]+C*w[8]+w[12],a[A+1]=y*w[1]+M*w[5]+C*w[9]+w[13],a[A+2]=y*w[2]+M*w[6]+C*w[10]+w[14]}}return{pose:d,finish(){l.needsUpdate=!0,o.computeVertexNormals()}}}var bh=new fi([wn(7.27,0,4.85),wn(7.31,0,3.27),wn(7.72,0,2.34),wn(8.12,0,2.84),wn(8.5,0,4.4),wn(9.34,0,5.87),wn(10.46,0,7.91),wn(10.65,0,9.75),wn(9.11,0,10.68),wn(7.36,0,9.68),wn(7.27,0,7.74)],!0);bh.arcLengthDivisions=600;var Tv=bh.getLength(),wv=.292,bp=(s,e)=>bh.getPointAt(s-Math.floor(s),e);function Wr(s,e){return bp(s*wv/Tv,e)}function Av(s){for(let e=0;e<256;e++){bp(e/256,xh);let t=Math.round(xh.x),n=Math.round(xh.z);if(s.tiles[City.key(t,n)]||City.land(t,n))return!0}return!1}var xh=wn(0,0,0);function _h(s,e,t){let n=.088+.045*s;return Wr(e-1.6-s*.69,t),t.x+=n*sn(e*.86+s*2.18)+.038*hn(e*1.72+s),t.z+=n*hn(e*.78+s*.68),t.y=yh+.264+.042*s+.087*sn(e*.649+2.77*s)+.055*hn(e*1.11+s),t}function Ev(s,e,t){let n=t?34:65,i=new Float32Array((n+1)*9),r=[],o=[];for(let g=0;g<=n;g++)for(let _=0;_<3;_++){if(r.push(_-1,g/n),_===2||g===n)continue;let m=g*3+_;o.push(m,m+3,m+1,m+1,m+3,m+4)}let a=new bt,c=new Tt(i,3).setUsage(Jn);a.setIndex(o),a.setAttribute("uv",new ot(r,2)),a.setAttribute("position",c);let l={t:{value:0},light:{value:1},noiseMap:{value:e}},u=new Wt({uniforms:l,transparent:!0,depthWrite:!1,side:Ct,vertexShader:`varying vec2 wakeUV;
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
   }`}),d=new ut(a,u);d.name="CurvedWake27",d.frustumCulled=!1,d.renderOrder=1,s.add(d);let f=new gs,p=new gs;return function(g,_,m){if(d.visible=_,!!_){l.t.value=g,l.light.value=.84-m*.66;for(let h=0;h<=n;h++){let v=h/n,S=g+.69-6.96*v;Wr(S,f),Wr(S+.1,p);let x=p.x-f.x,w=p.z-f.z,T=(.023+.098*yv(1,v*6.5)+v*.419)/yp(x,w);for(let A=-1;A<=1;A++){let E=(h*3+A+1)*3;i[E]=f.x-A*T*w,i[E+1]=yh+.003,i[E+2]=f.z+A*T*x}}c.needsUpdate=!0}}}function Mp(s,e,t){let n=new kt;n.name="HaesolBay27",s.add(n);let i=new rt({vertexColors:!0,side:Ct,roughness:.35,metalness:.18}),r=new rt({vertexColors:!0,side:Ct,roughness:.105,metalness:.51,envMapIntensity:1.65}),o={value:0};r.onBeforeCompile=x=>{x.uniforms.cabin27=o,x.vertexShader=`varying vec3 coord27;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     coord27=position;`),x.fragmentShader=`uniform float cabin27;varying vec3 coord27;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float stripe27=1.-smoothstep(.026,.082,abs(coord27.y-2.48));
     float light27=.6+.4*sin(floor((coord27.x+.33)*.972)*2.52);
     totalEmissiveRadiance+=vec3(.064,.126,.168)*(.27+.61*smoothstep(1.49,2.78,coord27.y))*(1.-cabin27);
     totalEmissiveRadiance+=vec3(1.,.57,.27)*(.06+.13*smoothstep(1.63,2.41,coord27.y)+.64*stripe27)*light27*cabin27;
   `)};let a=new yt({vertexColors:!0,side:Ct}),c=bv().map((x,w)=>{let T=new wt(x,[i,r,a][w],3);return T.name=["Launch27","Pilothouse27","NavLights27"][w],T.frustumCulled=!1,T.receiveShadow=w<2,n.add(T),T}),l=e?5:9,u=new wt(Mv(),new rt({vertexColors:!0,roughness:.88,side:Ct}),l);u.name="Gulls27",u.frustumCulled=!1,n.add(u);let d=Sv(l,n),f=Ev(n,t,e),p=new mt,g=new gs,_=new gs,m=new gs,h={boat:new gs,gull:new gs,closed:!1,docked:!1};function v(x){h.closed=Av(x),h.docked=!x.blank&&!x.tiles["5,3"]&&!x.tiles["6,3"]}function S(x,w,T,A){if(n.visible=!T,!n.visible)return;let E=w?1.72:1,b=(M,C,I,P,L,D)=>{let B=3.17*x-.92*C-1.13*I,U=2.57*x+.72*C-1.65*I;p.position.set(C,yh+E*(.0034*sn(B)+.0027*sn(U)),I);let O=-.017*hn(B)+.019*hn(U),V=-.022*hn(B)-.033*hn(U),X=(O*hn(P)-V*sn(P))*E,W=-(O*sn(P)+V*hn(P))*E+D;p.rotation.set(W,P,X+.012,"YXZ"),p.scale.setScalar(L*xp),p.updateMatrix();for(let Q of c)Q.setMatrixAt(M,p.matrix)},y=0;if(h.closed)h.boat.set(5.62,-.08,3);else{Wr(x,m),Wr(x-.14,g),Wr(x+.14,_);let M=-tl(_.z-g.z,_.x-g.x),C=(_.z-m.z)*(m.x-g.x)-(_.x-m.x)*(m.z-g.z);b(y++,m.x,m.z,M,1,Hn.clamp(C*220,-.065,.065)),h.boat.copy(p.position),h.boat.y+=.088}h.docked&&(b(y++,5.64,2.875,Ko,.72,0),b(y++,5.63,3.119,0,.81,0));for(let M of c)M.count=y,M.instanceMatrix.needsUpdate=!0;a.color.setScalar(.54+A*3.6),o.value=A,f(x,!h.closed,A);for(let M=0;M<l;M++){_h(M,x,m),_h(M,x-.146,g),_h(M,x+.146,_);let C=m.x-g.x,I=m.z-g.z,P=_.x-m.x,L=_.z-m.z,D=tl(C*L-I*P,C*P+I*L);p.position.copy(m),M||h.gull.copy(m);let B=-tl(I+L,C+P),U=tl(_.y-g.y,yp(C+P,I+L));p.rotation.set(Hn.clamp(-D*2.16,-.58,.58),B,U*.58,"YXZ"),p.scale.setScalar(xp*(1.01+.045*sn(M*4.1))),p.updateMatrix(),u.setMatrixAt(M,p.matrix),d.pose(M,x,p.matrix)}u.instanceMatrix.needsUpdate=!0,d.finish()}return{reset:v,draw:S,target:h}}function Sp(s,e,t,n){function i(a,c,l,u,d,f,p,g="box"){n(g,s+(t?l:a),c,e+(t?a:l),t?f:u,d,t?u:f,p)}let r=556178,o=2439229;i(0,.047,.399,.485,.046,.176,12241355,"slab"),i(.041,.074,.4,.337,.025,.122,o);for(let a=0;a<8;a++)i(.193-a*.032,.087-a*.003,.401,.024,.008,.108,10595757);for(let a of[-1,1]){let c=.4+a*.076;i(-.043,.146,c,.356,.148,.009,8232620,"glass"),i(-.043,.151,c,.362,.009,.012,r);for(let l of[-1,0,1])i(-.046+l*.172,.141,c,.014,.176,.014,o)}i(-.034,.237,.402,.414,.021,.189,r),i(-.032,.251,.403,.364,.009,.135,10468546,"glass");for(let a=-1;a<=1;a++)i(-.038+a*.12,.257,.4,.009,.008,.179,15068910);i(.188,.163,.457,.012,.207,.012,o),i(.188,.273,.457,.091,.095,.025,549262);for(let a of[-1,1]){let c=.457+a*.015;i(.188,.281,c,.051,.042,.007,15794175,"lamp"),i(.188,.285,c+a*.005,.039,.017,.005,r),i(.188,.25,c,.059,.009,.007,15794175,"lamp")}}function Tp({scene:s,boxG:e,mobile:t,grain:n}){let i=new mt,r=new Ce;function o(x,w,T=0,A=e){let E=new wt(A,w,x);E.count=0,E.frustumCulled=!1,E.instanceMatrix.setUsage(Jn),E.renderOrder=T,s.add(E);function b(y,M,C,I,P,L,D,B=0,U=0,O=0){E.count>=x||(i.position.set(y,M,C),i.rotation.set(O,B,U,"YXZ"),i.scale.set(I,P,L),i.updateMatrix(),E.setMatrixAt(E.count,i.matrix),E.setColorAt(E.count++,r.set(D)))}return{node:E,add:b,begin(){E.count=0},end(){E.visible=E.count>0,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0)}}}let a=new yt({depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),c=o(120,a,8),l=o(36,a,9,new Xt(.5,.5,1,24)),u=o(16,a,10),d=Mp(s,t,n),f=o(260,new rt({color:11591412,roughness:.13,metalness:.22,transparent:!0,opacity:.8,depthWrite:!1})),p=new bt,g=new Float32Array((t?850:2050)*3);for(let x=0;x<g.length;x+=3)g[x]=City.hash(351,x)*15-7.5,g[x+1]=City.hash(101,x)*6,g[x+2]=City.hash(78,x)*15-7.5;p.setAttribute("position",new Tt(g,3));let _=new Fs(p,new hs({color:16055295,size:.035,transparent:!0,opacity:.91,depthWrite:!1}));_.material.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 f27=gl_PointCoord.xy-.5;
      f27=mat2(.798,.602,-.602,.798)*f27;
      diffuseColor.a*=1.-smoothstep(.16,.47,length(f27*vec2(1.54,.93)));
    `)},_.frustumCulled=!1,s.add(_);let m=[],h=0;function v(x,w){d.reset(x),c.begin(),l.begin(),f.begin(),m=[],h=0;let T=x.civic.line,A=w.traffic.active?50925:10005691;for(let E=0;E<T.length;E++){let[b,y]=City.xy(T[E]);if(l.add(b,.17,y,.402,.022,.402,537419),l.add(b,.19,y,.323,.022,.323,16449535),l.add(b,.21,y,.186,.022,.186,w.roads.has(T[E])?A:15746382),!E)continue;let[M,C]=City.xy(T[E-1]),I=Math.hypot(b-M,y-C),P=-Math.atan2(y-C,b-M),L=(D,B)=>c.add((M+b)/2,.143,(C+y)/2,I,.019,D,B,P);L(.175,473166),L(.108,A),m.push({x:M,z:C,dx:b-M,dz:y-C,length:I,angle:P,duration:1+I*.68}),h+=1+I*.68}for(let E of w.traffic.flooded){let[b,y]=City.xy(E);f.add(b,.046,y,.96,.018,.96,4421525)}if(w.hazard?.active&&w.hazard.kind==="snow"&&!w.hazard.ready)for(let E of w.roads){let[b,y]=City.xy(E),M=w.roads.has(City.key(b,y+1));for(let C of[-1,1])f.add(b+(M?.267*C:0),.048,y+(M?0:.267*C),M?.118:.943,.036,M?.943:.118,16318463)}l.end(),c.end(),f.end()}function S(x,w,T,A,E,b,y,M,C,I){let P=!C&&w.hazard?.active?w.hazard.kind:"";if(c.node.visible=T&&c.node.count>0,l.node.visible=T&&l.node.count>0,u.begin(),T&&h&&w.traffic.active){let L=A%(h*2);L>h&&(L=2*h-L);for(let D of m){if(L>D.duration){L-=D.duration;continue}let B=City.clamp((L-.5)/(D.duration-1),0,1),U=B*B*(3-2*B);for(let O=-1;O<=1;O++){let V=City.clamp(U+.19*O/D.length,0,1),X=D.x+D.dx*V,W=D.z+D.dz*V;u.add(X,.25,W,.18,.044,.123,931149,D.angle),u.add(X,.28,W,.146,.03,.084,16777215,D.angle)}break}}if(u.end(),_.visible=!M&&y!==1,_.visible&&(_.material.color.set(y===0?16763358:y===2?16094011:16055295),_.material.size=P==="snow"?.025:y===3?.012:.009,p.setDrawRange(0,Math.floor(g.length/3*(P==="snow"?1:y===3?.48:.18)))),_.visible){_.position.set(b.x,0,b.z);for(let L=0;L<g.length;L+=3)g[L+1]-=E*.69,g[L+1]<0&&(g[L+1]+=6),g[L]+=E*.163,g[L]>7.5&&(g[L]-=15);p.attributes.position.needsUpdate=!0}d.draw(A,M,P==="storm"||P==="snow",I)}return{render:S,rebuild:v,target:d.target}}function Ap({scene:s,sun:e,sky:t,bounce:n,fog:i,palette:r,lamps:o,grain:a,mobile:c}){let l={day29:{value:null},sunset29:{value:null},night29:{value:null},photoEnv:{value:null},captureC:{value:0},dusk:{value:0},dark:{value:0},wet:{value:0},sunDir:{value:new k},clock:{value:0},clouds:{value:a}},u=new ut(new kn(60,32,20),new Wt({side:un,depthWrite:!1,depthTest:!0,uniforms:l,vertexShader:`varying vec3 direction;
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
   }`}));u.frustumCulled=!1,u.renderOrder=-100,s.add(u),s.background=null;let d=new Ce,f=new Ce,p=new Ce,g=(m,h,v,S,x)=>m.copy(d.set(h)).multiplyScalar(x.day).add(f.set(v).multiplyScalar(x.warm)).add(p.set(S).multiplyScalar(x.dark)),_="";return function(h,v,S,x){let{day:w,warm:T,dark:A,hour:E}=h,b=(E-12)*Math.PI/12;l.dusk.value=T,l.dark.value=A,l.clock.value=x,l.wet.value=+S,l.sunDir.value.set(-Math.sin(b),Math.max(.317,Math.cos(b)*.99+.16),-.46-.37*T).normalize(),g(e.color,16772821,16753498,11258623,h),e.intensity=(3.87*w+4.36*T+.64*A)*(S?.26:1),g(t.color,13493503,11388651,11324148,h),g(t.groundColor,10063995,10514267,6518677,h),t.intensity=(1.08*w+.93*T+.72*A)*(S?1.23:1),n.intensity=.28*w+.17*T+.111*A,g(i.color,11388376,14330256,1715785,h),i.density=.0143+.0035*T+.012*A+.025*S,S&&i.color.lerp(d.set(A>.8?2570579:9149607),.48),s.environmentIntensity=(.48*w+.305*T+.082*A)*(S?.64:1),o.color.set(13161697).lerp(f.set(16764546),h.lamps).multiplyScalar(.34+h.lamps*2.86),r.evening.value=h.lamps;let y=s.userData.skyPhoto;if(l.captureC.value=y?1:0,l.photoEnv.value=y||null,y){let P=s.userData.hours29;l.day29.value=P[0],l.sunset29.value=P[1],l.night29.value=P[2];let L=Math.max(-1,Math.min(1,(E-12)/1.5)),D=e.shadow.camera.right<5;l.sunDir.value.set(L*(D?.42:-.95+.1*T),(D?1.02:.8)-.53*T,D?.86:.42+.1*T).lerp(wp,A).normalize(),e.intensity=(4.55*w+3.55*T+.54*A)*(S?.26:1),t.intensity=(.56*w+.45*T+.58*A)*(S?1.23:1),s.environmentIntensity=(.5*w+.33*T+.079*A)*(S?.64:1),i.density=.0088+.0062*T+.0142*A+.03*S}let M=c?4:10,C=(y?"C":"base")+Math.floor(E*M)+","+Math.round(v.x/2)+","+Math.round(v.z/2)+e.shadow.camera.right*100;if(_===C)return!1;_=C;let I=(Math.floor(E*M)/M-12)*Math.PI/12;return e.target.position.copy(v),e.position.set(-Math.sin(I),Math.max(.317,Math.cos(I)*.99+.16),-.46-.37*T).lerp(wp,A).normalize().multiplyScalar(18).add(v),y&&e.position.copy(l.sunDir.value).multiplyScalar(18).add(v),!0}}var wp=new k(-.65,.32,-.73);var Jo=[[1,0],[0,1],[-1,0],[0,-1]],xs=(s,e)=>s+","+e;function sl(s,e,t){let n=(s+(e*7+t*3)%8+16)%16;return n<4.1?0:n<5.6?-1:n<9.7?1:n<11.2?-1:2}function rl(s){let{x:e,z:t,from:n,to:i,p:r}=s,[o,a]=Jo[n],[c,l]=Jo[i],u=.116;if(n===i)return[e+(r-.5)*o-u*a,t+(r-.5)*a+u*o,o,a];if((n+2)%4===i){let v=Math.PI*r,S=Math.cos(v),x=Math.sin(v);return[e+o*(-.5+.54*x)-a*u*S,t+a*(-.5+.54*x)+o*u*S,.54*S*o+u*x*a,.54*S*a-u*x*o]}let d=-.5*o-u*a,f=-.5*a+u*o,p=.5*c-u*l,g=.5*l+u*c,_=o?p:d,m=o?f:g,h=1-r;return[e+h*h*d+2*h*r*_+r*r*p,t+h*h*f+2*h*r*m+r*r*g,h*(_-d)+r*(p-_),h*(m-f)+r*(g-m)]}function Ep(s,e){let t=new Map,n=new Set,i=[],r=[],o=[],a="",c=0,l=new Map,u=new Set;function d(m){l=m.traffic?.loads||new Map,u=m.traffic?.flooded||new Set}function f(m){d(m);let h=m.traffic?.active?Math.min(1,m.traffic.riders/Math.max(1,m.traffic.demand)):0,v=[...m.roads].join("|")+"#"+Math.round(h*5);if(v===a)return;a=v,n.clear(),i=[],r=[],o=[],t=new Map;let S=e?64:118;for(let x of m.roads){let[w,T]=x.split(",").map(Number),A=[0,1,2,3].filter(C=>m.roads.has(xs(w+Jo[C][0],T+Jo[C][1])));if(!A.length)continue;let E=A.length>=3,b={x:w,z:T,exit:A,junction:E,k:x};if(t.set(x,b),E&&o.push(b),A.length===2&&A[0]+2===A[1]&&r.length<(e?72:190)){let C=A[0],I=s(w,T,36)<(e?.55:.82)?2:1;for(let P=0;P<I;P++)r.push({x:w,z:T,axis:C,side:P===0?1:-1,phase:s(w,T,23+P),speed:.054+s(w,T,35+P)*.037})}if(E||i.length>=S||s(w,T,75)>(.44+.0045*(l.get(x)||0))*(1-.76*h))continue;let y=A[Math.floor(A.length*s(w,T,21))],M=A.find(C=>C!==y)??y;i.push({x:w,z:T,from:(M+2)%4,to:y,p:.12+s(w,T,77)*.69,bus:s(w,T,53)<.16,v:0,pace:.419+s(w,T,183)*.347,seq:0,brake:!1})}for(let x of o.slice(0,e?16:34)){let w=x.exit[Math.floor(s(x.x,x.z,24)*x.exit.length)];r.push({x:x.x,z:x.z,cross:!0,axis:(w+1)%2,side:w<2?1:-1,phase:s(x.x,x.z,17),reverse:!1})}}function p(m,h){return n.has(xs(m,h))?-1:sl(c,m,h)}function g(m,h=1){for(let v=m;v>1e-8;){let S=Math.min(.05,v);v-=S,c+=S;let x=new Map;for(let w of i){let T=xs(w.x,w.z);x.has(T)||x.set(T,[]),x.get(T).push(w)}for(let w of i){let[T,A]=Jo[w.to],E=w.x+T,b=w.z+A,y=xs(E,b),M=t.get(y);if(!M)continue;let C=1/0;M.junction&&sl(c,E,b)!==w.to%2&&(C=1-w.p-(w.bus?.116:.047));let P=x.get(y)||[];for(let Z of P)if(M.junction||Z.from===w.to){let te=M.junction?1-w.p-.032:1-w.p+Z.p-(w.bus||Z.bus?.355:.249);C=Math.min(C,te)}for(let Z of x.get(xs(w.x,w.z))||[])w!==Z&&Z.p>w.p&&(w.to===Z.to||w.from===Z.from)&&(C=Math.min(C,Z.p-w.p-(w.bus||Z.bus?.345:.25)));let L=t.get(xs(w.x,w.z)).junction,D=xs(w.x,w.z),B=Math.max(l.get(D)||0,(l.get(y)||0)*.66)/100,U=L?Math.max(.65,w.pace):w.pace*h*(w.from===w.to?1:.68)*(1-.69*B*B)*(u.has(D)?.42:1),O=Math.min(U,Math.sqrt(1.86*Math.max(0,C)));if(w.brake=O<w.v-.02||O<.06,w.v+=Math.max(-1.17*S,Math.min(.64*S,O-w.v)),w.p+=Math.max(0,Math.min(w.v*S,C)),w.p<1)continue;let V=xs(w.x,w.z),X=x.get(V);X.splice(X.indexOf(w),1),x.has(y)||x.set(y,[]),x.get(y).push(w),w.x=E,w.z=b,w.p-=1,w.from=w.to;let W=M.exit.filter(Z=>Z!==(w.from+2)%4),Q=s(E,b,384+w.seq++);w.to=W.length===0?(w.from+2)%4:W.includes(w.from)&&Q<.65?w.from:W[Math.floor(s(E,b,w.seq+17)*W.length)]}for(let w of o){if(sl(c,w.x,w.z)!==2){n.delete(w.k);continue}if(!n.has(w.k)&&x.get(w.k)?.length){n.add(w.k);let T=r.find(A=>A.cross&&A.x===w.x&&A.z===w.z);T&&(T.skip=!0)}}for(let w of r)w.skip&&sl(c,w.x,w.z)!==2&&(w.skip=!1,w.reverse=!w.reverse)}}function _(m){let h,v;if(m.cross){let x=c+(m.x*7+m.z*3)%8+16,w=Math.floor(x/16)%2,T=m.skip?0:(x%16-11.45-m.phase*.27)/3.97;h=(Math.max(0,Math.min(1,T))-.5)*.628*(!!w!==m.reverse?-1:1),v=T>0&&T<1?1:0}else{let x=(m.phase+c*m.speed*.65)%2;h=(x>1?1.5-x:x-.5)*.958,v=x>1?-1:1}let S=m.side*(m.cross?.342:.302);return[m.x+(m.axis?S:h),m.z+(m.axis?h:S),v]}return{reset:f,density:d,step:g,walker:_,phase:p,get seconds(){return c},get cars(){return i},get people(){return r},get crossings(){return o}}}function Cp({scene:s,boxG:e,mobile:t,solid:n,streets25:i}){let r=new mt,o=new Ce;function a(M,C,I){let P=new wt(M,C,I);P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Jn),s.add(P);function L(D,B,U,O,V,X,W,Q=0,Z=0,te=0){P.count>=I||(r.position.set(D,B,U),r.rotation.set(Z,Q,te,"YXZ"),r.scale.set(O,V,X),r.updateMatrix(),P.setMatrixAt(P.count,r.matrix),P.setColorAt(P.count++,o.set(W)))}return{mesh:P,part:L,begin(){P.count=0},end(){P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0)}}}let c=document.createElement("canvas");c.width=c.height=96;let l=c.getContext("2d"),u=l.createRadialGradient(48,48,0,48,48,48);for(let[M,C]of[[0,1],[.13,.81],[.37,.44],[.72,.106],[1,0]])u.addColorStop(M,"rgba(255,255,255,"+C+")");l.fillStyle=u,l.fillRect(0,0,96,96);let d=new yt({map:new Sn(c),blending:No,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,opacity:.58}),f=a(new Vt(1,1),d,t?655:1250),p=a(new Vt(1,1),new yt({map:d.map,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),210),g=a(e,n,t?1480:3200),_=a(new Bs(.5,1,12),n,t?92:190),m=a(new kn(.5,8,6),n,t?200:420),h=[],v=!1,S=a(e,new yt({toneMapped:!1}),650),x=[3362665,16378317,9911346,6125169,13739352,8560559,2107707,14538960],w=[],T="";function A(M){h=M.parks,v=M.houses.length>0;let C=[...M.roads].join("|");if(C!==T){T=C,w=[];for(let I of M.roads){let[P,L]=City.xy(I),D=City.dirs.reduce((U,[O,V],X)=>U+(M.roads.has(City.key(P+O,L+V))?1<<X:0),0);if(!City.land(P,L)){w.push([P,L,D===10,.285,6406097]);continue}if(D!==5&&D!==10)continue;let B=(P+L)%2===0?1:-1;w.push([P,L,D===10,-.205,16756065,.05*B])}}}let E=!1;function b(M,C,I,P,L,D,B){E=I,p.begin(),g.begin(),S.begin(),f.begin(),_.begin(),m.begin();let U=C.hour,O=U>=11&&U<14,V=U<6||U>=23,X=U>=17&&U<23,W=U>=6&&U<9||U>=17&&U<20,Q=V?.105:W?1:O?.88:X?.69:.53;d.opacity=C.lamps*(I?.88:.78);let Z=0;for(let te of M.people){if(Z++,!v||te.phase>Q)continue;let[H,G,j]=M.walker(te);if((H-P.x)**2+(G-P.z)**2>(t?65:145))continue;let ue=te.cross?.019:.04;p.part(H,ue+.001,G,.059,.039,1,1974558,0,-Math.PI/2);let fe=W||I||X&&Z%3===2,Ie=j*Math.sin(L*(fe?10:6.7)+te.phase*22)*(fe?1.29:.94),Ye=.018,F=.066+Z%6*.0016,he=ue+Math.abs(Ie)*.0012,me=(ie,ge,Le,Ge,z,R,q,ne=0)=>g.part(H+(te.axis?-Le:ie),he+ge,G+(te.axis?ie:Le),Ge,z,R,q,te.axis?-Math.PI/2:0,0,ne),ae=x[Z%x.length],ee=j<0?-1:1,Ae=(te.axis?-Math.PI/2:0)+(ee<0?Math.PI:0);if(W&&Z%3&&me(-.007*ee,F*.603,0,.007,.017,.012,Z%2?2637132:8867379),(O||X)&&Z%3===0&&me(-.005,F*.274,.011,.009,.014,.006,16175513),!i.person(H,G,he,Ae,F,Ie*ee,ae,Z,Math.cos(L*(fe?10:6.7)+te.phase*22)*Math.abs(j),fe)){me(0,F*.57,0,Ye*.84,F*.39,Ye*1.26,ae),m.part(H,he+F*.864,G,.017,.02,.017,Z%3?13407083:9526338),me(-.001,F*.956,0,.018,.009,.017,Z%4?3221799:10187602);for(let ie of[-1,1]){let ge=ie*Ie;me(.008*ge,F*.21,ie*.005,.008,F*.394,.008,2700872,.51*ge),me(.016*ge,F*.037,ie*.005,.012,.006,.009,Z%2?15984859:1384228),me(-.007*ge,F*.558,ie*.014,.007,F*.346,.007,ae,-.59*ge)}}I&&Z%3&&(me(.01,F*.903,.008,.0017,.054,.0017,3158840),_.part(H,he+F+.014,G,.071,.016,.071,Z%2?4153462:14791539))}if(v&&!I&&(O||X))for(let te of h){if(te.v===9||(te.x-P.x)**2+(te.y-P.z)**2>100)continue;let H=te.x+.16,G=te.y-.04;if(!i.person(H,G,.094,Math.PI,.071,11494209,1,0,!1,!0)){g.part(H,.109,G,.02,.037,.026,11691335),m.part(H,.136,G,.019,.022,.019,13736310),g.part(H,.144,G,.02,.008,.022,3156005);for(let j of[-1,1])g.part(H-.016,.093,G+.006*j,.035,.009,.009,3425370),g.part(H-.032,.075,G+.006*j,.009,.035,.008,3425370),g.part(H-.008,.113,G+.015*j,.008,.027,.007,11691335,0,0,-.67)}if(X){let j=L*.39+te.x,ue=te.x+.235*Math.sin(j),fe=te.y+.235*Math.cos(j);if(!i.person(ue,fe,.018,j,.069,Math.sin(L*9)*1.4,3372152,2,Math.cos(L*9),!0)){g.part(ue,.071,fe,.016,.038,.023,3372152,j),m.part(ue,.1,fe,.018,.02,.018,11761751);for(let Ie of[-1,1])g.part(ue+.006*Ie*Math.sin(j),.038,fe+.006*Ie*Math.cos(j),.009,.036,.008,3425370,j,0,Ie*.79*Math.sin(L*9))}}}for(let te of M.crossings){let H=M.phase(te.x,te.z);for(let G of[-1,1]){let j=te.x+.303*G,ue=te.z+.3*G;S.part(j,.262,ue+.022,.028,.021,.012,H===1?4980650:16726311),S.part(j+.023,.262,ue,.013,.021,.028,H===0?4980650:16726311),S.part(j,.224,ue+.023,.019,.012,.01,H===2?11403136:5060391)}}if(C.lamps>.001){for(let te of Object.values(D.tiles)){if(te.build==null){if(te.t==="shop"||te.t==="home")for(let[H,G]of City.dirs){if(D.tiles[City.key(te.x+H,te.y+G)]?.t!=="road")continue;let j=te.x+.57*H,ue=te.y+.57*G;if(f.part(j,.044,ue,.58,.48,1,te.t==="shop"?14785613:7229236,0,-Math.PI/2),I&&te.t==="shop"){let fe=-Math.atan2(B.z-ue,B.x-j);f.part(j+.28*H,.022,ue+.28*G,.53,.084,1,15771478,fe,-Math.PI/2)}}continue}for(let H of[-1,1])S.part(te.x+H*.427,.337,te.y-H*.375,.07,.038,.048,16768922),f.part(te.x+H*.323,.027,te.y-H*.305,.57,.53,1,16760953,0,-Math.PI/2);te.t!=="park"&&S.part(te.x-.38,1.157,te.y-.352,.028,.031,.025,16730917)}for(let[te,H,G,j,ue,fe=0]of w)if(!((te-P.x)**2+(H-P.z)**2>185)){if(f.part(te+(G?j:fe),.028,H+(G?fe:j),1.07,.73,1,ue,G?Math.PI/2:0,-Math.PI/2),I){let Ie=te+(G?j:fe),Ye=H+(G?fe:j),F=-Math.atan2(B.z-Ye,B.x-Ie);f.part(Ie,.024,Ye,.67,.061,1,ue,F,-Math.PI/2)}fe&&S.part(te+(G?-.253:fe),.34,H+(G?fe:-.253),.029,.017,.029,16768935)}for(let[te,H,G,j]of w)if(j>0)for(let ue of[-1,1])S.part(te+(G?ue*.324:0),.106,H+(G?0:ue*.324),.034,.023,.029,16766608)}p.end(),g.end(),S.end(),_.end(),m.end()}function y(M,C,I,P,L,D,B){if(d.opacity<.003)return;let U=M+I*(D*.5+.132),O=C+P*(D*.5+.132);if(f.part(U,.03,O,.531,.177,1,16774340,L,-Math.PI/2),E)for(let V of[-1,1])f.part(M+I*.173+V*P*.028,.022,C+P*.173-V*I*.028,.325,.042,1,16773052,L,-Math.PI/2),f.part(M-I*.127+V*P*.028,.022,C-P*.127-V*I*.028,.195,.033,1,B?16724499:9051154,L,-Math.PI/2);B&&f.part(M-I*(D*.5+.026),.028,C-P*(D*.5+.026),.12,.17,1,14036504,L,-Math.PI/2)}return{rebuild:A,update:b,headlamp:y,finish(){f.mesh.visible=d.opacity>.002,f.end()}}}function Rp({shape:s,shadow:e,tree:t,heightMap:n,key:i,mobile:r,sign:o}){return function(f,p,g){let{x:_,y:m,t:h,v,l:S}=f,x=h==="home"&&(S>=2||v===3);if(!x&&(S!==1||!(h==="home"&&![5,7].includes(v)||h==="shop"||h==="mill"&&v%2===0)))return!1;let w=[[0,1],[1,0],[0,-1],[-1,0]],T=w.findIndex(([O,V])=>g[i(_+O,m+V)]?.t==="road");T<0&&(T=w.findIndex(([O,V])=>g[i(_+2*O,m+2*V)]?.t==="road"));let A=Math.max(0,T)*Math.PI/2,E=Math.cos(A),b=Math.sin(A),y=(O,V)=>[_+O*E+V*b,m+V*E-O*b];function M(O,V,X,W,Q,Z,te,H="box",G=0){let[j,ue]=y(O,X);s(H,j,V,ue,W,Q,Z,te,0,A,G)}function C(O,V,X,W,Q,Z){M(O,V,X,W,.018,Q,Z);for(let te of[-1,1])M(O+te*W*.46,V-.07,X,.013,.14,Q*.82,3425610)}let I=(O,V,X,W=.037)=>{let[Q,Z]=y(O,V);t(Q,Z,X,W)},P=(O,V,X,W,Q,Z,te)=>{for(let H=0;H<W;H++){let G=O+Q*(H-(W-1)/2);M(G,V,X,Z+.021,te+.025,.023,3425610),M(G,V,X+.015,Z,te,.013,9548477,"glass"),r||M(G,V,X+.024,.007,te,.006,3425610)}},L=(O,V,X,W,Q)=>M(O,V,X,W,.032,Q,15854039,"slab");function D(O,V,X,W,Q,Z){let G=[8885906,9211011,6588545,9803663,9210502][v%5];M(O,V+.004,X,W-.014,.008,Q-.013,G,"slab");for(let j of[-1,1])M(O+W*.493*j,V+.021,X,.013,.042,Q,14737108),M(O,V+.021,X+Q*.493*j,W,.042,.013,14737108),r||M(O+W*.458*j,V+.009,X,.008,.004,Q-.026,7831421);for(let j=0;j<Z;j++){let ue=O-W*.35+.096*j,fe=X-Q*.315;if(M(ue,V+.033,fe,.083,.044,.076,12305343),M(ue,V+.058,fe,.059,.009,.059,3489856,"pole"),M(ue,V+.064,fe,.016,.003,.016,10529704,"pole"),!r){for(let Ie=-2;Ie<=2;Ie++)M(ue+.01*Ie,V+.065,fe,.002,.003,.049,7831421);M(ue,V+.022,X-Q*.192,.01,.013,.064,7831421)}}if(M(O-W*.14,V+.021,X-Q*.123,W*.49,.011,.012,7831421),!r){M(O+W*.359,V+.087,X+Q*.281,.007,.161,.007,7763832,"pole");for(let j of[0,.029,.052])M(O+W*.359,V+.154-j,X+Q*.281,.071,.003,.005,9145993)}}let B=(O,V,X)=>{for(let W of[-1,1])M(O+W*.121,V,X,.228,.018,.139,2575465),M(O+W*.121,V+.01,X,.004,.004,.139,11520985)};M(0,.014,0,.986,.04,.986,12893874,"slab"),e(_,m,1.17,1.17,.036);let U=0;if(x){let O=3+S*2+v%3,V=.205+.137*O,X=[4677998,9659216,7633263][v%3];M(0,V*.5+.024,-.067,.734,V-.023,.436,14868437,"slab"),M(0,V*.5+.024,.153,.142,V,.056,X),M(0,.126,.189,.119,.172,.029,3425610,"glass"),M(0,.204,.241,.218,.025,.164,X),M(0,.039,.378,.143,.01,.241,14341574,"slab");for(let Z of[-1,1]){M(Z*.193,V*.5+.094,-.28,.115,V-.072,.142,13421510),M(Z*.359,V*.5+.036,-.091,.027,V-.019,.42,X);for(let te=0;te<O;te++){let H=.271+te*.137;if(M(Z*.214,H,.171,.266,.103,.064,6456729,"glass"),M(Z*.214,H-.054,.184,.291,.023,.095,15854039),M(Z*.214,H,.205,.009,.112,.009,15854039),M(Z*.19,H,-.353,.084,.076,.016,9019570,"glass"),M(Z*.374,H,-.197,.008,.086,.082,6518658,"glass"),!r){M(Z*.214,H-.026,.226,.275,.006,.008,3425610);for(let G of[-1,1])M(Z*.214+G*.098,H-.041,.225,.005,.035,.006,3425610);M(Z*.387,H-.03,-.172,.033,.039,.065,11778743),M(Z*.405,H-.03,-.172,.005,.029,.029,4805222)}}I(.291*Z,.343,.32+.058*Z),M(Z*.354,V+.043,-.072,.026,.08,.485,15854039)}L(0,V+.015,-.072,.763,.489),D(0,V+.031,-.072,.723,.472,2),M(0,V+.081,-.129,.21,.132,.196,14210507),M(0,V+.154,-.129,.224,.018,.209,X);let[W,Q]=y(0,.208);M(0,V-.055,.199,.294,.072,.016,3425610),o(8+Math.abs(_+m*3)%8,W,V-.055,Q,.286,.067,A),p&&B(0,V+.073,.064),U=V+.165}else if(h==="home"&&(v===1||v===4||v===9)){for(let O of[-1,1]){let V=O*.173,X=O<0?.488:.439;M(V,.034+X/2,-.068,.341,X,.501,O<0?11298119:13081209,"brick"),L(V,X+.047,-.068,.35,.528),M(V,X+.075,-.068,.33,.028,.492,3425610,"roof"),P(V,X-.063,.186,2,.139,.087,.139),P(V+O*.066,.176,.187,1,0,.121,.124),M(V-O*.081,.142,.193,.103,.208,.026,3561307),M(V-O*.081,.18,.209,.049,.075,.012,12504270,"glass"),M(V-O*.081,.066,.243,.141,.058,.109,11709344,"slab"),M(V,.29,.222,.332,.017,.091,15854039),M(V,X+.122,-.18,.061,.107,.072,10047287,"brick"),M(V+O*.095,.082,.34,.157,.09,.146,6914116,"rock"),M(V-O*.081,.037,.391,.113,.006,.191,14273980,"slab")}I(-.401,.11,.362),I(.4,-.23,.462),p&&B(0,.598,-.038),U=.575}else if(h==="home"){let O=v%3===2?1:-1;M(0,.164,-.073,.678,.257,.541,3425610),P(0,.167,.203,4,.156,.136,.201),L(0,.313,-.034,.74,.664),M(.074*O,.427,-.118,.528,.204,.442,v===6?11968393:15854039,"slab"),P(.069*O,.438,.112,3,.143,.122,.122),L(.074*O,.544,-.118,.562,.481),D(.074*O,.56,-.118,.557,.47,1),M(-.246*O,.283,-.108,.111,.499,.362,10839360,"brick"),M(.04,.362,.282,.651,.088,.009,9547948,"glass"),M(.04,.41,.282,.66,.009,.016,3425610);for(let V=0;V<6;V++)M(O*(.201+V*.027),.172,.257,.012,.261,.042,10839360);for(let V=0;V<5;V++)M(-.144*O,.038,.237+V*.055,.141,.009,.041,15854039,"slab");M(.156*O,.049,.396,.319,.033,.142,7375172,"rock"),I(-.372*O,.258,.486),I(.393*O,-.23,.275),p?B(.065*O,.64,-.153):(M(.099,.59,-.217,.146,.065,.102,12105902),M(.099,.627,-.217,.091,.009,.091,3425610,"pole")),U=.57}else if(h==="shop"){let O=[1861992,12013364,14919212,3699579][v%4],V=v%2===0;M(0,.191,-.13,.781,.309,.476,v%3===0?11034438:14335126,"brick"),P(0,.164,.119,5,.148,.128,.208),M(0,.292,.146,.792,.075,.067,3425610);let[X,W]=y(0,.181);o((v+Math.abs(_+m))%8,X,.292,W,.783,.071,A),M(-.367,.159,.12,.02,.23,.046,3425610),M(.37,.134,.152,.015,.128,.022,15854039);for(let Q=-5;Q<=5;Q++){let Z=Q%2?O:15854039;M(Q*.069,.245,.217,.069,.018,.182,Z),M(Q*.069,.222,.306,.069,.044,.012,Z)}V&&(M(0,.445,-.13,.745,.202,.427,11892824,"brick"),P(0,.447,.087,4,.165,.119,.123)),U=V?.574:.366,L(0,U,-.13,.8,.504),D(0,U+.016,-.13,.795,.496,2),p?B(-.071,U+.104,-.205):C(-.153,U+.151,-.17,.338,.252,10839360),M(.253,U+.043,-.24,.132,.051,.136,6313290),I(.253,-.24,.201,U+.067);for(let Q of[-1,1]){M(.218*Q,.087,.375,.019,.102,.019,3425610,"pole"),M(.218*Q,.128,.375,.105,.012,.105,10839360,"pole");for(let Z of[-1,1])M(.218*Q+Z*.091,.072,.375,.044,.069,.056,O)}I(.422,.145,.42),I(-.422,.232,.299)}else{M(-.079,.198,-.075,.593,.325,.581,10249805,"brick");for(let O=-1;O<=1;O++)M(-.078+.198*O,.403,-.075,.211,.039,.604,7504008,"roof",.33),M(.004+.198*O,.384,-.075,.022,.088,.576,10401732,"glass"),M(-.078+.198*O,.162,.221,.146,.229,.019,3425610);for(let O of[-1,1]){M(.326,.282,O*.163,.194,.496,.194,12764865,"pole");for(let V of[.106,.461,.535])M(.326,V,O*.163,.201,.023,.201,3425610,"pole")}p&&B(-.08,.469,-.088),U=.535}return n.set(i(_,m),U),!0}}function Ip(s,e,t,n){let i=new mt,r=new Ce,o=t.clone();o.customProgramCacheKey=()=>"active-site",o.onBeforeCompile=(h,v)=>{t.onBeforeCompile(h,v),h.fragmentShader=h.fragmentShader.replace("#include <roughnessmap_fragment>",`
      vec2 corners=fract(maruPos.xz+.5)-.5;
      float d=min(length(corners-vec2(.427,-.375)),length(corners+vec2(.427,-.375)));
      totalEmissiveRadiance+=vec3(.52,.312,.11)*maruEvening*diffuseColor.rgb/(1.+5.*d+8.*abs(.337-maruPos.y));
      #include <roughnessmap_fragment>`)};let a=0,c=null,l=0,u="",d=-1,f=16494893,p=5397347,g=15789538,_=2831932;function m(h,v,S,x=!1){if(!h.length&&u==="")return;let w=h.map(T=>T.x+","+T.y+"-"+T.t+"-"+City.stage(T)+"-"+ +v.has(City.key(T.x,T.y))).join("|");if(!(!x&&w===u&&d===S)){if(w!==u||x){u=w;for(let T of h)n.set(City.key(T.x,T.y),T.t==="park"?.23:1.06)}if(d=S,!h.length){c&&(c.count=0);return}a<h.length&&(c&&(s.remove(c),c.dispose()),a=Math.max(4,h.length*2),c=new wt(e,o,a*230),c.frustumCulled=!1,c.receiveShadow=c.castShadow=!0,c.instanceMatrix.setUsage(Jn),s.add(c)),l=0;for(let T of h){let A=City.key(T.x,T.y),E=City.stage(T),b=v.has(A),y=T.t==="park",M=T.build,C=M*1.3+City.hash(T.x,T.y)*4,I=(L,D,B,U,O,V,X,W=0,Q=0)=>{i.position.set(L+T.x,D,B+T.y),i.rotation.set(0,Q,W,"YXZ"),i.scale.set(U,O,V),i.updateMatrix(),c.setMatrixAt(l,i.matrix),c.setColorAt(l++,r.set(X))};I(0,.002,0,.974,.035,.974,y?8556626:10582608);for(let L of[-1,1]){I(L*.464,.061,0,.016,.096,.93,4809068),I(0,.068,L*.464,.93,.1,.016,14868431);for(let D=-4;D<=4;D++)I(D*.102,.068,L*.475,.048,.09,.01,b?13986337:12468282,-.27);I(.31*L,.048,0,.057,.05,.65,11116951),I(0,.048,L*.31,.61,.05,.057,11971488)}for(let L=0;L<3;L++)I(.3,.048+L*.043,.37,.2,.039,.073,10770225);for(let L of[-1,1]){let D=.173*Math.sin(C*.66+L*1.8)-.063,B=L*.406;for(let U of[-1,1])I(D+.012*U,.061,B,.013,.049,.019,_,U*.42*Math.cos(C*5)),I(D+.029*U,.112,B,.013,.045,.022,p,-U*.43*Math.cos(C*5));I(D,.109,B,.044,.052,.031,b?15429923:p),I(D,.106,B,.046,.01,.033,16773032),I(D,.148,B,.029,.031,.029,13208417),I(D,.168,B,.04,.017,.038,L>0?g:f),I(D,.162,B,.046,.007,.041,L>0?g:f),I(L*.427,.187,-L*.375,.014,.312,.014,p),I(L*.427,.337,-L*.375,.069,.043,.044,_),I(L*.427,.337,-L*.349,.062,.034,.013,b?16772254:13058861)}for(let L=0;L<3;L++){I(.303,.047+L*.034,-.383,.218,.031,.086,12039075);for(let D of[-1,1])I(.303+D*.067,.049+L*.034,-.383,.009,.033,.09,_)}if(y)for(let L=-1;L<=1;L++)I(L*.184,.044,-.1,.11,.07,.43,7884850),E&&I(L*.184,.143,-.1,.028,.168,.028,6310196),E===2&&I(L*.184,.22,-.1,.17,.17,.17,4749639);else{let L=T.t==="home"?2:3;if(E){for(let te=0;te<L;te++){let H=Math.min(1,(M/City.durations[T.t]-.25)/.42*L-te);if(H<=0)break;let G=.074+te*.184;I(0,G,0,.66,.027,.61,11381929);for(let j of[-.29,0,.29])for(let ue of[-.274,.274])I(j,G+.008+.09*H,ue,.032,.18*H,.032,p);if(H<.9)break;I(0,G+.17,0,.666,.027,.604,12763322);for(let j of[-1,1])I(j*.293,G+.09,0,.012,.012,.567,p,0,0);if(E===2&&te<.25+L*(M/City.durations[T.t]-.67)/.33){I(0,G+.087,0,.577,.148,.533,T.t==="home"?12683876:4941685);for(let j=-1;j<=1;j++)I(j*.185,G+.092,.269,.142,.096,.015,3163218);for(let j of[-1,1])I(j*.311,G+.097,0,.017,.073,.565,3246214)}}let Z=Math.min(L+1,1+Math.ceil(L*(M/City.durations[T.t]-.25)/.42));for(let te=-2;te<=2;te++)I(te*.166,.044+.074*Z,.334,.011,.148*Z,.012,14343896);for(let te=0;te<Z;te++){I(0,.166+te*.148,.334,.69,.012,.049,15386505);for(let H of[-1,1])I(H*.166,.102+te*.148,.338,.36,.009,.009,g,(te%2?-1:1)*H*.41)}}else{for(let te=-3;te<=3;te++)I(te*.087,.058,0,.009,.009,.55,p),I(0,.069,te*.087,.55,.009,.009,p);I(-.09,.117,.07,.238,.08,.158,f),I(-.115,.19,.07,.123,.086,.138,_);for(let te of[-1,1])I(-.09,.067,.07+te*.072,.276,.066,.048,_);let Z=.68+.3*Math.sin(C*1.75);I(.103*Math.cos(Z)+.02,.15+.103*Math.sin(Z),.07,.227,.037,.026,f,Z),I(.02+.21*Math.cos(Z),.06+.21*Math.sin(Z),.07,.028,.208,.025,f,-.1),I(.044+.21*Math.cos(Z),.052+.21*Math.sin(Z),.07,.078,.057,.081,p)}let D=-.38,B=-.352;for(let Z of[-1,1])I(D+.032*Z,.522,B,.017,1.014,.055,f);for(let Z=0;Z<12;Z++)I(D,.078+.077*Z,B+.024,.103,.013,.014,f,Z%2?.905:-.905);I(D,1.015,B,.136,.082,.098,_);let U=.79+.49*Math.sin(C*.55),O=Math.cos(U),V=Math.sin(U),X=(Z,te,H,G,j,ue,fe=0)=>I(D+O*Z,te,B+V*Z,H,G,j,ue,fe,-U);X(.281,1.067,1.012,.032,.059,f),X(.275,1.123,.987,.014,.019,f);for(let Z=0;Z<14;Z++)X(-.186+Z*.071,1.095,.092,.012,.026,f,Z%2?.66:-.66);X(-.16,1.01,.124,.1,.112,p),X(.072,1.017,.098,.078,.108,g);let W=.486+.153*Math.sin(C*.74),Q=.103+(.5+.5*Math.sin(C*1.27))*(E?.206:.577);X(W,1.044,.074,.034,.058,_),X(W,1.028-Q*.5,.008,Q,.008,_),X(W,1.02-Q,.024,.043,.024,f),X(W,.98-Q,.134,.044,.09,10642745)}I(0,.138,.461,.787,.049,.024,_);let P=.757*Math.max(.012,M/City.durations[T.t]);I(-.38+P/2,.138,.477,P,.03,.011,b?f:13912634)}c.count=l,c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}}return m}var Ln=.13386880856760375,Cv=.21*Ln;function Pp({shape:s,pole:e,shadow:t,tree:n,heightMap:i,key:r,mobile:o}){return function(f,p,g,_){let{x:m,y:h,t:v,v:S}=f,x=City.tier(f),w=v==="home",T=p===3,A=F=>City.hash(m,h,F),E=(F,he)=>he[Math.floor(A(F)*he.length)],b=A(3201);if(b>.86)return _(f,p);let y=(w?["slab","wings","round"]:["curtain","frame","stack"])[Math.floor(b/.86*3)],M=(w?[0,4,9,15,21,28]:[0,6,12,17,23,30])[x]+S%3+(T?w?3:5:0),C=Math.max(4,Math.round(M*.154/Ln)),I=F=>Cv+F*Ln,P=C*Ln,L=[[0,1],[1,0],[0,-1],[-1,0]],D=L.findIndex(([F,he])=>g[r(m+F,h+he)]?.t==="road");D<0&&(D=L.findIndex(([F,he])=>g[r(m+2*F,h+2*he)]?.t==="road")),D=Math.max(0,D);let B=D*Math.PI/2,U=Math.round(Math.cos(B)),O=Math.round(Math.sin(B)),V=(F,he)=>[m+F*U+he*O,h+he*U-F*O];function X(F,he,me,ae,ee,Ae,ie,ge,Le=0){let[Ge,z]=V(he,ae);s(F,Ge,me,z,D%2?ie:ee,Ae,D%2?ee:ie,ge,0,Le)}let W=(F,he,me,ae,ee,Ae,ie)=>X("box",F,he,me,ae,ee,Ae,ie),Q=(F,he,me,ae,ee,Ae,ie)=>X("glass",F,he,me,ae,ee,Ae,ie),Z=(F,he,me,ae,ee,Ae,ie=16767392)=>X("lamp",F,he,me,ae,ee,Ae,ie),te=(F,he,me,ae,ee,Ae)=>X("pole",F,he,me,ae,ee,ae,Ae),H=(F,he,me,ae,ee,Ae,ie=8100440)=>X("shrub",F,he,me,ae,ee,Ae,ie),G=(F,he,me,ae=.03)=>{let[ee,Ae]=V(F,he);n(ee,Ae,me,ae)};function j(F,he,me,ae,ee,Ae=0){X("slab",F,he+.006,me,ae-.02,.012,ee-.02,E(81,[10132631,8884361,9407363]));for(let Le of[-1,1])W(F+Le*(ae*.5-.008),he+.024,me,.016,.05,ee,15526627),W(F,he+.024,me+Le*(ee*.5-.008),ae,.05,.016,15526627);let ie=ae*.34,ge=ee*.4;if(W(F-ae*.14,he+.062,me-ee*.1,ie,.115,ge,13092543),W(F-ae*.14,he+.124,me-ee*.1,ie+.022,.012,ge+.022,6121580),!o)for(let Le=0;Le<3;Le++)te(F+ae*(.13+.11*Le),he+.043,me-ee*.24,.06,.062,11909815),te(F+ae*(.13+.11*Le),he+.076,me-ee*.24,.046,.006,2897467);if(Ae===1){X("earthy",F+ae*.2,he+.018,me+ee*.17,ae*.42,.014,ee*.44,8297052);for(let Le=0;Le<(o?2:4);Le++)H(F+ae*(.05+.1*Le),he+.045,me+ee*(.09+.16*(Le%2)),.085,.085,.085)}else if(Ae===2)for(let Le of[-1,0,1])X("glass",F+ae*(.18+0*Le),he+.05,me+ee*(.17+.105*Le),ae*.42,.012,ee*.085,1585484);else o||W(F+ae*.19,he+.035,me+ee*.2,ae*.31,.048,.052,11383471)}function ue(F,he,me,ae,ee){if(x<4)return;let Ae=x===5?16762995:11134719;for(let ie of[-1,1])Z(F,he+.045,me+ie*(ee*.5+.004),ae,.009,.006,Ae),Z(F+ie*(ae*.5+.004),he+.045,me,.006,.009,ee,Ae);if(x===5){e(...(Le=>[Le[0],he+.33,Le[1]])(V(F,me)),.016,.42,11186611);let[ie,ge]=V(F,me);s("lamp",ie,he+.55,ge,.022,.026,.022,16732224)}}function fe(F=12170150){if(X("slab",0,.006,0,.985,.042,.985,F),t(m,h,1.32,1.28,.031),!o)for(let he of[-1,1])for(let me=0;me<3;me++)H(he*.445,.05,-.27+.16*me,.085,.075,.13)}function Ie(F,he,me){Q(0,.12,he*.5+.004,F*.62,.17,.012,5928064),W(0,.213,he*.5+.055,F*.7,.016,.13,me),Z(0,.203,he*.5+.05,F*.56,.004,.07);for(let ae of[-1,1])te(ae*F*.32,.115,he*.5+.108,.014,.18,6121580);X("slab",0,.03,he*.5+.12,.17,.008,.2,14209732)}let Ye=P;if(y==="slab"){fe();let F=E(11,[15723748,15327699,15001574]),he=E(12,[10377795,4154997,7174741,12618309,5724268]),me=x>=3?[[-.02,-.225,1],[.02,.205,Math.max(.62,1-.09*(1+S%3))]]:[[0,-.03,1]];for(let[ae,ee,Ae]of me){let ie=Math.max(4,Math.round(C*Ae)),ge=ie*Ln,Le=.86,Ge=.262;W(ae,ge*.5+.02,ee,Le,ge,Ge,F);for(let z of[-1,1])W(ae+z*(Le*.5+.004),ge*.5+.02,ee+.035,.01,ge-.03,Ge*.36,he),o||W(ae+z*(Le*.5+.003),ge-.12,ee-.075,.012,.1,.055,he);W(ae,ge*.5+.06,ee-Ge*.5-.028,.125,ge+.09,.07,14210250),Q(ae,ge*.5+.02,ee-Ge*.5-.066,.055,ge-.1,.012,7310233);for(let z of[-1,1]){Q(ae+z*.213,ge*.5+.05,ee+Ge*.5+.003,.375,ge-.09,.016,9348783),Q(ae+z*.235,ge*.5+.05,ee-Ge*.5-.003,.27,ge-.1,.014,8032411);for(let R=1;R<ie;R++){let q=I(R)+.004;W(ae+z*.213,q,ee+Ge*.5+.034,.39,.013,.072,F),X("box",ae+z*.213,q+.03,ee+Ge*.5+.068,.385,.045,.005,R%5===S%5?he:12438475),(!o||R%2)&&W(ae+z*.235,q,ee-Ge*.5-.012,.28,.02,.016,F)}for(let R of[-1,0,1])W(ae+z*.213+R*.19,ge*.5+.03,ee+Ge*.5+.03,.013,ge-.02,.074,F)}j(ae,ge+.02,ee,Le,Ge,ee<0?2:0),ie===C&&(Ye=ge+.17,ue(ae,ge+.02,ee,Le,Ge))}if(me.length===1){X("earthy",0,.031,.33,.8,.012,.2,8297052);for(let ae of[-1,1])G(ae*.3,.34,.24)}else G(-.41,-.005,.2),G(.41,-.005,.2)}else if(y==="wings"){fe(11643549);let F=E(21,[15128771,14538187,13481887,15328732]),he=E(22,[8217680,5069408,9208436]);Q(0,P*.5+.03,0,.4,P+.04,.4,7178132),[[0,.225,1],[.225,0,.93],[0,-.225,.985],[-.225,0,.87]].forEach(([ae,ee,Ae],ie)=>{let ge=Math.max(4,Math.round(C*Ae)),Le=ge*Ln,Ge=ie%2?.27:.37,z=ie%2?.37:.27;W(ae,Le*.5+.02,ee,Ge,Le,z,F);let R=ie%2?Math.sign(ae):Math.sign(ee);for(let q of[-1,1])ie%2?(Q(ae+R*(Ge*.5+.002),Le*.5+.05,q*.105,.012,Le-.1,.105,9150633),Q(ae+.02*R,Le*.5+.05,q*(z*.5+.002),.14,Le-.1,.012,9150633)):(Q(q*.105,Le*.5+.05,ee+R*(z*.5+.002),.105,Le-.1,.012,9150633),Q(q*(Ge*.5+.002),Le*.5+.05,ee+.02*R,.012,Le-.1,.14,9150633));for(let q=1;q<ge;q++){let ne=I(q)+.004;ie%2?(W(ae+R*(Ge*.5+.022),ne,0,.058,.013,.33,15526627),o||W(ae+R*(Ge*.5+.048),ne+.028,0,.005,.044,.32,he)):(W(0,ne,ee+R*(z*.5+.022),.33,.013,.058,15526627),o||W(0,ne+.028,ee+R*(z*.5+.048),.32,.044,.005,he)),!o&&q%3===0&&W(ae,ne,ee,Ge+.012,.014,z+.012,he)}if(W(ae,Le+.028,ee,Ge+.03,.026,z+.03,he),ie!==0)for(let q of[-1,1])H(ae+(ie%2?0:q*.09),Le+.07,ee+(ie%2?q*.09:0),.12,.08,.12)}),j(0,P+.045,0,.4,.42,0),ue(0,P+.045,0,.4,.42),Ye=P+.19;for(let ae of[-1,1])for(let ee of[-1,1])G(ae*.375,ee*.375,.24+.07*A(30+ae*2+ee));Ie(.36,.72,9859151)}else if(y==="round"){fe(12762288);let F=C,he=.335,me=E(41,[15987178,15327958,14673638]),ae=E(42,[12160866,8032146,11038810]);X("drum",0,P*.5+.03,0,he*2,P-.02,he*2,8822954),te(0,P*.5+.05,0,.2,P+.16,14012870);for(let ee=1;ee<=F;ee++){let Ae=I(ee),ie=.5+.5*Math.sin(ee*.52+S),ge=he*2+.1+.075*ie;X("disc",.012*Math.sin(ee*.4),Ae,.012*Math.cos(ee*.4),ge,.02,ge,me),X("rail",.012*Math.sin(ee*.4),Ae+.03,.012*Math.cos(ee*.4),ge-.012,.042,ge-.012,ee%6===0?ae:11059139)}if(!o)for(let ee=0;ee<8;ee++){let Ae=ee*Math.PI/4+.39;te((he+.012)*Math.cos(Ae),P*.5+.03,(he+.012)*Math.sin(Ae),.02,P,me)}X("disc",0,P+.036,0,.72,.03,.72,me),te(0,P+.1,0,.34,.13,13223871),te(0,P+.17,0,.38,.014,6121580);for(let ee=0;ee<(o?3:6);ee++){let Ae=ee*1.047;H(.27*Math.cos(Ae),P+.08,.27*Math.sin(Ae),.12,.09,.12)}x>=4&&X("ring",0,P+.055,0,.735,.01,.735,x===5?16762995:11134719),Ye=P+.18,Ie(.42,.68,ae);for(let ee of[-1,1])for(let Ae of[-1,1])G(ee*.39,Ae*.39,.23+.09*A(50+ee*2+Ae))}else if(y==="curtain"){fe(10330269);let F=E(61,[2576227,3096914,2250330,4871513]),he=E(62,[13620952,10135210,12887159]),me=Math.round(C*.34)*Ln,ae=.66,ee=.6;Q(-.04,P*.5+.02,0,ae-.08,P,ee,F),Q(.105,(P-me)*.5+.02,0,.45,P-me,ee-.075,F);for(let ie=1;ie<C;ie++)ie%(o?4:2)===0&&(W(-.04,I(ie),0,ae-.068,.009,ee+.012,7109505),ie*Ln<P-me&&W(.105,I(ie),0,.462,.009,ee-.063,7109505));let Ae=o?4:7;for(let ie=0;ie<Ae;ie++){let ge=ie/(Ae-1)-.5;for(let Le of[-1,1])W(-.04+ge*(ae-.08),P*.5+.035,Le*(ee*.5+.012),.009,P+.07,.026,he);ie<Ae-1&&W(-.04-(ae-.08)*.5-.012,P*.5+.035,(ge+.5/Ae)*ee,.026,P+.07,.009,he)}for(let ie=0;ie<5;ie++)Q(-.27+ie*.115,P+.03+(.24-.044*ie)*.5,0,.113,.24-.044*ie,ee-.03,F);if(W(-.04,P+.018,0,ae-.05,.02,ee+.03,6121580),j(.21,P-me+.022,0,.23,ee-.1,1),ue(-.04,P-.02,0,ae-.07,ee),Ie(.6,ee,9136716),Ye=P+.27,Q(.03,.1,.03,.82,.15,.78,4150881),W(.03,.182,.03,.85,.018,.81,13224902),!o)for(let ie=0;ie<4;ie++)H(.38,.215,-.25+.17*ie,.09,.07,.12)}else if(y==="frame"){fe(11184031);let F=E(71,[15789800,15063753,12017727,13225420]),he=E(72,[7035464,5136489,4016978]),me=Math.max(3,Math.round(C*.58)),ae=Math.max(me+1,Math.round(C*.84));for(let[ee,Ae,ie,ge]of[[0,me,.78,.7],[me,ae,.62,.58],[ae,C,.46,.44]]){if(Ae<=ee)continue;let Le=ee*Ln+.02,Ge=(Ae-ee)*Ln,z=Le+Ge*.5;Q(0,z,0,ie,Ge,ge,he);let R=Math.round(ie/.125),q=Math.round(ge/.125);for(let ne=0;ne<=R;ne++)for(let de of[-1,1])W((ne/R-.5)*ie,z,de*(ge*.5+.012),.026,Ge,.034,F);for(let ne=0;ne<=q;ne++)for(let de of[-1,1])W(de*(ie*.5+.012),z,(ne/q-.5)*ge,.034,Ge,.026,F);for(let ne=ee+1;ne<=Ae;ne++)(ne%2===0||ne===Ae)&&W(0,I(ne),0,ie+.05,ne===Ae?.034:.024,ge+.05,F);if(Ae<C)for(let ne of[-1,1])for(let de of o?[0]:[-1,0,1])H(de*ie*.33,Le+Ge+.055,ne*(ge*.5-.022),.15,.075,.06);else j(0,Le+Ge+.015,0,ie,ge,S%2?2:0),ue(0,Le+Ge+.015,0,ie+.04,ge+.04)}Ie(.66,.73,8085062),Ye=P+.18}else{fe(11776168);let F=E(91,[3894136,3496046,5533818]),he=E(92,[15790316,14208958,5003357]),me=Math.min(5,2+Math.floor(C/9)),ae=Math.floor(C/me),ee=0;for(let Ae=0;Ae<me;Ae++){let ie=Ae===me-1?C-ae*Ae:ae,ge=(ie-.62)*Ln,Le=.7-.028*Ae,Ge=.62-.02*Ae,z=.062*Math.sin(Ae*2.2+S),R=.055*Math.cos(Ae*2.6+S),q=ee*Ln+.02;Q(z,q+ge*.5,R,Le,ge,Ge,Ae%2?F:4614777),W(z,q+.008,R,Le+.05,.03,Ge+.05,he),W(z,q+ge,R,Le+.05,.034,Ge+.05,he);for(let ne of[-1,1])for(let de of[-1,1])W(z+ne*(Le*.5+.012),q+ge*.5,R+de*(Ge*.5+.012),.028,ge,.028,he);for(let ne=1;ne<ie;ne++)W(z,I(ee+ne),R,Le+.014,.012,Ge+.014,7636620);if(!o)for(let ne=-2;ne<=2;ne++)for(let de of[-1,1])W(z+ne*Le*.18,q+ge*.5,R+de*(Ge*.5+.004),.007,ge,.012,9280929);if(ee+=ie,Ae<me-1){Q(z,ee*Ln-.02,R,Le*.66,.62*Ln,Ge*.66,2635839);for(let ne of[-1,1])for(let de of[-1,1])H(z+de*Le*.36,q+ge+.05,R+ne*Ge*.36,.13,.085,.12)}else j(z,q+ge+.016,R,Le,Ge,1),ue(z,q+ge+.016,R,Le+.05,Ge+.05),Ye=q+ge+.17}Ie(.6,.7,9662543)}i.set(r(m,h),Ye)}}function Lp({shape:s,block:e,pole:t,tree:n,shadow:i,heightMap:r,key:o,mobile:a}){function f(h,v,S,x=.46){e(h,v,S,x+.029,.023,.272,7174008);for(let w=0;w<4;w++)s("glass",h+x*(w-1.5)/4,v+.028,S,x*.232,.017,.259,1651793,-.1);for(let w of[-1,1])e(h+x*.4*w,v-.036,S,.018,.087,.168,7174008)}function p(h,v){let{x:S,y:x,t:w,v:T,l:A}=h,E=r.get(o(S,x));if(w==="home"&&A===1&&T%3!==0){let b=.34+T%2*.147;for(let y of[-1,1])e(S+y*.34,b+.029,x,.016,.024,.637,4805464),t(S+y*.335,b*.5+.035,x-.286,.012,b,4805464);e(S-.373,.087,x-.121,.102,.109,.182,12303283);for(let y=0;y<4;y++)e(S-.429,.06+y*.02,x-.121,.012,.006,.133,7174008);if(s("lamp",S+.081,.197,x+.296,.018,.031,.018,16764038),v&&T%2===0)for(let y=-1;y<=1;y++)s("glass",S+.161,b+.164,x+y*.151,.246,.018,.141,1587541,0,0,-.48)}else if(w==="shop"||w==="school"||w==="clinic"||w==="mill"){if(v&&!(w==="clinic"||w==="mill")){f(S+.067,E+(A>1?.279:.175),x+.041,.467);for(let b of[-1,1])t(S+.067+b*.193,E+(A>1?.13:.085),x+.041,.017,A>1?.26:.17,7174008)}if(w==="mill"&&v>=1)for(let b=-1;b<=1;b++)s("glass",S+.242*b,.575,x+.096,.208,.025,.359,2373719,0,0,.19);if(w==="shop")for(let b of[-1,1])e(S+.391,.084,x+b*.233,.076,.091,.118,7824985),s("rock",S+.391,.154,x+b*.233,.121,.115,.136,5863488)}}function g(h,v,S,x,w){if(S!==5&&S!==10)return;let T=S===10,A=(E,b,y,M,C,I,P,L)=>s(E,h+(T?M:b),y,v+(T?b:M),T?P:C,I,T?C:P,L);if(!w&&!a&&City.hash(h,v,12)>.52&&(!x||(h+v)%3!==0)){for(let E=0;E<3;E++){let b=-.155+.041*E;for(let y of[-1,1])A("box",b,.051,.433+y*.025,.005,.064,.005,9477274);A("box",b,.084,.433,.005,.005,.055,9477274)}A("box",.101,.05,.435,.042,.067,.04,3758413),A("box",.101,.085,.435,.046,.008,.044,7507577),A("box",.101,.073,.413,.023,.011,.005,2371638)}if(x){if(!w&&(h+v)%3===0){A("glass",0,.137,.454,.393,.191,.012,5868947);for(let E of[-1,1])A("box",E*.19,.14,.423,.016,.21,.065,7174008);A("box",0,.25,.397,.434,.022,.175,14738396),A("glass",0,.267,.397,.385,.012,.122,1853278),A("box",-.035,.083,.411,.227,.018,.055,11764822),A("box",.31,.103,.399,.053,.126,.052,7174008),A("lamp",.31,.151,.399,.054,.021,.054,6811391)}if(x===3)for(let E of[-1,1]){for(let b=-2;b<=2;b++)A("lamp",b*.2,.0185,E*.243,.05,.0016,.003,14478574);w||A("lamp",0,.0425,E*.287,.986,.0015,.0018,13887208)}}}function _(h,v){let{x:S,y:x,t:w,v:T}=h,A=City.tier(h),E=w==="home",b=v===3,y=(E?[0,4,9,15,21,28]:[0,6,12,17,23,30])[A]+T%3+(b?E?3:5:0),M=[3560807,4417141,2377562,3498082][T%4],C=E?15130579:b?13163225:13025713;s("slab",S,.009,x,.971,.041,.971,11512216),i(S,x,1.33,1.27,.033);for(let U of[-1,1]){n(S+U*.379,x+.379,.3);for(let O=-1;O<=1;O++)s("shrub",S+.375*U,.075,x-.036+O*.16,.1,.1,.19,7179349)}let I=.74,P=.684,L=0,D=.154;for(let U=0;U<y;U++){let O=.117+D*U,V=U===3||U===8||U===14||U===19;V&&(I-=.077,P-=.072,L+=(T%2?1:-1)*.019);let X=S+L;if(s("glass",X,O,x,I,.147,P,M),e(X,O+.071,x,I+.055,.024,P+.053,C),U===0||V){e(X,O-.068,x,I+.144,.029,P+.166,C);for(let W of[-1,1])for(let Q=-1;Q<=1;Q++)s("shrub",X+I*.33*Q,O-.01,x+W*(P*.5+.042),I*.4,.09,.08,7639119)}E&&U%2===1&&e(X,O-.035,x+P/2+.037,I*.841,.036,.046,7575700);for(let W of[-1,1]){e(X+W*(I/2+.007),O,x,.026,.154,P*.2,E?11764822:7174008);for(let Q of[-1,1])e(X+Q*I*.452,O,x+W*P*.5,.023,.154,.025,C),b&&!E&&s("lamp",X+Q*I*.422,O,x+W*(P*.5+.009),.011,.151,.012,6811391);b&&(V||U===y-1)&&(s("lamp",X,O+.051,x+W*(P*.5+.024),I+.039,.015,.009,6811391),s("lamp",X+W*(I*.5+.023),O+.051,x,.012,.015,P+.035,6811391))}}let B=.035+y*D;if(e(S+L,B+.048,x,I*.74,.092,P*.617,7174008),A>=4){let U=A===5?14136430:7528399;for(let O of[.017,.072])s("lamp",S+L,B+O,x,I+.054,.015,P+.04,U);if(A===5)for(let O of[-1,1])e(S+L+O*I*.42,B+.108,x,.025,.21,P*.8,U)}if(b&&!E){for(let U=0;U<3;U++){let O=I*(.67-U*.155);s("glass",S+L,B+.138+U*.106,x,O,.099,O,3498874),e(S+L,B+.191+U*.106,x,O+.025,.018,O+.025,14738396)}t(S+L,B+.535,x,.016,.276,7174008),s("lamp",S+L,B+.679,x,.027,.035,.027,16737864),B+=.67}else f(S+L,B+.154,x,I*.68),B+=.18;r.set(o(S,x),B)}let m=Pp({shape:s,pole:t,shadow:i,tree:n,heightMap:r,key:o,mobile:a});return{upgrade:p,boulevard:g,tower:(h,v,S)=>m(h,v,S,_)}}function Dp(s){let e=new kt,t=new rt({color:15856876,roughness:.38,metalness:.37}),n=new rt({color:1523793,metalness:.49,roughness:.18}),i=new yt({color:7599855}),r=(c,l,u,d,f,p,g,_)=>{let m=new ut(c,l);return m.position.set(u,d,f),m.scale.set(p,g,_),e.add(m),m},o=new kn(.5,24,12),a=new xi(.093,.017,6,24);r(o,t,0,0,0,.731,.167,.227),r(o,n,.033,.032,0,.644,.138,.215);for(let c of[-1,1]){r(o,t,.042,-.019,.147*c,.231,.036,.332).rotation.y=c*.35;for(let l of[-1,1])r(a,t,l*.19,-.018,.205*c,1,1,1).rotation.x=Math.PI/2,r(a,i,l*.19,-.032,.205*c,.93,.93,.43).rotation.x=Math.PI/2;r(o,t,-.251,.071,.058*c,.115,.169,.021).rotation.z=.51}return s.add(e),e.visible=!1,(c,l)=>{if(e.visible=c===3,!e.visible)return;let u=l*.135+.8;e.position.set(3+6.45*Math.cos(u),4.28+.132*Math.sin(2*u),-1+4.85*Math.sin(u)),e.rotation.set(.082,-Math.atan2(4.85*Math.cos(u),-6.45*Math.sin(u)),.038,"YXZ")}}function Up({shape:s,block:e,pole:t,shadow:n,tree:i,rnd:r,heightMap:o,key:a}){let{PI:c,sin:l,cos:u,floor:d}=Math;function f(m,h,v){s("slab",m,0,h,.97,.03,.97,7769163);for(let S of[-1,1])e(m,.021,h,1.17,.018,.09,13483679,S*.785);for(let S=0;S<5;S++)i(m+u(S*1.256)*.357,h+l(S*1.256)*.355,.33+r()*.31);if(v===9)t(m,.07,h,.46,.115,13946294),t(m,.13,h,.392,.012,5224125),t(m,.18,h,.068,.18,14338467),t(m,.27,h,.18,.04,14997947);else for(let S of[-1,1])e(m+S*.16,.05,h,.05,.08,.25,11697222)}function p(m,h,v,S,x=!1){let w=4672333,T=12368302,A=14999764,E=(y,M,C,I,P,L,D,B)=>s(D===w?"asphalt":D===T?"slab":"box",m+(B?C:y),M,h+(B?y:C),B?L:I,P,B?I:L,D);s("asphalt",m,-.008,h,.55,.05,.55,w),S||s("slab",m,-.014,h,.99,.03,.99,8621413);let b=v.toString(2).split("1").length-1;for(let y=0;y<4;y++)if(v&1<<y){let M=y<2?1:-1,C=y%2;E(.37*M,.003,0,.27,.028,.55,w,C);for(let I of[-1,1])E(.393*M,.0175,.23*I,.218,.0013,.011,A,C),E(.39*M,.013,.318*I,.22,.052,.085,T,C);if(b>=3){E(.442*M,.0175,M*(C?1:-1)*.123,.021,.0013,.201,A,C);for(let I of[-1,1])E(.34*M,.041,.32*I,.074,.006,.042,14065988,C);for(let I=-3;I<=3;I++)E(.34*M,.0175,I*.057,.074,.0013,.027,A,C)}else{for(let I=0;I<3;I++)E((.085+I*.17)*M,.0175,0,.087,.0013,.009,15123043,C);for(let I of[-1,1])E(.14*M,.0175,I*.23,.278,.0013,.011,A,C),E(.135*M,.015,I*.316,.284,.045,.08,T,C)}}if(!S&&b>=3)for(let y of[-1,1])t(m+y*.303,.125,h+y*.3,.014,.225,4543329),e(m+y*.303,.25,h+y*.3,.04,.089,.038,2305332),e(m+y*.303,.3,h+y*.3,.056,.008,.063,2966083);if(!S&&b<=2){let y=v&2?1:0;if(v===5||v===10)for(let L of[-1,1]){E(0,.04,.344*L,.997,.004,.011,14724163,y),E(0,.034,.28*L,.996,.013,.011,9934738,y),E(-.207,.0175,.257*L,.086,.001,.028,2305587,y);for(let D=0;D<6;D++)E(-.243+D*.014,.018,.257*L,.005,.001,.026,9342344,y)}(m*3+h)%3===0&&t(m+(y?.115:0),.0178,h+(y?0:.115),.036,.0017,2698800);for(let L of[-1,1])E(.081,.037,L*.283,.057,.008,.019,4606025,y);let M=v&2?1:0,C=(m+h)%2===0?1:-1;if(!x)for(let L of[-1,1])i(m+(M?.414:.23*L),h+(M?.23*L:.414),.28+r()*.14);let I=m+(M?-.373:.05*C),P=h+(M?.05*C:-.373);t(I,.182,P,.009,.314,5464420),e(I+(M?.06:0),.343,P+(M?0:.06),M?.145:.021,.013,M?.021:.145,3622483),s("lamp",I+(M?.12:0),.337,P+(M?0:.12),M?.043:.017,.009,M?.017:.043,16771802);for(let L=0;L<3;L++){let D=-.36+.29*L;x||s("shrub",m+(M?.437:D),.05,h+(M?D:.437),M?.1:.17,.1,M?.17:.1,8231512)}}if(S){for(let y of[-1,1]){let M=v===10?1:0;E(0,.088,y*.333,1,.022,.018,11450292,M);for(let C=0;C<6;C++)E(-.47+C*.167,.067,y*.333,.011,.071,.011,5595237,M)}e(m,-.048,h,v===10?.68:1,.074,v===10?1:.68,6715009),e(m,-.163,h,.135,.26,.47,5400696)}}function g(m){let{x:h,y:v,t:S,v:x,l:w}=m,T=.55;if(s("slab",h,-.003,v,.98,.049,.98,12368560),s("slab",h,.025,v,.84,.014,.84,11053468),n(h,v,1.28,1.23,.034),S!=="wind"&&S!=="light")for(let A of[-1,1])n(h+.282*A,v,.49,.91,.035),n(h,v+.279*A,.91,.49,.035);if(S==="shop"&&x===4&&w===1){for(let A=0;A<3;A++){let E=.774-A*.083,b=.696-A*.048,y=.121+A*.16;s("glass",h-.018*A,y,v-.022*A,E,.15,b,5335156),e(h-.018*A,y+.071,v-.022*A,E+.092,.028,b+.107,14075824);for(let M=-6;M<=6;M++){let C=M*E/13;e(h+C-.018*A,y,v+b*.5+.014-.022*A,.012,.139,.04,10054467),e(h+E*.5+.015-.018*A,y,v+C*.84-.022*A,.039,.14,.012,11764818)}for(let M of[-1,1])e(h+M*.24,y+.096,v+b*.5+.023-.022*A,.14,.034,.047,6388290),e(h+E*.5+.02-.018*A,y+.096,v+M*.223,.052,.034,.174,5269048)}e(h-.136,.543,v-.03,.294,.107,.292,4740186);for(let A=-5;A<=5;A++)e(h+.11+A*.035,.639,v+.07,.015,.021,.32,10647109);for(let A of[-1,1])for(let E of[-1,1])t(h+.11+A*.17,.579,v+.07+E*.147,.014,.113,7625541);T=.65}else if(S==="hall")T=2.73;else if(S==="light"){t(h,.093,v,.428,.127,8947847);for(let A=0;A<36;A++)t(h,.156+A*.034,v,.354-A*.00445,.0346,d(A/9)%2?9714476:15789795);for(let A=0;A<5;A++){let E=A*1.44,b=.167-.02*A;e(h+b*l(E),.316+A*.214,v+b*u(E),.045,.097,.017,3226944,E),e(h+b*l(E),.266+A*.214,v+b*u(E),.061,.012,.034,10657426,E)}t(h,1.375,v,.247,.038,13422020),t(h,1.406,v,.34,.029,4541264),t(h,1.485,v,.17,.143,14921831);for(let A=0;A<16;A++){let E=c*A/8;t(h+.16*l(E),1.455,v+.16*u(E),.006,.085,3422529);let b=E+c/16;e(h+.16*l(b),1.498,v+.16*u(b),.067,.009,.009,3422529,b),A%2===0&&t(h+.087*l(E),1.505,v+.087*u(E),.014,.171,2568249)}t(h,1.586,v,.23,.029,3554885),s("pine",h,1.637,v,.254,.096,.254,9515287),t(h,1.719,v,.012,.116,4736840),e(h,.133,v+.168,.09,.167,.029,4341556),e(h,.058,v+.23,.118,.049,.134,11645353),s("brick",h-.29,.125,v-.203,.243,.213,.286,14602166);for(let A of[-1,1])s("roof",h-.29+A*.067,.266,v-.203,.166,.023,.332,10176821,0,0,-A*.43);s("glass",h-.29,.129,v-.054,.14,.082,.008,3626344),T=1.77}else if(S==="wind")t(h,.04,v,.32,.07,15264216),t(h,.745,v,.055,1.46,15461855),e(h,1.467,v,.115,.096,.213,15002600),T=1.54;else if(S==="mill"){s("brick",h,.26,v,.76,.46,.7,7890263);for(let A=-2;A<=2;A++)e(h+A*.135,.244,v+.357,.008,.384,.023,10132372),s("glass",h+.384,.31,v+A*.115,.018,.145,.099,4216671);for(let A=-1;A<=1;A++)s("roof",h+A*.244,.525,v,.256,.054,.74,11580852,0,0,.19),e(h+A*.244,.236,v+.36,.189,.254,.025,4477274);for(let A=0;A<2;A++)for(let E=0;E<5;E++)t(h+A*.18-.27,.596+E*.12,v-.237,.095,.12,E%2?12605506:15129534);T=1.12}else if(S==="home"&&w===1&&x%3!==0){let A=[15853519,13808018,15130313,15920607][x%4],E=[5796742,10050882,5465202,12280898,12417094][x%5],b=.34+x%2*.147;s(x%2?"brick":"box",h,b*.5+.03,v,.586,b,.54,A),e(h,.065,v,.605,.072,.555,9471609);for(let y=0;y<6;y++)e(h,b+.039+y*.023,v,.555-y*.091,.026,.536,A);e(h,b+.215,v,.037,.044,.667,E),e(h,.266,v+.323,.205,.028,.148,5523777),e(h,.057,v+.328,.231,.043,.104,10787980);for(let y of[-1,1]){s("roof",h+y*.168,b+.116,v,.386,.057,.645,E,0,0,-y*.48),e(h+y*.299,.244,v,.024,.14,.353,14933196);for(let M=-1;M<=1;M++)s("glass",h+y*.308,.244,v+M*.119,.018,.119,.098,3098703);e(h+y*.319,b+.047,v,.03,.036,.644,5133136);for(let M=0;M<=x%2;M++)e(h+y*.172,.21+M*.16,v+.28,.172,.112,.023,15591390),s("glass",h+y*.172,.21+M*.16,v+.294,.148,.088,.018,3098447),e(h+y*.172,.21+M*.16,v+.305,.01,.091,.01,14933972),e(h+y*.172,.155+M*.16,v+.299,.175,.016,.04,13289145);e(h+y*.315,.2,v+.24,.014,.336,.014,6185053)}e(h,.142,v+.275,.102,.211,.02,9002048),s("brick",h-.15,b+.176,v-.12,.07,.262,.087,11902856),e(h-.15,b+.306,v-.12,.085,.021,.101,5657682),e(h+.017,.142,v+.29,.04,.1,.006,5718062),e(h,.195,v+.294,.057,.044,.008,7897468),e(h,.045,v+.339,.12,.025,.224,13287335),T=b+.23;for(let y of[-1,1])e(h+.249*y,.077,v+.417,.298,.081,.042,7898429),e(h+.285*y,.19,v+.288,.018,.3,.016,16313560);if(x%2){s("glass",h+.18,b+.154,v-.02,.204,.023,.335,1587012,0,0,-.48);for(let y=-2;y<=2;y++)s("box",h+.184,b+.168,v-.02+y*.079,.201,.004,.005,10332327,0,0,-.48)}for(let y=-3;y<=3;y++)e(h+y*.076,.086,v-.409,.071,.09,.037,7430726)}else{let A=S==="home",E=S==="clinic",b=S==="school",y=w===3?16:w===2?8+x%4:E||b?4:A?3:2+x%3,M=w===3?.62:.63+x%3*.06,C=.596+x%2*.112,I=[13156790,14934485,14337970,7898249,10387564,12041665][x%6],P=A||x%3===0,L=E?12602946:b?14129220:x%2?10780760:6584193;for(let D=0;D<y;D++){let B=.127+D*.161;if((D===5||D===10)&&(M-=.055,C-=.055),!P&&w>1)for(let U=-4;U<=4;U++)e(h+U*M*.116,B,v+C*.5+.007,.006,.163,.019,8819605),e(h+M*.5+.007,B,v+U*C*.116,.019,.163,.006,9018276);if(A&&w>1){e(h-.126,B,v+C*.511,.069,.162,.063,12098433);for(let U=-3;U<=3;U++)e(h+.061+U*.061,B-.018,v+C*.5+.074,.005,.068,.007,3491142);e(h+.061,B+.014,v+C*.5+.074,.386,.009,.01,4741988),e(h+.061,B-.056,v+C*.5+.04,.393,.019,.096,12893352)}if(D===0&&e(h,.046,v,M+.061,.032,C+.071,6841436),P&&D>0&&D%2===1)for(let U of[-1,1]){e(h+U*M*.518,B-.013,v,.052,.024,C*.86,11646900),e(h+U*M*.569,B+.021,v,.008,.012,C*.86,2701111);for(let O=-2;O<=2;O++)e(h+U*M*.57,B,v+C*O*.197,.008,.047,.008,4737863)}s("glass",h,B,v,M,.17,C,[3560801,4613748,2506061,4812154][(x+D%3)%4]),e(h,B+.068,v,M+(P?.045:.014),P?.042:.018,C+(P?.045:.014),D===1?L:I);for(let U of[-1,1])P?(e(h+U*M*.414,B,v-C*.5,.073,.163,.026,I),e(h-M*.5,B,v+U*C*.353,.021,.163,.115,I)):(e(h+U*M*.423,B,v+C*.497,.027,.164,.034,4410188),e(h+M*.497,B,v+U*C*.438,.03,.164,.032,4804690));for(let U=-2;U<=2;U++)e(h+U*M*.228,B,v+C/2,.016,.139,.032,U%2===0?I:L),e(h+M/2,B,v+U*C*.228,.025,.143,.016,I);D%2===1&&y>=4&&P&&(e(h,B-.025,v+C/2+.038,M*.91,.024,.087,15394517),e(h,B+.014,v+C/2+.074,M*.91,.014,.021,5925738)),D%3===1&&P&&(e(h-.052,B+.092,v+C*.55,M*.77,.03,.07,5862473),e(h+M*.52,B+.093,v-.06,.068,.039,C*.65,6718024))}T=.032+y*.161,e(h,T,v,M*.91,.046,C*.88,9345176),e(h-.093,T+.053,v-.078,.245,.093,.19,I);for(let D=0;D<3;D++)e(h+.13,T+.047,v+D*.091-.11,.116,.054,.073,13817546);for(let D of[-1,1])e(h+D*M*.476,T+.035,v,.024,.074,C,13947848),e(h,T+.035,v+D*C*.476,M,.074,.024,14868434);for(let D=0;D<3;D++)t(h+.142,T+.084,v+D*.091-.11,.054,.014,4607310),e(h-.08,T+.069,v+.16+D*.028,.19,.012,.013,6844525);if(w===3){for(let D=0;D<4;D++)e(h-.04,T+.155,v+.184-D*.12,.446,.029,.056,4740962),e(h-.04,T+.127,v+.184-D*.12,.406,.018,.033,9872294);for(let D of[-1,1])e(h+D*.196,T+.084,v-.034,.012,.153,.435,13817546)}if(w>1&&t(h-.12,T+.2,v-.092,.012,.32,5397080),!A){for(let D=-1;D<=1;D++)e(h+D*.108,.118,v+C*.5+.029,.012,.16,.03,4206372);e(h,.037,v+C*.5+.052,.438,.047,.136,8879987)}if(E&&(e(h,T+.169,v,.232,.059,.045,14627872),e(h,T+.169,v,.064,.222,.045,14627872)),y<5)for(let D=-3;D<=3;D++)s("box",h+D*.074,.21,v+C*.5+.045,.075,.02,.102,D%2?16181964:L,.29)}if(!["light","hall","mill"].includes(S)){for(let A of[-1,1])i(h+.384*A,v+.349,.22+r()*.23);e(h-.4,.08,v-.095,.076,.098,.42,6323513)}o.set(a(h,v),T)}function _(m,h){for(let v of[-1,1]){for(let S=0;S<17;S++)e(m+.028+S*.047,-.069,h+v*.267,.045,.023,.132,S%3?11041111:10250051);for(let S=0;S<5;S++)t(m+.058+S*.184,-.144,h+v*.31,.022,.227,5199184),t(m+.058+S*.184,-.029,h+v*.31,.024,.013,14735034)}e(m-.148,-.031,h,.324,.04,.157,9663323);for(let v=-8;v<=8;v++)e(m+.035,-.066,h+v*.04,.147,.035,.039,9791305)}return{road:p,garden:f,building:g,wharf:_}}var Np=globalThis.maruAssets31["assets/Facade27-e71705c93655.webp"];var Fp=globalThis.maruAssets31["assets/Basin26-3244aa50bbe5.webp"];var Op=globalThis.maruAssets31["assets/Masonry-3942e8f34608.webp"];var Bp=globalThis.maruAssets31["assets/Aggregate-3ffc06ab4e89.webp"];var zp=globalThis.maruAssets31["assets/Roughcast-ef7ec169b506.webp"];var ol=class extends ut{constructor(e,t={}){super(e),this.isWater=!0;let n=this,i=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,c=t.time!==void 0?t.time:0,l=t.waterNormals!==void 0?t.waterNormals:null,u=t.sunDirection!==void 0?t.sunDirection:new k(.70707,.70707,0),d=new Ce(t.sunColor!==void 0?t.sunColor:16777215),f=new Ce(t.waterColor!==void 0?t.waterColor:8355711),p=t.eye!==void 0?t.eye:new k(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,_=t.side!==void 0?t.side:Bn,m=t.fog!==void 0?t.fog:!1,h=new mn,v=new k,S=new k,x=new k,w=new it,T=new k(0,0,-1),A=new pt,E=new k,b=new k,y=new pt,M=new it,C=new zt,I=new xn(i,r),P={name:"MirrorShader",uniforms:qs.merge([Ne.fog,Ne.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new it},sunColor:{value:new Ce(8355711)},sunDirection:{value:new k(.70707,.70707,0)},eye:{value:new k},waterColor:{value:new Ce(5592405)}}]),vertexShader:`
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
				}`},L=new Wt({name:P.name,uniforms:qs.clone(P.uniforms),vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,lights:!0,side:_,fog:m});L.uniforms.mirrorSampler.value=I.texture,L.uniforms.textureMatrix.value=M,L.uniforms.alpha.value=a,L.uniforms.time.value=c,L.uniforms.normalSampler.value=l,L.uniforms.sunColor.value=d,L.uniforms.waterColor.value=f,L.uniforms.sunDirection.value=u,L.uniforms.distortionScale.value=g,L.uniforms.eye.value=p,n.material=L,n.onBeforeRender=function(D,B,U){if(S.setFromMatrixPosition(n.matrixWorld),x.setFromMatrixPosition(U.matrixWorld),w.extractRotation(n.matrixWorld),v.set(0,0,1),v.applyMatrix4(w),E.subVectors(S,x),E.dot(v)>0)return;E.reflect(v).negate(),E.add(S),w.extractRotation(U.matrixWorld),T.set(0,0,-1),T.applyMatrix4(w),T.add(x),b.subVectors(S,T),b.reflect(v).negate(),b.add(S),C.position.copy(E),C.up.set(0,1,0),C.up.applyMatrix4(w),C.up.reflect(v),C.lookAt(b),C.far=U.far,C.updateMatrixWorld(),C.projectionMatrix.copy(U.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),h.setFromNormalAndCoplanarPoint(v,S),h.applyMatrix4(C.matrixWorldInverse),A.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let O=C.projectionMatrix;y.x=(Math.sign(A.x)+O.elements[8])/O.elements[0],y.y=(Math.sign(A.y)+O.elements[9])/O.elements[5],y.z=-1,y.w=(1+O.elements[10])/O.elements[14],A.multiplyScalar(2/A.dot(y)),O.elements[2]=A.x,O.elements[6]=A.y,O.elements[10]=A.z+1-o,O.elements[14]=A.w,p.setFromMatrixPosition(U.matrixWorld);let V=D.getRenderTarget(),X=D.xr.enabled,W=D.shadowMap.autoUpdate;n.visible=!1,D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(I),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(B,C),n.visible=!0,D.xr.enabled=X,D.shadowMap.autoUpdate=W,D.setRenderTarget(V);let Q=U.viewport;Q!==void 0&&D.state.viewport(Q)}}};var{PI:ji,sin:$s,cos:Xr,floor:Sh,abs:Rv,min:kp,max:Th,pow:wh}=Math;function Ch(s){let e=s;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function al(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Rh(s,e=!0,t=!1){let n=new Sn(s.canvas);return e&&(n.colorSpace=Et),t&&(n.wrapT=n.wrapS=gn),n.anisotropy=4,n}var Ah=Ch(62513),Iv=Float32Array.from({length:65536},()=>Ah()),Eh=s=>s*s*(3-2*s),Mh=(s,e,t)=>s+(e-s)*t;function Ih(s,e,t){let n=Sh(s),i=Sh(e),r=Eh(s-n),o=Eh(e-i),a=(c,l)=>Iv[((l&t-1)<<8)+(c&t-1)];return Mh(Mh(a(n,i),a(n+1,i),r),Mh(a(n,i+1),a(n+1,i+1),r),o)}function Pv(){let e=new Uint8Array(589824);for(let n=0;n<384;n++)for(let i=0;i<384;i++){let r=i/384,o=n/384,a=4*(n*384+i),c=l=>Ih(r*l,o*l,l);e[a]=255*(.32*c(4)+.22*c(8)+.22*c(16)+.14*c(32)+.1*c(128)),e[a+1]=255*(.4*c(32)+.23*c(64)+.37*Ah()),e[a+2]=Ah()*255,e[a+3]=255}let t=new hi(e,384,384);return t.wrapS=t.wrapT=gn,t.magFilter=Ht,t.minFilter=Pn,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Vp(s){let e={value:0},t={value:0},n=Array.from({length:9},()=>({value:null}));function i(b){n.forEach((y,M)=>y.value=b[M]),t.value=1}function r(b){if(typeof Image>"u")return{value:null};let y=new ks().load(b);return y.wrapS=y.wrapT=gn,y.flipY=!1,y.anisotropy=4,{value:y}}let o=r(Fp),a=r(Np),c=r(Op),l=r(Bp),u=r(zp),d=Pv(),f={value:0},p={value:0};function g(b,y,M,C){let I=new rt({roughness:y,metalness:M}),P=b==="brick11",L=b==="tarmac11",D=b==="glazing22",B=b==="earth11",U=b==="granite11",O=P?c:L||B||U?l:u,V=P?"4.9":L?"2.3":B?".59":"1.86",X=b==="stoneSlabs11"||b==="deck26",W=P?6:L?0:X?3:-1,Q=P?"1.18":L?".94":B||U?"1.25":".39";return I.customProgramCacheKey=()=>b,I.onBeforeCompile=Z=>{W>=0&&Object.assign(Z.uniforms,{scanReady:t,scanColor:n[W],scanNormal:n[W+1],scanPack:n[W+2]}),Z.uniforms.facade27=a,Z.uniforms.basin26=o,Z.uniforms.microField=O,Z.uniforms.clock25=e,Z.uniforms.climate=s,Z.uniforms.maruGrain={value:d},Z.uniforms.maruEvening=p,Z.uniforms.maruWet=f,Z.vertexShader=`varying vec3 maruPos; varying vec3 maruFace; varying vec2 maruUV; varying vec3 local27;varying vec2 parcel27;
`+Z.vertexShader.replace("#include <project_vertex>",`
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
       #include <project_vertex>`),Z.fragmentShader=(W>=0?`uniform sampler2D scanColor,scanNormal,scanPack; uniform float scanReady;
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
     `+Z.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       vec2 pMaru=abs(maruFace.y)>.55?maruPos.xz:vec2(abs(maruFace.x)>.6?maruPos.z:maruPos.x,maruPos.y);
       vec3 fibre=texture2D(maruGrain,pMaru*.74).rgb-.5;
       vec3 broad=texture2D(maruGrain,pMaru*.115).rgb-.5;
       vec3 micro25=texture2D(microField,pMaru*`+V+`).rgb-vec3(.50196);
       float cover25=texture2D(maruGrain,(maruPos.xz+vec2(-.071,.037)*clock25)*.009).r;
       float fade25=smoothstep(.05,1.4,maruPos.y);
       diffuseColor.rgb*=mix(.81,1.065,smoothstep(.36,.62,cover25));
       `+(D?"":`
       diffuseColor.rgb*=clamp(vec3(1.)+micro25.b*vec3(.86,.84,.79),vec3(.51),vec3(1.64));
       diffuseColor.rgb*=1.-.12*(1.-fade25)*(1.-abs(maruFace.y));
       `)+`
       `+C+(W<0?"":`
         vec2 tile29=pMaru*${P?"10.0":X?"6.9444":"4.63"};
         float weight29=scanReady*(1.-smoothstep(4.,17.,distance(maruPos,cameraPosition)));
         vec3 pigment29=texture2D(scanColor,tile29).rgb;
         vec3 finish29=texture2D(scanPack,tile29).rgb;
         vec2 relief29=texture2D(scanNormal,tile29).rg*2.-1.;
         vec3 paint29=${P?"pigment29*vec3(.85,.78,.71)+diffuseColor.rgb*.28":X?"diffuseColor.rgb*(.59+pigment29*1.33)+pigment29*.16":"diffuseColor.rgb*(.35+pigment29*1.64)+pigment29*.12*(1.-.64*maruWet)"};
         diffuseColor.rgb=mix(diffuseColor.rgb,paint29*(.62+.38*finish29.r),weight29*${X?".69":".84"});
       `)+(b==="glazing22"||b==="tarmac11"?"":`
       float accumulation=climate.w*smoothstep(.45,.86,maruFace.y)*smoothstep(-.49,.18,fibre.r+.31*broad.r);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.83,.87)+fibre.g*.13,accumulation*.93);
     `)),D||(Z.fragmentShader=Z.fragmentShader.replace("#include <roughnessmap_fragment>",`
       #include <roughnessmap_fragment>
       ${W<0?"":"roughnessFactor=mix(roughnessFactor,finish29.g,weight29*.68*(1.-.87*maruWet));"}
       roughnessFactor=clamp(roughnessFactor+.25*micro25.b+.115*broad.g-.12*maruWet*smoothstep(.12,.39,broad.r),.085,1.);
     `).replace("#include <normal_fragment_maps>",`
       #include <normal_fragment_maps>
       vec2 dSlope=micro25.rg*`+Q+`;
       ${W<0?"":"dSlope=mix(dSlope,relief29*.62,weight29*.78);"}
       vec3 tangentOffset=abs(maruFace.y)>.55?vec3(dSlope.x,0.,dSlope.y):abs(maruFace.x)>.6?vec3(0.,dSlope.y,dSlope.x):vec3(dSlope.x,dSlope.y,0.);
       normal=normalize(normal+mat3(viewMatrix)*tangentOffset);
     `))},I}let _=g("earth11",.96,0,`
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
 `),S=g("deck26",.93,.018,`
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
    diffuseColor.rgb*=mix(vec3(.70,.75,.77),vec3(.34,.41,.49),maruEvening);
    totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(dot(totalEmissiveRadiance,vec3(.24,.62,.14))),.42*(1.-maruEvening));
    diffuseColor.rgb*=1.-.5*lintel-.18*curtain;
 `),A=g("turf32",.95,0,`
    diffuseColor.rgb*=vec3(1.)+climate.z*vec3(.42,-.12,-.3)+fibre.g*.5+fibre.r*.6;
 `),E=g("granite11",.9,0,`
    diffuseColor.rgb*=max(.25,.86+fibre.r*.8+fibre.g*.46+fibre.b*.19+maruFace.y*.16);
    diffuseColor.rgb*=.49+.51*smoothstep(-.145,-.03,maruPos.y);
 `);return{applyScans:i,facade:a,turf:A,wet:f,stone:m,rock:E,earth:_,deck:S,roof:v,glass:T,asphalt:w,pavement:x,brick:h,grain:d,evening:p,clock:e}}function Lv(s,e){let t=al(384),n=Ch(e),i=384;function r(c,l,u,d,f,p){t.lineWidth=f,t.strokeStyle=p,t.beginPath(),t.moveTo(c,l),t.lineTo(u,d),t.stroke()}function o(c,l,u,d,f,p){for(let g=0;g<p;g++){let _=n()*ji*2,m=Math.sqrt(n()),h=c+u*Xr(_)*m,v=l+d*$s(_)*m,S=(n()-.5)*49,x=f+S-42*$s(_)*m,w=(.8+n()**2*3.7)*(s?.81:1);t.fillStyle="rgb("+[x*.91,x,x*.72].map(Math.round).join(",")+")",t.beginPath(),t.ellipse(h,v,w,w*(.58+n()*.45),_,0,ji*2),t.fill()}}function a(c,l,u,d,f,p){let g=c+$s(u)*d,_=l-Xr(u)*d;if(r(c,l,g,_,f,"#614b37"),p===0){o(g,_,13+n()*8,9+n()*8,120+64*(1-_/i),62),o(g-2,_-5,12,8,165+n()*60,24);return}for(let m=-1;m<=1;m++)a(g,_,u*.82+m*.89+(n()-.5)*.51,d*(.52+n()*.22),f*.59,p-1)}if(s){r(192,383,189,24,5,"#5c4836");for(let c=0;c<34;c++){let l=324-c*9.1;for(let u of[-1,1]){let d=(.19+.81*(1-c/34))*(98+n()*75),f=(n()-.32)*46;r(192,l,192+u*d,l+f,2,"#574935");for(let p=0;p<14;p++){let g=p/14;o(192+g*d*u,l+f*g-n()*14,17,8+n()*10,105+c*1.2+37*g+n()*51,43)}}}}else{r(192,382,190,211,10,"#5f4934");for(let c=-4;c<=4;c++)a(191,239+n()*30,c*.277,61+n()*31,5,3);for(let c=0;c<41;c++){let l=ji*2*n(),u=Math.sqrt(n()),d=192+Xr(l)*u*133,f=144+$s(l)*u*76;o(d,f,21+n()*22,14+n()*24,183-54*Math.sin(l)*u,176)}}return Rh(t)}function Hp(s,e){function t(o,a){let c=Lv(o,a),l=new rt({map:c,roughness:.96,alphaTest:.36,side:Ct,shadowSide:Ct});return l.onBeforeCompile=u=>{u.uniforms.bayWind=s,u.uniforms.climate=e,u.vertexShader=`varying float species; uniform vec2 bayWind;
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
      normal*=faceDirection;`)},[new Vt(1,1),l]}let n=al(96),i=n.createRadialGradient(48,48,0,48,48,48);i.addColorStop(0,"rgba(9,17,19,.77)"),i.addColorStop(.46,"rgba(14,24,28,.41)"),i.addColorStop(1,"rgba(23,28,23,0)"),n.fillStyle=i,n.fillRect(0,0,96,96);let r=new yt({transparent:!0,map:Rh(n),depthWrite:!1,toneMapped:!1});return{oak:t(!1,6821),elm:t(!1,233),fir:t(!0,113),ao:[new Vt(1,1),r]}}function Gp(s=!1){let e=new Ao(.5,s?1:2),t=e.attributes.position;for(let i=0;i<t.count;i++){let r=t.getX(i),o=t.getY(i),a=t.getZ(i),c=.73+.46*Ih((r+o)*4,a*5,16);t.setXYZ(i,r*c+.083*o,Math.min(o*c,.356),a*c+.12*r)}e.computeVertexNormals();let n=e.attributes.normal;for(let i=0;i<t.count;i++){let r=new k().fromBufferAttribute(n,i),o=new k().fromBufferAttribute(t,i).normalize();r.lerp(o,.69).normalize(),n.setXYZ(i,r.x,r.y,r.z)}return e}function Wp(s){let e=new Ce,t=new Ce,n=al(768,384),i=n.createImageData(768,384),r=[],o=new Ce(2570547),a=new Ce(16769960),c=new Ce,l=new Ce;function u(d){let f=+!!d;if(s.environmentIntensity=d?.25:.45,s.backgroundIntensity=d?1:1.09,r[f]){s.background=s.environment=r[f];return}e.set(d?16032108:13229289),t.set(d?4215931:4685490),l.set(d?16764568:16251644);for(let _=0;_<384;_++)for(let m=0;m<768;m++){let h=4*(_*768+m),v=m/768,S=(192-_)/192,x=T=>Ih(v*T,(S*.28+.21)*T,128),w=Eh(kp(1,Th(0,(x(16)*.53+x(32)*.22+x(64)*.16+x(128)*.09-.48)*5.2)));if(c.copy(e).lerp(t,wh(Th(0,S),.63)).lerp(l,w*.76),S<0&&c.lerp(o,kp(1,-S*8)),d&&S>0){let T=Math.hypot((v-.157)*ji*2,(S-.08)*ji*.5);c.lerp(a,Math.exp(-T*6.1)*.86),c.lerp(new Ce(1,1,.95),Math.exp(-T*T*1650))}c.convertLinearToSRGB(),i.data[h]=255*c.r,i.data[h+1]=255*c.g,i.data[h+2]=255*c.b,i.data[h+3]=255}n.putImageData(i,0,0);let p=al(768,384);p.drawImage(n.canvas,0,0);let g=r[f]=Rh(p);g.mapping=ps,s.background=s.environment=g}return u(!1),u}function Dv(){let e=new Float32Array(131072),t=Ch(9157),n=new Uint8Array(256*256*4);for(let o=0;o<44;o++){let a=2+Sh(wh(t(),1.6)*30),c=.52+(t()-.5)*2.5,l=Math.round(a*Xr(c)),u=Math.round(a*$s(c)),d=Math.hypot(l,u)||1;if(!l&&!u)continue;let f=1/wh(d,.62),p=t()*ji*2,g=new Float32Array(256),_=new Float32Array(256);for(let m=0;m<256;m++){let h=2*ji*l*m/256+p;g[m]=$s(h),_[m]=Xr(h)}for(let m=0;m<256;m++){let h=2*ji*u*m/256,v=$s(h),S=Xr(h);for(let x=0;x<256;x++){let w=_[x]*S-g[x]*v,T=w*(1+.42*(g[x]*S+_[x]*v))*f,A=2*(m*256+x);e[A]+=T*l/d,e[A+1]+=T*u/d}}}let i=0;for(let o of e)i=Th(i,Rv(o));for(let o=0;o<256*256;o++)n[4*o]=127.5+127.5*e[2*o]/i,n[4*o+1]=127.5+127.5*e[2*o+1]/i,n[4*o+2]=255,n[4*o+3]=255;let r=new hi(n,256,256);return r.wrapS=r.wrapT=gn,r.magFilter=Ht,r.minFilter=Pn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function Xp({mobile:s,coast:e,grain:t}){let i=new Uint8Array(147456);for(let g=0;g<384;g++)for(let _=0;_<384;_++)i[g*384+_]=Math.round(255*e((_+.5)/384*42-21,(g+.5)/384*42-21));let r=new hi(i,384,384,Fr);r.minFilter=r.magFilter=Ht,r.needsUpdate=!0;let o=new ol(new Vt(140,140),{textureWidth:s?448:1024,textureHeight:s?288:640,waterNormals:Dv(),waterColor:1725537,sunColor:16772297,distortionScale:1,fog:!0});o.rotation.x=-ji/2,o.position.y=-.154,o.receiveShadow=!0;let a=o.material,c=a.uniforms;c.shore={value:r},c.broad32={value:t},c.twilight={value:0},c.darkness={value:0},a.fragmentShader=`uniform sampler2D shore,broad32; uniform float twilight,darkness;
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
 `+a.fragmentShader.slice(u);let d=o.onBeforeRender,f=!0,p=-1;return o.onBeforeRender=function(...g){!f&&Math.abs(p-c.time.value)<(s?.48:.24)||(p=c.time.value,f=!1,d.apply(this,g))},{mesh:o,step(g,_,m,h){c.time.value=g,c.twilight.value=_.warm,c.darkness.value=_.dark,c.sunDirection.value.copy(m.position).sub(m.target.position).normalize(),c.sunColor.value.copy(m.color).multiplyScalar(.08+.92*m.intensity/3.2),f=f||h}}}var qp=globalThis.maruAssets31["assets/Beacon-d3c9e7b4a219.glb"];var Yp=globalThis.maruAssets31["assets/TideArch-4a62ac469341.glb"];function Zp(s,e,t,n){let{sin:i,cos:r,atan2:o,hypot:a,PI:c}=Math,{clamp:l,key:u}=City,d=new Set,f=s.position.clone(),p=s.position.clone().set(0,0,0),g=p.clone(),_=!1,m=0,h=0,v=p.clone(),S=0,x=0;function w(W){_=!!W&&T===7,p.set(0,0,0),_&&(d.clear(),v.copy(f),S=b,x=y,m=o(f.x-1.55,f.z+.45),h=0)}let T=-1,A,E=0,b=0,y=0,M=0,C=0,I=null,P=1;function L(){s.near=T===9?.002:T===7?.03:T>=5?.006:.065,s.fov=T>=5?l((T>=8?s.aspect<.85?65:42:T===7?52:s.aspect<.85?78:65)/P,25,90):38,s.updateProjectionMatrix()}function D(W,Q){if(d.clear(),w(!1),T=W,M=b=C=0,y=.058,I=null,P=1,L(),W<5)return;if(A=Q.roads,W>=8){b=-1.13,y=W===9?-.194:-.263;return}if(W===7){f.set(5.3,3.75,6.42),b=-.44,y=-.433;return}if(W===6){let j=1/0;t.cars.forEach((ue,fe)=>{let Ie=Math.hypot(ue.x-2,ue.z-1)+ +(ue.from!==ue.to)*2+Number(ue.brake)*2;Ie<j&&(E=fe,j=Ie)}),y=.011;return}let Z=[...A].map(City.xy).sort(([j,ue],[fe,Ie])=>a(j-2,ue-2)-a(fe-2,Ie-2))[0];if(!Z)return;let[te,H]=Z,G=[3,0,2,1].find(j=>A.has(u(te+City.dirs[j][0],H+City.dirs[j][1])))??3;b=[c/2,c,-c/2,0][G],f.set(te+r(b)*.288,.112,H+i(b)*.288),y=.084}function B(){t.cars.length&&(E=(E+1)%t.cars.length),M=0,I=null}function U(W,Q){_&&(W||Q)&&w(!1),T===6?M=l(M+W,-1.45,1.45):b+=W,y=T>=8?l(y+Q,-1.32,-.036):l(y+Q,-1.47,1.32)}function O(W,Q){Q?(_&&w(!1),d.add(W)):d.delete(W)}function V(W,Q){let Z=Math.round(W),te=Math.round(Q);if(!A.has(u(Z,te)))return!1;let H=W-Z,G=Q-te;return(Math.abs(H)<=.35||A.has(u(Z+Math.sign(H),te)))&&(Math.abs(G)<=.35||A.has(u(Z,te+Math.sign(G))))}function X(W){if(T<5)return;W=Math.min(.1,W);let Q=H=>Number(d.has(H)),Z=Q("KeyW")-Q("KeyS"),te=Q("KeyD")-Q("KeyA");if(U((Q("ArrowRight")-Q("ArrowLeft"))*W*1.32,(Q("ArrowUp")-Q("ArrowDown"))*W*.92),T>=8){let H=T===9?n.gull:n.boat,G=(T===9?.145:1.065)*(s.aspect<.85?1.21:1),j=-i(b)*G*r(y),ue=r(b)*G*r(y),fe=Hn.smoothstep(H.x+j,8.32,9.38),Ie=1-Hn.smoothstep(H.z+ue,3.45,5.66),Ye=Hn.smoothstep(H.x+j,10.47,11.78)*(1-Hn.smoothstep(H.z+ue,6.6,8.1)),F=-i(y)*G+(T===9?0:Math.max(fe*Ie,Ye)*.95);f.set(j,F,ue).add(H)}else if(T===7&&_){h=Math.min(1,h+W*.4),m+=W*.075;let H=h*h*(3-2*h),G=7.92+.97*r(m*2)+(s.aspect<.85?1.64:0),j=4.42+.96*i(m*2-.82);g.set(1.55+G*i(m),j,-.45+G*r(m)),f.copy(v).lerp(g,H);let ue=-m;b=S+H*o(i(ue-S),r(ue-S)),y=x+H*(-o(j-.69,G)-x)}else if(T===6){let H=t.cars[E]??t.cars[0];if(!H)return;let[G,j,ue,fe]=rl(H),Ie=a(ue,fe)||1,Ye=o(ue,-fe);I===null&&(I=Ye),I+=o(i(Ye-I),r(Ye-I))*(1-Math.exp(-16*W)),b=I+M;let F=H.bus?.168:.116;f.set(G+ue/Ie*F,H.bus?.139:.098,j+fe/Ie*F)}else{let H=W*(T===7?2.36:.192)/Math.max(1,a(Z,te)),G=f.x+H*(i(b)*Z+r(b)*te),j=f.z+H*(-r(b)*Z+i(b)*te);T===7?W>0&&(g.set((G-f.x)/W,1.94*(Q("KeyE")-Q("KeyQ")),(j-f.z)/W),p.lerp(g,1-Math.exp(-W*7.9)),f.addScaledVector(p,W),f.set(l(f.x,-20,20),l(f.y,.32,23),l(f.z,-19,19))):(V(G,f.z)&&(f.x=G),V(f.x,j)&&(f.z=j),(Z||te)&&(C+=W*9),f.y=.112+i(C)*.0021)}s.position.copy(f),s.rotation.order="YXZ",s.rotation.set(y,-b,0),T>=8&&s.lookAt(T===9?n.gull:n.boat),s.updateMatrixWorld(),e.set(f.x,0,f.z)}return{select:D,update:X,keyDown:O,driveNext:B,flight:w,get flying(){return _},release:()=>{d.clear(),p.set(0,0,0)},turn:U,scale(W){P=l(P*W,.72,2.8),L()},get active(){return T>=5},get current(){return T},get status(){if(T>=8)return T===9?"\uAC08\uB9E4\uAE30 \uCD94\uC801":"\uBCF4\uD2B8 \uCD94\uC801";if(T===6){let W=t.cars[E]??t.cars[0];return W?(W.bus?"\uC2DC\uB0B4\uBC84\uC2A4":E%7===2?"\uD0DD\uC2DC":E%7===4?"\uBC30\uC1A1\uCC28":"\uC2B9\uC6A9\uCC28")+"  \xB7  "+(W.v<.01?"\uC815\uCC28 \uC911":Math.round(90*W.v)+" km/h"):""}return T===7?"\uACE0\uB3C4 "+Math.round(f.y*25)+" m":""}}}function jp(s,e){let t=new Xe,n=!!s.setRenderTarget&&!!s.capabilities.isWebGL2,i=n&&s.extensions.has("EXT_color_buffer_float"),r=null,o={source25:{value:null},depth25:{value:null},pixel25:{value:new Xe},planes25:{value:new Xe},lighting25:{value:new k},film25:{value:0},aerial25:{value:1},amount25:{value:1}},a=new Ds,c=new Gi(-1,1,1,-1,0,1),l=new ut(new Vt(2,2),new Wt({uniforms:o,depthTest:!1,depthWrite:!1,defines:{FAST25:e===1?1:0},vertexShader:`varying vec2 st;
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
    }`}));a.add(l);function u(d,f,p,g,_,m,h){if(!n||h===0||e===1&&!_&&!m){s.render(d,f);return}s.getDrawingBufferSize(t);let v=[0,115e4,26e5,51e5][e],S=Math.min(1,Math.sqrt(v/(t.x*t.y))),x=Math.max(1,Math.floor(t.x*S)),w=Math.max(1,Math.floor(t.y*S));if(r)(r.width!==x||r.height!==w)&&r.setSize(x,w);else{let T=Math.min(s.capabilities.maxSamples||0,e===1?2:4);r=new xn(x,w,{type:i?Kn:Vn,samples:T,depthBuffer:!0,depthTexture:new Os(x,w,Si)}),o.source25.value=r.texture,o.depth25.value=r.depthTexture}o.pixel25.value.set(1/x,1/w),o.planes25.value.set(f.near,f.far),o.lighting25.value.set(p.warm,p.lamps,+g),o.aerial25.value=f.position.y>1?1:.38,o.amount25.value=h===3?2:1,o.film25.value=h===3?.31:h===2?1:_||m?.22:0;try{s.setRenderTarget(r),s.render(d,f)}finally{s.setRenderTarget(null)}s.render(a,c)}return u}function Kp(s,e,t){let n=340137,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,{PI:r,sin:o,cos:a,sqrt:c}=Math,l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d"),d=t?11:12;for(let x=0;x<d;x++){let w=x*2.4+i()*.7,T=x?26+70*c(i()):0,A=128+a(w)*T,E=128+o(w)*T,b=15+i()*17;u.beginPath(),u.lineWidth=1.7,u.moveTo(128,128),u.quadraticCurveTo(128+a(w+.4)*T*.5,128+o(w+.4)*T*.5,A,E),u.strokeStyle="#54452f",u.stroke();for(let y=0;y<46;y++){let M=i()*r*2,C=b*(.16+i()*1.05),I=A+a(M)*C*1.25,P=E+o(M)*C*.86,L=5.5+i()*6.2,D=84+Math.floor(112*i()+30*(1-P/256));u.save(),u.translate(I,P),u.rotate(M+(i()-.5)*1.7),u.fillStyle="rgb("+Math.floor(D*.93)+","+D+","+Math.floor(D*.76)+")",u.beginPath(),u.moveTo(-L,0),u.quadraticCurveTo(0,-L*.6,L,0),u.quadraticCurveTo(0,L*.6,-L,0),u.fill(),u.restore()}}let f=new Sn(l);f.colorSpace=Et,f.anisotropy=4;let p=new rt({map:f,vertexColors:!0,side:Ct,roughness:.91,alphaTest:.44,shadowSide:Ct});p.onBeforeCompile=x=>{x.uniforms.weather25=e,x.uniforms.wind25=s,x.vertexShader=`uniform vec2 wind25;varying float tree25;varying float height25;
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
   `)};function g(x,w=!1){let T=[],A=[],E=[],b=[],y=[],M=w?t?15:18:t?46:128;for(let C=0;C<M;C++){let I=2.4*C+.28*i(),P=(C+.5)/M,L=.94+.18*o(4*I+.57)+.15*a(I*2-P),D=c(1-(P*2-1)**2*.94)*(w?.4*c(i()):(.1+c(i())*.25)*(x?.78:1.1))*L,B=w?new k(a(I)*D,(P-.5)*.62,o(I)*D):new k(a(I)*D+.077*(P-.51),.325+P*.63+.045*a(3*I),o(I)*D),U=new k(a(I),w?.9+P*.4:P*1.22-.16,o(I)).normalize(),O=w?.34+i()*.12:t?.135+i()*.075:.092+i()*.066,V=new zn(i()*2.8,i()*r*2,i()*r),X=T.length/3;for(let[W,Q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Z=new k(W*O,Q*O*.91,0).applyEuler(V).add(B),te=U.clone().lerp(new k(Z.x,Z.y-.43,Z.z).normalize(),.55).normalize();T.push(Z.x,Z.y,Z.z),E.push(.5+W*.5,.5+Q*.5);let H=w?.72+P*.42+i()*.26:(t?.56:.42)+P*.5+D*1.05+i()*.3;b.push(H*.94,H,H*.86),y.push(te.x,te.y,te.z)}A.push(X,X+1,X+2,X,X+2,X+3)}return _(T,A,E,y,b)}function _(x,w,T,A,E){let b=new bt;b.setIndex(w);for(let[y,M,C]of[["position",x,3],["uv",T,2],["normal",A,3],["color",E,3]])M.length&&b.setAttribute(y,new ot(M,C));return A.length||b.computeVertexNormals(),b}function m(){let x=[],w=[];function T(E,b,y,M){let C=b.clone().sub(E).normalize(),I=C.clone().cross(new k(1,0,0)).normalize(),P=C.clone().cross(I),L=x.length/3;for(let[D,B]of[[E,y],[b,M]])for(let U=0;U<5;U++){let O=U*r*.4,V=D.clone().addScaledVector(I,a(O)*B).addScaledVector(P,o(O)*B);x.push(...V.toArray())}for(let D=0;D<5;D++){let B=L+D,U=L+(D+1)%5;w.push(B,U,B+5,U,U+5,B+5)}}let A=k;T(new A(0,-.04,0),new A(.011,.37,0),.024,.014),T(new A(.011,.37,0),new A(-.038,.84,.012),.014,.004);for(let E=0;E<(t?5:9);E++){let b=E*2.4,y=.273+.033*E,M=new A(.006,y,0),C=new A(a(b)*.128,y+.155,o(b)*.128);T(M,C,.01,.005);for(let I of[-1,1])T(C,new A(.254*a(b+.32*I),y+.274,.254*o(b+.32*I)),.006,.0019)}return _(x,w,[],[],[])}function h(){let x=[],w=[],T=[];for(let A=0;A<(t?9:24);A++){let E=i()*6.283,b=.36+i()*.65,y=a(E)*i()*.39,M=o(E)*i()*.39,C=x.length/3,I=o(E)*.034,P=-a(E)*.034;x.push(y-I,0,M-P,y+I,0,M+P,y+.16*a(E),b,M+.16*o(E)),T.push(.24,.31,.19,.29,.36,.25,1.24,1.09,.73),w.push(C,C+1,C+2)}return _(x,w,[],[],T)}let v=new rt({vertexColors:!0,roughness:.93,side:Ct});v.onBeforeCompile=x=>{x.uniforms.season25=e,x.fragmentShader=`uniform vec4 season25;
`+x.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.49,.251,.053),season25.z*.5);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.78,.82),season25.w*.89);`)};let S=p.clone();return S.defines={...S.defines,LOW32:""},S.onBeforeCompile=p.onBeforeCompile,S.customProgramCacheKey=()=>"shrub32",{shrub:[g(!1,!0),S],canopy:[g(!1),p],linden:[g(!0),p],branches:[m(),new rt({roughness:.91})],tuft:[h(),v]}}var $o=globalThis.maruAssets31["assets/Street25-8898dbf6bd79.glb"];function Jp(s,e){let t={},n=new mt,i=new Ce,r=new rt({roughness:.81}),o=new rt({roughness:.17,metalness:.3,envMapIntensity:1.75}),a=new rt({roughness:.1,metalness:.54,envMapIntensity:1.65}),c=15,l=new Ai().parseAsync($o.buffer.slice($o.byteOffset,$o.byteOffset+$o.byteLength),"").then(p=>{if(p.scene.traverse(g=>{if(!g.isMesh)return;let _=/^(Saloon|Crossover)/.test(g.name),m=new wt(g.geometry,_?g.name.endsWith("Glazing")?a:o:r,_?120:400);m.count=0,m.frustumCulled=!1,m.receiveShadow=!0,m.instanceMatrix.setUsage(Jn),t[g.name]=m,s.add(m)}),Object.keys(t).length!==c)throw Error("Street asset mismatch");return e(),c});l.catch(p=>console.warn("\uAC70\uB9AC \uC0C1\uC138 \uBAA8\uB378\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694.",p.message));function u(p,g,_,m,h,v,S,x,w,T=0){let A=t[p];!A||A.count>=A.instanceMatrix.count||(n.position.set(g,_,m),n.scale.set(v,S,x),n.rotation.set(0,h,T,"YXZ"),n.updateMatrix(),A.setMatrixAt(A.count,n.matrix),A.setColorAt(A.count++,i.set(w)))}function d(p,g,_,m,h,v,S,x){if(!t.Saloon)return!1;let w=v?"Crossover":"Saloon",T=m/4.7,A=h/1.87;for(let b of["","Roof","Glazing"])u(w+b,p,.017,g,_,T,.04,A,b==="Glazing"?2375244:S);let E=v?.081:.075;for(let b of[-1,1]){x(.131*m,E-.013,b*h*.525,.012,.006,.009,S),x(.131*m,E-.014,b*h*.49,.009,.003,.008,2304306),x(.037*m,E-.026,b*h*.452,m*.51,.002,.002,1647917),x(-.016,E-.01,b*h*.434,.004,.018,.004,1910570),x(0,.054,b*h*.49,m*.67,.0023,.002,10334130),x(.001,.029,b*h*.49,m*.53,.004,.004,2107952);for(let y of[-1,1])x(y*.037-.018,.051,b*h*.498,.009,.0019,.002,13027523),x(y*m*.474,.044,b*.027,.011,.006,.014,y<0?10359830:14412013)}if(x(-.36*m,E-.014,0,.006,.003,.022,11347236),x(.488*m,.036,0,.005,.009,.051,1515811),x(.502*m,.037,0,.002,.005,.019,15132375),v)for(let b of[-1,1])x(-.031,E+.001,b*.024,.071,.003,.003,2766908);return!0}function f(p,g,_,m,h,v,S,x,w,T,A=!1){if(!t.Coat)return!1;let E=h/1.82,b=Math.cos(m),y=-Math.sin(m),M=[13671027,11302741,14858130,12288605][x%4],C=[2173495,4736068,3426145,6185053,7758677][x%5],I=[2235418,3155496,3812126,6312519][x%4],P=A?0:.91,L=A?-.08:T?-.095:-.035,D=(B,U,O,V,X,W=0,Q=1)=>u(B,p+E*(b*U-y*V),_+E*O,g+E*(y*U+b*V),m,E,E,E*Q,X,W);D("Coat",0,P,0,S,L,.95+.05*(x%3)),D("Head",-L*.53,P+.54,0,M,-L*.35),D("Hair",-L*.53,P+.54,0,I,-L*.35);for(let B of[-1,1]){let U=B*v,O=A?1.5:.49*U,V=A?.015:O-(T?.73:.5)*Math.max(0,-B*w)-.049,X=.417*Math.sin(O),W=P-.417*Math.cos(O);D("Thigh",0,P,.087*B,C,O),D("Calf",X,W,.087*B,C,V),D("Shoe",X+.408*Math.sin(V),W-.408*Math.cos(V),.087*B,x%3?2303528:15196370,A?0:Math.min(0,V)*.46);let Q=A?.16:-.41*U-.05,Z=Q+(A?1.23:T?1.04:.35),te=-L*.51,H=P+.518,G=te+.292*Math.sin(Q),j=H-.292*Math.cos(Q);D("Sleeve",te,H,.196*B,S,Q),D("Forearm",G,j,.196*B,S,Z),D("Hand",G+.258*Math.sin(Z),j-.258*Math.cos(Z),.196*B,M,Z)}return!0}return{vehicle:d,person:f,loaded:l,begin(){for(let p of Object.values(t))p.count=0},end(){for(let p of Object.values(t))p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}}var Qo=globalThis.maruAssets31["assets/Haesol26-5785894f60cc.glb"];function $p({style:s,palette:e,shape:t,shadow:n,tree:i,heightMap:r,key:o,mobile:a,sign:c,ready:l}){let u=new Map,d={};for(let[m,h]of Object.entries({Glass:e.glass,Wall:e.stone,Brick:e.brick,Deck:e.deck})){let v=h.clone();v.vertexColors=!0,v.onBeforeCompile=h.onBeforeCompile,v.customProgramCacheKey=()=>h.customProgramCacheKey()+"-26",d[m]=v}let f=new Ai().parseAsync(Qo.buffer.slice(Qo.byteOffset,Qo.byteOffset+Qo.byteLength),"").then(({scene:m})=>{let h={};if(m.traverse(v=>{var T;if(!v.isMesh)return;let S=/^(Maru|Pier|Corner|Villa)(Glass|Wall|Brick|Deck)$/.exec(v.name);if(!S||!v.geometry.attributes.color)throw Error("Unexpected building mesh "+v.name);let x=h[T=S[1]]??(h[T]=[]),w=v.geometry;w.computeBoundingBox(),w.attributes.uv||w.setAttribute("uv",new Tt(new Float32Array(w.attributes.position.count*2),2)),x.push([v.name,w,d[S[2]],w.boundingBox.max.y])}),Object.keys(h).length!==4||Object.values(h).flat().length!==14)throw Error("Incomplete building library");for(let[v,S]of Object.entries(h)){u.set(v,S);for(let[x,w,T]of S)if(x.endsWith("Glass")){let A=T.clone(),E=["Maru","Pier","Villa","Corner"].indexOf(v);A.onBeforeCompile=b=>{b.defines={...b.defines,FAMILY27:E},T.onBeforeCompile(b)},A.customProgramCacheKey=()=>T.customProgramCacheKey()+"-facade-"+E,s[x]=[w,A]}else s[x]=[w,T]}return l(),14});f.catch(m=>console.warn("\uD574\uC194\uB9CC \uAC74\uBB3C\uC744 \uAE30\uC874 \uBAA8\uB378\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",m.message));let{hash:p}=City,g=[16710905,15331574,15983316,16378854,14870501,15988203];function _(m,h,v){let{t:S,x,y:w,l:T,v:A}=m;if(!u.size||!["home","shop"].includes(S))return!1;let E=p(x,w,653),b=p(x,w,420),y;if(S==="home"?T>1||A===3?y=b>.21||T===3?"Maru":null:(A===1||A===4||A===7||E>.73)&&(y="Villa"):T>=2?y="Pier":(A%2===0||E>.59)&&(y="Corner"),!y||Math.abs(x)+Math.abs(w)>(a?13:22)&&E>.25)return!1;let M=[[0,1],[1,0],[0,-1],[-1,0]],C=M.findIndex(([G,j])=>v[o(x+G,w+j)]?.t==="road");C<0&&(C=M.findIndex(([G,j])=>v[o(x+2*G,w+2*j)]?.t==="road"));let I=Math.max(C,0)*Math.PI/2,P=Math.cos(I),L=Math.sin(I),D=(G,j)=>[x+G*P+j*L,w+j*P-G*L],B=(G,j,ue,fe,Ie,Ye,F,he)=>{let[me,ae]=D(j,fe);t(G,me,ue,ae,Ie,Ye,F,he,0,I)},U=y==="Maru"||y==="Pier",O=S==="shop",V=y==="Maru"?T===3?1.275:T===1?.76:.804+.438*E:y==="Pier"?T===3?1.22:.643+.491*E:.922+.19*E,X=(.912+.105*b)/25,W=(.901+p(x,w,55)*.112)/25,Q=V/25,Z=.036,te=0;for(let[G,j,ue,fe]of u.get(y)){let Ie=G.endsWith("Glass")?E<.42?12836326:16775660:g[(A+Math.abs(x+3*w))%g.length];B(G,0,Z,0,X,Q,W,Ie),te=Math.max(te,fe*Q+Z)}r.set(o(x,w),te),B("slab",0,.013,0,.995,.045,.995,O?11709861:12565680),n(x,w,1.22,1.08,.037);let H=8+Math.abs(x+w*3)%8;if(y==="Corner"){let[G,j]=D(1.95*X,6.941*W);c((Math.abs(x-w)+A)%8,G,Z+3.46*Q,j,11.9*X,1.03*Q,I)}else if(y==="Maru"){let[G,j]=D(0,6.27*W);B("box",0,Z+39.51*Q,5.5*W,6*X,1.47*Q,1.48*W,2373961),c(H,G,Z+39.51*Q,j,5.84*X,1.28*Q,I);for(let ue of[-1,1]){let[fe,Ie]=D(ue*10.089*X,-1.9*W);c(17+H-8,fe,Z+32.85*Q,Ie,3.38*W,3.45*Q,I+ue*Math.PI/2)}}if(h>0&&y==="Maru")for(let G=-2;G<=2;G++)B("glass",G*.109,Z+43.1*Q,.089,.105,.013,.093,2506581);for(let G of[-1,1]){let j=G*.389,[ue,fe]=D(j,.401),Ie=(O?.204:.296)+p(x,w,88+G)*.183;if(B("box",j,.047,.401,.129,.025,.115,6846035),i(ue,fe,Ie,.049),y==="Maru"){B("box",G*.23,.049,.319,.248,.019,.067,6714949);for(let Ye=0;Ye<4;Ye++)B("shrub",G*(.13+.059*Ye),.08,.32,.09,.08,.09,7902554)}}if(!O){for(let G=-1;G<=1;G++)B("slab",G*.049,.038,.386,.047,.005,.211,14933713);if(!U&&!a)for(let G of[-1,1]){let j=G*.21;for(let fe of[-1,1])B("box",j+fe*.071,.039,.167,.004,.004,.214,13880246);if(p(x,w,G+390)>.79)continue;let ue=[14935264,4478049,9345438,2172722,13222577][(A+G+5)%5];B("box",j,.064,.172,.082,.034,.191,ue),B("box",j,.088,.165,.073,.024,.107,2438203),B("box",j,.103,.163,.071,.006,.081,ue);for(let fe of[-1,1])for(let Ie of[-1,1])B("box",j+fe*.037,.051,.17+Ie*.057,.015,.026,.031,1645602)}}return!0}return{loaded:f,place:_}}var{sin:Ph,cos:Uv,floor:Qp,abs:em,max:ea,min:cl}=Math;function qr(s){return s*s*(3-2*s)}function Ei(s,e){let t=Qp(s),n=Qp(e),i=qr(s-t),r=qr(e-n),o=City.hash;return(o(t,n,82)*(1-i)+o(t+1,n,82)*i)*(1-r)+(o(t,n+1,82)*(1-i)+o(t+1,n+1,82)*i)*r}function Lh(s,e){let t=ea(em(s),em(e)),n=21.43+Ph(.43*s+.38*e)*.77+1.33*(Ei(s*.25,e*.32)-.5);if(t<=19.6)return-.68;let i=qr(cl(1,ea(0,(t-19.6)/(n-19.6))));if(t<23.85)return-.68+i*.703;let r=t+.71*Ph(.39*s-.62*e)+1.8*(Ei(s*.158,e*.14)-.5),o=qr(cl(1,ea(0,(t-23.85)/4.3))),a=qr(cl(1,ea(0,(r-23.7)/5.5))),c=qr(cl(1,ea(0,(r-31)/11))),l=s*.087+1.13*Ei(e*.079,s*.051),u=e*.087+1.31*Ei(s*.06,e*.1),d=Ei(l,u),f=Ei(l*2.46+3.85,u*2.46+1.27),p=Ei(l*5.77,u*5.77)*.39+Ei(l*13.53,u*13.53)*.15,g=(.41+d*2.33+f*.77)*a*(1-c*.87),_=(1.32+Ei(s*.068-7,e*.072)*4.13+3.72*d+1.41*f)*c;return-.68+i*.703+o*(g+_+p)}function tm(s,e,t,n,i){let r=new rt({roughness:.73,metalness:.06});r.onBeforeCompile=o=>{o.uniforms.time26=n.evening,o.uniforms.city27=n.facade,o.vertexShader=`varying vec3 farPos26;varying vec3 lot27;varying vec2 repeats27;varying vec2 farUV27;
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
    `)},e.farBuilding=[t,r];for(let o=0;o<3;o++){let a=o*Math.PI*.5,c=Uv(a),l=Ph(a);for(let u=-19;u<=19;u++){let d=Ei(u*.19,o*4.57);if(!(d<.235))for(let f=0;f<(i?2:3);f++){let p=City.hash(u,o*5+f,81),g=City.hash(u,o*5+f,37),_=u*1.04+f*.34,m=22.71+f*.867+.14*p,h=_*c-m*l,v=-_*l-m*c,S=Lh(h,v);if(S>.66||S<0||p<.153)continue;let x=.34+(.35+p*(f===0?1.38:2.98))*d,w=[14473939,15922163,14015197,13746094][u+20+f&3],T=.64+g*.327,A=a+(g-.5)*.26;s("farBuilding",h,S+x*.5-.09,v,T,x+.18,.44+g*.136,w,0,A),s("box",h,S+x+.015,v,T+.016,.036,.471+g*.136,8753035,0,A),s("box",h+.099*c,S+x+.074,v-.099*l,.32,.119,.256,11907753,0,A),g>.37&&s("box",h-.22*c,S+x*.5,v+.22*l,.105,x+.08,.596,12040630,0,A)}}}}function nm(s,e){if(!s.houses.length)return[];let{dist:t}=City,n=(r,o)=>o.reduce((a,c)=>!a||t(r,c)<t(r,a)?c:a,null),i=[...s.houses].sort((r,o)=>t(r,{x:2,y:1})-t(o,{x:2,y:1}));return["\uC724\uC2AC","\uBBFC\uC7AC","\uC11C\uC740"].map((r,o)=>{let a=i[o%i.length],c=n(a,s.shops),l=n(a,s.parks),u=n(a,[s.shops,s.factories,s.schools][o]),d=["\uC0AC\uC9C4\uAC00","\uC815\uBE44\uC0AC","\uD559\uC0DD"][o],f=a,p="\uC9D1\uC5D0\uC11C \uC26C\uB294 \uC911";return e>=6&&e<9?(p=o===2?"\uB4F1\uAD50 \uC900\uBE44":"\uCD9C\uADFC \uC900\uBE44",e>7.5&&u&&(f=u,p=o===2?"\uB4F1\uAD63\uAE38":"\uCD9C\uADFC\uAE38")):e>=9&&e<17?e>=11&&e<14?o===1&&l?(f=l,p="\uACF5\uC6D0\uC5D0\uC11C \uB3C4\uC2DC\uB77D"):o===2?(f=u||a,p=u?"\uD559\uAD50\uC5D0\uC11C \uAE09\uC2DD":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):(f=c||a,p=c?"\uB2E8\uACE8 \uAC00\uAC8C\uC5D0\uC11C \uC810\uC2EC":"\uC9D1\uC5D0\uC11C \uC810\uC2EC"):u?(f=u,p=["\uACE8\uBAA9 \uC0AC\uC9C4 \uCD2C\uC601","\uC7A5\uBE44 \uC810\uAC80","\uC624\uD6C4 \uC218\uC5C5"][o],o===2&&e<11&&(p="\uC624\uC804 \uC218\uC5C5")):p=o===2?"\uC9D1\uC5D0\uC11C \uACF5\uBD80":"\uC9D1\uC5D0\uC11C \uC791\uC5C5":e>=17&&e<20?(f=e<18.5&&c?c:a,p=f===c?"\uC800\uB141 \uC7A5\uBCF4\uAE30":"\uC9D1\uC73C\uB85C \uB3CC\uC544\uAC00\uB294 \uAE38"):e>=20&&e<23&&l?(p=["\uC57C\uACBD \uCD2C\uC601","\uACF5\uC6D0 \uB2EC\uB9AC\uAE30","\uC800\uB141 \uC0B0\uCC45"][o],f=l):(e>=23||e<6)&&(p="\uCDE8\uCE68 \uC911"),{name:r,job:d,task:p,place:f}})}function im(s){let e=["\uD30C\uB3C4\uCEE4\uD53C","\uD574\uC194\uC11C\uC810","\uC740\uD558\uBD84\uC2DD","\uB9C8\uB8E8\uC57D\uAD6D","\uD574\uC194\uC0AC\uC9C4\uAD00","\uBC14\uB2E4\uC2DD\uB2F9","\uB2EC\uBE5B\uC81C\uACFC","\uBB3C\uACB0\uC0C1\uD68C"],t=["#69412e","#204c56","#9b3420","#146653","#242c3d","#1d476a","#9b602b","#22423f"],n=document.createElement("canvas");n.width=1024,n.height=3072;let i=n.getContext("2d");i.textAlign="center",i.textBaseline="middle";for(let f=0;f<=24;f++){let p=f*114;if(f<16&&(i.fillStyle=f<8?t[f]:"#213648",i.fillRect(0,p,1024,110),i.fillStyle=f<8?"#ffc986":"#77ccb8",i.fillRect(16,p+8,6,94),i.fillRect(1002,p+8,6,94)),i.fillStyle="#fff7e9",i.font='bold 80px "Apple SD Gothic Neo","Malgun Gothic",sans-serif',f<8){let g=Array.from(e[f]);g.forEach((_,m)=>i.fillText(_,512+(m-(g.length-1)/2)*132,p+60))}else f<16?i.fillText("\uD574\uC194  "+(93+f)+"\uB3D9",512,p+60):f===16?i.fillText("30",512,p+56):(i.fillStyle="#273f50",i.font='bold 66px "Apple SD Gothic Neo",sans-serif',i.fillText(String(84+f),512,p+56))}let r=new Sn(n);r.colorSpace=Et,r.anisotropy=4;let o=new ut(new bt,new yt({map:r,alphaTest:.45,toneMapped:!1}));s.add(o);let a=[],c=[],l=[];function u(f,p,g,_,m,h,v,S=!1){let x=a.length/3,w=Math.cos(v),T=Math.sin(v);for(let[A,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(p+A*m*w/2-(S?E*h*T/2:0),g+(S?0:E*h/2),_-A*m*T/2-(S?E*h*w/2:0)),c.push(.5+A*(f>=17?.08:S?.063:.498),1-(f*114+55-52*E)/n.height);l.push(x,x+1,x+2,x,x+2,x+3)}function d(){o.geometry.dispose(),o.geometry=new bt,o.geometry.setAttribute("position",new ot(a,3)),o.geometry.setAttribute("uv",new ot(c,2)),o.geometry.setIndex(l.slice()),o.visible=l.length>0,a.length=c.length=l.length=0}return{sign:u,flush:d}}window.makeHarbor=(s=0)=>{let{key:e,land:t,hash:n,clamp:i,dirs:r}=City,{sin:o,cos:a,PI:c,round:l,floor:u}=Math,d=document.getElementById("world"),f=matchMedia("(pointer:coarse)").matches||innerWidth<800,p=s||(f?1:innerWidth>=1200&&globalThis.navigator?.hardwareConcurrency>=8?3:2),g=p===1,_=new $c({canvas:d,antialias:!0,powerPreference:g?"low-power":"high-performance",alpha:!1}),m=1,h=0,v=0,S=0,x=performance.now();function w(K){let ce=K-S;S=K,!(ce<=0||ce>240||K-x<9e3)&&(v++,ce>(g?46:41)&&h++,!(v<90)&&(h>54&&m>.73&&(m=Math.max(.72,m*.88),T(),_.setSize(innerWidth,innerHeight,!1),de.camera=!0),v=h=0))}function T(){let K=[0,98e4,26e5,41e5][p];_.setPixelRatio(Math.min(devicePixelRatio,[0,1.2,1.72,2][p],Math.sqrt(K/(innerWidth*innerHeight)))*m)}T(),_.shadowMap.enabled=!0,_.shadowMap.type=ic,_.toneMapping=hc,_.toneMappingExposure=.98;let A=jp(_,p),E=1;_.shadowMap.autoUpdate=!1,d.style.imageRendering="auto";let b=new Ds,y=new zt(38,1,.065,185),M=k;y.layers.enable(1);let C=new Uo,I=new mn(new M(0,1,0),0),P=new M,L=.5,D=.69,B=12,U=12,O=1,V=!1,X=!1,W=!0,Q=new kt,Z=new kt,te=new kt;b.add(Q,Z,te);let H=new vo(11847631,.0205);b.fog=H,b.background=H.color;let G=new ds(16772051,3.14),j=new Ro(13493242,9207662,1.06),ue=new ds(12048639,.25);ue.position.set(7,3,-8),G.castShadow=!0,G.shadow.mapSize.setScalar(Math.min(_.capabilities.maxTextureSize,[0,1536,3072,4096][p]));let fe=[0,10,13,15][p];Object.assign(G.shadow.camera,{left:-fe,right:fe,top:fe,bottom:-fe,near:1,far:55}),G.shadow.bias=-78e-6,G.shadow.normalBias=.0024,G.shadow.radius=2.25,b.add(j,G,G.target,ue);let Ie={value:new pt},Ye=Vp(Ie),F=im(b);Wp(b);let he=new Mn,me=new Xt(.5,.5,1,12),ae=Gp(g),ee=new Bs(.5,1,16),Ae={value:new Xe(0,.029)},ie=Ye.stone,ge=Ye.glass,Le=Hp(Ae,Ie),Ge=[8360538,6916178,10333033,5797710,6654307,11713652,9084505,10200422],z=new Ce,R=new mt,q={box:[he,ie],glass:[he,ge],rock:[ae,Ye.rock],pine:[ee,ie],pole:[me,ie],brick:[he,Ye.brick],slab:[he,Ye.pavement],roof:[he,Ye.roof],asphalt:[he,Ye.asphalt],lamp:[he,new yt({color:16768670})],...Le,...Kp(Ae,Ie,g),earthy:[he,Ye.turf],disc:[new Xt(.5,.5,1,g?20:36),ie],drum:[new Xt(.5,.5,1,g?20:36),ge],rail:[new Xt(.5,.5,1,g?20:36,1,!0),ie],ring:[new Xt(.5,.5,1,36,1,!0),new yt({color:16768670})]};q.ring[1]=q.lamp[1];let ne=q.lamp[1],de={camera:!0},le={},Ze=1;function re(){return Ze=Math.imul(Ze,1664525)+1013904223>>>0,Ze/4294967296}function Ue(K,ce,Ee,ke,Se,Pe,we,ve,Ke=0,Te=0,xe=0){(le[K]??(le[K]=[])).push([ce,Ee,ke,Se,Pe,we,ve,Ke,Te,xe])}function je(K,ce,Ee,ke,Se,Pe,we,ve=0){Ue("box",K,ce,Ee,ke,Se,Pe,we,0,ve)}function ye(K,ce,Ee,ke,Se,Pe){Ue("pole",K,ce,Ee,ke,Se,ke,Pe)}function Oe(K,ce=!0){for(let[Ee,ke]of Object.entries(le)){let[Se,Pe]=q[Ee],we=ke.length*(Se.index?Se.index.count:Se.attributes.position.count)/3,ve=new Map;if(we>14e3)for(let Ke of ke){let Te=u((Ke[0]+60)/(ce?9:24))+","+u((Ke[2]+60)/(ce?9:24)),xe=ve.get(Te);xe||ve.set(Te,xe=[]),xe.push(Ke)}else ve.set("all",ke);for(let Ke of ve.values()){let Te=new wt(Se,Pe,Ke.length);/^(Villa|Maru|Corner|Pier)/.test(Ee)&&(Te.name=Ee),Te.castShadow=ce&&!["ao","lamp","tuft"].includes(Ee),Te.receiveShadow=Ee!=="ao",Te.frustumCulled=ve.size>1,(Ee==="tuft"||Ee==="ao"||Ee==="shrub")&&Te.layers.set(1),Ee==="ao"&&(Te.renderOrder=-2),Ke.forEach(([xe,Be,et,$e,ct,tn,jt,Ft,vn,Kr],pi)=>{R.position.set(xe,Be,et),R.rotation.set(Ft,vn,Kr),R.scale.set($e,ct,tn),R.updateMatrix(),Te.setMatrixAt(pi,R.matrix),Te.setColorAt(pi,z.set(jt))}),Te.frustumCulled&&(Te.computeBoundingSphere(),Te.boundingSphere.radius+=.2),K.add(Te)}}le={}}function nt(K,ce,Ee,ke=Ee,Se=.004){Ue("ao",K,Se,ce,Ee,ke,1,16777215,-c/2)}function qe(K,ce,Ee=.5,ke=0,Se=!0){let Pe=re(),we=Pe<.31,ve=re()*c,Ke=we?"fir":Pe>.7?"elm":"oak",Te=we?[4612686,4481870,5072472,5928267][u(re()*4)]:Ge[u(re()*8)],xe=(we?.55+re()*.17:.71+re()*.36)*Ee,Be=.82+.44*n(u(K*43),u(ce*36),410);if(Se&&!we&&Ee>.2&&Math.abs(K)+Math.abs(ce)<(g?8:15)){let $e=ke===0?.022:ke,ct=xe*Be*(ke===0?.78:1.05);Ue("branches",K,$e,ce,ct,Ee,ct,5982523,0,ve),Ue(Ke==="elm"?"canopy":"linden",K,$e,ce,ct,Ee,ct,Te,0,ve),nt(K,ce,ct*1.32,ct*1.21,ke===0?.041:Math.max(.002,ke+.003));return}if(Se){ye(K,ke+Ee*.24,ce,Ee*.036,Ee*.48,6311993);let $e=ke===0;nt(K,ce,xe*1.36,xe*1.26,$e?.041:.003)}let et=Se?g?3:4:2;for(let $e=0;$e<et;$e++){let ct=ve+$e*c/et;Ue(Ke,K,ke+Ee*.53,ce,xe*(.93+re()*.14),Ee*1.06,1,Te,$e%2?.081:-.081,ct,0)}Se&&!we&&(Ue(Ke,K,ke+Ee*.71,ce,xe*.79,xe*.71,1,Te,-c*.5+.16,ve,0),g||Ue(Ke,K,ke+Ee*.55,ce,xe*.73,xe*.58,1,Te,-c*.5+.42,ve+1.7,0))}let Fe=Ye.earth,lt=(K,ce)=>K>4.71&&K<6.38&&Math.abs(ce-3)<.73;function Y(K,ce){let Ee=u(K),ke=u(ce),Se=K-Ee,Pe=ce-ke,we=(ve,Ke)=>+t(ve,Ke);return(we(Ee,ke)*(1-Se)+we(Ee+1,ke)*Se)*(1-Pe)+(we(Ee,ke+1)*(1-Se)+we(Ee+1,ke+1)*Se)*Pe}function be(K,ce){let Ee=Y(K,ce),ke=o(17*K+ce*5)*a(12*ce-K*3);return Math.max(Math.abs(K),Math.abs(ce))>19.6?Lh(K,ce):Ee>.6?-.014+(1-Ee)*.02:-.02+(.6-Ee)*(-.96+ke*.25)}function De(){let K=new Vt(96,96,g?248:412,g?248:412);K.rotateX(-c/2);let ce=K.attributes.position,Ee=[],ke=new Ce;for(let Pe=0;Pe<ce.count;Pe++){let we=ce.getX(Pe),ve=ce.getZ(Pe),Ke=be(we,ve);ce.setY(Pe,Ke);let Te=Y(we,ve);ke.set(Ke>.1?Ke>3.6?5465962:2705474:Te>.68?8556884:Te>.39?11312769:4292480);let xe=.91+.11*re()+.12*o(we*2)*a(ve*3)+.07*o(we*1.34+ve*.88);ke.multiplyScalar(xe),Ee.push(ke.r,ke.g,ke.b)}K.setAttribute("color",new ot(Ee,3)),K.computeVertexNormals();let Se=new ut(K,Fe);Se.receiveShadow=!0,Q.add(Se);for(let Pe=0;Pe<(g?3300:6800);Pe++){let we=(re()-.5)*71,ve=(re()-.5)*71,Ke=be(we,ve);if(Ke>.38&&re()<.78){let Te=.184+re()*.204,xe=g?2:4;for(let Be=0;Be<xe;Be++){let et=we+.306*o(Be*2.41)*re(),$e=ve+.315*a(Be*2.41)*re(),ct=be(et,$e),tn=Te*(.65+.61*re());Ue(re()>.54?"fir":"elm",et,ct+.198*tn,$e,tn*.94,tn*.921,1,[5006409,6718297,6322002,6783313][u(re()*4)],0,re()*c)}}else if(Ke<-.1&&Ke>-.28){if(lt(we,ve))continue;let Te=re()*.18+.036;Ue("rock",we,Ke+.05,ve,Te,Te*.83,Te*.93,re()<.5?7041382:9209457,re(),re(),re())}}for(let Pe=-15;Pe<17;Pe++)for(let we=-14;we<=14;we++)if(t(Pe,we)){for(let[ve,Ke]of r)if(!t(Pe+ve,we+Ke))for(let Te=0;Te<16;Te++){let xe=re()-.5,Be=.5+re()*.34,et=Pe+ve*Be+Ke*xe,$e=we+Ke*Be-ve*xe,ct=.033+re()**1.67*.201,tn=be(et,$e);lt(et,$e)||tn<-.44||et>1.9&&et<10.7&&Math.abs($e+1)<.67||Ue("rock",et,Math.max(tn,-.215),$e,ct*1.85,ct*.89,ct*1.5,[6446415,10789005,9079934,4413015][Te%4],re(),re(),re())}}tm(Ue,q,he,Ye,g),Oe(Q,!1)}De();let We=new bt,_e=g?1050:3400,pe=new Float32Array(_e*6);for(let K=0;K<_e;K++){let ce=(re()-.5)*18,Ee=re()*7,ke=(re()-.5)*18;pe.set([ce,Ee,ke,ce+.026,Ee-.113,ke+.009],6*K)}We.setAttribute("position",new Tt(pe,3));let ze=new Ns(We,new us({color:13625582,transparent:!0,opacity:.29,depthWrite:!1}));ze.frustumCulled=!1,ze.visible=!1,b.add(ze);function at(K){Zr=K,Rt(K)}function Rt(K){ze.visible=K,Ye.wet.value=K?1:0,Ye.asphalt.roughness=K?.22:.93,Ye.pavement.roughness=K?.39:.85,W=!0}let Mt=Xp({mobile:g,coast:Y,grain:Ye.grain});b.add(Mt.mesh);let ei=new Ai;function Dn(K,ce,Ee,ke=1){let Se=new kt;return Se.position.set(ce,.025,Ee),b.add(Se),Se.scale.setScalar(ke),ei.parse(K.buffer.slice(K.byteOffset,K.byteOffset+K.byteLength),"",Pe=>{Pe.scene.traverse(we=>{if(we.isMesh){we.castShadow=we.receiveShadow=!0;let ve=we.material.color.getHex();if([2705497,4355720,2705752].includes(ve)||/294859|427688/.test(we.material.name)){let Ke=we.material.color.clone();we.material=ge.clone(),we.material.color.copy(Ke),we.material.onBeforeCompile=ge.onBeforeCompile,we.material.customProgramCacheKey=()=>"glass-landmark"}else{let Ke=we.material.color.clone();we.material=ie.clone(),we.material.color.copy(Ke),we.material.onBeforeCompile=ie.onBeforeCompile,we.material.customProgramCacheKey=()=>"cast-structure"}}}),Se.add(Pe.scene),W=!0},Pe=>console.error("Model failed",Pe)),Se}Dn(qp,0,0,1.15);let Yr=Dn(Yp,5.5,-1),ti=new yt({color:16768673});for(let K of[-1,1]){let ce=new fi(Array.from({length:57},(Ee,ke)=>{let Se=ke/56;return new M(6*Se-3,.052+5.04*Se*(1-Se),K*(.424-.066*o(c*Se)))}));Yr.add(new ut(new zs(ce,56,.009,5,!1),ti))}let Ki=new ut(new Xt(.086,.086,.134,16),new yt({color:16765840}));Ki.position.set(7,1.485,-5),b.add(Ki);let Un=new Map,{garden:ta,road:Qs,building:na,wharf:er}=Up({shape:Ue,block:je,pole:ye,shadow:nt,tree:qe,rnd:re,heightMap:Un,key:e}),tr=[],_s="",An,nr="",ir=[],sr=Tp({scene:b,boxG:he,mobile:g,grain:Ye.grain}),ia=null,Zr=!1,N=Jp(b,()=>W=!0),J=Ep(n,g),se=Cp({scene:b,boxG:he,mobile:g,solid:ie,streets25:N}),oe=Ap({scene:b,sun:G,sky:j,bounce:ue,fog:H,palette:Ye,lamps:ne,grain:Ye.grain,mobile:g}),$=Rp({shape:Ue,block:je,pole:ye,shadow:nt,tree:qe,heightMap:Un,key:e,mobile:g,sign:F.sign}),Me=$p({style:q,palette:Ye,shape:Ue,shadow:nt,tree:qe,heightMap:Un,key:e,mobile:g,sign:F.sign,ready(){_s="",An&&tt&&ll(An,tt,Wn)}}),Re=Zp(y,P,J,sr.target),Ve=null,He=null,st=Jd(b).then(K=>pp(b,K,g)).then(K=>(He=K,Ye.applyScans(K.maps),_s="",W=!0,An&&tt&&ll(An,tt,Wn),!0)).catch(K=>(console.warn("\uC2E4\uC0AC \uC7AC\uC9C8\uC744 \uC77D\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uAC74\uBB3C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",K),!1)),tt,Je=-1,ft=null,At=0,Nt=new Gr(1,1,1,1,.16),It=Nt.clone(),St=It.getAttribute("position");for(let K=0;K<St.count;K++){let ce=St.getY(K)+.5;St.setX(K,St.getX(K)*(1-.29*ce)-.056*ce),St.setZ(K,St.getZ(K)*(1-.139*ce))}It.computeVertexNormals();let Qe=new rt({roughness:.35,metalness:.24}),Bt=new rt({roughness:.18,metalness:.26}),xt=new wt(Nt,Qe,120),Qt=new wt(It,Bt,120),rn=new wt(he,Qe,1200),Zt=new wt(me,Qe,480);b.add(rn,Zt),rn.frustumCulled=Zt.frustumCulled=!1,b.add(xt,Qt),xt.frustumCulled=Qt.frustumCulled=!1;let vs=new rt({color:1514269,roughness:.82}),Dt=new wt(me,vs,480),on=new wt(he,new yt,480),fn=new wt(Nt,Qe,120);for(let K of[Dt,on,fn])K.frustumCulled=!1,b.add(K);let en=[15658730,1909030,11120563,16119022,5989226,2375775,14277593,9185826,3422526,13223354,3103324,12159804],qt=new wt(q.ao[0],q.ao[1],120);qt.frustumCulled=!1,b.add(qt);let ni=new wt(he,Qe,4560);ni.frustumCulled=!1,b.add(ni);function Ci(K,ce,Ee){let ke=ce.hour>=6&&ce.hour<9||ce.hour>=17&&ce.hour<20;N.begin(),J.step(K,(ke?.82:1)*(ze.visible?.89:1)),se.update(J,ce,ze.visible,P,Ee,An,y.position);let Se=0,Pe=0;ti.visible=Ki.visible=ce.lamps>.04,ti.color.set(10081791).multiplyScalar(ce.lamps*1.56),Ki.material.color.set(16764541).multiplyScalar(ce.lamps*(1.8+Math.pow(Math.max(0,a(Ee*1.5)),12)*5));let we=0;for(let ve of J.cars){let Nn=function(Ot,si,bs,Ms,$r,_m,vm,ym,Bh,bm=!1){R.position.set(Ke+bs*xe-$r*Be,Ms,Te+bs*Be+$r*xe),R.rotation.set(0,-Math.atan2(Be,xe),0),bm&&R.rotateX(c/2),R.scale.set(_m,vm,ym),R.updateMatrix(),Ot.setMatrixAt(si,R.matrix),Bh!=null&&Ot.setColorAt(si,z.set(Bh))},[Ke,Te,xe,Be]=rl(ve),et=-Math.atan2(Be,xe),$e=Math.hypot(xe,Be)||1;xe/=$e,Be/=$e;let ct=!ve.bus&&we%7===2,tn=!ve.bus&&we%7===4,jt=!ve.bus&&!ct&&(we%3===1||tn),Ft=ve.bus?.318:jt?.207:.188,vn=ve.bus?.096:jt?.089:.081,Kr=ve.bus?.084:jt?.047:.037,pi=.044+Kr/2,$i=ve.bus?Wn>=2?1150875:2455205:en[we%en.length];ct&&($i=16162861),tn&&($i=15132900),R.position.set(Ke,.0183,Te),R.rotation.set(-c/2,0,et,"XYZ"),R.scale.set(Ft*1.39,vn*1.72,1),R.updateMatrix(),qt.setMatrixAt(we,R.matrix),se.headlamp(Ke,Te,xe,Be,et,Ft,ve.brake);let Xn=(...Ot)=>Nn(ni,Se++,...Ot),qn=!tn&&!ve.bus&&N.vehicle(Ke,Te,et,Ft,vn,jt,$i,Xn);qn||Nn(xt,Pe,0,pi-.012,0,Ft,Kr,vn,$i);let Ii=pi+Kr*.5-.012,Jr=ve.bus?.041:.029;if(qn||Nn(Qt,Pe,-.007,Ii+Jr*.37,0,Ft*(ve.bus?.997:jt?.804:.704),Jr,vn*.951,2637903),qn||Nn(fn,Pe++,-.013,Ii+Jr*.88,0,Ft*(ve.bus?.776:jt?.54:.452),.006,vn*.788,$i),ct)Xn(-.017,qn?.081:Ii+.033,0,.029,.006,.043,1581093),Xn(-.017,qn?.086:Ii+.04,0,.025,.009,.035,16768899);else if(tn){Xn(-.043,.109,0,.132,.094,.096,15263971),Xn(-.043,.107,0,.132,.012,.097,2316422),Xn(-.11,.112,0,.003,.077,.003,4544871);for(let Ot of[-1,1])Xn(-.11,.103,.026*Ot,.004,.059,.003,6779251)}else if(ve.bus){for(let Ot=0;Ot<5;Ot++)Xn(-.122+.051*Ot,Ii+.014,0,.006,.038,.092,1054752);Xn(-.051,Ii+.043,0,.078,.011,.061,13096151),Xn(.015,.077,0,.271,.014,.097,15328463)}else we%2===0&&(Xn(-Ft*.502,pi-.012,0,.006,.009,.026,7982305),Xn(-Ft*.44,Ii+.003,0,.021,.005,.068,$i));for(let Ot=0;Ot<2;Ot++){let si=Ot?1:-1;Nn(rn,we*10+Ot,si*(Ft*.5-.002),.042,0,.008,.01,vn*.86,2370353),Nn(rn,we*10+2+Ot,-.013,qn?.061:Ii+Jr*.33,si*vn*.437,.005,qn?.018:Jr*.91,.005,qn?2633778:$i),Nn(rn,we*10+4+Ot,Ft*.185,qn?.059:Ii+.003,si*(vn*.5+.003),.012,.006,.008,$i),Nn(rn,we*10+6+Ot,-Ft*.182,qn?.032:pi-.016,si*vn*.495,Ft*.38,.003,.002,3555400)}Nn(rn,we*10+8,Ft*.489,pi-.012,0,.008,.012,vn*.42,2369833),Nn(rn,we*10+9,-Ft*.499,pi-.012,0,.005,.009,.024,14802380);for(let Ot=0;Ot<4;Ot++){let si=Ot%2?1:-1,bs=Ot>1?1:-1,Ms=ve.bus?.019:jt?.0158:.0141,$r=.017+Ms;Nn(Dt,4*we+Ot,bs*Ft*.31,$r,si*vn*.474,Ms*2,.011,Ms*2,null,!0),Nn(Zt,4*we+Ot,bs*Ft*.31,$r,si*(vn*.474+.006),Ms*1.39,.002,Ms*1.39,9806505,!0),Nn(on,4*we+Ot,bs*Ft*.49,qn?.045:pi-.01,si*vn*.337,.008,qn?.004:.009,.017,bs===1?X?16772543:14475740:ve.brake?16722957:9442312)}we++}qt.count=we,qt.instanceMatrix.needsUpdate=!0,ni.count=Se,ni.instanceMatrix.needsUpdate=!0,ni.instanceColor&&(ni.instanceColor.needsUpdate=!0),se.finish(),N.end();for(let ve of[xt,Qt,fn,Dt,on,rn,Zt])ve.count=ve===rn?we*10:ve===Dt||ve===Zt||ve===on?we*4:Pe,ve.instanceMatrix.needsUpdate=!0,ve.instanceColor&&(ve.instanceColor.needsUpdate=!0)}let Dh=Ip(b,he,ie,Un),sm=Dp(b),{upgrade:rm,boulevard:om,tower:am}=Lp({shape:Ue,block:je,pole:ye,tree:qe,shadow:nt,heightMap:Un,key:e,mobile:g}),Wn=0,cm=new rt({color:15657693});function ll(K,ce,Ee=City.era(K)){Wn=Ee,An=K,tt=ce,sr.rebuild(K,ce),J.reset(ce),nr="";let ke=K.civic.line.join("|")+"-"+Wn+"-"+K.blank+JSON.stringify(ce.arr.map(Se=>[Se.x,Se.y,Se.t,City.tier(Se),Se.v,Se.build!=null]));if(ke!==_s){_s=ke;for(let Se of Z.children)Se.dispose?.();Z.clear(),te.clear(),Un.clear(),tr=[],ir=[],se.rebuild(ce),Yr.visible=!K.blank,Ve=He?mp(K):null,He?.attach(Ve);for(let Se=-19;Se<=19;Se++)for(let Pe=-18;Pe<=18;Pe++){let we=e(Se,Pe),ve=K.tiles[we],Ke=t(Se,Pe);if(Ze=u(n(Se,Pe,5)*1e9),!ve){if(!Ke)continue;let Te=r.some(([et,$e])=>K.tiles[e(Se+et,Pe+$e)]),xe=Math.abs(Se)<=6&&Math.abs(Pe)<=6,Be=u(Te?re()*3:(xe?1:3)+re()*4+o(Se*.97+Pe*2.17)*2.8);g&&Math.abs(Se)+Math.abs(Pe)>15&&(Be=Math.ceil(Be*.56));for(let et=0;et<Be;et++){let $e=Se+re()*.84-.42,ct=Pe+re()*.84-.42;qe($e,ct,(.395+re()*.487)*(Te?.78:1.01),-.05,Te||Math.abs(Se)+Math.abs(Pe)<14)}if(!g&&Math.abs(Se)+Math.abs(Pe)<14)for(let et=0;et<(Te?6:4);et++){let $e=Se+re()*.86-.43,ct=Pe+re()*.86-.43;qe($e,ct,.068+re()*.12,-.012,!1)}if(Math.abs(Se)+Math.abs(Pe)<(g?9:16))for(let et=0;et<(g?5:14);et++){let $e=Se+re()-.5,ct=Pe+re()-.5;if(Y($e,ct)<.79)continue;let tn=.036+.064*re();Ue("tuft",$e,-.018,ct,.136,tn,.136,Ge[u(re()*8)],0,re()*c)}!Te&&re()<.24&&!lt(Se,Pe)&&Ue("rock",Se,-.012,Pe,.271,.145,.22,9145981,re(),re(),0);continue}if(ve.build!=null){ce.conn.has(we)||ir.push([Se,Pe,1.26]);continue}if(ve.t==="road"){let Te=0;r.forEach(([Be,et],$e)=>{K.tiles[e(Se+Be,Pe+et)]?.t==="road"&&(Te+=1<<$e)});let xe=K.civic.line.includes(we);if(Qs(Se,Pe,Te,!Ke,xe),(Te===5||Te===10)&&Math.abs(Se+Pe)%3===1)for(let Be of[-1,1]){let et=Te===5?Be*c/2:Be===1?0:c;F.sign(16,Se+.12*a(et)+.149*o(et),.0187,Pe+.12*o(et)-.149*a(et),.106,.18,-et,!0)}if(!xe&&Ke&&(Te===5||Te===10))for(let Be=0;Be<(g?4:10);Be++){let et=Be%2===0?1:-1,$e=re()*.96-.48,ct=et*(.406+re()*.071);Ue("tuft",Se+(Te===5?$e:ct),.002,Pe+(Te===5?ct:$e),.092,.023+re()*.02,.09,Ge[u(re()*8)],0,re()*c)}xe?Sp(Se,Pe,!!(Te&2),Ue):om(Se,Pe,Te,Wn,!Ke)}else if(ve.t==="park"){ta(Se,Pe,ve.v);for(let Te=0;Te<(g?7:27);Te++){let xe=re()*.85-.425,Be=re()*.85-.425;Math.abs(Math.abs(xe)-Math.abs(Be))>.087&&xe*xe+Be*Be>.059&&Ue("tuft",Se+xe,.012,Pe+Be,.14,.026+re()*.044,.137,Ge[u(re()*8)],0,re()*c)}}else Ve&&(we===Ve.shop||we===Ve.home)?Un.set(we,we===Ve.shop?.5:1.78):City.district(ve,Wn)?am(ve,Wn,K.tiles):!Me.place(ve,Wn,K.tiles)&&!$(ve,Wn,K.tiles)&&(na(ve),rm(ve,Wn));if(ce.conn.has(we)||ir.push([Se,Pe,(Un.get(we)||.1)+.17]),ve.t==="wind"){let Te=new kt;Te.position.set(Se,1.48,Pe+.11);for(let xe=0;xe<3;xe++){let Be=xe*c*2/3,et=new ut(he,cm);et.scale.set(.039,.537,.023),et.position.set(-o(Be)*.28,a(Be)*.28,0),et.rotation.z=Be,Te.add(et)}te.add(Te),ce.conn.has(we)&&tr.push(Te)}}!K.blank&&!K.tiles["5,3"]&&!K.tiles["6,3"]&&er(5.17,3),F.flush(),Oe(Z),Dh(ce.sites,ce.conn,-1,!0),W=!0,nr=""}}let jr=new kt;b.add(jr);function Ji(K,ce,Ee,ke=.05,Se=.943,Pe=.017){if(!K.length)return;let we=new yt({color:ce,transparent:!0,opacity:Ee,depthWrite:!1,depthTest:ke===.05}),ve=new wt(he,we,K.length);ve.frustumCulled=!1,K.forEach(([Ke,Te,xe],Be)=>{R.position.set(Ke,xe||ke,Te),R.rotation.set(0,0,0),R.scale.set(Se,Pe,Se),R.updateMatrix(),ve.setMatrixAt(Be,R.matrix)}),jr.add(ve)}let sa=[],Uh=[10682318,16738639].map(K=>new yt({color:K,transparent:!0,opacity:.69,depthTest:!1,depthWrite:!1}));function lm(K,ce,Ee,ke,Se){let Pe=ce+V+(K.used>K.power);if(Pe!==nr){for(let xe of jr.children)xe.material.dispose(),xe.dispose();jr.clear(),nr=Pe;let ve=[],Ke=[],Te=[];if(ce==="metro"){let xe=[];for(let[Be,et]of K.traffic.loads)(et>=75?Ke:et>=40?xe:ve).push(City.xy(Be));Ji(ve,3989418,.5,.065,.61),Ji(Ke,16728622,.79,.065,.69),Ji(xe,16755995,.67,.065,.66)}else if(V||ce!=="hand"&&ce!=="clear"){for(let xe=-19;xe<=19;xe++)for(let Be=-18;Be<=18;Be++){let et=e(xe,Be);if(typeof V=="string"){let $e=An.tiles[et],ct=City.served(K,V,xe,Be);$e?.t==="home"&&$e.build==null?(ct&&K.conn.has(et)?ve:Ke).push([xe,Be]):t(xe,Be)&&ct&&Te.push([xe,Be]);continue}if(V){An.tiles[et]&&(K.conn.has(et)?ve:Ke).push([xe,Be]);continue}An.tiles[et]||!t(xe,Be)&&ce!=="road"||(ce!=="road"&&r.some(([$e,ct])=>K.roads.has(e(xe+$e,Be+ct))||K.roads.has(e(xe+$e*2,Be+ct*2))||K.roads.has(e(xe+$e+ct,Be+$e+ct))||K.roads.has(e(xe+$e+ct,Be-$e-ct)))?ve.push([xe,Be]):Te.push([xe,Be]))}Ji(ve,3799739,.5,.062),Ji(Ke,16738644,.64,.063),Ji(Te,typeof V=="string"?6086629:12244454,.18,.064)}Ji(ir,16736315,.98,.083,.116,.17),K.used>K.power&&Ji(K.houses.slice(0,10).map(xe=>[xe.x,xe.y,Un.get(e(xe.x,xe.y))+.1]),16763698,.92,.082,.12,.15)}let we=Se?.length?Se:Ee?[Ee]:ke?[ke]:[];for(let ve=0;ve<Math.max(sa.length,we.length);ve++){if(!sa[ve]){let Be=new ut(he,Uh[0]);Be.renderOrder=4,b.add(Be),sa.push(Be)}let Ke=sa[ve];if(Ke.visible=!ii&&ve<we.length,!Ke.visible)continue;let[Te,xe]=we[ve];Ke.position.set(Te,.065,xe),Ke.scale.set(.99,.026,.99),Ke.material=Uh[(ce==="metro"?City.quote(An,K,e(Te,xe)).error:ce==="clear"||ce!=="hand"&&(City.check(An,ce,Te,xe)||ce!=="road"&&!City.accessRoad(K.roads,Te,xe)))?1:0],Ke.material.opacity=ce==="hand"?.2:.68}}let Ri=!1;function di(){if(Re.active){Re.update(0),de.camera=!0;return}B=U/O,y.position.set(P.x+o(L)*a(D)*B,(Ri?P.y:0)+o(D)*B,P.z+a(L)*a(D)*B),y.lookAt(P),y.updateMatrixWorld(),de.camera=!0}function um(K){At=typeof K=="boolean"?K?2:1:K,W=!0}function Nh(){T(),y.aspect=innerWidth/innerHeight,Ri&&(y.fov=y.aspect<.85?60:46),y.updateProjectionMatrix(),_.setSize(innerWidth,innerHeight,!1);let K=U;U=i(15.55/Math.sqrt(y.aspect*.68),13.35,16.75),Ri&&(O*=U/K),di()}function Fh(K=0,ce=0,Ee=!1){P.set(K+(Ee?0:innerWidth<650?.68:2.22),0,ce+(Ee?0:-.13)),Ee||(O=1,L=.57,D=innerWidth<650?.62:.552),di()}let ys=null,ii=!1;function hm(K){if(ii||(ys={aim:P.clone(),az:L,zoom:O,tilt:D}),ii=K>=0,Ri=K===4&&!!Ve,Re.select(K,tt),Ri){let{eye:Ee,target:ke,fov:Se}=gp(Ve,y.aspect<.85);P.set(...ke);let Pe=new M(...Ee).sub(P);L=Math.atan2(Pe.x,Pe.z),D=Math.asin(Pe.y/Pe.length()),O=U/Pe.length(),y.near=.018,y.fov=Se,y.updateProjectionMatrix(),di();return}if(Re.active){di();return}if(!ii){ys&&(P.copy(ys.aim),L=ys.az,O=ys.zoom,D=ys.tilt),ys=null,Je=-1,ft=null,at(!1),di();return}let ce=y.aspect<.9;K===0?(P.set(ce?1.38:2.18,.29,-.56),L=.69,D=.392,O=ce?.82:.97):K===1?(P.set(ce?4.51:4.35,.66,-.83),L=.72,D=.243,O=U/(ce?11.2:8.37)):K===4?(P.set(2,.24,1.27),L=.19,D=.182,O=U/(ce?3.41:2.87)):K===3?(P.set(5.11,.25,2.86),L=.56,D=.205,O=U/(ce?5.8:4.42)):(P.set(.03,1.29,-.03),L=-.36,D=.251,O=U/(ce?6.63:6.02)),di()}function ul(K,ce){return C.setFromCamera({x:2*K/innerWidth-1,y:1-2*ce/innerHeight},y),C.ray.intersectPlane(I,new M)||P.clone()}let hl=new bn,fl=new M;function fm(K,ce,Ee=!1){let ke=ul(K,ce),Se=l(ke.x),Pe=l(ke.z);if(Ee){let we=y.position.distanceToSquared(ke);for(let[ve,Ke]of Un){let Te=An.tiles[ve],xe=Te.build!=null?.43:Te.t==="wind"?.14:.35;hl.min.set(Te.x-xe,0,Te.y-xe),hl.max.set(Te.x+xe,Ke,Te.y+xe),C.ray.intersectBox(hl,fl)&&fl.distanceToSquared(y.position)<we&&(Se=Te.x,Pe=Te.y,we=fl.distanceToSquared(y.position))}}return[Se,Pe]}function Oh(){P.x=i(P.x,-19,19),P.z=i(P.z,-18,18),di()}function dm(K,ce){if(Re.active){Re.turn(K*.0048,-ce*.0048);return}let Ee=B*.689/innerHeight,ke=Ee/Math.max(.26,o(D));P.x-=a(L)*K*Ee+o(L)*ce*ke,P.z+=o(L)*K*Ee-a(L)*ce*ke,Oh()}function pm(K,ce){if(Re.active){Re.turn(K,-ce);return}L+=K,D=i(D+ce,Ri?.015:ii?.16:.397,1.395),di()}function mm(K,ce=innerWidth/2,Ee=innerHeight/2){if(Re.active){Re.scale(K);return}if(Ri){y.fov=i(2*Math.atan(Math.tan(y.fov*c/360)/K)*180/c,13,98),y.updateProjectionMatrix(),de.camera=!0;return}let ke=ul(ce,Ee);O=i(O*K,.45,5),di(),P.add(ke.sub(ul(ce,Ee))),Oh()}function gm(K){if(ia=K,K==null)return;let ce=y.aspect<.91;P.set(ce?1.65:-.49,ce?.44:.75,ce?-.92:1.02),L=(ce?.65:.79)+.105*Math.sin(K*.084),D=ce?.32:.228+.012*Math.sin(K*.135),O=U/((ce?14.51:12.32)+.46*Math.cos(K*.112)),di()}function xm(K,ce,Ee,ke,Se,Pe,we,ve,Ke=ke){w(performance.now());let Te=ia!=null,xe=!ii&&ce.hazard?.active?ce.hazard.kind:"",Be=Te?0:Je>=0?Je:City.season(K);Ie.value.set(+(Be===0),+(Be===1),+(Be===2),+(Be===3||xe==="snow")),Ye.clock.value=Ee,Ae.value.set(Ee,xe==="storm"?.185:xe==="snow"?.076:.043);let et=Zr||xe==="storm"||!ii&&Be===1&&!xe&&K.month%12===5&&K.elapsed>3&&K.elapsed<10;et!==ze.visible&&Rt(et);let $e=Te?City.lighting(K,0,17.28):City.lighting(K,At,ft);X=$e.lamps>.5,sr.render(K,ce,Se==="metro"&&!ii,Ee,ke,P,Be,et,ii,$e.lamps),He?.update($e,Be,ze.visible);let ct=Ri?3.3:fe;G.shadow.camera.right!==ct&&(Object.assign(G.shadow.camera,{left:-ct,right:ct,top:ct,bottom:-ct}),G.shadow.camera.updateProjectionMatrix(),G.shadow.normalBias=Ri?95e-5:.0024,W=!0),oe($e,P,ze.visible,Ee)&&(W=!0),Be===3&&(H.color.lerp(z.set(12244709),.18*(1-$e.dark)),j.intensity*=1.1),xe==="heat"&&(H.color.lerp(z.set(16763275),.45*(1-$e.dark)),H.density+=.018,G.color.lerp(z.set(16759928),.53*(1-$e.dark))),xe==="snow"&&(H.color.lerp(z.set(12046558),.6*(1-$e.dark)),H.density+=.038,j.intensity*=1.19),xe==="storm"&&(G.intensity*=.72,H.density+=.012),ce.sites.length&&Math.floor(Ee*4)!==Math.floor((Ee-ke)*4)&&(W=!0),Dh(ce.sites,ce.conn,Ee),sm(Wn,Ee),Ci(ke,$e,Ee),Re.active&&(Re.update(Ke),de.camera=!0);let tn=de.camera||W;if(Mt.step(Ee,$e,G,tn),de.camera=!1,tr.forEach((jt,Ft)=>jt.rotation.z=Ee*.85+Ft),ze.visible){ze.position.set(P.x,0,P.z);for(let jt=0;jt<pe.length;jt+=6){let Ft=pe[jt+1]-ke*(xe==="storm"?5.4:3.43);pe[jt+3]=pe[jt]+(xe==="storm"?.092:.026),Ft<-.16&&(Ft+=7),pe[jt+1]=Ft,pe[jt+4]=Ft-.115}We.attributes.position.needsUpdate=!0}jr.visible=!ii&&!Te,lm(ce,Se,Pe,we,ve),W&&(_.shadowMap.needsUpdate=!0,W=!1),He?.reflect(_,y,Mt.mesh,tn,performance.now()),A(b,y,$e,et,ii,Te,E===1?3:E)}return Nh(),Fh(),{pin31(K,ce){let Ee=new M(K,.02,ce).project(y);return[(Ee.x+1)*innerWidth/2,(1-Ee.y)*innerHeight/2]},canvas:d,get draw(){return{..._.info.render,..._.info.memory,programs:_.info.programs?.length}},resize:Nh,center:Fh,photoView:hm,title:gm,tour:Re,level:p,materialsReady:st,get hasFrontage(){return!!Ve},modelsReady:N.loaded,buildingsReady:Me.loaded,grade(K){E=K},residents:K=>nm(tt,K),preview(K,ce){Je=K,ft=ce},available(K){return K===8?!sr.target.closed:K===6?J.cars.length>0:K===5?tt.roads.size>0:!0},tileAt:fm,rebuild:ll,pan:dm,rotate:pm,magnify:mm,paint:xm,mode:um,rain:at,get raining(){return Zr},is3D:!0,get overlay(){return V},set overlay(K){V=K},get zoom(){return O},get night(){return X}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
