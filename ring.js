(()=>{var Kd=Object.defineProperty;var jd=(i,t,e)=>t in i?Kd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Kn=(i,t,e)=>jd(i,typeof t!="symbol"?t+"":t,e);var Nu=0,Zc=1,Fu=2;var Jc=1,Ou=2,si=3,xi=0,nn=1,xn=2,Ai=0,ds=1,Gn=2,$c=3,Kc=4,Bu=5,Xi=100,zu=101,ku=102,Vu=103,Gu=104,Hu=200,Wu=201,Xu=202,qu=203,ia=204,sa=205,Yu=206,Zu=207,Ju=208,$u=209,Ku=210,ju=211,Qu=212,tf=213,ef=214,Oa=0,Ba=1,za=2,ps=3,ka=4,Va=5,Ga=6,Ha=7,jc=0,nf=1,sf=2,Ei=0,rf=1,of=2,af=3,Wa=4,lf=5,cf=6,hf=7;var Qc=300,xs=301,ys=302,Xa=303,qa=304,ao=306,tr=1e3,Hi=1001,ra=1002,an=1003,uf=1004;var lo=1005;var mn=1006,Ya=1007;var ji=1008;var Hn=1009,th=1010,eh=1011,hr=1012,Za=1013,Qi=1014,Wn=1015,ur=1016,Ja=1017,$a=1018,fr=1020,nh=35902,ih=35899,sh=1021,rh=1022,En=1023,er=1026,dr=1027,Ka=1028,ja=1029,oh=1030,Qa=1031;var tl=1033,co=33776,ho=33777,uo=33778,fo=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,yl=37819,vl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,Tl=36283,Al=36284,El=36285,Cl=36286;var Vr=2300,oa=2301,na=2302,Vc=2400,Gc=2401,Hc=2402;var ff=3200,df=3201;var ah=0,pf=1,Ci="",Oe="srgb",ms="srgb-linear",Gr="linear",re="srgb";var fs=7680;var Wc=519,mf=512,gf=513,_f=514,lh=515,xf=516,yf=517,vf=518,Mf=519,aa=35044;var ch="300 es",Bn=2e3,Hr=2001;var yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,la=180/Math.PI;function Wi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Qd(i,t){return(i%t+t)%t}function dc(i,t,e){return(1-e)*i+e*t}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],_=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=_,t[e+3]=m;return}if(f!==m||l!==d||c!==u||h!==_){let g=1-a,p=l*d+c*u+h*_+f*m,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,p*x);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}let v=a*x;if(l=l*g+d*v,c=c*g+u*v,h=h*g+_*v,f=f*g+m*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],_=r[o+3];return t[e]=a*_+h*f+l*u-c*d,t[e+1]=l*_+h*d+c*f-a*u,t[e+2]=c*_+h*u+a*d-l*f,t[e+3]=h*_-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"YXZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"ZXY":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"ZYX":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"YZX":this._x=d*h*f+c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f-d*u*_;break;case"XZY":this._x=d*h*f-c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f+d*u*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new P,hu=new gn,Bt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],_=n[8],m=s[0],g=s[3],p=s[6],x=s[1],y=s[4],v=s[7],T=s[2],E=s[5],C=s[8];return r[0]=o*m+a*x+l*T,r[3]=o*g+a*y+l*E,r[6]=o*p+a*v+l*C,r[1]=c*m+h*x+f*T,r[4]=c*g+h*y+f*E,r[7]=c*p+h*v+f*C,r[2]=d*m+u*x+_*T,r[5]=d*g+u*y+_*E,r[8]=d*p+u*v+_*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,_=e*f+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/_;return t[0]=f*m,t[1]=(s*c-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=d*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mc.makeScale(t,e)),this}rotate(t){return this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mc=new Bt;function hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Wr("canvas");return i.style.display="block",i}var uu={};function nr(i){i in uu||(uu[i]=!0,console.warn(i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var Kt=tp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Wr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,_c=new P,en=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=mn,o=ji,a=En,l=Hn,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Wi(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Qc;en.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],_=l[9],m=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(_+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(u+1)/2,T=(p+1)/2,E=(h+d)/4,C=(f+m)/4,A=(_+g)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=C/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=A/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-_)*(g-_)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-_)/x,this.y=(f-m)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Uo.subVectors(this.max,Rr),Os.subVectors(t.a,Rr),Bs.subVectors(t.b,Rr),zs.subVectors(t.c,Rr),Oi.subVectors(Bs,Os),Bi.subVectors(zs,Bs),ls.subVectors(Os,zs);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ls.z,ls.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ls.z,0,-ls.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ls.y,ls.x,0];return!xc(e,Os,Bs,zs,Uo)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,Os,Bs,zs,Uo))?!1:(No.crossVectors(Oi,Bi),e=[No.x,No.y,No.z],xc(e,Os,Bs,zs,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,Do=new ei,Os=new P,Bs=new P,zs=new P,Oi=new P,Bi=new P,ls=new P,Rr=new P,Uo=new P,No=new P,cs=new P;function xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ip=new ei,Ir=new P,yc=new P,qi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(yc)),this.expandByPoint(Ir.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fi=new P,vc=new P,Fo=new P,zi=new P,Mc=new P,Oo=new P,bc=new P,fa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vc.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=zi.dot(this.direction),l=-zi.dot(Fo),c=zi.lengthSq(),h=Math.abs(1-o*o),f,d,u,_;if(h>0)if(f=o*l-a,d=o*a-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let m=1/h;f*=m,d*=m,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vc).addScaledVector(Fo,d),u}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){Mc.subVectors(e,t),Oo.subVectors(n,t),bc.crossVectors(Mc,Oo);let o=this.direction.dot(bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let l=a*this.direction.dot(Oo.crossVectors(zi,Oo));if(l<0)return null;let c=a*this.direction.dot(Mc.cross(zi));if(c<0||l+c>o)return null;let h=-a*zi.dot(bc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,_,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,_,m,g)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,_,m,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=_,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,_=a*h,m=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+_*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=_+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,_=c*h,m=c*f;e[0]=d+m*a,e[4]=_*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-_,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,_=c*h,m=c*f;e[0]=d-m*a,e[4]=-o*f,e[8]=_+u*a,e[1]=u+_*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,_=a*h,m=a*f;e[0]=l*h,e[4]=_*c-u,e[8]=d*c+m,e[1]=l*f,e[5]=m*c+d,e[9]=u*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,_=a*l,m=a*c;e[0]=l*h,e[4]=m-d*f,e[8]=_*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+_,e[10]=d-m*f}else if(t.order==="XZY"){let d=o*l,u=o*c,_=a*l,m=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+m,e[5]=o*h,e[9]=u*f-_,e[2]=_*f-u,e[6]=a*h,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ki.crossVectors(n,dn),ki.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ki.crossVectors(n,dn)),ki.normalize(),Bo.crossVectors(dn,ki),s[0]=ki.x,s[4]=Bo.x,s[8]=dn.x,s[1]=ki.y,s[5]=Bo.y,s[9]=dn.y,s[2]=ki.z,s[6]=Bo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],_=n[2],m=n[6],g=n[10],p=n[14],x=n[3],y=n[7],v=n[11],T=n[15],E=s[0],C=s[4],A=s[8],b=s[12],M=s[1],I=s[5],L=s[9],B=s[13],z=s[2],q=s[6],G=s[10],W=s[14],F=s[3],Y=s[7],j=s[11],rt=s[15];return r[0]=o*E+a*M+l*z+c*F,r[4]=o*C+a*I+l*q+c*Y,r[8]=o*A+a*L+l*G+c*j,r[12]=o*b+a*B+l*W+c*rt,r[1]=h*E+f*M+d*z+u*F,r[5]=h*C+f*I+d*q+u*Y,r[9]=h*A+f*L+d*G+u*j,r[13]=h*b+f*B+d*W+u*rt,r[2]=_*E+m*M+g*z+p*F,r[6]=_*C+m*I+g*q+p*Y,r[10]=_*A+m*L+g*G+p*j,r[14]=_*b+m*B+g*W+p*rt,r[3]=x*E+y*M+v*z+T*F,r[7]=x*C+y*I+v*q+T*Y,r[11]=x*A+y*L+v*G+T*j,r[15]=x*b+y*B+v*W+T*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],_=t[3],m=t[7],g=t[11],p=t[15];return _*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*u-n*l*u)+m*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+g*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],_=t[12],m=t[13],g=t[14],p=t[15],x=f*g*c-m*d*c+m*l*u-a*g*u-f*l*p+a*d*p,y=_*d*c-h*g*c-_*l*u+o*g*u+h*l*p-o*d*p,v=h*m*c-_*f*c+_*a*u-o*m*u-h*a*p+o*f*p,T=_*f*l-h*m*l-_*a*d+o*m*d+h*a*g-o*f*g,E=e*x+n*y+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=x*C,t[1]=(m*d*r-f*g*r-m*s*u+n*g*u+f*s*p-n*d*p)*C,t[2]=(a*g*r-m*l*r+m*s*c-n*g*c-a*s*p+n*l*p)*C,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*u-n*l*u)*C,t[4]=y*C,t[5]=(h*g*r-_*d*r+_*s*u-e*g*u-h*s*p+e*d*p)*C,t[6]=(_*l*r-o*g*r-_*s*c+e*g*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*C,t[8]=v*C,t[9]=(_*f*r-h*m*r-_*n*u+e*m*u+h*n*p-e*f*p)*C,t[10]=(o*m*r-_*a*r+_*n*c-e*m*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*u-e*a*u)*C,t[12]=T*C,t[13]=(h*m*s-_*f*s+_*n*d-e*m*d-h*n*g+e*f*g)*C,t[14]=(_*a*s-o*m*s-_*n*l+e*m*l+o*n*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,_=r*f,m=o*h,g=o*f,p=a*f,x=l*c,y=l*h,v=l*f,T=n.x,E=n.y,C=n.z;return s[0]=(1-(m+p))*T,s[1]=(u+v)*T,s[2]=(_-y)*T,s[3]=0,s[4]=(u-v)*E,s[5]=(1-(d+p))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(_+y)*C,s[9]=(g-x)*C,s[10]=(1-(d+m))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let c=1/r,h=1/o,f=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),_,m;if(l)_=r/(o-r),m=o*r/(o-r);else if(a===Bn)_=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hr)_=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),_,m;if(l)_=1/(o-r),m=o/(o-r);else if(a===Bn)_=-2/(o-r),m=-(o+r)/(o-r);else if(a===Hr)_=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new P,Fn=new he,sp=new P(0,0,0),rp=new P(1,1,1),ki=new P,Bo=new P,dn=new P,pu=new he,mu=new gn,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,gu=new P,Vs=new gn,di=new he,zo=new P,Pr=new P,ap=new P,lp=new gn,_u=new P(1,0,0),xu=new P(0,1,0),yu=new P(0,0,1),vu={type:"added"},cp={type:"removed"},Gs={type:"childadded",child:null},Sc={type:"childremoved",child:null},Re=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new zn,n=new gn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Bt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Pr,zo,this.up):di.lookAt(zo,Pr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(di),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new P,pi=new P,wc=new P,mi=new P,Hs=new P,Ws=new P,Mu=new P,Tc=new P,Ac=new P,Ec=new P,Cc=new ne,Rc=new ne,Ic=new ne,gi=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),pi.subVectors(n,e),wc.subVectors(t,e);let o=On.dot(On),a=On.dot(pi),l=On.dot(wc),c=pi.dot(pi),h=pi.dot(wc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cc.setScalar(0),Rc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cc,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Ic,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),pi.subVectors(t,e),On.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),On.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ws.subVectors(r,n),Tc.subVectors(t,n);let l=Hs.dot(Tc),c=Ws.dot(Tc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=Hs.dot(Ac),f=Ws.dot(Ac);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hs,o);Ec.subVectors(t,r);let u=Hs.dot(Ec),_=Ws.dot(Ec);if(_>=0&&u<=_)return e.copy(r);let m=u*c-l*_;if(m<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Ws,a);let g=h*_-u*f;if(g<=0&&f-h>=0&&u-_>=0)return Mu.subVectors(r,s),a=(f-h)/(f-h+(u-_)),e.copy(s).addScaledVector(Mu,a);let p=1/(g+m+d);return o=m*p,a=d*p,e.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Qd(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Kt.workingToColorSpace(Ze.copy(this),t),Math.round(Wt(Ze.r*255,0,255))*65536+Math.round(Wt(Ze.g*255,0,255))*256+Math.round(Wt(Ze.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Oe){Kt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(ko);let n=dc(Vi.h,ko.h,e),s=dc(Vi.s,ko.s,e),r=dc(Vi.l,ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Ft;Ft.NAMES=wf;var hp=0,vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=ds,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ae=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new P,Vo=new pt,up=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==aa&&(t.usage=this.usage),t}};var Yr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},fp=0,Tn=new he,Lc=new Re,Xs=new P,pn=new ei,Lr=new ei,Ue=new P,Se=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(pn.min,Lr.min),pn.expandByPoint(Ue),Ue.addVectors(pn.max,Lr.max),pn.expandByPoint(Ue)):(pn.expandByPoint(Lr.min),pn.expandByPoint(Lr.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ue.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(t,c),Ue.add(Xs)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;let c=new P,h=new P,f=new P,d=new pt,u=new pt,_=new pt,m=new P,g=new P;function p(A,b,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),u.fromBufferAttribute(r,b),_.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),_.sub(d);let I=1/(u.x*_.y-_.x*u.y);isFinite(I)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(I),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(I),a[A].add(m),a[b].add(m),a[M].add(m),l[A].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,b=x.length;A<b;++A){let M=x[A],I=M.start,L=M.count;for(let B=I,z=I+L;B<z;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new P,v=new P,T=new P,E=new P;function C(A){T.fromBufferAttribute(s,A),E.copy(T);let b=a[A];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(E,b);let I=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,b=x.length;A<b;++A){let M=x[A],I=M.start,L=M.count;for(let B=I,z=I+L;B<z;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,_=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*h;for(let p=0;p<h;p++)d[_++]=c[u++]}return new Ce(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new he,hs=new fa,Go=new qi,Su=new P,Ho=new P,Wo=new P,Xo=new P,Dc=new P,qo=new P,wu=new P,Yo=new P,$t=class extends Re{constructor(t=new Se,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Dc.fromBufferAttribute(f,t),o?qo.addScaledVector(Dc,h):qo.addScaledVector(Dc.sub(e),h))}e.add(qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Go.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Go,Su)===null||hs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,m=d.length;_<m;_++){let g=d[_],p=o[g.materialIndex],x=Math.max(g.start,u.start),y=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,T=y;v<T;v+=3){let E=a.getX(v),C=a.getX(v+1),A=a.getX(v+2);s=Zo(this,p,t,n,c,h,f,E,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let g=_,p=m;g<p;g+=3){let x=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Zo(this,o,t,n,c,h,f,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,m=d.length;_<m;_++){let g=d[_],p=o[g.materialIndex],x=Math.max(g.start,u.start),y=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,T=y;v<T;v+=3){let E=v,C=v+1,A=v+2;s=Zo(this,p,t,n,c,h,f,E,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=_,p=m;g<p;g+=3){let x=g,y=g+1,v=g+2;s=Zo(this,o,t,n,c,h,f,x,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dp(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yo);return c<e.near||c>e.far?null:{distance:c,point:Yo.clone(),object:i}}function Zo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ho),i.getVertexPosition(l,Wo),i.getVertexPosition(c,Xo);let h=dp(i,t,e,n,Ho,Wo,Xo,wu);if(h){let f=new P;gi.getBarycoord(wu,Ho,Wo,Xo,f),s&&(h.uv=gi.getInterpolatedAttribute(s,a,l,c,f,new pt)),r&&(h.uv1=gi.getInterpolatedAttribute(r,a,l,c,f,new pt)),o&&(h.normal=gi.getInterpolatedAttribute(o,a,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};gi.getNormal(Ho,Wo,Xo,d.normal),h.face=d,h.barycoord=f}return h}var ln=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function _(m,g,p,x,y,v,T,E,C,A,b){let M=v/C,I=T/A,L=v/2,B=T/2,z=E/2,q=C+1,G=A+1,W=0,F=0,Y=new P;for(let j=0;j<G;j++){let rt=j*I-B;for(let mt=0;mt<q;mt++){let kt=mt*M-L;Y[m]=kt*x,Y[g]=rt*y,Y[p]=z,c.push(Y.x,Y.y,Y.z),Y[m]=0,Y[g]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(mt/C),f.push(1-j/A),W+=1}}for(let j=0;j<A;j++)for(let rt=0;rt<C;rt++){let mt=d+rt+q*j,kt=d+rt+q*(j+1),Zt=d+(rt+1)+q*(j+1),qt=d+(rt+1)+q*j;l.push(mt,kt,qt),l.push(kt,Zt,qt),F+=6}a.addGroup(u,F,b),u+=F,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Tf={clone:vs,merge:$e},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new P,Tu=new pt,Au=new pt,Be=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,da=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Be(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new Be(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new Be(qs,Ys,t,e);a.layers=this.layers,this.add(a);let l=new Be(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new Be(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$r=class extends en{constructor(t=[],e=xs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ai});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=mn),new da(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ze=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),p=this._getHandJoint(c,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,_=.005;c.inputState.pinching&&d>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=aa,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new P,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ni=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Dr=new P,Js=new P,$s=new P,Ks=new pt,Ur=new pt,Af=new he,Jo=new P,Nr=new P,$o=new P,Eu=new pt,Uc=new pt,Cu=new pt,Mi=class extends Re{constructor(t=new ni){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new or(n,3,0,!1)),Zs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-$s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ko(Jo.set(-.5,-.5,0),$s,o,Js,s,r),Ko(Nr.set(.5,-.5,0),$s,o,Js,s,r),Ko($o.set(.5,.5,0),$s,o,Js,s,r),Eu.set(0,0),Uc.set(1,0),Cu.set(1,1);let a=t.ray.intersectTriangle(Jo,Nr,$o,!1,Dr);if(a===null&&(Ko(Nr.set(-.5,.5,0),$s,o,Js,s,r),Uc.set(0,1),a=t.ray.intersectTriangle(Jo,$o,Nr,!1,Dr),a===null))return;let l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:gi.getInterpolation(Dr,Jo,Nr,$o,Eu,Uc,Cu,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ko(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Ks.x-s*Ks.y,Ur.y=s*Ks.x+r*Ks.y):Ur.copy(Ks),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(Af)}var ma=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new he,Ru=new he,jo=[],Iu=new ei,xp=new he,Fr=new $t,Or=new qi,jr=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Iu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Or.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Ru.multiplyMatrices(n,js),Fr.matrixWorld=Ru,Fr.raycast(t,jo);for(let o=0,a=jo.length;o<a;o++){let l=jo[o];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,Ka,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nc=new P,yp=new P,vp=new Bt,jn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nc.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vp.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new qi,Mp=new pt(.5,.5),Qo=new P,lr=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],_=r[8],m=r[9],g=r[10],p=r[11],x=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,p-_,T-x).normalize(),s[1].setComponents(c+o,u+h,p+_,T+x).normalize(),s[2].setComponents(c+a,u+f,p+m,T+y).normalize(),s[3].setComponents(c-a,u-f,p-m,T-y).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,u-d,p-g,T-v).normalize();else if(s[4].setComponents(c-l,u-d,p-g,T-v).normalize(),e===Bn)s[5].setComponents(c+l,u+d,p+g,T+v).normalize();else if(e===Hr)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=Mp.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gs=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends en{constructor(t,e,n=Qi,s,r,o,a=an,l=an,c,h=er,f=1){if(h!==er&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},to=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var eo=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ie=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],_=0,m=[],g=n/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2));function x(){let v=new P,T=new P,E=0,C=(e-t)/n;for(let A=0;A<=r;A++){let b=[],M=A/r,I=M*(e-t)+t;for(let L=0;L<=s;L++){let B=L/s,z=B*l+a,q=Math.sin(z),G=Math.cos(z);T.x=I*q,T.y=-M*n+g,T.z=I*G,f.push(T.x,T.y,T.z),v.set(q,C,G).normalize(),d.push(v.x,v.y,v.z),u.push(B,1-M),b.push(_++)}m.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=m[b][A],I=m[b+1][A],L=m[b+1][A+1],B=m[b][A+1];(t>0||b!==0)&&(h.push(M,I,B),E+=3),(e>0||b!==r-1)&&(h.push(I,L,B),E+=3)}c.addGroup(p,E,0),p+=E}function y(v){let T=_,E=new pt,C=new P,A=0,b=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),_++;let I=_;for(let L=0;L<=s;L++){let z=L/s*l+a,q=Math.cos(z),G=Math.sin(z);C.x=b*G,C.y=g*M,C.z=b*q,f.push(C.x,C.y,C.z),d.push(0,M,0),E.x=q*.5+.5,E.y=G*.5*M+.5,u.push(E.x,E.y),_++}for(let L=0;L<s;L++){let B=T+L,z=I+L;v===!0?h.push(z,z+1,B):h.push(z+1,z,B),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ga=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new P,v=new P,T=new P;for(let E=0;E<e.length;E+=3)u(e[E+0],y),u(e[E+1],v),u(e[E+2],T),l(y,v,T,x)}function l(x,y,v,T){let E=T+1,C=[];for(let A=0;A<=E;A++){C[A]=[];let b=x.clone().lerp(v,A/E),M=y.clone().lerp(v,A/E),I=E-A;for(let L=0;L<=I;L++)L===0&&A===E?C[A][L]=b:C[A][L]=b.clone().lerp(M,L/I)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){let M=Math.floor(b/2);b%2===0?(d(C[A][M+1]),d(C[A+1][M]),d(C[A][M])):(d(C[A][M+1]),d(C[A+1][M+1]),d(C[A+1][M]))}}function c(x){let y=new P;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=g(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(v,1-T)}_(),f()}function f(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],T=o[x+4],E=Math.max(y,v,T),C=Math.min(y,v,T);E>.9&&C<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){let x=new P,y=new P,v=new P,T=new P,E=new pt,C=new pt,A=new pt;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),T.copy(x).add(y).add(v).divideScalar(3);let I=g(T);m(E,M+0,x,I),m(C,M+2,y,I),m(A,M+4,v,I)}}function m(x,y,v,T){T<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new he;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Wt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,_))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Wt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},no=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_a=class extends no{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ta=new P,Fc=new fh,Oc=new fh,Bc=new fh,ii=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),c=ta);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);m<1e-4&&(m=1),_<1e-4&&(_=m),g<1e-4&&(g=m),Fc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,m,g),Oc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,m,g),Bc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,m,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Oc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Bc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function bp(i,t){let e=1-i;return e*e*t}function Sp(i,t){return 2*(1-i)*i*t}function wp(i,t){return i*i*t}function zr(i,t,e,n){return bp(i,t)+Sp(i,e)+wp(i,n)}function Tp(i,t){let e=1-i;return e*e*e*t}function Ap(i,t){let e=1-i;return 3*e*e*i*t}function Ep(i,t){return 3*(1-i)*i*i*t}function Cp(i,t){return i*i*i*t}function kr(i,t,e,n,s){return Tp(i,t)+Ap(i,e)+Ep(i,n)+Cp(i,s)}var xa=class extends An{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends An{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends An{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends An{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends An{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends An{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,l.x,c.x,h.x,f.x),Pu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Rp=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:ii,CubicBezierCurve:xa,CubicBezierCurve3:ya,EllipseCurve:no,LineCurve:va,LineCurve3:Ma,QuadraticBezierCurve:ba,QuadraticBezierCurve3:io,SplineCurve:Sa});var so=class i extends ga{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Je=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],_=[],m=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let y=0;y<c;y++){let v=y*f-r;_.push(v,-x,0),m.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let y=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),E=x+1+c*p;u.push(y,v,E),u.push(v,T,E)}this.setIndex(u),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var bi=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,d=new P,u=[],_=[],m=[],g=[];for(let p=0;p<=n;p++){let x=[],y=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let E=T/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(E+v,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=h[p][x+1],v=h[p][x],T=h[p+1][x],E=h[p+1][x+1];(p!==0||o>0)&&u.push(y,v,E),(p!==n-1||l<Math.PI)&&u.push(v,T,E)}this.setIndex(u),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Si=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,f=new P,d=new P;for(let u=0;u<=n;u++)for(let _=0;_<=s;_++){let m=_/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(m),f.y=(t+e*Math.cos(g))*Math.sin(m),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let _=1;_<=s;_++){let m=(s+1)*u+_-1,g=(s+1)*(u-1)+_-1,p=(s+1)*(u-1)+_,x=(s+1)*u+_;o.push(m,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wi=class i extends Se{constructor(t=new io(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new pt,h=new P,f=[],d=[],u=[],_=[];m(),this.setIndex(_),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),p()}function g(y){h=t.getPointAt(y/e,h);let v=o.normals[y],T=o.binormals[y];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,A=Math.sin(C),b=-Math.cos(C);l.x=b*v.x+A*T.x,l.y=b*v.y+A*T.y,l.z=b*v.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),E=(s+1)*y+(v-1),C=(s+1)*y+v,A=(s+1)*(y-1)+v;_.push(T,E,A),_.push(E,C,A)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Vn=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wa=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ta=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,a=2*e-n;break;case Hc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*n-e;break;case Hc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),m=_*_,g=m*_,p=-d*g+2*d*m-d*_,x=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*_+1,y=(-1-u)*g+(1.5+u)*m+.5*_,v=u*g-u*m;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[c+T]+y*o[l+T]+v*o[f+T];return r}},Ea=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Ca=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ip(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let _=0;_!==n;++_){let m=e[f+_];if(m!==e[d+_]||m!==e[u+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=oa;var Zi=class extends _n{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Vr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="color";var Ia=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends _n{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Vr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],_=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ef=new Da,Ua=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$i=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zc=new he,Lu=new P,Du=new P,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uu=new he,Br=new P,kc=new P,Xc=class extends Na{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),n.position.copy(Br),kc.copy(n.position),kc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(kc),n.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),Uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu,n.coordinateSystem,n.reversedDepth)}},oo=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ti=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends Na{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var dh="\\[\\]\\.:\\/",Pp=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Lp="[^"+dh.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",ph),Up=/(WCOD+)?/.source.replace("WCOD",Lp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Op=new RegExp("^"+Dp+Up+Np+Fp+"$"),Bp=["material","materials","bones","map"],Yc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Yc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);function mh(i,t,e,n){let s=zp(n);switch(e){case sh:return i*t;case Ka:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case Hn:case th:return{byteLength:1,components:1};case hr:case eh:case ur:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Qi:case Za:case Wn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<f.length;u++){let _=f[d],m=f[u];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let u=0,_=f.length;u<_;u++){let m=f[u];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,H0=`struct PhysicalMaterial {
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
}`,W0=`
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,ug=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,_g=`#define TOON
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
}`,xg=`uniform float size;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:Jp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:jp,batching_pars_vertex:Qp,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,cube_uv_reflection_fragment:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:_0,displacementmap_vertex:x0,emissivemap_fragment:y0,emissivemap_pars_fragment:v0,colorspace_fragment:M0,colorspace_pars_fragment:b0,envmap_fragment:S0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:O0,envmap_vertex:E0,fog_vertex:C0,fog_pars_vertex:R0,fog_fragment:I0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:D0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:N0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:V0,lights_physical_fragment:G0,lights_physical_pars_fragment:H0,lights_fragment_begin:W0,lights_fragment_maps:X0,lights_fragment_end:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:_m,opaque_fragment:xm,packing:ym,premultiplied_alpha_fragment:vm,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Em,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Im,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:km,uv_pars_vertex:Vm,uv_vertex:Gm,worldpos_vertex:Hm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:$m,depth_frag:Km,distanceRGBA_vert:jm,distanceRGBA_frag:Qm,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:og,meshlambert_frag:ag,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:_g,points_vert:xg,points_frag:yg,shadow_vert:vg,shadow_frag:Mg,sprite_vert:bg,sprite_frag:Sg},lt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ri={basic:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:$e([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:$e([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:$e([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:$e([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:$e([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:$e([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:$e([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:$e([lt.lights,lt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};ri.physical={uniforms:$e([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Rl={r:0,b:0,g:0},Ms=new zn,wg=new he;function Tg(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function m(y){let v=!1,T=_(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let T=_(v);T&&(T.isCubeTexture||T.mapping===ao)?(h===void 0&&(h=new $t(new ln(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:vs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Ms)),h.material.toneMapped=Kt.getTransfer(T.colorSpace)!==re,(f!==T||d!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new $t(new Je(2,2),new kn({name:"BackgroundMaterial",uniforms:vs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(T.colorSpace)!==re,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Rl,uh(i)),n.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:m,addToRenderList:g,dispose:x}}function Ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,I,L,B,z){let q=!1,G=f(B,L,I);r!==G&&(r=G,c(r.object)),q=u(M,B,L,z),q&&_(M,B,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,I,L,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,L){let B=L.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let q=z[I.id];q===void 0&&(q={},z[I.id]=q);let G=q[B];return G===void 0&&(G=d(l()),q[B]=G),G}function d(M){let I=[],L=[],B=[];for(let z=0;z<e;z++)I[z]=0,L[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:B,object:M,attributes:{},index:null}}function u(M,I,L,B){let z=r.attributes,q=I.attributes,G=0,W=L.getAttributes();for(let F in W)if(W[F].location>=0){let j=z[F],rt=q[F];if(rt===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),j===void 0||j.attribute!==rt||rt&&j.data!==rt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function _(M,I,L,B){let z={},q=I.attributes,G=0,W=L.getAttributes();for(let F in W)if(W[F].location>=0){let j=q[F];j===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let rt={};rt.attribute=j,j&&j.data&&(rt.data=j.data),z[F]=rt,G++}r.attributes=z,r.attributesNum=G,r.index=B}function m(){let M=r.newAttributes;for(let I=0,L=M.length;I<L;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let L=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;L[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),z[M]!==I&&(i.vertexAttribDivisor(M,I),z[M]=I)}function x(){let M=r.newAttributes,I=r.enabledAttributes;for(let L=0,B=I.length;L<B;L++)I[L]!==M[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function y(M,I,L,B,z,q,G){G===!0?i.vertexAttribIPointer(M,I,L,z,q):i.vertexAttribPointer(M,I,L,B,z,q)}function v(M,I,L,B){m();let z=B.attributes,q=L.getAttributes(),G=I.defaultAttributeValues;for(let W in q){let F=q[W];if(F.location>=0){let Y=z[W];if(Y===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let j=Y.normalized,rt=Y.itemSize,mt=t.get(Y);if(mt===void 0)continue;let kt=mt.buffer,Zt=mt.type,qt=mt.bytesPerElement,$=Zt===i.INT||Zt===i.UNSIGNED_INT||Y.gpuType===Za;if(Y.isInterleavedBufferAttribute){let tt=Y.data,gt=tt.stride,Ut=Y.offset;if(tt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<F.locationSize;Tt++)p(F.location+Tt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Tt=0;Tt<F.locationSize;Tt++)g(F.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Tt=0;Tt<F.locationSize;Tt++)y(F.location+Tt,rt/F.locationSize,Zt,j,gt*qt,(Ut+rt/F.locationSize*Tt)*qt,$)}else{if(Y.isInstancedBufferAttribute){for(let tt=0;tt<F.locationSize;tt++)p(F.location+tt,Y.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let tt=0;tt<F.locationSize;tt++)g(F.location+tt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let tt=0;tt<F.locationSize;tt++)y(F.location+tt,rt/F.locationSize,Zt,j,rt*qt,rt/F.locationSize*tt*qt,$)}}else if(G!==void 0){let j=G[W];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}x()}function T(){A();for(let M in n){let I=n[M];for(let L in I){let B=I[L];for(let z in B)h(B[z].object),delete B[z];delete I[L]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let L in I){let B=I[L];for(let z in B)h(B[z].object),delete B[z];delete I[L]}delete n[M.id]}function C(M){for(let I in n){let L=n[I];if(L[M.id]===void 0)continue;let B=L[M.id];for(let z in B)h(B[z].object),delete B[z];delete L[M.id]}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function Eg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let _=0;_<f;_++)u+=h[_];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m]*d[m];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==En&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!A)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function Rg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let _=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,y=x*4,v=p.clippingState||null;l.value=v,v=h(_,d,y,u);for(let T=0;T!==y;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,_){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=l.value,_!==!0||g===null){let p=u+m*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=u;y!==m;++y,v+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Ig(i){let t=new WeakMap;function e(o,a){return a===Xa?o.mapping=xs:a===qa&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xa||a===qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var mr=4,Cf=[.125,.215,.35,.446,.526,.582],ws=20,gh=new Ti,Rf=new Ft,_h=null,xh=0,yh=0,vh=!1,Ss=(1+Math.sqrt(5))/2,pr=1/Ss,If=[new P(-Ss,pr,0),new P(Ss,pr,0),new P(-pr,0,Ss),new P(pr,0,Ss),new P(0,Ss,-pr),new P(0,Ss,pr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Pg=new P,Ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Pg}=r;_h=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_h,xh,yh),this._renderer.xr.enabled=vh,t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_h=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ur,format:En,colorSpace:ms,depthBuffer:!1},s=Pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(r)),this._blurMaterial=Dg(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,gh)}_sceneToCubeUV(t,e,n,s,r){let l=new Be(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Rf),f.toneMapping=Ei,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let m=new Ae({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new $t(new ln,m),p=!1,x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,p=!0):(m.color.copy(Rf),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Il(s,v*T,y>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xs||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Il(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,gh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=If[(s-r-1)%If.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new $t(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ws-1),m=r/_,g=isFinite(r)?1+Math.floor(h*m):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],x=0;for(let C=0;C<ws;++C){let A=C/m,b=Math.exp(-A*A/2);p.push(b),C===0?x+=b:C<g&&(x+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;let v=this._sizeLods[s],T=3*v*(s>y-mr?s-y+mr:0),E=4*(this._cubeSize-v);Il(e,T,E,3*v,2*v),l.setRenderTarget(e),l.render(f,gh)}};function Lg(i){let t=[],e=[],n=[],s=i,r=i-mr+1+Cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-mr?l=Cf[o-i+mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,_=6,m=3,g=2,p=1,x=new Float32Array(m*_*u),y=new Float32Array(g*_*u),v=new Float32Array(p*_*u);for(let E=0;E<u;E++){let C=E%3*2/3-1,A=E>2?0:-1,b=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];x.set(b,m*_*E),y.set(d,g*_*E);let M=[E,E,E,E,E,E];v.set(M,p*_*E)}let T=new Se;T.setAttribute("position",new Ce(x,m)),T.setAttribute("uv",new Ce(y,g)),T.setAttribute("faceIndex",new Ce(v,p)),t.push(T),s>mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pf(i,t,e){let n=new ti(i,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Il(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Dg(i,t,e){let n=new Float32Array(ws),s=new P(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Lf(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Df(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function Ug(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xa||l===qa,h=l===xs||l===ys;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ll(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ll(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ng(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,_=f.attributes.position,m=0;if(u!==null){let x=u.array;m=u.version;for(let y=0,v=x.length;y<v;y+=3){let T=x[y+0],E=x[y+1],C=x[y+2];d.push(T,E,E,C,C,T)}}else if(_!==void 0){let x=_.array;m=_.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let T=y+0,E=y+1,C=y+2;d.push(T,E,E,C,C,T)}}else return;let g=new(hh(d)?Zr:Yr)(d,1);g.version=m;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Og(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,_){_!==0&&(i.drawElementsInstanced(n,u,r,d*o,_),e.update(u,n,_))}function h(d,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,_);let g=0;for(let p=0;p<_;p++)g+=u[p];e.update(g,n,1)}function f(d,u,_,m){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,m,0,_);let p=0;for(let x=0;x<_;x++)p+=u[x]*m[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zg(i,t,e){let n=new WeakMap,s=new ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;u===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*f),C=new Xr(E,v,T,f);C.type=Wn,C.needsUpdate=!0;let A=y*4;for(let M=0;M<f;M++){let I=g[M],L=p[M],B=x[M],z=v*T*4*M;for(let q=0;q<I.count;q++){let G=q*A;u===!0&&(s.fromBufferAttribute(I,q),E[z+G+0]=s.x,E[z+G+1]=s.y,E[z+G+2]=s.z,E[z+G+3]=0),_===!0&&(s.fromBufferAttribute(L,q),E[z+G+4]=s.x,E[z+G+5]=s.y,E[z+G+6]=s.z,E[z+G+7]=0),m===!0&&(s.fromBufferAttribute(B,q),E[z+G+8]=s.x,E[z+G+9]=s.y,E[z+G+10]=s.z,E[z+G+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new pt(v,T)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let _=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var jf=new en,Uf=new Qr(1,1),Qf=new Xr,td=new ua,ed=new $r,Nf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Le(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),Le(e,n)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),Le(e,n)}}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=lh,r=Uf):r=jf,e.setTexture2D(t||r,s)}function i_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function s_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ed,s)}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qf,s)}function o_(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return $g;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(i,t){i.uniform1fv(this.addr,t)}function l_(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function c_(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function h_(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function u_(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f_(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function d_(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p_(i,t){i.uniform1iv(this.addr,t)}function m_(i,t){i.uniform2iv(this.addr,t)}function g_(i,t){i.uniform3iv(this.addr,t)}function __(i,t){i.uniform4iv(this.addr,t)}function x_(i,t){i.uniform1uiv(this.addr,t)}function y_(i,t){i.uniform2uiv(this.addr,t)}function v_(i,t){i.uniform3uiv(this.addr,t)}function M_(i,t){i.uniform4uiv(this.addr,t)}function b_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jf,r[o])}function S_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function w_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ed,r[o])}function T_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function A_(i){switch(i){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return __;case 5125:return x_;case 36294:return y_;case 36295:return v_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}var bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function E_(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kf(e,c===void 0?new bh(a,i,t):new Sh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new wh(a),kf(e,f)),e=f}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);E_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C_=37297,R_=0;function I_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gf=new Bt;function P_(i){Kt._getMatrix(Gf,Kt.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I_(i.getShaderSource(t),a)}else return r}function L_(i,t){let e=P_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D_(i,t){let e;switch(t){case rf:e="Linear";break;case of:e="Reinhard";break;case af:e="Cineon";break;case Wa:e="ACESFilmic";break;case cf:e="AgX";break;case hf:e="Neutral";break;case lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new P;function U_(){Kt.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function F_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function O_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function po(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(B_,k_)}var z_=new Map;function k_(i,t){let e=Gt[t];if(e===void 0){let n=z_.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Th(e)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(V_,G_)}function G_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function W_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case ys:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:t="ENVMAP_MODE_REFRACTION";break}return t}function q_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:t="ENVMAP_BLENDING_MULTIPLY";break;case nf:t="ENVMAP_BLENDING_MIX";break;case sf:t="ENVMAP_BLENDING_ADD";break}return t}function Y_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=H_(e),c=W_(e),h=X_(e),f=q_(e),d=Y_(e),u=N_(e),_=F_(r),m=s.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),U_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=Th(o),o=Wf(o,e),o=Xf(o,e),a=Th(a),a=Wf(a,e),a=Xf(a,e),o=qf(o),a=qf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+o,v=x+p+a,T=Vf(s,s.VERTEX_SHADER,y),E=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,T),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(T)||"",z=s.getShaderInfoLog(E)||"",q=L.trim(),G=B.trim(),W=z.trim(),F=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,E);else{let j=Hf(s,T,"vertex"),rt=Hf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+j+`
`+rt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||W==="")&&(Y=!1);Y&&(I.diagnostics={runnable:F,programLog:q,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(T),s.deleteShader(E),A=new gr(s,m),b=O_(s,m)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,C_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=E,this}var J_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=J_++,this.code=t,this.usedTimes=0}};function $_(i,t,e,n,s,r,o){let a=new qr,l=new Ah,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,L,B){let z=L.fog,q=B.geometry,G=b.isMeshStandardMaterial?L.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),F=W&&W.mapping===ao?W.image.height:null,Y=_[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let j=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rt=j!==void 0?j.length:0,mt=0;q.morphAttributes.position!==void 0&&(mt=1),q.morphAttributes.normal!==void 0&&(mt=2),q.morphAttributes.color!==void 0&&(mt=3);let kt,Zt,qt,$;if(Y){let ie=ri[Y];kt=ie.vertexShader,Zt=ie.fragmentShader}else kt=b.vertexShader,Zt=b.fragmentShader,l.update(b),qt=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ut=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,Jt=!!b.map,qe=!!b.matcap,D=!!W,me=!!b.aoMap,Ot=!!b.lightMap,Lt=!!b.bumpMap,yt=!!b.normalMap,ge=!!b.displacementMap,vt=!!b.emissiveMap,Vt=!!b.metalnessMap,De=!!b.roughnessMap,be=b.anisotropy>0,R=b.clearcoat>0,S=b.dispersion>0,V=b.iridescence>0,J=b.sheen>0,Q=b.transmission>0,Z=be&&!!b.anisotropyMap,wt=R&&!!b.clearcoatMap,ot=R&&!!b.clearcoatNormalMap,Mt=R&&!!b.clearcoatRoughnessMap,bt=V&&!!b.iridescenceMap,it=V&&!!b.iridescenceThicknessMap,ut=J&&!!b.sheenColorMap,Pt=J&&!!b.sheenRoughnessMap,St=!!b.specularMap,ct=!!b.specularColorMap,zt=!!b.specularIntensityMap,U=Q&&!!b.transmissionMap,st=Q&&!!b.thicknessMap,at=!!b.gradientMap,dt=!!b.alphaMap,et=b.alphaTest>0,K=!!b.alphaHash,xt=!!b.extensions,Nt=Ei;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let fe={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:kt,fragmentShader:Zt,defines:b.defines,customVertexShaderID:qt,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&B.instanceColor!==null,instancingMorph:Ut&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ms,alphaToCoverage:!!b.alphaToCoverage,map:Jt,matcap:qe,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:F,aoMap:me,lightMap:Ot,bumpMap:Lt,normalMap:yt,displacementMap:d&&ge,emissiveMap:vt,normalMapObjectSpace:yt&&b.normalMapType===pf,normalMapTangentSpace:yt&&b.normalMapType===ah,metalnessMap:Vt,roughnessMap:De,anisotropy:be,anisotropyMap:Z,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Mt,dispersion:S,iridescence:V,iridescenceMap:bt,iridescenceThicknessMap:it,sheen:J,sheenColorMap:ut,sheenRoughnessMap:Pt,specularMap:St,specularColorMap:ct,specularIntensityMap:zt,transmission:Q,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:b.transparent===!1&&b.blending===ds&&b.alphaToCoverage===!1,alphaMap:dt,alphaTest:et,alphaHash:K,combine:b.combine,mapUv:Jt&&m(b.map.channel),aoMapUv:me&&m(b.aoMap.channel),lightMapUv:Ot&&m(b.lightMap.channel),bumpMapUv:Lt&&m(b.bumpMap.channel),normalMapUv:yt&&m(b.normalMap.channel),displacementMapUv:ge&&m(b.displacementMap.channel),emissiveMapUv:vt&&m(b.emissiveMap.channel),metalnessMapUv:Vt&&m(b.metalnessMap.channel),roughnessMapUv:De&&m(b.roughnessMap.channel),anisotropyMapUv:Z&&m(b.anisotropyMap.channel),clearcoatMapUv:wt&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&m(b.sheenRoughnessMap.channel),specularMapUv:St&&m(b.specularMap.channel),specularColorMapUv:ct&&m(b.specularColorMap.channel),specularIntensityMapUv:zt&&m(b.specularIntensityMap.channel),transmissionMapUv:U&&m(b.transmissionMap.channel),thicknessMapUv:st&&m(b.thicknessMap.channel),alphaMapUv:dt&&m(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(yt||be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(Jt||dt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Jt&&b.map.isVideoTexture===!0&&Kt.getTransfer(b.map.colorSpace)===re,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(b.emissiveMap.colorSpace)===re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&b.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=_[b.type],I;if(M){let L=ri[M];I=Tf.clone(L.uniforms)}else I=b.uniforms;return I}function T(b,M){let I;for(let L=0,B=h.length;L<B;L++){let z=h[L];if(z.cacheKey===M){I=z,++I.usedTimes;break}}return I===void 0&&(I=new Z_(i,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:A}}function K_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,_,m,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=m,p.group=g),t++,p}function a(f,d,u,_,m,g){let p=o(f,d,u,_,m,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,_,m,g){let p=o(f,d,u,_,m,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||j_),n.length>1&&n.sort(d||Zf),s.length>1&&s.sort(d||Zf)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Q_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function ex(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nx=0;function ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sx(i){let t=new tx,e=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new he,o=new he;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,_=0,m=0,g=0,p=0,x=0,y=0,v=0,T=0,E=0,C=0;c.sort(ix);for(let b=0,M=c.length;b<M;b++){let I=c[b],L=I.color,B=I.intensity,z=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*B,f+=L.g*B,d+=L.b*B;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],B);C++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,F=e.get(I);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.directionalShadow[u]=F,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=I.shadow.matrix,x++}n.directional[u]=G,u++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(L).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[m]=G;let W=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,W.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[m]=W.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,n.spotShadow[m]=F,n.spotShadowMap[m]=q,v++}m++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(L).multiplyScalar(B),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let W=I.shadow,F=e.get(I);F.shadowIntensity=W.intensity,F.shadowBias=W.bias,F.shadowNormalBias=W.normalBias,F.shadowRadius=W.radius,F.shadowMapSize=W.mapSize,F.shadowCameraNear=W.camera.near,F.shadowCameraFar=W.camera.far,n.pointShadow[_]=F,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=I.shadow.matrix,y++}n.point[_]=G,_++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(B),G.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==u||A.pointLength!==_||A.spotLength!==m||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,A.directionalLength=u,A.pointLength=_,A.spotLength=m,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=C,n.version=nx++)}function l(c,h){let f=0,d=0,u=0,_=0,m=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function $f(i){let t=new sx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function rx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $f(i),t.set(s,[a])):r>=o.length?(a=new $f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`;function lx(i,t,e){let n=new lr,s=new pt,r=new pt,o=new ne,a=new wa({depthPacking:df}),l=new Ta,c={},h=e.maxTextureSize,f={[xi]:nn,[nn]:xi,[xn]:xn},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:ox,fragmentShader:ax}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Se;_.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new $t(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let p=this.type;this.render=function(E,C,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ai),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=p!==si&&this.type===si,z=p===si&&this.type!==si;for(let q=0,G=E.length;q<G;q++){let W=E[q],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||B===!0||z===!0){let rt=this.type!==si?{minFilter:an,magFilter:an}:{};F.map!==null&&F.map.dispose(),F.map=new ti(s.x,s.y,rt),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let j=F.getViewportCount();for(let rt=0;rt<j;rt++){let mt=F.getViewport(rt);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),L.viewport(o),F.updateMatrices(W,rt),n=F.getFrustum(),v(C,A,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===si&&x(F,A),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,I)};function x(E,C){let A=t.update(m);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,A,d,m,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,A,u,m,null)}function y(E,C,A,b){let M=null,I=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=M.uuid,B=C.uuid,z=c[L];z===void 0&&(z={},c[L]=z);let q=z[B];q===void 0&&(q=M.clone(),z[B]=q,C.addEventListener("dispose",T)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,b===si?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=A}return M}function v(E,C,A,b,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let B=t.update(E),z=E.material;if(Array.isArray(z)){let q=B.groups;for(let G=0,W=q.length;G<W;G++){let F=q[G],Y=z[F.materialIndex];if(Y&&Y.visible){let j=y(E,Y,b,M);E.onBeforeShadow(i,E,C,A,B,j,F),i.renderBufferDirect(A,null,B,j,E,F),E.onAfterShadow(i,E,C,A,B,j,F)}}}else if(z.visible){let q=y(E,z,b,M);E.onBeforeShadow(i,E,C,A,B,q,null),i.renderBufferDirect(A,null,B,q,E,null),E.onAfterShadow(i,E,C,A,B,q,null)}}let L=E.children;for(let B=0,z=L.length;B<z;B++)v(L[B],C,A,b,M)}function T(E){E.target.removeEventListener("dispose",T);for(let A in c){let b=c[A],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var cx={[Oa]:Ba,[za]:Ga,[ka]:Ha,[ps]:Va,[Ba]:Oa,[Ga]:za,[Ha]:ka,[Va]:ps};function hx(i,t){function e(){let U=!1,st=new ne,at=null,dt=new ne(0,0,0,0);return{setMask:function(et){at!==et&&!U&&(i.colorMask(et,et,et,et),at=et)},setLocked:function(et){U=et},setClear:function(et,K,xt,Nt,fe){fe===!0&&(et*=Nt,K*=Nt,xt*=Nt),st.set(et,K,xt,Nt),dt.equals(st)===!1&&(i.clearColor(et,K,xt,Nt),dt.copy(st))},reset:function(){U=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,dt=null,et=null;return{setReversed:function(K){if(st!==K){let xt=t.get("EXT_clip_control");K?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),st=K;let Nt=et;et=null,this.setClear(Nt)}},getReversed:function(){return st},setTest:function(K){K?tt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(K){at!==K&&!U&&(i.depthMask(K),at=K)},setFunc:function(K){if(st&&(K=cx[K]),dt!==K){switch(K){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=K}},setLocked:function(K){U=K},setClear:function(K){et!==K&&(st&&(K=1-K),i.clearDepth(K),et=K)},reset:function(){U=!1,at=null,dt=null,et=null,st=!1}}}function s(){let U=!1,st=null,at=null,dt=null,et=null,K=null,xt=null,Nt=null,fe=null;return{setTest:function(ie){U||(ie?tt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ie){st!==ie&&!U&&(i.stencilMask(ie),st=ie)},setFunc:function(ie,hi,$n){(at!==ie||dt!==hi||et!==$n)&&(i.stencilFunc(ie,hi,$n),at=ie,dt=hi,et=$n)},setOp:function(ie,hi,$n){(K!==ie||xt!==hi||Nt!==$n)&&(i.stencilOp(ie,hi,$n),K=ie,xt=hi,Nt=$n)},setLocked:function(ie){U=ie},setClear:function(ie){fe!==ie&&(i.clearStencil(ie),fe=ie)},reset:function(){U=!1,st=null,at=null,dt=null,et=null,K=null,xt=null,Nt=null,fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],_=null,m=!1,g=null,p=null,x=null,y=null,v=null,T=null,E=null,C=new Ft(0,0,0),A=0,b=!1,M=null,I=null,L=null,B=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=W>=2);let Y=null,j={},rt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),kt=new ne().fromArray(rt),Zt=new ne().fromArray(mt);function qt(U,st,at,dt){let et=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<at;xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(st+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return K}let $={};$[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(ps),Lt(!1),yt(Zc),tt(i.CULL_FACE),me(Ai);function tt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ut(U,st){return f[U]!==st?(i.bindFramebuffer(U,st),f[U]=st,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Tt(U,st){let at=u,dt=!1;if(U){at=d.get(st),at===void 0&&(at=[],d.set(st,at));let et=U.textures;if(at.length!==et.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,xt=et.length;K<xt;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=et.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function Jt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let qe={[Xi]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};qe[Vu]=i.MIN,qe[Gu]=i.MAX;let D={[Hu]:i.ZERO,[Wu]:i.ONE,[Xu]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function me(U,st,at,dt,et,K,xt,Nt,fe,ie){if(U===Ai){m===!0&&(gt(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),U!==Bu){if(U!==g||ie!==b){if((p!==Xi||v!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,v=Xi),ie)switch(U){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,T=null,E=null,C.set(0,0,0),A=0,g=U,b=ie}return}et=et||st,K=K||at,xt=xt||dt,(st!==p||et!==v)&&(i.blendEquationSeparate(qe[st],qe[et]),p=st,v=et),(at!==x||dt!==y||K!==T||xt!==E)&&(i.blendFuncSeparate(D[at],D[dt],D[K],D[xt]),x=at,y=dt,T=K,E=xt),(Nt.equals(C)===!1||fe!==A)&&(i.blendColor(Nt.r,Nt.g,Nt.b,fe),C.copy(Nt),A=fe),g=U,b=!1}function Ot(U,st){U.side===xn?gt(i.CULL_FACE):tt(i.CULL_FACE);let at=U.side===nn;st&&(at=!at),Lt(at),U.blending===ds&&U.transparent===!1?me(Ai):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let dt=U.stencilWrite;a.setTest(dt),dt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function yt(U){U!==Nu?(tt(i.CULL_FACE),U!==I&&(U===Zc?i.cullFace(i.BACK):U===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=U}function ge(U){U!==L&&(G&&i.lineWidth(U),L=U)}function vt(U,st,at){U?(tt(i.POLYGON_OFFSET_FILL),(B!==st||z!==at)&&(i.polygonOffset(st,at),B=st,z=at)):gt(i.POLYGON_OFFSET_FILL)}function Vt(U){U?tt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function De(U){U===void 0&&(U=i.TEXTURE0+q-1),Y!==U&&(i.activeTexture(U),Y=U)}function be(U,st,at){at===void 0&&(Y===null?at=i.TEXTURE0+q-1:at=Y);let dt=j[at];dt===void 0&&(dt={type:void 0,texture:void 0},j[at]=dt),(dt.type!==U||dt.texture!==st)&&(Y!==at&&(i.activeTexture(at),Y=at),i.bindTexture(U,st||$[U]),dt.type=U,dt.texture=st)}function R(){let U=j[Y];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){kt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function Pt(U){Zt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Zt.copy(U))}function St(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let dt=at.get(U);dt===void 0&&(dt=i.getUniformBlockIndex(st,U.name),at.set(U,dt))}function ct(U,st){let dt=c.get(st).get(U);l.get(st)!==dt&&(i.uniformBlockBinding(st,dt,U.__bindingPointIndex),l.set(st,dt))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,j={},f={},d=new WeakMap,u=[],_=null,m=!1,g=null,p=null,x=null,y=null,v=null,T=null,E=null,C=new Ft(0,0,0),A=0,b=!1,M=null,I=null,L=null,B=null,z=null,kt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:Ut,drawBuffers:Tt,useProgram:Jt,setBlending:me,setMaterial:Ot,setFlipSided:Lt,setCullFace:yt,setLineWidth:ge,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:De,bindTexture:be,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:bt,texImage3D:it,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:ot,texStorage3D:Mt,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:wt,scissor:ut,viewport:Pt,reset:zt}}function ux(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return u?new OffscreenCanvas(R,S):Wr("canvas")}function m(R,S,V){let J=1,Q=be(R);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*Q.width),wt=Math.floor(J*Q.height);f===void 0&&(f=_(Z,wt));let ot=S?_(Z,wt):f;return ot.width=Z,ot.height=wt,ot.getContext("2d").drawImage(R,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+wt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,V,J,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let wt=Q?Gr:Kt.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=wt===re?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,S){let V;return R?S===null||S===Qi||S===fr?V=i.DEPTH24_STENCIL8:S===Wn?V=i.DEPTH32F_STENCIL8:S===hr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===fr?V=i.DEPTH_COMPONENT24:S===Wn?V=i.DEPTH_COMPONENT32F:S===hr&&(V=i.DEPTH_COMPONENT16),V}function T(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),M(S)}function A(R){let S=n.get(R);if(S.__webglInit===void 0)return;let V=R.source,J=d.get(V);if(J){let Q=J[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(R),Object.keys(J).length===0&&d.delete(V)}n.remove(R)}function b(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let V=R.source,J=d.get(V);delete J[S.__cacheKey],o.memory.textures--}function M(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=R.textures;for(let J=0,Q=V.length;J<Q;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(R)}let I=0;function L(){I=0}function B(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let V=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function G(R,S){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$(V,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function W(R,S){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$(V,R,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function F(R,S){let V=n.get(R);if(R.version>0&&V.__version!==R.version){tt(V,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let Y={[tr]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},j={[an]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},rt={[mf]:i.NEVER,[Mf]:i.ALWAYS,[gf]:i.LESS,[lh]:i.LEQUAL,[_f]:i.EQUAL,[vf]:i.GEQUAL,[xf]:i.GREATER,[yf]:i.NOTEQUAL};function mt(R,S){if(S.type===Wn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===Ya||S.magFilter===lo||S.magFilter===ji||S.minFilter===mn||S.minFilter===Ya||S.minFilter===lo||S.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Y[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,j[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==lo&&S.minFilter!==ji||S.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function kt(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let J=S.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Z=z(S);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[Z].usedTimes++;let wt=Q[R.__cacheKey];wt!==void 0&&(Q[R.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return V}function Zt(R,S,V){return Math.floor(Math.floor(R/V)/S)}function qt(R,S,V,J){let Z=R.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,J,S.data);else{Z.sort((it,ut)=>it.start-ut.start);let wt=0;for(let it=1;it<Z.length;it++){let ut=Z[wt],Pt=Z[it],St=ut.start+ut.count,ct=Zt(Pt.start,S.width,4),zt=Zt(ut.start,S.width,4);Pt.start<=St+1&&ct===zt&&Zt(Pt.start+Pt.count-1,S.width,4)===ct?ut.count=Math.max(ut.count,Pt.start+Pt.count-ut.start):(++wt,Z[wt]=Pt)}Z.length=wt+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let it=0,ut=Z.length;it<ut;it++){let Pt=Z[it],St=Math.floor(Pt.start/4),ct=Math.ceil(Pt.count/4),zt=St%S.width,U=Math.floor(St/S.width),st=ct,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,zt,U,st,at,V,J,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function $(R,S,V){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let Q=kt(R,S),Z=S.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+V);let wt=n.get(Z);if(Z.version!==wt.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);let ot=Kt.getPrimaries(Kt.workingColorSpace),Mt=S.colorSpace===Ci?null:Kt.getPrimaries(S.colorSpace),bt=S.colorSpace===Ci||ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let it=m(S.image,!1,s.maxTextureSize);it=De(S,it);let ut=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),St=y(S.internalFormat,ut,Pt,S.colorSpace,S.isVideoTexture);mt(J,S);let ct,zt=S.mipmaps,U=S.isVideoTexture!==!0,st=wt.__version===void 0||Q===!0,at=Z.dataReady,dt=T(S,it);if(S.isDepthTexture)St=v(S.format===dr,S.type),st&&(U?e.texStorage2D(i.TEXTURE_2D,1,St,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,St,it.width,it.height,0,ut,Pt,null));else if(S.isDataTexture)if(zt.length>0){U&&st&&e.texStorage2D(i.TEXTURE_2D,dt,St,zt[0].width,zt[0].height);for(let et=0,K=zt.length;et<K;et++)ct=zt[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,Pt,ct.data):e.texImage2D(i.TEXTURE_2D,et,St,ct.width,ct.height,0,ut,Pt,ct.data);S.generateMipmaps=!1}else U?(st&&e.texStorage2D(i.TEXTURE_2D,dt,St,it.width,it.height),at&&qt(S,it,ut,Pt)):e.texImage2D(i.TEXTURE_2D,0,St,it.width,it.height,0,ut,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,St,zt[0].width,zt[0].height,it.depth);for(let et=0,K=zt.length;et<K;et++)if(ct=zt[et],S.format!==En)if(ut!==null)if(U){if(at)if(S.layerUpdates.size>0){let xt=mh(ct.width,ct.height,S.format,S.type);for(let Nt of S.layerUpdates){let fe=ct.data.subarray(Nt*xt/ct.data.BYTES_PER_ELEMENT,(Nt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Nt,ct.width,ct.height,1,ut,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,St,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,ut,Pt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,St,ct.width,ct.height,it.depth,0,ut,Pt,ct.data)}else{U&&st&&e.texStorage2D(i.TEXTURE_2D,dt,St,zt[0].width,zt[0].height);for(let et=0,K=zt.length;et<K;et++)ct=zt[et],S.format!==En?ut!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,et,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,Pt,ct.data):e.texImage2D(i.TEXTURE_2D,et,St,ct.width,ct.height,0,ut,Pt,ct.data)}else if(S.isDataArrayTexture)if(U){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,St,it.width,it.height,it.depth),at)if(S.layerUpdates.size>0){let et=mh(it.width,it.height,S.format,S.type);for(let K of S.layerUpdates){let xt=it.data.subarray(K*et/it.data.BYTES_PER_ELEMENT,(K+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ut,Pt,xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Pt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,it.width,it.height,it.depth,0,ut,Pt,it.data);else if(S.isData3DTexture)U?(st&&e.texStorage3D(i.TEXTURE_3D,dt,St,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Pt,it.data)):e.texImage3D(i.TEXTURE_3D,0,St,it.width,it.height,it.depth,0,ut,Pt,it.data);else if(S.isFramebufferTexture){if(st)if(U)e.texStorage2D(i.TEXTURE_2D,dt,St,it.width,it.height);else{let et=it.width,K=it.height;for(let xt=0;xt<dt;xt++)e.texImage2D(i.TEXTURE_2D,xt,St,et,K,0,ut,Pt,null),et>>=1,K>>=1}}else if(zt.length>0){if(U&&st){let et=be(zt[0]);e.texStorage2D(i.TEXTURE_2D,dt,St,et.width,et.height)}for(let et=0,K=zt.length;et<K;et++)ct=zt[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut,Pt,ct):e.texImage2D(i.TEXTURE_2D,et,St,ut,Pt,ct);S.generateMipmaps=!1}else if(U){if(st){let et=be(it);e.texStorage2D(i.TEXTURE_2D,dt,St,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Pt,it)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,Pt,it);g(S)&&p(J),wt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function tt(R,S,V){if(S.image.length!==6)return;let J=kt(R,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let wt=Kt.getPrimaries(Kt.workingColorSpace),ot=S.colorSpace===Ci?null:Kt.getPrimaries(S.colorSpace),Mt=S.colorSpace===Ci||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let K=0;K<6;K++)!bt&&!it?ut[K]=m(S.image[K],!0,s.maxCubemapSize):ut[K]=it?S.image[K].image:S.image[K],ut[K]=De(S,ut[K]);let Pt=ut[0],St=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),zt=y(S.internalFormat,St,ct,S.colorSpace),U=S.isVideoTexture!==!0,st=Z.__version===void 0||J===!0,at=Q.dataReady,dt=T(S,Pt);mt(i.TEXTURE_CUBE_MAP,S);let et;if(bt){U&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,zt,Pt.width,Pt.height);for(let K=0;K<6;K++){et=ut[K].mipmaps;for(let xt=0;xt<et.length;xt++){let Nt=et[xt];S.format!==En?St!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,Nt.width,Nt.height,St,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,zt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,0,0,Nt.width,Nt.height,St,ct,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt,zt,Nt.width,Nt.height,0,St,ct,Nt.data)}}}else{if(et=S.mipmaps,U&&st){et.length>0&&dt++;let K=be(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,zt,K.width,K.height)}for(let K=0;K<6;K++)if(it){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ut[K].width,ut[K].height,St,ct,ut[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,zt,ut[K].width,ut[K].height,0,St,ct,ut[K].data);for(let xt=0;xt<et.length;xt++){let fe=et[xt].image[K].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,fe.width,fe.height,St,ct,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,zt,fe.width,fe.height,0,St,ct,fe.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,St,ct,ut[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,zt,St,ct,ut[K]);for(let xt=0;xt<et.length;xt++){let Nt=et[xt];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,0,0,St,ct,Nt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,xt+1,zt,St,ct,Nt.image[K])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gt(R,S,V,J,Q,Z){let wt=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),Mt=y(V.internalFormat,wt,ot,V.colorSpace),bt=n.get(S),it=n.get(V);if(it.__renderTarget=S,!bt.__hasExternalTextures){let ut=Math.max(1,S.width>>Z),Pt=Math.max(1,S.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,Mt,ut,Pt,S.depth,0,wt,ot,null):e.texImage2D(Q,Z,Mt,ut,Pt,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,it.__webglTexture,0,ge(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let J=S.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(S.stencilBuffer,Q),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=ge(S);vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Z,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let J=S.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],wt=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),Mt=y(Z.internalFormat,wt,ot,Z.colorSpace),bt=ge(S);V&&vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,S.width,S.height):vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let Q=J.__webglTexture,Z=ge(S);if(S.depthTexture.format===er)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===dr)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Jt(R){let S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?Tt(S.__webglFramebuffer[0],R):Tt(S.__webglFramebuffer,R)}else if(V){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Ut(S.__webglDepthbuffer[J],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ut(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,S,V){let J=n.get(R);S!==void 0&&gt(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Jt(R)}function D(R){let S=R.texture,V=n.get(R),J=n.get(S);R.addEventListener("dispose",C);let Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)V.__webglFramebuffer[ot][Mt]=i.createFramebuffer()}else V.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)V.__webglFramebuffer[ot]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,Mt=Q.length;ot<Mt;ot++){let bt=n.get(Q[ot]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let Mt=Q[ot];V.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);let bt=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),ut=y(Mt.internalFormat,bt,it,Mt.colorSpace,R.isXRRenderTarget===!0),Pt=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ut,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),mt(i.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)gt(V.__webglFramebuffer[ot][Mt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt);else gt(V.__webglFramebuffer[ot],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,Mt=Q.length;ot<Mt;ot++){let bt=Q[ot],it=n.get(bt),ut=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),mt(ut,bt),gt(V.__webglFramebuffer,R,bt,i.COLOR_ATTACHMENT0+ot,ut,0),g(bt)&&p(ut)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,J.__webglTexture),mt(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)gt(V.__webglFramebuffer[Mt],R,S,i.COLOR_ATTACHMENT0,ot,Mt);else gt(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ot,0);g(S)&&p(ot),e.unbindTexture()}R.depthBuffer&&Jt(R)}function me(R){let S=R.textures;for(let V=0,J=S.length;V<J;V++){let Q=S[V];if(g(Q)){let Z=x(R),wt=n.get(Q).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}let Ot=[],Lt=[];function yt(R){if(R.samples>0){if(vt(R)===!1){let S=R.textures,V=R.width,J=R.height,Q=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),ot=S.length>1;if(ot)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let it=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,Q,i.NEAREST),l===!0&&(Ot.length=0,Lt.length=0,Ot.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ot.push(Z),Lt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let it=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function De(R,S){let V=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ms&&V!==Ci&&(Kt.getTransfer(V)===re?(J!==En||Q!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=F,this.rebindTextures=qe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=vt}function fx(i,t){function e(n,s=Ci){let r,o=Kt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===En)return i.RGBA;if(n===er)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===Al||n===El||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,_=null,m=typeof XRWebGLBinding<"u",g=new Ch,p={},x=e.getContextAttributes(),y=null,v=null,T=[],E=[],C=new pt,A=null,b=new Be;b.viewport=new ne;let M=new Be;M.viewport=new ne;let I=[b,M],L=new Fa,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=T[$];return tt===void 0&&(tt=new sr,T[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=T[$];return tt===void 0&&(tt=new sr,T[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=T[$];return tt===void 0&&(tt=new sr,T[$]=tt),tt.getHandSpace()};function q($){let tt=E.indexOf($.inputSource);if(tt===-1)return;let gt=T[tt];gt!==void 0&&(gt.update($.inputSource,$.frame,c||o),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let $=0;$<T.length;$++){let tt=E[$];tt!==null&&(E[$]=null,T[$].disconnect(tt))}B=null,z=null,g.reset();for(let $ in p)delete p[$];t.setRenderTarget(y),u=null,d=null,f=null,s=null,v=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ut=null,Tt=null;x.depth&&(Tt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?dr:er,Ut=x.stencil?fr:Qi);let Jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ti(d.textureWidth,d.textureHeight,{format:En,type:Hn,depthTexture:new Qr(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ti(u.framebufferWidth,u.framebufferHeight,{format:En,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let tt=0;tt<$.removed.length;tt++){let gt=$.removed[tt],Ut=E.indexOf(gt);Ut>=0&&(E[Ut]=null,T[Ut].disconnect(gt))}for(let tt=0;tt<$.added.length;tt++){let gt=$.added[tt],Ut=E.indexOf(gt);if(Ut===-1){for(let Jt=0;Jt<T.length;Jt++)if(Jt>=E.length){E.push(gt),Ut=Jt;break}else if(E[Jt]===null){E[Jt]=gt,Ut=Jt;break}if(Ut===-1)break}let Tt=T[Ut];Tt&&Tt.connect(gt)}}let F=new P,Y=new P;function j($,tt,gt){F.setFromMatrixPosition(tt.matrixWorld),Y.setFromMatrixPosition(gt.matrixWorld);let Ut=F.distanceTo(Y),Tt=tt.projectionMatrix.elements,Jt=gt.projectionMatrix.elements,qe=Tt[14]/(Tt[10]-1),D=Tt[14]/(Tt[10]+1),me=(Tt[9]+1)/Tt[5],Ot=(Tt[9]-1)/Tt[5],Lt=(Tt[8]-1)/Tt[0],yt=(Jt[8]+1)/Jt[0],ge=qe*Lt,vt=qe*yt,Vt=Ut/(-Lt+yt),De=Vt*-Lt;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(De),$.translateZ(Vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let be=qe+Vt,R=D+Vt,S=ge-De,V=vt+(Ut-De),J=me*D/R*be,Q=Ot*D/R*be;$.projectionMatrix.makePerspective(S,V,J,Q,be,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function rt($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,gt=$.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),L.near=M.near=b.near=tt,L.far=M.far=b.far=gt,(B!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,z=L.far),L.layers.mask=$.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let Ut=$.parent,Tt=L.cameras;rt(L,Ut);for(let Jt=0;Jt<Tt.length;Jt++)rt(Tt[Jt],Ut);Tt.length===2?j(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),mt($,L,Ut)};function mt($,tt,gt){gt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=la*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return p[$]};let kt=null;function Zt($,tt){if(h=tt.getViewerPose(c||o),_=tt,h!==null){let gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Ut=!1;gt.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let D=0;D<gt.length;D++){let me=gt[D],Ot=null;if(u!==null)Ot=u.getViewport(me);else{let yt=f.getViewSubImage(d,me);Ot=yt.viewport,D===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let Lt=I[D];Lt===void 0&&(Lt=new Be,Lt.layers.enable(D),Lt.viewport=new ne,I[D]=Lt),Lt.matrix.fromArray(me.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(me.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),D===0&&(L.matrix.copy(Lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(Lt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let D=f.getDepthInformation(gt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Tt&&Tt.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let D=0;D<gt.length;D++){let me=gt[D].camera;if(me){let Ot=p[me];Ot||(Ot=new to,p[me]=Ot);let Lt=f.getCameraImage(me);Ot.sourceTexture=Lt}}}}for(let gt=0;gt<T.length;gt++){let Ut=E[gt],Tt=T[gt];Ut!==null&&Tt!==void 0&&Tt.update(Ut,tt,c||o)}kt&&kt($,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}let qt=new Kf;qt.setAnimationLoop(Zt),this.setAnimationLoop=function($){kt=$},this.dispose=function(){}}},bs=new zn,mx=new he;function gx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,uh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,bs.copy(v),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(bs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _x(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let v=y.program;n.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(_(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(x,T);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let y=f();x.__bindingPointIndex=y;let v=i.createBuffer(),T=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,C=v.length;E<C;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,M=A.length;b<M;b++){let I=A[b];if(u(I,E,b,T)===!0){let L=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],z=0;for(let q=0;q<B.length;q++){let G=B[q],W=m(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,v,T){let E=x.value,C=y+"_"+v;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{let A=T[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return T[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function _(x){let y=x.uniforms,v=0,T=16;for(let C=0,A=y.length;C<A;C++){let b=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,I=b.length;M<I;M++){let L=b[M],B=Array.isArray(L.value)?L.value:[L.value];for(let z=0,q=B.length;z<q;z++){let G=B[z],W=m(G),F=v%T,Y=F%W.boundary,j=F+Y;v+=Y,j!==0&&T-j<W.storage&&(v+=T-j),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=W.storage}}}let E=v%T;return E>0&&(v+=T-E),x.__size=v,x.__cache={},this}function m(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Dl=class{constructor(t={}){let{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let _=new Uint32Array(4),m=new Int32Array(4),g=null,p=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=Oe;let E=0,C=0,A=null,b=-1,M=null,I=new ne,L=new ne,B=null,z=new Ft(0),q=0,G=e.width,W=e.height,F=1,Y=null,j=null,rt=new ne(0,0,G,W),mt=new ne(0,0,G,W),kt=!1,Zt=new lr,qt=!1,$=!1,tt=new he,gt=new P,Ut=new ne,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function qe(){return A===null?F:1}let D=n;function me(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",et,!1),D===null){let O="webgl2";if(D=me(O,w),D===null)throw me(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ot,Lt,yt,ge,vt,Vt,De,be,R,S,V,J,Q,Z,wt,ot,Mt,bt,it,ut,Pt,St,ct,zt;function U(){Ot=new Ng(D),Ot.init(),St=new fx(D,Ot),Lt=new Cg(D,Ot,t,St),yt=new hx(D,Ot),Lt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),ge=new Bg(D),vt=new K_,Vt=new ux(D,Ot,yt,vt,Lt,St,ge),De=new Ig(v),be=new Ug(v),R=new Wp(D),ct=new Ag(D,R),S=new Fg(D,R,ge,ct),V=new kg(D,S,R,ge),it=new zg(D,Lt,Vt),ot=new Rg(vt),J=new $_(v,De,be,Ot,Lt,ct,ot),Q=new gx(v,vt),Z=new Q_,wt=new rx(Ot),bt=new Tg(v,De,be,yt,V,u,l),Mt=new lx(v,V,Lt),zt=new _x(D,ge,Lt,yt),ut=new Eg(D,Ot,ge),Pt=new Og(D,Ot,ge),ge.programs=J.programs,v.capabilities=Lt,v.extensions=Ot,v.properties=vt,v.renderLists=Z,v.shadowMap=Mt,v.state=yt,v.info=ge}U();let st=new Rh(v,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(w){w!==void 0&&(F=w,this.setSize(G,W,!1))},this.getSize=function(w){return w.set(G,W)},this.setSize=function(w,O,H=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,W=O,e.width=Math.floor(w*F),e.height=Math.floor(O*F),H===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(G*F,W*F).floor()},this.setDrawingBufferSize=function(w,O,H){G=w,W=O,F=H,e.width=Math.floor(w*H),e.height=Math.floor(O*H),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(rt)},this.setViewport=function(w,O,H,X){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,O,H,X),yt.viewport(I.copy(rt).multiplyScalar(F).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,O,H,X){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,O,H,X),yt.scissor(L.copy(mt).multiplyScalar(F).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(w){yt.setScissorTest(kt=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){j=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,H=!0){let X=0;if(w){let k=!1;if(A!==null){let nt=A.texture.format;k=nt===tl||nt===Qa||nt===ja}if(k){let nt=A.texture.type,ht=nt===Hn||nt===Qi||nt===hr||nt===fr||nt===Ja||nt===$a,_t=bt.getClearColor(),ft=bt.getClearAlpha(),Rt=_t.r,Dt=_t.g,At=_t.b;ht?(_[0]=Rt,_[1]=Dt,_[2]=At,_[3]=ft,D.clearBufferuiv(D.COLOR,0,_)):(m[0]=Rt,m[1]=Dt,m[2]=At,m[3]=ft,D.clearBufferiv(D.COLOR,0,m))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),H&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),bt.dispose(),Z.dispose(),wt.dispose(),vt.dispose(),De.dispose(),be.dispose(),V.dispose(),ct.dispose(),zt.dispose(),J.dispose(),st.dispose(),st.removeEventListener("sessionstart",$n),st.removeEventListener("sessionend",su),os.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=ge.autoReset,O=Mt.enabled,H=Mt.autoUpdate,X=Mt.needsUpdate,k=Mt.type;U(),ge.autoReset=w,Mt.enabled=O,Mt.autoUpdate=H,Mt.needsUpdate=X,Mt.type=k}function et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){let O=w.target;O.removeEventListener("dispose",K),xt(O)}function xt(w){Nt(w),vt.remove(w)}function Nt(w){let O=vt.get(w).programs;O!==void 0&&(O.forEach(function(H){J.releaseProgram(H)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,H,X,k,nt){O===null&&(O=Tt);let ht=k.isMesh&&k.matrixWorld.determinant()<0,_t=Xd(w,O,H,X,k);yt.setMaterial(X,ht);let ft=H.index,Rt=1;if(X.wireframe===!0){if(ft=S.getWireframeAttribute(H),ft===void 0)return;Rt=2}let Dt=H.drawRange,At=H.attributes.position,Xt=Dt.start*Rt,oe=(Dt.start+Dt.count)*Rt;nt!==null&&(Xt=Math.max(Xt,nt.start*Rt),oe=Math.min(oe,(nt.start+nt.count)*Rt)),ft!==null?(Xt=Math.max(Xt,0),oe=Math.min(oe,ft.count)):At!=null&&(Xt=Math.max(Xt,0),oe=Math.min(oe,At.count));let ye=oe-Xt;if(ye<0||ye===1/0)return;ct.setup(k,X,_t,H,ft);let de,ce=ut;if(ft!==null&&(de=R.get(ft),ce=Pt,ce.setIndex(de)),k.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*qe()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(k.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*qe()),k.isLineSegments?ce.setMode(D.LINES):k.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else k.isPoints?ce.setMode(D.POINTS):k.isSprite&&ce.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Et=k._multiDrawStarts,_e=k._multiDrawCounts,Qt=k._multiDrawCount,un=ft?R.get(ft).bytesPerElement:1,Ns=vt.get(X).currentProgram.getUniforms();for(let fn=0;fn<Qt;fn++)Ns.setValue(D,"_gl_DrawID",fn),ce.render(Et[fn]/un,_e[fn])}else if(k.isInstancedMesh)ce.renderInstances(Xt,ye,k.count);else if(H.isInstancedBufferGeometry){let Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,_e=Math.min(H.instanceCount,Et);ce.renderInstances(Xt,ye,_e)}else ce.render(Xt,ye)};function fe(w,O,H){w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Lo(w,O,H),w.side=xi,w.needsUpdate=!0,Lo(w,O,H),w.side=xn):Lo(w,O,H)}this.compile=function(w,O,H=null){H===null&&(H=w),p=wt.get(H),p.init(O),y.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let nt=k.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){let _t=nt[ht];fe(_t,H,k),X.add(_t)}else fe(nt,H,k),X.add(nt)}),p=y.pop(),X},this.compileAsync=function(w,O,H=null){let X=this.compile(w,O,H);return new Promise(k=>{function nt(){if(X.forEach(function(ht){vt.get(ht).currentProgram.isReady()&&X.delete(ht)}),X.size===0){k(w);return}setTimeout(nt,10)}Ot.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ie=null;function hi(w){ie&&ie(w)}function $n(){os.stop()}function su(){os.start()}let os=new Kf;os.setAnimationLoop(hi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(w){ie=w,st.setAnimationLoop(w),w===null?os.stop():os.start()},st.addEventListener("sessionstart",$n),st.addEventListener("sessionend",su),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,A),p=wt.get(w,y.length),p.init(O),y.push(p),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Zt.setFromProjectionMatrix(tt,Bn,O.reversedDepth),$=this.localClippingEnabled,qt=ot.init(this.clippingPlanes,$),g=Z.get(w,x.length),g.init(),x.push(g),st.enabled===!0&&st.isPresenting===!0){let nt=v.xr.getDepthSensingMesh();nt!==null&&hc(nt,O,-1/0,v.sortObjects)}hc(w,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,j),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&bt.addToRenderList(g,w),this.info.render.frame++,qt===!0&&ot.beginShadows();let H=p.state.shadowsArray;Mt.render(H,w,O),qt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,k=g.transmissive;if(p.setupLights(),O.isArrayCamera){let nt=O.cameras;if(k.length>0)for(let ht=0,_t=nt.length;ht<_t;ht++){let ft=nt[ht];ou(X,k,w,ft)}Jt&&bt.render(w);for(let ht=0,_t=nt.length;ht<_t;ht++){let ft=nt[ht];ru(g,w,ft,ft.viewport)}}else k.length>0&&ou(X,k,w,O),Jt&&bt.render(w),ru(g,w,O);A!==null&&C===0&&(Vt.updateMultisampleRenderTarget(A),Vt.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,O),ct.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],qt===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function hc(w,O,H,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Zt.intersectsSprite(w)){X&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);let ht=V.update(w),_t=w.material;_t.visible&&g.push(w,ht,_t,H,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Zt.intersectsObject(w))){let ht=V.update(w),_t=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ut.copy(ht.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(_t)){let ft=ht.groups;for(let Rt=0,Dt=ft.length;Rt<Dt;Rt++){let At=ft[Rt],Xt=_t[At.materialIndex];Xt&&Xt.visible&&g.push(w,ht,Xt,H,Ut.z,At)}}else _t.visible&&g.push(w,ht,_t,H,Ut.z,null)}}let nt=w.children;for(let ht=0,_t=nt.length;ht<_t;ht++)hc(nt[ht],O,H,X)}function ru(w,O,H,X){let k=w.opaque,nt=w.transmissive,ht=w.transparent;p.setupLightsView(H),qt===!0&&ot.setGlobalState(v.clippingPlanes,H),X&&yt.viewport(I.copy(X)),k.length>0&&Po(k,O,H),nt.length>0&&Po(nt,O,H),ht.length>0&&Po(ht,O,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function ou(w,O,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ti(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?ur:Hn,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[X.id],ht=X.viewport||I;nt.setSize(ht.z*v.transmissionResolutionScale,ht.w*v.transmissionResolutionScale);let _t=v.getRenderTarget(),ft=v.getActiveCubeFace(),Rt=v.getActiveMipmapLevel();v.setRenderTarget(nt),v.getClearColor(z),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&bt.render(H);let Dt=v.toneMapping;v.toneMapping=Ei;let At=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),qt===!0&&ot.setGlobalState(v.clippingPlanes,X),Po(w,H,X),Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let oe=0,ye=O.length;oe<ye;oe++){let de=O[oe],ce=de.object,Et=de.geometry,_e=de.material,Qt=de.group;if(_e.side===xn&&ce.layers.test(X.layers)){let un=_e.side;_e.side=nn,_e.needsUpdate=!0,au(ce,H,X,Et,_e,Qt),_e.side=un,_e.needsUpdate=!0,Xt=!0}}Xt===!0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt))}v.setRenderTarget(_t,ft,Rt),v.setClearColor(z,q),At!==void 0&&(X.viewport=At),v.toneMapping=Dt}function Po(w,O,H){let X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,nt=w.length;k<nt;k++){let ht=w[k],_t=ht.object,ft=ht.geometry,Rt=ht.group,Dt=ht.material;Dt.allowOverride===!0&&X!==null&&(Dt=X),_t.layers.test(H.layers)&&au(_t,O,H,ft,Dt,Rt)}}function au(w,O,H,X,k,nt){w.onBeforeRender(v,O,H,X,k,nt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,O,H,X,w,nt),k.transparent===!0&&k.side===xn&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,v.renderBufferDirect(H,O,X,k,w,nt),k.side=xi,k.needsUpdate=!0,v.renderBufferDirect(H,O,X,k,w,nt),k.side=xn):v.renderBufferDirect(H,O,X,k,w,nt),w.onAfterRender(v,O,H,X,k,nt)}function Lo(w,O,H){O.isScene!==!0&&(O=Tt);let X=vt.get(w),k=p.state.lights,nt=p.state.shadowsArray,ht=k.state.version,_t=J.getParameters(w,k.state,nt,O,H),ft=J.getProgramCacheKey(_t),Rt=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?be:De).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",K),Rt=new Map,X.programs=Rt);let Dt=Rt.get(ft);if(Dt!==void 0){if(X.currentProgram===Dt&&X.lightsStateVersion===ht)return cu(w,_t),Dt}else _t.uniforms=J.getUniforms(w),w.onBeforeCompile(_t,v),Dt=J.acquireProgram(_t,ft),Rt.set(ft,Dt),X.uniforms=_t.uniforms;let At=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=ot.uniform),cu(w,_t),X.needsLights=Yd(w),X.lightsStateVersion=ht,X.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Dt,X.uniformsList=null,Dt}function lu(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=gr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function cu(w,O){let H=vt.get(w);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Xd(w,O,H,X,k){O.isScene!==!0&&(O=Tt),Vt.resetTextureUnits();let nt=O.fog,ht=X.isMeshStandardMaterial?O.environment:null,_t=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ms,ft=(X.isMeshStandardMaterial?be:De).get(X.envMap||ht),Rt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!H.morphAttributes.position,Xt=!!H.morphAttributes.normal,oe=!!H.morphAttributes.color,ye=Ei;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=v.toneMapping);let de=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=de!==void 0?de.length:0,Et=vt.get(X),_e=p.state.lights;if(qt===!0&&($===!0||w!==M)){let Qe=w===M&&X.id===b;ot.setState(X,w,Qe)}let Qt=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==_e.state.version||Et.outputColorSpace!==_t||k.isBatchedMesh&&Et.batching===!1||!k.isBatchedMesh&&Et.batching===!0||k.isBatchedMesh&&Et.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Et.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Et.instancing===!1||!k.isInstancedMesh&&Et.instancing===!0||k.isSkinnedMesh&&Et.skinning===!1||!k.isSkinnedMesh&&Et.skinning===!0||k.isInstancedMesh&&Et.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Et.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Et.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Et.instancingMorph===!1&&k.morphTexture!==null||Et.envMap!==ft||X.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==ot.numPlanes||Et.numIntersection!==ot.numIntersection)||Et.vertexAlphas!==Rt||Et.vertexTangents!==Dt||Et.morphTargets!==At||Et.morphNormals!==Xt||Et.morphColors!==oe||Et.toneMapping!==ye||Et.morphTargetsCount!==ce)&&(Qt=!0):(Qt=!0,Et.__version=X.version);let un=Et.currentProgram;Qt===!0&&(un=Lo(X,O,k));let Ns=!1,fn=!1,Cr=!1,xe=un.getUniforms(),Sn=Et.uniforms;if(yt.useProgram(un.program)&&(Ns=!0,fn=!0,Cr=!0),X.id!==b&&(b=X.id,fn=!0),Ns||M!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xe.setValue(D,"projectionMatrix",w.projectionMatrix),xe.setValue(D,"viewMatrix",w.matrixWorldInverse);let on=xe.map.cameraPosition;on!==void 0&&on.setValue(D,gt.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,fn=!0,Cr=!0)}if(k.isSkinnedMesh){xe.setOptional(D,k,"bindMatrix"),xe.setOptional(D,k,"bindMatrixInverse");let Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),xe.setValue(D,"boneTexture",Qe.boneTexture,Vt))}k.isBatchedMesh&&(xe.setOptional(D,k,"batchingTexture"),xe.setValue(D,"batchingTexture",k._matricesTexture,Vt),xe.setOptional(D,k,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",k._indirectTexture,Vt),xe.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",k._colorsTexture,Vt));let wn=H.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&it.update(k,H,un),(fn||Et.receiveShadow!==k.receiveShadow)&&(Et.receiveShadow=k.receiveShadow,xe.setValue(D,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Sn.envMap.value=ft,Sn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),fn&&(xe.setValue(D,"toneMappingExposure",v.toneMappingExposure),Et.needsLights&&qd(Sn,Cr),nt&&X.fog===!0&&Q.refreshFogUniforms(Sn,nt),Q.refreshMaterialUniforms(Sn,X,F,W,p.state.transmissionRenderTarget[w.id]),gr.upload(D,lu(Et),Sn,Vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(gr.upload(D,lu(Et),Sn,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(D,"center",k.center),xe.setValue(D,"modelViewMatrix",k.modelViewMatrix),xe.setValue(D,"normalMatrix",k.normalMatrix),xe.setValue(D,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Qe=X.uniformsGroups;for(let on=0,uc=Qe.length;on<uc;on++){let as=Qe[on];zt.update(as,un),zt.bind(as,un)}}return un}function qd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Yd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,H){let X=vt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),vt.get(w.texture).__webglTexture=O,vt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let H=vt.get(w);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};let Zd=D.createFramebuffer();this.setRenderTarget=function(w,O=0,H=0){A=w,E=O,C=H;let X=!0,k=null,nt=!1,ht=!1;if(w){let ft=vt.get(w);if(ft.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(ft.__hasExternalTextures)Vt.rebindTextures(w,vt.get(w.texture).__webglTexture,vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let At=w.depthTexture;if(ft.__boundDepthTexture!==At){if(At!==null&&vt.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);let Dt=vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?k=Dt[O][H]:k=Dt[O],nt=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?k=vt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?k=Dt[H]:k=Dt,I.copy(w.viewport),L.copy(w.scissor),B=w.scissorTest}else I.copy(rt).multiplyScalar(F).floor(),L.copy(mt).multiplyScalar(F).floor(),B=kt;if(H!==0&&(k=Zd),yt.bindFramebuffer(D.FRAMEBUFFER,k)&&X&&yt.drawBuffers(w,k),yt.viewport(I),yt.scissor(L),yt.setScissorTest(B),nt){let ft=vt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,H)}else if(ht){let ft=O;for(let Rt=0;Rt<w.textures.length;Rt++){let Dt=vt.get(w.textures[Rt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Rt,Dt.__webglTexture,H,ft)}}else if(w!==null&&H!==0){let ft=vt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(w,O,H,X,k,nt,ht,_t=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){yt.bindFramebuffer(D.FRAMEBUFFER,ft);try{let Rt=w.textures[_t],Dt=Rt.format,At=Rt.type;if(!Lt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&H>=0&&H<=w.height-k&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),D.readPixels(O,H,X,k,St.convert(Dt),St.convert(At),nt))}finally{let Rt=A!==null?vt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,O,H,X,k,nt,ht,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(O>=0&&O<=w.width-X&&H>=0&&H<=w.height-k){yt.bindFramebuffer(D.FRAMEBUFFER,ft);let Rt=w.textures[_t],Dt=Rt.format,At=Rt.type;if(!Lt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),D.readPixels(O,H,X,k,St.convert(Dt),St.convert(At),0);let oe=A!==null?vt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,oe);let ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Sf(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(Xt),D.deleteSync(ye),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,H=0){let X=Math.pow(2,-H),k=Math.floor(w.image.width*X),nt=Math.floor(w.image.height*X),ht=O!==null?O.x:0,_t=O!==null?O.y:0;Vt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,ht,_t,k,nt),yt.unbindTexture()};let Jd=D.createFramebuffer(),$d=D.createFramebuffer();this.copyTextureToTexture=function(w,O,H=null,X=null,k=0,nt=null){nt===null&&(k!==0?(nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=k,k=0):nt=0);let ht,_t,ft,Rt,Dt,At,Xt,oe,ye,de=w.isCompressedTexture?w.mipmaps[nt]:w.image;if(H!==null)ht=H.max.x-H.min.x,_t=H.max.y-H.min.y,ft=H.isBox3?H.max.z-H.min.z:1,Rt=H.min.x,Dt=H.min.y,At=H.isBox3?H.min.z:0;else{let wn=Math.pow(2,-k);ht=Math.floor(de.width*wn),_t=Math.floor(de.height*wn),w.isDataArrayTexture?ft=de.depth:w.isData3DTexture?ft=Math.floor(de.depth*wn):ft=1,Rt=0,Dt=0,At=0}X!==null?(Xt=X.x,oe=X.y,ye=X.z):(Xt=0,oe=0,ye=0);let ce=St.convert(O.format),Et=St.convert(O.type),_e;O.isData3DTexture?(Vt.setTexture3D(O,0),_e=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),_e=D.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),_e=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Qt=D.getParameter(D.UNPACK_ROW_LENGTH),un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ns=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),Cr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,At);let xe=w.isDataArrayTexture||w.isData3DTexture,Sn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let wn=vt.get(w),Qe=vt.get(O),on=vt.get(wn.__renderTarget),uc=vt.get(Qe.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,on.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,uc.__webglFramebuffer);for(let as=0;as<ft;as++)xe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(w).__webglTexture,k,At+as),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,nt,ye+as)),D.blitFramebuffer(Rt,Dt,ht,_t,Xt,oe,ht,_t,D.DEPTH_BUFFER_BIT,D.NEAREST);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||vt.has(w)){let wn=vt.get(w),Qe=vt.get(O);yt.bindFramebuffer(D.READ_FRAMEBUFFER,Jd),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$d);for(let on=0;on<ft;on++)xe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,k,At+on):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,k),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,nt,ye+on):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,nt),k!==0?D.blitFramebuffer(Rt,Dt,ht,_t,Xt,oe,ht,_t,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(_e,nt,Xt,oe,ye+on,Rt,Dt,ht,_t):D.copyTexSubImage2D(_e,nt,Xt,oe,Rt,Dt,ht,_t);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(_e,nt,Xt,oe,ye,ht,_t,ft,ce,Et,de.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(_e,nt,Xt,oe,ye,ht,_t,ft,ce,de.data):D.texSubImage3D(_e,nt,Xt,oe,ye,ht,_t,ft,ce,Et,de):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,nt,Xt,oe,ht,_t,ce,Et,de.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,nt,Xt,oe,de.width,de.height,ce,de.data):D.texSubImage2D(D.TEXTURE_2D,nt,Xt,oe,ht,_t,ce,Et,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ns),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Cr),nt===0&&O.generateMipmaps&&D.generateMipmap(_e),yt.unbindTexture()},this.initRenderTarget=function(w){vt.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var xx=[["P"],["PP"],["C"],["GP"],["PC"],["PA","CG"],["GC","AP"],["PG","PP"],["CA","GC"],["AG","PC"],["CP","GA"],["AP","GG"],["AC","GP"],["GG","PA"],["GA","CA"],["PG","AC"],["CA","PP"],["AG","PC","GG"]],mo={P:["\u52A0\u73ED\u5355","\u6A2A\u626B\u9000\u56DE","hook","#ff9568"],C:["\u5496\u5561","\u4E0A\u6311\u56DE\u8840","up","#58ffcb"],G:["\u91D1\u5DE5\u724C","\u6A2A\u626B\u52A0\u5206","hook","#ffda3e"],A:["\u95F9\u949F","\u522B\u78B0\uFF01",null,"#ff3955"]};function Nl(i,t){switch(i){case"C":return["\u5F80\u4E0A\u6ED1",!t.endless&&t.health<t.capacity?"\u56DE\u8840 +"+Math.min(15,t.capacity-t.health):t.charge<100?"\u8865\u6012\u6C14":"\u52A0 350 \u5206"];case"G":return["\u6A2A\u7740\u6ED1","\u52A0 1000 \u5206"];case"P":return["\u6A2A\u7740\u6ED1","\u6253\u65AD\u6765\u62F3"];case"A":return["\u522B\u78B0\u95F9\u949F","\u4F1A\u6263\u6012\u6C14"]}}var Fl=class{constructor(t){this.seen=new Set,this.plan=xx[t],this.duration=this.baseDuration=3.35-Math.floor(t/6)*.37,this.wave=this.collected=this.doubles=0,this.lanes=[]}tick(t){this.lanes=this.lanes.filter(r=>t.time-r.start<this.duration&&!r.gone);let e=this.plan[this.wave];if(!e||this.lanes.length||t.time<(this.ready||0)||t.over||t.warning||t.perfect>0)return;let n=this.plan.length===3?[.8,.55,.32]:[.72,.36];if(t.hp>t.max*n[this.wave])return;let s=[...e].some(r=>!this.seen.has(r));for(let r of e)this.seen.add(r);this.duration=this.baseDuration+(s?1.3:0),t.clock=Math.max(s?2.65:1.55,t.clock),this.wave++,this.ready=t.time+this.duration+.75,this.lanes=[...e].map((r,o)=>({type:r,side:o?1:-1,start:t.time,demo:s}))}strike(t,e,n){if(!e||e.gone||!this.lanes.includes(e)||t.over)return;if(e.type!=="A"&&mo[e.type][2]!==n)return{tip:"\u4ECE"+mo[e.type][0]+"\u4E0A"+Nl(e.type,t)[0]+"\uFF0C"+Nl(e.type,t)[1]};if(e.gone=!0,e.type==="A"){let a=Math.min(25,t.charge);return t.charge-=a,t.streak=0,{tip:a?"\u95F9\u949F\u54CD\u4E86 \xB7 \u6012\u6C14 \u2212"+a:"\u95F9\u949F\u54CD\u4E86 \xB7 \u8FDE\u51FB\u4E2D\u65AD",bad:!0}}this.collected++;let s=this.last&&this.last.side!==e.side&&t.time-this.last.at<=.45;this.last={side:e.side,at:t.time};let r=e.type==="G"?1e3:350;t.points+=r;let o="\u6253\u5361\u6210\u529F +"+r;if(e.type==="C"){let a=t.endless?0:Math.min(15,t.capacity-t.health);t.health+=a,a||(t.charge=Math.min(100,t.charge+30)),o=a?"\u7EED\u4E00\u676F \xB7 \u56DE\u8840 +"+a:"\u5496\u5561\u63D0\u795E \xB7 +350 \u5206"}return e.type==="P"&&(t.clock<=0&&t.resetAttack(),t.stun=Math.max(t.stun,1.35),t.charge=Math.min(100,t.charge+20),o="\u9000\u56DE\u52A0\u73ED\u5355 \xB7 \u5BF9\u624B\u7729\u6655"),s&&(this.doubles++,t.points+=2e3,o="\u53CC\u624B\u6253\u5361\uFF01\u989D\u5916 +2000"),{tip:o,pair:s}}};var nd=[["\u5F3A\u5236\u91CD\u542F","\u76F4 \u6446 \u52FE","#57ffde"],["\u62C6\u5361\u53E3","\u5DE6\u6446 \u53F3\u6446","#ffab44"],["\u6309\u6389\u95F9\u94C3","\u53CD \u52FE","#ff5974"],["\u6390\u65AD\u6765\u7535","\u5DE6 \u53F3 \u5DE6 \u91CD","#a1ff56"],["\u53CD\u8F6C\u9F7F\u8F6E","\u7834 \u6446 \u52FE","#b89aff"],["\u5468\u4E00\u514D\u6253\u6270","\u6321 \u53CD \u91CD","#ff395d"],["\u6E05\u7A7A\u5F39\u7A97","\u91CD \u76F4 \u76F4 \u52FE","#38eafa"],["\u65AD\u5F00\u4F9B\u58A8","\u53F3\u6446 \u5DE6\u6446 \u91CD","#ff5aea"],["\u62E8\u56DE\u6307\u9488","\u53CD \u53CD","#fee13a"],["\u65E0\u4EBA\u63A5\u542C","\u95EA \u53CD \u6446","#88aaff"],["\u5361\u6B7B\u5200\u8F74","\u7834 \u91CD \u7834","#4aff89"],["\u62D2\u7EDD\u52A0\u73ED","\u6321 \u52FE \u6446 \u5FC5","#ff7138"],["\u6293\u4F4F\u6B8B\u5F71","\u95EA \u5DE6 \u53F3 \u52FE","#77e3ff"],["\u6495\u6BC1\u5408\u540C","\u5DE6\u6446 \u53F3\u6446 \u7834 \u91CD","#ff9076"],["\u505C\u5728\u96F6\u79D2","\u6321 \u53CD \u95EA \u53CD","#55ffac"],["\u62D4\u6389\u4E13\u7EBF","\u95EA \u52FE \u95EA \u91CD","#ff6db9"],["\u51FB\u7A7F\u9ED1\u6D1E","\u7834 \u6446 \u7834 \u5FC5","#b8a0ff"],["\u51C6\u70B9\u4E0B\u73ED","\u6321 \u53CD \u7834 \u95EA \u5FC5","#ffcd45"]].map(([i,t,e])=>({name:i,steps:t.split(" "),color:e})),Ol={\u76F4:"\u70B9\u6309\u76F4\u62F3",\u6446:"\u6A2A\u6ED1\u6446\u62F3",\u52FE:"\u4E0A\u5212\u52FE\u62F3",\u91CD:"\u84C4\u529B\u91CD\u62F3",\u5DE6\u6446:"\u5411\u5DE6\u6A2A\u6ED1",\u53F3\u6446:"\u5411\u53F3\u6A2A\u6ED1",\u5DE6:"\u5DE6\u624B\u51FA\u62F3",\u53F3:"\u53F3\u624B\u51FA\u62F3",\u6321:"\u6321\u4F4F\u4E00\u62F3",\u95EA:"\u4E0B\u6ED1\u95EA\u907F",\u53CD:"\u6293\u51C6\u53CD\u51FB",\u7834:"\u7834\u9632",\u5FC5:"\u4E0B\u73ED\u62F3"};function Bl(i,t){let e=i.trial.steps[i.progress];if(!e||t.deflect||t.miss)return!1;let n=t.kind;return{\u76F4:n==="jab",\u6446:n==="hook",\u52FE:n==="up",\u91CD:n==="heavy",\u5DE6\u6446:n==="hook"&&t.side===1,\u53F3\u6446:n==="hook"&&t.side===-1,\u5DE6:t.side===-1&&n!=="super",\u53F3:t.side===1&&n!=="super",\u6321:t==="block",\u95EA:t==="dodge",\u53CD:t.counter,\u7834:t.crush,\u5FC5:t.ult}[e]?(i.progress++,i.progress===i.trial.steps.length?(i.points+=1500,i.charge=100,i.stun=1.25,i.resetAttack(),!0):!1):!1}var jt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),id=["\u697C\u9876\u591C\u73ED","\u7194\u65AD\u8F66\u95F4","\u4E91\u7AEF\u8463\u4E8B\u4F1A"],go=[{glow:3208676,back:530221,side:16728915,haze:1524834,tagline:"NIGHT SHIFT"},{glow:16758585,back:2363164,side:5823487,haze:9645337,tagline:"BURN OUT"},{glow:15430399,back:1380149,side:3144447,haze:5251454,tagline:"LAST CALL"}],kl=[["\u84DD\u5C4F\u4ED4","\u53C8\u672A\u54CD\u5E94","\u8FDE\u51FB\u6512\u6EE1\u6012\u6C14\uFF0C\u6253\u51FA\u4E0B\u73ED\u62F3"],["\u5361\u7EB8\u602A","\u518D\u5370\u4E00\u4EFD","\u6A2A\u6ED1\u6446\u62F3\uFF0C\u62C6\u6389\u4E24\u4FA7\u88C5\u7532"],["\u95F9\u949F\u7CBE","\u660E\u65E9\u516B\u70B9","\u51FA\u73B0\u300C\u53CD\u51FB\u300D\u65F6\u51FA\u62F3"],["\u50AC\u547D\u5EA7\u673A","\u5728\u5417\u5728\u5417","\u5DE6\u53F3\u6362\u624B\uFF0C\u8FFD\u7740\u79FB\u52A8\u7684\u673A\u5934\u6253"],["\u788E\u7EB8\u517D","\u767D\u5FD9\u4E00\u573A","\u53CC\u81C2\u5408\u62E2\u65F6\uFF0C\u4E0A\u5212\u7834\u9632"],["\u5468\u4E00\u5927\u738B","\u5468\u4E00\u65E9\u4F1A","\u9632\u4F4F\u8FDE\u51FB\uFF0C\u627E\u51C6\u65F6\u673A\u53CD\u51FB"],["\u5F39\u7A97\u98CE\u66B4","\u7CFB\u7EDF\u5347\u7EA7","\u84C4\u529B\u5230\u91D1\u8272\uFF0C\u6B63\u9762\u51FB\u7A7F\u62A4\u81C2"],["\u8017\u6750\u523A\u5BA2","\u7F3A\u58A8\u7F3A\u7EB8","\u5DE6\u53F3\u6446\u62F3\u66F4\u5BB9\u6613\u8BA9\u5B83\u5931\u8861"],["\u50AC\u66F4\u53D1\u6761","\u7D27\u6025\u9700\u6C42","\u95EA\u7EA2\u65F6\u6293\u53CD\u51FB\uFF0C\u8FDE\u7EED\u4E24\u6B21"],["\u8FDE\u73AF\u547C\u53EB","\u6765\u4E2A\u7535\u8BDD","\u7559\u610F\u5B83\u7A81\u7136\u7684\u5DE6\u53F3\u95EA\u8EAB"],["\u65B9\u6848\u7C89\u788E\u673A","\u5168\u90E8\u91CD\u6765","\u7528\u4E0A\u52FE\u62F3\u64AC\u5F00\u9632\u5FA1"],["\u52A0\u73ED\u603B\u76D1","\u4ECA\u665A\u4E0D\u8D70","\u6293\u4F4F\u53CD\u51FB\u518D\u53D1\u52A8\u4E0B\u73ED\u62F3"],["\u91CD\u542F\u5E7D\u7075","\u66F4\u65B0 99%","\u5B83\u5728\u95EA\u8EB2\uFF0C\u7784\u51C6\u79FB\u52A8\u7684\u5C4F\u5E55"],["\u5408\u540C\u5DE8\u517D","\u518D\u7B7E\u4E00\u7248","\u7528\u84C4\u529B\u62F3\u6253\u7A7F\u62A4\u7532"],["\u5012\u8BA1\u65F6\u96F6\u53F7","\u7ACB\u523B\u9A6C\u4E0A","\u6700\u540E\u4E00\u523B\u683C\u6321\uFF0C\u89E6\u53D1\u6162\u52A8\u4F5C"],["\u5348\u591C\u4E13\u7EBF","\u4E34\u65F6\u62C9\u4F1A","\u5411\u4E0B\u6ED1\u95EA\u907F\uFF0C\u518D\u8FFD\u51FB"],["\u5E74\u7EC8\u9ED1\u6D1E","\u8FDB\u5EA6\u6E05\u96F6","\u4E0A\u52FE\u7834\u9632\uFF0C\u6446\u62F3\u8FFD\u51FB"],["\u7EC8\u6781\u661F\u671F\u4E00","\u6C38\u4E0D\u4E0B\u73ED","\u51FB\u7834\u4E09\u6BB5\u88C5\u7532\uFF0C\u9001\u5B83\u4E0B\u73ED"]],Xn=[{name:"\u8D64\u7130",desc:"\u5747\u8861 \xB7 \u8FDE\u51FB\u989D\u5916\u84C4\u6012",cost:0,c:14817579,h:16730424,fx:16747321},{name:"\u7535\u5F27",desc:"\u5FEB\u62F3 \xB7 \u8FDE\u51FB\u65F6\u95F4\u52A0\u957F",cost:3,c:36777,h:61156,fx:5832686},{name:"\u91CD\u9524",desc:"\u91CD\u62F3 \xB7 \u84C4\u529B\u4F24\u5BB3\u52A0\u6210",cost:7,c:3614044,h:12280575,fx:14257151},{name:"\u938F\u91D1",desc:"\u53CD\u51FB \xB7 \u53CD\u51FB\u4F24\u5BB3\u52A0\u6210",cost:12,c:14056718,h:16768615,fx:16510839},{name:"\u661F\u6838",desc:"\u7206\u53D1 \xB7 \u4E0B\u73ED\u62F3\u53CC\u500D\u51B2\u51FB",cost:18,c:1651808,h:9231615,fx:8507391}],Vl=i=>i>=3?"S":i===2?"A":i===1?"B":"\u2014",sd={jab:"\u76F4\u62F3",hook:"\u6446\u62F3",up:"\u4E0A\u52FE",heavy:"\u91CD\u62F3",super:"\u4E0B\u73ED\u62F3"};function rd(i,t,e,n){let s=Math.hypot(i,t);return e>.38&&s<n*.22?"heavy":s>Math.min(45,n*.078)?Math.abs(t)>Math.abs(i)*.8?t<0?"up":"heavy":"hook":"jab"}var zl=class{constructor(t,e=0,n=0,s=!1,r=3){this.endless=s,this.capacity=s?3:100,this.health=s?r:this.capacity,this.damage=s?1:t<2?14:18+Math.floor(t/6)*4+(t%6===5?3:0),this.taken=0,this.i=t,this.trial=nd[t],this.extra=new Fl(t),this.progress=0,this.g=e,this.wave=n,this.act=Math.floor(t/6),this.kind=t%6,this.max=315+t*44+(this.kind===5?215:0)+Math.min(440,n*40),this.dodges=this.misses=this.braces=this.reversals=this.pairs=this.offBalance=this.phase=0,this.armor=this.kind===5?this.act+1:0,this.hp=this.max,this.streak=this.best=this.points=this.charge=this.counters=this.hits=this.breaks=this.blocks=this.supers=this.time=0,this.dead=!1,this.last=-10,this.repeat=0,this.lastKind="",this.lastSide=0,this.clock=0,this.cycle=0,this.stun=0,this.perfect=0,this.running=!1,this.seen=new Set}get lost(){return this.health===0}get over(){return this.dead||this.lost}get warning(){return this.clock>0?0:jt(-this.clock/this.window)}get window(){return .96-.105*this.act-(this.kind===2?.09:0)}get guarding(){return this.i>=4&&this.clock>.32&&this.clock<1.37+this.act*.13&&this.stun<=0}get task(){return[this.trial.steps.map(t=>Ol[t]).join(" \u2192 "),this.progress===this.trial.steps.length]}get grade(){return 1+ +(this.best>=6+this.act*3)+Number(this.task[1])}get comboLife(){return this.g===1?1.8:1.15}resetAttack(){this.clock=Math.max(1.52,3.14-this.act*.4-(this.kind===2?.68:0)-(this.kind===5?.32:0)-.3*this.cycle%.48-this.phase*.14),this.cycle++}begin(){this.running||(this.running=!0,this.resetAttack())}tick(t,e,n=!1){return!this.running||this.over||(this.time+=t,this.extra.tick(this),this.stun-=t,this.perfect-=t,this.offBalance-=t,this.time-this.last>this.comboLife&&(this.streak=0),this.stun>0)||(this.clock-=t,this.warning<1)?"":(this.resetAttack(),n?(this.dodges++,this.perfect=1.18,this.stun=.76,this.charge=Math.min(100,this.charge+28),Bl(this,"dodge"),"dodge"):e?(this.blocks++,this.perfect=1,this.stun=.54,this.charge=Math.min(100,this.charge+18),Bl(this,"block"),"block"):(this.streak=this.braces=0,this.charge=Math.max(0,this.charge-8),this.taken++,this.health=Math.max(0,this.health-this.damage),"stagger"))}punch(t,e,n=1,s=0){if(this.over||t==="super"&&this.charge<100)return;if(this.begin(),n<=0&&t!=="super")return this.misses++,this.streak=0,{miss:!0,dmg:0,side:e,kind:t};let r=t==="super",o=t==="heavy",a=this.perfect>0,l=this.i>=2&&t==="jab"&&this.lastKind===t&&this.repeat>=2,c=a||this.warning>=.52&&!l,h=a&&!this.endless?Math.min(8,this.capacity-this.health):0;this.health+=h;let f=this.guarding,d=f&&(o||t==="up"||r),u=f&&!d&&!c,_=t!==this.lastKind||this.lastSide!==e;(c||d||r)&&(this.stun=r?.65:.5,this.perfect=0,c?this.resetAttack():d&&(this.clock=.31)),c&&(this.braces++,this.reversals=Math.max(this.braces,this.reversals));let m=this.kind===1&&t==="hook"&&this.lastKind==="hook"&&this.lastSide!==e&&!u&&this.time-this.last<.78;m&&(this.pairs++,this.stun=.67,this.offBalance=.95),u?this.streak=0:(this.seen.add(t),this.streak++,this.best=Math.max(this.best,this.streak),this.last=this.time),this.counters+=Number(c),this.breaks+=Number(d),this.hits++,this.repeat=t===this.lastKind?this.repeat+1:0,this.lastKind=t,this.lastSide=e;let g={jab:12,hook:19,up:22,heavy:26+jt(s)*14,super:this.g===4?189:99}[t],p=c?this.g===3?2.8:2.1:d?1.65:u?.23:1,x=this.repeat>=3&&this.i>=3?.77:1,y=m?"\u5931\u8861\uFF01":this.kind===2&&c&&this.braces%2===0?"\u53CC\u91CD\u53CD\u51FB":this.kind===4&&t==="up"&&d?"\u5361\u9F7F\u7834\u574F":this.kind===3&&_&&!u?"\u6362\u624B\u8FFD\u51FB":"",v=m?1.48:this.offBalance>0?1.25:y==="\u53CC\u91CD\u53CD\u51FB"?1.8:y==="\u5361\u9F7F\u7834\u574F"?1.45:y==="\u6362\u624B\u8FFD\u51FB"?1.18:1,T=this.armor&&this.phase<this.armor&&!c&&!o&&!d&&!r?.67:1,E=Math.max(1,Math.round(g*T*v*(r?1:x*p*(o&&this.g===2?1.45:1)*(_?1.12:1)*(.74+n*.26)*(1+Math.min(.22,this.streak*.018))))),C=!1;if(this.phase<this.armor){let A=Math.floor(this.max*(this.armor-this.phase)/(this.armor+1));this.hp-E<=A&&(E=this.hp-A,this.phase++,C=!0,this.stun=.38,this.clock=.14,this.perfect=0)}return this.hp=Math.max(0,this.hp-E),this.dead=this.hp===0,this.points+=Math.floor(E*(10+Math.min(35,this.streak)))+(c?450:d?300:0),this.charge=r?0:jt(this.charge+(u?3:9+(_?4:0)+(c||d?17:0)+(this.g===0?2:0)),0,100),r&&this.supers++,Bl(this,{side:e,kind:t,counter:c,crush:d,deflect:u,ult:r}),this.dead&&(this.points+=1e3*this.grade),{dmg:E,heal:h,counter:c,crush:d,deflect:u,ult:r,kind:t,side:e,ko:this.dead,force:C?1:jt(E/56,.19,1),sheared:C,fault:y}}};var oi=P,Ph=new oi(0,1,0),Gl=i=>i*i*(3-2*i),Lh={jab:.4,heavy:.43,super:.44,up:.435,hook:.435},od={jab:.226,heavy:.366,super:.44,up:.352,hook:.34};function ad(i,t,e,n){let s=i.userData.side,{kind:r,x:o,y:a}=t,l=r==="hook",c=r==="up",h=r==="super",f=Lh[r],d=c||l?.145:r==="jab"?.04:.11,u=f+(c||l?.13:.07),_=i.position.clone(),m=i.scale.x,g=i.quaternion.clone(),p=_.clone(),x=new oi(jt(o+(h?s*.36:0),-1.16,1.16),a,1.02).add(e),y=(c?new oi(-s*.16,.91,-.4):l?new oi(-s*.87,.15,-.49):new oi(-s*.22,.22,-.96)).normalize(),v=new gn().setFromUnitVectors(Ph,y),T=c?2.56:l?-.55:.06;v.multiply(new gn().setFromAxisAngle(Ph,s*T));let E=h?1.09:r==="heavy"?.98:.89,C=x.clone().addScaledVector(y,-E*.55),A=C.clone().addScaledVector(y,c?.29:l?.25:.065),b=g.clone();c?(p.add(new oi(-s*.125,-.215,-.32)),b.multiply(new gn().setFromAxisAngle(Ph,s*.72))):l?p.add(new oi(s*.23,.33,-.36)):r!=="jab"&&p.add(new oi(s*.06,-.08,.12));let M=jt(n/d),I=jt((n-d)/(f-d)),L=jt((n-f)/(u-f)),B=Gl(jt((n-u)/(1-u))),z=I*I*(2-I),q=z+L*(2-L),G=Gl(jt((n-d*.5)/(f-d*.5))),W=G*(1-B),F=i.position;if(F.lerp(p,Gl(M)),n>d){F.lerp(C,z);let Y=4*z*(1-z);l&&(F.x+=s*.41*Y,F.y+=.29*Y,F.z-=.21*Y),c&&(F.y-=.285*Y,F.z-=.27*Y,F.x-=s*.075*Y)}if(q>1&&F.lerp(A,q-1),B>0){F.lerp(_,B);let Y=4*B*(1-B);F.x+=s*(l?.13:.055)*Y,F.y+=(c?.12:-.11)*Y,F.z-=.11*Y}return i.quaternion.slerp(b,Gl(M)).slerp(v,G).slerp(g,B),i.scale.setScalar(m+(E-m)*W),W}function ld(i,t,e,n,s){let r=i.userData.side,o=new oi(r*Math.min(1.16,t.w*.26),-1.93,4.55);if(!e)return o;let a=e.kind==="hook",l=e.kind==="up",c=new oi(0,-1,0).applyQuaternion(i.quaternion),h=s.clone().addScaledVector(c,a?1.36:l?1.29:1.75);return h.z+=a?.26:l?.43:.15,h.x+=r*(l?.14:.08),o.lerp(h,n)}var Hl=[["office","\u6253\u5DE5\u4EBA","\u660E\u5929\u4E0A\u73ED\u518D\u8BF4","\u4E0B\u73ED\u524D\u5F00\u4E2A\u4F1A|\u5728\u5417|\u5468\u672B\u56E2\u5EFA|\u6536\u5230\u8BF7\u56DE\u590D|\u4F60\u5148\u57AB\u4E00\u4E0B|\u987A\u624B\u505A\u4E2A\u8868|\u5C31\u5360\u4E24\u5206\u949F|\u8FD9\u9505\u4F60\u5148\u80CC|\u5E74\u5047\u8FC7\u671F\u4E86|\u4ECA\u665A\u8F9B\u82E6\u4E0B|\u518D\u62C9\u4E2A\u7FA4|\u5468\u62A5\u91CD\u5199|\u81EA\u613F\u52A0\u73ED|\u4E0B\u73ED\u7B49\u6211\u4E0B|\u5148\u522B\u6253\u5361|\u660E\u65E9\u8981\u6C47\u62A5|\u5047\u671F\u4FDD\u6301\u5728\u7EBF|\u8C03\u4F11\u8865\u73ED"],["dev","\u7A0B\u5E8F\u5458","\u5468\u4E00\u518D\u53D1\u7248","\u5468\u4E94\u665A\u4E0A\u7EBF|\u5C31\u6539\u4E00\u884C|\u6211\u8FD9\u6CA1\u95EE\u9898|\u9700\u6C42\u53C8\u53D8\u4E86|\u5148\u53D1\u518D\u6D4B|\u6587\u6863\u5728\u7FA4\u91CC|\u7EBF\u4E0A\u53C8\u6302\u4E86|\u672C\u5730\u8DD1\u5F97\u901A|\u4ECA\u665A\u80FD\u4E0A\u5417|\u590D\u73B0\u4E0D\u4E86|\u63A5\u53E3\u53C8\u6539\u4E86|\u5148\u5199\u6B7B\u5427|\u56DE\u6EDA\u4E5F\u62A5\u9519|\u8C01\u52A8\u4E86\u751F\u4EA7\u5E93|\u6D4B\u8BD5\u73AF\u5883\u5462|\u518D\u517C\u5BB9\u4E00\u4E0B|\u6392\u671F\u780D\u4E00\u534A|\u51CC\u6668\u4E09\u70B9\u544A\u8B66"],["design","\u8BBE\u8BA1\u5E08","\u8FD9\u7248\u6211\u8BF4\u4E86\u7B97","\u8FD8\u662F\u7B2C\u4E00\u7248|\u518D\u5927\u4E00\u70B9|\u9AD8\u7EA7\u4E00\u70B9|\u514D\u8D39\u8BD5\u4E2A\u7A3F|\u518D\u51FA\u4E09\u7248|\u4E94\u5F69\u6591\u6593\u7684\u9ED1|\u56FE\u8981\u6709\u547C\u5438\u611F|\u53C2\u8003\u53D1\u4F60\u4E86|\u5B57\u518D\u9192\u76EE\u70B9|\u8FD9\u4E0D\u5C31\u62A0\u4E2A\u56FE|\u6E90\u6587\u4EF6\u7ED9\u6211|\u7167\u7740\u505A\u522B\u592A\u50CF|\u5DEE\u70B9\u611F\u89C9|\u6362\u56DE\u521A\u624D\u90A3\u4E2A|\u4E0D\u6025\u4ECA\u665A\u7ED9|\u987A\u4FBF\u505A\u4E2A\u52A8\u6548|\u6700\u7EC8\u7248\u53C8\u6539|\u9884\u7B97\u6CA1\u6279"],["pm","\u4EA7\u54C1\u7ECF\u7406","\u5148\u628A\u9700\u6C42\u8BF4\u6E05","\u8FD9\u4E5F\u7B97\u9700\u6C42|\u5168\u90FD\u6700\u9AD8\u4F18\u5148|\u7ADE\u54C1\u6628\u5929\u4E0A\u4E86|\u5148\u753B\u4E2A\u539F\u578B|\u6570\u636E\u5462|\u518D\u5BF9\u9F50\u4E00\u4E0B|\u8FD9\u4E2A\u5F88\u7B80\u5355\u5427|\u660E\u5929\u80FD\u4E0A\u7EBF\u5417|\u5148\u8DD1\u901A\u95ED\u73AF|\u8001\u677F\u521A\u8BF4\u8981\u6539|\u6392\u671F\u4E0D\u80FD\u52A8|\u9700\u6C42\u5148\u63D2\u4E2A\u961F|\u8C01\u62CD\u7684\u677F|\u7528\u6237\u662F\u8C01|\u6587\u6863\u8865\u4E00\u4E0B|\u6548\u679C\u600E\u4E48\u8BC1\u660E|\u8D44\u6E90\u6682\u65F6\u6CA1\u6709|\u9879\u76EE\u5148\u505C\u4E86"],["ops","\u8FD0\u8425","\u8FD9\u6B21\u6211\u5148\u4E0B\u7EBF","\u5199\u4E2A\u7206\u6B3E\u5427|\u600E\u4E48\u6CA1\u6D41\u91CF|\u9884\u7B97\u5C31\u4E24\u767E|\u70ED\u70B9\u5FEB\u8FFD|\u6807\u9898\u518D\u6539\u6539|\u6389\u7C89\u4E86|\u518D\u53D1\u4E94\u4E2A\u5E73\u53F0|\u8BC4\u8BBA\u90FD\u56DE\u4E0B|\u8F6C\u5316\u5462|\u4ECA\u665A\u52A0\u573A\u76F4\u64AD|\u9605\u8BFB\u91CF\u7FFB\u500D|\u65E5\u66F4\u4E0D\u80FD\u65AD|\u79C1\u57DF\u62C9\u6EE1|\u7FA4\u91CC\u6D3B\u8DC3\u4E0B|\u62BD\u5956\u53C8\u7FFB\u8F66|\u5468\u672B\u76EF\u6570\u636E|\u590D\u76D8\u5199\u7EC6\u70B9|\u518D\u8D77\u4E00\u4E2A\u53F7"],["sales","\u9500\u552E","\u4ECA\u5929\u51C6\u70B9\u6536\u644A","\u6708\u5E95\u5DEE\u4E00\u5355|\u6211\u518D\u8003\u8651\u4E0B|\u4F60\u4EEC\u592A\u8D35\u4E86|\u4E0B\u5468\u4E00\u5B9A\u7B7E|\u5BA2\u6237\u5DF2\u8BFB\u4E0D\u56DE|\u63D0\u6210\u4E0B\u6708\u53D1|\u518D\u8BA9\u4E24\u4E2A\u70B9|\u4ECA\u5929\u6253\u591F\u6CA1|\u8FD9\u5355\u7B97\u8C01\u7684|\u7B49\u9886\u5BFC\u6279|\u5C3E\u6B3E\u518D\u7B49\u7B49|\u6307\u6807\u7FFB\u500D|\u540D\u5355\u518D\u626B\u4E00\u904D|\u5408\u540C\u91CD\u8D70\u6D41\u7A0B|\u5148\u9001\u4E2A\u6837\u54C1|\u62A5\u4EF7\u518D\u505A\u4E00\u7248|\u4E34\u65F6\u8981\u6BD4\u4EF7|\u5BA2\u6237\u6362\u4EBA\u4E86"],["service","\u5BA2\u670D","\u5DE5\u5355\u5DF2\u5173\u95ED","\u6211\u8981\u6295\u8BC9|\u8F6C\u4EBA\u5DE5|\u8D85\u65F6\u6263\u5206|\u7ED9\u4E2A\u89E3\u91CA|\u518D\u50AC\u4E00\u4E0B|\u6211\u8981\u627E\u9886\u5BFC|\u79D2\u56DE\u61C2\u5417|\u6392\u961F\u4E5D\u5341\u4E5D\u4EBA|\u518D\u8D54\u4E00\u5355|\u6211\u4E0D\u542C\u6D41\u7A0B|\u6EE1\u610F\u5EA6\u4E0D\u8FBE\u6807|\u5DE5\u5355\u88AB\u9000\u56DE|\u521A\u624D\u65AD\u7EBF\u4E86|\u6211\u90FD\u8BF4\u4E09\u904D\u4E86|\u8FD9\u4E5F\u7B97\u5DEE\u8BC4|\u540E\u53F0\u53C8\u5361\u4E86|\u7ED3\u675F\u8BED\u6CA1\u8BF4|\u540C\u65F6\u63A5\u516B\u4E2A"],["finance","\u8D22\u52A1","\u8FD9\u7B14\u4E0D\u62A5\u4E86","\u53D1\u7968\u627E\u4E0D\u5230\u4E86|\u4ECA\u5929\u5FC5\u987B\u4ED8\u6B3E|\u5C31\u5DEE\u4E00\u5206\u94B1|\u6708\u5E95\u8FD8\u6CA1\u7ED3\u8D26|\u62AC\u5934\u53C8\u9519\u4E86|\u62A5\u9500\u80FD\u5FEB\u70B9\u5417|\u5148\u4ED8\u540E\u8865\u5355|\u9884\u7B97\u8D85\u4E86|\u8D26\u53C8\u5BF9\u4E0D\u4E0A|\u6570\u636E\u91CD\u62C9\u4E00\u904D|\u5408\u540C\u6CA1\u76D6\u7AE0|\u53C8\u6765\u8865\u53BB\u5E74\u7684|\u7968\u8D34\u53CD\u4E86|\u51ED\u8BC1\u518D\u6253\u4E00\u6B21|\u76D8\u70B9\u5C11\u4E00\u4EF6|\u5BA1\u8BA1\u8981\u5E95\u7A3F|\u4E34\u65F6\u6539\u53E3\u5F84|\u6700\u540E\u4E00\u5F20\u7968"],["teacher","\u6559\u5E08","\u4E0B\u8BFE\u94C3\u54CD\u4E86","\u518D\u586B\u4E00\u6B21\u8868|\u622A\u56FE\u53D1\u7FA4\u91CC|\u6559\u6848\u518D\u8A8A\u4E00\u904D|\u4E34\u65F6\u6765\u68C0\u67E5|\u4E0B\u8282\u5E2E\u5FD9\u4EE3\u8BFE|\u5BB6\u957F\u7FA4\u53C8\u54CD\u4E86|\u503C\u73ED\u8868\u6539\u4E86|\u516C\u5F00\u8BFE\u63D0\u524D\u4E86|\u4F5C\u4E1A\u53C8\u6CA1\u4EA4|\u6750\u6599\u8981\u7EB8\u8D28\u7248|\u5E73\u53F0\u518D\u5F55\u4E00\u6B21|\u8BFE\u95F4\u5F00\u77ED\u4F1A|\u5468\u672B\u8981\u57F9\u8BAD|\u6253\u5361\u63A5\u9F99|\u8FD8\u5DEE\u4E00\u4EFD\u603B\u7ED3|\u5907\u8BFE\u672C\u4E0A\u4EA4|\u7167\u7247\u8981\u6A2A\u7248|\u7CFB\u7EDF\u53C8\u767B\u4E0D\u4E0A"],["nurse","\u62A4\u58EB","\u7EC8\u4E8E\u80FD\u5750\u4F1A\u513F","\u591C\u73ED\u63A5\u767D\u73ED|\u521A\u5750\u4E0B\u94C3\u54CD\u4E86|\u4E34\u65F6\u6765\u9876\u73ED|\u4EA4\u73ED\u53C8\u5EF6\u65F6|\u6392\u73ED\u8868\u91CD\u6392|\u8BB0\u5F55\u8865\u4E00\u4E0B|\u5348\u996D\u53C8\u51C9\u4E86|\u4ECA\u665A\u5927\u591C|\u7CFB\u7EDF\u5361\u4F4F\u4E86|\u8017\u6750\u518D\u6E05\u70B9|\u4F11\u606F\u65E5\u5F00\u4F1A|\u8868\u683C\u586B\u4E24\u904D|\u5E8A\u4F4D\u53C8\u6EE1\u4E86|\u4E0B\u73ED\u524D\u62A2\u6551|\u57F9\u8BAD\u8981\u7B7E\u5230|\u4EA4\u63A5\u5355\u91CD\u5370|\u591C\u91CC\u8FDE\u54CD\u4E09\u6B21|\u5047\u53C8\u8C03\u8D70\u4E86"],["rider","\u9A91\u624B","\u8FD9\u5355\u4E0D\u50AC\u4E86","\u51FA\u9910\u8FD8\u8981\u5341\u5206\u949F|\u5B9A\u4F4D\u5728\u9694\u58C1|\u7535\u68AF\u5728\u9876\u697C|\u9A6C\u4E0A\u8D85\u65F6|\u95E8\u7981\u8FDB\u4E0D\u53BB|\u5730\u5740\u586B\u9519\u4E86|\u53C8\u4E00\u4E2A\u7EA2\u706F|\u7535\u8BDD\u6253\u4E0D\u901A|\u80FD\u5E26\u74F6\u6C34\u5417|\u53EA\u5269\u4E00\u5206\u949F|\u5927\u95E8\u5728\u53E6\u4E00\u8FB9|\u5907\u6CE8\u9001\u4E0A\u697C|\u96E8\u8D8A\u4E0B\u8D8A\u5927|\u5BFC\u822A\u7ED5\u8FDC\u4E86|\u4E24\u5355\u53CD\u65B9\u5411|\u5C0F\u533A\u4E0D\u8BA9\u9A91|\u5355\u5143\u53F7\u6CA1\u5199|\u5230\u4E86\u518D\u7B49\u4E00\u4E0B"],["student","\u5B66\u751F","\u8FD9\u6B21\u4E0D\u5E26\u8EBA","\u5C0F\u7EC4\u4F5C\u4E1A\u6211\u5168\u505A|\u8001\u5E08\u6CA1\u5212\u91CD\u70B9|\u660E\u65E9\u516B\u70B9|\u518D\u6539\u4E00\u7248\u8BBA\u6587|\u7A81\u7136\u70B9\u540D|\u7EC4\u5458\u96C6\u4F53\u5931\u8054|\u987A\u4FBF\u5E2E\u6211\u7B7E\u5230|\u622A\u6B62\u63D0\u524D\u4E86|\u6C47\u62A5\u4F60\u4E0A\u5427|\u67E5\u91CD\u53C8\u7EA2\u4E86|\u9009\u8BFE\u7CFB\u7EDF\u5D29\u4E86|\u8FD9\u9898\u8D85\u7EB2\u4E86|\u671F\u672B\u8FDE\u8003\u4E09\u573A|\u6253\u5370\u5E97\u5173\u95E8\u4E86|\u5BBF\u820D\u53C8\u505C\u6C34|\u5FD8\u70B9\u63D0\u4EA4\u4E86|\u5BFC\u5E08\u56DE\u4E2A\u95EE\u53F7|\u91CD\u62BD\u7B54\u8FA9\u987A\u5E8F"]].map(([i,t,e,n])=>({id:i,name:t,reply:e,lines:n.split("|")})),Dh=i=>Hl.find(t=>t.id===i)||Hl[0];function Uh(i,t=Dh(i.job),e=0){let n=i.cursors?.[t.id],s=((Number.isSafeInteger(n)&&n>=0?n:0)+e)%t.lines.length;return{job:t,index:s,line:t.lines[s]}}function _o(i,t){return i.job=t.job.id,i.cursors={...i.cursors,[i.job]:(t.index+1)%t.job.lines.length},i.memoOn=!1,t}var Wl=class{constructor(){Kn(this,"lastPunch",-1/0);Kn(this,"buttons",new Set);Kn(this,"pair",null);Kn(this,"until",0)}reset(){this.lastPunch=-1/0,this.buttons.clear(),this.cancelTouch()}cancelTouch(){this.pair=null,this.until=0}punched(t){this.lastPunch=t,this.cancelTouch()}touch(t,e,n=0){if(!t?.touch||!e.touch||t.moved||t.item||e.item)return;let s=e.t-this.lastPunch<340?18:52;e.t<t.t||e.t-t.t>s||Math.abs(t.x-e.x)<Math.min(58,n*.14)||(this.pair=[t,e],this.until=e.t+360)}update(t){return this.pair&&(this.pair.some(e=>e.moved)||t-this.pair[1].t>185)&&this.cancelTouch(),this.buttons.size>0||this.until>t}consume(t){if(!this.pair)return!1;for(let e of this.pair)t.delete(e.id);return this.pair=null,!0}};var xo=new P;function Cn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xo.copy(t),xo[n]=0,xo.normalize();let c=.5*o/(o+a),h=1-xo.angleTo(i)/l;return Math.sign(xo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var qn=class i extends ln{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,_=f.length/6,m=new P,g=.5/o;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:m.set(1,0,0),u[x+0]=Cn(m,c,"z","y",r,n),u[x+1]=1-Cn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),u[x+0]=1-Cn(m,c,"z","y",r,n),u[x+1]=1-Cn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),u[x+0]=1-Cn(m,c,"x","z",r,t),u[x+1]=Cn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),u[x+0]=1-Cn(m,c,"x","z",r,t),u[x+1]=1-Cn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),u[x+0]=1-Cn(m,c,"x","y",r,t),u[x+1]=1-Cn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),u[x+0]=Cn(m,c,"x","y",r,t),u[x+1]=1-Cn(m,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Xl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se,c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let _=0;_<u.count;++_)f.push(u.getX(_)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let m=0;m<o[h].length;++m)u.push(o[h][m][d]);let _=cd(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function cd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ce(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let _=0;_<e;_++){let m=h.getComponent(d,_);a.setComponent(d+f,_,m)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ee=Math.PI,ts=Ee*2;function we(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new gs(n);return s.colorSpace=Oe,s.anisotropy=4,s}var ve=(i,t=.12,e=.45,n={})=>new Vn({color:i,metalness:t,roughness:e,...n}),yn=(i,t=null)=>new Ae({color:i,map:t});function vn(i,t,e,n=0,s=0,r=0){let o=new $t(t,e);return o.position.set(n,s,r),i.add(o),o}function te(i,t,e,n,s,r,o,a,l=0){return vn(i,l?new qn(r,o,a,3,l):new ln(r,o,a),t,e,n,s)}var es=(i,t,e,n,s,r,o)=>vn(i,new Je(r,o),t,e,n,s);function Ri(i){let t=new Set,e=new Set;i.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),e.forEach(n=>n.dispose());for(let n of t)n.map&&!n.map.shared&&n.map.dispose(),n.dispose();i.removeFromParent()}function Nh(i){let t=new Map;for(let e of i.children)e.isMesh&&!e.material.transparent&&(t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(e));for(let[e,n]of t){if(n.length<3)continue;let s=n.map(r=>{r.updateMatrix();let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry;return o.applyMatrix4(r.matrix),o});i.add(new $t(Xl(s),e));for(let r of n)r.geometry.dispose(),i.remove(r);s.forEach(r=>r.dispose())}}var As=we(128,128,i=>{let t=i.createRadialGradient(64,64,1,64,64,64);for(let[e,n]of[[0,1],[.15,.56],[.42,.18],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)});As.shared=!0;function xr(i,t,e,n,s,r,o,a=.3){let l=new ni({map:As,color:s,opacity:a,transparent:!0,blending:Gn,depthWrite:!1}),c=new Mi(l);return c.scale.set(r,o,1),c.position.set(t,e,n),i.add(c),c}var ai=i=>"#"+i.toString(16).padStart(6,"0"),yo=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function yx(i){let t=go[i],e=yo(6023+i);return we(2048,1024,(n,s,r)=>{let o=n.createLinearGradient(0,60,0,r);o.addColorStop(0,ai(t.back)),o.addColorStop(.54,ai(t.haze)),o.addColorStop(.87,ai(t.side)),n.fillStyle=o,n.fillRect(0,0,s,r),n.fillStyle="#fffada";for(let a=0;a<420;a++)n.globalAlpha=e()*.7,n.fillRect(e()*s,e()*r*.65,e()*3,1.5);if(i!==1&&(n.globalAlpha=.95,n.fillStyle=i?"#ffd8fc":"#ffddb2",n.shadowBlur=85,n.shadowColor=ai(t.glow),n.beginPath(),n.arc(1350,390,i?144:82,0,ts),n.fill(),n.shadowBlur=0,i===2)){n.fillStyle="#512780";for(let a=0;a<9;a++)n.fillRect(1200,410+12*a,300,2+a*.7)}for(let a=0;a<4;a++){let l=-20;for(;l<s;){let c=42+e()*96,h=95+e()*385+(3-a)*50,f=r-h,d=n.createLinearGradient(0,f,0,r);d.addColorStop(0,["#22345a","#1b2a49","#0f192d","#090f1d"][a]),d.addColorStop(1,ai(t.back)),n.globalAlpha=.46+a*.18,n.fillStyle=d,n.fillRect(l,f,c,h),e()<.55&&(n.fillRect(l+10,f-20,c-23,20),n.fillRect(l+17,f-62,3,50),n.fillStyle="#ff455b",n.fillRect(l+16,f-63,5,5));for(let u=0;u<h-25;u+=13)for(let _=6;_<c-8;_+=12)e()<.45&&(n.fillStyle=e()>.4?ai(t.glow):e()<.4?"#ffcf81":"#ffc8af",n.globalAlpha=.12+e()*.7,n.fillRect(l+_,f+u+10,7,i===1?2:5));if((i===1||e()<.4)&&(n.globalAlpha=.65,n.fillStyle=ai(t.glow),n.fillRect(l,f,c,4),i===1))for(let u=0;u<h;u+=40)n.fillRect(l,f+u,c,4);l+=c+e()*15}}n.globalAlpha=.64,n.fillStyle="#070b18",n.fillRect(0,0,s,r)})}function hd(i,t){let e=we(1024,1024,(n,s,r)=>{let o=yo(31);n.fillStyle=t?"#1e191c":"#241736",n.fillRect(0,0,s,r);for(let l=0;l<25e3;l++)n.fillStyle=o()>.5?"#ffffff11":"#00000010",n.fillRect(o()*s,o()*r,3,1);n.translate(s/2,r/2);let a=(l,c,h)=>{n.lineWidth=c,n.strokeStyle=h,n.beginPath(),n.arc(0,0,l,0,ts),n.stroke()};if(t){for(let l=-480;l<=480;l+=96){n.fillStyle="#080913",n.fillRect(l-2,-512,4,1024),n.fillRect(-512,l-2,1024,4);for(let c=-480;c<=480;c+=96)n.fillStyle="#616063",n.fillRect(l+7,c+7,5,5)}a(189,33,"#08070d"),a(210,3,"#cf633b");for(let l=0;l<48;l++)n.rotate(ts/48),n.fillStyle=l%6?"#fd9b1b":"#ebe3ba",n.beginPath(),n.moveTo(-8,176),n.lineTo(7,176),n.lineTo(17,201),n.lineTo(1,201),n.fill();a(146,4,"#fff2d3"),n.fillStyle="#b4977b",n.font="900 48px Arial",n.textAlign="center",n.fillText("BURN OUT",0,17)}else{for(let l of[126,145,206,210,362])a(l,l===145?5:2,l===145?"#dda1fd":"#f8bc75");for(let l=0;l<16;l++)n.rotate(ts/16),n.fillStyle="#624371",n.fillRect(-1,150,2,285),n.save(),n.translate(0,181),n.rotate(Ee/4),n.fillStyle="#d3ae74",n.fillRect(-5,-5,10,10),n.restore();n.fillStyle="#f3d19e",n.textAlign="center",n.font="italic 900 39px Arial",n.fillText("LAST CALL",0,14)}});es(i,ve(16777215,.3,t?.56:.27,{map:e}),0,-2.58,0,14,14).rotation.x=-Ee/2}function vx(i){let t=ve(2432289,.52),e=ve(10112292,.44),n=ve(5857650,.65),s=ve(11087635,.36),r=ve(14519079,.46),o=yn(16749861),a=yn(16733713),l=yn(2364961),c=(m,g,p,x,y,v)=>vn(i,new Ie(y,y,v,16),m,g,p,x),h=(m,g,p,x,y,v)=>{let T=c(m,g,p,x,y,v);return T.rotation.x=Ee/2,T},f=(m,g,p)=>vn(i,new wi(new ii(g.map(x=>new P(...x))),22,p,10),m),d=yn(16777215,we(256,256,(m,g,p)=>{m.fillStyle="#ebbf81",m.fillRect(0,0,g,p),m.translate(128,128),m.fillStyle="#332631",m.font="bold 26px Arial",m.textAlign="center",m.fillText("BAR",0,69);for(let x=0;x<25;x++)m.save(),m.rotate((x-12)*.185),m.fillStyle=x>=18?"#bf3019":"#28171a",m.fillRect(-3,-116,6,x%3?17:31),m.restore();m.rotate(1.285),m.fillStyle="#bd1010",m.fillRect(-5,-96,10,125),m.fillStyle="#311716",m.beginPath(),m.arc(0,0,14,0,ts),m.fill()})),u=yn(16777215,we(768,112,(m,g,p)=>{m.fillStyle="#301b14",m.fillRect(0,0,g,p),m.fillStyle="#f29a24";for(let x=-1;x<11;x++){let y=x*78;m.beginPath(),m.moveTo(y,0),m.lineTo(y+39,0),m.lineTo(y+101,p),m.lineTo(y+62,p),m.fill()}m.fillStyle="#201c20",m.fillRect(171,0,427,p),m.fillStyle="#ffe2a4",m.font="italic 900 71px Arial",m.textAlign="center",m.fillText("BURN OUT",384,82)})),_=we(1536,1280,(m,g,p)=>{let x=yo(62),y=m.createLinearGradient(0,0,0,p);for(let[v,T]of[[0,"#0d101a"],[.67,"#321b22"],[.81,"#b54018"],[1,"#401927"]])y.addColorStop(v,T);m.fillStyle=y,m.fillRect(0,0,g,p);for(let v=0;v<g;v+=48)m.fillStyle="#140d1a55",m.fillRect(v,0,18,p),m.fillRect(v,0,3,p);for(let v=0;v<p;v+=108)m.fillStyle="#130f1a",m.fillRect(0,v,g,11);m.fillStyle="#ffbd60";for(let v=0;v<440;v++)m.globalAlpha=.38+x()*.62,m.fillRect(x()*g,x()*p,1+x()*2,x()*7)});es(i,new Ae({map:_,fog:!1}),0,6,-13,36,30),hd(i,!0);for(let m of[-1,1]){for(let x=0;x<3;x++){let y=m*[3.54,6.94,10.13][x],v=[-7.25,-7.88,-8.9][x],T=[.85,1.24,.78][x];c(e,y,.72,v,T,9.1);for(let C of[-1.73,1.97,2.36,4.61])c(t,y,C,v,T+.085,.2);for(let C of[-1.59,2.2,4.47])c(r,y,C,v,T+.03,.083);for(let C=-2;C<=2;C++){let A=C*.48,b=y+Math.sin(A)*T,M=v+Math.cos(A)*T;te(i,t,b,.19,M,.32*T,3.22,.13).rotation.y=A,te(i,C%2?a:o,b+Math.sin(A)*.083,.2,M+Math.cos(A)*.083,.138*T,3.06,.066).rotation.y=A}if(f(x===1?a:e,[[y,5.14,v],[y,5.75,v],[y-m*.28,6.02,v],[y-m*1.07,6.06,v],[y-m*1.31,6.39,v],[y-m*1.32,13.02,v]],.27),xr(i,y,.3,v+T+.14,16733451,2.95,5,.62),x===1)continue;let E=v+T+.14;h(t,y,3.3,E,.68,.34),h(r,y,3.3,E+.21,.594,.115),vn(i,new eo(.51,32),d,y,3.3,E+.28);for(let C of[0,Ee/2,Ee,Ee*1.5])h(n,y+Math.cos(C)*.621,3.3+Math.sin(C)*.621,E+.23,.043,.111)}let g=m*4.83;for(let x of[0,.59])f(x?s:r,[[g+m*x,-4,-5.19],[g+m*x,.59,-5.19],[g+m*x,1.03+x,-5.19],[g+m*(x-.17),1.25+x,-5.19],[m*4.15,1.25+x,-5.19],[m*3.72,1.62+x,-5.19],[m*3.71,4,-5.19]],.139);h(t,g,.22,-4.89,.21,.63),vn(i,new Si(.469,.068,7,24),s,g,.22,-4.51);for(let x=0;x<3;x++)te(i,s,g,.22,-4.51,.9,.078,.075).rotation.z=x*Ee/3;h(r,g,.22,-4.447,.102,.11),f(t,[[m*2.19,-3,-7],[m*2.19,1.29,-7],[m*2.16,2.35,-7],[m*1.9,2.65,-7],[m*.7,2.7,-7],[m*.43,3,-7],[m*.43,7,-7]],.2);for(let x=0;x<5;x++){let y=-1.7+x*.76;c(n,m*2.2,y,-7,.239,.09)}for(let x of[-1.87,-1.19])c(t,m*5,x,-3.8,.13,1.2),c(r,0,x,-3.82,.055,13.6).rotation.z=Ee/2;for(let x of[2.88,5,6.76]){te(i,t,m*x,-1.77,-3.76,.2,1.66,.31);for(let y=0;y<3;y++)te(i,r,m*x,-1.91+y*.27,-3.59,.21,.096,.03).rotation.z=.27}for(let x=0;x<3;x++){let y=m*(5.24+.28*x);x===1&&te(i,t,y,2.9,-4.86,1.26,.86,.25),te(i,o,y,2.85+x*.05,-4.69,.14,.52,.04).rotation.z=-.38*m}let p=m*8.52;c(t,p,.6,-7,.35,15);for(let x=0;x<6;x++){let y=-1.9+.91*x;c(n,p,y,-7,.425,.128),c(x%2?o:a,p,y+.1,-7,.37,.062)}}for(let[m,g]of[[-8.9,4.76],[-4.6,4.11]]){for(let p of[0,.74])te(i,t,0,g+p,m,21,.165,.36);for(let p=-12;p<12;p++)te(i,e,p*.86+.43,g+.37,m,.124,1.16,.23).rotation.z=p%2?.864:-.864;te(i,a,0,g-.109,m,21,.052,.21)}te(i,t,0,4.49,-4.41,3.59,.61,.25),es(i,u,0,4.49,-4.26,3.36,.49);for(let m=-3;m<=3;m++)te(i,n,m*.36,8.3,-8,.14,6.9,.09)}function Mx(i){let t=ve(15836227,.61,.27),e=ve(2364984,.54,.31),n=yn(16763522),s=yn(14189055),r=yn(7861756),o=new Ae({color:5390460,opacity:.28,transparent:!0,depthWrite:!1,side:xn}),a=we(2048,1536,(u,_)=>{u.translate(0,512);let g=yo(538),p=u.createLinearGradient(0,0,0,1024);for(let[x,y]of[[0,"#090a23"],[.29,"#3e2566"],[.48,"#9a48b5"],[.61,"#fa88ad"],[.75,"#462352"],[1,"#190f34"]])p.addColorStop(x,y);u.fillStyle=p,u.fillRect(0,-512,_,1536);for(let x=0;x<660;x++)u.globalAlpha=.21+g()*.78,u.fillStyle="#f8eaff",u.fillRect(g()*_,g()*1024-468,g()*3,2);u.globalAlpha=.93,u.fillStyle="#fff2cb",u.beginPath(),u.arc(771,498,123,0,ts),u.fill();for(let x=0;x<13;x++)u.fillStyle="#ad65ad",u.fillRect(630,502+x*9,285,x*.51+1);for(let x=0;x<96;x++)u.globalAlpha=.025+g()*.13,u.fillStyle="#ffd6ec",u.fillRect(g()*_,365+g()*286,74+g()*390,1+g()*5);for(let x=0;x<3;x++)for(let y=-28;y<_;){let v=136+g()*256+(3-x)*39,T=18+g()*54,E=1024-v;u.globalAlpha=.63+.14*x,u.fillStyle=["#543865","#352655","#1a1537"][x],u.fillRect(y,E,T,v),u.fillRect(y+6,E-14,T-12,17),g()>.64&&(u.fillRect(y+T*.5,E-69,2,59),u.fillStyle="#ff8a9c",u.fillRect(y+T*.5,E-69,2,4)),u.fillStyle=g()>.46?"#c687ff":"#6fa5ea";for(let C=0;C<v;C+=13)u.globalAlpha=.14+g()*.42,u.fillRect(y+2,E+C,T-4,3);y+=T+4}});es(i,new Ae({map:a,fog:!1}),0,4.725,-16,39,29.25),hd(i,!1);let l=4.85;for(let[u,_,m]of[[-2.39,.086,t],[-1.88,.019,s],[-1.03,.042,t],[-.963,.021,n]])vn(i,new Si(l,_,6,40,Ee),m,0,u,0).rotation.x=-Ee/2;vn(i,new Ie(l,l,1.36,48,1,!0,-Ee/2,Ee),o,0,-1.71,0).rotation.y=Ee;for(let u=-5;u<=5;u++){let _=u*Ee/10;te(i,e,Math.sin(_)*l,-1.72,-Math.cos(_)*l,.099,1.51,.16).rotation.y=-_}let c=new ze;i.add(c),c.position.set(0,3.67,-5.2),c.rotation.x=1.25;for(let[u,_,m]of[[3.37,.122,t],[3.239,.047,n],[3.65,.026,s],[2.93,.028,n]])vn(c,new Si(u,_,7,72),m);for(let u=0;u<36;u++){let _=u*ts/36;te(c,u%3?t:n,3.095*Math.sin(_),3.095*Math.cos(_),0,u%3?.035:.085,u%3?.126:.27,.046).rotation.z=-_}Nh(c),c.updateMatrix();for(let u of[...c.children])u.applyMatrix4(c.matrix),i.add(u);i.remove(c);let h=u=>yn(16777215,we(640,352,(_,m,g)=>{let p=u?"#64defb":"#ff9bcf",x=_.createLinearGradient(0,0,m,g);x.addColorStop(0,"#201738"),x.addColorStop(.66,"#3b255f"),x.addColorStop(1,"#121939"),_.fillStyle=x,_.fillRect(0,0,m,g),_.strokeStyle=p,_.lineWidth=5,_.strokeRect(3,3,m-6,g-6),_.fillStyle="#ded8ff",_.font="bold 31px Arial",_.fillText("LAST CALL",30,51),_.fillStyle=p,_.font="bold 41px monospace",_.textAlign="right",_.fillText(u?"+38.6%":"\u221271.2%",m-28,53);for(let v=1;v<6;v++)_.fillStyle="#e2e5ff23",_.fillRect(28,42+v*49,m-56,2);let y=[.18,.25,.21,.43,.33,.64,.53,.79,.68,.89];_.lineJoin="round",_.lineWidth=8,_.beginPath();for(let[v,T]of y.entries()){let E=u?1-T:T;_.lineTo(31+v*63.8,83+E*193),_.fillStyle=p+"52",_.fillRect(25+v*63.8,111+E*198,23,208-E*198)}_.stroke(),_.fillStyle="#ffffff15";for(let v=0;v<g;v+=10)_.fillRect(0,v,m,1)})),f=h(!1),d=h(!0);for(let u of[-1,1]){for(let _ of[2.72,5.85,9.3,12.65])te(i,e,u*_,.8,-8.55,.14,16,.29),te(i,n,u*_,.8,-8.392,.039,16,.03);te(i,t,0,4.5+u*1.2,-8.5,26,.095,.125);for(let _ of[0,1]){let m=u*(3.69+4.42*_),g=1.08+.55*_,p=-4.99-.78*_,x=u>0!=!!_?f:d;es(i,x,m,g,p,3.08,1.694).rotation.y=-u*.47;for(let y of[-.956,.956])te(i,t,m,g+y,p,3.13,.045,.052).rotation.y=-u*.47;xr(i,m,g,p+.13,_?16734607:9779199,4.23,2.5,.28)}for(let _=0;_<3;_++){let m=u*(4.28+.51*_),g=3.69+.13*_;te(i,e,m,g,-3.7,.422,.14,7.65).rotation.z=u*.18,te(i,_===1?s:n,m,g-.1,-3.7,.077,.045,7.67).rotation.z=u*.18}for(let _=0;_<4;_++){let m=u*(1.14+_*.84),g=4.69-_*.21;te(i,n,m,g+4,-7,.016,8,.016),vn(i,new so(.124,0),_%2?n:r,m,g,-7).scale.y=1.8}xr(i,u*2.47,3.08,-4.6,16747483,4,2,.32)}}function ud(i,t){let e=new ze;if(i.add(e),t===1||t===2){let d=t===1?2954272:3216200;return i.background=new Ft(d),i.fog=new rr(d,t===1?.046:.042),t===1?vx(e):Mx(e),Nh(e),e}let n=go[t],s=ve(1712948,.65),r=ve(4281706,.66),o=yn(n.glow),a=yn(n.side),l=yn(16774358);i.background=new Ft(n.back),i.fog=new rr(n.back,.044),es(e,new Ae({map:yx(t),fog:!1}),0,.12,-14,42,21);let c=we(1024,1024,(d,u,_)=>{let m=yo(72);d.fillStyle="#101c34",d.fillRect(0,0,u,_);for(let g=0;g<25e3;g++)d.fillStyle=m()>.5?"#ffffff16":"#00000017",d.fillRect(m()*u,m()*_,m()*4,2);d.translate(512,512),d.lineWidth=4;for(let g of[138,162,282,300,424])d.strokeStyle=g===162?"#dfddd6":ai(g===300?n.side:n.glow),d.beginPath(),d.arc(0,0,g,0,ts),d.stroke();for(let g=0;g<120;g++)d.rotate(Ee/60),d.fillStyle=g%10?"#78879b":ai(n.side),d.fillRect(-2,284,4,g%10?10:28);d.textAlign="center",d.font="900 56px Arial",d.fillStyle="#dfddd6",d.fillText("OFF DUTY",0,20)});es(e,ve(16777215,.36,.52,{map:c}),0,-2.58,0,14,14).rotation.x=-Ee/2;let h=ve(n.side,.24,.3);for(let d=0;d<4;d++){let u=-2.17+d*.54,_=d===3?h:d===0?ve(n.glow,.21):ve(9609123);vn(e,new Ie(.055,.055,10,12),_,0,u,-4.3).rotation.z=Ee/2;for(let m of[-1,1])vn(e,new Ie(.055,.055,11,12),_,m*5,u,1.2).rotation.x=Ee/2,te(e,s,m*3.58,u,-4.3,.34,.16,.17,.054)}for(let d of[-1,1]){te(e,s,d*5,-1.26,-4.3,.46,2.6,.48,.13),te(e,h,d*4.86,-1.38,-4.11,.46,2.25,.56,.14);for(let u=0;u<6;u++){let _=d*(3.4+u*2.8),m=-7.6;te(e,s,_,.67,m,.38,11,.7),te(e,u%2?a:o,_,.8,m+.37,.075,9,.04),xr(e,_,.8,m+.42,u%2?n.side:n.glow,.7,10,.24),te(e,s,_+d*1.26,1.4,m-.4,.17,8,.24).rotation.z=d*.37}for(let u=0;u<5;u++){let _=d*(2.94+u*.47),m=2.63+u*.065;te(e,r,_,m,-3.3,.4,.42,.54,.04),vn(e,new Ie(.177,.17,.16,16),l,_,m,-2.97).rotation.x=Ee/2}xr(e,d*3.7,2.7,-2.8,d>0?n.side:n.glow,5,2.4,.52),xr(e,d*3.7,2.7,-2.72,16772562,3.7,.95,.56);for(let u=0;u<3;u++){let _=-5.5+u*3.2;te(e,r,0,3.8,_,18,.25,.58),te(e,u%2?a:o,d*3.75,3.66,_,5.45,.06,.32)}for(let u=0;u<5;u++)te(e,s,0,-2.9+u*.9,-8,31,.086,.12);for(let u=0;u<4;u++)te(e,d>0?a:o,d*(3.05+u*.25),.86,-4.5,.12,.55,.13).rotation.z=d*-.47}let f=we(1024,160,d=>{d.fillStyle="#090f1b",d.fillRect(0,0,1024,160),d.fillStyle=ai(n.glow),d.font="italic 900 94px Arial",d.textAlign="center",d.fillText(n.tagline,512,117);for(let u=0;u<10;u++)d.globalAlpha=.3,d.fillStyle="#000",d.fillRect(0,16*u,1024,4)});for(let d of[-1,1])es(e,yn(16777215,f),d*6.22,1.85,-6.4,3.86,.6);return Nh(e),e}function fd(i){let t=we(512,208,(n,s,r)=>{n.fillStyle="#ffdd52",n.fillRect(0,0,s,r),n.fillStyle="#f1b928",n.fillRect(0,0,s,38),n.font="bold 25px Arial",n.fillStyle="#663626",n.fillText("TO DO   /   18:00",19,29),n.font='900 106px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif',n.textAlign="center",n.fillStyle="#34171c",n.fillText(i,256,161,462),n.beginPath(),n.moveTo(s,r-38),n.lineTo(s,r),n.lineTo(s-42,r),n.closePath(),n.fillStyle="#d38527",n.fill()}),e=new $t(new Je(i.length>=6?1.39:1.19,.49),ve(16777215,0,.86,{map:t,side:xn,emissive:3548176}));return e.position.set(-.08,-1.02,.89),e.rotation.z=.095,e}var vo=matchMedia("(prefers-reduced-motion: reduce)").matches;function bx(i){let t=new ze,e=(c,h,f=0,d=0,u=0,_=null)=>{let m=new $t(c,new Vn({color:h,map:_,roughness:.36,metalness:.18}));return t.add(m),m.position.set(f,d,u),m},n=(c,h,f,...d)=>e(new qn(c,h,f,3,.055),...d),s=(c,h,f,...d)=>e(new Ie(c,h,f,28),...d),r=(c,h,...f)=>{let d=s(c,c,h,...f);return d.rotation.x=Math.PI/2,d},o=16755722,a=15802430,l=3609387;if(i==="C")s(.37,.265,.85,16774088),s(.36,.301,.46,46223),s(.415,.43,.1,l,0,.43),s(.365,.4,.1,9586741,0,.52),r(.176,.03,16774861,0,0,.35),n(.066,.24,.03,15471430,0,0,.38),n(.24,.066,.03,15471430,0,0,.38);else if(i==="A"){r(.43,.28,a),r(.36,.04,16767389,0,0,.16);for(let c of[-1,1])n(.09,.52,.046,a,0,0,.204).rotation.z=c*.78,n(.11,.22,.14,l,.23*c,-.39).rotation.z=c*.5,s(.135,.21,.16,o,.34*c,.38).rotation.z=-c*.72}else{let c=i==="G",h=we(256,320,f=>{if(f.fillStyle=c?"#ffd531":"#fff8d9",f.fillRect(0,0,256,320),f.fillStyle=c?"#a45405":"#ed2530",f.fillRect(0,0,256,93),f.textAlign="center",f.font="1000 57px sans-serif",f.fillStyle="#fffbe4",f.fillText(c?"\u53CC \u85AA":"\u52A0\u73ED\u5355",128,69),c)f.font="900 165px Arial",f.fillStyle="#ad5102",f.fillText("\xA5",128,263);else{f.fillStyle="#b0977a";for(let d=0;d<5;d++)f.fillRect(24,120+d*36,d%2?130:208,11);f.translate(145,214),f.rotate(-.32),f.fillStyle=f.strokeStyle="#ef1824",f.lineWidth=11,f.strokeRect(-84,-42,168,84),f.fillText("\u6025\u4EF6",0,21)}});n(.8,1,.1,c?o:11813688),e(new Je(.755,.955),16777215,0,0,.054,h),n(.31,.105,.15,c?16773547:5597058,0,.49)}return t}var ql=class{constructor(){this.scene=new Yi,this.camera=new Ti(-1,1,1,-1,.1,2e3),this.camera.position.z=800;let t=new Ki(16773573,2.6);t.position.set(-3,5,5),this.scene.add(t,new $i(16775935,16761267,2.1)),this.pool=new Map,this.active=new Map}clear(){for(let{mesh:t,label:e,glow:n}of this.active.values())t.removeFromParent(),n.removeFromParent(),e.remove();this.active.clear()}add(t){let e=t.type+t.side,n=new Set(this.active.values()),s=e;for(let o=1;n.has(this.pool.get(s));o++)s=e+"-"+o;if(!this.pool.has(s)){let o=bx(t.type),a=new Mi(new ni({color:mo[t.type][3],map:As,depthWrite:!1,blending:Gn})),l=document.createElement("b");l.className="loot",l.dataset.type=t.type,l.style.color=mo[t.type][3],l.innerHTML='<span></span><small></small><i aria-hidden="true"></i>',this.pool.set(s,{mesh:o,glow:a,label:l})}let r=this.pool.get(s);r.label.classList.toggle("demo",t.demo),this.active.set(t,r),this.scene.add(r.mesh,r.glow),document.querySelector("#game").append(r.label)}pick(t,e){for(let[n,{mesh:s,label:r}]of this.active){if(n.gone)continue;let o=r.getBoundingClientRect();if(t>=o.left&&t<=o.right&&e>=o.top&&e<=o.bottom||Math.hypot(t-s.position.x,e+s.position.y)<this.size*.82)return n}}draw(t,e){if(e.over||!e.extra.lanes.length&&!this.active.size){this.active.size&&this.clear();return}let n=innerWidth,s=innerHeight,r=this.size=Math.max(49,Math.min(95,n*.17,s*.14));Object.assign(this.camera,{right:n,bottom:-s,top:0,left:0}),this.camera.updateProjectionMatrix();for(let[o,{mesh:a,glow:l,label:c}]of this.active){if(o.gone&&!vo){o.sent??=e.time;let h=(e.time-o.sent)/.38;if(h<1){c.remove(),l.removeFromParent(),o.from??=a.position.clone(),a.position.copy(o.from),a.position.x+=o.side*n*.45*h,a.position.y+=s*(1.25*h-.54*h*h),a.rotation.z+=o.side*.26,a.rotation.x=h*5,a.scale.setScalar(r*(1-h));continue}}e.extra.lanes.includes(o)||(this.active.delete(o),a.removeFromParent(),l.removeFromParent(),c.remove())}for(let o of e.extra.lanes){if(o.gone)continue;this.active.has(o)||this.add(o);let{mesh:a,label:l,glow:c}=this.active.get(o),[h,f]=Nl(o.type,e);l.children[0].textContent!==h&&(l.children[0].textContent=h),l.children[1].textContent!==f&&(l.children[1].textContent=f),l.style.setProperty("--reach",r*.54+"px"),l.style.setProperty("--travel",-o.side*r*.85+"px");let d=(e.time-o.start)/e.extra.duration,u=vo?1:Math.min(1,(e.time-o.start)*2.7),_=n*.5+o.side*Math.min(n*.37,s*.49)*(.67+.33*u),m=s*(.58-.16*(2*u-u*u)+(vo?0:.052*Math.cos(6.28*d+o.side)+.09*d));a.position.set(_,-m,0),a.scale.setScalar(r*(.36+.64*u)),a.rotation.set(-.16,vo?0:.34*Math.sin(11*d),o.side*(.15+(vo?0:.12*Math.sin(d*6)))),c.position.set(_,-m,-r),c.scale.setScalar(r*2.5),l.style.transform="translate("+Math.round(_)+"px,"+Math.round(m+r*.5)+"px) translateX(-50%)"}t.autoClear=!1,t.clearDepth(),t.render(this.scene,this.camera),t.autoClear=!0}};function dd(i){let t=we(1024,1024,n=>{let s=Math.PI*2;n.translate(512,512),n.shadowColor=n.fillStyle=n.strokeStyle=i.trial.color,n.lineCap="round";let r=(o,a,l,c)=>{n.lineWidth=c,n.beginPath(),n.arc(0,0,o,a,l),n.stroke()};for(let o of[26,4]){n.shadowBlur=o,n.globalAlpha=o===4?.64:.85;for(let a=0;a<24;a++)if(n.rotate(s/24),i.kind===0)n.fillRect(-28,-418,56,9),n.fillRect(-28,-393,12,12),a%3===0&&n.fillRect(6,-389,21,52);else if(i.kind===1)n.beginPath(),n.moveTo(-30,-370),n.lineTo(0,-432),n.lineTo(30,-370),n.stroke();else if(i.kind===2)n.fillRect(-5,-414,10,a%2?21:64),a||r(431,0,s,8);else if(i.kind===3)for(let l=0;l<4;l++)n.fillRect(l*18-23,-356,8,-30-72*Math.cos(a+l*.23)**4);else i.kind===4?(n.beginPath(),n.moveTo(-40,-444),n.lineTo(9,-345),n.lineTo(30,-404),n.closePath(),n.fill()):(a%2&&r(406,0,.38,10),n.fillRect(-5,-440,10,a%3?64:122));for(let a=0;a<=i.act;a++)for(let l=0;l<6;l++)n.rotate(s/6),r(317-a*18,a*.29,a*.29+.76,5+a*2)}}),e=new $t(new Je(6.56,6.56),new Ae({map:t,transparent:!0,blending:Gn,depthWrite:!1,fog:!1}));return e.position.set(0,.06,-2.32),e}var ke=Math.PI,sn=[-1,1],le=Math.sin,Pn=Math.cos,li=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function Sx(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}var wx=[["#f8d79a","#f24417","#c6803c","#5bfff1","#d52917","#ff4323"],["#eef5fd","#16949d","#58adb0","#fdd436","#2f4f85","#09b3b4"],["#e73d28","#ffd239","#902916","#ffec49","#761419","#d93f28"],["#27afa3","#efecb6","#135860","#92ff45","#254549","#238d7b"],["#505498","#ffc32b","#292749","#ff69e5","#482563","#9f4bbf"],["#382237","#ffb834","#a16032","#ff5347","#400e29","#9f1a36"],["#5a93c8","#ffb422","#345480","#ffdf54","#be3d1f","#fa882c"],["#ef836f","#4f2540","#ac4460","#ff71ad","#7d2539","#e93d5c"],["#36b0bd","#e6f9e3","#166887","#b3fcff","#19496c","#2db9c1"],["#fea93e","#e15138","#843024","#ff7c52","#671b2e","#cc2930"],["#dbb626","#272d43","#736037","#6cffe1","#495056","#d89f2c"],["#213d55","#e8b75d","#6d8898","#00ffec","#1e3645","#235f7f"],["#553790","#67fbd6","#362158","#81fff7","#442c7a","#7d5ac4"],["#a5bfd1","#f04e27","#47657b","#ff9062","#a63722","#fa3b2c"],["#bc4341","#ffc048","#6c152c","#ff794e","#66182b","#b41f36"],["#ca3927","#edd098","#56252c","#fff3a7","#631827","#bf341a"],["#383b49","#d9834f","#73707b","#f97739","#282632","#a64426"],["#e4a741","#eeefbd","#965026","#ff4036","#2c1a22","#642334"]];function Fh(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function pd(i){let t=new gs(i.canvas);return t.colorSpace=Oe,t}function Tx(i){let t=Fh(384,384);t.fillStyle="#fbfafa",t.fillRect(0,0,384,384);for(let e=0;e<4600;e++)t.fillStyle=e%2?"#51322017":"#fffefd77",t.fillRect(i()*384,i()*384,.3+i()*1.75,.4+i()*1.6);for(let e=0;e<190;e++)t.save(),t.translate(i()*384,i()*384),t.rotate(-.3+i()*.72),t.fillStyle="#5c422c30",t.fillRect(0,0,1+i()**3*21,.25+i()*.8),t.restore();for(let e=0;e<4;e++){t.translate(384,0),t.rotate(ke/2);let n=t.createLinearGradient(0,0,0,32);n.addColorStop(0,"#602b2044"),n.addColorStop(1,"#85675400"),t.fillStyle=n,t.fillRect(0,0,384,32);for(let s=0;s<76;s++){let r=i()**4*11+.45,o=i()*384,a=i()**3*14;t.fillStyle="#40343284",t.fillRect(o,a,r,.7+i()*2.1),t.fillStyle="#ffffffca",t.fillRect(o,a+2.2,r,.75)}}return pd(t)}function Ax(){let i=[],t=[],e=[];for(let c=0;c<=32;c++)for(let h=0;h<=48;h++){let f=(2*c/32-1)*.525,d=Math.max(0,Math.abs(f)-.525+.145),u=(2*h/48-1)*(.867-.145+Math.sqrt(Math.max(0,.145*.145-d*d))),_=1-(u/.867)**2*.57-(f/.525)**2*.43;if(i.push(u,f,.623+_*.054),t.push(.5+u/(2*.867),.5+f/(2*.525)),c===0||h===0)continue;let m=49*c+h;e.push(m-48-2,m-48-1,m-1,m-48-1,m,m-1)}let l=new Se;return l.setAttribute("position",new Yt(i,3)),l.setAttribute("uv",new Yt(t,2)),l.setIndex(e),l.computeVertexNormals(),l}var Oh=class{constructor(t,e,n){this.c=Fh(480,300),this.dots=Fh(80,50),this.map=pd(this.c),this.map.generateMipmaps=!1,this.map.minFilter=mn,this.id=t,this.tint=e,this.r=n,this.breaks=[],this.last=-1,this.refresh=!0}crack(t,e,n,s){if(this.dx=li(t,-.86,.86)/.86,this.dy=li(e,-.52,.52)/.52,s>.91&&n<.7)return;let r=this.r,o=240+this.dx*233,a=150-this.dy*146;this.breaks.length>=9&&this.breaks.shift();let c=[];for(let h=0;h<5;h++){let f=h*ke*.4+r()*.8,d=(16+r()*46)*(1-s*.57+n*.93),u=o,_=a;for(let m=0;m<4;m++){let g=f+r()*1.27-.63,p=u+Pn(g)*d/4,x=_+le(g)*d/4;c.push([u,_,p,x,m===0?2.12:1.03]),m===1&&c.push([p,x,p+Pn(g+.78)*d*.33,x+le(g+.78)*d*.33,.49]),u=p,_=x}}this.breaks.push({cx:o,cy:a,lines:c,radius:3+n*5+(1-s)*6})}render(t,e,n,s,r,o,a){let l=this.c,c=this.dots,h=this.id,f=Math.floor(t*(e>.2||r?28:13));if(f===this.last&&!this.refresh&&this.dead===r)return;this.last=f,this.refresh=!1,this.dead=r;let d=e>.28||o<.18&&le(t*18)>.7,u=e>.1,_=n>.48||a>.49,m=r?"#ff4135":u?"#fff8db":_?"#ff5430":o<.26?"#ffab32":this.tint,g=(t+.573+h*.37)%3.63<.114;c.clearRect(0,0,80,50);let p=(A,b,M,I,L=m)=>{c.fillStyle=L,c.fillRect(Math.round(A),Math.round(b),Math.round(M),Math.round(I))},x=(A,b,M,I=m)=>{for(let L=0;L<52;L++){let B=L*ke/26;p(A+Pn(B)*M-1,b+le(B)*M-1,2,2,I)}},y=Math.round(le(t*2.6+h)*1.1),v=r||u?0:Math.round(le(t*1.48+h)*1.9);for(let A of sn){let b=40+A*17+v,M=19+y,I=u&&(Math.sign(this.dx)===A||e>.51);if(r)for(let L=-7;L<8;L++)p(b+L-1,M+L-1,3,3),p(b+L-1,M-L-1,3,3);else if(I)for(let L=-6;L<=6;L++)p(b-5*A+Math.abs(L)*1.5*A-1,M+L-1,4,3);else if(g&&!_)p(b-9,M,18,2);else if(h===1)p(b-11,M-4,22,8),p(b-13,M-2,26,4),p(b-10,M-2,20,4,"#031c20"),p(b-2+Math.sin(t*3)*7,M-3,4,6),A===1&&p(34,M-1,12,2),_&&p(b-8,M-8,16,2);else if(h===2&&!_){x(b,M,8);for(let L=0;L<5;L++)p(b-1,M-L-1,2,2),p(b+L*A,M+Math.round(L*.57),2,2);p(b-2,M-2,4,4),p(b-9,M-10,18,2)}else if(h===3&&!_)x(b,M,7),p(b-3+A*Math.cos(t*3),M-4,6,8),p(b-1,M-3,2,2,"#17351c"),p(b-6,M-10,11,2);else{let L=_?11:9,B=(_?.48:.33)+.14*s;for(let z=-L;z<=L;z++){let q=M-4-Math.round(z*A*B);p(b+z,q,1,_?4:3);let G=M+5+(h===2||h===4?1:0);z>=-L+2&&z<L-1&&q+4<G&&p(b+z,q+4,1,G-q-4)}if(p(b-2-A*2,M-.7,3,5,"#001621"),(h===3||h===5)&&p(b-1-A*2,M+1,1,2,"#fff3db"),_&&p(b+11*A-1,M-12,2,5),h===5&&A===1){x(b,M,11,"#ffdb6e");for(let z=0;z<4;z++)p(b+11+z,M+4*z,2,2,"#ffdb6e")}}}let T=34+y;if(r)for(let A=-13;A<=13;A++)p(A+40,T+Math.round((A+13)%6>2?1:-1),1,2);else if(u||_){for(let A=-14;A<=14;A++){let b=Math.floor((A/14)**2*4);p(A+40,T-3+b,1,8-b)}for(let A=-11;A<=11;A+=4)p(40+A,T-1,1,6,"#23161e");p(27,T+1,27,1,"#2a171e")}else if(h===4){for(let A=-15;A<=15;A++){let b=(A+15)%6,M=4-Math.abs(b-3);p(40+A,T-3,M>0?1:0,M),p(40+A,T+6-M,1,M)}for(let A of sn)p(40+A*16,T-3,2,9)}else if(o<.26)for(let A=-11;A<=11;A++)p(40+A,T+Math.round((A/11)**2*4),1,2);else{for(let A=-15;A<=15;A++){let b=T+2-Math.round((A/15)**2*5+A*.156);p(40+A,b,1,h===1||h===3?2:Math.max(2,6-Math.floor(Math.abs(A)*.31))),h!==1&&h!==3&&A%4===0&&p(40+A,b+2,1,3,"#113943")}p(53,T-8,5,2)}l.fillStyle="#03111a",l.fillRect(0,0,480,300);let E=l.createRadialGradient(236,143,12,250,152,260);if(E.addColorStop(0,m+"30"),E.addColorStop(.68,m+"0f"),E.addColorStop(1,"#060210"),l.fillStyle=E,l.fillRect(0,0,480,300),l.save(),l.imageSmoothingEnabled=!1,l.shadowColor=m,l.shadowBlur=15,l.drawImage(c.canvas,0,0,480,300),l.shadowBlur=0,d&&!r)for(let A=0;A<5;A++){let b=Math.floor(this.r()*47);l.fillStyle="#101225",l.fillRect(0,b*6,480,9),l.drawImage(c.canvas,0,b,80,1,Math.floor(this.r()*63)-32,b*6,480,8)}l.restore(),l.fillStyle="#02101b42";for(let A=0;A<300;A+=3)l.fillRect(0,A,480,1);l.fillStyle="#061a291a";for(let A=0;A<480;A+=6)l.fillRect(A,0,1,300);let C=l.createLinearGradient(0,0,8,134);C.addColorStop(0,"#a9eaff51"),C.addColorStop(1,"#747faa00"),l.fillStyle=C,l.beginPath(),l.moveTo(0,0),l.lineTo(334,0),l.quadraticCurveTo(91,61,32,203),l.lineTo(0,187),l.fill(),l.strokeStyle="#dffbff6a",l.lineWidth=3.25,l.beginPath(),l.moveTo(24,75),l.quadraticCurveTo(12,20,69,19),l.lineTo(101,18),l.stroke(),l.lineWidth=1.35,l.beginPath(),l.moveTo(447,233),l.quadraticCurveTo(459,269,419,274),l.lineTo(371,276),l.stroke();for(let{cx:A,cy:b,lines:M,radius:I}of this.breaks){let L=l.createRadialGradient(A,b,0,A,b,I*2.4);L.addColorStop(0,"#010412f9"),L.addColorStop(.48,"#020912aa"),L.addColorStop(1,"#02112400"),l.fillStyle=L,l.fillRect(A-I*2.4,b-I*2.4,4.8*I,4.8*I),l.beginPath();for(let B=0;B<=10;B++){let z=I*(.72+.21*le(B*19.7+A)),q=B*.62832;l.lineTo(A+z*Pn(q),b+z*le(q)*.76)}l.fillStyle="#01010b",l.fill(),l.lineWidth=1.2,l.strokeStyle="#75d0e7ac",l.stroke(),o<.5&&(l.fillStyle="#d3174955",l.fillRect(0,b,480,1),l.fillStyle="#45edff77",l.fillRect(A,b+2,480-A,1.2));for(let[B,z,q,G,W]of M)l.strokeStyle="#010a1bd8",l.lineWidth=W+1.25,l.beginPath(),l.moveTo(B,z+1),l.lineTo(q,G+1),l.stroke(),l.strokeStyle="#d5f3ffaf",l.lineWidth=W,l.beginPath(),l.moveTo(B,z),l.lineTo(q,G),l.stroke()}(r||o<.15)&&(l.fillStyle="#1d000c44",l.fillRect(0,0,480,300),l.fillStyle="#fff1bf88",l.fillRect(0,t*281%300,480,3)),this.map.needsUpdate=!0}},ue="#111620",In="#94a6ae",Ke="#485064",Ii="#202333",Rn="#e8ad54",yr="#f8e8c9",vr=(i,t,e)=>new P(i,t,e),Ex=vr(0,1,0);function Mn(i,t=0,e=0,n=0){let s=new ze;return i.add(s),s.position.set(t,e,n),s}var Bh=class{constructor(t){this.wear=t,this.cache=new Map}paint(t,e="paint"){if(t.isMaterial)return t;let n=this.cache.get(t+e);return n||(n=e==="light"?new Ae({color:t,toneMapped:!1}):new Vn({color:t,map:e==="paint"||e==="hide"?this.wear:null,metalness:e==="steel"?.61:e==="paint"?.28:.07,roughness:e==="steel"?.35:e==="paint"?.4:e==="hide"?.48:.69}),n.name=e,this.cache.set(t+e,n)),n}part(t,e,n,s,r,o,a){let l=new $t(e,this.paint(o,a));return t.add(l),l.position.set(n,s,r),l}box(t,e,n,s,r,o,a,l,c=0,h="paint",f=1){let d=c?new qn(r,o,a,f,c):new ln(r,o,a);return this.part(t,d,e,n,s,l,h)}barrel(t,e,n,s,r,o,a,l="z",c="steel",h=16,f=r){let d=this.part(t,new Ie(r,f,o,h),e,n,s,a,c);return l==="z"&&(d.rotation.x=ke/2),l==="x"&&(d.rotation.z=ke/2),d}bead(t,e,n,s,r,o,a,l,c="paint"){let h=this.part(t,new bi(1,16,10),e,n,s,l,c);return h.scale.set(r,o,a),h}ring(t,e,n,s,r,o,a,l="z",c="steel"){let h=this.part(t,new Si(r,o,6,28),e,n,s,a,c);return l==="y"&&(h.rotation.x=ke/2),l==="x"&&(h.rotation.y=ke/2),h}cable(t,e,n,s,r="rubber",o=18){let a=new ii(e.map(l=>vr(...l)));return this.part(t,new wi(a,o,n,6,!1),0,0,0,s,r)}screw(t,e,n,s,r=.033){this.barrel(t,e,n,s,r,.03,In,"z","steel",8),this.box(t,e,n,s+.015,r*1.32,r*.34,.005,ue,0,"rubber").rotation.z=(e+n)*8}bake(t){let e=new Map;for(let n of[...t.children]){if(n.isGroup){this.bake(n);continue}if(!n.isMesh)continue;if(n.keep){this.bake(n);continue}let s=n.material,r=s.name;e.has(r)||e.set(r,{mat:s,items:[]});let o=e.get(r);n.updateMatrix();let a=n.geometry.index?n.geometry.toNonIndexed():n.geometry;a!==n.geometry&&n.geometry.dispose(),a.applyMatrix4(n.matrix);let l=a.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)s.color.toArray(c,h*3);a.setAttribute("color",new Ce(c,3)),o.items.push(a),t.remove(n)}for(let{mat:n,items:s}of e.values()){let r=Xl(s),o=n.clone();o.color.set(16777215),o.vertexColors=!0;let a=new $t(r,o);a.castShadow=a.receiveShadow=n.name!=="light",t.add(a),s.forEach(l=>l.dispose())}}},Yl=class{constructor(t=0){this.root=new ze,this.index=t,this.id=t%6,this.rank=Math.floor(t/6);let[e,n,s,r,o,a]=this.palette=wx[t%18];this.random=Sx(3751+t*103),this.wear=Tx(this.random),this.wear.shared=!0,this.armor=[[],[],[]],this.boss=this.id===5,this.screen=new Oh(this.id,r,this.random),this.parts=[],this.wound=0,this.kickX=this.kickY=this.jolt=this.chatter=0,this.lastHP=1,this.body=Mn(this.root),this.head=Mn(this.body),this.tail=Mn(this.body);let l=new Bh(this.wear),c=this.head;l.box(c,0,0,-.086,2.025,1.415,1.06,s,.22,"paint",3),l.box(c,0,0,.019,2.109,1.505,.893,ue,.19,"rubber",3),l.box(c,0,0,.148,2.139,1.539,.815,e,.204,"paint",3),l.box(c,0,.002,.497,1.971,1.317,.172,this.id===5?Rn:s,.145,"paint",2),l.box(c,0,.007,.539,1.887,1.25,.141,ue,.112,"rubber",2),l.box(c,0,.007,.578,1.795,1.133,.091,Ke,.075,"steel",2);let h=new $t(Ax(),new Ae({map:this.screen.map,toneMapped:!1}));h.keep=!0,h.position.y=.007,this.glass=h.geometry,c.add(h);for(let f of sn){l.box(c,f*1.019,-.01,-.14,.16,.889,.597,ue,.077,"rubber"),l.barrel(c,f*1.126,.015,-.093,.311,.116,Ke,"x"),l.barrel(c,f*1.185,.015,-.093,.231,.042,s,"x","paint"),l.barrel(c,f*1.217,.015,-.093,.127,.042,n,"x","paint",8);for(let u=0;u<5;u++)l.box(c,f*1.062,.244-u*.118,.216,.033,.052,.198,Ii,.013,"rubber");for(let u of sn)l.screw(c,f*.934,u*.597,.542,.04),l.box(c,f*.801,u*.664,.523,.114,.015,.031,n,.007);let d=this.detach(l,c,f*.99,-.135,.455,.118,.481,.17,s,.034);for(let u=-1;u<=1;u++)l.box(d,0,u*.103,.086,.088,.033,.017,ue,.005,"rubber");l.box(d,0,.179,.086,.071,.023,.013,n,0,"light")}for(let f=0;f<12;f++)l.box(c,-.792+f*.056,-.685,.52,.027,.072,.047,ue,.009,"rubber");l.box(c,.491,-.68,.523,.579,.089,.043,Ii,.019,"rubber");for(let f=0;f<6;f++)l.box(c,.292+.08*f,-.68,.548,.053,.041,.015,f<4?r:f===4?Rn:n,.006,"light");l.box(c,0,.684,.519,.606,.084,.068,ue,.017,"rubber"),l.barrel(c,0,.684,.559,.037,.041,r,"z","light");for(let f=0;f<3;f++)l.box(c,-.554+f*.081,.692,.509,.048,.103,.062,n).rotation.z=-.31;if(this.rank)for(let f of sn)for(let d=0;d<this.rank;d++){let u=this.detach(l,c,f*(.66-d*.19),.737,.366,.143,.107,.262,this.rank===2?Rn:Ke,.032);l.screw(u,0,0,.121,.028)}this.top=Mn(c,0,.729,0),this.signature(l),this.torso(l),this.boss&&this.regalia(l),this.arms=sn.map(f=>this.arm(l,f,o,a)),l.bake(this.root);for(let f of l.cache.values())f.dispose();this.update(0,1,{hp:1})}detach(t,e,n,s,r,o,a,l,c,h=.014){let f=t.box(e,n,s,r,o,a,l,c,h);return f.material=f.material.clone(),f.keep=!0,f.castShadow=!0,this.parts.push(f),f}signature(t){let e=this.top,[n,s,r,o]=this.palette;if(this.id===0){let a=this.detach(t,e,0,.265,-.08,.99,.122,.16,ue,.047);for(let c of sn){t.box(e,c*.45,.117,-.08,.108,.248,.149,In,.025,"steel"),t.box(e,c*.45,.036,-.08,.233,.093,.326,Ke,.024,"steel");for(let h=0;h<5;h++)t.box(e,c*(.152+h*.05),.062,.249,.027,.041,.243,Ii,.005,"rubber")}t.box(a,0,.017,0,.698,.122,.181,Ii,.041,"rubber");let l=this.detach(t,e,.739,.129,-.093,.195,.216,.206,s,.089);t.barrel(e,.739,.057,-.093,.149,.108,Ke,"y"),t.box(l,0,.027,.1,.087,.053,.024,"#ffee98",.008,"light"),t.barrel(e,-.754,.082,-.221,.102,.126,ue,"y"),t.barrel(e,-.816,.311,-.221,.021,.461,In,"y").rotation.z=.31,t.bead(e,-.894,.549,-.221,.068,.068,.068,s)}else if(this.id===1){t.box(e,0,.105,0,1.876,.229,.871,r,.089),t.box(e,0,.136,.391,1.596,.082,.134,ue,.035,"rubber");for(let a=0;a<3;a++){let l=this.detach(t,e,.061*a-.06,.342-a*.064,a*.102-.056,1.024,.615-a*.124,.026,yr,.008);l.rotation.set(-.23,.063*a,.141-a*.116);for(let c=0;c<4;c++)t.box(l,-.09,.21-a*.065-c*.064,.014,.697-c*.062,.018,.002,Ke)}for(let a of sn){let l=this.detach(t,this.head,a*1.138,.129,.163,.183,.841,.496,a<0?r:Ke,.059);for(let c=0;c<4;c++)t.box(l,0,.207-.135*c,.252,.126,.08,.037,["#ff3f8a","#15d5ff","#ffe51d",ue][c])}}else if(this.id===2){t.cable(e,[[-.531,.187,-.109],[-.29,.502,-.179],[0,.562,-.179],[.29,.502,-.179],[.531,.187,-.109]],.039,Rn,"steel");for(let a of sn){let l=this.detach(t,e,a*.716,.253,0,.481,.297,.389,n,.141);l.rotation.z=-a*.399,t.bead(l,0,.017,0,.389,.286,.41,n),t.barrel(l,0,-.069,0,.416,.104,s,"y","steel",24),t.barrel(l,0,.316,0,.093,.12,Rn,"y"),t.barrel(e,a*.65,.099,0,.051,.273,In,"y")}this.hammer=Mn(e,0,.019,.159),t.barrel(this.hammer,0,.17,0,.027,.342,In,"y"),t.barrel(this.hammer,0,.341,0,.088,.317,Ke,"x"),t.barrel(e,0,.036,.41,.199,.092,Rn),t.barrel(e,0,.036,.465,.16,.033,yr),t.box(e,.023,.083,.49,.02,.118,.012,Ii).rotation.z=-.53,t.box(e,-.036,.036,.493,.109,.021,.012,ue),t.barrel(e,0,.036,.505,.018,.01,n)}else if(this.id===3){for(let c of sn)t.box(e,c*.67,.058,0,.297,.19,.445,r,.059);let a=this.detach(t,e,0,.369,-.011,1.997,.246,.359,ue,.101);for(let c of sn)t.box(a,c*1.022,-.102,0,.528,.424,.613,r,.16),t.barrel(a,c*1.026,-.296,0,.304,.12,ue,"y"),t.barrel(a,c*1.026,-.351,0,.254,.076,s,"y");let l=[];for(let c=0;c<=128;c++){let h=c/128;l.push([-1.29-.093*Pn(ke*26*h)-.109*le(h*ke),.222-h*1.689,.052+.097*le(ke*26*h)])}t.cable(e,l,.029,ue,"rubber",184)}else if(this.id===4){t.box(e,0,.064,0,1.826,.126,.588,ue,.037);for(let a=0;a<10;a++){let l=.326+.165*le(a*1.6)+.084*a/10,c=this.detach(t,e,(a-4.5)*.171,.074+l*.5,-.044,.144,l,.352,a%2?In:s,.022);c.rotation.z=(4.5-a)*.061,t.box(c,0,.025,.181,.056,l*.64,.011,Ii)}for(let a of sn)for(let l=0;l<3;l++)t.box(this.head,a*1.15,.35-l*.256,-.016,.31,.184,.56,Ke,.039).rotation.z=a*.351}else{let a=this.layer(t,2,e,0,.129,0,.822,.163,.907,r,.054),l=this.rank===1?"#bddbea":Rn;t.barrel(a,0,-.015,0,.727,.199,l,"y","steel",28),t.barrel(a,0,-.006,0,.738,.105,this.rank===1?"#135379":"#921a31","y","paint",28);for(let c=0;c<10;c++){let h=c*ke/5,f=le(h)*.646,d=Pn(h)*.646,u=this.layer(t,2,e,f,.291,d,.302,.227,.109,l,.031);u.rotation.y=h;let _=c%2?.227:.329;t.barrel(u,0,.131,0,.011,_,s,"y","steel",4,.223).rotation.y=ke/4,t.bead(u,0,.131+_*.5,0,.048,.048,.048,Rn,"steel"),t.box(u,0,-.022,.068,.121,.121,.063,c%2?"#3bd7bb":o,.014,"light").rotation.z=.7854}}}eject(t){let e;if(t.traverse(n=>{!e&&n.isMesh&&(e=n)}),!!e)return t.parent.attach(e),e.attach(t),e}layer(t,e,n,...s){let r=this.detach(t,n,...s);return this.parts.pop(),this.armor[e].push(r),r}regalia(t){let[,,e,n]=this.palette,s=this.rank,o=["#f2b144","#acdcff","#ffc34a"][s],a=["#ad1735","#144a79","#a31d27"][s],l=["#ff6541","#31eaff","#fff597"][s];for(let h of sn){let f=this.layer(t,0,this.head,h*1.094,.256,.11,.262,.648,.6,a,.093),d=t.barrel(f,0,0,.337,.204,.125,o,"z","steel",12);if(d.rotation.z=.27,t.barrel(f,0,0,.418,.152,.047,ue,"z","rubber"),t.barrel(f,0,0,.447,.084,.024,l,"z","light",6),s===0){t.cable(f,[[0,.04,.025],[h*.296,.138,.035],[h*.39,.487,.048],[h*.293,.725,.035]],.108,o,"steel",15),t.barrel(f,h*.234,.803,.034,.009,.342,o,"y","steel",8,.134).rotation.z=h*.514;for(let m=0;m<3;m++)t.box(f,h*(.22+m*.046),-.14-m*.093,.021,.352,.156,.31,m%2?a:o,.034).rotation.z=.47*h}else if(s===1){for(let m=0;m<4;m++){let g=t.box(f,h*(.126+m*.067),.486-m*.195,.053,.163,.718-m*.021,.35,m%2?e:o,.049);g.rotation.z=-h*(.286+m*.266),t.box(f,h*(.17+m*.074),.455-m*.183,.237,.033,.435,.022,l,.008,"light").rotation.z=g.rotation.z}t.ring(f,0,0,.442,.132,.016,l,"z","light")}else for(let m=0;m<5;m++){let g=.381+m*.199;t.barrel(f,h*(.145+.038*m),.537-m*.202,.047,.021,.993-m*.053,o,"y","steel",4,.138).rotation.z=-h*g,t.box(f,h*(.132+.033*m),.506-m*.212,.124,.039,.371,.038,m%2?a:l,.013,m%2?"paint":"light").rotation.z=-h*g}let u=this.layer(t,1,this.head,h*.828,-.47,.571,.267,.49,.146,o,.044);u.rotation.z=-h*.382,t.box(u,0,.028,.082,.152,.304,.074,a,.035);for(let m=0;m<3;m++)t.box(u,0,.109-m*.077,.123,.117,.028,.013,l,.005,"light");t.box(u,-h*.225,-.184,.013,.556,.147,.154,o,.042).rotation.z=h*.492,t.barrel(u,-h*.446,-.28,.017,.006,.256,o,"y","steel",6,.084).rotation.z=ke;let _=this.layer(t,2,this.head,h*.477,.619,.545,.914,.153,.237,o,.047);_.rotation.z=h*.133,t.box(_,0,.014,.118,.691,.065,.026,a,.016);for(let m=0;m<3;m++)t.box(_,h*(.141+m*.071),.012,.133,.034,.079,.018,l,.005,"light").rotation.z=-h*.37;t.screw(_,.387*h,0,.126)}let c=this.layer(t,2,this.head,0,.64,.675,.274,.274,.108,o,.044);c.rotation.z=ke*.25,t.box(c,0,0,.064,.193,.193,.055,a,.026),t.box(c,0,0,.098,.133,.133,.025,n,.021,"light");for(let h=0;h<3;h++){let f=this.layer(t,h,this.head,(h-1)*.17,-.671,.594,.148,.064,.091,ue,.012);t.box(f,0,0,.046,.127,.038,.011,l,.004,"light")}}dent(t,e,n){let{position:s,uv:r}=this.glass.attributes,o=.085+n*.148,a=.024+n*.044;for(let l=0;l<s.count;l++){let c=s.getX(l)-t,h=s.getY(l)-e,f=Math.hypot(c,h)/o;if(f>=1)continue;let d=Math.sin(f*ke),u=a*((1-f)**2-.093*d),_=s.getZ(l);s.setZ(l,li(_-u,Math.min(.628,_),.689)),r.setXY(l,li(r.getX(l)+c*d*.068),li(r.getY(l)+h*d*.108))}this.glass.computeVertexNormals(),s.needsUpdate=r.needsUpdate=!0}torso(t){let[e,n,s,r]=this.palette,o=this.body,a=this.tail;t.barrel(o,0,-.812,-.061,.397,.291,Ke,"y"),t.barrel(o,0,-.854,-.061,.416,.068,n,"y","paint"),t.box(o,0,-1.246,-.064,1.782,.712,1.018,Ii,.181,"rubber",2),t.box(o,0,-1.321,.009,1.551,.628,1.059,e,.126);for(let h of sn){t.barrel(o,h*.869,-1.153,-.091,.328,.401,Ke,"x"),t.ring(o,h*1.019,-1.153,-.091,.291,.055,n,"x"),t.cable(o,[[h*.543,-.761,-.186],[h*.812,-.923,-.492],[h*1.267,-1.12,-.512],[h*1.363,-1.459,-.249]],.064,s);let f=this.detach(t,o,h*.601,-1.315,.499,.313,.537,.137,s,.047);for(let d=0;d<3;d++)t.box(f,0,-.135+d*.119,.071,.214,.048,.021,ue).rotation.z=h*.23;t.screw(f,0,.185,.079),t.box(o,h*.489,-1.024,.426,.639,.122,.182,e,.054),t.box(o,h*.489,-1.614,.343,.521,.085,.163,n,.024)}t.box(o,0,-1.332,.537,.885,.48,.034,ue,.023,"rubber");for(let h=-4;h<=4;h++)t.box(o,h*.086,-1.332,.558,.049,.302,.036,Ke,.011,"steel"),t.box(o,h*.086,-1.332,.576,.023,.233,.014,r,.004,"light");t.barrel(o,0,-1.332,.585,.178,.036,Rn),t.barrel(o,0,-1.332,.604,.132,.019,Ii),t.barrel(o,0,-1.332,.62,.079,.021,"#ff7042","z","light",6);let l=this.detach(t,o,0,-1.332,.593,.902,.501,.102,Ke,.048);this.boss&&(this.parts.pop(),this.armor[1].push(l));let c=Mn(l,0,1.332,-.593);if(t.box(c,0,-1.332,.62,.862,.465,.083,ue,.046,"rubber"),this.id===0||this.id===1)for(let h=0;h<18;h++)t.box(c,(h%6-2.5)*.131,-1.332+(Math.floor(h/6)-1)*.129,.679,.108,.103,.087,h===5?n:h%6?yr:s,.017);else if(this.id===4)for(let h=-3;h<=3;h++)t.box(c,h*.111,-1.235,.667,.083,.219,.064,In,.018,"steel").rotation.z=.25,t.box(c,h*.111,-1.429,.671,.083,.144,.064,n,.018).rotation.z=-.25;else if(this.id===5){for(let h of sn)t.box(c,h*.204,-1.242,.673,.376,.243,.097,yr,.024).rotation.z=h*.48,t.box(c,h*.13,-1.258,.714,.222,.188,.051,"#c92738",.05).rotation.z=h*.262;t.box(c,0,-1.25,.751,.142,.144,.061,Rn,.021),t.box(c,0,-1.433,.655,.177,.201,.061,"#a91b31",.019).rotation.z=ke/4}else{t.barrel(c,0,-1.318,.669,.237,.074,n),t.barrel(c,0,-1.318,.72,.093,.041,s);for(let h=0;h<10;h++)t.barrel(c,.173*Pn(h*.628),-1.318+.173*le(h*.628),.711,.037,.021,ue,"z","rubber",8)}t.barrel(a,0,-1.766,-.064,.519,.378,ue,"y"),t.barrel(a,0,-1.849,-.064,.599,.092,r,"y","light"),t.barrel(a,0,-1.993,-.064,.738,.237,s,"y","paint",24,.591),t.barrel(a,0,-2.127,-.064,.592,.08,Ke,"y","steel",24),t.barrel(a,0,-2.187,-.064,.506,.069,r,"y","light",24);for(let h=0;h<9;h++){let f=h*ke/4.5;t.box(a,.678*Pn(f),-1.955,.678*le(f),.076,.193,.144,n,.018).rotation.y=-f}}arm(t,e,n,s){let[r,o,a,l]=this.palette,c=vr(.962*e,-1.151,-.047),h=Mn(this.body),f=Mn(this.body),d=Mn(this.body),u=Mn(this.body),_=Mn(u);for(let[p,x]of[h,f].entries()){t.barrel(x,0,0,0,.162,1,In,"y"),t.barrel(x,0,-.157,0,.226,.662,Ke,"y"),t.barrel(x,0,-.159,0,.236,.33,p?o:a,"y","paint");for(let y=0;y<3;y++)t.barrel(x,0,.021+.068*y,0,.238,.036,Ii,"y","rubber");t.barrel(x,e*.174,0,.111,.058,.899,In,"y"),t.cable(x,[[0,-.41,.15],[-e*.101,-.246,.223],[-e*.144,.121,.203],[0,.46,.11]],.031,ue,"rubber",9)}t.bead(d,0,0,0,.262,.249,.237,Ke),t.barrel(d,e*.156,0,0,.185,.291,a,"x"),t.barrel(d,e*.297,0,0,.091,.065,In,"x","steel",8),t.box(_,0,.059,-.015,.813,.854,.744,n,.276,"hide",3),t.box(_,0,.15,.114,.858,.67,.646,s,.245,"hide",3),t.box(_,0,-.156,.124,.771,.398,.518,n,.157,"hide",2),t.bead(_,-e*.335,-.096,.225,.18,.323,.194,s,"hide").rotation.z=-e*.436,t.cable(_,[[e*.398,-.026,-.171],[e*.419,-.016,.119],[e*.339,-.044,.319],[e*.143,-.07,.407],[-e*.186,-.069,.385]],.012,n,"hide",11);for(let p=0;p<6;p++)t.box(_,e*.389,.033+p*.061,.273,.021,.034,.021,yr).rotation.z=-e*.24;t.box(_,0,-.406,-.11,.671,.291,.651,ue,.081,"rubber"),t.box(_,0,-.407,-.113,.685,.149,.665,a,.043),t.box(_,0,-.424,.229,.336,.151,.062,o,.032),t.box(_,0,-.424,.267,.116,.079,.016,yr,.004).rotation.z=-e*.32;for(let p=0;p<this.rank;p++)t.box(_,e*.198,.164+.116*p,.437,.135,.037,.014,Rn,.004,"steel").rotation.z=e*.468;let m=Mn(_,e*.04,.177,.439);for(let p=0;p<4;p++){let x=(p-1.5)*.054,y=.042*le(p*2);t.box(m,x,y,.005,.026,.105+p*.016,.014,"#281720",.006,"rubber").rotation.z=.363,t.box(m,x-.014,y,.013,.01,.079,.008,"#ffbf79",.003).rotation.z=.363}m.visible=!1;let g=Mn(this.body,e*1.026,-1.154,.16);t.barrel(g,0,0,0,.226,.19,ue),t.ring(g,0,0,.093,.192,.036,In),t.barrel(g,0,0,.104,.123,.033,"#f6521d","z","light"),t.barrel(g,0,0,.137,.065,.05,Rn,"z","steel",6);for(let p=0;p<3;p++){let x=e*(.14+.084*p),y=[o,ue,In][p];t.cable(g,[[.08*e,0,0],[x,-.052,.14],[x,-.196,.207],[x+e*.077,-.312-.08*p,.301]],.023,y,"rubber",9),t.bead(g,x+e*.077,-.312-.08*p,.302,.019,.024,.02,"#ffbb83","light")}return g.visible=!1,{s:e,upper:h,lower:f,fist:u,joint:d,anchor:c,glove:_,elbow:vr(0,0,0),wrist:vr(0,0,0),line:vr(0,0,0),hits:0,recoil:0,scuff:m,socket:g}}update(t,e,{hurt:n=0,rage:s=0,guard:r=0,dead:o=!1,hp:a=1,swing:l=0}={}){let c=Math.max(this.wound,n),h=e*2.51+this.id*.85;this.wound*=Math.exp(-t*10.4),this.jolt*=Math.exp(-t*9.8),this.chatter+=t;let f=this.jolt*Pn(this.chatter*28);this.body.position.y=.029*le(h)+(o?-.049:0),this.body.rotation.y=.046*le(h*.64)+l*.131,this.head.rotation.set(.022*le(h)+this.kickY*f*.326+.17*r-.091*c+(o?.166:0),.036*le(.737*h)-this.kickX*f*.343,.019*le(1.2*h)+this.kickX*f*.214+(o?.147:0)),this.head.position.set(-this.kickX*c*.111,.016*le(h)-r*.076,-c*.124),this.top.rotation.z=.071*le(this.chatter*54)*c,this.tail.rotation.set(.03*le(h),e*1.89,.04*Pn(h)),this.hammer&&(this.hammer.rotation.z=(.088+s*.619+c*.339)*le(e*35)),this.arms.length===1&&(l=Math.abs(l)*this.arms[0].s);for(let d of this.arms){d.recoil*=Math.exp(-t*8.1);let{s:u,upper:_,lower:m,joint:g,fist:p,anchor:x,elbow:y,wrist:v,line:T}=d,E=Math.max(0,u*l),C=Math.max(0,-u*l),A=li(r*(1-E)),b=u*(1.234-.745*A-.876*E-.106*C-.038*le(h+u)-c*.04),M=-.611+.071*le(h*1.46+u)+.617*A+.533*E-.117*C-c*.126,I=.807+.039*Pn(h+u)+.396*A+1.631*E-.215*C-c*.16;p.position.set(b+u*.117*d.recoil,M-.114*d.recoil,I-.342*d.recoil),p.rotation.set(.108+.37*E+.1*A,-u*(.289+.311*E+.03*le(h)),u*(.114-.318*A+.258*E)),d.glove.rotation.x=.032*Pn(h*.82+u)-.627*d.recoil,v.set(b+u*(.097-.138*A),M-.406+.177*E,I-.204-.158*E),y.set(u*(1.371-.544*A-.259*E),-1.521+.554*A+.779*E+.061*le(h+u),.37+.422*A+.668*E),g.position.copy(y);for(let L=0;L<2;L++){let B=L?m:_,z=L?y:x,q=L?v:y;B.position.addVectors(z,q).multiplyScalar(.5),T.subVectors(q,z),B.scale.y=Math.max(.01,T.length()),B.quaternion.setFromUnitVectors(Ex,T.normalize())}}this.screen.render(e,c,s,r,o,a,Math.abs(l))}hit(t=0,e=0,n=.5,s=1){t=li(t,-1.16,1.16),e=li(e,-1.24,.91),n=li(n),s=li(s),this.wound=.68+.32*n,this.kickX=t,this.kickY=e,this.jolt=.65+n*.7,this.chatter=0,this.screen.refresh=!0,this.screen.dx=t,this.screen.dy=e;let r=[],o=this.lastHP;this.lastHP=s;let a=this.arms.find(_=>_.s*t>.715&&e<-.138),l=!a&&e<-.584;if(a?(a.hits+=n+.28,a.recoil=1,a.scuff.visible=!0,a.scuff.rotation.z=Math.atan2(e+.5,t-a.s),a.scuff.scale.setScalar(Math.min(1.3,.62+a.hits*.4))):l||(this.screen.crack(t,e,n,s),this.dent(t,e,n)),this.boss)for(let[_,m]of[.75,.5,.25].entries())o>m&&s<=m&&r.push(...this.armor[_].splice(0));let c=a||this.arms.find(_=>_.s===(t===0?this.index%2?1:-1:Math.sign(t))),h=a&&a.hits>=1.2&&s<=(this.boss?.5:.84);if(s<=0||this.arms.length===2&&(h||s<=(this.boss?.25:.36))){let _=s<=0?this.arms.length:1;for(let m=0;m<_;m++){let g=s<=0?0:this.arms.indexOf(c),[p]=this.arms.splice(g,1);p.socket.visible=!0;for(let x of[p.fist,p.lower,p.joint,p.upper])r.push(this.eject(x))}}let f=l&&s<.9,d=Math.abs(t)>.763&&e>=-.139&&s<.96,u=s<=0?this.parts.length:Math.max(Number(f||d||!!a&&n>.51),[.78,.55,.36,.19].filter(_=>o>_&&s<=_).length);if(u&&this.parts.length){let _=m=>Math.abs(m.position.x-t)+Math.abs(m.position.y+(m.parent===this.top?.729:0)-e);this.parts.sort((m,g)=>_(m)-_(g)),r.push(...this.parts.splice(0,u))}return r}dispose(){this.root.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),this.wear.dispose(),this.screen.map.dispose()}};var Cs=Math.PI,Cx=1053729,zh=i=>"#"+i.toString(16).padStart(6,"0"),md=["M12 -92 L-62 8 L-10 4 L-28 93 L65 -22 L12 -15 L44 -92Z","M-78 14 L-50 -46 L-22 25 L13 -88 L25 25 L56 -25 L78 14 L53 8 L14 82 L2 -7 L-28 75 L-52 -3Z","M-75 -58 L-30 -78 H30 L75 -58 V-6 L26 -16 L17 80 L-17 80 L-26 -16 L-75 -6Z","M-78 -60 L-33 -16 L0 -84 L33 -16 L78 -60 L52 32 L0 67 L-52 32Z","M0 -90 L20 -25 L76 -26 L31 10 L53 74 L0 38 L-53 74 L-31 10 L-76 -26 L-20 -25Z"];function Rx(i,t){let e=Xn[i];return we(1024,512,(n,s,r)=>{let o=zh(e.c),a=zh(e.h),l=i===3?"#ffd578":"#fff2ce";n.translate(s/2,0),n.scale(t,1);let c=n.createLinearGradient(0,0,0,r);c.addColorStop(0,a),c.addColorStop(.23,o),c.addColorStop(.79,o),c.addColorStop(1,"#280f20"),n.fillStyle=c,n.fillRect(-512,0,s,r);function h(f,d,u,_){let m=new Path2D(f);d&&(n.fillStyle=d,n.fill(m)),u&&(n.strokeStyle=u,n.lineWidth=_,n.stroke(m))}for(let f of[-1,1]){n.save(),n.scale(f,1);let d="M128 0 Q256 128 164 372 L60 512";h(d+" H512 V0Z","#170f1d",a,9),h("M159 0 Q288 155 192 378 L99 512 H370 V0Z",o),n.setLineDash([7,5]),h(d,null,"#ffe6bf",2.6),n.setLineDash([]);for(let u=0;u<3;u++)n.save(),n.translate(0,42*u),h("M70 301 L221 189 L219 215 L71 313 Z",u===1?a:l),n.restore();n.restore()}n.translate(0,247),n.scale(1,1.08),n.beginPath(),n.arc(0,0,91,.02*Cs,1.83*Cs),n.lineWidth=11,n.strokeStyle="#240e1d",n.stroke(),n.beginPath(),n.arc(0,-5,91,.02*Cs,1.83*Cs),n.lineWidth=9,n.strokeStyle=l,n.stroke(),n.lineJoin="round",n.scale(.85,.85),h(md[i],"#271023","#271023",13),n.translate(0,-6),h(md[i],l)})}function Es(i,t,e,n=0,s=0,r=0){let o=new $t(t,e);return o.position.set(n,s,r),i.add(o),o}function gd(i,t,e,n=.013,s=!1){let r=new ii(e.map(o=>new P(...o)),s);Es(i,new wi(r,60,n,6,s),t)}var Mo=we(256,256,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<n.data.length;s+=4){let r=90+Math.random()*85;n.data.set([r,r,r,255],s)}i.putImageData(n,0,0)});Mo.wrapS=Mo.wrapT=tr;Mo.repeat.set(2,2);function Zl(i,t){let e=new ze,n=Xn[t],s=i,r=ve(n.c,.09,.39,{bumpMap:Mo,bumpScale:.018}),o=ve(16777215,.09,.37,{map:Rx(t,s),bumpMap:Mo,bumpScale:.026}),a=ve(n.h,.4,.36),l=ve(Cx,.24,.41),c=ve(16774091,.24,.51),h=(y,v,T,E,C,A,b)=>{let M=Es(e,new bi(1,32,20),y,v,T,E);return M.scale.set(C,A,b),M},f=[[-.37,.269,.265,.088],[-.32,.305,.285,.083],[-.24,.328,.316,.068],[-.12,.362,.344,.048],[.02,.409,.381,.016],[.145,.446,.41,-.012],[.277,.457,.412,-.044],[.394,.445,.392,-.066],[.494,.41,.351,-.081],[.573,.343,.279,-.095],[.636,.236,.185,-.095],[.666,.106,.089,-.085],[.676,0,0,-.081]],d=(y,v)=>{let[T,E,C,A]=f[y],b=M=>Math.sign(M)*Math.pow(Math.abs(M),.795);return[b(Math.cos(v))*E-s*.052*Math.max(0,T),T,A+C*b(Math.sin(v))]},u=[],_=[],m=[];for(let y=0;y<f.length;y++)for(let v=0;v<=36;v++){let T=u.length/3;u.push(...d(y,v*Cs/18-Cs/2)),_.push(1-v/36,(f[y][0]+.37)/1.046),y&&v&&m.push(T-1,T,T-37,T-1,T-37,T-38)}let g=new Se;g.setAttribute("position",new Yt(u,3)),g.setAttribute("uv",new Yt(_,2)),g.setIndex(m),g.computeVertexNormals(),Es(e,g,o);for(let y of[-.11,Cs+.11])gd(e,l,f.slice(0,12).map((v,T)=>d(T,y)),.012);h(r,-s*.361,-.005,-.115,.175,.337,.211).rotation.set(-.42,-s*.18,-s*.49),gd(e,a,[[-s*.238,-.298,.069],[-s*.41,-.19,.096],[-s*.485,.025,.07],[-s*.504,.197,-.05],[-s*.424,.27,-.19]],.012),h(l,0,.038,-.303,.316,.225,.107);for(let y=0;y<3;y++){let v=h(l,-s*.05,-.26+y*.082,-.247,.186,.017,.025);v.rotation.z=s*.26}Es(e,new qn(.634,.37,.57,4,.103),l,0,-.487,.15);for(let y of[-.632,-.347])Es(e,new qn(.655,.047,.59,3,.021),a,0,y,.151);let x=we(384,114,(y,v,T)=>{y.fillStyle="#151726",y.fillRect(0,0,v,T),y.fillStyle="#fff6d7",y.font="italic 1000 71px Arial",y.textAlign="center",y.fillText("CLOCK OUT",v/2,85,339),y.fillStyle=zh(n.h),y.fillRect(10,99,364,8)});Es(e,new Je(.47,.17),ve(16777215,0,.56,{map:x}),0,-.49,.446);for(let y of[-1,1])for(let v=0;v<4;v++)h(c,y*.257,-.398-v*.055,.441,.008,.016,.007);h(l,0,-.776,.17,.253,.25,.252);for(let y=0;y<4;y++)Es(e,new Ie(.276,.277,.05,20),y===2?a:c,0,-.72-y*.063,.17).rotation.z=y%2?.09:-.06;return e.userData.side=s,e}function _d(i,t,e,n,s,r,o){let a=i.userData.side,l=Math.min(t.w,t.h*1.5),c=r===a?s:0,h=jt(l/6.96,.55,.85),f=3.16+c*.25,d=(5.8-f)/5.8,u=Math.sin(e*2.95+a)*.025;i.position.set(a*(l*(.335-n*.18)-.11*c)*d,t.y-t.h*(.264-n*.176+c*.036+o*.14)*d+u,f),i.rotation.set(-.22+n*.17-c*.23,a*(.54-n*.27),a*(.245-n*.15)+u),i.scale.setScalar(h*(1+.035*c))}var je=P,Jl=Math.PI,Pi=Math.sin,kh=Math.cos,Ve=Math.random,xd=new je(0,1,0),Rs=new Re,XM=new je,ns=matchMedia("(prefers-reduced-motion: reduce)").matches,Vh=class{constructor(t){this.scene=t,this.list=[],this.parts=[],this.inst=new jr(new ln,new Ae,320),this.inst.frustumCulled=!1,this.inst.count=0,t.add(this.inst),this.smoke=Array.from({length:20},()=>{let e=new Mi(new ni({color:6386823,map:As,transparent:!0,depthWrite:!1}));return t.add(e),e.visible=!1,e}),this.group=0}part(t,e,n=1){this.scene.attach(t),this.parts.push({o:t,v:new je((t.position.x<0?-1:1)*(.62+Ve()*1.95)*e,(Ve()*3.2+1)*e,(Ve()*2.1-.8)*e),r:new je(Ve()*13-6,Ve()*9,Ve()*11-5),t:7.4+n,b:0})}burst(t,e,n,s,r){let o=s?165:12+Math.round(34*n);for(let a=0;a<o;a++){let l=Ve()*Jl*2,c=(s?2:1)*(1+Ve()*6)*(.6+n*.6),h=Ve(),f=new je(kh(l)*c+r*n,Pi(l)*c+.8,Ve()*4-1),d=h<.22?16773565:h<.46?e:16749350;h>.78&&(d=h>.89?3293788:10202308),this.list.push({p:t.clone(),v:f,c:d,type:h,t:(.22+Ve()*.33)*(s?2:1),s:Ve()*.03+.012,a:l})}this.list.length>320&&this.list.splice(0,this.list.length-320);for(let a=0;a<(s?14:2);a++){let l=this.smoke[this.group++%20];l.position.copy(t),l.position.z-=.12,l.visible=!0,l.userData={v:new je(Ve()*3-1.5,Ve()*2+.8,Ve()),t:0,life:.45+Ve()*.38,size:s?3:1.18}}}step(t){let e=0;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];if(s.t-=t,s.t<=0||s.p.z>4.6){this.list.splice(n,1);continue}s.v.y-=t*(s.type<.78?6:11),s.p.addScaledVector(s.v,t),s.p.y<-2.5&&(s.p.y=-2.5,s.v.y*=-.48),Rs.position.copy(s.p);let r=s.s*jt(s.t*6);s.type>.78?(Rs.rotation.set(s.t*14,s.a+s.t*18,s.t*22),Rs.scale.set(r*2.7,r*1.63,r*1.2)):(Rs.rotation.set(0,0,Math.atan2(s.v.y,s.v.x)),Rs.scale.set(r*(1+s.v.length()*1.2),r*.54,r*.55)),Rs.updateMatrix(),this.inst.setMatrixAt(e,Rs.matrix),this.inst.setColorAt(e++,new Ft(s.c))}this.inst.count=e,this.inst.instanceMatrix.needsUpdate=!0,e&&(this.inst.instanceColor.needsUpdate=!0);for(let n of this.smoke){if(!n.visible)continue;let s=n.userData;s.t+=t/s.life,n.position.addScaledVector(s.v,t),n.scale.setScalar(s.size*(.3+s.t)),n.material.opacity=.33*(1-s.t),s.t>=1&&(n.visible=!1)}for(let n=this.parts.length-1;n>=0;n--){let s=this.parts[n],r=s.o;s.t-=t,s.v.y-=t*11,r.position.addScaledVector(s.v,t),r.rotation.x+=s.r.x*t,r.rotation.y+=s.r.y*t,r.rotation.z+=s.r.z*t,r.position.y<-2.44&&(r.position.y=-2.44,s.v.y*=-.49,s.v.x*=.7,s.r.multiplyScalar(.7)),s.t<.31&&r.scale.multiplyScalar(Math.max(.01,s.t/(s.t+t))),(s.t<=0||r.position.z>4.8)&&(Ri(r),this.parts.splice(n,1))}}clear(){this.list.length=0,this.inst.count=0,this.parts.forEach(({o:t})=>Ri(t)),this.parts=[],this.smoke.forEach(t=>t.visible=!1)}},$l=class{constructor(t){this.canvas=t,this.scene=new Yi,this.cam=new Be(46,1,.09,55),this.renderer=new Dl({canvas:t,alpha:!1,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=Wa,this.renderer.toneMappingExposure=1.14,this.scene.add(new $i(14477055,10578551,1.41));let e=(r,o,a,l,c)=>{let h=new Ki(r,o);return h.position.set(a,l,c),this.scene.add(h),h};e(16772046,2.46,-3,5,4),this.rim=e(2162665,3.1,-3,1,-3),this.edge=e(16732480,3.1,4,2,-2),this.flare=new oo(16742193,0,5),this.scene.add(this.flare);let n=new $t(new Je(3.6,2.5),new Ae({map:As,color:0,transparent:!0,opacity:.96,depthWrite:!1}));this.scene.add(n),n.rotation.x=-Jl/2,n.position.y=-2.565,this.spot=n,this.fx=new Vh(this.scene);let s=we(512,512,(r,o,a)=>{r.fillStyle="#202137",r.fillRect(0,0,o,a);for(let l=-512;l<1024;l+=6)r.strokeStyle="#53587377",r.beginPath(),r.moveTo(l,0),r.lineTo(l+512,512),r.stroke(),r.strokeStyle="#00091677",r.beginPath(),r.moveTo(l,0),r.lineTo(l-512,512),r.stroke();for(let l=0;l<3;l++)for(let c=0;c<4;c++)r.strokeStyle=l===1?"#ba3825":"#cdc1b4",r.lineWidth=7,r.beginPath(),r.moveTo(128*c,70+l*19),r.lineTo(128*c+64,95+l*19),r.lineTo(128*c+128,70+l*19),r.stroke()});this.arms=[-1,1].map(()=>{let r=new $t(new Ie(1,1.46,1,28),new Vn({map:s,roughness:.69}));return this.scene.add(r),r}),this.sleeves=this.arms.map(r=>{let o=new $t(new Ie(1,1.4,1,20),r.material),a=new $t(new bi(1,16,12),r.material);return this.scene.add(o,a),{arm:o,joint:a}}),this.traces=Array.from({length:6},()=>{let r=new $t(new Ie(.004,.016,1,5),new Ae({transparent:!0,blending:Gn,depthWrite:!1}));return this.scene.add(r),r.visible=!1,r}),this.t=0,this.shake=this.zoom=this.hitstop=this.hurt=this.blocking=this.sway=this.kot=this.attack=this.guard=0,this.shift=new je,this.spin=new je,this.ang=new je,this.v=new je,this.resize()}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight,n=t/e;this.renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.max(.75,Math.sqrt(2592e3/(t*e))))),this.renderer.setSize(t,e,!1);let s=Math.max(4.86,3.91/n);this.view={w:s*n,h:s,ratio:n,y:n<.85?-.29:-.28},this.cam.aspect=n,this.baseFov=2*Math.atan(s/11.6)*180/Jl,this.cam.fov=this.baseFov,this.cam.position.set(0,this.view.y,5.8),this.cam.updateProjectionMatrix()}set(t,e){if(this.m=t,this.loot??=new ql,this.loot.clear(),this.fx.clear(),this.lean=0,this.slow=0,this.act!==t.act){this.stage&&Ri(this.stage),this.act=t.act,this.stage=ud(this.scene,t.act);let n=go[t.act];this.rim.color.setHex(n.glow),this.edge.color.setHex(n.side)}this.rival&&(this.rival.root.removeFromParent(),this.tag?.parent&&Ri(this.tag),this.rival.dispose()),this.marquee&&Ri(this.marquee),this.marquee=dd(t),this.scene.add(this.marquee),this.rim.color.set(t.trial.color),this.rival=new Yl(t.i),this.scene.add(this.rival.root),this.index!==t.g&&(this.index=t.g,this.hands?.forEach(Ri),this.hands=[Zl(-1,t.g),Zl(1,t.g)],this.scene.add(...this.hands)),this.pulse=this.kot=this.hurt=this.attack=this.blocking=this.guard=this.shake=this.zoom=this.hitstop=this.sway=0,this.flare.intensity=0;for(let n of[this.ang,this.spin,this.shift,this.v])n.set(0,0,0);this.swings=[],this.tag=null,this.label(e),this.step(.001,!1)}label(t){this.tag?.parent===this.rival.root&&Ri(this.tag),this.tag=fd(t),this.tag.userData.private=!0,this.rival.root.add(this.tag)}target(t,e){let s=new je(t/this.canvas.clientWidth*2-1,1-e/this.canvas.clientHeight*2,.4).unproject(this.cam).sub(this.cam.position).normalize();return this.cam.position.clone().addScaledVector(s,(.68-this.cam.position.z)/s.z).sub(this.rival.root.position)}recoil(t,e,n){let{force:s,side:r,ko:o,kind:a,ult:l}=t,c=a==="up",h=a==="hook",f=this.rival.root,d=new je(e,n,.89).add(f.position);this.hitstop=(o?.105:l?.09:.014+.044*s)*(ns?.4:1),this.hurt=1,this.shake=ns?.01:o?.23:.026+.085*s,this.zoom=ns?0:o?.13:.024+.05*s,this.flare.position.copy(d),this.flare.position.z+=.43,this.flare.color.setHex(Xn[this.m.g].fx),this.flare.intensity=(ns?.3:1)*(6+18*s);let u=s*(h?9:2);this.v.set(-r*u,(c?9:2.5)*s,-2-s*6),this.spin.set(-1.35-3.8*s,-r*(h?10:3)*s,-r*(h?6:2.4)*s),o&&(this.v.set(-1.35*r,6.45,-8.8),this.spin.set(-5.3,-r*4.3,-r*2.4)),this.fx.burst(d,Xn[this.m.g].fx,o?1:s,o,-r);let _=this.rival.hit(e,n,s,this.m.hp/this.m.max);for(let m of _)this.fx.part(m,o?1.36:1);return this.tag?.parent===f&&(o||this.m.hits>=3&&this.m.hp/this.m.max<.68||n<-.56&&this.m.hits>1)&&this.fx.part(this.tag,1.3),_.length}step(t,e,n={}){let s=Math.max(n[-1]||0,n[1]||0),r=this.m,o=this.rival.root,a=this.cam,l=this.hitstop>0;this.hitstop-=t,r.dead&&(this.kot+=t),this.slow=Math.max(0,this.slow-t);let c=l?.05:r.dead&&this.kot<.83?.42:this.slow?.31:this.sway>0?.68:1,h=t*c;this.t+=h;let f=this.marquee;ns||(f.rotation.z+=h*(r.kind%2?-1:1)*(.065+.06*r.act+(r.bonus?.29:0)),f.scale.setScalar(1+this.hurt*.052+.018*Pi(this.t*2))),f.material.opacity=r.warning?.72:r.bonus?.73:.47,f.material.color.setHex(r.warning?16728385:16777215),this.sway=Math.max(0,this.sway-t),this.hurt=Math.max(0,this.hurt-4.4*h),this.attack*=Math.exp(-h*5),this.guard+=((r.guarding?1:0)-this.guard)*jt(h*14),this.blocking+=((e?1:0)-this.blocking)*jt(h*23),this.shake*=Math.exp(-t*12),this.zoom*=Math.exp(-t*6),this.flare.intensity*=Math.exp(-t*20),r.dead?this.v.y-=h*13:(this.v.addScaledVector(this.shift,-h*118).multiplyScalar(Math.exp(-14*h)),this.spin.addScaledVector(this.ang,-h*91).multiplyScalar(Math.exp(-11*h))),this.shift.addScaledVector(this.v,h),this.ang.addScaledVector(this.spin,h);let d=this.t,u=r.running?r.kind===3||r.kind===0&&r.act===2?.49:.14+.044*r.act:.067;o.position.set(u*Pi(d*(r.kind===3?3.2:1.7)),.078*Pi(d*2.89),.067*kh(2*d)+Math.abs(this.attack)*.68),o.position.add(this.shift),r.offBalance>0&&(o.position.x+=.19*Pi(d*15)),o.rotation.set(this.ang.x,this.ang.y+.073*kh(d*1.95),this.ang.z+Pi(d*1.3)*.026),this.spot.position.x=o.position.x,this.spot.position.z=o.position.z,this.rival.update(h,d,{hurt:this.hurt,rage:1-r.hp/r.max,guard:this.guard,dead:r.dead,hp:r.hp/r.max,swing:this.attack});for(let m of this.traces)m.visible=!1;for(let m of this.hands){let g=m.userData.side;_d(m,this.view,d,this.blocking,n[g]||0,g,this.sway);let p=this.swings.find(M=>M.side===g||M.kind==="super"),x=0;if(p){let M=jt(p.t/p.dur);if(x=ad(m,p,p.result?p.where:o.position,M),!ns&&M<.575){let L=m.userData.previous?.clone().sub(m.position);if(L&&L.length()>.045){L.setLength(Math.min(.88,L.length()*2.3));for(let B=0;B<3;B++){let z=this.traces[B+(g===1?3:0)];z.visible=!0,z.position.copy(m.position).addScaledVector(L,.65),z.position.x+=g*(.26+.042*B)*m.scale.x,z.position.y+=.13*(B-1),z.scale.y=L.length(),z.quaternion.setFromUnitVectors(xd,L.clone().normalize().negate()),z.material.color.setHex(B===1?16772796:Xn[r.g].fx),z.material.opacity=.62*Pi(M/.575*Jl)}}}}m.userData.previous??=new je,m.userData.previous.copy(m.position);let y=this.arms[g===1?1:0],v=m.localToWorld(new je(0,-.82,.17)),T=ld(m,this.view,p,x,v),{arm:E,joint:C}=this.sleeves[g===1?1:0],A=new je(g*.93,-1.82,5.53),b=.348*m.scale.x;E.position.addVectors(T,A).multiplyScalar(.5),E.scale.set(b,T.distanceTo(A),b),E.quaternion.setFromUnitVectors(xd,T.clone().sub(A).normalize()),C.position.copy(T),C.scale.setScalar(b),y.position.addVectors(v,T).multiplyScalar(.5),y.scale.set(.239*m.scale.x,v.distanceTo(T),.239*m.scale.x),y.quaternion.setFromUnitVectors(new je(0,1,0),v.sub(T).normalize())}this.fx.step(h);let _=()=>this.shake*(Ve()-.5)*2;return a.position.set(_()+Pi(d*1.55)*.012,this.view.y+_()+Pi(d*2)*.019,5.8+this.sway*.3),a.position.x+=this.lean*(ns?.1:.39),a.rotation.z=_()*.13+this.sway*.08-this.lean*(ns?0:.11),a.fov=this.baseFov*(1-this.zoom-jt(s)*.034),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.renderer.render(this.scene,a),this.loot.draw(this.renderer,r),c}samples(){if(this.kit)return this.kit;let t=new Yi;t.background=new Ft(1318194);let e=new Ti(-.91,.91,.91,-.91,.01,12);e.position.z=4;let n=new Ki(16772827,3.1);n.position.set(-3,4,4),t.add(n,new $i(16777215,16758716,1.8));let s=Math.min(160,this.canvas.width,this.canvas.height),r=this.renderer.getViewport(new ne),o=s/this.renderer.getPixelRatio(),a=document.createElement("canvas");a.height=a.width=s,this.renderer.setViewport(0,0,o,o);try{this.kit=Xn.map((l,c)=>{let h=Zl(1,c);return h.rotation.set(-.12,.46,-.45),h.position.y=.1,t.add(h),this.renderer.render(t,e),a.getContext("2d").drawImage(this.canvas,0,this.canvas.height-s,s,s,0,0,s,s),Ri(h),a.toDataURL()})}finally{this.renderer.setViewport(r),this.renderer.render(this.scene,this.cam)}return this.kit}picture(){let t=[this.tag,...this.fx.parts.map(s=>s.o)].filter(s=>s?.userData.private&&s.visible);for(let s of t)s.visible=!1;this.renderer.render(this.scene,this.cam);let e=document.createElement("canvas"),n=Math.min(1,1536/Math.max(this.canvas.width,this.canvas.height));e.width=Math.round(this.canvas.width*n),e.height=Math.round(this.canvas.height*n),e.getContext("2d").drawImage(this.canvas,0,0,e.width,e.height);for(let s of t)s.visible=!0;return e}};var Gh=2*Math.PI,yd=(i,t,e)=>Math.min(e,Math.max(t,i)),Li=(i,t)=>i+(t-i)*Math.random(),bo=new Float32Array(16384);for(let i=0;i<bo.length;i++)bo[i]=Math.sin(Gh*i/bo.length);function Ix(i,t){let[e,,n]=Hh[t],s=i.createBuffer(1,Math.ceil(32e3*e),32e3),r=s.getChannelData(0),o=Li(.967,1.03);function a(g,p,x,y,v,T=65e-5,E=.029){let C=Math.round(g*32e3),A=Math.min(C+Math.round(p*32e3),r.length),b=bo.length*o/32e3,M=Math.exp(-6/(32e3*(p-T))),I=Math.exp(-1/(32e3*E)),L=1/(T*32e3),B=0,z=x-y,q=v;for(let G=C;G<A;G++)B+=(y+z)*b,r[G]+=bo[B&16383]*q*Math.min(1,(G-C)*L),z*=I,G-C>=T*32e3&&(q*=M)}function l(g,p,x,y,v,T=.001,E=1){let C=Math.round(g*32e3),A=Math.min(C+Math.round(p*32e3),r.length),b=1/(T*32e3),M=Math.exp(-5.7/Math.max(1,(p-T)*32e3)),I=0,L=0,B=v,z=1-Math.exp(-Gh*x/32e3),q=1-Math.exp(-Gh*y/32e3),G=1,W=Math.random()*2147483647|0||1,F=(E-1)/(32e3*p);for(let Y=C;Y<A;Y++){W^=W<<13,W^=W>>>17,W^=W<<5;let j=W/2147483648;I+=(j-I)*z*G,L+=(j-L)*q*G;let rt=(Y-C)*b,mt=rt<1?rt*rt*(3-2*rt):1;r[Y]+=(L-I)*B*mt,rt>=1&&(B*=M),G+=F}}function c(g,p,x,y){let v=[[1,1,.47],[1.637,.78,.29],[2.812,.58,.23],[4.585,.47,.16],[6.941,.37,.16],[9.216,.28,.11]];for(let[T,E,C]of v){let A=p*T*Li(.984,1.016);A>12e3||a(g+Li(0,.0015),x*E,A*1.026,A,y*C,58e-5,.009)}}function h(g,p){l(g,.048,650,11200,.93*p),l(g+.003,.12,150,1700,1.12*p,.002,.4),a(g,.203,311,64,.88*p,65e-5,.015),a(g+.001,.112,594,145,.42*p,4e-4,.008),a(g+.009,.258,122,54,.57*p,.002,.025),c(g+.002,401,.31,.63*p),l(g+.043,.122,300,3600,.23*p,.003),l(g+.078,.22,200,1400,.17*p,.006)}function f(g,p,x){for(let y=0;y<p;y++){let v=(y+Li(.05,.84))/p,T=g+.44*v*v,E=Li(920,4320),C=x*(1-v*.78);l(T,.046,960,13200,C*.49),a(T,.067+v*.089,E*1.06,E,C*.21,41e-5,.004),a(T+.003,.084,E*1.77,E*1.73,C*.097),y%3===2&&c(T+.036,E*.27,.16,C*.24)}}function d(g,p,x,y){for(let v=0;v<p;v++){let T=g+(v+Math.random()*.49)*x;l(T,Li(.009,.034),1500,13400,y*Li(.34,.84),31e-5,.36),a(T,.026,Li(1800,4200),320,y*.19,3e-4,.0028)}}n({ring:a,air:l,plate:c,punch:h,debris:f,arcs:d});let u=.001,_=0,m=0;for(let g=0;g<r.length;g++){let p=r[g];m=p-_+.995*m,_=p,r[g]=m*Math.min(1,(r.length-g)/384),u=Math.max(u,Math.abs(r[g]))}for(let g=0;g<r.length;g++)r[g]/=u;return s}var Hh={whoosh:[.225,.29,({air:i,ring:t})=>{i(0,.172,112,1860,1,.048,.21),i(.014,.121,810,6800,.26,.023,.18),t(.021,.122,231,68,.121,.036,.028)}],smack:[.378,.68,({punch:i})=>i(0,1)],break:[.81,.68,({ring:i,air:t,plate:e,debris:n,arcs:s})=>{t(0,.095,440,11200,.97),i(0,.27,268,65,1.04),e(0,283,.48,.88),e(.019,507,.31,.65),t(.04,.49,170,2750,.72,.009,.29),s(.023,10,.011,.43),n(.024,24,.84),e(.379,187,.34,.33),t(.464,.154,800,5800,.17,.005)}],ko:[1.26,.83,({ring:i,air:t,punch:e,plate:n,debris:s,arcs:r})=>{e(0,1),i(.031,.82,131,38,1.06,.002,.047),i(.031,.37,361,79,.58,.002,.022),t(.034,.94,65,1860,1.8,.004,.22),t(.046,.48,480,10140,.82,.004,.32),n(.043,203,.86,.96),s(.056,31,.68),r(.12,14,.016,.39),n(.456,138,.73,.52),t(.517,.65,128,2820,.26,.019,.41),n(.695,356,.42,.18)}],counter:[.554,.72,({punch:i,ring:t,plate:e,arcs:n})=>{i(0,.9),e(.003,760,.38,.83),t(.007,.2,1370,265,.47,.001,.02),n(.028,6,.012,.36),e(.104,318,.34,.3)}],guard:[.329,.44,({plate:i,air:t,ring:e})=>{i(0,681,.28,.83),i(.011,383,.2,.53),e(.001,.105,292,111,.37),t(0,.07,500,6500,.89),t(.038,.115,720,2540,.41,.006,.6)}],bell:[1.17,.31,({ring:i,air:t})=>{t(0,.024,960,8200,.42);for(let[e,n,s]of[[714,.36,1.12],[721,.19,1],[1193,.29,.69],[1837,.17,.49],[2846,.08,.24],[3972,.08,.18]])i(0,s,e,e,n)}],charge:[.61,.274,({ring:i,air:t,arcs:e})=>{i(0,.574,53,338,.59,.474,.28),i(.06,.48,166,685,.117,.364,.24),t(.02,.52,330,1860,.55,.412,2.42),e(.16,14,.025,.26)}],dodge:[.296,.27,({air:i,ring:t})=>{i(0,.255,58,904,1,.051,.23),i(.079,.166,86,1306,.82,.052,.58),t(.064,.201,415,117,.083,.026,.045),i(.013,.195,370,6450,.27,.01,.31),i(.069,.182,450,3e3,.33,.022,.16),t(.019,.17,178,57,.088,.014,.031)}],alert:[.279,.23,({ring:i,air:t})=>{for(let e of[0,.105])i(e,.139,904,617,.52,.002,.051),i(e,.11,1478,1102,.19,.002,.05),t(e,.045,2100,8800,.185)}],tap:[.107,.196,({air:i,plate:t})=>{i(0,.018,1160,8400,.57),t(.001,974,.091,.47)}]},Kl=class{constructor(){this.ctx=null,this.bank=new Map,this.live=new Set,this.previous=new Map,this.muted=!1}unlock(){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t){if(!this.ctx||this.ctx.state==="closed")try{let e=this.ctx=new t({latencyHint:"interactive"});this.live.clear(),this.previous.clear(),this.bank.clear(),this.sum=e.createGain(),this.sum.gain.value=.25;let n=e.createWaveShaper(),s=new Float32Array(4097);for(let r=0;r<s.length;r++)s[r]=.865*Math.tanh((r/2048-1)*7.52);n.curve=s,this.master=e.createGain(),this.master.gain.value=this.muted?0:1,this.sum.connect(n),n.connect(this.master),this.master.connect(e.destination)}catch{this.ctx=null;return}(this.ctx.state==="suspended"||this.ctx.state==="interrupted")&&this.ctx.resume().catch(()=>{})}}mute(t){if(this.muted=!!t,!this.ctx)return;let e=this.ctx.currentTime,n=this.master.gain;if(n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(this.muted?0:1,e+.004),this.muted){for(let{source:s}of this.live)s.stop(e+.005);this.previous.clear()}}play(t,e=1,n=0){let s=this.ctx;if(!s||this.muted||s.state==="closed"||!Object.prototype.hasOwnProperty.call(Hh,t))return;e=Number.isFinite(e)?yd(e,.2,1.3):1,n=Number.isFinite(n)?yd(n,-1,1):0;let r=s.currentTime,o=t+(n<-.22?"l":n>.22?"r":"c"),a=this.previous.get(o);if(a!==void 0&&r-a<.014)return;this.previous.set(o,r);let l=t+(Math.random()<.5?0:1);this.bank.has(l)||this.bank.set(l,Ix(s,t));let c=s.createBufferSource(),h=s.createGain();c.buffer=this.bank.get(l);let f=Li(.963,1.04)*(1.082-.082*e);c.playbackRate.value=f;let d=s.currentTime;if(t==="ko"||this.live.size>=18){for(let m of this.live)if(m.gain.gain.setTargetAtTime(0,d,.009),m.source.stop(d+.05),this.live.delete(m),t!=="ko")break}h.gain.value=Hh[t][1]*Math.pow(e,.69)/Math.sqrt(1+.083*this.live.size),c.connect(h);let u=s.createStereoPanner?.();u?(u.pan.value=n,h.connect(u),u.connect(this.sum)):h.connect(this.sum);let _={source:c,gain:h};this.live.add(_),c.onended=()=>{this.live.delete(_),c.disconnect(),h.disconnect(),u?.disconnect()},c.start(d)}};var Is=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(Is||{}),Px=[0,1],Md=[1,0],bd=[2,3],Sd=[3,2],Lx={L:Px,M:Md,Q:bd,H:Sd},Dx=/^\d*$/,Ux=/^[A-Z0-9 $%*+./:-]*$/,Wh="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Zh=1,Jh=40,vd=3,Nx=3,jl=40,Fx=10,wd=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Td=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Xh=class{constructor(t,e,n,s){Kn(this,"size");Kn(this,"mask");Kn(this,"modules",[]);Kn(this,"types",[]);if(this.version=t,this.ecc=e,t<Zh||t>Jh)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let o=this.addEccAndInterleave(n);if(this.drawCodewords(o),s===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<a&&(s=l,a=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,Is.Timing),this.setFunctionModule(n,6,n%2===0,Is.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,Di(s,r));this.setFunctionModule(8,7,Di(s,6)),this.setFunctionModule(8,8,Di(s,7)),this.setFunctionModule(7,8,Di(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,Di(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,Di(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,Di(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=Di(e,n),r=this.size-11+n%3,o=Math.floor(n/3);this.setFunctionModule(r,o,s),this.setFunctionModule(o,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),o=t+s,a=e+n;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,r!==2&&r!==4,Is.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,Is.Alignment)}setFunctionModule(t,e,n,s=Is.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==Ql(e,n))throw new RangeError("Invalid argument");let s=Td[n[0]][e],r=wd[n[0]][e],o=Math.floor(qh(e)/8),a=s-o%s,l=Math.floor(o/s),c=[],h=Xx(r);for(let d=0,u=0;d<s;d++){let _=t.slice(u,u+l-r+(d<a?0:1));u+=_.length;let m=qx(_,h);d<a&&_.push(0),c.push(_.concat(m))}let f=[];for(let d=0;d<c[0].length;d++)c.forEach((u,_)=>{(d!==l-r||_>=a)&&f.push(u[d])});return f}drawCodewords(t){if(t.length!==Math.floor(qh(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let o=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][o]&&e<t.length*8&&(this.modules[l][o]=Di(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===o?(a++,a===5?t+=vd:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*jl),o=this.modules[r][c],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*jl}for(let r=0;r<this.size;r++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===o?(a++,a===5?t+=vd:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*jl),o=this.modules[c][r],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*jl}for(let r=0;r<this.size-1;r++)for(let o=0;o<this.size-1;o++){let a=this.modules[r][o];a===this.modules[r][o+1]&&a===this.modules[r+1][o]&&a===this.modules[r+1][o+1]&&(t+=Nx)}let e=0;for(let r of this.modules)e=r.reduce((o,a)=>o+(a?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*Fx,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function Ui(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function Di(i,t){return(i>>>t&1)!==0}var So=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},Ox=[1,10,12,14],Bx=[2,9,11,13],zx=[4,8,16,16];function Ad(i,t){return i[Math.floor((t+7)/17)+1]}function Ed(i){let t=[];for(let e of i)Ui(e,8,t);return new So(zx,i.length,t)}function kx(i){if(!Cd(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);Ui(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new So(Ox,i.length,t)}function Vx(i){if(!Rd(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=Wh.indexOf(i.charAt(e))*45;n+=Wh.indexOf(i.charAt(e+1)),Ui(n,11,t)}return e<i.length&&Ui(Wh.indexOf(i.charAt(e)),6,t),new So(Bx,i.length,t)}function Gx(i){return i===""?[]:Cd(i)?[kx(i)]:Rd(i)?[Vx(i)]:[Ed(Wx(i))]}function Cd(i){return Dx.test(i)}function Rd(i){return Ux.test(i)}function Hx(i,t){let e=0;for(let n of i){let s=Ad(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function Wx(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function qh(i){if(i<Zh||i>Jh)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function Ql(i,t){return Math.floor(qh(i)/8)-wd[t[0]][i]*Td[t[0]][i]}function Xx(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=Yh(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=Yh(e,2)}return t}function qx(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,o)=>e[o]^=Yh(r,s))}return e}function Yh(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function Yx(i,t,e=1,n=40,s=-1,r=!0){if(!(Zh<=e&&e<=n&&n<=Jh)||s<-1||s>7)throw new RangeError("Invalid value");let o,a;for(o=e;;o++){let f=Ql(o,t)*8,d=Hx(i,o);if(d<=f){a=d;break}if(o>=n)throw new RangeError("Data too long")}for(let f of[Md,bd,Sd])r&&a<=Ql(o,f)*8&&(t=f);let l=[];for(let f of i){Ui(f.mode[0],4,l),Ui(f.numChars,Ad(f.mode,o),l);for(let d of f.getData())l.push(d)}let c=Ql(o,t)*8;Ui(0,Math.min(4,c-l.length),l),Ui(0,(8-l.length%8)%8,l);for(let f=236;l.length<c;f^=253)Ui(f,8,l);let h=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((f,d)=>h[d>>>3]|=f<<7-(d&7)),new Xh(o,t,h,s)}function Id(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:o=-1,border:a=1}=t||{},l=typeof i=="string"?Gx(i):Array.isArray(i)?[Ed(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=Yx(l,Lx[e],s,r,o,n),h=Zx({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return t?.invert&&(h.data=h.data.map(f=>f.map(d=>!d))),t?.onEncoded?.(h),h}function Zx(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let o=0;o<t;o++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},o=>!1)),i.data.push(Array.from({length:n},o=>!1));let s=Is.Border;i.types.forEach(r=>{for(let o=0;o<t;o++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},o=>s)),i.types.push(Array.from({length:n},o=>s));return i}var Yn="#070b14",Ni="#fff3d6",Ge="#ff5c21",Zn="#44f6e4",Ln='"Arial Black",Arial,sans-serif',bn='"Grain Sans","Microsoft YaHei",sans-serif',Pd=i=>Math.max(0,Math.trunc(Number(i)||0)).toLocaleString("en-US"),$h=Math.PI*2;function Ld({picture:i,title:t,index:e,points:n,best:s,counters:r,grade:o,url:a,challenge:l}){let c=!o,h=document.createElement("canvas"),f=h.width=1080,d=h.height=1440,u=h.getContext("2d",{alpha:!1});function _(W,...F){u.beginPath();for(let Y=0;Y<F.length;Y+=2)u.lineTo(F[Y],F[Y+1]);u.closePath(),u.fillStyle=W,u.fill()}function m(W,F,Y,j,rt){u.fillStyle=W,u.fillRect(F,Y,j,rt)}function g(W,F,Y,j,...rt){let mt=u.createLinearGradient(W,F,Y,j);return rt.forEach((kt,Zt)=>mt.addColorStop(Zt/(rt.length-1),kt)),mt}function p(W,F,Y,j,rt,mt){u.beginPath(),u.moveTo(Y,j),u.lineTo(rt,mt),u.lineWidth=F,u.strokeStyle=W,u.stroke()}function x(W,F,Y,j,rt,mt=1050,kt=bn,Zt=0,qt=!1,$=0){u.save(),u.translate(F,Y),u.transform(1,0,-Zt,1,0,0),u.font="900 "+j+"px "+kt,u.textAlign=qt?"center":"left",u.fillStyle=rt,$&&(u.strokeStyle=rt,u.lineWidth=$,u.lineJoin="round",u.strokeText(W,0,0,mt)),u.fillText(W,0,0,mt),u.restore()}function y(W,F,Y,j,rt,mt,kt){let Zt=rt*.46;for(let qt=0;qt<Y;qt++,W+=j+mt)_(kt,W,F,W+j,F,W+j-Zt,F+rt,W-Zt,F+rt)}function v(W,F,Y,j){let rt=[];for(let mt=0;mt<10;mt++){let kt=mt*$h/10-Math.PI/2,Zt=Y*(mt%2?.46:1);rt.push(W+Math.cos(kt)*Zt,F+Math.sin(kt)*Zt)}_(j,...rt)}m(Yn,0,0,f,d);let T=Math.max(f/i.width,860/i.height),E=f/T,C=860/T;u.imageSmoothingQuality="high",u.drawImage(i,(i.width-E)/2,(i.height-C)/2,E,C,0,65,f,860);let A=u.createRadialGradient(540,444,224,540,444,664);A.addColorStop(0,"#02061400"),A.addColorStop(1,"#010612b8"),m(A,0,65,f,860),m(g(0,561,0,904,"#06091200","#06091280","#060912fa"),0,561,f,363);for(let W of[0,1]){u.save(),W&&(u.translate(f,0),u.scale(-1,1));let F=W?Zn:Ge;u.fillStyle=F,u.globalAlpha=.59,u.beginPath();for(let Y=0;Y<15;Y++)for(let j=0;j<66;j++){let rt=4+Y*12,mt=135+j*12+Y%2*6,kt=(1-Y/15)*Math.max(.1,3.8-Math.abs(mt-503)*.007);u.moveTo(rt+kt,mt),u.arc(rt,mt,kt,0,$h)}u.fill();for(let[Y,j,rt]of[[276,212,16],[318,135,5],[551,178,9],[614,264,18],[668,137,6]]){let mt=Y+(454-Y)*j/502;_(F,0,Y,j,mt,0,Y+rt)}u.restore()}_(Yn,0,0,f,0,f,129,0,177),_(Ge,0,163,f,121,f,128,0,179),_(Zn,805,141,1080,130,1080,134,804,145),u.save(),u.translate(110,86),u.transform(1,0,-.17,1,0,0),u.beginPath(),u.arc(0,0,45,.08*Math.PI,1.82*Math.PI),u.strokeStyle=Ge,u.lineWidth=13,u.stroke(),_(Ni,-1,-34,23,-34,5,-8,29,-8,-15,39,-5,7,-28,7),m(Yn,-57,-17,19,9),m(Yn,-60,4,21,9),m(Ge,-79,-17,30,7),m(Ge,-66,4,17,7),u.restore(),x("\u4E0B\u73ED\u62F3\u9986",178,119,84,"#902000",370,bn,.15,!1,3),x("\u4E0B\u73ED\u62F3\u9986",175,113,84,Ni,370,bn,.15,!1,2),x("CLOCK",553,72,42,Ge,175,Ln,.19,!1,1),x("OUT",549,112,46,Ge,156,Ln,.19,!1,1),y(670,80,3,8,30,6,Ge),x(c?"\u64C2\u53F0\u9080\u8BF7":"\u62F3\u8D5B\u6218\u62A5",789,88,45,Zn,227,bn,.12),y(803,100,14,10,7,5,"#207479");let b=String(e+1).padStart(2,"0");u.save(),u.translate(60,839),u.rotate(-.045),_(Zn,3,-153,208,-153,193,-105,-11,-105),x("\u7B2C "+b+" \u5173",19,-117,34,Yn,157,bn,.12),y(221,-153,3,12,48,8,Zn),x("VS",-10,0,87,Ge,122,Ln,.21,!1,4),x(t,144,6,104,"#1a3342",480,bn,.15,!1,3),x(t,140,0,104,Ni,480,bn,.15,!1,2),u.restore(),_(Yn,0,912,f,842,f,d,0,d),_(g(0,0,960,0,Ge,"#ff8d37",Ge),0,898,f,827,f,842,0,916),_(Ni,0,923,670,877,0,930),u.save(),u.translate(867,763),u.rotate(.11);function M(W,F){let Y=[];for(let j=0;j<8;j++){let rt=(j+.5)*$h/8;Y.push(W*Math.cos(rt),W*Math.sin(rt))}_(F,...Y)}let I=o==="S",L=o==="B"?Zn:Ge;if(u.save(),u.translate(4,13),M(158,"#01030adc"),u.restore(),M(160,Yn),M(154,L),M(143,Yn),M(136,L),M(134,Yn),c)x("ROUND",0,-55,33,Ni,164,Ln,.1,!0),x(b,-4,75,152,Zn,185,Ln,.1,!0,4);else{x("R A N K",-2,-77,28,L,162,Ln,.1,!0,1);let W=g(0,-126,0,5,I?"#ffffb6":Ni,I?"#ffba26":L,I?Ge:L);x(o,-3,71,178,L,165,Ln,.14,!0,6),x(o,-7,64,178,W,165,Ln,.14,!0,3);let F=I?3:o==="A"?2:1;for(let Y=0;Y<F;Y++)v(40*(Y-(F-1)/2),99,15,I?"#ffc349":L)}if(u.restore(),c)x("\u672C\u573A\u6311\u6218",62,1016,38,Zn,195,bn,.08),y(287,984,6,12,32,8,Zn),x(l,53,1163,103,Ge,595,bn,.13,!1,2),p("#36424f",2,63,1229,666,1229),x("\u53CC\u6307\u683C\u6321\uFF0C\u53CC\u62F3\u4E00\u8D77\u4E0A\uFF01",60,1324,50,Ni,594,bn,.075);else{let Y=function(j,rt,mt,kt){x(Pd(rt),j,1331,91,Zn,112,Ln,.12,!1,2),x(mt,j+130,1297,32,Ni,134,bn),x(kt,j+130,1331,23,"#93a7b5",137,Ln)};x("\u672C\u573A\u5F97\u5206",62,1016,38,Ni,195,bn,.08),p("#36424f",2,251,1002,666,1002),y(632,993,3,9,18,6,Zn);let W=Pd(n),F=g(0,-135,0,18,"#ffb542","#ff8629","#ff5617");x(W,52,1181,176,"#722313",583,Ln,.15,!1,5),x(W,49,1174,176,F,583,Ln,.15,!1,4),p("#36424f",2,63,1229,666,1229),Y(60,s,"\u6700\u9AD8\u8FDE\u51FB","COMBO"),Y(383,r,"\u6210\u529F\u53CD\u51FB","COUNTER"),p("#36424f",3,357,1265,357,1334)}p("#3f4953",2,62,1385,638,1385),y(637,1374,23,11,22,6,Ge),_(Ge,0,1374,61,1374,50,1396,0,1396);let B=Id(String(a),{ecc:"M",border:4}),z=Math.floor(278/B.size),q=868-Math.floor(B.size*z/2),G=1117-Math.floor(B.size*z/2);m("#fff9e9",722,971,292,292),m(Ge,722,1263,292,78),x("\u626B\u7801\u6765\u6218",834,1317,40,Yn,177,bn,.09,!0,1);for(let W=937;W<=961;W+=24)_(Yn,W,1287,W+14,1287,W+28,1302,W+14,1317,W,1317,W+14,1302);return B.data.forEach((W,F)=>W.forEach((Y,j)=>{Y&&m("#060b13",q+j*z,G+F*z,z,z)})),h}var Ct=i=>document.querySelector(i),se=(i,t)=>{let e=Ct(i);e.textContent!==String(t)&&(e.textContent=t)},Eo=Ct("#game"),rs=Ct("#ring"),Me=Ct("#sheet"),hn=new Kl,rn=new Wl,wr=new Audio("art/overtime.mp3");wr.loop=!0;wr.volume=.19;var Mr=0,Ud=1,Kh=-10;function Nd(i){!N||N.over||Me.open||N.time-Kh<.69&&N.running||(Jn(),Kh=N.time,Mr=.44,Ud=i,rn.cancelTouch(),Un(),hn.play("dodge",.85,i*.7))}var Fd="clockout-v1",Od={stage:0,glove:0,muted:!1,marks:Array(18).fill(0),best:Array(18).fill(0),endless:0,memo:"",memoOn:!0,job:null,cursors:{}},It=Od;try{let i=JSON.parse(localStorage.getItem(Fd));i&&i.best?.length===18&&i.marks?.length===18&&(It={...Od,...i})}catch{}var Ps=()=>{try{localStorage.setItem(Fd,JSON.stringify(It))}catch{Ne("\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u6210\u7EE9\u4EC5\u672C\u6B21\u6709\u6548")}},Tr=()=>It.marks.filter(Boolean).length,Ro=i=>String(i+1).padStart(2,"0"),Jx="https://jevonscode.github.io/clockout-club/",Ht,N,Xe="idle",Fe=new Map,wo=!1,cn=[],Ls=-1,ci="",sc="",nu,tc,br,jh,To,Co,Dd,Sr=0,ec=!1;var Ar=0,We=!1,rc=0;var oc=0,Er=0,nc=!1,lc=new URLSearchParams(location.search),Ao=jt(Number(lc.get("score"))||0,0,99999999);function Ne(i,t=1450){clearTimeout(Dd),se("#toast",i),Dd=setTimeout(()=>se("#toast",""),t)}function Bd(){hn.mute(It.muted),Ct("#sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z '+(It.muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8M19 5q7 7 0 14")+'"/></svg>',Ct("#sound").setAttribute("aria-pressed",String(!It.muted))}function Jn(){hn.unlock(),wr.paused&&!It.muted&&wr.play().catch(()=>{})}var ee=(i,t,e="",n="")=>'<button id="'+i+'" class="'+e+'" '+n+">"+t+"</button>",Dn=(...i)=>'<div class="row">'+i.join("")+"</div>";function Ds(i,t,e){Me.dataset.view=i,ci=i,Us(),cn=[],se("#hold",""),Ne(""),Me.innerHTML=ee("close","\xD7","",'aria-label="\u5173\u95ED"')+"<h2>"+t+"</h2>"+e,Me.open||Me.showModal(),Me.scrollTop=0}function ic(){if((ci==="jobs"||ci==="memo")&&!It.job&&(It.memo?It.job=N.choice.job.id:_o(It,N.choice),Ps()),ci==="share"&&sc==="menu"){Io();return}if(ci==="share"&&sc==="result"){eu();return}if(ci==="result"){is(N.i,We);return}if(Xe==="end"){eu();return}ci="",Me.close(),Er=performance.now()}function is(i,t=!1,e=0){Me.open&&Me.close(),(!t||!e)&&(rc=0),Mr=0,Kh=-10,We=t,Ar=e,ci="",sc="",Xe="idle",cn=[],Us(),Ls=-1;let n=N?.extra.seen;N=new zl(i,It.glove,Ar,t,e?N.health:3),n&&(N.extra.seen=n),t||(It.stage=i),Co=kl[N.i][0];let s=Uh(It);(It.job||Ht.rival)&&!(It.memo&&It.memoOn)&&_o(It,s),Ps(),Qh(s,!0),Eo.style.setProperty("--accent",N.trial.color),Eo.classList.remove("bonus"),nu=Ht.picture(),nc=!1,Sr=0,Ct("#flash").style.opacity=0,oc=0,se("#enemy",Co),se("#round",t?"\u221E "+(e+1):"R "+Ro(i)),se("#ko",""),se("#warning",""),se("#hold",""),se("#tip",t?"\u4E09\u683C\u4F53\u529B \xB7 \u6321\u4F4F\u653B\u51FB\u6216\u4E0B\u6ED1\u95EA\u907F":Ao&&i===Number(lc.get("round"))-1?"\u597D\u53CB\u6311\u6218 \xB7 \u8D85\u8FC7 "+Ao+" \u5206":i?kl[N.i][2]:"\u70B9\u6309\u76F4\u62F3 \xB7 \u53CC\u6307\u683C\u6321 \xB7 \u4E0A\u5212\u52FE\u62F3"),Ct("#float").replaceChildren(),Ne(""),Fi(),t&&e&&(Xe="fight",N.begin(),Fi()),Er=performance.now()}var He;function Qh(i,t=!1){let e=It.memoOn&&It.memo;N.line=e||i.line,N.choice=i,N.reply=e?"\u70E6\u5FC3\u4E8B\u5DF2\u6253\u98DE":i.job.reply,se("#note",(e?"\u624B\u5199":i.job.name)+" \xB7 "+N.line+" \u2197"),t?Ht.set(N,N.line):Ht.label(N.line)}function tu(){for(let i of Me.querySelectorAll("[data-job]"))i.setAttribute("aria-pressed",i.dataset.job===He.job.id);se("#quote",He.line),se("#retort","\u6253\u98DE\u5B83  /  "+He.job.reply)}function iu(){He=N.choice,Ds("jobs","\u4ECA\u5929\u5E72\u54EA\u884C\uFF1F",'<div class="stamp">\u4E0B\u73ED\u62F3\u9986\u3000/\u3000CLOCK OUT</div><div class="slip"><div><strong id="quote" aria-live="polite"></strong><span id="retort"></span></div>'+ee("reroll","\u6362\u4E00\u53E5")+'</div><div class="jobs">'+Hl.map(i=>ee("job-"+i.id,i.name,"",'data-job="'+i.id+'"')).join("")+"</div><p>\u6BCF\u573A\u6362\u4E00\u53E5\uFF0C\u804C\u4E1A\u548C\u4FBF\u7B7E\u53EA\u5B58\u5728\u672C\u673A\u3002</p>"+Dn(ee("write",It.memo?"\u7528\u624B\u5199\u4FBF\u7B7E":"\u81EA\u5DF1\u5199"),ee("pick","\u8D34\u4E0A\u5F00\u6253","primary"))),tu()}function $x(){Ds("memo","\u4ECA\u5929\u60F3\u6253\u98DE\u4EC0\u4E48\uFF1F",'<p>\u5199\u5728\u5B83\u80F8\u524D\uFF0C\u51E0\u62F3\u5C31\u6253\u98DE\u3002\u6700\u591A\u516B\u4E2A\u5B57\uFF0C\u53EA\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002\u5206\u4EAB\u6D77\u62A5\u4E0D\u4F1A\u5E26\u4E0A\u4F60\u5199\u7684\u5185\u5BB9\u3002</p><input id="memo" maxlength="8" placeholder="'+He.line+'">'+Dn(ee("mode",ac()?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F"),ee("mute",It.muted?"\u6253\u5F00\u58F0\u97F3":"\u5173\u95ED\u58F0\u97F3"))+Dn(ee("noteEdit","\u9009\u804C\u4E1A"),ee("clear","\u91CD\u5199"),ee("saveNote","\u8D34\u4E0A\u53BB","primary"))),Ct("#memo").value=It.memo,Ct("#memo").focus(),Ct("#memo").select()}function Io(){let i=Tr();Ds("menu","\u62F3\u9986\u4F11\u606F\u533A","<small>\u5DF2\u51FB\u7834 "+i+" / 18\u3000\xB7\u3000\u65E0\u5C3D\u7EAA\u5F55 "+It.endless+"</small>"+Dn(ee("resume","\u56DE\u5230\u62F3\u53F0","primary"),ee("help","\u62DB\u5F0F\u8868"),ee("share","\u5206\u4EAB"))+Dn(ee("noteEdit","\u804C\u4E1A\u4FBF\u7B7E"),ee("closet","\u6362\u62F3\u5957"),ee("endless","\u65E0\u5C3D\u64C2\u53F0"))+id.map((t,e)=>"<h3>0"+(e+1)+"\u3000"+t+'</h3><div class="grid">'+kl.slice(e*6,e*6+6).map(([n],s)=>{let r=e*6+s;return ee("stage"+r,"<small>"+Ro(r)+"\u3000"+Vl(It.marks[r])+"</small>"+n+"<small>"+(It.best[r]||"\u6311\u6218")+"</small>",N.i===r?"chosen":"",'data-stage="'+(r+1)+'"')}).join("")+"</div>").join(""))}function Kx(){let i=Ht.samples();Ds("closet","\u66F4\u8863\u5BA4","<p>\u51FB\u7834\u4E0D\u540C\u5BF9\u624B\uFF0C\u89E3\u9501\u5E26\u4E13\u5C5E\u6548\u679C\u7684\u62F3\u5957\u3002\u6362\u62F3\u5957\u540E\u4F1A\u91CD\u65B0\u5F00\u59CB\u8FD9\u4E00\u573A\u3002</p>"+Xn.map(({name:t,desc:e,cost:n,c:s},r)=>'<div class="row">'+ee("glove"+r,'<img class="kit" alt="" src="'+i[r]+'">'+t+" <small>"+(n>Tr()?"\u51FB\u7834 "+n+" \u79CD\u5BF9\u624B\u89E3\u9501":e)+"</small>",r===It.glove?"chosen":"",n>Tr()?"disabled":"")+"</div>").join("")+Dn(ee("back","\u8FD4\u56DE")))}function jx(){Ds("help","\u51FA\u62F3\u6709\u8BB2\u7A76","<p>\u53CC\u6307\u540C\u65F6\u8F7B\u70B9\u62F3\u53F0\uFF0C\u7ACB\u5373\u683C\u6321\u3002\u6309\u4F4F\u5DE6\u4E0B\u89D2\u6309\u94AE\u53EF\u4EE5\u6301\u7EED\u9632\u5B88\u3002\u53CC\u6307\u4E00\u8D77\u6ED1\u52A8\u80FD\u540C\u65F6\u51FA\u62F3\uFF0C\u957F\u6309\u540E\u677E\u5F00\u80FD\u6253\u53CC\u91CD\u62F3\u3002\u4E5F\u53EF\u4EE5\u4E00\u624B\u84C4\u529B\u3001\u4E00\u624B\u6253\u3002\u7784\u51C6\u673A\u5934\u6216\u673A\u8EAB\uFF0C\u70B9\u6309\u76F4\u62F3\uFF0C\u6A2A\u6ED1\u6446\u62F3\uFF0C\u4E0A\u5212\u4E0A\u52FE\u62F3\u3002\u6309\u4F4F\u84C4\u529B\u518D\u677E\u5F00\u6253\u91CD\u62F3\uFF0C\u6253\u5230\u7A7A\u5904\u4F1A\u65AD\u8FDE\u3002\u6012\u6C14\u6EE1\u65F6\u6309\u4E0B\u73ED\u62F3\u3002</p><p>\u4E0A\u52FE\u548C\u91CD\u62F3\u53EF\u7834\u9632\u3002\u7EA2\u6761\u51FA\u73B0\u65F6\u53CC\u6307\u683C\u6321\uFF0C\u6216\u5411\u4E0B\u6ED1\u95EA\u907F\u3002\u9632\u4F4F\u540E\u9A6C\u4E0A\u8FD8\u51FB\uFF0C\u666E\u901A\u573A\u56DE 8 \u70B9\u8840\u3002\u8840\u91CF\u5F52\u96F6\u5C31\u8F93\u3002\u7B2C\u4E09\u573A\u8D77\u8FDE\u7EED\u76F4\u62F3\u4F1A\u88AB\u770B\u7A7F\uFF0C\u522B\u5FD8\u4E86\u6362\u62DB\u3002\u65E0\u5C3D\u64C2\u53F0\u53EA\u6709\u4E09\u683C\uFF0C\u8DE8\u573A\u4FDD\u7559\uFF0C\u4E0D\u80FD\u56DE\u8840\u3002</p><p>\u4ECE\u9053\u5177\u4E0A\u8D77\u624B\uFF0C\u6A2A\u626B\u9000\u56DE\u52A0\u73ED\u5355\u3001\u62A2\u91D1\u5DE5\u724C\uFF0C\u4E0A\u6311\u5496\u5561\u80FD\u56DE\u8840\uFF0C\u907F\u5F00\u7EA2\u95F9\u949F\u3002\u4E24\u624B\u5728 0.45 \u79D2\u5185\u90FD\u6253\u4E2D\uFF0C\u989D\u5916\u52A0 2000 \u5206\u3002\u952E\u76D8 Z / X \u5904\u7406\u5DE6 / \u53F3\u9053\u5177\u3002</p><p>\u51FB\u5012\u5F97\u4E00\u661F\u3002\u8FBE\u6210\u8FDE\u51FB\u76EE\u6807\u3001\u6309\u987A\u5E8F\u5B8C\u6210\u672C\u5173\u62DB\u5F0F\u5404\u52A0\u4E00\u661F\u3002\u5B8C\u6210\u62DB\u5F0F\u8FD8\u80FD\u52A0 1500 \u5206\u3001\u6655\u4F4F\u5BF9\u624B\u3001\u5145\u6EE1\u6012\u6C14\u3002\u5F53\u524D\u76EE\u6807\u4E3A "+(6+N.act*3)+" \u8FDE\u51FB\u3001"+N.task[0]+"\u3002</p><p>\u952E\u76D8 A / D \u76F4\u62F3\uFF0CQ / E \u6446\u62F3\uFF0CW \u4E0A\u52FE\uFF0C\u957F\u6309 F \u84C4\u529B\uFF0CS \u683C\u6321\uFF0C\u5DE6\u53F3\u952E\u95EA\u907F\uFF0C\u7A7A\u683C\u4E0B\u73ED\u62F3\u3002Esc \u6682\u505C\u3002</p>"+Dn(ee("back","\u8FD4\u56DE"),ee("resume","\u5F00\u6253","primary")))}function Qx(){Xe="end",Fi(),rc+=N.points;let i=Tr();We?It.endless=Math.max(It.endless,rc):N.lost||(It.best[N.i]=Math.max(N.points,It.best[N.i]),It.marks[N.i]=Math.max(N.grade,It.marks[N.i])),N.reward=Xn.find(t=>t.cost>i&&t.cost<=Tr()),Ps(),eu()}function eu(){let i=N.lost,t=i?We?"\u6536\u5DE5 \xB7 \u8FDE\u80DC "+Ar+" \u573A":"\u88AB\u51FB\u5012\u4E86":We?"\u65E0\u5C3D \xB7 "+(Ar+1)+" \u8FDE\u80DC":Tr()===18?"\u5168\u5458\u4E0B\u73ED\uFF01":Co+" \xB7 \u5DF2\u62C6\u89E3";Ds("result",t,'<div class="final"><b class="rating">'+(i?"0":Vl(N.grade))+"</b><div><small>"+(We?"\u8FDE\u7EED\u5F97\u5206":"\u672C\u573A\u5F97\u5206")+'</small><br><b class="big">'+(We?rc:N.points).toLocaleString()+"</b></div></div><p>\u6700\u9AD8 "+N.best+" \u8FDE\u51FB\u3000\xB7\u3000\u53CD\u51FB "+N.counters+"\u3000\xB7\u3000\u7834\u9632 "+N.breaks+"<br>"+N.hits+" \u62F3\u3000\xB7\u3000"+N.time.toFixed(1)+" \u79D2\u3000\xB7\u3000\u4E0B\u73ED\u62F3 "+N.supers+" \u6B21<br>\u6328\u6253 "+N.taken+" \u6B21\u3000\xB7\u3000\u683C\u6321 "+N.blocks+" \u6B21\u3000\xB7\u3000\u95EA\u907F "+N.dodges+" \u6B21</p>"+(N.extra.collected?"<small>\u6253\u98DE\u9053\u5177 "+N.extra.collected+"\u3000\xB7\u3000\u53CC\u624B\u6253\u5361 "+N.extra.doubles+"</small>":"")+"<p>"+N.trial.name+"\u3000"+(N.task[1]?"\u2605 \u5B8C\u6210\u3000+1500":N.progress+" / "+N.trial.steps.length)+"</p><small>"+(i?We?"\u4F53\u529B\u7528\u5B8C\u4E86 \xB7 \u65E0\u5C3D\u7EAA\u5F55 "+It.endless:"\u5BF9\u624B\u8FD8\u5269 "+Math.ceil(N.hp/N.max*100)+"% \u8840\uFF0C\u53CC\u6307\u6321\u4F4F\u518D\u8FD8\u51FB\u80FD\u56DE\u8840\u3002":N.reward?"\u89E3\u9501\u62F3\u5957 \xB7 "+N.reward.name:Ao&&N.i===Number(lc.get("round"))-1?N.points>Ao?"\u8D62\u4E86\u597D\u53CB\u6311\u6218\uFF01":"\u597D\u53CB\u7EAA\u5F55 "+Ao:N.grade===3?"\u4E09\u9897\u661F\u90FD\u62FF\u5230\u4E86\uFF01":N.best<6+N.act*3?"\u4E0B\u4E2A\u76EE\u6807 \xB7 \u6253\u51FA "+(6+N.act*3)+" \u8FDE\u51FB":"\u8BD5\u8BD5 "+N.task[0])+"</small>"+(i?Dn(ee("share","\u9080\u8BF7\u670B\u53CB"),ee("retry",We?"\u518D\u5F00\u4E00\u5C40":"\u6EE1\u8840\u518D\u6218","primary")):Dn(ee("retry","\u518D\u6253\u4E00\u6B21"),ee("share","\u5206\u4EAB\u6218\u62A5"),ee("next",We?"\u4E0B\u4E00\u6CE2":N.i===17?"\u65E0\u5C3D\u64C2\u53F0":"\u4E0B\u4E00\u573A","primary")))+Dn(ee("back","\u62F3\u9986\u83DC\u5355"),ee("closet","\u6362\u62F3\u5957")))}var ac=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);function cc(){let i=ac(),t=i?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F",e=Ct("#expand");e.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(i?"M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6":"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6")+'"/></svg>',e.title=t,e.setAttribute("aria-label",t),e.setAttribute("aria-pressed",String(i)),Ct("#mode")&&se("#mode",t),Us(),requestAnimationFrame(()=>Ht?.resize())}async function zd(){let i=document.documentElement,t=ac()?document.exitFullscreen||document.webkitExitFullscreen:i.requestFullscreen||i.webkitRequestFullscreen;try{if(!t)throw new Error("unsupported");await t.call(ac()?document:i),cc()}catch{Me.open?Ct("#modeHint")||Me.querySelector("#mode").parentNode.insertAdjacentHTML("afterend",'<p id="modeHint">'+"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u53EF\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u6216\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u3002"+"</p>"):Ne("\u8BF7\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u6216\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55",3200)}}Ct("#expand").onclick=zd;document.addEventListener("fullscreenchange",cc);document.addEventListener("webkitfullscreenchange",cc);Ct("#invite").onclick=()=>{Jn(),kd()};function kd(){let i=Xe==="end"&&!N.lost;sc=Me.open?ci:"",To=Jx+"?round="+(N.i+1)+(i?"&score="+N.points:""),jh="\u4E0B\u73ED\u62F3\u9986 \xB7 "+Co+(i?"\uFF0C\u80FD\u8D85\u8FC7\u6211\u7684 "+N.points+" \u5206\u5417\uFF1F":"\uFF0C\u6765\u6253\u4E00\u573A\uFF01"),tc=Ld({picture:nu,title:Co,index:N.i,points:N.points,best:N.best,counters:N.counters,grade:i?Vl(N.grade):null,url:To,challenge:N.trial.name}).toDataURL("image/png"),br=null;try{let e=Uint8Array.from(atob(tc.split(",")[1]),s=>s.charCodeAt(0)),n=new File([e],"\u4E0B\u73ED\u62F3\u9986-"+Ro(N.i)+".png",{type:"image/png"});navigator.share&&navigator.canShare?.({files:[n]})&&(br=n)}catch{}Ds("share",i?"\u6652\u51FA\u6218\u62A5":"\u9080\u8BF7\u670B\u53CB\u4E0A\u64C2\u53F0",'<img id="poster" alt="\u9644\u5E26\u6311\u6218\u4E8C\u7EF4\u7801\u7684'+(i?"\u6218\u62A5":"\u9080\u8BF7\u5361")+'"><p id="shareHint">\u626B\u7801\u76F4\u8FBE\u7B2C '+(N.i+1)+" \u5173"+(i?"\uFF0C\u6311\u6218\u4F60\u7684 "+N.points+" \u5206":"")+"\u3002\u56FE\u7247\u4E0D\u542B\u4E2A\u4EBA\u4FBF\u7B7E\u3002</p>"+Dn(ee("pictureShare",br?"\u5206\u4EAB\u56FE\u7247":"\u4FDD\u5B58\u56FE\u7247","primary"),ee("copy","\u590D\u5236\u94FE\u63A5"))+(navigator.share?Dn(ee("native","\u5206\u4EAB\u94FE\u63A5"),br?ee("download","\u4FDD\u5B58\u56FE\u7247"):""):"")),Ct("#poster").src=tc}function t1(){let i=document.createElement("a");i.href=tc,i.download="\u4E0B\u73ED\u62F3\u9986-"+Ro(N.i)+".png",i.click(),se("#shareHint","\u82E5\u672A\u5F00\u59CB\u4E0B\u8F7D\uFF0C\u53EF\u957F\u6309\u56FE\u7247\u4FDD\u5B58\u3002")}Me.addEventListener("cancel",i=>{i.preventDefault(),ic()});Me.addEventListener("click",async i=>{let t=i.target.closest("button");if(!t)return;Jn();let e=t.id;if(hn.play("tap",.4),e==="close")ic();else if(e==="resume")ci="",Me.close(),Er=performance.now(),Xe==="end"&&is(N.i);else if(e==="back")Io();else if(e.startsWith("stage"))is(+t.dataset.stage-1);else if(e==="endless")is(N.i,!0);else if(e==="next")hn.play("bell"),is((N.i+1)%18,We||N.i===17,We?Ar+1:0);else if(e==="retry")is(N.i,We);else if(e==="closet")Kx();else if(e.startsWith("glove"))It.glove=+e.slice(5),Ps(),is(N.i,We);else if(e==="help")jx();else if(e==="noteEdit")iu();else if(t.dataset.job){let n=Dh(t.dataset.job);He=n===N.choice.job?N.choice:Uh(It,n),tu()}else if(e==="reroll")He={...He,index:(He.index+1)%He.job.lines.length},He.line=He.job.lines[He.index],tu();else if(e==="write")$x();else if(e==="pick")Qh(_o(It,He)),Ps(),ic();else if(e==="clear")Ct("#memo").value="",Ct("#memo").focus();else if(e==="saveNote")It.memo=Ct("#memo").value.trim().slice(0,8),It.memoOn=!!It.memo,It.job=He.job.id,Qh(It.memoOn?He:_o(It,He)),Ps(),ic();else if(e==="share")kd();else if(e==="mode")zd();else if(e==="mute")Ct("#sound").click(),t.textContent=It.muted?"\u6253\u5F00\u58F0\u97F3":"\u5173\u95ED\u58F0\u97F3";else if(e==="download"||e==="pictureShare"&&!br)t1();else if(e==="pictureShare")try{await navigator.share({files:[br],title:jh})}catch(n){n.name!=="AbortError"&&se("#shareHint","\u5F53\u524D\u5E94\u7528\u65E0\u6CD5\u63A5\u6536\u56FE\u7247\uFF0C\u53EF\u4EE5\u5148\u4FDD\u5B58\u56FE\u7247\u518D\u53D1\u9001\u3002")}else if(e==="copy")try{await navigator.clipboard.writeText(To),t.textContent="\u5DF2\u590D\u5236"}catch{Ct("#url")||Me.insertAdjacentHTML("beforeend",'<p>\u957F\u6309\u590D\u5236\u94FE\u63A5</p><input id="url" readonly>'),Ct("#url").value=To,Ct("#url").select()}else if(e==="native")try{await navigator.share({title:"\u4E0B\u73ED\u62F3\u9986",text:jh,url:To})}catch(n){n.name!=="AbortError"&&Ct("#copy").click()}});var Vd=-10;function Us(){Fe.clear(),rn.reset(),Un()}function Un(i=performance.now()){let t=rn.update(i);wo!==t&&(t&&(Vd=N.time),wo=t,Ct("#guard").classList.toggle("on",t),Ct("#guard").setAttribute("aria-pressed",String(t)))}function Fi(){let i=N.hp/N.max,t={stage:N.i+1,hp:N.hp,progress:N.progress,health:N.health,taken:N.taken,collected:N.extra.collected,doubles:N.extra.doubles,max:N.max,charge:N.charge,streak:N.streak,hits:N.hits,counters:N.counters,breaks:N.breaks,blocks:N.blocks,state:Xe,warning:N.warning.toFixed(2),guarding:+N.guarding};for(let a in t)Eo.dataset[a]!==String(t[a])&&(Eo.dataset[a]=t[a]);se("#percent",Math.ceil(i*100)+"%"),Ct("#bar u").style.transform="scaleX("+i+")",Ct("#bar").classList.toggle("critical",i<.28),se("#score b",String(N.points).padStart(5,"0"));let e=Ct("#vital"),n=N.health/N.capacity;(e.getAttribute("aria-valuenow")!==String(N.health)||e.getAttribute("aria-valuemax")!==String(N.capacity))&&(e.setAttribute("aria-valuenow",N.health),e.setAttribute("aria-valuemax",N.capacity),e.classList.toggle("low",n<=.34),e.classList.toggle("endless",We),Ct("#vital u").style.transform="scaleX("+n+")",se("#vital b",We?N.health+"/3":N.health)),se("#round",We?"\u221E "+(Ar+1):"R "+Ro(N.i)),se("#armor",N.armor>N.phase?"\u62A4\u7532 "+(N.armor-N.phase)+" / "+N.armor:""),Ct("#super").classList.toggle("full",N.charge>=100),Ct("#super i").style.transform="scaleX("+N.charge/100+")",se("#super span",N.charge>=100?"GO!":N.charge+"%"),N.streak<2?se("#combo",""):Ct("#combo b")?.textContent!==String(N.streak)&&(Ct("#combo").innerHTML="<b>"+N.streak+"</b>\u8FDE\u51FB");let s=N.trial.steps[N.progress],r=s==="\u7834"?N.guarding?"\u4E0A\u5212\u7834\u9632":"\u7B49\u5B83\u62B1\u81C2":Ol[s];se("#trial b",N.trial.name),se("#trial span",s?r:"\u2605 +1500"),se("#trial i",N.progress+"/"+N.trial.steps.length);let o=N.warning;Ct("#trial").hidden=o>0||N.perfect>0&&s!=="\u53CD"||N.guarding&&s!=="\u7834",o>0&&!nc&&(hn.play("alert",.42),nc=!0),o||(nc=!1),se("#warning",o>0?o>.52?"\u53CD\u51FB\uFF01":"\u53CC\u6307\u70B9\u6309\u683C\u6321":N.perfect>0?s==="\u53CD"?"":"\u5FEB\u53CD\u51FB\uFF01":N.guarding?s==="\u7834"?"":"\u4E0A\u5212\u7834\u9632":""),Ct("#warning").style.background=o?"linear-gradient(to right,#f74d20 "+Math.round(o*100)+"%,#791530 0)":"#124956"}function e1(i,t){let e=document.createElement("div");e.innerHTML="<small>"+(t.sheared?"\u88C5\u7532\u788E\u88C2":t.fault||(t.counter?"\u5B8C\u7F8E\u53CD\u51FB":t.crush?"\u7834\u9632\uFF01":t.deflect?"\u88AB\u6321\u4F4F":sd[i.kind]))+"</small>\u2212"+t.dmg,e.style.left=jt(50+100*i.x/Ht.view.w+14*i.side,15,85)+"%",e.style.top=jt(46-100*i.y/Ht.view.h,32,63)+"%",Ct("#float").append(e),setTimeout(()=>e.remove(),700)}function n1(i){if(i.where=Ht.rival.root.position.clone(),i.aim===null){let r=i.x+.48*Ht.lean-i.where.x;i.x=jt(r,-1.2,1.2),i.aim=Math.abs(r)>1.15?0:1-.21*Math.abs(r)}let t=N.extra.strike(N,i.item,i.kind);if(i.item&&!t){i.result={expired:!0};return}if(t){i.result=t,Ne(t.tip,1150),i.item.gone&&(Ht.fx.burst(i.where.clone().set(i.x,i.y,1.2),t.bad?16717633:16767821,.85,!1,i.item.side),hn.play(t.bad?"alert":t.pair?"bell":"counter",.76),Ht.hitstop=.045),Fi();return}let e=N.punch(i.kind,i.side,i.aim,i.hold);if(i.result=e,!e)return;if(e.miss){Ne("\u6325\u7A7A\u4E86\uFF0C\u7784\u51C6\u673A\u5934",640);return}let n=Ht.tag?.parent===Ht.rival.root,s=Ht.recoil(e,i.x,i.y);n&&Ht.tag.parent!==Ht.rival.root&&!e.ko&&Ne(N.reply+"\uFF01",1150),e.ult&&Ne(""),hn.play(e.ko?"ko":e.deflect?"guard":e.counter?"counter":"smack",.49+.67*e.force,i.side*.4),s&&hn.play("break",e.ko?1:.52),e.ko||e1(i,e),navigator.vibrate&&navigator.userActivation?.hasBeenActive&&matchMedia("(pointer:coarse)").matches&&navigator.vibrate(e.ko?[32,35,57]:e.ult?32:e.force>.5?17:7),ec=!1,Sr=e.ko?.53:e.ult?.33:.12*e.force,e.ko?(Xe="ko",se("#ko","K.O."),cn=[],oc=1.76,Us(),Ne("")):N.progress===N.trial.steps.length&&!N.bonus?(N.bonus=N.aware=!0,Eo.classList.add("bonus"),Ht.slow=.55,hn.play("bell",.6),Ne("\u6311\u6218\u8FBE\u6210 \xB7 \u4E0B\u73ED\u62F3\u5DF2\u5C31\u7EEA",1300)):e.heal?Ne("\u9632\u5B88\u53CD\u51FB \xB7 \u56DE\u8840 +"+e.heal,900):N.charge===100&&!N.supers&&!N.aware?(Ne("\u6012\u6C14\u5DF2\u6EE1 \xB7 \u70B9\u4EAE\u4E0B\u73ED\u62F3",1250),N.aware=!0):N.i===0&&N.hits===3&&Ne("\u6309\u4F4F\u84C4\u529B\uFF0C\u677E\u5F00\u6253\u91CD\u62F3",1200),Fi()}function ss(i,t,e=0,n=0,s=0,r=1,o=null){if(!(!N||N.over||Me.open)){if(i==="super"){if(N.charge<100){Ne("\u8FDE\u7EED\u51FA\u62F3\u6512\u6012\u6C14",900);return}cn=[]}if(rn.cancelTouch(),Un(),i!=="super"){let a=cn.filter(l=>l.side===t&&l.kind!=="super");a.length>=2&&cn.splice(cn.indexOf(a[0]),1)}Jn(),Xe==="idle"&&(Xe="fight",N.begin(),Fi()),Ls=t,cn.push({item:o,kind:i,side:t,x:e,y:n,hold:s,aim:r,dur:od[i]*(N.g===1?.9:1),t:0})}}function Gd(i){return Ht.target(i.clientX,i.clientY)}rs.onpointerdown=i=>{if(Fe.size>=2||Me.open||N.over||i.button>0)return;i.preventDefault(),Jn(),rs.setPointerCapture(i.pointerId);let t=Fe.values().next().value;t&&(t.paired=!0);let e={touch:i.pointerType==="touch",paired:!!t,id:i.pointerId,item:Ht.loot.pick(i.clientX,i.clientY),pt:Gd(i),x:i.clientX,y:i.clientY,t:i.timeStamp,side:t?-t.side:i.clientX<innerWidth*.48?-1:i.clientX>innerWidth*.52?1:-Ls};Fe.set(i.pointerId,e),rn.touch(t,e,innerWidth),Un(e.t)};function Hd(i){let t=Fe.get(i.pointerId);!t?.touch||t.moved||Math.hypot(i.clientX-t.x,i.clientY-t.y)>18&&(t.moved=!0,Un(i.timeStamp))}rs.onpointermove=Hd;rs.onpointerup=i=>{let t=Fe.get(i.pointerId);if(!t||(Hd(i),Un(i.timeStamp),rn.consume(Fe)))return;Fe.delete(i.pointerId),rn.punched(i.timeStamp);let e=i.clientX-t.x,n=i.clientY-t.y,s=(i.timeStamp-t.t)/1e3,r=rd(e,n,s,Math.min(innerWidth,innerHeight));if(n>42&&n>Math.abs(e)*1.1&&s<.56){Nd(t.x<innerWidth/2?-1:1);return}if(t.item&&!t.item.gone){ss(r,t.side,jt(t.pt.x,-1.26,1.26),jt(t.pt.y,-.95,1.05),s,1,t.item);return}let o=Gd(i),a=r==="hook"||r==="up"?t.pt.clone().lerp(o,.6):t.pt;if(Math.abs(a.x)>1.84||a.y>1.3||a.y<-2.15){ss(r,t.side,jt(a.x,-1.5,1.5),jt(a.y,-1.5,1.15),s,0);return}let l=jt(a.x,-.94,.94),c=jt(a.y,-.97,.58);ss(r,r==="hook"&&!t.paired?-Math.sign(e):t.side,l,c,s,Math.max(.23,1-jt(Math.hypot(a.x-l,a.y-c))))};rs.onpointercancel=rs.onlostpointercapture=i=>{Fe.has(i.pointerId)&&(rn.consume(Fe)?rn.cancelTouch():Fe.delete(i.pointerId),Un())};rs.oncontextmenu=i=>i.preventDefault();Ct("#sound").onclick=()=>{It.muted=!It.muted,Bd(),It.muted?wr.pause():Jn(),Ps(),hn.play("tap")};Ct("#menu").onclick=()=>{N.over||(Jn(),Io())};Ct("#note").onclick=()=>{Jn(),iu()};Ct("#guard").onpointerdown=i=>{Jn(),i.currentTarget.setPointerCapture(i.pointerId),rn.buttons.add(i.pointerId),Un()};Ct("#guard").onlostpointercapture=Ct("#guard").onpointerup=Ct("#guard").onpointercancel=i=>{rn.buttons.delete(i.pointerId),Un()};Ct("#super").onclick=()=>ss("super",-Ls);addEventListener("keydown",i=>{if(!N||i.repeat||i.ctrlKey||i.altKey||i.metaKey)return;if(Me.open){i.key==="Enter"&&!i.isComposing&&i.target.id==="memo"&&Ct("#saveNote").click();return}if(N.over)return;let t=i.code;if(t==="KeyZ"||t==="KeyX"){let e=t==="KeyZ"?-1:1,n=N.extra.lanes.find(s=>s.side===e&&!s.gone);n&&ss(n.type==="C"?"up":"hook",e,e,0,0,1,n);return}if(t==="Escape"){Io();return}if((t==="ArrowLeft"||t==="ArrowRight")&&Nd(t==="ArrowLeft"?-1:1),t==="Space"&&(i.preventDefault(),ss("super",-Ls)),t==="KeyS"&&(Jn(),rn.buttons.add("key"),Un()),t==="KeyF"&&!Fe.size&&!N.over&&(Jn(),Fe.set("key",{id:"key",side:-Ls,t:performance.now()})),["KeyA","KeyD","KeyW","KeyQ","KeyE"].includes(t)){let e=t==="KeyW"?-Ls:["KeyA","KeyQ"].includes(t)?-1:1;ss(t==="KeyW"?"up":["KeyQ","KeyE"].includes(t)?"hook":"jab",e,e*.37,-.07,0,null)}});addEventListener("keyup",i=>{if(i.code==="KeyS"&&(rn.buttons.delete("key"),Un()),i.code==="KeyF"&&Fe.has("key")){let t=Fe.get("key");Fe.delete("key"),ss("heavy",t.side,0,0,(performance.now()-t.t)*.001,null)}});addEventListener("blur",()=>{Us(),cn=[]});document.addEventListener("visibilitychange",()=>{Er=performance.now(),document.hidden&&(Us(),wr.pause(),Xe==="fight"&&!Me.open&&Io())});addEventListener("resize",()=>Ht?.resize());function Wd(i){if(requestAnimationFrame(Wd),document.hidden||Me.open)return;let t=Math.min(.052,(i-Er)/1e3);if(t<.012)return;Er=i,Un(i);let e={"-1":0,1:0},n=[];for(let s of Fe.values()){if(rn.pair)continue;let r=(i-s.t)*.001;e[s.side]=jt(r/.65),!(r<=.22)&&(s.began||hn.play("charge",.6,s.side*.4),s.began=!0,n.push((s.side<0?"\u5DE6":"\u53F3")+(r>=.62?"\u91CD\u62F3 \xB7 \u677E\u5F00\uFF01":"\u84C4\u529B "+Math.round(r/.0062)+"%")))}se("#hold",wo&&!n.length?"\u683C\u6321":n.join("\u3000"));for(let s=0;s<cn.length;){let r=cn[s];if(r.kind==="super"&&Ht.swings.length)break;if(Ht.swings.some(o=>o.kind==="super"||o.side===r.side)){s++;continue}cn.splice(s,1),Ht.swings.push(r),hn.play("whoosh",r.kind==="jab"?.55:.95,r.side*.55)}if(Ht.hitstop<=0){for(let s of Ht.swings){s.t+=t;let r=s.dur*Lh[s.kind];!s.result&&!N.over&&s.t>=r&&(s.t=r,n1(s))}Ht.swings.length&&(Ht.swings=Ht.swings.filter(s=>s.t<s.dur&&!(s.t>s.dur*.77&&cn.some(r=>r.side===s.side||r.kind==="super"))))}if(Xe==="fight"){let s=N.tick(Ht.hitstop>0?0:t,wo,Mr>0);s&&(Ht.attack=N.cycle%2===0?1:-1,Ht.sway=s==="stagger"?.41:.15,s==="block"&&rn.consume(Fe),s==="block"&&N.time-Vd<=.24&&(Ht.slow=.68,N.perfect=1.6,N.charge=Math.min(100,N.charge+12),Ne("\u6781\u9650\u683C\u6321 \xB7 \u53CD\u51FB\uFF01",720)),hn.play(s==="block"?"guard":s==="dodge"?"dodge":"smack",.8),ec=s==="stagger",Sr=.29,s==="dodge"&&Ne("\u6F02\u4EAE\u95EA\u907F\uFF01\u53CD\u51FB\u52A0\u6210",730),ec&&(Fi(),navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate([35,28,55]),N.lost?(Xe="down",oc=1.2,cn=[],Us(),se("#ko","\u5012\u5730"),Ne(""),Fi()):Ne("\u8840\u91CF \u2212"+N.damage+(N.health<=N.damage?" \xB7 \u518D\u6328\u4E00\u62F3\u5C31\u5012\uFF01":" \xB7 \u53CC\u6307\u683C\u6321"),1150)))}if((Xe==="ko"||Xe==="down")&&(oc-=t)<=0){Qx();return}Xe==="fight"&&Fi(),Sr*=Math.exp(-t*14),Ct("#flash").style.opacity=Sr<.005?0:Sr*(matchMedia("(prefers-reduced-motion: reduce)").matches?.26:1),Ct("#flash").style.background=ec?"#ff2600":"#fff4d2",Mr=Math.max(0,Mr-t),Ht.lean=Ud*Math.sin(Math.PI*Mr/.44),Ht.step(t,wo,e),Xe==="ko"&&!N.captured&&Ht.kot>.39&&(nu=Ht.picture(),N.captured=!0)}async function i1(){try{Ht=new $l(rs),Bd(),cc(),await document.fonts.load('900 20px "Grain Sans"');let i=Number(lc.get("round"));is(Number.isInteger(i)&&i>0&&i<19?i-1:jt(It.stage,0,17)),i&&history.replaceState(null,"",location.pathname),Ct("#boot").hidden=!0,!i&&!It.job&&iu(),requestAnimationFrame(Wd)}catch(i){console.error(i),se("#boot span","\u65E0\u6CD5\u6253\u5F00\u62F3\u53F0\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u540E\u91CD\u8BD5")}}i1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
