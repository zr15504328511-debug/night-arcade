var il=0,G0=1,iu=2,mn=3,zn=0,di=1,gi=2;var Bt=2;var ps=100;var Uc=204,kc=205;var V0=0,qp=1,Yp=2,Bn=0,Zp=1,Jp=2,Kp=3,nu=4,$p=5,Qp=6,em=7,Ed="attached",su="detached",W0=300,rr=301,ar=302,Nc=303,Oc=304,nl=306,or=1e3,vs=1001,Bc=1002,Ri=1003,tm=1004;var Ba=1005;var Mi=1006,jl=1007;var On=1008;var yn=1009,X0=1010,j0=1011,ea=1012,ru=1013,Hn=1014,Si=1015,bn=1016,au=1017,ou=1018,lr=1020,q0=35902,Y0=1021,Z0=1022,ti=1023,J0=1024,K0=1025,ta=1026,cr=1027,lu=1028,sl=1029,$0=1030,cu=1031;var hu=1033,Mo=33776,So=33777,wo=33778,Eo=33779,Fc=35840,zc=35841,Hc=35842,Gc=35843,Vc=36196,Wc=37492,Xc=37496,jc=37808,qc=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,eh=37816,th=37817,ih=37818,nh=37819,sh=37820,rh=37821,To=36492,ah=36494,oh=36495,Q0=36283,lh=36284,ch=36285,hh=36286;var Ro=2300,uh=2301,ql=2302,Td=2400,Ad=2401,Rd=2402;var ef=3201;var Nn="",Tt="srgb",Wn="srgb-linear",uu="display-p3",rl="display-p3-linear",Co="linear",yt="srgb",Po="rec709",Io="p3";var Os=7680;var tf=515;var dh=35044,Pe=35048;var Cd="300 es",hr=2e3,Lo=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,ir=Math.PI/180,ia=180/Math.PI;function Fi(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Kt[255&n]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[255&e]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[63&t|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[255&i]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function fh(n,e){return(n%e+e)%e}function Jr(n,e,t){return(1-t)*n+t*e}function Bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:ir,RAD2DEG:ia,generateUUID:Fi,clamp:zt,euclideanModulo:fh,mapLinear:function(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Jr,damp:function(n,e,t,i){return Jr(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(fh(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Pd=n);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ir},radToDeg:function(n){return n*ia},isPowerOfTwo:function(n){return(n&n-1)==0&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}},normalize:lt,denormalize:Bi},re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=s[0],g=s[3],m=s[6],b=s[1],v=s[4],x=s[7],_=s[2],M=s[5],S=s[8];return r[0]=a*y+o*b+l*_,r[3]=a*g+o*v+l*M,r[6]=a*m+o*x+l*S,r[1]=c*y+h*b+u*_,r[4]=c*g+h*v+u*M,r[7]=c*m+h*x+u*S,r[2]=d*y+f*b+p*_,r[5]=d*g+f*v+p*M,r[8]=d*m+f*x+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new He;function nf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Do(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){let n=Do("canvas");return n.style.display="block",n}var Id={};function Ao(n){n in Id||(Id[n]=!0,console.warn(n))}var Ld=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dd=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[Wn]:{transfer:Co,primaries:Po,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Tt]:{transfer:yt,primaries:Po,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[rl]:{transfer:Co,primaries:Io,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Dd),fromReference:n=>n.applyMatrix3(Ld)},[uu]:{transfer:yt,primaries:Io,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Dd),fromReference:n=>n.applyMatrix3(Ld).convertLinearToSRGB()}},nm=new Set([Wn,rl]),rt={enabled:!0,_workingColorSpace:Wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!nm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Nr[e].toReference;return(0,Nr[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Nr[n].primaries},getTransfer:function(n){return n===Nn?Co:Nr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Nr[e].luminanceCoefficients)}};function nr(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Zl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Bs,ph=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=Do("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*nr(r[a]/255);return i.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*nr(t[i]/255)):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sm=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rm=0,fi=class n extends Gn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,s=1001,r=1006,a=1008,o=ti,l=yn,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Fi(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null,fi.DEFAULT_MAPPING=W0,fi.DEFAULT_ANISOTROPY=1;var Ke=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,_=(m+1)/2,M=(h+d)/4,S=(u+y)/4,C=(p+g)/4;return v>x&&v>_?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=S/i):x>_?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=C/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=S/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-y)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mh=class extends Gn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Uo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends mh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gh=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=y);if(u!==y||l!==d||c!==f||h!==p){let g=1-o,m=l*d+c*f+h*p+u*y,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let _=Math.sqrt(v),M=Math.atan2(_,m*b);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_}let x=o*b;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+y*x,g===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new A,Ud=new tn,Zt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),za.subVectors(this.max,Or),Fs.subVectors(e.a,Or),zs.subVectors(e.b,Or),Hs.subVectors(e.c,Or),Cn.subVectors(zs,Fs),Pn.subVectors(Hs,zs),as.subVectors(Fs,Hs);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-as.z,as.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,as.z,0,-as.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-as.y,as.x,0];return!!$l(t,Fs,zs,Hs,za)&&(t=[1,0,0,0,1,0,0,0,1],!!$l(t,Fs,zs,Hs,za)&&(Ha.crossVectors(Cn,Pn),t=[Ha.x,Ha.y,Ha.z],$l(t,Fs,zs,Hs,za)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ui).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hn=[new A,new A,new A,new A,new A,new A,new A,new A],Ui=new A,Fa=new Zt,Fs=new A,zs=new A,Hs=new A,Cn=new A,Pn=new A,as=new A,Or=new A,za=new A,Ha=new A,os=new A;function $l(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var am=new Zt,Br=new A,Ql=new A,li=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=.5*(i-this.radius);this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Ql)),this.expandByPoint(Br.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},un=new A,ec=new A,Ga=new A,In=new A,tc=new A,Va=new A,ic=new A,ys=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(un.copy(this.origin).addScaledVector(this.direction,t),un.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ec.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),In.copy(this.origin).sub(ec);let r=.5*e.distanceTo(t),a=-this.direction.dot(Ga),o=In.dot(this.direction),l=-In.dot(Ga),c=In.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ec).addScaledVector(Ga,d),f}intersectSphere(e,t){un.subVectors(e.center,this.origin);let i=un.dot(this.direction),s=un.dot(un)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s?null:((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s?null:((o>i||i!=i)&&(i=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(i>=0?i:s,t)))}intersectsBox(e){return this.intersectBox(e,un)!==null}intersectTriangle(e,t,i,s,r){tc.subVectors(t,e),Va.subVectors(i,e),ic.crossVectors(tc,Va);let a,o=this.direction.dot(ic);if(o>0){if(s)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}In.subVectors(this.origin,e);let l=a*this.direction.dot(Va.crossVectors(In,Va));if(l<0)return null;let c=a*this.direction.dot(tc.cross(In));if(c<0||l+c>o)return null;let h=-a*In.dot(ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,lm)}lookAt(e,t,i){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Ln.crossVectors(i,bi),Ln.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Ln.crossVectors(i,bi)),Ln.normalize(),Wa.crossVectors(bi,Ln),s[0]=Ln.x,s[4]=Wa.x,s[8]=bi.x,s[1]=Ln.y,s[5]=Wa.y,s[9]=bi.y,s[2]=Ln.z,s[6]=Wa.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],b=i[3],v=i[7],x=i[11],_=i[15],M=s[0],S=s[4],C=s[8],I=s[12],U=s[1],O=s[5],E=s[9],k=s[13],R=s[2],B=s[6],j=s[10],$=s[14],J=s[3],le=s[7],ue=s[11],Z=s[15];return r[0]=a*M+o*U+l*R+c*J,r[4]=a*S+o*O+l*B+c*le,r[8]=a*C+o*E+l*j+c*ue,r[12]=a*I+o*k+l*$+c*Z,r[1]=h*M+u*U+d*R+f*J,r[5]=h*S+u*O+d*B+f*le,r[9]=h*C+u*E+d*j+f*ue,r[13]=h*I+u*k+d*$+f*Z,r[2]=p*M+y*U+g*R+m*J,r[6]=p*S+y*O+g*B+m*le,r[10]=p*C+y*E+g*j+m*ue,r[14]=p*I+y*k+g*$+m*Z,r[3]=b*M+v*U+x*R+_*J,r[7]=b*S+v*O+x*B+_*le,r[11]=b*C+v*E+x*j+_*ue,r[15]=b*I+v*k+x*$+_*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+e[7]*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+e[11]*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+e[15]*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],b=u*g*c-y*d*c+y*l*f-o*g*f-u*l*m+o*d*m,v=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,x=h*y*c-p*u*c+p*o*f-a*y*f-h*o*m+a*u*m,_=p*u*l-h*y*l-p*o*d+a*y*d+h*o*g-a*u*g,M=t*b+i*v+s*x+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=b*S,e[1]=(y*d*r-u*g*r-y*s*f+i*g*f+u*s*m-i*d*m)*S,e[2]=(o*g*r-y*l*r+y*s*c-i*g*c-o*s*m+i*l*m)*S,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*S,e[4]=v*S,e[5]=(h*g*r-p*d*r+p*s*f-t*g*f-h*s*m+t*d*m)*S,e[6]=(p*l*r-a*g*r-p*s*c+t*g*c+a*s*m-t*l*m)*S,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*S,e[8]=x*S,e[9]=(p*u*r-h*y*r-p*i*f+t*y*f+h*i*m-t*u*m)*S,e[10]=(a*y*r-p*o*r+p*i*c-t*y*c-a*i*m+t*o*m)*S,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*S,e[12]=_*S,e[13]=(h*y*s-p*u*s+p*i*d-t*y*d-h*i*g+t*u*g)*S,e[14]=(p*o*s-a*y*s-p*i*l+t*y*l+a*i*g-t*o*g)*S,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,b=l*c,v=l*h,x=l*u,_=i.x,M=i.y,S=i.z;return s[0]=(1-(y+m))*_,s[1]=(f+x)*_,s[2]=(p-v)*_,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+m))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(p+v)*S,s[9]=(g-b)*S,s[10]=(1-(d+y))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ki.copy(this);let l=1/r,c=1/a,h=1/o;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=c,ki.elements[5]*=c,ki.elements[6]*=c,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,p;if(o===hr)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else{if(o!==Lo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),p=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,f=(i+s)*h,p,y;if(o===hr)p=(a+r)*u,y=-2*u;else{if(o!==Lo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=r*u,y=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gs=new A,ki=new Te,om=new A(0,0,0),lm=new A(1,1,1),Ln=new A,Wa=new A,bi=new A,kd=new Te,Nd=new tn,nn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},cm=0,Od=new A,Vs=new tn,dn=new Te,Xa=new A,Fr=new A,hm=new A,um=new tn,Bd=new A(1,0,0),Fd=new A(0,1,0),zd=new A(0,0,1),Hd={type:"added"},dm={type:"removed"},Ws={type:"childadded",child:null},nc={type:"childremoved",child:null},Ge=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new nn,i=new tn,s=new A(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new He}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xa.copy(e):Xa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Fr,Xa,this.up):dn.lookAt(Xa,Fr,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(dn),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dm),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new A(0,1,0),Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new A,fn=new A,sc=new A,pn=new A,Xs=new A,js=new A,Gd=new A,rc=new A,ac=new A,oc=new A,lc=new Ke,cc=new Ke,hc=new Ke,gn=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),fn.subVectors(i,t),sc.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(fn),l=Ni.dot(sc),c=fn.dot(fn),h=fn.dot(sc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pn)!==null&&pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,i),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),fn.subVectors(e,t),Ni.cross(fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),.5*Ni.cross(fn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),js.subVectors(r,i),rc.subVectors(e,i);let l=Xs.dot(rc),c=js.dot(rc);if(l<=0&&c<=0)return t.copy(i);ac.subVectors(e,s);let h=Xs.dot(ac),u=js.dot(ac);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Xs,a);oc.subVectors(e,r);let f=Xs.dot(oc),p=js.dot(oc);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(js,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Gd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Gd,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(Xs,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ja={h:0,s:0,l:0};function uc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=fh(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uc(a,r,e+1/3),this.g=uc(a,r,e),this.b=uc(a,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Zl(e.r),this.g=Zl(e.g),this.b=Zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return rt.fromWorkingColorSpace($t.copy(this),e),65536*Math.round(zt(255*$t.r,0,255))+256*Math.round(zt(255*$t.g,0,255))+Math.round(zt(255*$t.b,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace($t.copy(this),t);let i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Tt){rt.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,s=$t.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*s)})`}offsetHSL(e,t,i){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(ja);let i=Jr(Dn.h,ja.h,t),s=Jr(Dn.s,ja.s,t),r=Jr(Dn.l,ja.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new se;se.NAMES=sf;var fm=0,xn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=1,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=kc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==kc&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$e=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vn=pm();function pm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,s[l]=24,s[256|l]=24):(i[l]=31744,i[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function mm(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=zt(n,-65504,65504),vn.floatView[0]=n;let e=vn.uint32View[0],t=e>>23&511;return vn.baseTable[t]+((8388607&e)>>vn.shiftTable[t])}function gm(n){let e=n>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[e]+(1023&n)]+vn.exponentTable[e],vn.floatView[0]}var rf={toHalfFloat:mm,fromHalfFloat:gm},Ot=new A,qa=new re,Re=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dh,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dh&&(e.usage=this.usage),e}};var No=class extends Re{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oo=class extends Re{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var we=class extends Re{constructor(e,t,i){super(new Float32Array(e),t,i)}},vm=0,Ai=new Te,dc=new Ge,qs=new A,_i=new Zt,zr=new Zt,jt=new A,Xe=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nf(e)?Oo:No)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new we(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(_i.min,zr.min),_i.expandByPoint(jt),jt.addVectors(_i.max,zr.max),_i.expandByPoint(jt)):(_i.expandByPoint(zr.min),_i.expandByPoint(zr.max))}_i.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),jt.add(qs)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new A,l[C]=new A;let c=new A,h=new A,u=new A,d=new re,f=new re,p=new re,y=new A,g=new A;function m(C,I,U){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,U),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,U),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let O=1/(f.x*p.y-p.x*f.y);isFinite(O)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(O),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(O),o[C].add(y),o[I].add(y),o[U].add(y),l[C].add(g),l[I].add(g),l[U].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,I=b.length;C<I;++C){let U=b[C],O=U.start;for(let E=O,k=O+U.count;E<k;E+=3)m(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let v=new A,x=new A,_=new A,M=new A;function S(C){_.fromBufferAttribute(s,C),M.copy(_);let I=o[C];v.copy(I),v.sub(_.multiplyScalar(_.dot(I))).normalize(),x.crossVectors(M,I);let U=x.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,U)}for(let C=0,I=b.length;C<I;++C){let U=b[C],O=U.start;for(let E=O,k=O+U.count;E<k;E+=3)S(e.getX(E+0)),S(e.getX(E+1)),S(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){f=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Te,ls=new ys,Ya=new li,Wd=new A,Za=new A,Ja=new A,Ka=new A,fc=new A,$a=new A,Xd=new A,Qa=new A,We=class extends Ge{constructor(e=new Xe,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(fc.fromBufferAttribute(u,e),a?$a.addScaledVector(fc,h):$a.addScaledVector(fc.sub(t),h))}t.add($a)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(r),ls.copy(e.ray).recast(e.near),Ya.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ya,Wd)===null||ls.origin.distanceToSquared(Wd)>(e.far-e.near)**2))return;Vd.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Vd),i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,ls)}}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)s=eo(this,m,e,i,c,h,u,o.getX(b),o.getX(b+1),o.getX(b+2)),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}else for(let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);p<y;p+=3)s=eo(this,a,e,i,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),s&&(s.faceIndex=Math.floor(p/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)s=eo(this,m,e,i,c,h,u,b,b+1,b+2),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}else for(let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);p<y;p+=3)s=eo(this,a,e,i,c,h,u,p,p+1,p+2),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}};function eo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Za),n.getVertexPosition(l,Ja),n.getVertexPosition(c,Ka);let h=(function(u,d,f,p,y,g,m,b){let v;if(v=d.side===di?p.intersectTriangle(m,g,y,!0,b):p.intersectTriangle(y,g,m,d.side===zn,b),v===null)return null;Qa.copy(b),Qa.applyMatrix4(u.matrixWorld);let x=f.ray.origin.distanceTo(Qa);return x<f.near||x>f.far?null:{distance:x,point:Qa.clone(),object:u}})(n,e,t,i,Za,Ja,Ka,Xd);if(h){let u=new A;gn.getBarycoord(Xd,Za,Ja,Ka,u),s&&(h.uv=gn.getInterpolatedAttribute(s,o,l,c,u,new re)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new A,materialIndex:0};gn.getNormal(Za,Ja,Ka,d.normal),h.face=d,h.barycoord=u}return h}var ut=class n extends Xe{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function p(y,g,m,b,v,x,_,M,S,C,I){let U=x/S,O=_/C,E=x/2,k=_/2,R=M/2,B=S+1,j=C+1,$=0,J=0,le=new A;for(let ue=0;ue<j;ue++){let Z=ue*O-k;for(let ie=0;ie<B;ie++){let de=ie*U-E;le[y]=de*b,le[g]=Z*v,le[m]=R,c.push(le.x,le.y,le.z),le[y]=0,le[g]=0,le[m]=M>0?1:-1,h.push(le.x,le.y,le.z),u.push(ie/S),u.push(1-ue/C),$+=1}}for(let ue=0;ue<C;ue++)for(let Z=0;Z<S;Z++){let ie=d+Z+B*ue,de=d+Z+B*(ue+1),ge=d+(Z+1)+B*(ue+1),L=d+(Z+1)+B*ue;l.push(ie,de,L),l.push(de,ge,L),J+=6}o.addGroup(f,J,I),f+=J,d+=$}p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function oi(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function af(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var ma={clone:ur,merge:oi},at=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xs=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=hr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new A,jd=new re,qd=new re,ei=class extends xs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ia*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ir*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ia*Math.atan(Math.tan(.5*ir*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,jd,qd),t.subVectors(qd,jd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ir*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,sa=class extends Ge{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(Ys,1,e,t);s.layers=this.layers,this.add(s);let r=new ei(Ys,1,e,t);r.layers=this.layers,this.add(r);let a=new ei(Ys,1,e,t);a.layers=this.layers,this.add(a);let o=new ei(Ys,1,e,t);o.layers=this.layers,this.add(o);let l=new ei(Ys,1,e,t);l.layers=this.layers,this.add(l);let c=new ei(Ys,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Lo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bo=class extends fi{constructor(e,t,i,s,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:rr,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:0});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=Mi),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pc=new A,ym=new A,xm=new He,Oi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pc.subVectors(i,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xm.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new li,to=new A,dr=class{constructor(e=new Oi,t=new Oi,i=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],y=s[10],g=s[11],m=s[12],b=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,g-f,x-m).normalize(),i[1].setComponents(l+r,d+c,g+f,x+m).normalize(),i[2].setComponents(l+a,d+h,g+p,x+b).normalize(),i[3].setComponents(l-a,d-h,g-p,x-b).normalize(),i[4].setComponents(l-o,d-u,g-y,x-v).normalize(),t===hr)i[5].setComponents(l+o,d+u,g+y,x+v).normalize();else{if(t!==Lo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,y,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(to.x=s.normal.x>0?e.max.x:e.min.x,to.y=s.normal.y>0?e.max.y:e.min.y,to.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function of(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bm(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(a,h),n.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,i));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,r),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];n.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,i),s.version=t.version}}}}var ot=class n extends Xe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let b=m*d-a;for(let v=0;v<c;v++){let x=v*u-r;p.push(x,-b,0),y.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,x=b+c*(m+1),_=b+1+c*(m+1),M=b+1+c*m;f.push(v,x,M),f.push(x,_,M)}this.setIndex(f),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},pe={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},en={basic:{uniforms:oi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:oi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new se(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:oi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:oi([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:oi([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new se(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:oi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:oi([pe.points,pe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:oi([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:oi([pe.common,pe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:oi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:oi([pe.sprite,pe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:oi([pe.common,pe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:oi([pe.lights,pe.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};en.physical={uniforms:oi([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var io={r:0,b:0,g:0},hs=new nn,_m=new Te;function Mm(n,e,t,i,s,r,a){let o=new se(0),l,c,h=r===!0?0:1,u=null,d=0,f=null;function p(g){let m=g.isScene===!0?g.background:null;return m&&m.isTexture&&(m=(g.backgroundBlurriness>0?t:e).get(m)),m}function y(g,m){g.getRGB(io,af(n)),i.buffers.color.setClear(io.r,io.g,io.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,y(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,y(o,h)},render:function(g){let m=!1,b=p(g);b===null?y(o,h):b&&b.isColor&&(y(b,1),m=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(g,m){let b=p(m);b&&(b.isCubeTexture||b.mapping===nl)?(c===void 0&&(c=new We(new ut(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:ur(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,x,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),hs.copy(m.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_m.makeRotationFromEuler(hs)),c.material.toneMapped=rt.getTransfer(b.colorSpace)!==yt,u===b&&d===b.version&&f===n.toneMapping||(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new We(new ot(2,2),new at({name:"BackgroundMaterial",uniforms:ur(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=rt.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),u===b&&d===b.version&&f===n.toneMapping||(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function Sm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(m){return n.bindVertexArray(m)}function l(m){return n.deleteVertexArray(m)}function c(m){let b=[],v=[],x=[];for(let _=0;_<t;_++)b[_]=0,v[_]=0,x[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=r.newAttributes;for(let b=0,v=m.length;b<v;b++)m[b]=0}function u(m){d(m,0)}function d(m,b){let v=r.newAttributes,x=r.enabledAttributes,_=r.attributeDivisors;v[m]=1,x[m]===0&&(n.enableVertexAttribArray(m),x[m]=1),_[m]!==b&&(n.vertexAttribDivisor(m,b),_[m]=b)}function f(){let m=r.newAttributes,b=r.enabledAttributes;for(let v=0,x=b.length;v<x;v++)b[v]!==m[v]&&(n.disableVertexAttribArray(v),b[v]=0)}function p(m,b,v,x,_,M,S){S===!0?n.vertexAttribIPointer(m,b,v,_,M):n.vertexAttribPointer(m,b,v,x,_,M)}function y(){g(),a=!0,r!==s&&(r=s,o(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(m,b,v,x,_){let M=!1,S=(function(C,I,U){let O=U.wireframe===!0,E=i[C.id];E===void 0&&(E={},i[C.id]=E);let k=E[I.id];k===void 0&&(k={},E[I.id]=k);let R=k[O];return R===void 0&&(R=c(n.createVertexArray()),k[O]=R),R})(x,v,b);r!==S&&(r=S,o(r.object)),M=(function(C,I,U,O){let E=r.attributes,k=I.attributes,R=0,B=U.getAttributes();for(let j in B)if(B[j].location>=0){let $=E[j],J=k[j];if(J===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),$===void 0||$.attribute!==J||J&&$.data!==J.data)return!0;R++}return r.attributesNum!==R||r.index!==O})(m,x,v,_),M&&(function(C,I,U,O){let E={},k=I.attributes,R=0,B=U.getAttributes();for(let j in B)if(B[j].location>=0){let $=k[j];$===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let J={};J.attribute=$,$&&$.data&&(J.data=$.data),E[j]=J,R++}r.attributes=E,r.attributesNum=R,r.index=O})(m,x,v,_),_!==null&&e.update(_,n.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(C,I,U,O){h();let E=O.attributes,k=U.getAttributes(),R=I.defaultAttributeValues;for(let B in k){let j=k[B];if(j.location>=0){let $=E[B];if($===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let J=$.normalized,le=$.itemSize,ue=e.get($);if(ue===void 0)continue;let Z=ue.buffer,ie=ue.type,de=ue.bytesPerElement,ge=ie===n.INT||ie===n.UNSIGNED_INT||$.gpuType===ru;if($.isInterleavedBufferAttribute){let L=$.data,w=L.stride,H=$.offset;if(L.isInstancedInterleavedBuffer){for(let W=0;W<j.locationSize;W++)d(j.location+W,L.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let W=0;W<j.locationSize;W++)u(j.location+W);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let W=0;W<j.locationSize;W++)p(j.location+W,le/j.locationSize,ie,J,w*de,(H+le/j.locationSize*W)*de,ge)}else{if($.isInstancedBufferAttribute){for(let L=0;L<j.locationSize;L++)d(j.location+L,$.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let L=0;L<j.locationSize;L++)u(j.location+L);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let L=0;L<j.locationSize;L++)p(j.location+L,le/j.locationSize,ie,J,le*de,le/j.locationSize*L*de,ge)}}else if(R!==void 0){let J=R[B];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(j.location,J);break;case 3:n.vertexAttrib3fv(j.location,J);break;case 4:n.vertexAttrib4fv(j.location,J);break;default:n.vertexAttrib1fv(j.location,J)}}}}f()})(m,b,v,x),_!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(_).buffer))},reset:y,resetDefaultState:g,dispose:function(){y();for(let m in i){let b=i[m];for(let v in b){let x=b[v];for(let _ in x)l(x[_].object),delete x[_];delete b[v]}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let b=i[m.id];for(let v in b){let x=b[v];for(let _ in x)l(x[_].object),delete x[_];delete b[v]}delete i[m.id]},releaseStatesOfProgram:function(m){for(let b in i){let v=i[b];if(v[m.id]===void 0)continue;let x=v[m.id];for(let _ in x)l(x[_].object),delete x[_];delete v[m.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function wm(n,e,t){let i;function s(r,a,o){o!==0&&(n.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){n.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=s,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)s(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u];for(let u=0;u<l.length;u++)t.update(h,i,l[u])}}}function Em(n,e,t,i){let s;function r(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(c===!0){let d=e.get("EXT_clip_control");d.clipControlEXT(d.LOWER_LEFT_EXT,d.ZERO_TO_ONE_EXT)}let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(d){return d===ti||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==yn&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Si&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function Tm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Oi,o=new He,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,y=null;if(p!==0){if(y=l.value,f!==!0||y===null){let g=d+4*p,m=u.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<g)&&(y=new Float32Array(g));for(let b=0,v=d;b!==p;++b,v+=4)a.copy(h[b]).applyMatrix4(m,o),a.normal.toArray(y,v),y[v+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,y=h.clipShadows,g=n.get(h);if(!s||f===null||f.length===0||r&&!y)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=r?0:i,b=4*m,v=g.clippingState||null;l.value=v,v=c(f,u,b,d);for(let x=0;x!==b;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}}}function Am(n){let e=new WeakMap;function t(s,r){return r===Nc?s.mapping=rr:r===Oc&&(s.mapping=ar),s}function i(s){let r=s.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping;if(r===Nc||r===Oc){if(e.has(s))return t(e.get(s).texture,s.mapping);{let a=s.image;if(a&&a.height>0){let o=new ra(a.height);return o.fromEquirectangularTexture(n,s),e.set(s,o),s.addEventListener("dispose",i),t(o.texture,s.mapping)}return null}}}return s},dispose:function(){e=new WeakMap}}}var Fo=class extends xs{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yd=[.125,.215,.35,.446,.526,.582],Hr=20,mc=new Fo,Zd=new se,gc=null,vc=0,yc=0,xc=!1,fs=(1+Math.sqrt(5))/2,Zs=1/fs,Jd=[new A(-fs,Zs,0),new A(fs,Zs,0),new A(-Zs,0,fs),new A(Zs,0,fs),new A(0,fs,-Zs),new A(0,fs,Zs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gc,vc,yc),this._renderer.xr.enabled=xc,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:bn,format:ti,colorSpace:Wn,depthBuffer:!1},s=Kd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Yd.length;for(let d=0;d<u;d++){let f=Math.pow(2,h);l.push(f);let p=1/f;d>a-4?p=Yd[d-a+4-1]:d===0&&(p=0),c.push(p);let y=1/(f-2),g=-y,m=1+y,b=[g,g,m,g,m,m,g,g,m,m,g,m],v=6,x=6,_=3,M=2,S=1,C=new Float32Array(_*x*v),I=new Float32Array(M*x*v),U=new Float32Array(S*x*v);for(let E=0;E<v;E++){let k=E%3*2/3-1,R=E>2?0:-1,B=[k,R,0,k+2/3,R,0,k+2/3,R+1,0,k,R,0,k+2/3,R+1,0,k,R+1,0];C.set(B,_*x*E),I.set(b,M*x*E);let j=[E,E,E,E,E,E];U.set(j,S*x*E)}let O=new Xe;O.setAttribute("position",new Re(C,_)),O.setAttribute("uv",new Re(I,M)),O.setAttribute("faceIndex",new Re(U,S)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Hr),h=new A(0,1,0);return new at({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:du(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,mc)}_sceneToCubeUV(e,t,i,s){let r=new ei(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Zd),l.toneMapping=Bn,l.autoClear=!1;let u=new $e({name:"PMREM.Background",side:di,depthWrite:!1,depthTest:!1}),d=new We(new ut,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Zd),f=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(r.up.set(0,a[y],0),r.lookAt(o[y],0,0)):g===1?(r.up.set(0,0,a[y]),r.lookAt(0,o[y],0)):(r.up.set(0,a[y],0),r.lookAt(0,0,o[y]));let m=this._cubeSize;no(s,g*m,y>2?m:0,m,m),l.setRenderTarget(s),f&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$d());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;no(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,mc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jd[(s-r-1)%Jd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new We(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,p=r/f,y=isFinite(r)?1+Math.floor(3*p):Hr;y>Hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let g=[],m=0;for(let x=0;x<Hr;++x){let _=x/p,M=Math.exp(-_*_/2);g.push(M),x===0?m+=M:x<y&&(m+=2*M)}for(let x=0;x<g.length;x++)g[x]=g[x]/m;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=f,u.mipInt.value=b-i;let v=this._sizeLods[s];no(t,3*v*(s>b-4?s-b+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,mc)}};function Kd(n,e,t){let i=new Hi(n,e,t);return i.texture.mapping=nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $d(){return new at({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qd(){return new at({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function Rm(n){let e=new WeakMap,t=null;function i(s){let r=s.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping,a=r===Nc||r===Oc,o=r===rr||r===ar;if(a||o){let l=e.get(s),c=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new fr(n)),l=a?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),l.texture;if(l!==void 0)return l.texture;{let h=s.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new fr(n)),l=a?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),s.addEventListener("dispose",i),l.texture):null}}}return s},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Cm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pm(n,e,t,i){let s={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}c.removeEventListener("dispose",a),delete s[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let g=0,m=y.length;g<m;g+=3){let b=y[g+0],v=y[g+1],x=y[g+2];c.push(b,v,v,x,x,b)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let g=0,m=y.length/3-1;g<m;g+=3){let b=g+0,v=g+1,x=g+2;c.push(b,v,v,x,x,b)}}}let f=new(nf(c)?Oo:No)(c,1);f.version=d;let p=r.get(l);p&&e.remove(p),r.set(l,f)}return{get:function(l,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function Im(n,e,t){let i,s,r;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,s,o*r,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,s,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,s,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,s,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f];for(let f=0;f<h.length;f++)t.update(d,i,h[f])}}}function Lm(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,s){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=s*(t/3);break;case n.LINES:e.lines+=s*(t/2);break;case n.LINE_STRIP:e.lines+=s*(t-1);break;case n.LINE_LOOP:e.lines+=s*t;break;case n.POINTS:e.points+=s*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Dm(n,e,t){let i=new WeakMap,s=new Ke;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let C=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],b=0;d===!0&&(b=1),f===!0&&(b=2),p===!0&&(b=3);let v=a.attributes.position.count*b,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*x*4*h),M=new ko(_,v,x,h);M.type=Si,M.needsUpdate=!0;let S=4*b;for(let I=0;I<h;I++){let U=y[I],O=g[I],E=m[I],k=v*x*4*I;for(let R=0;R<U.count;R++){let B=R*S;d===!0&&(s.fromBufferAttribute(U,R),_[k+B+0]=s.x,_[k+B+1]=s.y,_[k+B+2]=s.z,_[k+B+3]=0),f===!0&&(s.fromBufferAttribute(O,R),_[k+B+4]=s.x,_[k+B+5]=s.y,_[k+B+6]=s.z,_[k+B+7]=0),p===!0&&(s.fromBufferAttribute(E,R),_[k+B+8]=s.x,_[k+B+9]=s.y,_[k+B+10]=s.z,_[k+B+11]=E.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new re(v,x)},i.set(a,u),a.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",f),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function Um(n,e,t,i){let s=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(s.get(c)!==o&&(e.update(c),s.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),s.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;s.get(h)!==o&&(h.update(),s.set(h,o))}return c},dispose:function(){s=new WeakMap}}}var zo=class extends fi{constructor(e,t,i,s,r,a,o,l,c,h=1026){if(h!==ta&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ta&&(i=Hn),i===void 0&&h===cr&&(i=lr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ri,this.minFilter=l!==void 0?l:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lf=new fi,e0=new zo(1,1),cf=new ko,hf=new gh,uf=new Bo,t0=[],i0=[],n0=new Float32Array(16),s0=new Float32Array(9),r0=new Float32Array(4);function xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=t0[s];if(r===void 0&&(r=new Float32Array(s),t0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function al(n,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Om(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Bm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Fm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;r0.set(i),n.uniformMatrix2fv(this.addr,!1,r0),Gt(t,i)}}function zm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),Gt(t,i)}}function Hm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;n0.set(i),n.uniformMatrix4fv(this.addr,!1,n0),Gt(t,i)}}function Gm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Wm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Xm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function jm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Ym(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Zm(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Jm(n,e,t){let i=this.cache,s=t.allocateTextureUnit(),r;i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),this.type===n.SAMPLER_2D_SHADOW?(e0.compareFunction=tf,r=e0):r=lf,t.setTexture2D(e||r,s)}function Km(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hf,s)}function $m(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||uf,s)}function Qm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cf,s)}function eg(n,e){n.uniform1fv(this.addr,e)}function tg(n,e){let t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function ig(n,e){let t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function ng(n,e){let t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function sg(n,e){let t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rg(n,e){let t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ag(n,e){let t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function og(n,e){n.uniform1iv(this.addr,e)}function lg(n,e){n.uniform2iv(this.addr,e)}function cg(n,e){n.uniform3iv(this.addr,e)}function hg(n,e){n.uniform4iv(this.addr,e)}function ug(n,e){n.uniform1uiv(this.addr,e)}function dg(n,e){n.uniform2uiv(this.addr,e)}function fg(n,e){n.uniform3uiv(this.addr,e)}function pg(n,e){n.uniform4uiv(this.addr,e)}function mg(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||lf,r[a])}function gg(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hf,r[a])}function vg(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||uf,r[a])}function yg(n,e,t){let i=this.cache,s=e.length,r=al(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cf,r[a])}var vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(s){switch(s){case 5126:return km;case 35664:return Nm;case 35665:return Om;case 35666:return Bm;case 35674:return Fm;case 35675:return zm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return jm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Qm}})(t.type)}},yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(s){switch(s){case 5126:return eg;case 35664:return tg;case 35665:return ig;case 35666:return ng;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}})(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},bc=/(\w+)(\])?(\[|\.)?/g;function a0(n,e){n.seq.push(e),n.map[e.id]=e}function xg(n,e,t){let i=n.name,s=i.length;for(bc.lastIndex=0;;){let r=bc.exec(i),a=bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){a0(t,c===void 0?new vh(o,n,e):new yh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new xh(o),a0(t,h)),t=h}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s);xg(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function o0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bg=37297,_g=0;function l0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=u;f<d;f++){let p=f+1;h.push(`${p===l?">":" "} ${p}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return s}function Mg(n,e){let t=(function(i){let s=rt.getPrimaries(rt.workingColorSpace),r=rt.getPrimaries(i),a;switch(s===r?a="":s===Io&&r===Po?a="LinearDisplayP3ToLinearSRGB":s===Po&&r===Io&&(a="LinearSRGBToLinearDisplayP3"),i){case Wn:case rl:return[a,"LinearTransferOETF"];case Tt:case uu:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Sg(n,e){let t;switch(e){case Zp:t="Linear";break;case Jp:t="Reinhard";break;case Kp:t="Cineon";break;case nu:t="ACESFilmic";break;case Qp:t="AgX";break;case em:t="Neutral";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var so=new A;function wg(){return rt.getLuminanceCoefficients(so),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${so.x.toFixed(4)}, ${so.y.toFixed(4)}, ${so.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gr(n){return n!==""}function c0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function h0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(n){return n.replace(Eg,Ag)}var Tg=new Map;function Ag(n,e){let t=ze[e];if(t===void 0){let i=Tg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return bh(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace(Rg,Cg)}function Cg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(O){let E="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===G0?E="SHADOWMAP_TYPE_PCF":O.shadowMapType===iu?E="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===mn&&(E="SHADOWMAP_TYPE_VSM"),E})(t),c=(function(O){let E="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case rr:case ar:E="ENVMAP_TYPE_CUBE";break;case nl:E="ENVMAP_TYPE_CUBE_UV"}return E})(t),h=(function(O){let E="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===ar&&(E="ENVMAP_MODE_REFRACTION"),E})(t),u=(function(O){let E="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case V0:E="ENVMAP_BLENDING_MULTIPLY";break;case qp:E="ENVMAP_BLENDING_MIX";break;case Yp:E="ENVMAP_BLENDING_ADD"}return E})(t),d=(function(O){let E=O.envMapCubeUVHeight;if(E===null)return null;let k=Math.log2(E)-2,R=1/E;return{texelWidth:1/(3*Math.max(Math.pow(2,k),112)),texelHeight:R,maxMip:k}})(t),f=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)})(t),p=(function(O){let E=[];for(let k in O){let R=O[k];R!==!1&&E.push("#define "+k+" "+R)}return E.join(`
`)})(r),y=s.createProgram(),g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(g=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=bh(a),a=c0(a,t),a=h0(a,t),o=bh(o),o=c0(o,t),o=h0(o,t),a=u0(a),o=u0(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=b+g+a,x=b+m+o,_=o0(s,s.VERTEX_SHADER,v),M=o0(s,s.FRAGMENT_SHADER,x);function S(O){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(y).trim(),k=s.getShaderInfoLog(_).trim(),R=s.getShaderInfoLog(M).trim(),B=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,_,M);else{let $=l0(s,_,"vertex"),J=l0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+E+`
`+$+`
`+J)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):k!==""&&R!==""||(j=!1);j&&(O.diagnostics={runnable:B,programLog:E,vertexShader:{log:k,prefix:g},fragmentShader:{log:R,prefix:m}})}s.deleteShader(_),s.deleteShader(M),C=new sr(s,y),I=(function(E,k){let R={},B=E.getProgramParameter(k,E.ACTIVE_ATTRIBUTES);for(let j=0;j<B;j++){let $=E.getActiveAttrib(k,j),J=$.name,le=1;$.type===E.FLOAT_MAT2&&(le=2),$.type===E.FLOAT_MAT3&&(le=3),$.type===E.FLOAT_MAT4&&(le=4),R[J]={type:$.type,location:E.getAttribLocation(k,J),locationSize:le}}return R})(s,y)}let C,I;s.attachShader(y,_),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y),this.getUniforms=function(){return C===void 0&&S(this),C},this.getAttributes=function(){return I===void 0&&S(this),I};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(y,bg)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_g++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=M,this}var Ig=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=Ig++,this.code=e,this.usedTimes=0}};function Lg(n,e,t,i,s,r,a){let o=new na,l=new _h,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,b,v,x,_){let M=x.fog,S=_.geometry,C=m.isMeshStandardMaterial?x.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),U=I&&I.mapping===nl?I.image.height:null,O=y[m.type];m.precision!==null&&(p=s.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let E=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,k=E!==void 0?E.length:0,R,B,j,$,J=0;if(S.morphAttributes.position!==void 0&&(J=1),S.morphAttributes.normal!==void 0&&(J=2),S.morphAttributes.color!==void 0&&(J=3),O){let Ur=en[O];R=Ur.vertexShader,B=Ur.fragmentShader}else R=m.vertexShader,B=m.fragmentShader,l.update(m),j=l.getVertexShaderID(m),$=l.getFragmentShaderID(m);let le=n.getRenderTarget(),ue=_.isInstancedMesh===!0,Z=_.isBatchedMesh===!0,ie=!!m.map,de=!!m.matcap,ge=!!I,L=!!m.aoMap,w=!!m.lightMap,H=!!m.bumpMap,W=!!m.normalMap,D=!!m.displacementMap,N=!!m.emissiveMap,T=!!m.metalnessMap,z=!!m.roughnessMap,F=m.anisotropy>0,Q=m.clearcoat>0,V=m.dispersion>0,ee=m.iridescence>0,oe=m.sheen>0,te=m.transmission>0,ve=F&&!!m.anisotropyMap,be=Q&&!!m.clearcoatMap,_e=Q&&!!m.clearcoatNormalMap,Ue=Q&&!!m.clearcoatRoughnessMap,Ye=ee&&!!m.iridescenceMap,qe=ee&&!!m.iridescenceThicknessMap,Ee=oe&&!!m.sheenColorMap,tt=oe&&!!m.sheenRoughnessMap,ct=!!m.specularMap,St=!!m.specularColorMap,Se=!!m.specularIntensityMap,Ze=te&&!!m.transmissionMap,ht=te&&!!m.thicknessMap,Ua=!!m.gradientMap,Ns=!!m.alphaMap,xi=m.alphaTest>0,cn=!!m.alphaHash,ts=!!m.extensions,G=Bn;m.toneMapped&&(le!==null&&le.isXRRenderTarget!==!0||(G=n.toneMapping));let is={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:R,fragmentShader:B,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:$,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:Z,batchingColor:Z&&_._colorsTexture!==null,instancing:ue,instancingColor:ue&&_.instanceColor!==null,instancingMorph:ue&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Wn,alphaToCoverage:!!m.alphaToCoverage,map:ie,matcap:de,envMap:ge,envMapMode:ge&&I.mapping,envMapCubeUVHeight:U,aoMap:L,lightMap:w,bumpMap:H,normalMap:W,displacementMap:f&&D,emissiveMap:N,normalMapObjectSpace:W&&m.normalMapType===1,normalMapTangentSpace:W&&m.normalMapType===0,metalnessMap:T,roughnessMap:z,anisotropy:F,anisotropyMap:ve,clearcoat:Q,clearcoatMap:be,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ue,dispersion:V,iridescence:ee,iridescenceMap:Ye,iridescenceThicknessMap:qe,sheen:oe,sheenColorMap:Ee,sheenRoughnessMap:tt,specularMap:ct,specularColorMap:St,specularIntensityMap:Se,transmission:te,transmissionMap:Ze,thicknessMap:ht,gradientMap:Ua,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ns,alphaTest:xi,alphaHash:cn,combine:m.combine,mapUv:ie&&g(m.map.channel),aoMapUv:L&&g(m.aoMap.channel),lightMapUv:w&&g(m.lightMap.channel),bumpMapUv:H&&g(m.bumpMap.channel),normalMapUv:W&&g(m.normalMap.channel),displacementMapUv:D&&g(m.displacementMap.channel),emissiveMapUv:N&&g(m.emissiveMap.channel),metalnessMapUv:T&&g(m.metalnessMap.channel),roughnessMapUv:z&&g(m.roughnessMap.channel),anisotropyMapUv:ve&&g(m.anisotropyMap.channel),clearcoatMapUv:be&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&g(m.sheenRoughnessMap.channel),specularMapUv:ct&&g(m.specularMap.channel),specularColorMapUv:St&&g(m.specularColorMap.channel),specularIntensityMapUv:Se&&g(m.specularIntensityMap.channel),transmissionMapUv:Ze&&g(m.transmissionMap.channel),thicknessMapUv:ht&&g(m.thicknessMap.channel),alphaMapUv:Ns&&g(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(W||F),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(ie||Ns),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:J,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:G,decodeVideoTexture:ie&&m.map.isVideoTexture===!0&&rt.getTransfer(m.map.colorSpace)===yt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===di,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ts&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ts&&m.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return is.vertexUv1s=c.has(1),is.vertexUv2s=c.has(2),is.vertexUv3s=c.has(3),c.clear(),is},getProgramCacheKey:function(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)b.push(v),b.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(b,m),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.alphaToCoverage&&o.enable(20),v.push(o.mask)})(b,m),b.push(n.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()},getUniforms:function(m){let b=y[m.type],v;if(b){let x=en[b];v=ma.clone(x.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,b){let v;for(let x=0,_=h.length;x<_;x++){let M=h[x];if(M.cacheKey===b){v=M,++v.usedTimes;break}}return v===void 0&&(v=new Pg(n,b,m,r),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let b=h.indexOf(m);h[b]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Dg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Ug(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function p0(){let n=[],e=0,t=[],i=[],s=[];function r(a,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:s,init:function(){e=0,t.length=0,i.length=0,s.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?s.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?s.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Ug),i.length>1&&i.sort(o||f0),s.length>1&&s.sort(o||f0)}}}function kg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),s;return i===void 0?(s=new p0,n.set(e,[s])):t>=i.length?(s=new p0,i.push(s)):s=i[t],s},dispose:function(){n=new WeakMap}}}function Ng(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new se};break;case"SpotLight":t={position:new A,direction:new A,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new A,halfWidth:new A,halfHeight:new A}}return n[e.id]=t,t}}}var Og=0;function Bg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fg(n){let e=new Ng,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let s=new A,r=new Te,a=new Te;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,d=0,f=0,p=0,y=0,g=0,m=0,b=0,v=0,x=0,_=0;o.sort(Bg);for(let S=0,C=o.length;S<C;S++){let I=o[S],U=I.color,O=I.intensity,E=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=U.r*O,c+=U.g*O,h+=U.b*O;else if(I.isLightProbe){for(let R=0;R<9;R++)i.probe[R].addScaledVector(I.sh.coefficients[R],O);_++}else if(I.isDirectionalLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,j=t.get(I);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=k,i.directionalShadowMatrix[u]=I.shadow.matrix,g++}i.directional[u]=R,u++}else if(I.isSpotLight){let R=e.get(I);R.position.setFromMatrixPosition(I.matrixWorld),R.color.copy(U).multiplyScalar(O),R.distance=E,R.coneCos=Math.cos(I.angle),R.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),R.decay=I.decay,i.spot[f]=R;let B=I.shadow;if(I.map&&(i.spotLightMap[v]=I.map,v++,B.updateMatrices(I),I.castShadow&&x++),i.spotLightMatrix[f]=B.matrix,I.castShadow){let j=t.get(I);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,i.spotShadow[f]=j,i.spotShadowMap[f]=k,b++}f++}else if(I.isRectAreaLight){let R=e.get(I);R.color.copy(U).multiplyScalar(O),R.halfWidth.set(.5*I.width,0,0),R.halfHeight.set(0,.5*I.height,0),i.rectArea[p]=R,p++}else if(I.isPointLight){let R=e.get(I);if(R.color.copy(I.color).multiplyScalar(I.intensity),R.distance=I.distance,R.decay=I.decay,I.castShadow){let B=I.shadow,j=t.get(I);j.shadowIntensity=B.intensity,j.shadowBias=B.bias,j.shadowNormalBias=B.normalBias,j.shadowRadius=B.radius,j.shadowMapSize=B.mapSize,j.shadowCameraNear=B.camera.near,j.shadowCameraFar=B.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=k,i.pointShadowMatrix[d]=I.shadow.matrix,m++}i.point[d]=R,d++}else if(I.isHemisphereLight){let R=e.get(I);R.skyColor.copy(I.color).multiplyScalar(O),R.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[y]=R,y++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===f&&M.rectAreaLength===p&&M.hemiLength===y&&M.numDirectionalShadows===g&&M.numPointShadows===m&&M.numSpotShadows===b&&M.numSpotMaps===v&&M.numLightProbes===_||(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=y,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=b+v-x,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=_,M.directionalLength=u,M.pointLength=d,M.spotLength=f,M.rectAreaLength=p,M.hemiLength=y,M.numDirectionalShadows=g,M.numPointShadows=m,M.numSpotShadows=b,M.numSpotMaps=v,M.numLightProbes=_,i.version=Og++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let y=0,g=o.length;y<g;y++){let m=o[y];if(m.isDirectionalLight){let b=i.directional[c];b.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),c++}else if(m.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(m.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(m.isRectAreaLight){let b=i.rectArea[d];b.position.setFromMatrixPosition(m.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(m.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(.5*m.width,0,0),b.halfHeight.set(0,.5*m.height,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(m.matrixWorld),b.position.applyMatrix4(p),h++}else if(m.isHemisphereLight){let b=i.hemi[f];b.direction.setFromMatrixPosition(m.matrixWorld),b.direction.transformDirection(p),f++}}},state:i}}function m0(n){let e=new Fg(n),t=[],i=[],s={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){s.camera=r,t.length=0,i.length=0},state:s,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function zg(n){let e=new WeakMap;return{get:function(t,i=0){let s=e.get(t),r;return s===void 0?(r=new m0(n),e.set(t,[r])):i>=s.length?(r=new m0(n),s.push(r)):r=s[i],r},dispose:function(){e=new WeakMap}}}var aa=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sh=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hg(n,e,t){let i=new dr,s=new re,r=new re,a=new Ke,o=new aa({depthPacking:3201}),l=new Sh,c={},h=t.maxTextureSize,u={[zn]:di,[di]:zn,2:2},d=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Xe;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=G0;let m=this.type;function b(M,S){let C=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Hi(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,C,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,C,f,y,null)}function v(M,S,C,I){let U=null,O=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)U=O;else if(U=C.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let E=U.uuid,k=S.uuid,R=c[E];R===void 0&&(R={},c[E]=R);let B=R[k];B===void 0&&(B=U.clone(),R[k]=B,S.addEventListener("dispose",_)),U=B}return U.visible=S.visible,U.wireframe=S.wireframe,U.side=I===mn?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],U.alphaMap=S.alphaMap,U.alphaTest=S.alphaTest,U.map=S.map,U.clipShadows=S.clipShadows,U.clippingPlanes=S.clippingPlanes,U.clipIntersection=S.clipIntersection,U.displacementMap=S.displacementMap,U.displacementScale=S.displacementScale,U.displacementBias=S.displacementBias,U.wireframeLinewidth=S.wireframeLinewidth,U.linewidth=S.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(n.properties.get(U).light=C),U}function x(M,S,C,I,U){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===mn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let E=e.update(M),k=M.material;if(Array.isArray(k)){let R=E.groups;for(let B=0,j=R.length;B<j;B++){let $=R[B],J=k[$.materialIndex];if(J&&J.visible){let le=v(M,J,I,U);M.onBeforeShadow(n,M,S,C,E,le,$),n.renderBufferDirect(C,null,E,le,M,$),M.onAfterShadow(n,M,S,C,E,le,$)}}}else if(k.visible){let R=v(M,k,I,U);M.onBeforeShadow(n,M,S,C,E,R,null),n.renderBufferDirect(C,null,E,R,M,null),M.onAfterShadow(n,M,S,C,E,R,null)}}let O=M.children;for(let E=0,k=O.length;E<k;E++)x(O[E],S,C,I,U)}function _(M){M.target.removeEventListener("dispose",_);for(let S in c){let C=c[S],I=M.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}this.render=function(M,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let I=n.getRenderTarget(),U=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),E=n.state;E.setBlending(0),E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let k=m!==mn&&this.type===mn,R=m===mn&&this.type!==mn;for(let B=0,j=M.length;B<j;B++){let $=M[B],J=$.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let le=J.getFrameExtents();if(s.multiply(le),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,J.mapSize.y=r.y)),J.map===null||k===!0||R===!0){let Z=this.type!==mn?{minFilter:Ri,magFilter:Ri}:{};J.map!==null&&J.map.dispose(),J.map=new Hi(s.x,s.y,Z),J.map.texture.name=$.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let ue=J.getViewportCount();for(let Z=0;Z<ue;Z++){let ie=J.getViewport(Z);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),E.viewport(a),J.updateMatrices($,Z),i=J.getFrustum(),x(S,C,J.camera,$,this.type)}J.isPointLightShadow!==!0&&this.type===mn&&b(J,C),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(I,U,O)}}var Gg={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Vg(n){let e=new function(){let T=!1,z=new Ke,F=null,Q=new Ke(0,0,0,0);return{setMask:function(V){F===V||T||(n.colorMask(V,V,V,V),F=V)},setLocked:function(V){T=V},setClear:function(V,ee,oe,te,ve){ve===!0&&(V*=te,ee*=te,oe*=te),z.set(V,ee,oe,te),Q.equals(z)===!1&&(n.clearColor(V,ee,oe,te),Q.copy(z))},reset:function(){T=!1,F=null,Q.set(-1,0,0,0)}}},t=new function(){let T=!1,z=!1,F=null,Q=null,V=null;return{setReversed:function(ee){z=ee},setTest:function(ee){ee?de(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(ee){F===ee||T||(n.depthMask(ee),F=ee)},setFunc:function(ee){if(z&&(ee=Gg[ee]),Q!==ee){switch(ee){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}Q=ee}},setLocked:function(ee){T=ee},setClear:function(ee){V!==ee&&(n.clearDepth(ee),V=ee)},reset:function(){T=!1,F=null,Q=null,V=null}}},i=new function(){let T=!1,z=null,F=null,Q=null,V=null,ee=null,oe=null,te=null,ve=null;return{setTest:function(be){T||(be?de(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(be){z===be||T||(n.stencilMask(be),z=be)},setFunc:function(be,_e,Ue){F===be&&Q===_e&&V===Ue||(n.stencilFunc(be,_e,Ue),F=be,Q=_e,V=Ue)},setOp:function(be,_e,Ue){ee===be&&oe===_e&&te===Ue||(n.stencilOp(be,_e,Ue),ee=be,oe=_e,te=Ue)},setLocked:function(be){T=be},setClear:function(be){ve!==be&&(n.clearStencil(be),ve=be)},reset:function(){T=!1,z=null,F=null,Q=null,V=null,ee=null,oe=null,te=null,ve=null}}},s=new WeakMap,r=new WeakMap,a={},o={},l=new WeakMap,c=[],h=null,u=!1,d=null,f=null,p=null,y=null,g=null,m=null,b=null,v=new se(0,0,0),x=0,_=!1,M=null,S=null,C=null,I=null,U=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,k=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(R)[1]),E=k>=1):R.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),E=k>=2);let B=null,j={},$=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),le=new Ke().fromArray($),ue=new Ke().fromArray(J);function Z(T,z,F,Q){let V=new Uint8Array(4),ee=n.createTexture();n.bindTexture(T,ee),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<F;oe++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,V):n.texImage2D(z+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,V);return ee}let ie={};function de(T){a[T]!==!0&&(n.enable(T),a[T]=!0)}function ge(T){a[T]!==!1&&(n.disable(T),a[T]=!1)}ie[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),e.setClear(0,0,0,1),t.setClear(1),i.setClear(0),de(n.DEPTH_TEST),t.setFunc(3),W(!1),D(1),de(n.CULL_FACE),H(0);let L={[ps]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};L[103]=n.MIN,L[104]=n.MAX;let w={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[kc]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function H(T,z,F,Q,V,ee,oe,te,ve,be){if(T!==0){if(u===!1&&(de(n.BLEND),u=!0),T===5)V=V||z,ee=ee||F,oe=oe||Q,z===f&&V===g||(n.blendEquationSeparate(L[z],L[V]),f=z,g=V),F===p&&Q===y&&ee===m&&oe===b||(n.blendFuncSeparate(w[F],w[Q],w[ee],w[oe]),p=F,y=Q,m=ee,b=oe),te.equals(v)!==!1&&ve===x||(n.blendColor(te.r,te.g,te.b,ve),v.copy(te),x=ve),d=T,_=!1;else if(T!==d||be!==_){if(f===ps&&g===ps||(n.blendEquation(n.FUNC_ADD),f=ps,g=ps),be)switch(T){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}p=null,y=null,m=null,b=null,v.set(0,0,0),x=0,d=T,_=be}}else u===!0&&(ge(n.BLEND),u=!1)}function W(T){M!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),M=T)}function D(T){T!==0?(de(n.CULL_FACE),T!==S&&(T===1?n.cullFace(n.BACK):T===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),S=T}function N(T,z,F){T?(de(n.POLYGON_OFFSET_FILL),I===z&&U===F||(n.polygonOffset(z,F),I=z,U=F)):ge(n.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:t,stencil:i},enable:de,disable:ge,bindFramebuffer:function(T,z){return o[T]!==z&&(n.bindFramebuffer(T,z),o[T]=z,T===n.DRAW_FRAMEBUFFER&&(o[n.FRAMEBUFFER]=z),T===n.FRAMEBUFFER&&(o[n.DRAW_FRAMEBUFFER]=z),!0)},drawBuffers:function(T,z){let F=c,Q=!1;if(T){F=l.get(z),F===void 0&&(F=[],l.set(z,F));let V=T.textures;if(F.length!==V.length||F[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,oe=V.length;ee<oe;ee++)F[ee]=n.COLOR_ATTACHMENT0+ee;F.length=V.length,Q=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,Q=!0);Q&&n.drawBuffers(F)},useProgram:function(T){return h!==T&&(n.useProgram(T),h=T,!0)},setBlending:H,setMaterial:function(T,z){T.side===2?ge(n.CULL_FACE):de(n.CULL_FACE);let F=T.side===di;z&&(F=!F),W(F),T.blending===1&&T.transparent===!1?H(0):H(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),t.setFunc(T.depthFunc),t.setTest(T.depthTest),t.setMask(T.depthWrite),e.setMask(T.colorWrite);let Q=T.stencilWrite;i.setTest(Q),Q&&(i.setMask(T.stencilWriteMask),i.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),i.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),N(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:W,setCullFace:D,setLineWidth:function(T){T!==C&&(E&&n.lineWidth(T),C=T)},setPolygonOffset:N,setScissorTest:function(T){T?de(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=n.TEXTURE0+O-1),B!==T&&(n.activeTexture(T),B=T)},bindTexture:function(T,z,F){F===void 0&&(F=B===null?n.TEXTURE0+O-1:B);let Q=j[F];Q===void 0&&(Q={type:void 0,texture:void 0},j[F]=Q),Q.type===T&&Q.texture===z||(B!==F&&(n.activeTexture(F),B=F),n.bindTexture(T,z||ie[T]),Q.type=T,Q.texture=z)},unbindTexture:function(){let T=j[B];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,z){let F=r.get(z);F===void 0&&(F=new WeakMap,r.set(z,F));let Q=F.get(T);Q===void 0&&(Q=n.getUniformBlockIndex(z,T.name),F.set(T,Q))},uniformBlockBinding:function(T,z){let F=r.get(z).get(T);s.get(z)!==F&&(n.uniformBlockBinding(z,F,T.__bindingPointIndex),s.set(z,F))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){le.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),le.copy(T))},viewport:function(T){ue.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),ue.copy(T))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),a={},B=null,j={},o={},l=new WeakMap,c=[],h=null,u=!1,d=null,f=null,p=null,y=null,g=null,m=null,b=null,v=new se(0,0,0),x=0,_=!1,M=null,S=null,C=null,I=null,U=null,le.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),e.reset(),t.reset(),i.reset()}}}function g0(n,e,t,i){let s=(function(r){switch(r){case yn:case X0:return{byteLength:1,components:1};case ea:case j0:case bn:return{byteLength:2,components:1};case au:case ou:return{byteLength:2,components:4};case Hn:case ru:case Si:return{byteLength:4,components:1};case q0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case Y0:case J0:return n*e;case K0:return n*e*2;case lu:case sl:return n*e/s.components*s.byteLength;case $0:case cu:return n*e*2/s.components*s.byteLength;case Z0:return n*e*3/s.components*s.byteLength;case ti:case hu:return n*e*4/s.components*s.byteLength;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wo:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Gc:return Math.max(n,16)*Math.max(e,8)/4;case Fc:case Hc:return Math.max(n,8)*Math.max(e,8)/2;case Vc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case To:case ah:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Q0:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ch:case hh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return f?new OffscreenCanvas(L,w):Do("canvas")}function y(L,w,H){let W=1,D=ge(L);if((D.width>H||D.height>H)&&(W=H/Math.max(D.width,D.height)),W<1){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let N=Math.floor(W*D.width),T=Math.floor(W*D.height);u===void 0&&(u=p(N,T));let z=w?p(N,T):u;return z.width=N,z.height=T,z.getContext("2d").drawImage(L,0,0,N,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+N+"x"+T+")."),z}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),L}return L}function g(L){return L.generateMipmaps&&L.minFilter!==Ri&&L.minFilter!==Mi}function m(L){n.generateMipmap(L)}function b(L,w,H,W,D=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let N=w;if(w===n.RED&&(H===n.FLOAT&&(N=n.R32F),H===n.HALF_FLOAT&&(N=n.R16F),H===n.UNSIGNED_BYTE&&(N=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(N=n.R8UI),H===n.UNSIGNED_SHORT&&(N=n.R16UI),H===n.UNSIGNED_INT&&(N=n.R32UI),H===n.BYTE&&(N=n.R8I),H===n.SHORT&&(N=n.R16I),H===n.INT&&(N=n.R32I)),w===n.RG&&(H===n.FLOAT&&(N=n.RG32F),H===n.HALF_FLOAT&&(N=n.RG16F),H===n.UNSIGNED_BYTE&&(N=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(N=n.RG8UI),H===n.UNSIGNED_SHORT&&(N=n.RG16UI),H===n.UNSIGNED_INT&&(N=n.RG32UI),H===n.BYTE&&(N=n.RG8I),H===n.SHORT&&(N=n.RG16I),H===n.INT&&(N=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(N=n.RGB8UI),H===n.UNSIGNED_SHORT&&(N=n.RGB16UI),H===n.UNSIGNED_INT&&(N=n.RGB32UI),H===n.BYTE&&(N=n.RGB8I),H===n.SHORT&&(N=n.RGB16I),H===n.INT&&(N=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),H===n.UNSIGNED_INT&&(N=n.RGBA32UI),H===n.BYTE&&(N=n.RGBA8I),H===n.SHORT&&(N=n.RGBA16I),H===n.INT&&(N=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),w===n.RGBA){let T=D?Co:rt.getTransfer(W);H===n.FLOAT&&(N=n.RGBA32F),H===n.HALF_FLOAT&&(N=n.RGBA16F),H===n.UNSIGNED_BYTE&&(N=T===yt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return N!==n.R16F&&N!==n.R32F&&N!==n.RG16F&&N!==n.RG32F&&N!==n.RGBA16F&&N!==n.RGBA32F||e.get("EXT_color_buffer_float"),N}function v(L,w){let H;return L?w===null||w===Hn||w===lr?H=n.DEPTH24_STENCIL8:w===Si?H=n.DEPTH32F_STENCIL8:w===ea&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===lr?H=n.DEPTH_COMPONENT24:w===Si?H=n.DEPTH_COMPONENT32F:w===ea&&(H=n.DEPTH_COMPONENT16),H}function x(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ri&&L.minFilter!==Mi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function _(L){let w=L.target;w.removeEventListener("dispose",_),(function(H){let W=i.get(H);if(W.__webglInit===void 0)return;let D=H.source,N=d.get(D);if(N){let T=N[W.__cacheKey];T.usedTimes--,T.usedTimes===0&&S(H),Object.keys(N).length===0&&d.delete(D)}i.remove(H)})(w),w.isVideoTexture&&h.delete(w)}function M(L){let w=L.target;w.removeEventListener("dispose",M),(function(H){let W=i.get(H);if(H.depthTexture&&H.depthTexture.dispose(),H.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(W.__webglFramebuffer[N]))for(let T=0;T<W.__webglFramebuffer[N].length;T++)n.deleteFramebuffer(W.__webglFramebuffer[N][T]);else n.deleteFramebuffer(W.__webglFramebuffer[N]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[N])}else{if(Array.isArray(W.__webglFramebuffer))for(let N=0;N<W.__webglFramebuffer.length;N++)n.deleteFramebuffer(W.__webglFramebuffer[N]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let N=0;N<W.__webglColorRenderbuffer.length;N++)W.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[N]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}let D=H.textures;for(let N=0,T=D.length;N<T;N++){let z=i.get(D[N]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),a.memory.textures--),i.remove(D[N])}i.remove(H)})(w)}function S(L){let w=i.get(L);n.deleteTexture(w.__webglTexture);let H=L.source;delete d.get(H)[w.__cacheKey],a.memory.textures--}let C=0;function I(L,w){let H=i.get(L);if(L.isVideoTexture&&(function(W){let D=a.render.frame;h.get(W)!==D&&(h.set(W,D),W.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){let W=L.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void B(H,L,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}let U={[or]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},O={[Ri]:n.NEAREST,[tm]:n.NEAREST_MIPMAP_NEAREST,[Ba]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[On]:n.LINEAR_MIPMAP_LINEAR},E={512:n.NEVER,519:n.ALWAYS,513:n.LESS,[tf]:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function k(L,w){if(w.type!==Si||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Mi&&w.magFilter!==jl&&w.magFilter!==Ba&&w.magFilter!==On&&w.minFilter!==Mi&&w.minFilter!==jl&&w.minFilter!==Ba&&w.minFilter!==On||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,U[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,U[w.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,U[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,O[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,O[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,E[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ri||w.minFilter!==Ba&&w.minFilter!==On||w.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function R(L,w){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",_));let W=w.source,D=d.get(W);D===void 0&&(D={},d.set(W,D));let N=(function(T){let z=[];return z.push(T.wrapS),z.push(T.wrapT),z.push(T.wrapR||0),z.push(T.magFilter),z.push(T.minFilter),z.push(T.anisotropy),z.push(T.internalFormat),z.push(T.format),z.push(T.type),z.push(T.generateMipmaps),z.push(T.premultiplyAlpha),z.push(T.flipY),z.push(T.unpackAlignment),z.push(T.colorSpace),z.join()})(w);if(N!==L.__cacheKey){D[N]===void 0&&(D[N]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),D[N].usedTimes++;let T=D[L.__cacheKey];T!==void 0&&(D[L.__cacheKey].usedTimes--,T.usedTimes===0&&S(w)),L.__cacheKey=N,L.__webglTexture=D[N].texture}return H}function B(L,w,H){let W=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(W=n.TEXTURE_3D);let D=R(L,w),N=w.source;t.bindTexture(W,L.__webglTexture,n.TEXTURE0+H);let T=i.get(N);if(N.version!==T.__version||D===!0){t.activeTexture(n.TEXTURE0+H);let z=rt.getPrimaries(rt.workingColorSpace),F=w.colorSpace===Nn?null:rt.getPrimaries(w.colorSpace),Q=w.colorSpace===Nn||z===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let V=y(w.image,!1,s.maxTextureSize);V=de(w,V);let ee=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),te,ve=b(w.internalFormat,ee,oe,w.colorSpace,w.isVideoTexture);k(W,w);let be=w.mipmaps,_e=w.isVideoTexture!==!0,Ue=T.__version===void 0||D===!0,Ye=N.dataReady,qe=x(w,V);if(w.isDepthTexture)ve=v(w.format===cr,w.type),Ue&&(_e?t.texStorage2D(n.TEXTURE_2D,1,ve,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ve,V.width,V.height,0,ee,oe,null));else if(w.isDataTexture)if(be.length>0){_e&&Ue&&t.texStorage2D(n.TEXTURE_2D,qe,ve,be[0].width,be[0].height);for(let Ee=0,tt=be.length;Ee<tt;Ee++)te=be[Ee],_e?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,te.width,te.height,ee,oe,te.data):t.texImage2D(n.TEXTURE_2D,Ee,ve,te.width,te.height,0,ee,oe,te.data);w.generateMipmaps=!1}else _e?(Ue&&t.texStorage2D(n.TEXTURE_2D,qe,ve,V.width,V.height),Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,ee,oe,V.data)):t.texImage2D(n.TEXTURE_2D,0,ve,V.width,V.height,0,ee,oe,V.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ve,be[0].width,be[0].height,V.depth);for(let Ee=0,tt=be.length;Ee<tt;Ee++)if(te=be[Ee],w.format!==ti)if(ee!==null)if(_e){if(Ye)if(w.layerUpdates.size>0){let ct=g0(te.width,te.height,w.format,w.type);for(let St of w.layerUpdates){let Se=te.data.subarray(St*ct/te.data.BYTES_PER_ELEMENT,(St+1)*ct/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,St,te.width,te.height,1,ee,Se,0,0)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,te.width,te.height,V.depth,ee,te.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,ve,te.width,te.height,V.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,te.width,te.height,V.depth,ee,oe,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,ve,te.width,te.height,V.depth,0,ee,oe,te.data)}else{_e&&Ue&&t.texStorage2D(n.TEXTURE_2D,qe,ve,be[0].width,be[0].height);for(let Ee=0,tt=be.length;Ee<tt;Ee++)te=be[Ee],w.format!==ti?ee!==null?_e?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,te.width,te.height,ee,te.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,ve,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,te.width,te.height,ee,oe,te.data):t.texImage2D(n.TEXTURE_2D,Ee,ve,te.width,te.height,0,ee,oe,te.data)}else if(w.isDataArrayTexture)if(_e){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ve,V.width,V.height,V.depth),Ye)if(w.layerUpdates.size>0){let Ee=g0(V.width,V.height,w.format,w.type);for(let tt of w.layerUpdates){let ct=V.data.subarray(tt*Ee/V.data.BYTES_PER_ELEMENT,(tt+1)*Ee/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,V.width,V.height,1,ee,oe,ct)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ee,oe,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,V.width,V.height,V.depth,0,ee,oe,V.data);else if(w.isData3DTexture)_e?(Ue&&t.texStorage3D(n.TEXTURE_3D,qe,ve,V.width,V.height,V.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ee,oe,V.data)):t.texImage3D(n.TEXTURE_3D,0,ve,V.width,V.height,V.depth,0,ee,oe,V.data);else if(w.isFramebufferTexture){if(Ue)if(_e)t.texStorage2D(n.TEXTURE_2D,qe,ve,V.width,V.height);else{let Ee=V.width,tt=V.height;for(let ct=0;ct<qe;ct++)t.texImage2D(n.TEXTURE_2D,ct,ve,Ee,tt,0,ee,oe,null),Ee>>=1,tt>>=1}}else if(be.length>0){if(_e&&Ue){let Ee=ge(be[0]);t.texStorage2D(n.TEXTURE_2D,qe,ve,Ee.width,Ee.height)}for(let Ee=0,tt=be.length;Ee<tt;Ee++)te=be[Ee],_e?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ee,oe,te):t.texImage2D(n.TEXTURE_2D,Ee,ve,ee,oe,te);w.generateMipmaps=!1}else if(_e){if(Ue){let Ee=ge(V);t.texStorage2D(n.TEXTURE_2D,qe,ve,Ee.width,Ee.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,oe,V)}else t.texImage2D(n.TEXTURE_2D,0,ve,ee,oe,V);g(w)&&m(W),T.__version=N.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function j(L,w,H,W,D,N){let T=r.convert(H.format,H.colorSpace),z=r.convert(H.type),F=b(H.internalFormat,T,z,H.colorSpace);if(!i.get(w).__hasExternalTextures){let Q=Math.max(1,w.width>>N),V=Math.max(1,w.height>>N);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,N,F,Q,V,w.depth,0,T,z,null):t.texImage2D(D,N,F,Q,V,0,T,z,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ie(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,D,i.get(H).__webglTexture,0,Z(w)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,D,i.get(H).__webglTexture,N),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(L,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){let W=w.depthTexture,D=W&&W.isDepthTexture?W.type:null,N=v(w.stencilBuffer,D),T=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=Z(w);ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,z,N,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,z,N,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,N,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,L)}else{let W=w.textures;for(let D=0;D<W.length;D++){let N=W[D],T=r.convert(N.format,N.colorSpace),z=r.convert(N.type),F=b(N.internalFormat,T,z,N.colorSpace),Q=Z(w);H&&ie(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,F,w.width,w.height):ie(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,F,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,F,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(L){let w=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let W=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),W){let D=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,W.removeEventListener("dispose",D)};W.addEventListener("dispose",D),w.__depthDisposeCallback=D}w.__boundDepthTexture=W}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function(W,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,W),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(D.depthTexture).__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let N=i.get(D.depthTexture).__webglTexture,T=Z(D);if(D.depthTexture.format===ta)ie(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0);else{if(D.depthTexture.format!==cr)throw new Error("Unknown depthTexture format");ie(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0)}})(w.__webglFramebuffer,L)}else if(H){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]===void 0)w.__webglDepthbuffer[W]=n.createRenderbuffer(),$(w.__webglDepthbuffer[W],L,!1);else{let D=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=w.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,N)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$(w.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let le=[],ue=[];function Z(L){return Math.min(s.maxSamples,L.samples)}function ie(L){let w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function de(L,w){let H=L.colorSpace,W=L.format,D=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Wn&&H!==Nn&&(rt.getTransfer(H)===yt?W===ti&&D===yn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=function(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L},this.resetTextureUnits=function(){C=0},this.setTexture2D=I,this.setTexture2DArray=function(L,w){let H=i.get(L);L.version>0&&H.__version!==L.version?B(H,L,w):t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)},this.setTexture3D=function(L,w){let H=i.get(L);L.version>0&&H.__version!==L.version?B(H,L,w):t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)},this.setTextureCube=function(L,w){let H=i.get(L);L.version>0&&H.__version!==L.version?(function(W,D,N){if(D.image.length!==6)return;let T=R(W,D),z=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+N);let F=i.get(z);if(z.version!==F.__version||T===!0){t.activeTexture(n.TEXTURE0+N);let Q=rt.getPrimaries(rt.workingColorSpace),V=D.colorSpace===Nn?null:rt.getPrimaries(D.colorSpace),ee=D.colorSpace===Nn||Q===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let oe=D.isCompressedTexture||D.image[0].isCompressedTexture,te=D.image[0]&&D.image[0].isDataTexture,ve=[];for(let Se=0;Se<6;Se++)ve[Se]=oe||te?te?D.image[Se].image:D.image[Se]:y(D.image[Se],!0,s.maxCubemapSize),ve[Se]=de(D,ve[Se]);let be=ve[0],_e=r.convert(D.format,D.colorSpace),Ue=r.convert(D.type),Ye=b(D.internalFormat,_e,Ue,D.colorSpace),qe=D.isVideoTexture!==!0,Ee=F.__version===void 0||T===!0,tt=z.dataReady,ct,St=x(D,be);if(k(n.TEXTURE_CUBE_MAP,D),oe){qe&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ye,be.width,be.height);for(let Se=0;Se<6;Se++){ct=ve[Se].mipmaps;for(let Ze=0;Ze<ct.length;Ze++){let ht=ct[Ze];D.format!==ti?_e!==null?qe?tt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,0,0,ht.width,ht.height,_e,ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,Ye,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,0,0,ht.width,ht.height,_e,Ue,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,Ye,ht.width,ht.height,0,_e,Ue,ht.data)}}}else{if(ct=D.mipmaps,qe&&Ee){ct.length>0&&St++;let Se=ge(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ye,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(te){qe?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ve[Se].width,ve[Se].height,_e,Ue,ve[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ye,ve[Se].width,ve[Se].height,0,_e,Ue,ve[Se].data);for(let Ze=0;Ze<ct.length;Ze++){let ht=ct[Ze].image[Se].image;qe?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,0,0,ht.width,ht.height,_e,Ue,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,Ye,ht.width,ht.height,0,_e,Ue,ht.data)}}else{qe?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,_e,Ue,ve[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ye,_e,Ue,ve[Se]);for(let Ze=0;Ze<ct.length;Ze++){let ht=ct[Ze];qe?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,0,0,_e,Ue,ht.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,Ye,_e,Ue,ht.image[Se])}}}g(D)&&m(n.TEXTURE_CUBE_MAP),F.__version=z.version,D.onUpdate&&D.onUpdate(D)}W.__version=D.version})(H,L,w):t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)},this.rebindTextures=function(L,w,H){let W=i.get(L);w!==void 0&&j(W.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&J(L)},this.setupRenderTarget=function(L){let w=L.texture,H=i.get(L),W=i.get(w);L.addEventListener("dispose",M);let D=L.textures,N=L.isWebGLCubeRenderTarget===!0,T=D.length>1;if(T||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=w.version,a.memory.textures++),N){H.__webglFramebuffer=[];for(let z=0;z<6;z++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[z]=[];for(let F=0;F<w.mipmaps.length;F++)H.__webglFramebuffer[z][F]=n.createFramebuffer()}else H.__webglFramebuffer[z]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let z=0;z<w.mipmaps.length;z++)H.__webglFramebuffer[z]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(T)for(let z=0,F=D.length;z<F;z++){let Q=i.get(D[z]);Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ie(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let z=0;z<D.length;z++){let F=D[z];H.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[z]);let Q=r.convert(F.format,F.colorSpace),V=r.convert(F.type),ee=b(F.internalFormat,Q,V,F.colorSpace,L.isXRRenderTarget===!0),oe=Z(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ee,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,H.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),$(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),k(n.TEXTURE_CUBE_MAP,w);for(let z=0;z<6;z++)if(w.mipmaps&&w.mipmaps.length>0)for(let F=0;F<w.mipmaps.length;F++)j(H.__webglFramebuffer[z][F],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,F);else j(H.__webglFramebuffer[z],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);g(w)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let z=0,F=D.length;z<F;z++){let Q=D[z],V=i.get(Q);t.bindTexture(n.TEXTURE_2D,V.__webglTexture),k(n.TEXTURE_2D,Q),j(H.__webglFramebuffer,L,Q,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,0),g(Q)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let z=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,W.__webglTexture),k(z,w),w.mipmaps&&w.mipmaps.length>0)for(let F=0;F<w.mipmaps.length;F++)j(H.__webglFramebuffer[F],L,w,n.COLOR_ATTACHMENT0,z,F);else j(H.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,z,0);g(w)&&m(z),t.unbindTexture()}L.depthBuffer&&J(L)},this.updateRenderTargetMipmap=function(L){let w=L.textures;for(let H=0,W=w.length;H<W;H++){let D=w[H];if(g(D)){let N=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,T=i.get(D).__webglTexture;t.bindTexture(N,T),m(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(L.samples>0){if(ie(L)===!1){let w=L.textures,H=L.width,W=L.height,D=n.COLOR_BUFFER_BIT,N=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=i.get(L),z=w.length>1;if(z)for(let F=0;F<w.length;F++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let F=0;F<w.length;F++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,T.__webglColorRenderbuffer[F]);let Q=i.get(w[F]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,H,W,0,0,H,W,D,n.NEAREST),l===!0&&(le.length=0,ue.length=0,le.push(n.COLOR_ATTACHMENT0+F),L.depthBuffer&&L.resolveDepthBuffer===!1&&(le.push(N),ue.push(N),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let F=0;F<w.length;F++){t.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.RENDERBUFFER,T.__webglColorRenderbuffer[F]);let Q=i.get(w[F]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+F,n.TEXTURE_2D,Q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ie}function Xg(n,e){return{convert:function(t,i=""){let s,r=rt.getTransfer(i);if(t===yn)return n.UNSIGNED_BYTE;if(t===au)return n.UNSIGNED_SHORT_4_4_4_4;if(t===ou)return n.UNSIGNED_SHORT_5_5_5_1;if(t===q0)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===X0)return n.BYTE;if(t===j0)return n.SHORT;if(t===ea)return n.UNSIGNED_SHORT;if(t===ru)return n.INT;if(t===Hn)return n.UNSIGNED_INT;if(t===Si)return n.FLOAT;if(t===bn)return n.HALF_FLOAT;if(t===Y0)return n.ALPHA;if(t===Z0)return n.RGB;if(t===ti)return n.RGBA;if(t===J0)return n.LUMINANCE;if(t===K0)return n.LUMINANCE_ALPHA;if(t===ta)return n.DEPTH_COMPONENT;if(t===cr)return n.DEPTH_STENCIL;if(t===lu)return n.RED;if(t===sl)return n.RED_INTEGER;if(t===$0)return n.RG;if(t===cu)return n.RG_INTEGER;if(t===hu)return n.RGBA_INTEGER;if(t===Mo||t===So||t===wo||t===Eo)if(r===yt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===So)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Fc||t===zc||t===Hc||t===Gc){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===zc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Vc||t===Wc||t===Xc){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Vc||t===Wc)return r===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Xc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(t===jc||t===qc||t===Yc||t===Zc||t===Jc||t===Kc||t===$c||t===Qc||t===eh||t===th||t===ih||t===nh||t===sh||t===rh){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===jc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===qc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Yc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Zc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Jc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===$c)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Qc)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===eh)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===th)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ih)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===nh)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===sh)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rh)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===To||t===ah||t===oh){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===To)return r===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Q0||t===lh||t===ch||t===hh){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===To)return s.COMPRESSED_RED_RGTC1_EXT;if(t===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===hh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===lr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var wh=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},jg={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fi;e.properties.get(s).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new at({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Gn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=new Eh,g=t.getContextAttributes(),m=null,b=null,v=[],x=[],_=new re,M=null,S=new ei;S.layers.enable(1),S.viewport=new Ke;let C=new ei;C.layers.enable(2),C.viewport=new Ke;let I=[S,C],U=new wh;U.layers.enable(1),U.layers.enable(2);let O=null,E=null;function k(Z){let ie=x.indexOf(Z.inputSource);if(ie===-1)return;let de=v[ie];de!==void 0&&(de.update(Z.inputSource,Z.frame,c||a),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function R(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<v.length;Z++){let ie=x[Z];ie!==null&&(x[Z]=null,v[Z].disconnect(ie))}O=null,E=null,y.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,b=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}function B(Z){for(let ie=0;ie<Z.removed.length;ie++){let de=Z.removed[ie],ge=x.indexOf(de);ge>=0&&(x[ge]=null,v[ge].disconnect(de))}for(let ie=0;ie<Z.added.length;ie++){let de=Z.added[ie],ge=x.indexOf(de);if(ge===-1){for(let w=0;w<v.length;w++){if(w>=x.length){x.push(de),ge=w;break}if(x[w]===null){x[w]=de,ge=w;break}}if(ge===-1)break}let L=v[ge];L&&L.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=v[Z];return ie===void 0&&(ie=new Kr,v[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=v[Z];return ie===void 0&&(ie=new Kr,v[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=v[Z];return ie===void 0&&(ie=new Kr,v[Z]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",R),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0){let ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Hi(f.framebufferWidth,f.framebufferHeight,{format:ti,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,de=null,ge=null;g.depth&&(ge=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?cr:ta,de=g.stencil?lr:Hn);let L={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(L),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Hi(d.textureWidth,d.textureHeight,{format:ti,type:yn,depthTexture:new zo(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};let j=new A,$=new A;function J(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,de=Z.far;y.texture!==null&&(y.depthNear>0&&(ie=y.depthNear),y.depthFar>0&&(de=y.depthFar)),U.near=C.near=S.near=ie,U.far=C.far=S.far=de,O===U.near&&E===U.far||(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,E=U.far);let ge=Z.parent,L=U.cameras;J(U,ge);for(let w=0;w<L.length;w++)J(L[w],ge);L.length===2?(function(w,H,W){j.setFromMatrixPosition(H.matrixWorld),$.setFromMatrixPosition(W.matrixWorld);let D=j.distanceTo($),N=H.projectionMatrix.elements,T=W.projectionMatrix.elements,z=N[14]/(N[10]-1),F=N[14]/(N[10]+1),Q=(N[9]+1)/N[5],V=(N[9]-1)/N[5],ee=(N[8]-1)/N[0],oe=(T[8]+1)/T[0],te=z*ee,ve=z*oe,be=D/(-ee+oe),_e=be*-ee;if(H.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(_e),w.translateZ(be),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),N[10]===-1)w.projectionMatrix.copy(H.projectionMatrix),w.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Ue=z+be,Ye=F+be,qe=te-_e,Ee=ve+(D-_e),tt=Q*F/Ye*Ue,ct=V*F/Ye*Ue;w.projectionMatrix.makePerspective(qe,Ee,tt,ct,Ue,Ye),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(U,S,C):U.projectionMatrix.copy(S.projectionMatrix),(function(w,H,W){W===null?w.matrix.copy(H.matrixWorld):(w.matrix.copy(W.matrixWorld),w.matrix.invert(),w.matrix.multiply(H.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(H.projectionMatrix),w.projectionMatrixInverse.copy(H.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*ia*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(Z,U,ge)},this.getCamera=function(){return U},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)};let le=null,ue=new of;ue.setAnimationLoop((function(Z,ie){if(h=ie.getViewerPose(c||a),p=ie,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ge=!1;de.length!==U.cameras.length&&(U.cameras.length=0,ge=!0);for(let w=0;w<de.length;w++){let H=de[w],W=null;if(f!==null)W=f.getViewport(H);else{let N=u.getViewSubImage(d,H);W=N.viewport,w===0&&(e.setRenderTargetTextures(b,N.colorTexture,d.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(b))}let D=I[w];D===void 0&&(D=new ei,D.layers.enable(w),D.viewport=new Ke,I[w]=D),D.matrix.fromArray(H.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(H.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(W.x,W.y,W.width,W.height),w===0&&(U.matrix.copy(D.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ge===!0&&U.cameras.push(D)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")){let w=u.getDepthInformation(de[0]);w&&w.isValid&&w.texture&&y.init(e,w,s.renderState)}}for(let de=0;de<v.length;de++){let ge=x[de],L=v[de];ge!==null&&L!==void 0&&L.update(ge,ie,c||a)}le&&le(Z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null})),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}},us=new nn,qg=new Te;function Yg(n,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function i(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===di&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===di&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,us.copy(l),us.x*=-1,us.y*=-1,us.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),s.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(us)),s.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,af(n)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(s,r):r.isMeshToonMaterial?(i(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(i(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r)):r.isMeshStandardMaterial?(i(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===di&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(i(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?i(s,r):r.isMeshDistanceMaterial?(i(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?i(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Zg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let y=u.value,g=d+"_"+f;if(p[g]===void 0)return p[g]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let m=p[g];if(typeof y=="number"||typeof y=="boolean"){if(m!==y)return p[g]=y,!0}else if(m.equals(y)===!1)return m.copy(y),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),n.deleteBuffer(s[d.id]),delete s[d.id],delete r[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=s[u.id];f===void 0&&((function(g){let m=g.uniforms,b=0,v=16;for(let _=0,M=m.length;_<M;_++){let S=Array.isArray(m[_])?m[_]:[m[_]];for(let C=0,I=S.length;C<I;C++){let U=S[C],O=Array.isArray(U.value)?U.value:[U.value];for(let E=0,k=O.length;E<k;E++){let R=c(O[E]),B=b%v,j=B%R.boundary,$=B+j;b+=j,$!==0&&v-$<R.storage&&(b+=v-$),U.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=R.storage}}}let x=b%v;x>0&&(b+=v-x),g.__size=b,g.__cache={}})(u),f=(function(g){let m=(function(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=m;let b=n.createBuffer(),v=g.__size,x=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,b),b})(u),s[u.id]=f,u.addEventListener("dispose",h));let p=d.program;i.updateUBOMapping(u,p);let y=e.render.frame;r[u.id]!==y&&((function(g){let m=s[g.id],b=g.uniforms,v=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let x=0,_=b.length;x<_;x++){let M=Array.isArray(b[x])?b[x]:[b[x]];for(let S=0,C=M.length;S<C;S++){let I=M[S];if(l(I,x,S,v)===!0){let U=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],E=0;for(let k=0;k<O.length;k++){let R=O[k],B=c(R);typeof R=="number"||typeof R=="boolean"?(I.__data[0]=R,n.bufferSubData(n.UNIFORM_BUFFER,U+E,I.__data)):R.isMatrix3?(I.__data[0]=R.elements[0],I.__data[1]=R.elements[1],I.__data[2]=R.elements[2],I.__data[3]=0,I.__data[4]=R.elements[3],I.__data[5]=R.elements[4],I.__data[6]=R.elements[5],I.__data[7]=0,I.__data[8]=R.elements[6],I.__data[9]=R.elements[7],I.__data[10]=R.elements[8],I.__data[11]=0):(R.toArray(I.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),r[u.id]=y)},dispose:function(){for(let u in s)n.deleteBuffer(s[u]);a=[],s={},r={}}}}var Ho=class{constructor(e={}){let{canvas:t=im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),p=new Int32Array(4),y=null,g=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Bn,this.toneMappingExposure=1;let v=this,x=!1,_=0,M=0,S=null,C=-1,I=null,U=new Ke,O=new Ke,E=null,k=new se(0),R=0,B=t.width,j=t.height,$=1,J=null,le=null,ue=new Ke(0,0,B,j),Z=new Ke(0,0,B,j),ie=!1,de=new dr,ge=!1,L=!1,w=new Te,H=new Te,W=new A,D=new Ke,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function z(){return S===null?$:1}let F,Q,V,ee,oe,te,ve,be,_e,Ue,Ye,qe,Ee,tt,ct,St,Se,Ze,ht,Ua,Ns,xi,cn,ts,G=i;function is(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",cd,!1),t.addEventListener("webglcontextrestored",hd,!1),t.addEventListener("webglcontextcreationerror",ud,!1),G===null){let X="webgl2";if(G=is(X,P),G===null)throw is(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}function Ur(){F=new Cm(G),F.init(),xi=new Xg(G,F),Q=new Em(G,F,e,xi),V=new Vg(G),Q.reverseDepthBuffer&&V.buffers.depth.setReversed(!0),ee=new Lm(G),oe=new Dg,te=new Wg(G,F,V,oe,Q,xi,ee),ve=new Am(v),be=new Rm(v),_e=new bm(G),cn=new Sm(G,_e),Ue=new Pm(G,_e,ee,cn),Ye=new Um(G,Ue,_e,ee),ht=new Dm(G,Q,te),St=new Tm(oe),qe=new Lg(v,ve,be,F,Q,cn,St),Ee=new Yg(v,oe),tt=new kg,ct=new zg(F),Ze=new Mm(v,ve,be,V,Ye,d,l),Se=new Hg(v,Ye,Q),ts=new Zg(G,ee,Q,V),Ua=new wm(G,F,ee),Ns=new Im(G,F,ee),ee.programs=qe.programs,v.capabilities=Q,v.extensions=F,v.properties=oe,v.renderLists=tt,v.shadowMap=Se,v.state=V,v.info=ee}Ur();let Wt=new Th(v,G);function cd(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function hd(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let P=ee.autoReset,X=Se.enabled,Y=Se.autoUpdate,ne=Se.needsUpdate,q=Se.type;Ur(),ee.autoReset=P,Se.enabled=X,Se.autoUpdate=Y,Se.needsUpdate=ne,Se.type=q}function ud(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function dd(P){let X=P.target;X.removeEventListener("dispose",dd),(function(Y){(function(ne){let q=oe.get(ne).programs;q!==void 0&&(q.forEach((function(he){qe.releaseProgram(he)})),ne.isShaderMaterial&&qe.releaseShaderCache(ne))})(Y),oe.remove(Y)})(X)}function fd(P,X,Y){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=di,P.needsUpdate=!0,Na(P,X,Y),P.side=zn,P.needsUpdate=!0,Na(P,X,Y),P.side=2):Na(P,X,Y)}this.xr=Wt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=F.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=F.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(P){P!==void 0&&($=P,this.setSize(B,j,!1))},this.getSize=function(P){return P.set(B,j)},this.setSize=function(P,X,Y=!0){Wt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(B=P,j=X,t.width=Math.floor(P*$),t.height=Math.floor(X*$),Y===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X))},this.getDrawingBufferSize=function(P){return P.set(B*$,j*$).floor()},this.setDrawingBufferSize=function(P,X,Y){B=P,j=X,$=Y,t.width=Math.floor(P*Y),t.height=Math.floor(X*Y),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(ue)},this.setViewport=function(P,X,Y,ne){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,X,Y,ne),V.viewport(U.copy(ue).multiplyScalar($).round())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,X,Y,ne){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,X,Y,ne),V.scissor(O.copy(Z).multiplyScalar($).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(P){V.setScissorTest(ie=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(P=!0,X=!0,Y=!0){let ne=0;if(P){let q=!1;if(S!==null){let he=S.texture.format;q=he===hu||he===cu||he===sl}if(q){let he=S.texture.type,ye=he===yn||he===Hn||he===ea||he===lr||he===au||he===ou,Me=Ze.getClearColor(),Ae=Ze.getClearAlpha(),ke=Me.r,De=Me.g,Ie=Me.b;ye?(f[0]=ke,f[1]=De,f[2]=Ie,f[3]=Ae,G.clearBufferuiv(G.COLOR,0,f)):(p[0]=ke,p[1]=De,p[2]=Ie,p[3]=Ae,G.clearBufferiv(G.COLOR,0,p))}else ne|=G.COLOR_BUFFER_BIT}X&&(ne|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",cd,!1),t.removeEventListener("webglcontextrestored",hd,!1),t.removeEventListener("webglcontextcreationerror",ud,!1),tt.dispose(),ct.dispose(),oe.dispose(),ve.dispose(),be.dispose(),Ye.dispose(),cn.dispose(),ts.dispose(),qe.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",pd),Wt.removeEventListener("sessionend",md),ns.stop()},this.renderBufferDirect=function(P,X,Y,ne,q,he){X===null&&(X=N);let ye=q.isMesh&&q.matrixWorld.determinant()<0,Me=(function(nt,Et,Yt,Ve,Ne){Et.isScene!==!0&&(Et=N),te.resetTextureUnits();let Ii=Et.fog,Bp=Ve.isMeshStandardMaterial?Et.environment:null,Fp=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Wn,Oa=(Ve.isMeshStandardMaterial?be:ve).get(Ve.envMap||Bp),zp=Ve.vertexColors===!0&&!!Yt.attributes.color&&Yt.attributes.color.itemSize===4,Hp=!!Yt.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Gp=!!Yt.morphAttributes.position,Vp=!!Yt.morphAttributes.normal,Wp=!!Yt.morphAttributes.color,_d=Bn;Ve.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(_d=v.toneMapping));let Md=Yt.morphAttributes.position||Yt.morphAttributes.normal||Yt.morphAttributes.color,Xp=Md!==void 0?Md.length:0,Je=oe.get(Ve),jp=g.state.lights;if(ge===!0&&(L===!0||nt!==I)){let Ti=nt===I&&Ve.id===C;St.setState(Ve,nt,Ti)}let Li=!1;Ve.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==jp.state.version||Je.outputColorSpace!==Fp||Ne.isBatchedMesh&&Je.batching===!1?Li=!0:Ne.isBatchedMesh||Je.batching!==!0?Ne.isBatchedMesh&&Je.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&Je.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&Je.instancing===!1?Li=!0:Ne.isInstancedMesh||Je.instancing!==!0?Ne.isSkinnedMesh&&Je.skinning===!1?Li=!0:Ne.isSkinnedMesh||Je.skinning!==!0?Ne.isInstancedMesh&&Je.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&Je.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&Je.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&Je.instancingMorph===!1&&Ne.morphTexture!==null||Je.envMap!==Oa||Ve.fog===!0&&Je.fog!==Ii?Li=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===St.numPlanes&&Je.numIntersection===St.numIntersection?(Je.vertexAlphas!==zp||Je.vertexTangents!==Hp||Je.morphTargets!==Gp||Je.morphNormals!==Vp||Je.morphColors!==Wp||Je.toneMapping!==_d||Je.morphTargetsCount!==Xp)&&(Li=!0):Li=!0:Li=!0:Li=!0:Li=!0:(Li=!0,Je.__version=Ve.version);let ss=Je.currentProgram;Li===!0&&(ss=Na(Ve,Et,Ne));let Sd=!1,kr=!1,Wl=!1,Ut=ss.getUniforms(),Rn=Je.uniforms;if(V.useProgram(ss.program)&&(Sd=!0,kr=!0,Wl=!0),Ve.id!==C&&(C=Ve.id,kr=!0),Sd||I!==nt){Q.reverseDepthBuffer?(w.copy(nt.projectionMatrix),(function(rs){let xt=rs.elements;xt[2]=.5*xt[2]+.5*xt[3],xt[6]=.5*xt[6]+.5*xt[7],xt[10]=.5*xt[10]+.5*xt[11],xt[14]=.5*xt[14]+.5*xt[15]})(w),(function(rs){let xt=rs.elements;xt[11]===-1?(xt[10]=-xt[10]-1,xt[14]=-xt[14]):(xt[10]=-xt[10],xt[14]=1-xt[14])})(w),Ut.setValue(G,"projectionMatrix",w)):Ut.setValue(G,"projectionMatrix",nt.projectionMatrix),Ut.setValue(G,"viewMatrix",nt.matrixWorldInverse);let Ti=Ut.map.cameraPosition;Ti!==void 0&&Ti.setValue(G,W.setFromMatrixPosition(nt.matrixWorld)),Q.logarithmicDepthBuffer&&Ut.setValue(G,"logDepthBufFC",2/(Math.log(nt.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Ut.setValue(G,"isOrthographic",nt.isOrthographicCamera===!0),I!==nt&&(I=nt,kr=!0,Wl=!0)}if(Ne.isSkinnedMesh){Ut.setOptional(G,Ne,"bindMatrix"),Ut.setOptional(G,Ne,"bindMatrixInverse");let Ti=Ne.skeleton;Ti&&(Ti.boneTexture===null&&Ti.computeBoneTexture(),Ut.setValue(G,"boneTexture",Ti.boneTexture,te))}Ne.isBatchedMesh&&(Ut.setOptional(G,Ne,"batchingTexture"),Ut.setValue(G,"batchingTexture",Ne._matricesTexture,te),Ut.setOptional(G,Ne,"batchingIdTexture"),Ut.setValue(G,"batchingIdTexture",Ne._indirectTexture,te),Ut.setOptional(G,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&Ut.setValue(G,"batchingColorTexture",Ne._colorsTexture,te));let Xl=Yt.morphAttributes;Xl.position===void 0&&Xl.normal===void 0&&Xl.color===void 0||ht.update(Ne,Yt,ss),(kr||Je.receiveShadow!==Ne.receiveShadow)&&(Je.receiveShadow=Ne.receiveShadow,Ut.setValue(G,"receiveShadow",Ne.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(Rn.envMap.value=Oa,Rn.flipEnvMap.value=Oa.isCubeTexture&&Oa.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&Et.environment!==null&&(Rn.envMapIntensity.value=Et.environmentIntensity),kr&&(Ut.setValue(G,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&(Di=Wl,(Qi=Rn).ambientLightColor.needsUpdate=Di,Qi.lightProbe.needsUpdate=Di,Qi.directionalLights.needsUpdate=Di,Qi.directionalLightShadows.needsUpdate=Di,Qi.pointLights.needsUpdate=Di,Qi.pointLightShadows.needsUpdate=Di,Qi.spotLights.needsUpdate=Di,Qi.spotLightShadows.needsUpdate=Di,Qi.rectAreaLights.needsUpdate=Di,Qi.hemisphereLights.needsUpdate=Di),Ii&&Ve.fog===!0&&Ee.refreshFogUniforms(Rn,Ii),Ee.refreshMaterialUniforms(Rn,Ve,$,j,g.state.transmissionRenderTarget[nt.id]),sr.upload(G,xd(Je),Rn,te));var Qi,Di;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(sr.upload(G,xd(Je),Rn,te),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Ut.setValue(G,"center",Ne.center),Ut.setValue(G,"modelViewMatrix",Ne.modelViewMatrix),Ut.setValue(G,"normalMatrix",Ne.normalMatrix),Ut.setValue(G,"modelMatrix",Ne.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Ti=Ve.uniformsGroups;for(let rs=0,xt=Ti.length;rs<xt;rs++){let wd=Ti[rs];ts.update(wd,ss),ts.bind(wd,ss)}}return ss})(P,X,Y,ne,q);V.setMaterial(ne,ye);let Ae=Y.index,ke=1;if(ne.wireframe===!0){if(Ae=Ue.getWireframeAttribute(Y),Ae===void 0)return;ke=2}let De=Y.drawRange,Ie=Y.attributes.position,it=De.start*ke,Dt=(De.start+De.count)*ke;he!==null&&(it=Math.max(it,he.start*ke),Dt=Math.min(Dt,(he.start+he.count)*ke)),Ae!==null?(it=Math.max(it,0),Dt=Math.min(Dt,Ae.count)):Ie!=null&&(it=Math.max(it,0),Dt=Math.min(Dt,Ie.count));let wt=Dt-it;if(wt<0||wt===1/0)return;let Xt;cn.setup(q,ne,Me,Y,Ae);let vt=Ua;if(Ae!==null&&(Xt=_e.get(Ae),vt=Ns,vt.setIndex(Xt)),q.isMesh)ne.wireframe===!0?(V.setLineWidth(ne.wireframeLinewidth*z()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(q.isLine){let nt=ne.linewidth;nt===void 0&&(nt=1),V.setLineWidth(nt*z()),q.isLineSegments?vt.setMode(G.LINES):q.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else q.isPoints?vt.setMode(G.POINTS):q.isSprite&&vt.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)vt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let nt=q._multiDrawStarts,Et=q._multiDrawCounts,Yt=q._multiDrawCount,Ve=Ae?_e.get(Ae).bytesPerElement:1,Ne=oe.get(ne).currentProgram.getUniforms();for(let Ii=0;Ii<Yt;Ii++)Ne.setValue(G,"_gl_DrawID",Ii),vt.render(nt[Ii]/Ve,Et[Ii])}else if(q.isInstancedMesh)vt.renderInstances(it,wt,q.count);else if(Y.isInstancedBufferGeometry){let nt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,nt);vt.renderInstances(it,wt,Et)}else vt.render(it,wt)},this.compile=function(P,X,Y=null){Y===null&&(Y=P),g=ct.get(Y),g.init(X),b.push(g),Y.traverseVisible((function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),P!==Y&&P.traverseVisible((function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))})),g.setupLights();let ne=new Set;return P.traverse((function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let Me=he[ye];fd(Me,Y,q),ne.add(Me)}else fd(he,Y,q),ne.add(he)})),b.pop(),g=null,ne},this.compileAsync=function(P,X,Y=null){let ne=this.compile(P,X,Y);return new Promise((q=>{function he(){ne.forEach((function(ye){oe.get(ye).currentProgram.isReady()&&ne.delete(ye)})),ne.size!==0?setTimeout(he,10):q(P)}F.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)}))};let Gl=null;function pd(){ns.stop()}function md(){ns.start()}let ns=new of;function Vl(P,X,Y,ne){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||de.intersectsSprite(P)){ne&&D.setFromMatrixPosition(P.matrixWorld).applyMatrix4(H);let he=Ye.update(P),ye=P.material;ye.visible&&y.push(P,he,ye,Y,D.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||de.intersectsObject(P))){let he=Ye.update(P),ye=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),D.copy(P.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),D.copy(he.boundingSphere.center)),D.applyMatrix4(P.matrixWorld).applyMatrix4(H)),Array.isArray(ye)){let Me=he.groups;for(let Ae=0,ke=Me.length;Ae<ke;Ae++){let De=Me[Ae],Ie=ye[De.materialIndex];Ie&&Ie.visible&&y.push(P,he,Ie,Y,D.z,De)}}else ye.visible&&y.push(P,he,ye,Y,D.z,null)}}let q=P.children;for(let he=0,ye=q.length;he<ye;he++)Vl(q[he],X,Y,ne)}function gd(P,X,Y,ne){let q=P.opaque,he=P.transmissive,ye=P.transparent;g.setupLightsView(Y),ge===!0&&St.setGlobalState(v.clippingPlanes,Y),ne&&V.viewport(U.copy(ne)),q.length>0&&ka(q,X,Y),he.length>0&&ka(he,X,Y),ye.length>0&&ka(ye,X,Y),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function vd(P,X,Y,ne){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ne.id]===void 0&&(g.state.transmissionRenderTarget[ne.id]=new Hi(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?bn:yn,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let q=g.state.transmissionRenderTarget[ne.id],he=ne.viewport||U;q.setSize(he.z,he.w);let ye=v.getRenderTarget();v.setRenderTarget(q),v.getClearColor(k),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),T&&Ze.render(Y);let Me=v.toneMapping;v.toneMapping=Bn;let Ae=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),g.setupLightsView(ne),ge===!0&&St.setGlobalState(v.clippingPlanes,ne),ka(P,Y,ne),te.updateMultisampleRenderTarget(q),te.updateRenderTargetMipmap(q),F.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let De=0,Ie=X.length;De<Ie;De++){let it=X[De],Dt=it.object,wt=it.geometry,Xt=it.material,vt=it.group;if(Xt.side===2&&Dt.layers.test(ne.layers)){let nt=Xt.side;Xt.side=di,Xt.needsUpdate=!0,yd(Dt,Y,ne,wt,Xt,vt),Xt.side=nt,Xt.needsUpdate=!0,ke=!0}}ke===!0&&(te.updateMultisampleRenderTarget(q),te.updateRenderTargetMipmap(q))}v.setRenderTarget(ye),v.setClearColor(k,R),Ae!==void 0&&(ne.viewport=Ae),v.toneMapping=Me}function ka(P,X,Y){let ne=X.isScene===!0?X.overrideMaterial:null;for(let q=0,he=P.length;q<he;q++){let ye=P[q],Me=ye.object,Ae=ye.geometry,ke=ne===null?ye.material:ne,De=ye.group;Me.layers.test(Y.layers)&&yd(Me,X,Y,Ae,ke,De)}}function yd(P,X,Y,ne,q,he){P.onBeforeRender(v,X,Y,ne,q,he),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(v,X,Y,ne,P,he),q.transparent===!0&&q.side===2&&q.forceSinglePass===!1?(q.side=di,q.needsUpdate=!0,v.renderBufferDirect(Y,X,ne,q,P,he),q.side=zn,q.needsUpdate=!0,v.renderBufferDirect(Y,X,ne,q,P,he),q.side=2):v.renderBufferDirect(Y,X,ne,q,P,he),P.onAfterRender(v,X,Y,ne,q,he)}function Na(P,X,Y){X.isScene!==!0&&(X=N);let ne=oe.get(P),q=g.state.lights,he=g.state.shadowsArray,ye=q.state.version,Me=qe.getParameters(P,q.state,he,X,Y),Ae=qe.getProgramCacheKey(Me),ke=ne.programs;ne.environment=P.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(P.isMeshStandardMaterial?be:ve).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,ke===void 0&&(P.addEventListener("dispose",dd),ke=new Map,ne.programs=ke);let De=ke.get(Ae);if(De!==void 0){if(ne.currentProgram===De&&ne.lightsStateVersion===ye)return bd(P,Me),De}else Me.uniforms=qe.getUniforms(P),P.onBeforeCompile(Me,v),De=qe.acquireProgram(Me,Ae),ke.set(Ae,De),ne.uniforms=Me.uniforms;let Ie=ne.uniforms;return(P.isShaderMaterial||P.isRawShaderMaterial)&&P.clipping!==!0||(Ie.clippingPlanes=St.uniform),bd(P,Me),ne.needsLights=(function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||it.isShaderMaterial&&it.lights===!0})(P),ne.lightsStateVersion=ye,ne.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=De,ne.uniformsList=null,De}function xd(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=sr.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function bd(P,X){let Y=oe.get(P);Y.outputColorSpace=X.outputColorSpace,Y.batching=X.batching,Y.batchingColor=X.batchingColor,Y.instancing=X.instancing,Y.instancingColor=X.instancingColor,Y.instancingMorph=X.instancingMorph,Y.skinning=X.skinning,Y.morphTargets=X.morphTargets,Y.morphNormals=X.morphNormals,Y.morphColors=X.morphColors,Y.morphTargetsCount=X.morphTargetsCount,Y.numClippingPlanes=X.numClippingPlanes,Y.numIntersection=X.numClipIntersection,Y.vertexAlphas=X.vertexAlphas,Y.vertexTangents=X.vertexTangents,Y.toneMapping=X.toneMapping}ns.setAnimationLoop((function(P){Gl&&Gl(P)})),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(P){Gl=P,Wt.setAnimationLoop(P),P===null?ns.stop():ns.start()},Wt.addEventListener("sessionstart",pd),Wt.addEventListener("sessionend",md),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(X),X=Wt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,S),g=ct.get(P,b.length),g.init(X),b.push(g),H.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),de.setFromProjectionMatrix(H),L=this.localClippingEnabled,ge=St.init(this.clippingPlanes,L),y=tt.get(P,m.length),y.init(),m.push(y),Wt.enabled===!0&&Wt.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Vl(he,X,-1/0,v.sortObjects)}Vl(P,X,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(J,le),T=Wt.enabled===!1||Wt.isPresenting===!1||Wt.hasDepthSensing()===!1,T&&Ze.addToRenderList(y,P),this.info.render.frame++,ge===!0&&St.beginShadows();let Y=g.state.shadowsArray;Se.render(Y,P,X),ge===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=y.opaque,q=y.transmissive;if(g.setupLights(),X.isArrayCamera){let he=X.cameras;if(q.length>0)for(let ye=0,Me=he.length;ye<Me;ye++)vd(ne,q,P,he[ye]);T&&Ze.render(P);for(let ye=0,Me=he.length;ye<Me;ye++){let Ae=he[ye];gd(y,P,Ae,Ae.viewport)}}else q.length>0&&vd(ne,q,P,X),T&&Ze.render(P),gd(y,P,X);S!==null&&(te.updateMultisampleRenderTarget(S),te.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(v,P,X),cn.resetDefaultState(),C=-1,I=null,b.pop(),b.length>0?(g=b[b.length-1],ge===!0&&St.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,m.pop(),y=m.length>0?m[m.length-1]:null},this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,X,Y){oe.get(P.texture).__webglTexture=X,oe.get(P.depthTexture).__webglTexture=Y;let ne=oe.get(P);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=Y===void 0,ne.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){let Y=oe.get(P);Y.__webglFramebuffer=X,Y.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,Y=0){S=P,_=X,M=Y;let ne=!0,q=null,he=!1,ye=!1;if(P){let Me=oe.get(P);if(Me.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(G.FRAMEBUFFER,null),ne=!1;else if(Me.__webglFramebuffer===void 0)te.setupRenderTarget(P);else if(Me.__hasExternalTextures)te.rebindTextures(P,oe.get(P.texture).__webglTexture,oe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let De=P.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&oe.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(P)}}let Ae=P.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let ke=oe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(q=Array.isArray(ke[X])?ke[X][Y]:ke[X],he=!0):q=P.samples>0&&te.useMultisampledRTT(P)===!1?oe.get(P).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[Y]:ke,U.copy(P.viewport),O.copy(P.scissor),E=P.scissorTest}else U.copy(ue).multiplyScalar($).floor(),O.copy(Z).multiplyScalar($).floor(),E=ie;if(V.bindFramebuffer(G.FRAMEBUFFER,q)&&ne&&V.drawBuffers(P,q),V.viewport(U),V.scissor(O),V.setScissorTest(E),he){let Me=oe.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Me.__webglTexture,Y)}else if(ye){let Me=oe.get(P.texture),Ae=X||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Me.__webglTexture,Y||0,Ae)}C=-1},this.readRenderTargetPixels=function(P,X,Y,ne,q,he,ye){if(!P||!P.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){V.bindFramebuffer(G.FRAMEBUFFER,Me);try{let Ae=P.texture,ke=Ae.format,De=Ae.type;if(!Q.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=P.width-ne&&Y>=0&&Y<=P.height-q&&G.readPixels(X,Y,ne,q,xi.convert(ke),xi.convert(De),he)}finally{let Ae=S!==null?oe.get(S).__webglFramebuffer:null;V.bindFramebuffer(G.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(P,X,Y,ne,q,he,ye){if(!P||!P.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){let Ae=P.texture,ke=Ae.format,De=Ae.type;if(!Q.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-ne&&Y>=0&&Y<=P.height-q){V.bindFramebuffer(G.FRAMEBUFFER,Me);let Ie=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ie),G.bufferData(G.PIXEL_PACK_BUFFER,he.byteLength,G.STREAM_READ),G.readPixels(X,Y,ne,q,xi.convert(ke),xi.convert(De),0);let it=S!==null?oe.get(S).__webglFramebuffer:null;V.bindFramebuffer(G.FRAMEBUFFER,it);let Dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await(function(wt,Xt,vt){return new Promise((function(nt,Et){setTimeout((function Yt(){switch(wt.clientWaitSync(Xt,wt.SYNC_FLUSH_COMMANDS_BIT,0)){case wt.WAIT_FAILED:Et();break;case wt.TIMEOUT_EXPIRED:setTimeout(Yt,vt);break;default:nt()}}),vt)}))})(G,Dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ie),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,he),G.deleteBuffer(Ie),G.deleteSync(Dt),he}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,Y=0){P.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);let ne=Math.pow(2,-Y),q=Math.floor(P.image.width*ne),he=Math.floor(P.image.height*ne),ye=X!==null?X.x:0,Me=X!==null?X.y:0;te.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,ye,Me,q,he),V.unbindTexture()},this.copyTextureToTexture=function(P,X,Y=null,ne=null,q=0){let he,ye,Me,Ae,ke,De;P.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,P=arguments[1],X=arguments[2],q=arguments[3]||0,Y=null),Y!==null?(he=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Me=Y.min.x,Ae=Y.min.y):(he=P.image.width,ye=P.image.height,Me=0,Ae=0),ne!==null?(ke=ne.x,De=ne.y):(ke=0,De=0);let Ie=xi.convert(X.format),it=xi.convert(X.type);te.setTexture2D(X,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Dt=G.getParameter(G.UNPACK_ROW_LENGTH),wt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Xt=G.getParameter(G.UNPACK_SKIP_PIXELS),vt=G.getParameter(G.UNPACK_SKIP_ROWS),nt=G.getParameter(G.UNPACK_SKIP_IMAGES),Et=P.isCompressedTexture?P.mipmaps[q]:P.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Me),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ae),P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,q,ke,De,he,ye,Ie,it,Et.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,q,ke,De,Et.width,Et.height,Ie,Et.data):G.texSubImage2D(G.TEXTURE_2D,q,ke,De,he,ye,Ie,it,Et),G.pixelStorei(G.UNPACK_ROW_LENGTH,Dt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Xt),G.pixelStorei(G.UNPACK_SKIP_ROWS,vt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,nt),q===0&&X.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),V.unbindTexture()},this.copyTextureToTexture3D=function(P,X,Y=null,ne=null,q=0){let he,ye,Me,Ae,ke,De,Ie,it,Dt;P.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,ne=arguments[1]||null,P=arguments[2],X=arguments[3],q=arguments[4]||0);let wt=P.isCompressedTexture?P.mipmaps[q]:P.image;Y!==null?(he=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Me=Y.max.z-Y.min.z,Ae=Y.min.x,ke=Y.min.y,De=Y.min.z):(he=wt.width,ye=wt.height,Me=wt.depth,Ae=0,ke=0,De=0),ne!==null?(Ie=ne.x,it=ne.y,Dt=ne.z):(Ie=0,it=0,Dt=0);let Xt=xi.convert(X.format),vt=xi.convert(X.type),nt;if(X.isData3DTexture)te.setTexture3D(X,0),nt=G.TEXTURE_3D;else{if(!X.isDataArrayTexture&&!X.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");te.setTexture2DArray(X,0),nt=G.TEXTURE_2D_ARRAY}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Et=G.getParameter(G.UNPACK_ROW_LENGTH),Yt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ve=G.getParameter(G.UNPACK_SKIP_PIXELS),Ne=G.getParameter(G.UNPACK_SKIP_ROWS),Ii=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ae),G.pixelStorei(G.UNPACK_SKIP_ROWS,ke),G.pixelStorei(G.UNPACK_SKIP_IMAGES,De),P.isDataTexture||P.isData3DTexture?G.texSubImage3D(nt,q,Ie,it,Dt,he,ye,Me,Xt,vt,wt.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(nt,q,Ie,it,Dt,he,ye,Me,Xt,wt.data):G.texSubImage3D(nt,q,Ie,it,Dt,he,ye,Me,Xt,vt,wt),G.pixelStorei(G.UNPACK_ROW_LENGTH,Et),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Yt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ve),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ne),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ii),q===0&&X.generateMipmaps&&G.generateMipmap(nt),V.unbindTexture()},this.initRenderTarget=function(P){oe.get(P).__webglFramebuffer===void 0&&te.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?te.setTextureCube(P,0):P.isData3DTexture?te.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?te.setTexture2DArray(P,0):te.setTexture2D(P,0),V.unbindTexture()},this.resetState=function(){_=0,M=0,S=null,V.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===uu?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===rl?"display-p3":"srgb"}};var Go=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new se(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ah=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ai=new A,Vo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Re(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bs=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,Vr=new A,Ks=new A,$s=new A,Qs=new re,Wr=new re,df=new Te,ro=new A,Xr=new A,ao=new A,v0=new re,_c=new re,y0=new re,pr=class extends Ge{constructor(e=new bs){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Xe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ah(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Vo(i,3,0,!1)),Js.setAttribute("uv",new Vo(i,2,3,!1))}this.geometry=Js,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;oo(ro.set(-.5,-.5,0),$s,a,Ks,s,r),oo(Xr.set(.5,-.5,0),$s,a,Ks,s,r),oo(ao.set(.5,.5,0),$s,a,Ks,s,r),v0.set(0,0),_c.set(1,0),y0.set(1,1);let o=e.ray.intersectTriangle(ro,Xr,ao,!1,Vr);if(o===null&&(oo(Xr.set(-.5,.5,0),$s,a,Ks,s,r),_c.set(0,1),o=e.ray.intersectTriangle(ro,ao,Xr,!1,Vr),o===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:gn.getInterpolation(Vr,ro,Xr,ao,v0,_c,y0,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oo(n,e,t,i,s,r){Qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*Qs.x-s*Qs.y,Wr.y=s*Qs.x+r*Qs.y):Wr.copy(Qs),n.copy(e),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(df)}var dy=new A,fy=new A;var x0=new A,b0=new Ke,_0=new Ke,Jg=new A,M0=new Te,lo=new A,Mc=new li,S0=new Te,Sc=new ys,mr=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ed,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mc.copy(this.boundingSphere),Mc.applyMatrix4(s),e.ray.intersectsSphere(Mc)!==!1&&(S0.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(S0),this.boundingBox!==null&&Sc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===su?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;b0.fromBufferAttribute(s.attributes.skinIndex,e),_0.fromBufferAttribute(s.attributes.skinWeight,e),x0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=_0.getComponent(r);if(a!==0){let o=b0.getComponent(r);M0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Jg.copy(x0).applyMatrix4(M0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ci=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ci=class extends fi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},w0=new Te,Kg=new Te,gr=class n{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Te;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Kg;w0.multiplyMatrices(o,t[r]),w0.toArray(i,16*r)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ci(t,e,e,ti,Si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ci),this.bones.push(a),this.boneInverses.push(new Te().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ct=class extends Re{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Te,E0=new Te,co=[],T0=new Zt,$g=new Te,jr=new We,qr=new li,Rt=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ct(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),T0.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(T0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),qr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),E0.multiplyMatrices(i,er),jr.matrixWorld=E0,jr.raycast(e,co);for(let a=0,o=co.length;a<o;a++){let l=co[a];l.instanceId=r,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ct(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(s*this.count),s,this.count,lu,Si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function Qg(n,e){return n.z-e.z}function e1(n,e){return e.z-n.z}var Rh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i){let s=this.pool,r=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t,a.index=i}reset(){this.list.length=0,this.index=0}},kn=new Te,wc=new Te,t1=new Te,i1=new se(1,1,1),A0=new Te,Ec=new dr,ho=new Zt,ds=new li,Yr=new A,R0=new A,n1=new A,Tc=new Rh,Qt=new We,uo=[];function s1(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}var Wo=class extends We{get maxInstanceCount(){return this._maxInstanceCount}constructor(e,t,i=2*t,s){super(new Xe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawInfo=[],this._availableInstanceIds=[],this._drawRanges=[],this._reservedRanges=[],this._bounds=[],this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(4*this._maxInstanceCount);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Ci(t,e,e,ti,Si);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Ci(t,e,e,sl,Hn);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Ci(t,e,e,ti,Si);i.colorSpace=rt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(i*l),u=new Re(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Re(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.boundingBox,t=this._drawInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,kn),this.getBoundingBoxAt(r,ho).applyMatrix4(kn),e.union(ho)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.boundingSphere,t=this._drawInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,kn),this.getBoundingSphereAt(r,ds).applyMatrix4(kn),e.union(ds)}}addInstance(e){if(this._drawInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=this._availableInstanceIds.pop(),this._drawInfo[i]=t):(i=this._drawInfo.length,this._drawInfo.push(t));let s=this._matricesTexture,r=s.image.data;t1.toArray(r,16*i),s.needsUpdate=!0;let a=this._colorsTexture;return a&&(i1.toArray(a.image.data,4*i),a.needsUpdate=!0),i}addGeometry(e,t=-1,i=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");let s={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},r=null,a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=a[a.length-1]),s.vertexCount=t===-1?e.getAttribute("position").count:t,s.vertexStart=r===null?0:r.vertexStart+r.vertexCount;let c=e.getIndex(),h=c!==null;if(h&&(s.indexCount=i===-1?c.count:i,s.indexStart=r===null?0:r.indexStart+r.indexCount),s.indexStart!==-1&&s.indexStart+s.indexCount>this._maxIndexCount||s.vertexStart+s.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._geometryCount;return this._geometryCount++,a.push(s),o.push({start:h?s.indexStart:s.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new Zt,sphereInitialized:!1,sphere:new li}),this.setGeometryAt(u,e),u}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),o=this._reservedRanges[e];if(s&&a.count>o.indexCount||t.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.vertexCount;for(let f in i.attributes){let p=t.getAttribute(f),y=i.getAttribute(f);s1(p,y,l);let g=p.itemSize;for(let m=p.count,b=c;m<b;m++){let v=l+m;for(let x=0;x<g;x++)y.setComponent(v,x,0)}y.needsUpdate=!0,y.addUpdateRange(l*g,c*g)}if(s){let f=o.indexStart;for(let p=0;p<a.count;p++)r.setX(f+p,l+a.getX(p));for(let p=a.count,y=o.indexCount;p<y;p++)r.setX(f+p,l);r.needsUpdate=!0,r.addUpdateRange(f,o.indexCount)}let h=this._bounds[e];t.boundingBox!==null?(h.box.copy(t.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,t.boundingSphere!==null?(h.sphere.copy(t.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[e],d=t.getAttribute("position");return u.count=s?a.count:d.count,this._visibilityChanged=!0,e}deleteInstance(e){let t=this._drawInfo;return e>=t.length||t[e].active===!1||(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0),this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this._bounds[e],s=i.box,r=this.geometry;if(i.boxInitialized===!1){s.makeEmpty();let a=r.index,o=r.attributes.position,l=this._drawRanges[e];for(let c=l.start,h=l.start+l.count;c<h;c++){let u=c;a&&(u=a.getX(u)),s.expandByPoint(Yr.fromBufferAttribute(o,u))}i.boxInitialized=!0}return t.copy(s),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this._bounds[e],s=i.sphere,r=this.geometry;if(i.sphereInitialized===!1){s.makeEmpty(),this.getBoundingBoxAt(e,ho),ho.getCenter(s.center);let a=r.index,o=r.attributes.position,l=this._drawRanges[e],c=0;for(let h=l.start,u=l.start+l.count;h<u;h++){let d=h;a&&(d=a.getX(d)),Yr.fromBufferAttribute(o,d),c=Math.max(c,s.center.distanceToSquared(Yr))}s.radius=Math.sqrt(c),i.sphereInitialized=!0}return t.copy(s),t}setMatrixAt(e,t){let i=this._drawInfo,s=this._matricesTexture,r=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1||(t.toArray(r,16*e),s.needsUpdate=!0),this}getMatrixAt(e,t){let i=this._drawInfo,s=this._matricesTexture.image.data;return e>=i.length||i[e].active===!1?null:t.fromArray(s,16*e)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let i=this._colorsTexture,s=this._colorsTexture.image.data,r=this._drawInfo;return e>=r.length||r[e].active===!1||(t.toArray(s,4*e),i.needsUpdate=!0),this}getColorAt(e,t){let i=this._colorsTexture.image.data,s=this._drawInfo;return e>=s.length||s[e].active===!1?null:t.fromArray(i,4*e)}setVisibleAt(e,t){let i=this._drawInfo;return e>=i.length||i[e].active===!1||i[e].visible===t||(i[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){let t=this._drawInfo;return!(e>=t.length||t[e].active===!1)&&t[e].visible}setGeometryIdAt(e,t){let i=this._drawInfo;return e>=i.length||i[e].active===!1||t<0||t>=this._geometryCount?null:(i[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._drawInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let i=this._drawRanges[e];return t.start=i.start,t.count=i.count,t}raycast(e,t){let i=this._drawInfo,s=this._drawRanges,r=this.matrixWorld,a=this.geometry;Qt.material=this.material,Qt.geometry.index=a.index,Qt.geometry.attributes=a.attributes,Qt.geometry.boundingBox===null&&(Qt.geometry.boundingBox=new Zt),Qt.geometry.boundingSphere===null&&(Qt.geometry.boundingSphere=new li);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let c=i[o].geometryIndex,h=s[c];Qt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Qt.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Qt.geometry.boundingBox),this.getBoundingSphereAt(c,Qt.geometry.boundingSphere),Qt.raycast(e,uo);for(let u=0,d=uo.length;u<d;u++){let f=uo[u];f.object=this,f.batchId=o,t.push(f)}uo.length=0}Qt.material=null,Qt.geometry.index=null,Qt.geometry.attributes={},Qt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map((t=>({...t}))),this._reservedRanges=e._reservedRanges.map((t=>({...t}))),this._drawInfo=e._drawInfo.map((t=>({...t}))),this._bounds=e._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,i,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=s.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._drawInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,d=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;d&&(A0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Ec.setFromProjectionMatrix(A0,e.coordinateSystem));let y=0;if(this.sortObjects){wc.copy(this.matrixWorld).invert(),Yr.setFromMatrixPosition(i.matrixWorld).applyMatrix4(wc),R0.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(wc);for(let b=0,v=l.length;b<v;b++)if(l[b].visible&&l[b].active){let x=l[b].geometryIndex;this.getMatrixAt(b,kn),this.getBoundingSphereAt(x,ds).applyMatrix4(kn);let _=!1;if(d&&(_=!Ec.intersectsSphere(ds)),!_){let M=n1.subVectors(ds.center,Yr).dot(R0);Tc.push(u[x],M,b)}}let g=Tc.list,m=this.customSort;m===null?g.sort(r.transparent?e1:Qg):m.call(this,g,i);for(let b=0,v=g.length;b<v;b++){let x=g[b];c[y]=x.start*o,h[y]=x.count,p[y]=x.index,y++}Tc.reset()}else for(let g=0,m=l.length;g<m;g++)if(l[g].visible&&l[g].active){let b=l[g].geometryIndex,v=!1;if(d&&(this.getMatrixAt(g,kn),this.getBoundingSphereAt(b,ds).applyMatrix4(kn),v=!Ec.intersectsSphere(ds)),!v){let x=u[b];c[y]=x.start*o,h[y]=x.count,p[y]=g,y++}}f.needsUpdate=!0,this._multiDrawCount=y,this._visibilityChanged=!1}onBeforeShadow(e,t,i,s,r,a){this.onBeforeRender(e,null,s,r,a)}};var py=new A,my=new A,gy=new Te,vy=new ys,yy=new li,xy=new A,by=new A;var _y=new A,My=new A;var Ch=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},C0=new Te,Ph=new ys,fo=new li,po=new A,Xo=class extends Ge{constructor(e=new Xe,t=new Ch){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;C0.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(C0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let f=c.getX(u);po.fromBufferAttribute(h,f),P0(po,f,l,s,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)po.fromBufferAttribute(h,u),P0(po,u,l,s,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function P0(n,e,t,i,s,r,a){let o=Ph.distanceSqToPoint(n);if(o<t){let l=new A;Ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends fi{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,i[s]===a)return s/(r-1);let h=i[s];return(s+(a-h)/(i[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,s=[],r=[],a=[],o=new A,l=new Te;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(zt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oa=class extends pi{constructor(e=0,t=0,i=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ih=class extends oa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r;return n+e*r+t*a+i*(a*r)}}}var mo=new A,Ac=new fu,Rc=new fu,Cc=new fu,Gi=class extends pi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),o=mo);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(l),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Ac.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,y,g),Rc.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,y,g),Cc.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,y,g)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Rc.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Cc.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Ac.calc(h),Rc.calc(h),Cc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I0(n,e,t,i,s){let r=.5*(i-e),a=.5*(s-t),o=n*n;return(2*t-2*i+r+a)*(n*o)+(-3*t+3*i-2*r-a)*o+r*n+t}function $r(n,e,t,i){return(function(s,r){let a=1-s;return a*a*r})(n,e)+(function(s,r){return 2*(1-s)*s*r})(n,t)+(function(s,r){return s*s*r})(n,i)}function Qr(n,e,t,i,s){return(function(r,a){let o=1-r;return o*o*o*a})(n,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(n,t)+(function(r,a){return 3*(1-r)*r*r*a})(n,i)+(function(r,a){return r*r*r*a})(n,s)}var jo=class extends pi{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lh=class extends pi{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y),Qr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends pi{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dh=class extends pi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends pi{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends pi{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(I0(o,l.x,c.x,h.x,u.x),I0(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Ko=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:Gi,CubicBezierCurve:jo,CubicBezierCurve3:Lh,EllipseCurve:oa,LineCurve:qo,LineCurve3:Dh,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Zo,SplineCurve:Jo}),Uh=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ko[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ko[s.type]().fromJSON(s))}return this}},la=class extends Uh{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new qo(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Yo(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new jo(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Jo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new oa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class n extends Xe{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=zt(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,d=new re,f=new A,p=new A,y=new A,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let b=0;b<=t;b++){let v=i+b*h*s,x=Math.sin(v),_=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*_,a.push(u.x,u.y,u.z),d.x=b/t,d.y=M/(e.length-1),o.push(d.x,d.y);let S=l[3*M+0]*x,C=l[3*M+1],I=l[3*M+0]*_;c.push(S,C,I)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let x=v+b*e.length,_=x,M=x+e.length,S=x+e.length+1,C=x+1;r.push(_,M,C),r.push(S,C,M)}this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},kh=class n extends Vi{constructor(e=1,t=1,i=4,s=8){let r=new la;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Nh=class n extends Xe{constructor(e=1,t=32,i=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},je=class n extends Xe{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=i/2,m=0;function b(v){let x=p,_=new re,M=new A,S=0,C=v===!0?e:t,I=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*I,0),d.push(0,I,0),f.push(.5,.5),p++;let U=p;for(let O=0;O<=s;O++){let E=O/s*l+o,k=Math.cos(E),R=Math.sin(E);M.x=C*R,M.y=g*I,M.z=C*k,u.push(M.x,M.y,M.z),d.push(0,I,0),_.x=.5*k+.5,_.y=.5*R*I+.5,f.push(_.x,_.y),p++}for(let O=0;O<s;O++){let E=x+O,k=U+O;v===!0?h.push(k,k+1,E):h.push(k+1,k,E),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new A,x=new A,_=0,M=(t-e)/i;for(let S=0;S<=r;S++){let C=[],I=S/r,U=I*(t-e)+e;for(let O=0;O<=s;O++){let E=O/s,k=E*l+o,R=Math.sin(k),B=Math.cos(k);x.x=U*R,x.y=-I*i+g,x.z=U*B,u.push(x.x,x.y,x.z),v.set(R,M,B).normalize(),d.push(v.x,v.y,v.z),f.push(E,1-I),C.push(p++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let I=y[C][S],U=y[C+1][S],O=y[C+1][S+1],E=y[C][S+1];e>0&&(h.push(I,U,E),_+=3),t>0&&(h.push(U,O,E),_+=3)}c.addGroup(m,_,0),m+=_})(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class n extends je{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class n extends Xe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];function o(d,f,p,y){let g=y+1,m=[];for(let b=0;b<=g;b++){m[b]=[];let v=d.clone().lerp(p,b/g),x=f.clone().lerp(p,b/g),_=g-b;for(let M=0;M<=_;M++)m[b][M]=M===0&&b===g?v:v.clone().lerp(x,M/_)}for(let b=0;b<g;b++)for(let v=0;v<2*(g-b)-1;v++){let x=Math.floor(v/2);v%2==0?(l(m[b][x+1]),l(m[b+1][x]),l(m[b][x])):(l(m[b][x+1]),l(m[b+1][x+1]),l(m[b+1][x]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function h(d,f,p,y){y<0&&d.x===1&&(a[f]=d.x-1),p.x===0&&p.z===0&&(a[f]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new A,p=new A,y=new A;for(let g=0;g<t.length;g+=3)c(t[g+0],f),c(t[g+1],p),c(t[g+2],y),o(f,p,y,d)})(s),(function(d){let f=new A;for(let p=0;p<r.length;p+=3)f.x=r[p+0],f.y=r[p+1],f.z=r[p+2],f.normalize().multiplyScalar(d),r[p+0]=f.x,r[p+1]=f.y,r[p+2]=f.z})(i),(function(){let d=new A;for(let p=0;p<r.length;p+=3){d.x=r[p+0],d.y=r[p+1],d.z=r[p+2];let y=u(d)/2/Math.PI+.5,g=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(y,1-g)}var f;(function(){let p=new A,y=new A,g=new A,m=new A,b=new re,v=new re,x=new re;for(let _=0,M=0;_<r.length;_+=9,M+=6){p.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),g.set(r[_+6],r[_+7],r[_+8]),b.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),m.copy(p).add(y).add(g).divideScalar(3);let S=u(m);h(b,M+0,p,S),h(v,M+2,y,S),h(x,M+4,g,S)}})(),(function(){for(let p=0;p<a.length;p+=6){let y=a[p+0],g=a[p+2],m=a[p+4],b=Math.max(y,g,m),v=Math.min(y,g,m);b>.9&&v<.1&&(y<.2&&(a[p+0]+=1),g<.2&&(a[p+2]+=1),m<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Oh=class n extends _s{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},go=new A,vo=new A,Pc=new A,yo=new gn,Bh=class extends Xe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ir*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:y,b:g,c:m}=yo;if(y.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),yo.getNormal(Pc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let b=0;b<3;b++){let v=(b+1)%3,x=u[b],_=u[v],M=yo[h[b]],S=yo[h[v]],C=`${x}_${_}`,I=`${_}_${x}`;I in d&&d[I]?(Pc.dot(d[I].normal)<=r&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),d[I]=null):C in d||(d[C]={index0:c[b],index1:c[v],normal:Pc.clone()})}}for(let p in d)if(d[p]){let{index0:y,index1:g}=d[p];go.fromBufferAttribute(o,y),vo.fromBufferAttribute(o,g),f.push(go.x,go.y,go.z),f.push(vo.x,vo.y,vo.z)}this.setAttribute("position",new we(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mi=class extends la{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new la().fromJSON(s))}return this}},r1=function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=L0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=(function(p,y,g,m){let b=[],v,x,_,M,S;for(v=0,x=y.length;v<x;v++)_=y[v]*m,M=v<x-1?y[v+1]*m:p.length,S=L0(p,_,M,m,!1),S===S.next&&(S.steiner=!0),b.push(f1(S));for(b.sort(h1),v=0;v<b.length;v++)g=u1(b[v],g);return g})(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let p=t;p<s;p+=t)u=n[p],d=n[p+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return ca(r,a,t,o,l,f,0),a};function L0(n,e,t,i,s){let r,a;if(s===(function(o,l,c,h){let u=0;for(let d=l,f=c-h;d<c;d+=h)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(n,e,t,i)>0)for(r=e;r<t;r+=i)a=D0(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=D0(r,n[r],n[r+1],a);return a&&ol(a,a.next)&&(ua(a),a=a.next),a}function Ms(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!ol(i,i.next)&&At(i.prev,i,i.next)!==0)i=i.next;else{if(ua(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ca(n,e,t,i,s,r,a){if(!n)return;!a&&r&&(function(h,u,d,f){let p=h;do p.z===0&&(p.z=Fh(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==h);p.prevZ.nextZ=null,p.prevZ=null,(function(y){let g,m,b,v,x,_,M,S,C=1;do{for(m=y,y=null,x=null,_=0;m;){for(_++,b=m,M=0,g=0;g<C&&(M++,b=b.nextZ,b);g++);for(S=C;M>0||S>0&&b;)M!==0&&(S===0||!b||m.z<=b.z)?(v=m,m=m.nextZ,M--):(v=b,b=b.nextZ,S--),x?x.nextZ=v:y=v,v.prevZ=x,x=v;m=b}x.nextZ=null,C*=2}while(_>1)})(p)})(n,i,s,r);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,r?o1(n,i,s,r):a1(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),ua(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?ca(n=l1(Ms(n),e,t),e,t,i,s,r,2):a===2&&c1(n,e,t,i,s,r):ca(Ms(n),e,t,i,s,r,1);break}}function a1(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&tr(s,o,r,l,a,c,p.x,p.y)&&At(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o1(n,e,t,i){let s=n.prev,r=n,a=n.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,y=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,m=Fh(f,p,e,t,i),b=Fh(y,g,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&tr(o,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&tr(o,h,l,u,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&tr(o,h,l,u,c,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&tr(o,h,l,u,c,d,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function l1(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ol(s,r)&&ff(s,i,i.next,r)&&ha(s,r)&&ha(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ua(i),ua(i.next),i=n=r),i=i.next}while(i!==n);return Ms(i)}function c1(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&p1(a,o)){let l=pf(a,o);return a=Ms(a,a.next),l=Ms(l,l.next),ca(a,e,t,i,s,r,0),void ca(l,e,t,i,s,r,0)}o=o.next}a=a.next}while(a!==n)}function h1(n,e){return n.x-e.x}function u1(n,e){let t=(function(s,r){let a,o=r,l=-1/0,c=s.x,h=s.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let g=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(g<=c&&g>l&&(l=g,a=o.x<o.next.x?o:o.next,g===c))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,f=a.y,p,y=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&tr(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(p=Math.abs(h-o.y)/(c-o.x),ha(o,s)&&(p<y||p===y&&(o.x>a.x||o.x===a.x&&d1(a,o)))&&(a=o,y=p)),o=o.next;while(o!==u);return a})(n,e);if(!t)return e;let i=pf(t,n);return Ms(i,i.next),Ms(t,t.next)}function d1(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function Fh(n,e,t,i,s){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*s|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function f1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function p1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&ff(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1})(n,e)&&(ha(n,e)&&ha(e,n)&&(function(t,i){let s=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do s.y>o!=s.next.y>o&&s.next.y!==s.y&&a<(s.next.x-s.x)*(o-s.y)/(s.next.y-s.y)+s.x&&(r=!r),s=s.next;while(s!==t);return r})(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||ol(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ol(n,e){return n.x===e.x&&n.y===e.y}function ff(n,e,t,i){let s=bo(At(n,e,t)),r=bo(At(n,e,i)),a=bo(At(t,i,n)),o=bo(At(t,i,e));return s!==r&&a!==o||!(s!==0||!xo(n,t,e))||!(r!==0||!xo(n,i,e))||!(a!==0||!xo(t,n,i))||!(o!==0||!xo(t,e,i))}function xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bo(n){return n>0?1:n<0?-1:0}function ha(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function pf(n,e){let t=new zh(n.i,n.x,n.y),i=new zh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function D0(n,e,t,i){let s=new zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Fn=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];U0(e),k0(i,e);let a=e.length;t.forEach(U0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,k0(i,t[l]);let o=r1(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function U0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function k0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xi=class n extends Xe{constructor(e=new mi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:m1,v,x,_,M,S,C=!1;m&&(v=m.getSpacedPoints(h),C=!0,d=!1,x=m.computeFrenetFrames(h,!1),_=new A,M=new A,S=new A),d||(g=0,f=0,p=0,y=0);let I=o.extractPoints(c),U=I.shape,O=I.holes;if(!Fn.isClockWise(U)){U=U.reverse();for(let D=0,N=O.length;D<N;D++){let T=O[D];Fn.isClockWise(T)&&(O[D]=T.reverse())}}let E=Fn.triangulateShape(U,O),k=U;for(let D=0,N=O.length;D<N;D++){let T=O[D];U=U.concat(T)}function R(D,N,T){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(N,T)}let B=U.length,j=E.length;function $(D,N,T){let z,F,Q,V=D.x-N.x,ee=D.y-N.y,oe=T.x-D.x,te=T.y-D.y,ve=V*V+ee*ee,be=V*te-ee*oe;if(Math.abs(be)>Number.EPSILON){let _e=Math.sqrt(ve),Ue=Math.sqrt(oe*oe+te*te),Ye=N.x-ee/_e,qe=N.y+V/_e,Ee=((T.x-te/Ue-Ye)*te-(T.y+oe/Ue-qe)*oe)/(V*te-ee*oe);z=Ye+V*Ee-D.x,F=qe+ee*Ee-D.y;let tt=z*z+F*F;if(tt<=2)return new re(z,F);Q=Math.sqrt(tt/2)}else{let _e=!1;V>Number.EPSILON?oe>Number.EPSILON&&(_e=!0):V<-Number.EPSILON?oe<-Number.EPSILON&&(_e=!0):Math.sign(ee)===Math.sign(te)&&(_e=!0),_e?(z=-ee,F=V,Q=Math.sqrt(ve)):(z=V,F=ee,Q=Math.sqrt(ve/2))}return new re(z/Q,F/Q)}let J=[];for(let D=0,N=k.length,T=N-1,z=D+1;D<N;D++,T++,z++)T===N&&(T=0),z===N&&(z=0),J[D]=$(k[D],k[T],k[z]);let le=[],ue,Z=J.concat();for(let D=0,N=O.length;D<N;D++){let T=O[D];ue=[];for(let z=0,F=T.length,Q=F-1,V=z+1;z<F;z++,Q++,V++)Q===F&&(Q=0),V===F&&(V=0),ue[z]=$(T[z],T[Q],T[V]);le.push(ue),Z=Z.concat(ue)}for(let D=0;D<g;D++){let N=D/g,T=f*Math.cos(N*Math.PI/2),z=p*Math.sin(N*Math.PI/2)+y;for(let F=0,Q=k.length;F<Q;F++){let V=R(k[F],J[F],z);ge(V.x,V.y,-T)}for(let F=0,Q=O.length;F<Q;F++){let V=O[F];ue=le[F];for(let ee=0,oe=V.length;ee<oe;ee++){let te=R(V[ee],ue[ee],z);ge(te.x,te.y,-T)}}}let ie=p+y;for(let D=0;D<B;D++){let N=d?R(U[D],Z[D],ie):U[D];C?(M.copy(x.normals[0]).multiplyScalar(N.x),_.copy(x.binormals[0]).multiplyScalar(N.y),S.copy(v[0]).add(M).add(_),ge(S.x,S.y,S.z)):ge(N.x,N.y,0)}for(let D=1;D<=h;D++)for(let N=0;N<B;N++){let T=d?R(U[N],Z[N],ie):U[N];C?(M.copy(x.normals[D]).multiplyScalar(T.x),_.copy(x.binormals[D]).multiplyScalar(T.y),S.copy(v[D]).add(M).add(_),ge(S.x,S.y,S.z)):ge(T.x,T.y,u/h*D)}for(let D=g-1;D>=0;D--){let N=D/g,T=f*Math.cos(N*Math.PI/2),z=p*Math.sin(N*Math.PI/2)+y;for(let F=0,Q=k.length;F<Q;F++){let V=R(k[F],J[F],z);ge(V.x,V.y,u+T)}for(let F=0,Q=O.length;F<Q;F++){let V=O[F];ue=le[F];for(let ee=0,oe=V.length;ee<oe;ee++){let te=R(V[ee],ue[ee],z);C?ge(te.x,te.y+v[h-1].y,v[h-1].x+T):ge(te.x,te.y,u+T)}}}function de(D,N){let T=D.length;for(;--T>=0;){let z=T,F=T-1;F<0&&(F=D.length-1);for(let Q=0,V=h+2*g;Q<V;Q++){let ee=B*Q,oe=B*(Q+1);w(N+z+ee,N+F+ee,N+F+oe,N+z+oe)}}}function ge(D,N,T){l.push(D),l.push(N),l.push(T)}function L(D,N,T){H(D),H(N),H(T);let z=s.length/3,F=b.generateTopUV(i,s,z-3,z-2,z-1);W(F[0]),W(F[1]),W(F[2])}function w(D,N,T,z){H(D),H(N),H(z),H(N),H(T),H(z);let F=s.length/3,Q=b.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);W(Q[0]),W(Q[1]),W(Q[3]),W(Q[1]),W(Q[2]),W(Q[3])}function H(D){s.push(l[3*D+0]),s.push(l[3*D+1]),s.push(l[3*D+2])}function W(D){r.push(D.x),r.push(D.y)}(function(){let D=s.length/3;if(d){let N=0,T=B*N;for(let z=0;z<j;z++){let F=E[z];L(F[2]+T,F[1]+T,F[0]+T)}N=h+2*g,T=B*N;for(let z=0;z<j;z++){let F=E[z];L(F[0]+T,F[1]+T,F[2]+T)}}else{for(let N=0;N<j;N++){let T=E[N];L(T[2],T[1],T[0])}for(let N=0;N<j;N++){let T=E[N];L(T[0]+B*h,T[1]+B*h,T[2]+B*h)}}i.addGroup(D,s.length/3-D,0)})(),(function(){let D=s.length/3,N=0;de(k,N),N+=k.length;for(let T=0,z=O.length;T<z;T++){let F=O[T];de(F,N),N+=F.length}i.addGroup(D,s.length/3-D,1)})()}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,s){if(s.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];s.shapes.push(o.uuid)}else s.shapes.push(t.uuid);return s.options=Object.assign({},i),i.extrudePath!==void 0&&(s.options.extrudePath=i.extrudePath.toJSON()),s})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ko[s.type]().fromJSON(s)),new n(i,e.options)}},m1={generateTopUV:function(n,e,t,i,s){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*s],h=e[3*s+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*s],f=e[3*s+1],p=e[3*s+2],y=e[3*r],g=e[3*r+1],m=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-p),new re(y,1-m)]:[new re(o,1-l),new re(h,1-u),new re(f,1-p),new re(g,1-m)]}},ii=class n extends _s{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jt=class n extends _s{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ni=class n extends Xe{constructor(e=.5,t=1,i=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(s=Math.max(1,s)),f=new A,p=new re;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let b=m+g,v=b,x=b+i+1,_=b+i+2,M=b+1;o.push(v,x,M),o.push(x,_,M)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},da=class n extends Xe{constructor(e=new mi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Fn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Fn.isClockWise(b)===!0&&(p[g]=b.reverse())}let y=Fn.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,m=y.length;g<m;g++){let b=y[g],v=b[0]+u,x=b[1]+u,_=b[2]+u;i.push(v,x,_),l+=3}}this.setIndex(i),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let s=0,r=t.length;s<r;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}},si=class n extends Xe{constructor(e=1,t=32,i=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,f=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let b=[],v=m/i,x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let M=_/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(M+x,1-v),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let v=h[m][b+1],x=h[m][b],_=h[m+1][b],M=h[m+1][b+1];(m!==0||a>0)&&f.push(v,x,M),(m!==i-1||l<Math.PI)&&f.push(x,_,M)}this.setIndex(f),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hh=class n extends _s{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vt=class n extends Xe{constructor(e=1,t=.4,i=12,s=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,b=(s+1)*f+p;a.push(y,g,b),a.push(g,m,b)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Gh=class n extends Xe{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new A,d=new A,f=new A,p=new A,y=new A,g=new A,m=new A;for(let v=0;v<=i;++v){let x=v/i*r*Math.PI*2;b(x,r,a,e,f),b(x+.01,r,a,e,p),g.subVectors(p,f),m.addVectors(p,f),y.crossVectors(g,m),m.crossVectors(y,g),y.normalize(),m.normalize();for(let _=0;_<=s;++_){let M=_/s*Math.PI*2,S=-t*Math.cos(M),C=t*Math.sin(M);u.x=f.x+(S*m.x+C*y.x),u.y=f.y+(S*m.y+C*y.y),u.z=f.z+(S*m.z+C*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(v/i),h.push(_/s)}}for(let v=1;v<=i;v++)for(let x=1;x<=s;x++){let _=(s+1)*(v-1)+(x-1),M=(s+1)*v+(x-1),S=(s+1)*v+x,C=(s+1)*(v-1)+x;o.push(_,M,C),o.push(M,S,C)}function b(v,x,_,M,S){let C=Math.cos(v),I=Math.sin(v),U=_/x*v,O=Math.cos(U);S.x=M*(2+O)*.5*C,S.y=M*(2+O)*I*.5,S.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},wi=class n extends Xe{constructor(e=new Zo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new re,h=new A,u=[],d=[],f=[],p=[];function y(g){h=e.getPointAt(g/t,h);let m=a.normals[g],b=a.binormals[g];for(let v=0;v<=s;v++){let x=v/s*Math.PI*2,_=Math.sin(x),M=-Math.cos(x);l.x=M*m.x+_*b.x,l.y=M*m.y+_*b.y,l.z=M*m.z+_*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)y(g);y(r===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=s;m++)c.x=g/t,c.y=m/s,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=s;m++){let b=(s+1)*(g-1)+(m-1),v=(s+1)*g+(m-1),x=(s+1)*g+m,_=(s+1)*(g-1)+m;p.push(b,v,_),p.push(v,x,_)}})()})(),this.setIndex(p),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vh=class extends Xe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new A,r=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let y=0;y<3;y++){let g=o.getX(f+y),m=o.getX(f+(y+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,m),N0(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),N0(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function N0(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(s)!==!0&&(t.add(i),t.add(s),!0)}var Sy=Object.freeze({__proto__:null,BoxGeometry:ut,CapsuleGeometry:kh,CircleGeometry:Nh,ConeGeometry:Wi,CylinderGeometry:je,DodecahedronGeometry:Oh,EdgesGeometry:Bh,ExtrudeGeometry:Xi,IcosahedronGeometry:ii,LatheGeometry:Vi,OctahedronGeometry:Jt,PlaneGeometry:ot,PolyhedronGeometry:_s,RingGeometry:ni,ShapeGeometry:da,SphereGeometry:si,TetrahedronGeometry:Hh,TorusGeometry:Vt,TorusKnotGeometry:Gh,TubeGeometry:wi,WireframeGeometry:Vh});var st=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function _o(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function g1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];t:{e:{let a;i:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break i}if(e>=r)break t;{let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wh=class extends yr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ad:r=e,o=2*t-i;break;case Rd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ad:a=e,l=2*i-t;break;case Rd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,b=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,v=(-1-f)*g+(1.5+f)*y+.5*p,x=f*g-f*y;for(let _=0;_!==o;++_)r[_]=m*a[h+_]+b*a[c+_]+v*a[l+_]+x*a[u+_];return r}},Xh=class extends yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},jh=class extends yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ro:t=this.InterpolantFactoryMethodDiscrete;break;case uh:t=this.InterpolantFactoryMethodLinear;break;case ql:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&g1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ql,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let f=0;f!==i;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};zi.prototype.TimeBufferType=Float32Array,zi.prototype.ValueBufferType=Float32Array,zi.prototype.DefaultInterpolation=uh;var ms=class extends zi{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool",ms.prototype.ValueBufferType=Array,ms.prototype.DefaultInterpolation=Ro,ms.prototype.InterpolantFactoryMethodLinear=void 0,ms.prototype.InterpolantFactoryMethodSmooth=void 0;var qh=class extends zi{};qh.prototype.ValueTypeName="color";var Yh=class extends zi{};Yh.prototype.ValueTypeName="number";var Zh=class extends yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$o=class extends zi{InterpolantFactoryMethodLinear(e){return new Zh(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName="quaternion",$o.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends zi{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string",gs.prototype.ValueBufferType=Array,gs.prototype.DefaultInterpolation=Ro,gs.prototype.InterpolantFactoryMethodLinear=void 0,gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends zi{};Jh.prototype.ValueTypeName="vector";var Kh=class{constructor(e,t,i){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},v1=new Kh,$h=class{constructor(e){this.manager=e!==void 0?e:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(s,r){i.load(e,s,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$h.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends Ge{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qo=class extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ic=new Te,O0=new A,B0=new A,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;O0.setFromMatrixPosition(e.matrixWorld),t.position.copy(O0),B0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(B0),t.updateMatrixWorld(),Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var F0=new Te,Zr=new A,Lc=new A,Qh=class extends el{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zr),Lc.copy(i.position),Lc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Lc),i.updateMatrixWorld(),s.makeTranslation(-Zr.x,-Zr.y,-Zr.z),F0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F0)}},Ss=class extends fa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},eu=class extends el{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wy=new Te,Ey=new Te,Ty=new Te;var Ay=new A,Ry=new tn,Cy=new A,Py=new A;var Iy=new A,Ly=new tn,Dy=new A,Uy=new A;var pu="\\[\\]\\.:\\/",y1=new RegExp("["+pu+"]","g"),Dc="[^"+pu+"]",x1="[^"+pu.replace("\\.","")+"]",b1=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Dc)+/(WCOD+)?/.source.replace("WCOD",x1)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc)+"$"),_1=["material","materials","bones","map"],bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(e){let t=b1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=class{constructor(n,e,t){let i=t||bt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray],bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var z0=new Te,tl=class{constructor(e,t,i=0,s=1/0){this.ray=new ys(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return z0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(z0),this}intersectObject(e,t=!0,i=[]){return tu(e,this,i,t),i.sort(H0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)tu(e[s],this,i,t);return i.sort(H0),i}};function H0(n,e){return n.distance-e.distance}function tu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)tu(r[a],e,t,!0)}}var Ny=new re;var Oy=new A,By=new A;var Fy=new A;var zy=new A,Hy=new Te,Gy=new Te;var Vy=new A,Wy=new se,Xy=new se;var jy=new A,qy=new A,Yy=new A;var Zy=new A,Jy=new xs;var Ky=new Zt;var $y=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var ga=new A;function Pi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(e),ga[i]=0,ga.normalize();let c=.5*a/(a+o),h=1-ga.angleTo(n)/l;return Math.sign(ga[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Nt=class extends ut{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new A,l=new A,c=new A(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new A,y=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=Pi(p,l,"z","y",r,i),d[m+1]=1-Pi(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[m+0]=1-Pi(p,l,"z","y",r,i),d[m+1]=1-Pi(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[m+0]=1-Pi(p,l,"x","z",r,e),d[m+1]=Pi(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),d[m+0]=1-Pi(p,l,"x","z",r,e),d[m+1]=1-Pi(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),d[m+0]=1-Pi(p,l,"x","y",r,e),d[m+1]=1-Pi(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[m+0]=Pi(p,l,"x","y",r,e),d[m+1]=1-Pi(p,l,"y","x",r,t);break}}};var me=10,K=(me-1)*.5,Be=new URLSearchParams(globalThis.location?.search).get("blockh")==="0.58"?.58:.66,br=16,Fe=1,Xn=2;function fe(n,e,t){return n<e?e:n>t?t:n}function Ei(n,e,t=0){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>13)*1274126177|0,((i^i>>16)>>>0)/4294967295}function _t(n){let e=new Xe,t=0,i=0;for(let l of n){let c=l.attributes.position.count;t+=c,i+=l.index?.count??c}let s=n[0].attributes;for(let l in s){let c=s[l];e.setAttribute(l,new Re(new c.array.constructor(t*c.itemSize),c.itemSize,c.normalized))}let r=t>65535?new Uint32Array(i):new Uint16Array(i),a=0,o=0;for(let l of n){for(let d in s){let f=e.attributes[d];f.array.set(l.attributes[d].array,a*f.itemSize)}let c=l.attributes.position.count,h=l.index?.array,u=h?.length??c;for(let d=0;d<u;d++)r[o++]=a+(h?h[d]:d);a+=c}return e.setIndex(new Re(r,1)),e}function mu(n,e){let{position:t,normal:i,uv:s}=n.attributes;for(let r=0;r<t.count;r+=3){let a=Math.abs(i.getX(r)+i.getX(r+1)+i.getX(r+2)),o=Math.abs(i.getY(r)+i.getY(r+1)+i.getY(r+2)),l=Math.abs(i.getZ(r)+i.getZ(r+1)+i.getZ(r+2)),c=o>=a&&o>=l;for(let h=r;h<r+3;h++){let u=!c&&a>l?t.getZ(h):t.getX(h),d=c?t.getZ(h):t.getY(h);s.setXY(h,u/e,d/e)}}}var{t:rx}=window.DigGame.I18n,mf=Math.PI*2,gu=Math.PI/2,M1=new A(0,1,0);function jn(n){let e=[];return n.traverse(t=>{t.isMesh&&e.push(t)}),e}function S1(n,e){let t=new st({vertexColors:!0,map:n?.map??null,bumpMap:n?.bumpMap??null,bumpScale:n?.bumpScale??1});return t.onBeforeCompile=i=>{i.uniforms.modelDirectLight=e;let s=`varying vec4 vModelSurface;
varying vec3 vModelEmission;
`;i.vertexShader=`attribute vec4 aModelSurface;
attribute vec3 aModelEmission;
`+s+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vModelSurface = aModelSurface;
        vModelEmission = aModelEmission;`),i.fragmentShader=`uniform float modelDirectLight;
`+s+i.fragmentShader.replace("#include <map_fragment>",`
        #ifdef USE_MAP
          diffuseColor *= mix(vec4(1.0), texture2D(map, vMapUv), vModelSurface.z);
        #endif
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor = vModelSurface.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(vModelSurface.y, vModelSurface.w, modelDirectLight);").replace("#include <normal_fragment_maps>",`
        #ifdef USE_BUMPMAP
          vec3 bumpNormal = perturbNormalArb(-vViewPosition, normal, dHdxy_fwd(), faceDirection);
          normal = normalize(mix(normal, bumpNormal, vModelSurface.z));
        #endif
      `).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vModelEmission;")},t}function w1(){let n=new aa({depthPacking:ef});return n.onBeforeCompile=e=>{e.vertexShader=`attribute float aModelCaster;
varying float vModelCaster;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vModelCaster = aModelCaster;`),e.fragmentShader=`varying float vModelCaster;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if (vModelCaster < 0.5) discard;`)},n}function _r(){let n=new Map,e=new Map,t=new Set,i=new Set,s,r=(v,x)=>(n.has(v)||n.set(v,x()),n.get(v)),a=(v,x={})=>{let{map:_,bumpMap:M,...S}=x,C=JSON.stringify([v,S,_?.uuid,M?.uuid]);return e.has(C)||e.set(C,new st({color:v,roughness:.42,metalness:.06,...x})),e.get(C)};function o(v,x,_,M=[0,0,0],S=[1,1,1],C=[0,0,0]){let I=new We(x,_);return I.position.set(...M),I.scale.set(...S),I.rotation.set(...C),I.castShadow=I.receiveShadow=!0,v.add(I),I}let l=(v,x,_,M,S)=>o(v,r("box",()=>new Nt(1,1,1,1,.13)),x,_,M,S),c=(v,x,_,M,S)=>o(v,r("ball",()=>new si(.5,12,8)),x,_,M,S),h=(v,x,_,M,S)=>o(v,r("rock",()=>new ii(.5,0)),x,_,M,S),u=(v,x,_,M,S)=>o(v,r("octa",()=>new Jt(.5)),x,_,M,S);function d(v,x,_,M,S,C=1,I=16,U=!1){let O=`cylinder:${C}:${I}:${U}`;return o(v,r(O,()=>new je(C/2,.5,1,I,1,U)),x,_,M,S)}function f(v,x,_,M,S,C=.07,I=mf){let U=`ring:${C}:${I}`;return o(v,r(U,()=>new Vt(.5,C,6,24,I)),x,_,M,S)}function p(v,x,_,M,S,C,I,U){let O=new mi(_.map(([k,R])=>new re(k,R))),E=new Xi(O,{depth:M,bevelEnabled:S>0,bevelSize:S,bevelThickness:S,bevelSegments:1,steps:1});return E.translate(0,0,-M/2),n.set(E,E),o(v,E,x,C,I,U)}function y(v,x,_,M,S=14){let C=new Gi(_.map(U=>new A(...U))),I=new wi(C,S,M,6,!1);return n.set(I,I),o(v,I,x)}function g(v,x,_,M,S,C=1){let I=new A(..._),U=new A(...M).sub(I),O=I.addScaledVector(U,.5),E=d(v,x,O.toArray(),[S,U.length(),S],void 0,C,10);return E.quaternion.setFromUnitVectors(M1,U.normalize()),E}function m(v){let x=new ci;v.add(x);let _=[x];v.traverse(S=>{S.isBone&&S!==x&&_.push(S)}),v.updateMatrixWorld(!0);let M=new gr(_);return t.add(M),M}function b(v,x,{skeleton:_,directLight:M={value:0},directMetalness:S,castShadow:C=!1,glowing:I=!1}={}){v.updateMatrixWorld(!0);let U=v.matrixWorld.clone().invert(),O=new Te,E=_&&new Map(_.bones.map((J,le)=>[J,le])),k=x.map(J=>{let le=J.material,ue=le.flatShading&&J.geometry.index?J.geometry.toNonIndexed():J.geometry.clone();le.flatShading&&ue.computeVertexNormals(),ue.applyMatrix4(O.multiplyMatrices(U,J.matrixWorld));let Z=ue.attributes.position.count,ie=new Float32Array(Z*3),de=new Float32Array(Z*4),ge=new Float32Array(Z*3),L=le.emissive.clone().multiplyScalar(le.emissiveIntensity),w=S?.get(le)??le.metalness,H=+!!le.map;for(let W=0;W<Z;W++)le.color.toArray(ie,W*3),L.toArray(ge,W*3),de[W*4]=le.roughness,de[W*4+1]=le.metalness,de[W*4+2]=H,de[W*4+3]=w;if(ue.setAttribute("color",new Re(ie,3)),ue.setAttribute("aModelSurface",new Re(de,4)),ue.setAttribute("aModelEmission",new Re(ge,3)),C){let W=new Float32Array(Z).fill(Number(J.castShadow));ue.setAttribute("aModelCaster",new Re(W,1))}if(_){let W=J.parent;for(;W!==v&&!W.isBone;)W=W.parent;let D=E.get(W)??0,N=new Uint16Array(Z*4),T=new Float32Array(Z*4);for(let z=0;z<Z;z++)N[z*4]=D,T[z*4]=1;ue.setAttribute("skinIndex",new Re(N,4)),ue.setAttribute("skinWeight",new Re(T,4))}return ue}),R=_t(k);n.set(R,R);for(let J of k)J.dispose();let B=x.find(({material:J})=>J.map)?.material,j=S1(B,M);i.add(j);let $=_?new mr(R,j):new We(R,j);v.add($),$.castShadow=C,$.receiveShadow=!0,C&&(s||(s=w1(),i.add(s)),$.customDepthMaterial=s),_&&($.bind(_,v.matrixWorld),$.frustumCulled=!1),I&&(et($),$.userData.skipBloomDepth=!0);for(let J of x)J.removeFromParent();return $}return{geometry:r,material:a,mesh:o,box:l,ball:c,rock:h,octa:u,cylinder:d,ring:f,shape:p,tube:y,rod:g,batch:b,rigidRig:m,dispose(){for(let v of n.values())v.dispose();for(let v of e.values())v.dispose();for(let v of i)v.dispose();for(let v of t)v.dispose();n.clear(),e.clear(),i.clear(),t.clear()}}}function Qe(n,e=[0,0,0],t=1,i=[0,0,0],s=ft){let r=new s;return r.position.set(...e),r.scale.setScalar(t),r.rotation.set(...i),n?.add(r),r}function pt(n,e,t=.75){return n.material(e,{emissive:e,emissiveIntensity:t,roughness:.27})}function et(n){return n.layers.enable(Fe),n}function vu(n,e,t,i,s,r=5,a=.48,o=.11){let l=Array.from({length:r*2},(c,h)=>{let u=Math.PI/2+h*Math.PI/r,d=s*(h%2?a:1);return[d*Math.cos(u),d*Math.sin(u)]});return n.shape(e,t,l,o,.025,i)}function gf(n,e,t,i=.72){let s=[];for(let r=0;r<8;r++)for(let[a,o]of[[-.46,.79],[-.29,1],[.29,1],[.46,.79]]){let l=(r+a)*mf/8;s.push([Math.cos(l)*i*o,Math.sin(l)*i*o])}n.shape(e,n.material(t,{metalness:.4}),s,.27,.04),n.cylinder(e,n.material("#333749"),[0,0,.17],[i*.93,.08,i*.93],[gu,0,0]),n.ring(e,n.material("#d5e4eb",{metalness:.38}),[0,0,.19],[i*.76,i*.76,.65]),n.cylinder(e,n.material(t),[0,0,.23],[i*.42,.12,i*.42],[gu,0,0],1,6)}function E1(n,e,t=[0,0,0],i=1,s="#29caff",r=ft){let a=Qe(e,t,i,void 0,r),o=n.material(s,{metalness:.25,roughness:.18,flatShading:!0});return n.cylinder(a,o,[0,.18,0],[1.45,.35,1.45],[0,.14,0],.68,8),n.cylinder(a,o,[0,-.35,0],[1.45,.72,1.45],[Math.PI,.14,0],0,8),vu(n,a,n.material("#dbfbff"),[.22,.25,.46],.16,4,.35,.03),a}function T1(n,e,t,i,s,r=[0,0,0],a=ft){let o=Qe(e,i,1,r,a),[l,c,h]=s;return n.cylinder(o,t,[0,c*.29,0],[l,c*.58,h],void 0,.82,5),n.cylinder(o,t,[0,c*.79,0],[l*.82,c*.42,h*.82],void 0,0,5),o}function ll(n,{textures:e,beacon:t=!1,batched:i=!1}={}){let s=Qe(),r=Qe(s),a=i?ci:ft,o=n.material("#55301e"),l=e?.wood?{map:e.wood.map,bumpMap:e.wood.bumpMap,bumpScale:.022}:{},c=["#b46b32","#cc843f","#e2a555"].map(_=>n.material(_,{roughness:.68,...l})),h=n.material("#eeb04d",{metalness:.52,roughness:.32}),u=n.material("#ffe2a1",{metalness:.37});n.box(r,o,[0,.072,0],[.94,.15,.66]);for(let _=0;_<3;_++){let M=.14+_*.122;for(let S of[-.308,.308])n.box(r,c[_],[0,M,S],[.94,.112,.083]);for(let S of[-.445,.445])n.box(r,c[(_+1)%3],[S,M,0],[.081,.112,.63])}let d=Qe(r,[0,.445,-.33],1,void 0,a);n.box(d,o,[0,.012,.33],[.98,.083,.685]);for(let _=0;_<4;_++)n.box(d,c[_%3],[0,.064,.08+.165*_],[.96,.075,.155]);for(let _ of[-.432,.432]){for(let C of[-.293,.293])n.box(r,h,[_,.095,C],[.168,.15,.144]),n.box(r,h,[_,.349,C],[.131,.145,.14]),n.box(d,h,[_,.046,C+.33],[.15,.123,.153]);let M=n.ball(r,u,[_,.401,.362],[.045,.045,.03]),S=n.ball(r,u,[_,.109,.358],[.045,.045,.03]);i&&(M.castShadow=S.castShadow=!1)}n.box(r,o,[0,.289,.35],[.315,.201,.042]),n.tube(r,h,[[-.133,.325,.388],[-.102,.238,.411],[0,.21,.427],[.102,.238,.411],[.133,.325,.388]],.031,10);let f=n.box(d,h,[0,.024,.684],[.129,.084,.048]);i&&(f.castShadow=!1);let p=Qe(r,[0,.37,.04],1,void 0,a),y=Qe(p,[-.22,0,.06],.25,[0,0,.22],a);A1(n,y,"#ee8546");let g=E1(n,p,[.17,0,0],.32,void 0,a),m=Qe(s,[0,.96,0]);if(t){let _=pt(n,"#ffcf61",.48),M=et(n.shape(m,_,[[-.19,.08],[0,-.11],[.19,.08],[.19,.175],[0,.02],[-.19,.175]],.065,.02));i&&(M.castShadow=!1,M.userData.skipBloomDepth=!0)}let b,v;if(i){let _=jn(r),M=jn(p);for(let S of M)S.castShadow=!1;v=_.slice(0,_.length-M.length).reduce((S,{geometry:C})=>S+(C.index?.count??C.attributes.position.count),0),b=n.batch(s,_,{skeleton:n.rigidRig(s),castShadow:!0}),b.userData.skipBloomDepth=!0}function x(_,M=0){let S=mt.clamp(M,0,1);d.rotation.x=-1.48*S;let C=mt.smoothstep(S,.19,.95);p.visible=C>0,p.scale.setScalar(.35+.65*C),p.position.y=.31+.43*C+Math.sin(_*8)*.04*C,g.rotation.y=_*2.7,y.rotation.z=.22+.2*Math.sin(_*7),b&&b.geometry.setDrawRange(0,p.visible?b.geometry.index.count:v),m.position.y=.91+.095*Math.sin(_*4.5),m.visible=t&&S===0}return x(0),{root:s,animate:x,shell:b}}function vf(n,{burrow:e=!0,batched:t=!1}={}){let i=Qe(),s=t?ci:ft,r=Qe(i,void 0,1,void 0,s),a=n.material("#50cc9c",{roughness:.31}),o=n.material("#2ba88b",{roughness:.37}),l=n.material("#ffe49a"),c=n.material("#2d2340",{roughness:.26}),h=n.material("#fff8da"),u=pt(n,"#6deeff",.76),d=pt(n,"#a184ff",.49),f=[{at:[0,.13,-.34],size:[.43,.42,.46],crystal:[.21,.27,.19],bend:.33},{at:[-.055,.25,-.2],size:[.54,.5,.52],crystal:[.27,.47,.24],bend:-.21},{at:[.018,.44,-.09],size:[.6,.51,.52],crystal:[.29,.5,.26],bend:.15},{at:[.035,.67,.11],size:[.65,.58,.6],crystal:[.22,.28,.19],bend:-.22}].map((v,x)=>{let _=Qe(r,v.at,1,void 0,s);n.ball(_,x%2?a:o,[0,0,0],v.size);let M=T1(n,_,x%2?u:d,[v.bend*.43,v.size[1]*.33,-.2],v.crystal,[-.34,.27*x,v.bend],s);return M.traverse(S=>{S.isMesh&&et(S)}),{segment:_,at:v.at,spike:M}}),p=f.at(-1).segment;n.ball(p,l,[.01,-.135,.192],[.43,.25,.27]);for(let v of[-.136,.136])n.ball(p,c,[v,.028,.266],[.115,.15,.081]),n.ball(p,h,[v-.014,.06,.302],[.036,.043,.025]),n.ball(p,n.material("#ffb27a"),[v*1.35,-.065,.238],[.102,.06,.044]);if(n.tube(p,n.material("#7c4b50"),[[-.067,-.105,.305],[0,-.132,.329],[.071,-.105,.305]],.018,6),e){n.cylinder(i,n.material("#39251e"),[0,.016,-.13],[.88,.053,.71]),n.ring(i,n.material("#795032"),[0,.05,-.13],[.81,.61,.35],[-gu,0,0],.12);for(let[v,x]of[[-.36,.1],[.38,-.24],[-.19,-.41]])n.rock(i,n.material("#b47b4d"),[v,.074,x],[.24,.16,.17],[.2,v*2,x])}let y,g,m;if(t){let v=i.children.filter(C=>C.isMesh);m=v.reduce((C,{geometry:I})=>C+(I.index?.count??I.attributes.position.count),0);let x=n.rigidRig(i),_=jn(r),M=_.filter(C=>!C.layers.isEnabled(Fe)),S=_.filter(C=>C.layers.isEnabled(Fe));y=n.batch(i,[...v,...M],{skeleton:x}),g=n.batch(i,S,{skeleton:x,glowing:!0})}function b(v,x){let _=mt.smoothstep(x.age,0,.38),M=mt.smoothstep(x.maxAge-x.age,0,.47),S=_*M;r.visible=S>.025,r.scale.y=Math.max(.05,S),y&&(y.visible=r.visible||m>0,y.geometry.setDrawRange(0,r.visible?y.geometry.index.count:m),g.visible=r.visible);for(let C=0;C<f.length;C++){let{segment:I,at:U,spike:O}=f[C],E=Math.sin(v*8-C*.84),k=(C+1)/f.length;I.position.set(U[0]+E*k*.115,U[1]+E*.025,U[2]+E*k*.05),I.rotation.z=E*k*.16,O.scale.y=1+Math.sin(v*5+C)*.095}}return{root:i,animate:b}}function A1(n,e,t){let i=n.material("#45404d",{metalness:.22}),s=n.material(t,{metalness:.14,roughness:.33}),r=n.material("#fce2a3",{metalness:.34});n.box(e,i,[0,-.17,0],[1.32,.56,.85]),n.box(e,s,[0,.16,0],[1.42,.48,.93]),n.box(e,r,[0,.025,0],[1.36,.076,.92]),n.tube(e,i,[[-.29,.33,0],[-.23,.57,0],[0,.62,0],[.23,.57,0],[.29,.33,0]],.075,12),n.box(e,r,[-.44,.022,.473],[.16,.27,.095]),n.box(e,r,[.44,.022,.473],[.16,.27,.095]);let a=n.material("#fff4cb");n.box(e,a,[0,.215,.474],[.32,.085,.065]),n.box(e,a,[0,.215,.475],[.085,.24,.065])}var va=Math.PI*2,R1=["11101010111","01001110010","01001110010","01001010010","01001010010"],hl=Object.freeze({tnt:"#ef3936",gold:"#c48d42",treasure:"#a16c50",frozen:"#83b6ce",mystery:"#a054de",spore:"#347457",sporeMother:"#3c3458",crystal:"#52488e",gear:"#4f6672",lava:"#392129"}),xf=Object.freeze({gold:"#ffd652",fever:"#ff791e",crystal:"#60e9ff",relic:"#e9ad7f",diamond:"#cefaff",helper:"#9af693",tnt:"#ff5541"});function C1(){let t=new Uint8Array(16384);for(let s=0;s<32;s++)for(let r=0;r<128;r++){let a=(s*128+r)*4,o=Math.floor((26-s)/4),l=Math.floor((r-36)/5),c=R1[o]?.[l]==="1",h=s===1||s===2||s===29||s===30;t[a]=c?151:255,t[a+1]=c?31:h?185:248,t[a+2]=c?25:h?141:222,t[a+3]=255}let i=new Ci(t,128,32);return i.colorSpace=Tt,i.magFilter=Mi,i.minFilter=On,i.generateMipmaps=!0,i.needsUpdate=!0,i}function yu(){let e=new Uint8Array(16384),t=[[.08,.66,.43,.53],[.43,.53,.55,.59],[.55,.59,.93,.31],[.43,.53,.34,.25],[.34,.25,.18,.11],[.55,.59,.64,.91],[.5,.55,.66,.41],[.66,.41,.81,.5],[.32,.57,.22,.84]];for(let s=0;s<64;s++)for(let r=0;r<64;r++){let a=1;for(let[l,c,h,u]of t){let d=h-l,f=u-c,p=r/64-l,y=s/64-c,g=mt.clamp((p*d+y*f)/(d*d+f*f),0,1);a=Math.min(a,Math.hypot(p-d*g,y-f*g))}let o=4*(r+s*64);e[o]=e[o+1]=e[o+2]=255,e[o+3]=Math.round(255*mt.clamp(1-(a-.009)/.024,0,1))}let i=new Ci(e,64,64);return i.magFilter=i.minFilter=Mi,i.needsUpdate=!0,i}function ya(n){let e=_t(n);for(let t of n)t.dispose();return e}function P1(){return ya(Array.from({length:4},(n,e)=>new ot(.982,.225).translate(0,-Be*.46,.491).rotateY(e*va/4)))}function I1(){let n=new Gi([new A(-.07,-.02,.045),new A(-.06,.13,.036),new A(.012,.23,.005),new A(.12,.23,-.035)]);return new wi(n,8,.041,6,!1)}function L1(){return ya([new ii(.5).scale(.67,.24,.37).rotateY(.41).translate(-.12,-.032,-.12),new ii(.5).scale(.44,.22,.47).rotateY(-.63).translate(.18,-.028,.14),new ii(.5).scale(.36,.18,.28).rotateY(.83).translate(-.24,-.015,.24),new ii(.5).scale(.48,.27,.17).rotateX(.12).rotateZ(.36).translate(.14,-.16,.444)])}function D1(){let n=new mi;n.moveTo(-.205,.39),n.bezierCurveTo(-.23,.63,.08,.74,.22,.57),n.bezierCurveTo(.36,.39,.16,.29,.08,.21),n.quadraticCurveTo(.04,.17,.045,.105),n.lineTo(-.095,.105),n.bezierCurveTo(-.11,.24,-.018,.32,.059,.38),n.bezierCurveTo(.234,.52,-.085,.57,-.059,.39),n.closePath();let e=new Xi(n,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.022,bevelThickness:.019,curveSegments:5});return ya([e,new Jt(.092).translate(-.023,-.045,.03)])}function U1(){return ya(Array.from({length:4},(n,e)=>new Nt(1,Be*.99,.16,1,.045).translate(0,0,.42).rotateY(e*va/4)))}function ul(){let n=[];return{add(e,t,i=0){let s=new se(t),r=e.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)s.toArray(a,o*3);e.setAttribute("color",new Re(a,3)),e.setAttribute("aRuleEmission",new Re(new Float32Array(r).fill(i),1)),n.push(e)},finish:()=>ya(n)}}function cl(n,e,t,i,s,r,a,o){let l=p=>p.rotateZ(s).scale(i,i,i).translate(e,0,t),c=o?10:18;n.add(l(new je(.086,.143,.55,o?7:10).translate(0,.265,0)),r?"#65bdab":"#68a683",.08);let h=new Vi([[0,.405],[.19,.412],[.38,.453],[.475,.493],[.474,.535],[0,.535]].map(([p,y])=>new re(p,y)),c);n.add(l(h),a?"#633b9c":"#1e675d");let u=new Vi([[0,.51],[.44,.507],[.49,.53],[.5,.58],[.469,.677],[.357,.802],[.22,.874],[.1,.902],[0,.909]].map(([p,y])=>new re(p,y)),c);n.add(l(u),a?"#a04cde":"#24b995",r?.29:.16);let d=a?"#73efb2":"#c0e861",f=r?o?4:7:o?1:2;for(let p=0;p<f;p++){let y=p*2.4+.58,g=r&&p%2===0,m=g?.317:.187,b=Math.cos(y)*m,v=Math.sin(y)*m,x=g?.826:.885,_=new si(g?.054:.061,7,4).scale(1.1,.29,.9).rotateZ(g?-.48:-.24).rotateY(-y).translate(b,x,v);n.add(l(_),d,r?.62:.23)}}function yf(n,e){let t=ul();n?cl(t,0,0,.715,-.065,!0,!0,e):(cl(t,-.19,.1,.325,-.19,!1,!1,e),cl(t,.19,-.16,.265,.23,!1,!0,e),e||cl(t,.22,.24,.214,.26,!1,!1,e));for(let i=0;i<(e?4:7);i++){let s=i*2.4,r=.27+.1*(i%3)/2;t.add(new ii(.069-i%3*.015).scale(1.19,.23,1).translate(r*Math.cos(s),.009,r*Math.sin(s)),i%2?"#77d681":"#43a96c",.24)}return t.finish()}function k1(n){let e=ul(),t=[[-.09,-.07,.185,.67,.17],[.22,.06,.125,.44,-.4],[-.26,.17,.095,.33,.35],[.04,.29,.083,.23,-.28]];for(let i=0;i<(n?3:t.length);i++){let[s,r,a,o,l]=t[i],c=5,h=a*.79,u=o*.71,d=i*1.9,f=["#7768cf","#89e6ff","#acd8fa","#b297f6","#514aa4"];for(let p=0;p<c;p++){let y=p/c*va+d,g=(p+1)/c*va+d,m=Math.sin(y),b=Math.cos(y),v=Math.sin(g),x=Math.cos(g),_=new Xe;_.setAttribute("position",new we([m*a,-.035,b*a,v*a,-.035,x*a,v*h,u,x*h,m*h,u,b*h,0,o,0],3)),_.setAttribute("uv",new we([0,0,1,0,1,.71,0,.71,.5,1],2)),_.setIndex([0,1,2,0,2,3,3,2,4]),_.computeVertexNormals(),e.add(_.rotateZ(l).translate(s,0,r),f[(i+p)%c],p===1?.75:.36)}n||e.add(new Jt(.048).scale(.47,o*4,.47).translate(a*.35,o*.5,a*.8).rotateZ(l).translate(s,0,r),"#ebffff",.89)}return e.finish()}function N1(n){let e=ul(),t=n?12:20;e.add(new je(.376,.402,.093,t).translate(0,.025,0),"#364653"),e.add(new je(.313,.329,.091,t).translate(0,.094,0),"#c69750",.1);let i=n?8:10;for(let s=0;s<i;s++){let r=s*va/i,a=n?new ut(.124,.096,.117):new Nt(.128,.098,.139,1,.017);e.add(a.translate(0,.093,.32).rotateY(r),s%2?"#ffc76b":"#e9ab59",.13)}return e.add(new je(.19,.201,.07,12).translate(0,.137,0),"#415862"),e.add(new je(.103,.131,.061,6).translate(0,.173,0),"#ffde8c",.3),e.add(new ut(.083,.014,.024).translate(0,.208,0),"#704633"),e.finish()}function O1(n){let e=ul();e.add(new Nt(.966,.109,.966,1,.044).translate(0,.018,0),"#413039",1);let t=[[-.35,-.4,.088,.46],[.403,-.24,.072,-.29],[.32,.398,.068,.84]];for(let i=0;i<(n?2:t.length);i++){let[s,r,a,o]=t[i];e.add(new ii(a).scale(1,.52,.73).rotateY(o).translate(s,.072,r),i===1?"#3a2e40":"#4d3941")}return e.add(new si(.069,n?8:12,n?5:7).scale(1,.8,1).translate(-.19,-.015,.11),"#ffb438",2),n||e.add(new si(.051,10,6).scale(1,.86,1).translate(.19,-.012,-.18),"#ff981e",3),e.finish()}var bf={spore:n=>yf(!1,n),sporeMother:n=>yf(!0,n),crystal:k1,gear:N1,lava:O1},xu=Object.freeze(Object.keys(bf));function bu(n,e,t=!1){return n.geometry("rule-"+e+(t?"-low":""),()=>bf[e](t))}function _f(n){let e={vertexColors:!0,roughness:.32,metalness:.22,envMapIntensity:.8},t=n?n.material("#ffffff",e):new st(e),i=t.userData.clock={value:0};return t.onBeforeCompile=s=>{s.uniforms.uRuleTime=i,s.vertexShader=`attribute float aRuleEmission; varying float vRuleEmission;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRuleEmission = aRuleEmission;`),s.fragmentShader=`uniform float uRuleTime; varying float vRuleEmission;
`+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float pulse = .89 + .11 * sin(uRuleTime * 3.8 + vRuleEmission * 8.0);
      totalEmissiveRadiance += diffuseColor.rgb * vRuleEmission * pulse;`)},t}function Mf(n){let e={vertexColors:!0,roughness:.43,metalness:.08,envMapIntensity:.33},t=n?n.material("#ffffff",e):new st(e),i=t.userData.clock={value:0};return t.onBeforeCompile=s=>{s.uniforms.uLavaTime=i;let r=`varying vec4 vLavaSurface; varying float vLavaPhase;
`;s.vertexShader=`attribute float aRuleEmission; uniform float uLavaTime;
`+r+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float phase = .22;
        #ifdef USE_INSTANCING
          phase = fract(dot(instanceMatrix[3].xz, vec2(.431, .263)));
        #endif
        vLavaPhase = phase * 6.283;
        vLavaSurface = vec4(position.xz, normal.y, aRuleEmission);
        if (aRuleEmission > 1.5) {
          float rise = fract(uLavaTime * .51 + phase + (aRuleEmission - 2.0) * .49);
          transformed.y += .142 * smoothstep(.11, .64, rise) * (1.0 - smoothstep(.73, .91, rise));
        }`),s.fragmentShader=`uniform float uLavaTime;
`+r+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 moltenLight = vec3(0.0);
        if (vLavaSurface.w > .5 && vLavaSurface.w < 1.5) {
          vec2 p = vLavaSurface.xy;
          float corner = min(abs(p.x), abs(p.y));
          float rim = max(abs(p.x), abs(p.y)) + .27 * corner * corner;
          float lip = .411 + .019 * sin(p.x * 24.0 + p.y * 18.0) + .008 * cos(p.y * 32.0 - p.x * 14.0);
          float pool = smoothstep(-.013, .011, lip - rim) * smoothstep(.20, .69, vLavaSurface.z);
          float pulse = .5 + .5 * sin(uLavaTime * 1.85 + vLavaPhase);
          float drift = uLavaTime * .42;
          float river = p.x + .158 * sin(p.y * 6.2 + drift) + .041 * cos(p.y * 17.0 - drift);
          float seam = 1.0 - smoothstep(.031, .083, abs(river + .046));
          float branch = 1.0 - smoothstep(.020, .065, abs(p.y - .095 + p.x * .41 + .067 * sin(p.x * 12.0)));
          seam = max(seam, branch * smoothstep(-.15, .13, p.x));
          float current = .5 + .5 * sin(p.x * 14.0 - p.y * 17.0 + 1.5 * sin(p.y * 8.0 + drift));
          float center = 1.0 - smoothstep(.24, .43, rim);
          vec3 magma = mix(vec3(.96,.112,.004), vec3(1.24,.275,.011), .31 * current + .69 * center);
          vec3 hot = mix(magma, vec3(1.55,.69,.042), seam * (.61 + .36 * pulse));
          diffuseColor.rgb = mix(diffuseColor.rgb, hot * .24, pool);
          moltenLight = pool * hot * (.94 + .12 * pulse);
        } else if (vLavaSurface.w > 1.5) {
          float highlight = smoothstep(.18, 1.0, vLavaSurface.z);
          moltenLight = mix(vec3(.65,.088,.004), vec3(1.44,.61,.051), highlight);
          diffuseColor.rgb *= .54;
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += moltenLight;`)},t}function B1(n,e){let t=e?.tntLabel??n.geometry("tnt-label",C1),i=e?.shellFracture??n.geometry("shell-fracture",yu),s=n.material("#ffd45c",{roughness:.23,metalness:.69,envMapIntensity:.9,emissive:"#e0871e",emissiveIntensity:.37}),r=n.material("#a5e9ff",{roughness:.17,metalness:.05,transparent:!0,opacity:.52,depthWrite:!1,envMapIntensity:.75}),a=n.material("#8f8b93",{roughness:.75,bumpScale:.044,map:e?.strata.stone.map??null,bumpMap:e?.strata.stone.bumpMap??null});return{tntBand:[n.geometry("tnt-band",P1),n.material("#ffffff",{map:t,roughness:.64})],fuse:[n.geometry("fuse",I1),n.material("#53302d")],gold:[n.geometry("gold-veins",L1),s],ice:[n.geometry("ice-shell",()=>new Nt(1,Be,1,1,.07)),r],rock:[n.geometry("rock-shell",U1),a],fracture:[n.geometry("shell-top",()=>new ot(.85,.85).rotateX(-Math.PI/2)),i],question:[n.geometry("question",D1),n.material("#f8c8ff",{emissive:"#b646ff",emissiveIntensity:1.3})],sparkle:[n.geometry("octa",()=>new Jt(.5)),n.material("#fff5c3",{emissive:"#ffd84f",emissiveIntensity:1.5})]}}function Sf(n,e){let t=B1(n,e),i=ll(n,{textures:e,batched:!0});i.animate(0,0);let s=n.geometry("treasure-shell",()=>{let r=i.shell.geometry.clone();return r.deleteAttribute("skinIndex"),r.deleteAttribute("skinWeight"),r.setIndex(new Re(r.index.array.slice(0,i.shell.geometry.drawRange.count),1)),r.setDrawRange(0,1/0),r});return t.treasure=[s,i.shell.material],t}function Su(n){let e=n>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function ji(n){let e=document.createElement("canvas");return e.width=n,e.height=n,e}function _n(n,e,t=1){let i=new vr(n);return i.colorSpace=e?Tt:Nn,i.wrapS=or,i.wrapT=or,i.repeat.set(t,t),i.anisotropy=4,i.needsUpdate=!0,i}function sn(n,e,t,i,s,r,a){n.beginPath(),n.ellipse(e,t,i,s,r,0,Math.PI*2),n.fillStyle=a,n.fill()}function qn(n,e,t,i,s){n.beginPath(),n.moveTo(...e[0]);for(let r=1;r<e.length;r++)n.lineTo(...e[r]);n.closePath(),n.fillStyle=t,n.fill(),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function F1(n){let t=ji(256),i=ji(256),s=t.getContext("2d"),r=i.getContext("2d"),a=null,o=Su(n.split("").reduce((l,c)=>l*31+c.charCodeAt(0),17));if(s.fillStyle="#f2f0ec",s.fillRect(0,0,256,256),r.fillStyle="#808080",r.fillRect(0,0,256,256),n==="sand"){for(let l=0;l<256;l+=8){let c=Math.sin(l/256*Math.PI*4)*6;s.fillStyle=l%16===0?"rgba(255,255,255,0.12)":"rgba(130,98,62,0.08)",s.fillRect(0,l+c*.2,256,5),r.fillStyle=l%16===0?"rgba(255,255,255,0.18)":"rgba(0,0,0,0.12)",r.fillRect(0,l,256,4)}for(let l=0;l<420;l++){let c=o()*256,h=o()*256,u=1.2+o()*3,d=o()>.45;s.fillStyle=d?"rgba(255,252,240,0.22)":"rgba(120,85,50,0.16)",s.beginPath(),s.ellipse(c,h,u*1.3,u*.85,o()*Math.PI,0,Math.PI*2),s.fill(),r.fillStyle=d?"rgba(220,220,220,0.28)":"rgba(40,40,40,0.22)",r.beginPath(),r.arc(c,h,u,0,Math.PI*2),r.fill()}}else if(n==="clay"){for(let l=0;l<16;l++){let c=l/16*256,h=8+o()*10;s.fillStyle=l%2===0?"rgba(255,248,238,0.12)":"rgba(105,62,40,0.11)",s.fillRect(0,c,256,h),r.fillStyle=l%2===0?"rgba(210,210,210,0.18)":"rgba(60,60,60,0.16)",r.fillRect(0,c,256,h)}for(let l=0;l<180;l++){let c=o()*256,h=o()*256,u=2+o()*5;s.fillStyle=o()>.5?"rgba(255,244,230,0.14)":"rgba(95,55,35,0.13)",s.beginPath(),s.arc(c,h,u,0,Math.PI*2),s.fill()}}else if(n==="brick"){for(let d=0;d<4;d++){let f=d%2*64;for(let p=-1;p<=2;p++){let y=p*128+f,g=d*64,m=228+Math.floor(o()*24);s.fillStyle=`rgb(${m},${m-2},${m-5})`,s.fillRect(y+4,g+4,120,56),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(y+4,g+4,120,5),s.fillRect(y+4,g+4,5,56),s.fillStyle="rgba(55,40,30,0.18)",s.fillRect(y+4,g+64-9,120,5),s.fillRect(y+128-9,g+4,5,56),r.fillStyle="#c8c8c8",r.fillRect(y+5,g+5,118,54)}}s.strokeStyle="rgba(42,30,22,0.42)",s.lineWidth=6,r.strokeStyle="#222222",r.lineWidth=7;for(let d=0;d<=4;d++){let f=d*64;s.beginPath(),s.moveTo(0,f),s.lineTo(256,f),s.stroke(),r.beginPath(),r.moveTo(0,f),r.lineTo(256,f),r.stroke()}for(let d=0;d<4;d++){let f=d%2*64;for(let p=0;p<=2;p++){let y=(p*128+f)%256;s.beginPath(),s.moveTo(y,d*64),s.lineTo(y,(d+1)*64),s.stroke(),r.beginPath(),r.moveTo(y,d*64),r.lineTo(y,(d+1)*64),r.stroke()}}}else if(n==="snow"){let l=s.createLinearGradient(0,0,256,256);l.addColorStop(0,"#eef6fa"),l.addColorStop(.5,"#dcecf5"),l.addColorStop(1,"#c5dce9"),s.fillStyle=l,s.fillRect(0,0,256,256);for(let c=0;c<24;c++){let h=o()*256,u=o()*256,d=30+o()*55;s.strokeStyle="rgba(232,249,255,0.32)",s.lineWidth=3+o()*3,s.beginPath(),s.moveTo(h,u),s.lineTo(h+d,u-d*.45),s.stroke(),r.strokeStyle="rgba(235,235,235,0.35)",r.lineWidth=4,r.beginPath(),r.moveTo(h,u),r.lineTo(h+d,u-d*.45),r.stroke()}for(let c=0;c<160;c++)s.fillStyle=o()>.35?"rgba(242,250,255,0.35)":"rgba(130,175,205,0.22)",s.fillRect(o()*256,o()*256,3,3)}else if(n==="obsidian"||n==="core"){let l=[];for(let c=0;c<16;c++)l.push([o()*256,o()*256]);for(let c=0;c<28;c++){let h=o()*256,u=o()*256,d=32+o()*64,f=24+o()*48,p=(o()-.5)*1.4;s.save(),s.translate(h,u),s.rotate(p),s.fillStyle=c%3===0?n==="core"?"rgba(180,255,250,0.38)":"rgba(230,195,255,0.32)":"rgba(20,10,35,0.18)",s.beginPath(),s.moveTo(0,-f*.5),s.lineTo(d*.5,0),s.lineTo(0,f*.5),s.lineTo(-d*.5,0),s.closePath(),s.fill(),s.restore(),r.save(),r.translate(h,u),r.rotate(p),r.fillStyle=c%2===0?"rgba(235,235,235,0.32)":"rgba(40,40,40,0.3)",r.fillRect(-d*.35,-f*.35,d*.7,f*.7),r.restore()}s.strokeStyle="rgba(255,255,255,0.45)",s.lineWidth=5,s.beginPath(),s.moveTo(32,195),s.lineTo(195,36),s.stroke()}else if(n==="lava"){s.fillStyle="#ddd0cc",s.fillRect(0,0,256,256);for(let l=0;l<22;l++){let c=o()*256,h=o()*256,u=18+o()*30;s.fillStyle="rgba(70,35,28,0.22)",s.beginPath(),s.arc(c,h,u,0,Math.PI*2),s.fill(),r.fillStyle="rgba(210,210,210,0.35)",r.beginPath(),r.arc(c,h,u*.9,0,Math.PI*2),r.fill()}s.strokeStyle="rgba(255,145,45,0.82)",s.lineWidth=7,r.strokeStyle="#1a1a1a",r.lineWidth=9;for(let l=0;l<4;l++){let c=o()*256,h=0;s.beginPath(),s.moveTo(c,h),r.beginPath(),r.moveTo(c,h);for(let u=1;u<=6;u++)c+=(o()-.5)*65,h=u/6*256,s.lineTo(c,h),r.lineTo(c,h);s.stroke(),r.stroke()}s.strokeStyle="rgba(255,240,145,0.75)",s.lineWidth=2.5,s.stroke()}else if(n==="stone")for(let l=-1;l<=13;l++){let c=l*256/12+o()*8,h=o()*Math.PI*2,u=3+o()*5,d=(f,p)=>{f.beginPath();for(let y=0;y<=256;y+=8){let g=c+p+Math.sin(y/256*Math.PI*2+h)*5;y?f.lineTo(y,g):f.moveTo(y,g)}f.stroke()};s.strokeStyle="rgba(103,84,68,.24)",s.lineWidth=u,d(s,0),s.strokeStyle="rgba(255,254,242,.62)",s.lineWidth=2,d(s,u*.54),r.strokeStyle="#555",r.lineWidth=u*.76,d(r,0)}else if(n==="bedrock"){let l=Array.from({length:4},()=>Array.from({length:4},()=>[o()*34-17,o()*40-20])),c=(h,u)=>{let d=l[(u+4)%4][(h+4)%4];return[h*256/4+d[0],u*256/4+d[1]]};for(let h=-1;h<=4;h++)for(let u=-1;u<=4;u++){let d=[c(u,h),c(u+1,h),c(u+1,h+1),c(u,h+1)],f=(u*37+h*31+256)%22;qn(s,d,`rgb(${205+f},${208+f},${216+f})`,"#666573",4.7),qn(r,d,"#999","#303030",7),s.beginPath(),s.moveTo(d[3][0]+3,d[3][1]-4),s.lineTo(d[0][0]+4,d[0][1]+4),s.lineTo(d[1][0]-3,d[1][1]+4),s.strokeStyle="rgba(252,249,255,.62)",s.lineWidth=2.2,s.stroke()}}else if(n==="igneous")for(let l=0;l<122;l++){let c=o()*256,h=o()*256,u=1.2+o()**2*11,d=o()*Math.PI;if(sn(s,c+.7,h+1.4,u*1.12,u*.92,d,"rgba(255,250,246,.65)"),sn(s,c,h,u,u*.8,d,"rgba(73,58,65,.45)"),sn(r,c,h,u,u*.84,d,"#4e4e4e"),l%7===0){let f=3+o()*6,p=[[c+5,h],[c+5+f,h-6],[c+6+f,h+3],[c+4,h+7]];qn(s,p,"#fff3db"),qn(r,p,"#d4d4d4")}}else if(n==="fungus"){let l=ji(256),c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,256,256),a=_n(l,!0);for(let h=0;h<32;h++){let u=o()*256,d=o()*256,f=o()*Math.PI*2,p=28+o()*55,y=(g,m,b)=>{g.strokeStyle=b,g.lineWidth=m,g.beginPath(),g.moveTo(u,d),g.quadraticCurveTo(u+Math.cos(f-.6)*p*.7,d+Math.sin(f-.6)*p*.7,u+Math.cos(f)*p,d+Math.sin(f)*p),g.moveTo(u,d),g.quadraticCurveTo(u+Math.cos(f+.62)*p*.62,d+Math.sin(f+.62)*p*.62,u+Math.cos(f+.22)*p*.81,d+Math.sin(f+.22)*p*.81),g.stroke()};if(y(s,2.9,"#aed3bd"),y(r,2.5,"#a9a9a9"),h%2===0){let g=2.6+o()*3.1;sn(s,u,d,g*1.55,g*1.55,0,"rgba(197,255,218,.68)"),sn(c,u,d,g,g*.83,f,"#abffd4")}}}else if(n==="crystal"){let l=Array.from({length:4},()=>Array.from({length:4},()=>[o()*33,o()*42])),c=(h,u)=>{let d=l[(u+4)%4][(h+4)%4];return[h*256/4+d[0],u*256/4+d[1]]};for(let h=-1;h<=3;h++)for(let u=-1;u<=3;u++){let d=c(u,h),f=c(u+1,h+1),p=(u*13+h*17+192)%27;qn(s,[d,c(u+1,h),f],`rgb(${220+p},${210+p},${228+p})`,"#eadffb",1.5),qn(s,[d,f,c(u,h+1)],`rgb(${171+p},${167+p},${187+p})`,"#c4b4db",1.1),qn(r,[d,f,c(u,h+1)],"#686868","#aaa",1.8),qn(r,[d,c(u+1,h),f],"#989898")}}else if(n==="water"){s.fillStyle="#d2e7ec",s.fillRect(0,0,256,256);for(let l=0;l<24;l++){let c=o()*256,h=o()*256,u=4+o()*19;s.strokeStyle="rgba(248,255,255,.67)",s.lineWidth=1.6,s.beginPath(),s.ellipse(c,h,u*1.9,u*.48,-.12,Math.PI*.07,Math.PI*1.75),s.stroke(),sn(s,c,h,2+u*.22,1+u*.15,-.18,"rgba(70,133,163,.38)"),sn(s,c+1,h-1,1+u*.1,1,-.18,"#fbffff"),sn(r,c,h,2+u*.22,1+u*.16,-.18,"#b3b3b3")}}return s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1.5,s.beginPath(),s.moveTo(4,252),s.lineTo(4,4),s.lineTo(252,4),s.stroke(),s.strokeStyle="rgba(39,24,18,0.17)",s.lineWidth=2,s.strokeRect(6,6,244,244),r.strokeStyle="#a4a4a4",r.lineWidth=1.5,r.strokeRect(4,4,248,248),r.strokeStyle="#656565",r.lineWidth=2,r.strokeRect(6,6,244,244),{map:_n(t,!0,1),bumpMap:_n(i,!1,1),emissiveMap:a}}function _u(n){let t=ji(256),i=t.getContext("2d");i.clearRect(0,0,256,256);let s=n===1?[[[70,88],[126,128],[188,102]],[[126,128],[110,174]]]:n===2?[[[46,74],[118,122],[202,86],[230,104]],[[118,122],[96,188],[62,218]],[[118,122],[166,176],[212,198]],[[118,122],[134,52]]]:[[[28,62],[122,124],[224,68]],[[122,124],[84,216],[44,236]],[[122,124],[186,214],[228,226]],[[122,124],[138,28]],[[74,152],[32,168]],[[174,146],[232,154]],[[100,74],[64,34]]];i.lineCap="round",i.lineJoin="round",i.strokeStyle="rgba(255, 248, 232, 0.55)",i.lineWidth=n===3?11:n===2?8:6;for(let a of s){i.beginPath(),i.moveTo(a[0][0]+2,a[0][1]+2);for(let o=1;o<a.length;o++)i.lineTo(a[o][0]+2,a[o][1]+2);i.stroke()}i.strokeStyle="rgba(20, 11, 6, 0.88)",i.lineWidth=n===3?8:n===2?5.5:4;for(let a of s){i.beginPath(),i.moveTo(a[0][0],a[0][1]);for(let o=1;o<a.length;o++)i.lineTo(a[o][0],a[o][1]);i.stroke()}n===3&&(i.fillStyle="rgba(18, 10, 5, 0.72)",i.beginPath(),i.moveTo(106,114),i.lineTo(138,108),i.lineTo(146,136),i.lineTo(116,144),i.closePath(),i.fill());let r=new vr(t);return r.colorSpace=Tt,r.needsUpdate=!0,r}function z1(){let e=ji(256),t=ji(256),i=e.getContext("2d"),s=t.getContext("2d"),r=Su(991);i.fillStyle="#9a6035",i.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let a=0;a<256;a+=3){let o=Math.sin(a*.14)*14+(r()-.5)*16;i.fillStyle=`rgb(${Math.round(145+o)},${Math.round(92+o*.65)},${Math.round(52+o*.4)})`,i.fillRect(0,a,256,3);let l=Math.round(128+o*1.8);s.fillStyle=`rgb(${l},${l},${l})`,s.fillRect(0,a,256,3)}return i.fillStyle="rgba(32,16,8,0.45)",i.fillRect(0,256*.5-2,256,4),s.fillStyle="#202020",s.fillRect(0,256*.5-2,256,4),{map:_n(e,!0,1),bumpMap:_n(t,!1,1)}}function H1(){let e=ji(256),t=ji(256),i=e.getContext("2d"),s=t.getContext("2d"),r=Su(404);i.fillStyle="#d8d0c4",i.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);for(let a=0;a<155;a++){let o=r()*256,l=r()*256,c=1+r()*3,h=(r()-.5)*1.2,u=r()>.54;sn(i,o,l,c*1.55,c*.54,h,u?"rgba(255,250,240,.13)":"rgba(47,42,38,.10)"),sn(s,o,l,c*1.55,c*.54,h,u?"rgba(220,220,220,.27)":"rgba(65,65,65,.22)")}return{map:_n(e,!0,1),bumpMap:_n(t,!1,1)}}function Mu(n){let t=ji(128),i=t.getContext("2d"),s=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);for(let[a,o]of n)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(0,0,128,128);let r=new vr(t);return r.colorSpace=Tt,r.needsUpdate=!0,r}function G1(n,e){let i=ji(512),s=i.getContext("2d"),r=Object.create(null);for(let a=0;a<n.length;a++){let o=n[a];r[o]=a;let l=a%4*128,c=Math.floor(a/4)*128,h=e[o].map.image;s.drawImage(h,l,c,128,128)}return{map:_n(i,!0),indices:r}}function V1(){let n=ji(256);n.height=64;let e=n.getContext("2d");e.fillStyle="#fff3d1",e.fillRect(0,0,256,64),e.fillStyle="#e79a65",e.fillRect(0,3,256,4),e.fillRect(0,57,256,4),e.strokeStyle="#702117",e.lineJoin="bevel",e.lineWidth=9,e.beginPath();for(let i of[40,178])e.moveTo(i,16),e.lineTo(i+38,16),e.moveTo(i+19,16),e.lineTo(i+19,51);e.moveTo(108,51),e.lineTo(108,13),e.lineTo(148,51),e.lineTo(148,13),e.stroke();let t=_n(n,!0);return t.wrapS=t.wrapT=vs,t}function wf(){let n=["sand","clay","stone","snow","brick","bedrock","igneous","lava","obsidian","core","fungus","crystal","water"],e={};for(let d of n)e[d]=F1(d);let t=G1(n,e),i=[_u(1),_u(2),_u(3)],s=z1(),r=H1(),a=V1(),o=yu(),l=Mu([[0,"rgba(14, 8, 4, 0.58)"],[.52,"rgba(14, 8, 4, 0.30)"],[.82,"rgba(14, 8, 4, 0.08)"],[1,"rgba(14, 8, 4, 0)"]]),c=Mu([[0,"rgba(255, 252, 232, 0.95)"],[.32,"rgba(255, 224, 130, 0.45)"],[.7,"rgba(255, 175, 60, 0.12)"],[1,"rgba(255, 160, 40, 0)"]]),h=Mu([[0,"rgba(255,255,255,0.72)"],[.45,"rgba(255,255,255,0.34)"],[1,"rgba(255,255,255,0)"]]),u=[t.map,...i,s.map,s.bumpMap,r.map,r.bumpMap,a,o,l,c,h];for(let d of Object.values(e))u.push(d.map,d.bumpMap),d.emissiveMap&&u.push(d.emissiveMap);return{strata:e,shards:t,cracks:i,wood:s,shaftWall:r,tntLabel:a,shellFracture:o,contactShadow:l,softGlow:c,dust:h,restore(){for(let d of u)d.needsUpdate=!0},dispose(){for(let d of u)d.dispose()}}}var Yn=n=>globalThis.DigGame?.I18n.t(n),xa=[{get name(){return Yn("icon.pickaxe_0.label")},head:"#657581",edge:"#a8bac8",handle:"#b17742",trim:"#67432b"},{get name(){return Yn("icon.pickaxe_1.label")},head:"#a95732",edge:"#eeb97e",handle:"#8d4b3c",trim:"#70b3a0"},{get name(){return Yn("icon.pickaxe_2.label")},head:"#869ebf",edge:"#e4f4ff",handle:"#40485f",trim:"#f1a348"},{get name(){return Yn("icon.pickaxe_3.label")},head:"#c4872b",edge:"#ffdb6f",handle:"#713e45",trim:"#fff2ac",gem:"#e54272"},{get name(){return Yn("icon.pickaxe_4.label")},head:"#348ccd",edge:"#acfbff",handle:"#345076",trim:"#d1ffff",gem:"#41dfff"},{get name(){return Yn("icon.pickaxe_5.label")},head:"#403457",edge:"#a879ef",handle:"#493452",trim:"#dfaeff",gem:"#b95eff"},{get name(){return Yn("icon.pickaxe_6.label")},head:"#8c3d42",edge:"#ff8042",handle:"#64313c",trim:"#ffd878",gem:"#ff6736"},{get name(){return Yn("icon.pickaxe_7.label")},head:"#4c4d9a",edge:"#ffd677",handle:"#2d3869",trim:"#fff2af",gem:"#91dfff"}],wu=new WeakMap;function ba(n){return Number.isInteger(n)?Math.max(0,Math.min(n,xa.length-1)):0}function Ef(n,e){let{head:t,edge:i,directLight:s}=wu.get(n);if(s){s.value=Number(e);return}t.metalness=e?.32:.53,i.metalness=e?.35:.61}function Tf(n,e=0,{textures:t,miniature:i=!1,batched:s=!1}={}){e=ba(e);let{handle:r,head:a,edge:o,trim:l,gem:c}=xa[e],h=Qe(),u=t?.wood&&e<2?{map:t.wood.map,bumpMap:t.wood.bumpMap,bumpScale:.027}:{},d=n.material(r,{roughness:.57,...u}),f=n.material("#382b3e",{roughness:.71}),p=n.material(a,{metalness:i?.32:.53}),y=n.material(o,{metalness:i?.35:.61,roughness:.31}),g=n.material(l,{metalness:.38,roughness:.33});wu.set(h,{head:p,edge:y});let m=n.cylinder(h,d,[0,-.077,0],[.185,1.46,.17],void 0,1.23,10);if(n.cylinder(h,d,[0,-.789,0],[.187,.12,.176],void 0,.93,10),!i){for(let U=0;U<=Math.min(e+1,4);U++)n.cylinder(h,e>1?f:g,[0,-.69+.09*U,0],[.23+.008*U,.064,.205+.009*U],[0,0,-.11],1.02,10);e>=2&&(n.cylinder(h,g,[0,-.79,0],[.266,.105,.235],void 0,1.14,10),n.cylinder(h,g,[0,-.3,0],[.24,.064,.21],void 0,1.06,10)),e>=4&&n.cylinder(h,g,[0,.19,0],[.26,.08,.24],void 0,1.08,10)}let b=.81+e*.047,v=.132+.012*e,x=.57,M=[.02,.012,.047,.03,.1,.055,.12,.16][e],S=[[-b,-.15-M],[-b*.96,-.018],[-b*.74,.104+M],[-b*.39,.203],[0,.216+M*.35],[b*.42,.163+M],[b*.75,.039+M*.56],[b,-.208-M],[b*.91,-.207-M],[b*.7,-.101],[b*.35,-.043],[0,-.019-M*.35],[-b*.38,-.046],[-b*.72,-.12-M*.33]],C=n.shape(h,p,S,v,.045,[0,x,0]);for(let U of[-1,1]){let O=U*(v/2+.037),E=[[-b*.95,-.115-M],[-b*.56,.008],[-b*.18,.055],[b*.34,.037],[b*.7,-.036],[b*.94,-.185-M],[b*.69,-.095],[b*.36,-.04],[-b*.18,-.02],[-b*.57,-.064]];n.shape(h,y,E,.025,.012,[0,x,O])}let I=n.box(h,e>=1?g:p,[0,x+.05,0],[.285+.011*e,.39,.257+.016*e]);if(i)return h;for(let U of[-1,1]){let O=U*(.151+.009*e);if(c){let E=pt(n,l,.79);et(n.octa(h,pt(n,c,.67),[0,x+.065,O],[.226,.287,.161],[0,.27,0]));for(let k of[-1,1]){let R=k*(.36+(e-3)*.024),B=x+.094+M*.34;if(et(vu(n,h,E,[R,B,U*(v/2+.043)],.068,4,.48,.031)),e>=5&&et(n.box(h,E,[R+k*.145,B-.027,U*(v/2+.043)],[.093,.032,.04],[0,0,-k*.49])),e>=6){let j=Qe(h,[k*.38,x+.21+M,U*.064],1,[0,0,-k*.58]);et(n.octa(j,pt(n,c,.49),[0,0,0],[.15,e===7?.33:.24,.17]))}}}else n.ball(h,y,[0,x+.09,O],[.122,.123,.068])}if(e===7&&(n.ring(h,g,[0,-.62,0],[.25,.25,.31],[Math.PI/2,0,0]),et(n.octa(h,pt(n,c,.52),[0,-.81,.079],[.2,.23,.16]))),s){let U=[],O=[];for(let k of jn(h))k.castShadow=k===m||k===C||k===I,(k.layers.isEnabled(Fe)?O:U).push(k);let E={value:0};wu.set(h,{directLight:E}),n.batch(h,U,{castShadow:!0,directLight:E,directMetalness:new Map([[p,.32],[y,.35]])}),O.length&&n.batch(h,O,{glowing:!0});for(let k of[...h.children])k.isGroup&&!k.children.length&&k.removeFromParent()}return h}function Af(n){let e=_r(),t=[],i=e.geometry("shadow",()=>new ot(1,1).rotateX(-Math.PI/2)),s=new $e({map:n.contactShadow,transparent:!0,depthWrite:!1,opacity:.72});t.push(s);function r(c,h){let u=e.mesh(c,i,s,[0,.015,0],[h,1,h]);return u.renderOrder=2,u.castShadow=u.receiveShadow=!1,u}function a(){let c=Qe(),h=r(c,1.05),u=Qe(c,[.32,.65,.12]),d=Qe(u,[0,.3,0],1.18),f=xa.map((M,S)=>{let C=Tf(e,S,{textures:n,batched:!0});return C.visible=!1,d.add(C),C}),p=new bs({map:n.softGlow,color:"#ffffff",transparent:!0,opacity:0,blending:Bt,depthWrite:!1}),y=new pr(p);y.position.set(0,.65,0),y.scale.set(1.75,1.36,1),d.add(y);let g=e.geometry("slash",()=>new ni(.95,1.48,18,1,-Math.PI*.2,Math.PI*.72)),m=new $e({color:"#fff6cc",transparent:!0,opacity:0,side:gi,forceSinglePass:!0,blending:Bt,depthWrite:!1}),b=new We(g,m);b.position.set(.05,.55,.15),b.rotation.y=Math.PI*.18,b.visible=!1,c.add(b),t.push(p,m);let v,x;function _(M,S,C=!1){let I=ba(M),U=f[I];if(v===U&&x===C)return;v&&(v.visible=!1),v=U,v.visible=!0,Ef(v,C),x=C;let{edge:O,gem:E}=xa[I];p.color.set(E||"#ffffff"),p.opacity=E?.46:0,E?y.layers.enable(0):y.layers.disable(0),m.color.set(E?O:"#fff6cc")}return _(0),{root:c,swingPivot:u,model:d,shadow:h,slashMesh:b,slashMat:m,auraSprite:y,setTier:_}}function o(){let{root:c,animate:h,shell:u}=ll(e,{textures:n,beacon:!0,batched:!0}),d=r(c,1.05);return d.visible=!u.castShadow,{root:c,animate(f,p){d.visible=!u.castShadow,h(f,p)}}}function l(){return vf(e,{batched:!0})}return{createPickaxe3D:a,createChest3D:o,createWorm3D:l,geoBox:e.geometry("box",()=>new Nt(1,1,1,1,.13)),geoBoxSharp:e.geometry("boxSharp",()=>new Nt(1,1,1,1,.06)),geoSphere:e.geometry("ball",()=>new si(.5,12,8)),geoCyl:e.geometry("cylinder:1:16:false",()=>new je(.5,.5,1,16)),geoOcta:e.geometry("octa",()=>new Jt(.5)),geoTorus:e.geometry("torus",()=>new Vt(.5,.1,6,24)),dispose(){e.dispose();for(let c of t)c.dispose();t.length=0}}}var ri=5*Be,dt=14.3,Eu=dt/2,_a=-5.77,Rf=1.1,Cf=Math.floor((-14-10*Be+2.2)/ri),ws=8-Cf,Mn=Math.PI/2,Es=class{constructor(e=!1){this.simple=e,this.parts=[]}put(e,t,i,s,r,a=0){e.rotateZ(a).translate(i,s,r);let o=e.attributes.position.count,l=new Float32Array(o*3),c=new se(t);for(let h=0;h<o;h++)c.toArray(l,h*3);e.setAttribute("color",new Re(l,3)),this.parts.push(e)}block(e,t,i,s,r,a,o,l){this.put(new ut(r,a,o),e,t,i,s,l)}rod(e,t,i,s,r,a,o,l=0,c=6){this.put(new je(r,a,o,this.simple?Math.min(4,c):c),e,t,i,s,l)}twig(e,t,i,s,r,a,o,l=o){let c=s-t,h=r-i;this.rod(e,(t+s)/2,(i+r)/2,a,l,o,Math.hypot(c,h),-Math.atan2(c,h))}bud(e,t,i,s,r,a,o,l=0){this.put(new ii(1).scale(r,a,o),e,t,i,s,l)}vine(e,t,i){let s=new Gi(t.map(([r,a,o])=>new A(r,a,o)));this.put(new wi(s,this.simple?4:7,i,this.simple?4:5,!1),e,0,0,0)}tablet(e,t,i,s,r,a){let o=new mi,l=r*.22,c=-s/2,h=-r/2;o.moveTo(c+l,h),o.lineTo(-c-l*1.4,h),o.lineTo(-c,h+l),o.lineTo(-c,-h-l),o.lineTo(-c-l,-h),o.lineTo(c+l*1.7,-h),o.lineTo(c,-h-l),o.lineTo(c,h+l),o.closePath();let u=new Xi(o,{depth:a,bevelEnabled:!this.simple,bevelThickness:.045,bevelSize:.045,bevelSegments:1,steps:1});this.put(u,e,t,i,-.17)}finish(){let e=_t(this.parts);for(let t of this.parts)t.dispose();return e}},W1={timber(n,e,t){n.block(e.body,0,0,0,dt,.27,.29),t>=2&&n.block(e.joint,0,-.74,-.03,dt,.12,.19);for(let i of[-5.35,-1.78,1.78,5.35])n.block(e.body,i,-ri/2,-.035,.26+t*.036,ri,.25),n.block(e.edge,i,.045,.055,.65,.2,.31),t>=1&&n.block(e.edge,i+.39,-.41,.08,1.19,.18,.22,.76),t>=2&&n.block(e.edge,i-.4,-.41,.075,1.22,.17,.2,-.76),t===3&&(n.block(e.joint,i,-.2,.17,.42,.16,.08),n.block(e.joint,i,-.67,.17,.42,.13,.09))},mycelium(n,e,t){for(let i=0;i<4;i++){let s=-Eu+i*dt/4,r=s+dt/8,a=s+dt/4,o=.28+t*.115;n.vine(e.body,[[s,.16,0],[r-.64,-o+.04,.03],[r,-o,.07],[r+.71,-o+.12,.02],[a,.16,0]],.14),n.twig(e.body,r,-o,r-.21,-1.14,-.03,.15,.09),t>=1&&n.twig(e.edge,r-.21,-1.14,s+.5,.01,.03,.065,.1),t>=2&&n.twig(e.edge,r-.21,-1.14,a-.55,-.02,.025,.066,.1),n.bud(e.edge,s+.31,.16,.075,.41,.19,.16,.46),i%2&&n.bud(e.edge,s-.28,.27,.09,.26,.16,.14,-.45),t===3&&(n.bud(e.edge,r-.08,-o-.18,.16,.28,.32,.18,-.41),n.bud(e.joint,r+.14,-o-.17,.17,.27,.19,.14,.45))}},prism(n,e,t){n.block(e.joint,0,.02,-.05,dt,.12,.18);for(let i=0;i<4;i++){let s=(i-1.5)*dt/4,r=(i%2?1:-1)*.3;n.rod(e.body,s,-ri/2,0,.21,.28,ri+.13,r*.22,5),n.rod(e.edge,s,-.22,.03,.13,.34,.63,r,5),n.rod(e.joint,s,-.56,.04,.32,.32,.13,0,6),t>=1&&n.rod(e.edge,s+.37,-.14,.025,.08,.18,.89,-.59,5),t>=2&&(n.twig(e.body,s,-1.1,s+1.51,-.04,.01,.13,.09),n.twig(e.edge,s,-1.1,s-1.49,-.04,.015,.084,.063)),t===3&&n.bud(e.edge,s,-1.54,.15,.25,.47,.19)}},rime(n,e,t){for(let i=0;i<6;i++){let s=dt/6,r=-Eu+(i+.5)*s;n.tablet(i%2?e.body:e.edge,r,0,s-.12,.4+.1*(i%2),.21),i%2&&(n.block(e.joint,r,-.22,0,.57,.3,.36),n.rod(e.body,r,-.43,.03,.25,.16,.44),t>=1&&n.rod(e.edge,r+.23,-.5,.08,.15,.014,.91,0,5),t>=2&&(n.twig(e.body,r-.06,-1.49,r-1.21,-.12,-.01,.18,.24),n.twig(e.edge,r+.06,-1.49,r+1.21,-.12,-.01,.17,.23)),t===3&&n.bud(e.edge,r,-1.43,.08,.36,.48,.23))}(t===1||t===3)&&n.block(e.body,0,.24,-.08,dt,.13,.18)},foundry(n,e,t){n.block(e.body,0,-.1,-.04,dt,.3,.16);for(let i of[-.27,.06])n.block(e.edge,0,i,.015,dt,.07,.3);t>=1&&n.rod(e.edge,0,-.52,.03,.108,.108,dt,Mn,8),t>=2&&n.block(e.body,0,-1.04,-.04,dt,.13,.24);for(let i=0;i<5;i++){let s=(i-2)*2.8;n.block(e.joint,s,-.15,.085,.26,.48,.26),t>=1&&n.rod(e.joint,s,-.52,.04,.15,.15,.18,Mn,8),t>=2&&n.block(e.edge,s,-.65,-.03,2.04,.11,.15,(i%2?1:-1)*.41),t===3&&(n.rod(e.body,s,-ri/2,-.01,.14,.14,ri),n.block(e.edge,s,-1.47,.065,.45,.19,.3))}},caldera(n,e,t){for(let i=0;i<5;i++){let s=dt/5,r=-Eu+(i+.5)*s;(t<=1||t===3)&&(n.block(e.body,r,-.16,-.08,s-.11,.68+t*.05,.18),n.block(e.edge,r,.13,.025,s-.18,.1,.22)),t>=1&&n.block(e.joint,r+.58,-.18,.04,.23,.58,.26,-.24),t>=2?(n.twig(e.body,r-s/2,-1.04,r-.63,-.19,0,.27,.26),n.tablet(e.edge,r,-.13,1.4,.42,.24),n.twig(e.body,r+.63,-.19,r+s/2,-1.04,0,.26,.27),t===3&&n.rod(e.joint,r+s/2,-1.25,.02,.27,.2,.55)):n.rod(e.joint,r-s*.36,-.61,.01,.24,.16,.62,0,5)}}};function X1(n,e,t,i){switch(e){case"timber":n.block(t.body,0,0,-.02,dt,.17,.22);for(let s of[-5.35,-1.78,1.78,5.35])n.block(t.body,s,-ri/2,-.035,.26+i*.036,ri,.25),n.block(t.joint,s,-.29,.04,.36,.15,.28);break;case"mycelium":for(let s of[-dt/4,dt/4])n.vine(t.body,[[s-dt/4,.14,0],[s-1.3,-.33,.04],[s,-.48,.01],[s+1.33,-.31,.05],[s+dt/4,.14,0]],.084),n.bud(t.edge,s+.24,-.4,.06,.32,.13,.11,.46),n.bud(t.joint,s-.18,-.5,.05,.21,.16,.12,-.53),i>=2&&n.bud(t.edge,s,-.64,.12,.14,.31,.13);break;case"prism":for(let s=0;s<4;s++){let r=(s-1.5)*dt/4;n.rod(t.body,r,-ri/2,0,.22,.21,ri,0,5),n.rod(t.joint,r,-1.28,.03,.26,.26,.13)}n.block(t.joint,0,-.04,-.08,dt,.08,.14);break;case"rime":for(let s=0;s<4;s++){let r=(s-1.5)*dt/4;n.tablet(t.body,r,.06,dt/4-.16,.23,.13),n.bud(t.edge,r+.5,-.03,.06,.46,.12,.13,.14),i>=1&&n.rod(t.body,r+.58,-.22,.06,.094,.01,.43,0,5)}break;case"foundry":n.rod(t.body,0,0,-.07,.13,.13,dt,Mn,8);for(let s of[-4.8,0,4.8])n.rod(t.edge,s,0,-.07,.18,.18,.25,Mn,8),n.block(t.joint,s,.12,-.06,.26,.26,.23);i>=2&&n.rod(t.edge,0,.28,-.08,.065,.065,dt,Mn);break;case"caldera":for(let s=0;s<4;s++){let r=(s-1.5)*dt/4;n.tablet(t.body,r,.04,dt/4-.23,.33,.13),n.block(t.edge,r+.93,.03,.04,.16,.36,.17,-.34)}break}}function j1(n,e,t){let i=new Es,s=new Es;i.block(e.joint,0,.22,-.35,.2,.13,.83),i.rod(e.joint,0,.13,.01,.084,.075,.22);let r=-.23,a=.19+t*.025;switch(n){case"timber":i.rod(e.edge,0,.01,0,.12,.27,.18),s.rod(e.lamp,0,r,0,a,a*.79,.34,0,t<2?6:4),i.rod(e.joint,0,-.44,0,.19,.16,.08);break;case"mycelium":i.bud(e.edge,0,-.09,0,.39+t*.05,.18,.29),s.bud(e.lamp,0,r,0,a,a*1.27,a),t>=2&&i.bud(e.body,.21,-.2,.02,.096,.24,.09,-.38);break;case"prism":i.rod(e.joint,0,-.05,0,a*.88,a,.18,0,5),s.rod(e.lamp,0,-.25,0,a,.02,.46+t*.057,0,5);break;case"rime":i.rod(e.body,0,-.04,0,.2,.34,.16,0,6);for(let o=0;o<(t>=2?3:2);o++)s.rod(e.lamp,-.12+o*.14,r-.05*o,0,.095,.01,.29+.07*o,0,5);break;case"foundry":i.block(e.body,0,-.17,0,.59+t*.06,.42,.31),s.block(e.lamp,0,-.16,.17,.43+t*.05,.17,.058),i.block(e.edge,0,-.16,.22,.052,.23,.045);break;case"caldera":i.rod(e.body,0,-.34,.02,.34,.15,.29,0,7),s.bud(e.lamp,0,-.16,.02,a,a*1.22,a);break}if(t>=1&&i.rod(e.edge,0,.095,0,.14,.14,.08),t===3)for(let o of[-1,1])i.twig(e.joint,o*.32,-.33,o*.2,.05,-.02,.043,.056);return[i.finish(),s.finish()]}function q1(n,e,t){let i=new Es(t);for(let s of[-.33,.33])i.rod(n.joint,s,-ri/2,0,.059,.059,ri);for(let s=0;s<4;s++)i.rod(n.edge,0,-ri*(s+.5)/4,.025,.044,.044,.76,Mn);return e>=2&&i.block(n.body,0,-ri/2,-.1,.86,.13,.28),i.finish()}function Ma(n,e,t,i){let s=new Rt(n,e,t);return s.count=0,s.frustumCulled=!1,s.instanceMatrix.setUsage(Pe),s.userData.skipBloomDepth=!0,i.add(s),s}var dl=class{constructor(e){this.parent=e,this.surface=new st({vertexColors:!0,roughness:.74,envMapIntensity:.23}),this.glass=new $e({vertexColors:!0}),this.cache=new Map,this.dummy=new Ge,this.sample={},this.lamps=Array.from({length:ws},()=>({x:0,y:0,z:0,color:new se}))}setQuality(e){let t=!e.bloomPasses;this.simple!==t&&(this.origin=null),this.simple=t}models({world:e,stage:t}){let i=t.grade,s=this.simple?t.kit+"-simple":t.kit,r=this.cache.get(s);if(r)return r;let a=new Es(this.simple);W1[e.family](a,t,i);let o=new Es(this.simple);X1(o,e.family,t,i);let[l,c]=j1(e.family,t,i),h=new ft;this.parent.add(h);let u=Ma(a.finish(),this.surface,ws*2,h),d=Ma(l,this.surface,ws,h),f=Ma(c,this.glass,ws,h);f.layers.enable(Fe),u.receiveShadow=!0;let p=Ma(q1(t,i,this.simple),this.surface,ws,h),y=Ma(o.finish(),this.surface,ws*2,h);return y.receiveShadow=!0,r={group:h,frame:u,spacer:y,cage:d,glass:f,ladder:p,batches:[u,y,d,f,p]},this.cache.set(s,r),r}place(e,t,i,s,r){let a=this.dummy;a.position.set(t,i,s),a.rotation.y=r,a.updateMatrix(),e.setMatrixAt(e.count++,a.matrix)}update(e,t,i){let s=Math.floor(t/10)*10,r=(t-s-i)*Be;if(this.parent.position.y=r,this.origin===s&&this.planet===e)return r;this.origin=s,this.planet=e;for(let a of this.cache.values()){a.group.visible=!1;for(let o of a.batches)o.count=0}for(let a=0;a<ws;a++){let o=Cf+a,l=o*ri-2.2,c=globalThis.DigGame.Config.getSceneStage(e,s-o*5+4,this.sample),{group:h,frame:u,spacer:d,cage:f,glass:p,ladder:y}=this.models(c),g=o%2===0?u:d;h.visible=!0,this.place(g,Rf,l,_a,0),this.place(g,_a,l,Rf,Mn),this.place(y,3.32,l,_a+.3,0);let m=o%2===0,b=m?_a+.44:-1.06,v=m?-1.06:_a+.44;this.place(f,b,l-.16,v,m?Mn:0),this.place(p,b,l-.16,v,m?Mn:0);let x=this.lamps[a];x.x=b,x.y=l-.39,x.z=v,x.color.set(c.stage.lamp)}for(let[a,o]of this.cache)if(o.group.visible)for(let l of o.batches)l.instanceMatrix.needsUpdate=!0;else{this.parent.remove(o.group);for(let l of o.batches)l.geometry.dispose(),l.dispose();this.cache.delete(a)}return r}};function Pf(n){let e=new Vn;e.background=new se("#56485b");let t=new ot(1,1);function i(o,l,c,h,u,d,f){let p=new $e({color:new se(o).multiplyScalar(l),side:gi}),y=new We(t,p);y.position.set(c,h,u),y.lookAt(0,0,0),y.scale.set(d,f,1),e.add(y)}i("#fff0cc",3.4,0,7,.2,12,8),i("#a9d7ff",2.2,-7,2,1,8,7),i("#ffad74",1.5,6,1,-4,7,6),i("#211825",.65,0,-5,.1,18,18);let s=new ra(64,{type:bn}),r=new sa(.1,30,s),a=new fr(n);try{return r.update(n,e),a.fromCubemap(s.texture)}finally{s.dispose(),a.dispose(),t.dispose();for(let o of e.children)o.material.dispose()}}function If(){let n={stone:{value:new se},light:{value:new se},lift:{value:0}},e=new at({uniforms:n,vertexShader:`
      varying vec2 vGround;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vGround = world.xz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 stone;
      uniform vec3 light;
      uniform float lift;
      varying vec2 vGround;
      void main() {
        vec2 p = abs(vGround);
        float r = max(p.x,p.y) + .16*min(p.x,p.y) +
          .20*sin(vGround.x*1.4 + vGround.y*.71) + .09*sin(vGround.y*2.4);
        float course = fract(r*.32);
        float shelf = smoothstep(.14,.37,course) * (1.-smoothstep(.75,1.,course));
        float rim = smoothstep(.16,.24,course) * (1.-smoothstep(.24,.37,course));
        float outer = smoothstep(4.,15.,r);
        vec3 rock = stone * (.36 + outer*.49 + shelf*.15 + rim*.09);
        float heat = exp(-.032*(r-6.)*(r-6.)) * lift;
        rock += light * heat * (.048 + .14*rim);
        gl_FragColor = vec4(rock, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new We(new ot(85,85).rotateX(-Math.PI/2),e);return t.position.y=-14,t.userData.skipBloomDepth=!0,t}var Zn=["body","head","tool","limbL","limbR","fx","trim"];var[ae,ce,Ce,It,Mt,Le,Tu]=Zn,Sr=6,Oe=Math.PI,hi=Oe*2,xe=[0,0,0],Yi="#c4d7df",Mr="#724637",qi="#202035",Sn="#fff1d3",Sa="#ff7a36";function vi(n,e,{square:t=1,drape:i=0,top:s=!0,bottom:r=!0,arc:a=hi}={}){let o=[],l=[],c=[],h=[],u=a===hi?e:e+1;for(let[p,[y,g,m]]of n.entries())for(let b=0;b<u;b++){let v=a===hi?(b+.5)*hi/e:b*a/e-a/2,x=Math.sin(v),_=Math.cos(v),M=i*Math.max(0,_)**2*(.55-g);if(o.push(y*Math.sign(x)*Math.abs(x)**t,g-M,y*Math.sign(_)*Math.abs(_)**t),l.push(b/e,p/(n.length-1)),c.push(m),!p||b>=e)continue;let S=(p-1)*u+b,C=(p-1)*u+(b+1)%u;h.push(S,C,C+u,S,C+u,S+u)}let d=(n.length-1)*u;for(let p=1;p<e-1;p++)r&&h.push(0,p+1,p),s&&h.push(d,d+p,d+p+1);let f=new Xe;return f.setAttribute("position",new we(o,3)),f.setAttribute("uv",new we(l,2)),f.setAttribute("seam",new we(c,1)),f.setIndex(h),f.computeVertexNormals(),f}function Lf(n=!1){let e=n?6:8,t=[0,0,.5],i=[0,0,1],s=[0],r=[.5,.5],a=[];for(let l=0;l<e;l++){let c=l*hi/e,h=Math.cos(c),u=Math.sin(c);t.push(.5*h,.5*u,0),i.push(.9*h,.9*u,.436),r.push(.5+.5*h,.5+.5*u),s.push(u<-.25?1:.12),a.push(0,l+1,1+(l+1)%e)}if(n){t.push(0,0,-.5),i.push(0,0,-1),s.push(1),r.push(.5,.5);for(let l=0;l<e;l++)a.push(e+1,1+(l+1)%e,l+1)}let o=new Xe;return o.setAttribute("position",new we(t,3)),o.setAttribute("normal",new we(i,3)),o.setAttribute("uv",new we(r,2)),o.setAttribute("seam",new we(s,1)),o.setIndex(a),o}function Y1(){let n=new ut,e=n.attributes.position,t=n.attributes.normal,i=[],s=new A,r=new A;for(let a=0;a<e.count;a++)s.fromBufferAttribute(e,a).normalize(),r.fromBufferAttribute(t,a),i.push(r.y>.5?.12:e.getY(a)>0?.78:.15),r.lerp(s,.32).normalize(),t.setXYZ(a,r.x,r.y,r.z);return n.setAttribute("seam",new we(i,1)),n}function Df(n,e,t){let i=n.attributes.position.count,s=new Float32Array(i*3),r=n.getAttribute("seam"),a=t.set(e.color),o=r?new se(e.binding??e.color):a;for(let l=0;l<i;l++){let c=r?r.getX(l):0;s[l*3]=a.r+c*(o.r-a.r),s[l*3+1]=a.g+c*(o.g-a.g),s[l*3+2]=a.b+c*(o.b-a.b)}n.deleteAttribute("seam"),n.setAttribute("color",new Re(s,3))}var fl;function Uf(){if(fl)return fl;let n=new pi;n.getPoint=(t,i=new A)=>{let s=.53-t*.4;return i.set(Math.cos(t*hi*2.4)*s,.5-t,Math.sin(t*hi*2.4)*s)};let e=new mi;for(let t=0;t<10;t++){let i=Oe/2+t*Oe/5,s=t%2===0?.5:.22,r=Math.cos(i)*s,a=Math.sin(i)*s;t===0?e.moveTo(r,a):e.lineTo(r,a)}return e.closePath(),fl={box:new ut(1,1,1),rbox:new Nt(1,1,1,1,.16),sphere:new si(.5,8,5),cyl:new je(.5,.5,1,8),cone:new Wi(.5,1,8),torus:new Vt(.5,.085,3,8),oct:new Jt(.5),spiral:new wi(n,24,.13,3,!1),star:new Xi(e,{depth:.24,bevelEnabled:!1}).translate(0,0,-.12),scarf:vi([[.44,-.36,1],[.51,-.21,.8],[.5,.18,0],[.4,.46,0]],10,{drape:.35,bottom:!1,top:!1}),shawl:vi([[.51,-.36,1],[.49,-.19,.1],[.39,.36,0],[.34,.48,.85]],10,{drape:.21,bottom:!1,top:!1}),kerchief:vi([[.5,-.39,1],[.4,.44,0]],4,{drape:.3,arc:Oe*1.48,bottom:!1,top:!1}),belt:vi([[.46,-.5,1],[.5,-.34,.14],[.5,.34,0],[.46,.5,.8]],10,{bottom:!1,top:!1}),bumper:vi([[.46,-.42,1],[.52,-.18,.4],[.51,.24,0],[.43,.4,1]],8,{square:.6,bottom:!1,top:!1}),band:vi([[.51,-.37,1],[.39,.45,0]],8,{drape:.37,bottom:!1,top:!1}),pouch:vi([[.4,-.45,1],[.51,-.24,.65],[.5,.25,0],[.39,.45,0]],8,{square:.49}),roll:vi([[.43,-.5,.85],[.48,-.34,0],[.49,.15,0],[.48,.29,.95],[.43,.5,.95]],8),fieldCase:Y1(),bamboo:vi([[.455,-.5,.1],[.5,.16,1],[.455,.5,.1]],5),drum:vi([[.48,-.5,.85],[.49,.5,0]],6),flask:vi([[.36,-.46,.78],[.5,-.23,0],[.48,.18,0],[.3,.37,.85],[.27,.49,1]],8),cap:vi([[.48,-.42,1],[.52,-.19,.85],[.44,.16,0],[.23,.46,0]],8,{bottom:!1}),rim:vi([[.51,-.4,1],[.5,.05,.12],[.38,.39,0]],8,{bottom:!1}),visor:vi([[.5,-.34,1],[.48,.23,0]],8,{square:.62,bottom:!1}),badge:Lf(),cushion:Lf(!0)},fl}function Ru(n,e,t){let i=[];function s(a,o,l,c,h,u=xe,d=.53,f=.08,p=0,y){i.push({seg:a,prim:o,color:l,mat:a===Le||a===Tu?"glow":"std",pos:c,scale:h,rot:u,rough:d,metal:f,emission:p,binding:y})}function r(a,o,l,c=.08,h=0){s(ce,"sphere","#15101b",[a,o,l],[c,c*1.1,c],xe,.17,.02),s(ce,"oct","#fffdf7",[a-c*.14+h*c*.36,o+c*.21,l+c*.38],[c*.32,c*.32,c*.32],xe,.18,0)}return n(s,r,e,t),i}function Z1(n,e,t,i){n(ae,"sphere",t,[0,.29,0],[.55,.52,.46]),n(ae,"sphere",i,[0,.29,.17],[.32,.34,.15]),n(ce,"sphere",t,[0,.58,.02],[.49,.37,.43]),n(ce,"sphere",i,[0,.515,.204],[.25,.135,.14]),n(ce,"sphere",qi,[0,.552,.273],[.066,.052,.045],xe,.22),n(ce,"cyl",Mr,[0,.7,.195],[.145,.08,.145],[Oe/2,0,0]),e(-.115,.605,.211),e(.115,.605,.211);for(let s of[-1,1]){let r=[0,0,-s*.22];n(ce,"sphere",t,[s*.16,.86,-.025],[.167,.39,.145],r),n(ce,"sphere","#eabe91",[s*.167,.88,.036],[.084,.27,.046],r),n(ae,"sphere",t,[s*.145,.085,.11],[.236,.165,.28]),n(s<0?It:Mt,"sphere",t,[s*.237,.355,.1],[.16,.24,.17],[0,0,s*.3])}n(Ce,"cyl",Mr,[.27,.37,.252],[.055,.39,.055]),n(Ce,"rbox",Yi,[.27,.56,.265],[.178,.154,.065],[0,0,-.06],.26,.65),n(Le,"sphere","#ffec9b",[0,.7,.245],[.112,.112,.055])}function J1(n,e,t,i){n(ae,"rbox",t,[0,.27,0],[.41,.43,.31]),n(ae,"rbox","#7c5143",[0,.3,-.23],[.31,.32,.23]),n(ae,"box",i,[0,.32,-.353],[.17,.07,.024]),n(ce,"sphere","#ffd1a2",[0,.57,.016],[.437,.37,.4]),n(ce,"cyl",t,[0,.675,.012],[.45,.09,.415]),n(ce,"cyl","#fff0cb",[0,.762,-.036],[.112,.174,.112]),n(ce,"sphere","#e99a74",[0,.538,.216],[.075,.06,.058]),e(-.093,.589,.195),e(.093,.589,.195);for(let s of[-1,1])n(ae,"sphere","#614b54",[s*.112,.073,.048],[.2,.145,.265]),n(s<0?It:Mt,"sphere",t,[s*.224,.37,.046],[.163,.22,.169]),n(s<0?It:Mt,"sphere","#ffd1a2",[s*.247,.278,.111],[.143,.13,.143]);n(Ce,"cyl",Mr,[.247,.365,.164],[.047,.4,.047]),n(Ce,"oct",Yi,[.251,.555,.176],[.31,.115,.107],[0,0,-.15],.22,.64),n(Le,"sphere",i,[0,.87,-.036],[.36,.185,.34]),n(Le,"oct","#fffde7",[-.09,.927,.033],[.075,.047,.068]),n(Le,"oct","#fffde7",[.068,.941,-.041],[.07,.039,.065])}function K1(n,e,t,i){n(ae,"sphere",t,[0,.32,-.08],[.64,.62,.53]),n(ae,"sphere",i,[0,.295,.133],[.37,.36,.16]),n(ce,"sphere",t,[0,.64,-.045],[.557,.413,.436]),n(ce,"sphere",i,[0,.594,.149],[.277,.177,.18]),n(ce,"sphere",qi,[0,.634,.235],[.094,.068,.061],xe,.21),e(-.124,.689,.142),e(.124,.689,.142);for(let s of[-1,1]){let r=s<0?It:Mt;n(ce,"sphere",t,[s*.211,.806,-.08],[.183,.185,.159]),n(ce,"sphere",i,[s*.218,.815,-.014],[.107,.107,.055]),n(ae,"sphere",t,[s*.17,.087,.03],[.258,.17,.27]),n(r,"sphere",t,[s*.275,.361,.15],[.221,.247,.31],[.8,0,s*.24]),n(r,"sphere",i,[s*.211,.381,.264],[.14,.128,.136])}n(Ce,"cyl","#646f83",[0,.356,.32],[.088,.404,.088],[0,0,Oe/2],.28,.56),n(Ce,"cyl",Yi,[0,.48,.34],[.18,.178,.18],xe,.25,.74),n(Ce,"cone","#869bac",[0,.245,.34],[.194,.49,.194],[Oe,0,0],.24,.74),n(Ce,"spiral",Yi,[0,.24,.34],[.24,.4,.24],xe,.24,.72),n(Le,"oct",i,[0,.587,.34],[.112,.082,.112])}function $1(n,e,t,i){n(ae,"sphere",t,[0,.29,-.17],[.49,.47,.45]),n(ce,"sphere",Sn,[0,.535,-.116],[.5,.36,.43]),n(ce,"sphere",t,[0,.513,.069],[.289,.16,.22]),n(ce,"sphere",qi,[0,.539,.171],[.098,.065,.059],xe,.21);for(let s of[-1,1]){let r=s<0?It:Mt;n(ce,"sphere",qi,[s*.116,.577,.013],[.132,.259,.185],[0,0,-s*.33]),n(ce,"sphere",t,[s*.193,.689,-.146],[.149,.155,.126]),e(s*.107,.585,.102),n(ae,"sphere",qi,[s*.125,.077,-.126],[.206,.15,.253]),n(r,"sphere",t,[s*.21,.293,.035],[.17,.176,.328]),n(Ce,"box",t,[s*.187,.232,.342],[.036,.148,.32],[0,0,-s*.16],.39,.46),n(Ce,"cyl",qi,[s*.195,.08,.341],[.16,.085,.16],[0,0,Oe/2],.43)}n(Ce,"rbox",t,[0,.159,.34],[.39,.138,.35],xe,.42,.4),n(Ce,"box",i,[0,.222,.511],[.397,.102,.044],xe,.28,.58),n(Ce,"cone",Yi,[0,.2,.567],[.219,.175,.15],[Oe/2,0,0],.25,.72),n(Ce,"cyl",Mr,[0,.269,.147],[.055,.37,.055],[0,0,Oe/2]),n(Le,"oct",i,[0,.25,.537],[.07,.065,.038])}function Q1(n,e,t,i){n(ae,"sphere",t,[0,.245,0],[.64,.38,.49],xe,.32,.4),n(ce,"sphere",i,[0,.285,.161],[.43,.244,.225]),n(ce,"oct",Mr,[0,.24,.273],[.075,.06,.028]),e(-.116,.323,.254,.088),e(.116,.323,.254,.088),n(Ce,"cyl","#a65d49",[0,.437,-.112],[.166,.221,.166],xe,.32,.65),n(Ce,"torus",i,[0,.554,-.112],[.173,.173,.16],[Oe/2,0,0],.3,.58);for(let s of[-1,1]){let r=s<0?It:Mt;n(r,"sphere",t,[s*.353,.209,.223],[.272,.19,.269],xe,.32,.36),n(r,"cone",i,[s*.42,.216,.362],[.109,.175,.108],[Oe/2,0,s*.22]),n(r,"cone",t,[s*.302,.254,.369],[.107,.18,.108],[Oe/2,0,-s*.22],.32,.28);for(let a=0;a<3;a++)n(ae,"cyl",t,[s*(.31+(a===1?.025:0)),.111,.09-.131*a],[.08,.21,.08],[.25*(a-1),0,s*1.05],.38,.43)}n(Le,"sphere","#fff0d5",[0,.64,-.112],[.122,.11,.122]),n(Le,"sphere","#ffd7b6",[.04,.75,-.122],[.151,.14,.155])}function ev(n,e,t,i){n(ae,"cyl",t,[0,.292,0],[.497,.434,.46],xe,.35,.49),n(ae,"cyl",i,[0,.135,.002],[.521,.075,.48],xe,.34,.57),n(ae,"rbox","#535565",[0,.305,.225],[.22,.172,.066],xe,.31,.38),n(ae,"box",i,[0,.305,.263],[.124,.036,.019],xe,.26,.38),n(ce,"rbox",i,[0,.563,.014],[.434,.267,.358],xe,.3,.45),n(ce,"rbox",t,[0,.564,.167],[.32,.163,.092],xe,.28,.43),n(ce,"cyl",Yi,[-.065,.752,-.037],[.038,.2,.038],[0,0,.31],.24,.62),e(-.082,.574,.215),e(.082,.574,.215);for(let s of[-1,1])n(ae,"rbox","#4d4a50",[s*.123,.074,.037],[.199,.143,.254],xe,.49),n(s<0?It:Mt,"cyl",t,[s*.247,.363,.07],[.137,.267,.14],[.87,0,s*.24],.33,.52);n(Ce,"cyl",Yi,[.311,.319,.25],[.293,.048,.293],[Oe/2,0,0],.19,.77),n(Ce,"cyl",t,[.311,.319,.284],[.084,.046,.084],[Oe/2,0,0],.23,.69);for(let s=0;s<8;s++){let r=s*hi/8;n(Ce,"box",Yi,[.311+Math.sin(r)*.149,.319+Math.cos(r)*.149,.251],[.064,.066,.051],[0,0,-r+.32],.2,.73)}n(Le,"sphere","#ffdf76",[-.095,.853,-.037],[.111,.111,.111])}function tv(n,e,t,i){n(ae,"sphere",t,[0,.27,-.016],[.409,.487,.405]),n(ae,"sphere","#f1c18f",[0,.263,.139],[.26,.303,.16]),n(ce,"sphere",t,[0,.552,.037],[.447,.364,.384]),n(ce,"sphere",Sn,[0,.493,.2],[.24,.143,.149]),n(ce,"sphere",qi,[0,.527,.275],[.071,.053,.046],xe,.19),e(-.105,.579,.2),e(.105,.579,.2);for(let s of[-1,1])n(ce,"cone",t,[s*.142,.742,-.012],[.137,.224,.117],[-.11,0,-s*.2]),n(ae,"sphere",t,[s*.1,.076,.101],[.186,.148,.243]),n(s<0?It:Mt,"sphere",t,[s*.201,.336,.152],[.15,.211,.185],[.8,0,s*.21]);n(Ce,"sphere",t,[0,.4,-.319],[.31,.6,.32],[-.53,0,-.16]),n(Ce,"sphere","#dba377",[.08,.635,-.38],[.326,.494,.34],[.38,0,-.38]),n(Ce,"sphere",i,[.166,.767,-.315],[.199,.228,.227],[.51,0,-.42]),n(Le,"oct","#ffac45",[0,.345,.285],[.204,.217,.19]),n(Le,"star",i,[.1,.49,.302],[.113,.113,.113],[0,.2,.35]),n(Le,"oct","#fff4ae",[-.051,.417,.365],[.049,.059,.054])}function iv(n,e,t,i){n(ae,"sphere",t,[0,.207,0],[.531,.292,.499]),n(ce,"sphere",t,[0,.412,.025],[.55,.433,.458]),n(ce,"sphere",i,[0,.33,.174],[.296,.165,.167]),n(ce,"oct","#68427f",[0,.335,.264],[.063,.05,.043]),e(-.129,.428,.229,.092),e(.129,.428,.229,.092);for(let s of[-1,1]){let r=s<0?It:Mt;for(let a=0;a<3;a++)n(ae,"sphere",a===0?i:t,[s*(.17+a*.057),.083,.14-a*.18],[.16,.152,.309],[0,s*(.32-.52*a),.05*s]);n(r,"sphere",t,[s*.323,.164,.156],[.177,.166,.381],[-.26,s*.29,0]),n(r,"rbox","#df434f",[s*.351,.247,.297],[.229,.067,.102],xe,.24,.34);for(let a of[-1,1])n(r,"box","#df434f",[s*.351+a*.082,.281,.297],[.061,.087,.1],xe,.25,.36),n(r,"box","#fff6ed",[s*.351+a*.082,.337,.297],[.063,.054,.102],xe,.24,.52)}n(Ce,"cyl","#755289",[0,.59,-.028],[.145,.101,.145],xe,.26,.32),n(Le,"oct",i,[0,.663,-.028],[.116,.118,.11],[0,.26,.09])}function nv(n,e,t,i){n(ae,"sphere",t,[0,.3,0],[.484,.605,.469]),n(ae,"sphere",i,[0,.286,.167],[.341,.42,.211]),n(ce,"sphere",t,[0,.576,.018],[.464,.327,.421]),n(ce,"cyl","#334d68",[0,.596,.034],[.45,.08,.421]),n(ce,"cone","#ffa653",[0,.526,.24],[.117,.128,.094],[Oe/2,0,0]);for(let s of[-1,1])n(ce,"cyl",i,[s*.1,.596,.202],[.174,.083,.174],[Oe/2,0,0],.21,.53),e(s*.1,.599,.249),n(ae,"sphere","#ffae57",[s*.102,.051,.155],[.197,.099,.227]),n(s<0?It:Mt,"sphere",t,[s*.244,.318,.022],[.135,.281,.244],[.34,0,s*-.33]);n(Ce,"cyl","#3b576f",[.269,.39,.175],[.057,.472,.057],xe,.32,.22),n(Ce,"cyl",Yi,[.269,.601,.175],[.092,.081,.092],xe,.2,.71),n(Le,"oct",i,[.264,.643,.182],[.31,.151,.113],[0,0,-.23]),n(Le,"oct","#74d8ff",[.362,.595,.188],[.139,.09,.096],[0,0,-.68])}function sv(n,e,t,i){n(ae,"sphere",t,[0,.274,-.036],[.52,.502,.434]),n(ae,"cyl","#4a9da7",[0,.329,-.264],[.288,.416,.279],xe,.23,.47),n(ae,"cyl",i,[0,.351,-.267],[.299,.17,.291],xe,.22,.44),n(ae,"cyl",Yi,[0,.557,-.264],[.142,.067,.141],xe,.23,.65),n(ce,"sphere",t,[0,.55,.028],[.474,.353,.401]),n(ce,"sphere","#eab98a",[0,.475,.174],[.3,.162,.186]),n(ce,"sphere",qi,[0,.518,.256],[.088,.059,.048],xe,.2),e(-.115,.566,.201),e(.115,.566,.201);for(let s of[-1,1])n(ce,"box",Sn,[s*.032,.417,.23],[.053,.084,.044]),n(ce,"sphere",t,[s*.161,.679,-.017],[.139,.142,.124]),n(ae,"sphere",t,[s*.138,.072,.086],[.213,.143,.27]),n(s<0?It:Mt,"sphere",t,[s*.214,.293,.165],[.168,.233,.179],[.81,0,s*.45]);n(ae,"sphere","#714832",[0,.093,-.407],[.267,.112,.53],[-.13,-.25,0],.48),n(Ce,"cyl","#477787",[0,.338,.257],[.151,.291,.151],[Oe/2,0,0],.27,.6),n(Ce,"cyl",Yi,[0,.338,.409],[.176,.085,.176],[Oe/2,0,0],.21,.66),n(Le,"oct",i,[0,.338,.604],[.111,.115,.404])}function rv(n,e,t,i){n(ae,"sphere",t,[0,.151,-.019],[.3,.286,.277]),n(ae,"sphere",i,[0,.155,.083],[.204,.196,.112]),n(ce,"sphere",t,[0,.346,.009],[.399,.337,.325]),n(ce,"sphere","#ae779f",[0,.307,.145],[.192,.141,.132]),n(Ce,"sphere",qi,[0,.275,.196],[.118,.077,.04]);for(let s of[-1,1]){let r=s<0?It:Mt;n(ce,"oct",t,[s*.137,.546,-.02],[.22,.355,.155],[0,0,-s*.26]),n(ce,"oct",i,[s*.144,.548,.046],[.127,.246,.068],[0,0,-s*.26]),e(s*.093,.363,.158),n(Ce,"cone",Sn,[s*.03,.291,.217],[.033,.047,.032],[Oe,0,0]),n(r,"oct",t,[s*.416,.265,-.02],[.598,.32,.147],[0,0,s*.42]),n(r,"oct",i,[s*.446,.24,.014],[.41,.229,.092],[0,0,s*.41]),n(r,"cone",t,[s*.605,.276,-.026],[.145,.264,.116],[0,0,-s*1.05]),n(r,"cone",t,[s*.408,.15,-.02],[.155,.203,.093],[0,0,s*2.8])}n(Le,"torus",i,[0,0,0],[.53,.53,.5])}function av(n,e,t,i){n(ae,"sphere",t,[0,.096,.046],[.439,.191,.637]),n(ae,"sphere","#ed8b58",[0,.044,.055],[.45,.086,.676]),n(ce,"sphere",t,[0,.169,.283],[.313,.282,.282]),n(ce,"sphere",i,[0,.127,.387],[.193,.105,.099]);for(let s of[-1,1]){let r=s<0?It:Mt;n(r,"cyl",t,[s*.076,.276,.309],[.058,.171,.058],[-.15,0,s*-.18]),n(r,"sphere",i,[s*.092,.345,.321],[.124,.12,.108]),e(s*.093,.35,.369,.079)}n(ae,"sphere","#7d3d3e",[0,.306,-.099],[.533,.53,.497],xe,.3,.12),n(ae,"torus",t,[0,.309,-.102],[.505,.493,.34],[0,Oe/2,0],.35,.16),n(ae,"cyl",t,[0,.537,-.129],[.158,.093,.144],[0,0,-.2],.32,.19);for(let s of[-1,1])n(Le,"box",i,[s*.216,.365,.022],[.029,.156,.041],[-.53,s*.44,s*.2]),n(Le,"box",Sa,[s*.237,.292,-.034],[.028,.127,.037],[.53,0,-s*.25]),n(Le,"box",i,[s*.227,.253,-.1],[.026,.118,.041],[1.31,0,-s*.17]);n(Le,"oct",Sa,[0,.571,-.12],[.109,.098,.105]),n(Ce,"oct",i,[0,0,0],[.163,.34,.153])}function ov(n,e,t,i){n(ae,"oct",t,[0,.17,-.013],[.377,.41,.289],[0,.32,.06],.22,.38),n(ae,"oct","#a9a8ee",[0,.08,-.006],[.193,.229,.21],[0,-.26,.22],.24,.25),n(ce,"oct",t,[0,.313,.072],[.352,.263,.258],[0,.28,-.06],.24,.2),n(ce,"oct","#f1dcff",[0,.274,.175],[.132,.087,.075]),e(-.071,.326,.179,.079),e(.071,.326,.179,.079),n(Ce,"oct","#e2c7ff",[0,.527,.003],[.18,.219,.127],[.1,.26,.44],.23,.31);for(let s of[-1,1]){let r=s<0?It:Mt;n(r,"oct","#bda4f2",[s*.286,.272,-.079],[.351,.506,.083],[.23,s*.28,-s*.75],.24,.26),n(r,"oct",i,[s*.293,.141,-.11],[.187,.236,.075],[-.21,s*.23,s*.52])}n(Le,"oct",i,[0,.169,.049],[.37,.41,.321],[0,.4,.05]),n(Le,"oct","#edfffa",[0,.448,.022],[.131,.123,.145],[0,.15,.35])}function lv(n,e,t,i){n(ae,"sphere",t,[0,.255,-.08],[.473,.403,.508]),n(ae,"sphere","#c9db7e",[0,.235,.108],[.335,.302,.159]),n(ae,"cone",t,[0,.202,-.349],[.25,.428,.208],[-Oe/2-.29,0,-.2]),n(ce,"sphere",t,[0,.457,.073],[.5,.36,.428]),n(ce,"sphere","#9cbc69",[0,.406,.252],[.355,.213,.287]),n(ce,"sphere","#4a6d49",[0,.332,.259],[.202,.078,.194]);for(let s of[-1,1]){let r=s<0?It:Mt;n(ce,"cone",i,[s*.14,.604,-.018],[.124,.204,.12],[-.41,0,-s*.28]),e(s*.128,.482,.24,.087),n(ae,"sphere",t,[s*.137,.061,-.099],[.218,.121,.249]),n(r,"sphere",t,[s*.223,.161,.171],[.218,.228,.28],[.46,0,s*.28]),n(r,"oct",Sn,[s*.224,.127,.294],[.16,.1,.152],[.15,.12*s,0])}for(let s=0;s<3;s++)n(ae,"oct",i,[0,.45-s*.069,-.111-s*.122],[.104,.213-s*.026,.141],[-.42,0,0]);n(Ce,"sphere",i,[0,.348,.33],[.151,.071,.171]),n(Le,"oct",Sa,[0,0,.2],[.241,.163,.42]),n(Le,"cone",i,[0,0,.367],[.204,.46,.18],[Oe/2,0,0])}function cv(n,e,t,i){n(ae,"rbox",t,[0,.37,0],[.5,.326,.413],[0,.12,0],.46,.1),n(ae,"cone",t,[0,.124,0],[.54,.239,.516],[Oe,0,0],.43,.21),n(ae,"cyl",i,[0,.249,0],[.572,.107,.541],xe,.31,.3),n(ae,"oct","#f0d8aa",[0,.366,.211],[.174,.208,.071],[0,0,.09],.29,.31),n(ce,"rbox",t,[0,.601,.027],[.418,.274,.365],[0,.02,-.073],.43,.11),n(ce,"rbox","#a6ac9f",[0,.57,.184],[.283,.116,.063],[0,0,-.04],.4,.18),e(-.096,.608,.211),e(.096,.608,.211),n(Ce,"cyl","#4f6571",[0,.731,-.046],[.215,.073,.197],xe,.24,.58);for(let s of[-1,1]){let r=s<0?It:Mt;n(r,"rbox",t,[s*.302,.36,.006],[.202,.261,.195],[0,s*.18,s*.28],.43,.18),n(r,"oct",i,[s*.34,.307,.088],[.137,.146,.128],[0,0,.25*s])}n(Le,"oct",i,[0,.807,-.046],[.134,.148,.122],[0,.31,.12])}function hv(n,e,t,i){n(ae,"sphere",t,[0,.203,-.014],[.368,.325,.562],xe,.26,.18),n(ae,"sphere",i,[0,.124,.026],[.329,.212,.481],xe,.3,.17),n(ae,"oct","#fff2ca",[.115,.31,-.036],[.188,.137,.241],[0,-.2,-.35]),n(ae,"cone",i,[0,.361,-.087],[.114,.237,.214],[-.65,0,0]),n(ce,"sphere",t,[0,.213,.175],[.365,.296,.309],xe,.25,.19),n(ce,"sphere",i,[0,.164,.301],[.192,.106,.113],xe,.27),n(ce,"oct","#a35468",[0,.174,.358],[.083,.039,.027]);for(let s of[-1,1]){let r=s<0?It:Mt;e(s*.131,.246,.264,.085,s),n(ce,"cone",i,[s*.092,.134,.302],[.043,.128,.043],[.66,0,s*.78]),n(r,"oct",i,[s*.193,.131,.004],[.209,.099,.268],[0,s*-.3,s*-.14]),n(Ce,"oct",t,[s*.098,.212,-.374],[.267,.077,.341],[0,s*-.46,0],.28,.18)}n(Ce,"sphere",t,[0,.207,-.237],[.178,.168,.265],xe,.29,.14),n(Le,"star",i,[-.07,.255,-.547],[.12,.12,.12],[0,.2,.2]),n(Le,"oct","#ffe5a7",[.09,.136,-.638],[.069,.076,.069]),n(Le,"oct","#ffc3d4",[-.1,.195,-.728],[.061,.073,.061]),n(Le,"star","#fff4c7",[.03,.288,-.768],[.086,.087,.086],[0,.4,-.43])}function uv(n,e,t,i){let s="#2c2a35",r="#fffaf1",a="#ffb9b0";n(ae,"sphere",t,[0,.33,0],[.74,.66,.62]),n(ae,"sphere",s,[0,.52,-.01],[.71,.27,.58]),n(ae,"sphere",r,[0,.3,.21],[.44,.4,.2]),n(ce,"sphere",t,[0,.76,.03],[.62,.5,.52]),n(ce,"sphere",r,[0,.68,.24],[.27,.17,.17]),n(ce,"sphere",s,[0,.715,.325],[.09,.06,.05],xe,.2);for(let o of[-1,1]){let l=o<0?It:Mt;n(ce,"sphere",s,[o*.25,.98,-.02],[.21,.19,.13]),n(ce,"sphere",s,[o*.145,.79,.225],[.17,.2,.1],[0,0,o*.45]),n(ce,"sphere",r,[o*.138,.8,.262],[.075,.08,.05],xe,.3),e(o*.138,.8,.283,.052),n(ae,"sphere",s,[o*.23,.09,.09],[.31,.2,.38]),n(ae,"oct",a,[o*.23,.075,.268],[.14,.12,.04]),n(l,"sphere",s,[o*.38,.42,.08],[.25,.38,.27],[0,0,o*.32]),n(l,"oct",a,[o*.435,.275,.19],[.12,.12,.05])}n(Ce,"cyl",i,[.02,.6,-.335],[.085,.92,.085],[0,0,.52],.42,.1);for(let o of[-.26,.02,.3])n(Ce,"cyl","#69b04f",[.02-Math.sin(.52)*o,.6+Math.cos(.52)*o,-.335],[.1,.035,.1],[0,0,.52],.42,.1);n(Ce,"oct","#b9ee8f",[-.3,1.02,-.335],[.2,.07,.1],[0,0,-.5]),n(Ce,"oct","#b9ee8f",[-.2,1.1,-.335],[.17,.06,.09],[0,0,.35]),n(Le,"oct","#dcffb2",[0,1.045,.1],[.1,.12,.05],[0,0,.3]),n(Le,"oct","#f4ffd9",[.06,1.1,.11],[.07,.085,.04],[0,0,-.5])}function dv(n,e,t,i){let s="#ffd9a3",r="#ff8d4f";n(ae,"sphere",t,[0,.3,-.06],[.44,.4,.64]),n(ae,"sphere",s,[0,.225,0],[.33,.27,.52]),n(ae,"cone",t,[0,.29,-.52],[.25,.6,.22],[-Oe/2-.12,0,0]),n(ae,"oct",i,[0,.335,-.86],[.22,.07,.24],[.2,0,0]);for(let o=0;o<4;o++)n(ae,"oct",i,[0,.5-o*.035,.1-o*.17],[.07,.17-o*.02,.12],[-.4,0,0]);n(ce,"sphere",t,[0,.45,.25],[.25,.3,.3],[.55,0,0]),n(ce,"sphere",t,[0,.6,.4],[.4,.31,.38]),n(ce,"rbox",t,[0,.565,.6],[.25,.15,.25]);for(let o of[-1,1]){let l=o<0?It:Mt;n(ce,"sphere",qi,[o*.07,.615,.715],[.04,.03,.03],xe,.2),n(ce,"cone",i,[o*.15,.8,.28],[.09,.27,.09],[-.75,0,-o*.3],.3,.3),n(ce,"oct",r,[o*.225,.6,.3],[.05,.16,.17],[0,0,-o*.5]),e(o*.157,.665,.535,.085,o),n(Ce,"cone",Sn,[o*.07,.525,.665],[.035,.055,.035]),n(ae,"sphere",t,[o*.17,.11,-.02],[.16,.21,.2]),n(ae,"oct",Sn,[o*.17,.02,.07],[.13,.07,.15]),n(l,"cyl",t,[o*.4,.52,-.04],[.075,.46,.075],[0,0,-o*1.15]),n(l,"oct",i,[o*.6,.5,-.14],[.6,.045,.5],[0,-o*.2,o*.14]),n(l,"oct",r,[o*.92,.55,-.22],[.46,.04,.42],[0,-o*.35,o*.2]),n(l,"cone",Sn,[o*1.14,.61,-.1],[.06,.16,.06],[0,0,-o*1.4])}n(Ce,"rbox","#a63a33",[0,.475,.57],[.21,.07,.24]);let a=["#fff6c9","#ffe98a",i,Sa,"#ff6a2c",Sa,"#ff5a2a"];for(let o=0;o<a.length;o++){let l=o/(a.length-1),c=.15+.4*l;n(Le,"oct",a[o],[Math.sin(o*2.4)*.07*l,Math.cos(o*1.7)*.06*l,.08+1.42*l],[c,c*.9,c*1.5],[o*.7,o*1.1,o*.4])}n(Le,"oct","#ffe98a",[.2,.1,1.18],[.12,.12,.2],[.3,.2,.4]),n(Le,"oct","#fff6c9",[-.18,-.12,1.36],[.1,.1,.18],[.1,-.3,-.4])}function fv(n,e,t,i){let s="#dfe9ff",r="#5b83d8";n(ae,"sphere",t,[0,.3,-.04],[.42,.4,.58]),n(ae,"sphere",s,[0,.25,.07],[.32,.3,.42]);for(let a=-1;a<=1;a++)n(ae,"oct",a?t:i,[a*.13,.28,-.5],[.15,.05,.48],[.15,a*.25,0]);n(ce,"sphere",t,[0,.56,.2],[.38,.34,.36]),n(ce,"sphere",s,[0,.5,.31],[.25,.18,.16]),n(ce,"cone",i,[0,.525,.45],[.15,.24,.13],[Oe/2+.25,0,0],.3,.3);for(let a=0;a<3;a++)n(ce,"oct",i,[0,.78-a*.04,.12-a*.13],[.06,.22-a*.03,.12],[-.5-a*.2,0,0]);for(let a of[-1,1]){let o=a<0?It:Mt;e(a*.14,.6,.335,.08,a),n(ce,"box",qi,[a*.14,.668,.347],[.13,.03,.04],[0,0,-a*.35]),n(ae,"oct",i,[a*.13,.06,.02],[.13,.12,.18]),n(o,"oct",t,[a*.5,.42,-.04],[.66,.07,.44],[0,0,a*.12]),n(o,"oct",r,[a*.88,.45,-.1],[.56,.05,.36],[0,-a*.25,a*.18]),n(o,"oct",i,[a*1.16,.48,-.16],[.36,.04,.26],[0,-a*.4,a*.25])}n(Ce,"oct",i,[0,.3,.29],[.11,.13,.06],xe,.2,.5),n(Le,"oct","#fff9c4",[0,.3,.335],[.06,.075,.04]);for(let a=0;a<3;a++){let o=a*hi/3;n(Le,"box","#fff3a0",[Math.sin(o)*.52,.36+.08*a,Math.cos(o)*.46],[.035,.19,.035],[.5,o,.6])}}function pv(n,e,t,i){let s="#4b3590",r="#ffe08a";n(ae,"sphere",t,[0,.36,-.1],[.62,.56,.66]),n(ae,"sphere",s,[0,.4,-.2],[.5,.46,.5]),n(ae,"torus",i,[0,.585,-.16],[.26,.26,.22],[Oe/2-.45,0,0],.3,.2),n(ce,"sphere",t,[0,.34,.26],[.46,.4,.4]),n(ce,"sphere","#a98fe6",[0,.27,.4],[.24,.15,.13]);for(let a=-1;a<=1;a++)n(ce,"cone",r,[a*.085,.575-Math.abs(a)*.02,.23],[.065,.13,.065],[0,0,-a*.25],.25,.7);for(let a of[-1,1]){let o=a<0?It:Mt;e(a*.115,.385,.43,.1,a),e(a*.2,.475,.37,.045,a),n(ce,"sphere","#ff9fc0",[a*.19,.29,.405],[.075,.045,.03]),n(Ce,"cone",Sn,[a*.06,.205,.42],[.05,.13,.05],[Oe,0,0]);for(let l=0;l<4;l++){let c=.24-l*.17,h=l===0||l===3?.95:1.08;n(o,"box",s,[a*.4*h,.42,c],[.06,.36,.06],[0,0,-a*1]),n(o,"box",s,[a*.6*h,.31,c],[.05,.36,.05],[0,0,a*.28]),n(o,"oct",i,[a*.65*h,.13,c],[.1,.09,.1])}}n(Le,"cyl","#eef8ff",[0,3.62,-.1],[.022,6,.022]),n(Le,"oct",i,[0,.665,-.1],[.1,.1,.1]),n(Le,"oct","#ffffff",[0,1.5,-.1],[.05,.09,.05]),n(Le,"oct","#ffffff",[0,2.6,-.1],[.04,.07,.04])}function Ft(n,e,t,i,s,r,a,o,l,c,h,u=1){return{build:n,color:e,accent:t,attackInterval:i,stride:s,lift:r,starY:a,fxSeg:u,pivots:[xe,o,l,c,h,u===1?o:xe]}}var Au={spud:Ft(Z1,"#d6a363","#fce7ad",.62,.12,0,1.17,[0,.49,0],[.27,.31,.22],[-.21,.43,0],[.21,.43,0]),lamplet:Ft(J1,"#e8ac53","#fff4a8",.7,.078,0,1.1,[0,.46,0],[.247,.285,.16],[-.21,.43,0],[.21,.43,0]),auger:Ft(K1,"#83584d","#f1b685",.85,.056,0,1.04,[0,.53,-.07],[0,.34,.34],[-.23,.43,.08],[.23,.43,.08],2),cart:Ft($1,"#69747d","#ecaa56",1,.034,0,.87,[0,.47,-.15],[0,.14,.31],[-.2,.37,-.09],[.2,.37,-.09],2),crab:Ft(Q1,"#bc6350","#ffbf8a",.8,.025,0,.83,[0,.24,.15],[0,.29,-.11],[-.26,.2,.14],[.26,.2,.14],2),cogbot:Ft(ev,"#99724a","#e3d2a5",.9,.055,0,1.02,[0,.46,0],[.311,.319,.25],[-.21,.4,0],[.21,.4,0]),squirrel:Ft(tv,"#bb784e","#f7dc72",1.2,.135,0,.99,[0,.46,.01],[0,.22,-.18],[-.19,.41,.05],[.19,.41,.05],4),magtopus:Ft(iv,"#855ba5","#e6a4ed",1,.027,0,.85,[0,.28,0],[0,.57,-.028],[-.24,.14,.08],[.24,.14,.08],2),pickguin:Ft(nv,"#4f8bac","#d5f6ff",.85,.038,0,.91,[0,.47,.014],[.269,.3,.175],[-.21,.42,.01],[.21,.42,.01],2),beaver:Ft(sv,"#956745","#75e6eb",.95,.056,0,.85,[0,.47,0],[0,.33,.22],[-.198,.38,.09],[.198,.38,.09],-1),bat:Ft(rv,"#615276","#e3a6c6",1.05,.024,.95,.83,[0,.27,0],[0,.278,.17],[-.159,.235,-.02],[.159,.235,-.02],-1),snail:Ft(av,"#c8543a","#ffd269",1.4,0,0,.73,[0,.145,.24],xe,[-.08,.225,.31],[.08,.225,.31],-1),sprite:Ft(ov,"#6e75cd","#baf9ef",1,.022,.52,.7,[0,.25,.02],[0,.46,.003],[-.13,.244,-.06],[.13,.244,-.06],-1),drake:Ft(lv,"#69965b","#ffc069",1.15,.074,0,.83,[0,.35,.05],[0,.35,.23],[-.19,.22,.12],[.19,.22,.12],-1),golem:Ft(cv,"#68757e","#e2cca4",1.3,.018,0,.99,[0,.52,0],[0,.72,-.046],[-.25,.42,0],[.25,.42,0],2),koi:Ft(hv,"#dc807a","#fce5ae",1.6,.021,1.15,.57,[0,.19,.13],[0,.207,-.204],[-.14,.14,.045],[.14,.14,.045],2),panda:{...Ft(uv,"#f4efe6","#8fd66b",2.4,.05,0,1.25,[0,.6,0],[0,.55,-.33],[-.34,.52,.04],[.34,.52,.04]),attackTime:1},wyvern:{...Ft(dv,"#c9463c","#ffc24d",2,0,1.9,.95,[0,.42,.18],[0,.5,.48],[-.22,.48,-.04],[.22,.48,-.04],-1),attackTime:1.1,aim:!0},roc:{...Ft(fv,"#3f62b4","#ffe36e",1.8,0,2.5,.9,[0,.48,.12],[0,.3,.28],[-.2,.42,-.04],[.2,.42,-.04],-1),attackTime:.9},weaver:{...Ft(pv,"#7b5ac8","#cfe9ff",2.2,0,1.3,.8,[0,.34,.12],[0,.26,.4],[-.3,.4,0],[.3,.4,0],0),attackTime:1,hang:!0}},mv={spud:[1.32,.222,.14],lamplet:[1.32,.16,.14],auger:[.99,.264,.92],cart:[0,0,0],crab:[.66,.149,0],cogbot:[1.32,.227,.14],squirrel:[1.32,.29,.14],magtopus:[.87,.188,0],pickguin:[1.27,.245,.14],beaver:[.83,.143,-.51],bat:[.72,.035,0],snail:[.4,.12,0],sprite:[.69,.07,0],drake:[1.02,.28,.14],golem:[1.32,.217,.14],koi:[.63,.133,0],panda:[1.25,.3,.14],wyvern:[.3,.02,0],roc:[.26,.02,0],weaver:[0,0,0]},Cu=Object.freeze(Object.keys(Au)),gv={spud:[[0,.752,.035,.29,.18,.3],[2,.27,.572,.3,.157,.062,.065]],lamplet:[[0,.724,.05,.45,.15,.31],[2,.25,.556,.233,.26,.043,.034]],auger:[[0,.814,-.057,.43,.16,.36],[2,0,.507,.426,.157,.084,.06]],cart:[[0,.687,-.106,.38,.17,.31],[2,0,.252,.545,.31,.061,.035]],crab:[[0,.408,.132,.4,.142,.25],[4,.366,.302,.232,.196,.067,.049]],cogbot:[[0,.694,.043,.39,.145,.31],[2,.311,.324,.324,.171,.043,.06]],squirrel:[[0,.714,.058,.3,.155,.3],[5,0,.365,.372,.165,.115,.056]],magtopus:[[0,.595,.023,.46,.15,.33],[4,.351,.281,.352,.188,.052,.037]],pickguin:[[0,.731,.048,.39,.15,.32],[2,.27,.643,.233,.2,.081,.045]],beaver:[[0,.692,.048,.34,.15,.31],[2,0,.344,.455,.162,.07,.057]],bat:[[0,.477,.05,.253,.15,.25],[1,0,.253,.205,.137,.062,.071]],snail:[[0,.285,.266,.24,.14,.22],[0,0,.57,-.12,.169,.16,.086]],sprite:[[0,.429,.073,.3,.153,.22],[2,0,.533,.06,.214,.185,.084]],drake:[[0,.61,.117,.32,.16,.31],[4,.224,.161,.34,.17,.081,.066]],golem:[[0,.729,.093,.395,.155,.3],[2,0,.756,.066,.162,.08,.066]],koi:[[0,.345,.171,.283,.145,.23],[2,0,.233,-.222,.17,.13,.08]],panda:[[0,1.005,.05,.4,.17,.34],[4,.43,.33,.21,.21,.1,.07]],wyvern:[[0,.775,.4,.3,.15,.28],[1,0,.655,.62,.19,.06,.12]],roc:[[0,.745,.21,.29,.15,.27],[2,0,.3,.34,.17,.1,.05]],weaver:[[0,.545,.28,.33,.13,.28],[2,0,.215,.44,.16,.06,.05]]};function Ts(n){return Number.isInteger(n)&&n>=1&&n<=Sr?n:1}var vv={spud:{guard:["scarf",ce,[.008,.463,.04],[.674,.203,.53],[0,0,.17]],back:["roll",ae,[.12,.453,-.176],[.174,.46,.174],[0,0,-Oe/2]],hat:"cap"},lamplet:{guard:["shawl",ce,[0,.425,.013],[.61,.175,.46],xe],back:["flask",ae,[.208,.448,-.242],[.228,.169,.22],xe],hat:"visor"},auger:{guard:["band",ce,[0,.507,-.032],[.676,.198,.565],[0,0,-.08]],back:["drum",ae,[.215,.49,-.231],[.232,.49,.232],[0,0,-Oe/2]],hat:"rim"},cart:{guard:["scarf",ae,[0,.407,-.107],[.58,.19,.53],[0,0,-.14]],back:["pouch",ae,[.225,.51,-.298],[.3,.181,.21],xe],hat:"visor"},crab:{guard:["bumper",ae,[0,.306,-.012],[.727,.138,.559],[0,0,-.09]],back:["drum",ae,[.209,.41,-.143],[.225,.15,.206],xe],hat:"rim"},cogbot:{guard:["bumper",ce,[0,.455,.024],[.54,.145,.43],[0,0,-.06]],back:["flask",ae,[.194,.5,-.171],[.25,.17,.22],xe],hat:"visor"},squirrel:{guard:["scarf",ae,[0,.419,.008],[.515,.192,.455],[0,0,-.15]],back:["pouch",Ce,[.2,.636,-.29],[.215,.182,.19],[0,.25,-.16]],hat:"cap"},magtopus:{guard:["scarf",ce,[0,.303,.016],[.575,.155,.495],[0,0,-.11]],back:["roll",ae,[.177,.342,-.164],[.113,.428,.113],[0,0,-Oe/2]],hat:"rim"},pickguin:{guard:["scarf",ae,[0,.432,.035],[.56,.2,.51],[0,0,.12]],back:["roll",ae,[.105,.485,-.16],[.2,.43,.2],[0,0,-Oe/2]],hat:"visor"},beaver:{guard:["shawl",ae,[0,.417,.005],[.62,.2,.53],xe],back:["drum",ae,[.12,.515,-.269],[.18,.38,.18],[0,0,-Oe/2]],hat:"cap"},bat:{guard:["scarf",ce,[.008,.258,.019],[.496,.16,.392],[0,0,-.1]],back:["pouch",ae,[.152,.259,-.119],[.245,.112,.17],xe],hat:"visor"},snail:{guard:["belt",ae,[.093,.313,-.1],[.555,.177,.53],[0,0,1.23]],back:["flask",ae,[.145,.525,-.16],[.22,.19,.21],xe],hat:"visor"},sprite:{guard:["band",ce,[0,.255,.054],[.415,.132,.34],xe],back:["cushion",ae,[.143,.274,-.1],[.213,.15,.181],[0,.45,0]],hat:"visor"},drake:{guard:["shawl",ae,[0,.347,.058],[.621,.216,.523],[0,0,-.1]],back:["pouch",ae,[.122,.417,-.199],[.335,.157,.244],xe],hat:"rim"},golem:{guard:["bumper",ae,[0,.428,.017],[.63,.144,.51],[0,0,-.065]],back:["drum",ae,[.167,.514,-.156],[.13,.448,.13],[0,0,-Oe/2]],hat:"visor"},koi:{guard:["shawl",ae,[0,.255,-.012],[.469,.165,.602],xe],back:["drum",ae,[.143,.343,-.168],[.127,.314,.127],[0,0,-Oe/2]],hat:"cap"},panda:{guard:["band",ae,[0,.561,.024],[.822,.18,.67],[0,0,-.11]],back:["bamboo",ae,[.233,.618,-.229],[.253,.565,.253],[0,0,-Oe/2]],hat:"badge"},wyvern:{guard:["shawl",ae,[0,.414,-.032],[.718,.228,.7],[-.24,0,.09]],back:["pouch",ae,[.155,.512,-.162],[.337,.156,.257],xe],hat:"rim"},roc:{guard:["shawl",ae,[0,.418,.026],[.64,.212,.62],[-.18,0,-.07]],back:["roll",ae,[.141,.502,-.165],[.153,.435,.153],[0,0,-Oe/2]],hat:"visor"},weaver:{guard:["shawl",ae,[0,.457,-.091],[.718,.275,.737],[0,0,-.12]],back:["drum",ae,[.168,.593,-.236],[.207,.42,.207],[0,0,-Oe/2]],hat:"cap"}};function yv(n){let e=new se(n.accent),{h:t,s:i}=e.getHSL({},Tt),s=t>.045&&t<.18,r="#"+e.setHSL(s?t-.035:t,Math.min(.86,Math.max(.58,i)),.22,Tt).getHexString();return["spud","lamplet","squirrel","pickguin","koi","sprite","crab","cogbot"].includes(n.key)?[r,n.accent]:[n.accent,r]}function xv(n,e,t,i){let{guard:s,back:r,hat:a}=vv[n.key],[o,l]=yv(n),[c,h,u,d,f]=s;if(t(h,c,o,u,d,f,.72,.04,0,l),e<5)return;let[p,y,g,m,b]=r,v=p==="pouch"||p==="cushion";if(t(y,p,v?Mr:l,g,m,b,.6,.09,0,v?n.accent:o),e<6)return;let[x,_,M,S,C,I]=i;if(a==="badge")t(ce,a,l,[x+S*.06,_+C*.5,M+I*.06],[S*1.1,I*.94,C*.68],[-1.32,0,-.08],.34,.18,.12,o);else{let U=a==="visor";t(ce,a,l,[x,_+C*.41,M+(U?I*.075:0)],[S*(U?1.3:1.14),C*.61,I*(U?1.16:1.02)],xe,.43,.12,.07,o)}}function bv(n,[e,t,i,s]){let{key:r,parts:a}=n;if(e===2){let o=n.pivots[2],c=[1.32,r==="auger"||r==="cart"?1:1.16,1.25],h=["pickguin","auger","golem"].includes(r),u=d=>d.map((f,p)=>o[p]+(f-o[p])*c[p]);for(let d of a){if(d.seg!==Ce&&!(h&&d.seg===Le))continue;d.pos=u(d.pos);let f=r==="cart"&&d.prim==="cyl"?[1,c[0],c[2]]:c;d.scale=d.scale.map((p,y)=>p*f[y])}return u([t,i,s])}for(let o of a){let l=o.seg===It||o.seg===Mt;if(r==="magtopus"&&l&&o.prim!=="sphere"){let c=o.seg===Mt?.351:-.351;o.pos=[c+(o.pos[0]-c)*1.3,o.pos[1],o.pos[2]],o.scale=[o.scale[0]*1.3,o.scale[1]*1.18,o.scale[2]*1.18]}else r==="panda"&&o.seg===Ce&&o.prim==="cyl"?o.scale=[o.scale[0]*1.36,o.scale[1],o.scale[2]*1.36]:(r==="crab"&&l&&o.prim==="cone"||r==="drake"&&l&&o.prim==="oct"||r==="snail"&&o.seg===Ce||r==="squirrel"&&o.seg===Le&&o.pos[1]<.36)&&(o.scale=o.scale.map(c=>c*1.3))}return[t,i,s]}function _v(n,e){let[t,i]=gv[n.key],[s,r,a,o,l,c]=t,[h,,,,u,d,f]=i,p=n.parts,y=p.find(C=>C.seg===ae),g="#adcfdd",m=n.key==="sprite",b=n.accent;if(h===2){let C=n.pivots[2];for(let I of p)I.seg!==Ce&&(n.fxSeg!==2||I.seg!==Le)||(I.pos=I.pos.map((U,O)=>C[O]+(U-C[O])*1.12),I.scale=I.scale.map(U=>U*1.12))}let v=e>=4,[x,_,M]=v?bv(n,i):i.slice(1,4),S=Ru(C=>{C(ce,m?"oct":"cyl",g,[s,r,a],[o,l*.45,c],xe,.33,.58),m||C(ce,"oct",n.color,[s,r+l*.28,a-.01],[o*.81,l,c*.88]);let I=h===5?Mt:Zn[h];if(C(I,"oct",g,[x,_,M],e>=4?[u*1.72,d*1.58,f*1.38]:[u,d,f],xe,.3,.66),e<3)return;for(let E of[-1,1]){let k=E<0?3:4,[R,B,j]=n.pivots[k];C(Zn[k],"oct",n.color,[R+E*.038,B+.035,j],[o*.45,l*1.14,c*.7],[0,0,-E*.23],.31,.46)}let U=y.pos[1]+y.scale[1]*.19,O=y.pos[2]+y.scale[2]*(n.key==="cart"?.47:.57);if(C(ae,"oct",b,[0,U,O],[.114,.115,.078],xe,.34,.35,e===6?.53:0),e<4){C(Tu,"oct",b,[x,_,M+f*.42],[u*.83,d*.32,f*.42]);return}C(Tu,"oct",b,[x,_,M+f*.61],[u*1.57,d*(e>=5?.75:.46),f*.71]),xv(n,e,C,t)});p.push(...S),n.trimPivot=h}function kf(n,e=globalThis.DigGame?.Config?.HELPERS?.find(i=>i.key===n),t=1){if(!Object.hasOwn(Au,n))throw new RangeError(`Unknown helper model: ${n}`);let{build:i,...s}=Au[n],r=e?.color??s.color,a=e?.accent??s.accent,o={...s,key:n,color:r,accent:a,rest:mv[n],size:e?.size??1,solo:!!e?.solo,attackInterval:e?.attackInterval??s.attackInterval,parts:Ru(i,r,a)};return t=Ts(t),t>1&&_v(o,t),o}function Nf(){return Ru(n=>{for(let e=0;e<3;e++){let t=e*hi/3;n(Le,"star",e===1?"#fff2b2":"#ffc557",[.235*Math.sin(t),e%2*.066,.235*Math.cos(t)],[.131,.131,.131],[0,t,.19*(e-1)])}})}function Pt(n,e,t){return Math.sin(Oe*fe((n-e)/(t-e),0,1))}var pl=class{constructor(){this.matrices=Zn.map(()=>new Te),this.transform=new Ge,this.offset=new A}part(e,t,i,s,r=0,a=0,o=0,l=1,c=1,h=1){let u=this.model.pivots[e]??xe,d=this.transform;return d.rotation.set(r,a,o,"YXZ"),d.scale.set(l,c,h),this.offset.fromArray(u).multiply(d.scale).applyQuaternion(d.quaternion),d.position.set(u[0]+t,u[1]+i,u[2]+s).sub(this.offset),this.matrices[e].compose(d.position,d.quaternion,d.scale)}hide(e){this.part(e,0,-20,0,0,0,0,.001,.001,.001)}update(e,t,i,s,r,a=""){this.model=e;let o=e.key,l=Math.sin(i*13+s),c=Math.sin(i*4+s),h=t==="move"||t==="carry",u=t==="cheer",d=t==="sleep",f=t==="stunned",p=t==="attack",y=e.lift>0,g=p?1-fe(r,0,1):0,m=p?Pt(g,.1,.91):0,b=h?-l*.49:0,v=-b,x=0,_=0,M=0,S=h?v*.65:0,C=0,I=0;this.x=0,this.z=0,this.alt=e.lift+(y?.046*Math.sin(i*5.4+s):0),this.lift=h&&!y?e.stride*Math.abs(l):0,this.pitch=0,this.yaw=0,this.roll=h?l*.055:0;let U=e.lift/(.88*(e.size||1));if(u?(this.lift+=.14*(.5+.5*l),b=v=-2.12+l*.15,C=-.34,I=.34,S=-1.67+l*.16,x=-.22):f?(this.roll=.14*l,_=.25*l,x=-.11):d?(e.hang||(this.alt=0),this.lift=e.rest[1],this.pitch=e.rest[0],M=o==="worker"?-.13:o==="cart"?-.19:0,b=v=o==="worker"?-.76:o==="cart"?-.36:.11,x=o==="cart"?.73:.32,S=e.rest[2]):t==="carry"&&(b=v=-1.84,S=-.9,x=-.13),o==="worker"&&!d&&!f&&!u){if(a==="cart"&&(b=v=-1.08+l*.09),a==="winch"){let E=Math.sin(s);b=-1.02+E*.47,v=-1.02-E*.47,this.pitch=.12+E*.075}a==="lamp"&&!h&&(x=-.28+.12*c,_=.19*c,v=-1.22)}let O=d&&(o==="worker"||o==="cart");switch(this.part(0,0,O?0:M,0,0,0,0,1,(O?.63:1)+c*(d?.054:.026),1),this.part(1,0,M+c*.015,0,x,_,f?l*.14:0),this.part(2,0,d&&o==="cart"?0:M,0,S),this.part(3,0,M,0,b,0,C),this.part(4,0,M,0,v,0,I),o){case"spud":{if(!p)break;let E=Pt(g,.02,.45)+Pt(g,.46,.95),k=-1.17*E+1.59*(Pt(g,.2,.48)+Pt(g,.68,1));this.pitch=.24*E,this.part(2,-.07*E,-.08*E,.115*E,k,0,-.19),this.part(4,-.045*E,0,.07*E,k);break}case"lamplet":case"pickguin":{if(!p)break;let E=Pt(g,0,.55),k=Pt(g,.32,.96),R=-1.88*E+1.62*k;this.pitch=.21*k,this.part(2,0,.085*E-.027*k,.084*k,R,0,-.13*E),this.part(4,0,.052*E,.043*k,R);break}case"auger":p&&(this.pitch=.16*m,this.x=.027*m*Math.sin(g*hi*6),this.part(2,0,-.129*m,.041*m,0,g*hi*3,0),this.part(3,0,-.078*m,.029*m,.31*m),this.part(4,0,-.078*m,.029*m,.31*m));break;case"cart":p&&(this.z=.47*Pt(g,0,1),this.pitch=.18*m);break;case"crab":if(h)this.yaw=Oe/2,this.x=l*.054,this.part(3,0,.033*l,0,0,-.21*l),this.part(4,0,-.033*l,0,0,-.21*l);else if(p){let E=Pt(g,0,.5),k=Pt(g,.43,1);this.part(3,.091*E,0,.125*E,-.28*E,.91*E,-.24*E),this.part(4,-.091*k,0,.125*k,-.28*k,-.91*k,.24*k)}break;case"cogbot":if(p){let E=Pt(g,0,1),k=-.52*E;this.part(2,k,.04*E,.075*E,0,.49*E,g*hi*4),this.part(4,.64*k,.04*E,.049*E,-.48*E,-.84*E),this.yaw=-.31*E}break;case"squirrel":if(this.part(2,0,M,0,.15*c,l*(p?.72*m:.1),.29*m),p){let E=Pt(g,.04,.75);this.part(4,-.08*E,.08*E,.13*E,-1.89*E),this.part(3,.05*E,.032*E,.059*E,-1.22*E)}break;case"magtopus":p&&(this.part(3,-.04*m,.05*m,.23*m,-.53*m,-.38*m,0,1,1,1+.63*m),this.part(4,.04*m,.05*m,.23*m,-.53*m,.38*m,0,1,1,1+.63*m));break;case"beaver":p&&(this.z=-.17*m,this.pitch=-.33*m,this.part(2,0,.041*m,-.05*m,.23*m));break;case"bat":case"sprite":{let E=d?.75:Math.sin(i*(o==="bat"?18:11)+s)*(u?.83:.62);this.part(3,0,0,0,.12*E,-.33*E,-E),this.part(4,0,0,0,.12*E,.33*E,E),o==="bat"?p?this.part(2,0,-.025*m,.028*m,0,0,0,1,1+.72*m):this.part(2,0,.014,0,0,0,0,.74,.36,1):this.part(2,0,.033*c,0,0,i*2.3);break}case"snail":{this.part(0,0,0,0,0,0,0,1+.014*c,1-.038*m+(d?.042:.016)*c,1+(h?.062*c:0)),this.part(1,0,0,h?.043*c:0),this.matrices[3].copy(this.matrices[1]),this.matrices[4].copy(this.matrices[1]),p?this.part(2,.028*m,.571+.105*m,-.105+.25*m,.6+.32*m,0,0,.72*m+.001,1.13*m+.001,m+.001):this.hide(2);break}case"drake":if(p){let E=Pt(g,0,.39),k=Pt(g,.17,.6),R=Pt(g,.47,1);this.pitch=.22*k-.14*R,this.part(3,0,.035*E,.12*E,-1.11*E),this.part(4,0,.032*k,.19*k,-.98*k),this.part(2,0,-.049*R,.039*R,.24*R)}break;case"golem":p?(this.yaw=hi*4*(g*g*(3-2*g)),this.roll=.23*m,this.lift=.045*m):h&&(this.roll=.16*l);break;case"koi":{let E=p?1.29*Pt(g,0,.51)-.78*Pt(g,.32,.78):0;this.part(2,0,0,0,.1*c,Math.sin(i*8+s)*.38+E,.12*l),this.part(3,0,0,0,0,0,.31*l),this.part(4,0,0,0,0,0,-.31*l),this.roll=.11*c+.42*E;break}case"panda":{if(!p)break;let E=Pt(g,0,.2),k=Math.sin(Oe*fe((g-.14)/.44,0,1)),R=g>.58?(1-(g-.58)/.42)**2:0,B=1+.06*E+.2*R,j=-2.5*k-.5*R;this.lift=.62*k,this.pitch=-.3*k+.1*R,this.part(0,0,0,0,0,0,0,B,1-.1*E-.3*R,B),this.part(1,0,-.2*R-.05*E,.03*R,.3*R-.25*k),this.part(2,0,-.16*R,0,.3*k),this.part(3,0,-.14*R,0,j,0,-.5*k),this.part(4,0,-.14*R,0,j,0,.5*k);break}case"wyvern":{let E=d?-1:.05+Math.sin(i*(p?11:6.5)+s)*(u?.45:.34);if(this.part(3,0,0,0,.1*E,-.25*E,-E),this.part(4,0,0,0,.1*E,.25*E,E),p){let k=Pt(g,0,.34),R=Math.min(1,Math.max(0,g-.28)/.12)*(1-fe((g-.86)/.14,0,1));this.pitch=-.28*k+.3*R,this.z=-.1*k,this.part(1,0,0,0,-.35*k+.25*R),this.part(2,0,-.02*R,0,.55*R)}break}case"roc":{let E=Math.sin(i*3.1+s),k=d?-1:p?.95*m:.1+.26*E+(h?.34*Math.sin(i*9):0);if(this.part(3,0,0,0,0,-.2*k,-k),this.part(4,0,0,0,0,.2*k,k),!d&&!f&&!u){let R=i*.9;this.x=.34*Math.sin(R),this.z=.34*Math.cos(R),this.yaw=R+Oe/2,this.roll=-.24}p&&(this.lift=.1*m,this.part(1,0,0,0,-.55*m));break}case"weaver":{let E=Math.sin(i*(h?12:5)+s),k=p?.5*m:0;if(this.part(3,0,0,0,.1*E,0,.12*E+k),this.part(4,0,0,0,-.1*E,0,-.12*E-k),this.roll=0,p){let R=Pt(g,.35,.72);this.alt=e.lift*(1-.93*Pt(g,0,1)**.6),this.part(1,0,0,0,.25*R),this.part(2,0,-.06*R,.03*R,.5*R)}else d||(this.x=.04*Math.sin(i*1.7+1.3));break}case"captain":{let E=t==="point"?fe(r,0,1):p?fe(r,0,1):0,k=u?-2+.48*l:-1.64*E,R=u?.26+.37*l:.44*E;this.part(1,0,M,0,-.1+.11*c-.1*E,Number.isFinite(a)?a:0,.035*c),this.part(4,0,0,0,k,0,R),this.matrices[2].copy(this.matrices[4]);break}}if(f)this.part(5,0,e.starY,0,0,i*5.3+s),this.matrices[5].setPosition(0,e.starY,0);else if(o==="bat"&&p){let E=.32+.84*g;this.part(5,0,.28,.245+.52*g,0,0,0,E,E,Math.max(.08,1-g))}else if(o==="beaver"&&p)this.part(5,0,.043*m,-.03*m,0,0,0,m+.001,m+.001,.87+.13*m);else if(o==="drake"&&p&&g>.47){let E=Pt(g,.47,1);this.part(5,0,.332,.34,-.18,0,0,E+.001,E+.001,E+.001)}else if(o==="crab")this.part(5,.046*l,.068*c,.019*c,0,0,0,1+.16*c,1,1);else if(o==="sprite")this.part(5,0,0,0,0,0,0,1+.28*m,1+.19*m,1+.34*m);else if(o==="snail")this.matrices[5].copy(this.matrices[0]);else if(o==="squirrel"&&p&&g>.43){let E=fe((g-.43)/.57,0,1);this.part(5,0,.49*Math.sin(Oe*E),.74*E,0,0,E*4,1-.83*E,1-.83*E,1-.83*E)}else if(o==="koi"&&p&&g>.47){let E=fe((g-.47)/.53,0,1),k=1.52-.7*E;this.part(5,-.36+.4*E,1.32-(1.78+U)*E*E,.96+.36*E,1.24,-.28,.12,k,k,k)}else if(o==="wyvern"&&p&&g>.28){let E=fe((g-.28)/.58,0,1),k=Math.min(1,(g-.28)/.1)*(1-fe((g-.86)/.14,0,1)),R=1.2-.64*E,B=(U+.52)/Math.sin(R)/1.5,j=(.75+.5*E)*k+.001;this.part(5,0,.5,.74,R-this.pitch,0,0,j,j,B*k+.001)}else if(o==="roc"){let E=p?1+.55*m:.8+.2*Math.sin(i*23);this.part(5,0,0,0,0,i*(p?14:3.2),0,E,E,E)}else e.fxSeg>=0?this.matrices[5].copy(this.matrices[e.fxSeg]):this.hide(5);return!f&&Number.isInteger(e.trimPivot)?this.matrices[6].copy(this.matrices[e.trimPivot]):this.hide(6),this.matrices}},Of=`
  float crewCoverage(vec2 uv, bool mote) {
    float r = length(uv * 2.0 - 1.0);
    if (mote) return 1.0 - smoothstep(.28, .95, r);
    float aa = clamp(fwidth(r), .012, .12);
    return 1.0 - smoothstep(.018, .018 + aa, abs(r - .82));
  }
`;function Bf(n){return Math.max(.55,Math.min(.98,n.starY*.95))}function Ff(n,e,t,i,s){let r=t+e*hi/3;return n.set(s*.56*Math.cos(r),i*(.16*e-.12+.085*Math.sin(r)),s*.56*Math.sin(r))}var zf="#f27927",Mv="#e05c24",wr="#2c7e8d",Er="#f9bd6d",Hf="#ffc28e",Gf="#57333b",Sv=[[0,0,0],[0,.56,0],[.228,.43,.015],[-.228,.43,.015],[.228,.43,.015],[0,.56,0]];function Vf(n=1){n=Ts(n);let e=[];function t(i,s,r,a,o,l=[0,0,0],c=.47,h=.08,u=0,d){let f=i==="fx"||i==="trim"?"glow":"std";e.push({seg:i,prim:s,color:r,pos:a,scale:o,rot:l,rough:c,metal:h,mat:f,emission:u,binding:d})}t("body","sphere",Er,[0,.32,-.012],[.445,.45,.347]),t("body","rbox",wr,[0,.228,.038],[.39,.325,.328]),t("body","box","#4da5a8",[0,.304,.21],[.13,.086,.027]),t("head","sphere",Hf,[0,.627,.011],[.492,.414,.418]),t("head","sphere",Gf,[0,.541,.131],[.438,.285,.264],void 0,.66,.08),t("head","sphere","#e99669",[0,.633,.233],[.114,.094,.09]),t("head","sphere",zf,[0,.791,-.037],[.556,.358,.469],void 0,.32),t("head","cyl",Mv,[0,.755,.019],[.625,.077,.537],void 0,.38),t("head","oct",zf,[0,.911,-.029],[.165,.105,.339]),t("head","cyl","#486074",[0,.825,.208],[.188,.128,.188],[Math.PI/2,0,0],.3,.58),t("fx","oct","#fff1ad",[0,.828,.281],[.148,.147,.045],[0,0,.14]);for(let i of[-1,1]){let s=i<0?"limbL":"limbR";t("body","rbox","#633b39",[i*.121,.075,.084],[.193,.147,.274]),t("body","box",wr,[i*.129,.404,.154],[.064,.177,.079],[-.22,0,i*.19]),t("body","oct","#f1be62",[i*.12,.347,.218],[.053,.055,.033]),t(s,"sphere",Er,[i*.244,.341,.056],[.167,.255,.178],[.13,0,i*.17]),t(s,"sphere",Hf,[i*.261,.256,.093],[.145,.133,.143]),t("head","sphere","#201727",[i*.101,.666,.2],[.072,.079,.065],void 0,.2,0),t("head","oct","#fff8e5",[i*.098-.01,.682,.229],[.022,.022,.02],void 0,.22,0),t("head","oct",Gf,[i*.111,.712,.197],[.114,.052,.065],[0,0,i*-.17],.62,.08),t("head","sphere","#704235",[i*.063,.585,.251],[.143,.07,.092],[0,0,i*-.21],.59,.08)}if(t("tool","cyl","#703c35",[.275,.406,.144],[.045,.466,.045],[0,0,.15],.46,.21),t("tool","box","#f47633",[.374,.571,.145],[.236,.139,.026],[0,.2,.12]),t("tool","oct","#ffcf7c",[.384,.572,.164],[.098,.103,.027],[0,.2,.12],.34,.25),n>=2){t("body","box","#794b3b",[0,.225,.136],[.412,.066,.179]),t("body","box","#bf7845",[-.198,.195,.139],[.101,.132,.109]),t("body","oct","#efb661",[0,.224,.235],[.097,.081,.034]),t("head","box","#3d505f",[0,.737,.242],[.39,.047,.045]);for(let i of[-1,1])t("head","oct","#75cacf",[i*.1,.741,.272],[.169,.092,.09],[0,i*.16,0],.19,.32)}if(n>=3&&(t("body","box","#ba4253",[0,.301,-.206],[.412,.341,.057],[.27,0,.06]),t("body","oct","#e46b59",[-.046,.287,-.247],[.36,.394,.088],[.27,0,.14]),t("body","oct","#da7241",[0,.361,.222],[.13,.123,.069],void 0,.3,.47,n===6?.55:0),t("trim","oct","#ffd18b",[.389,.578,.173],[.134,.042,.039],[0,.2,.12])),n>=4){t("body","kerchief",wr,[0,.423,.033],[.588,.144,.484],[0,0,-.1],.66,.06,0,Er);let i=e.find(r=>r.seg==="tool"&&r.prim==="box");i.scale=[.332,.192,.038];let s=e.find(r=>r.seg==="trim");s.scale=[n>=5?.26:.19,.048,.04]}return n>=5&&t("body","fieldCase",wr,[.187,.53,-.216],[.407,.175,.193],[0,.61,0],.64,.05,0,Er),n>=6&&t("head","badge",wr,[.075,.927,-.018],[.367,.233,.107],[-1.27,.03,-.07],.38,.15,.08,Er),{key:"captain",color:wr,accent:Er,pivots:Sv,parts:e,rest:[0,0,0],fxSeg:1,trimPivot:2,stride:.05,lift:0,starY:1.05}}var jf=1.232,Wf=[1,30,75,150,300,500],Xf=1.07,wn=1.2,wa=.54,wv=.83;function gl(n,e,t){let i=Ts(e);return i===1||i===n.target?!1:(n.from=n.shown||i-1,n.target=i,n.at=t,!0)}function vl(n){n.at=-1/0,n.from=n.target=n.shown=0}function Pu(n,e,t){let i=t-n.at;return i<wn?i<wa?n.from:n.target:Ts(e??n.target)}function Iu(n){let e=fe(n/wv,0,1);return Math.PI*2*e*e*(3-2*e)}function Lu(n){return .53*Math.sin(Math.PI*fe(n/.98,0,1))}function Ev(n){let e=globalThis.DigGame?.Systems?.Crew?.getCaptainStage;if(typeof e=="function")return Ts(e(n??1));let t=1;for(;t<Wf.length&&n>=Wf[t];)t++;return t}var ml=class{constructor(){this.evolution={},this.clear()}clear(){vl(this.evolution),this.strikeAt=this.bossAt=-1/0,this.yaw=Xf,this.lastImpact=!1}strike(e){this.strikeAt=e}bossStart(e){this.bossAt=e}update(e,t,i){let s=e.pickaxe,r=s?.phase==="impact";r&&!this.lastImpact&&this.strike(t),this.lastImpact=r;let a=this.evolution,o=Ev(e.state?.heroLevel);this.stage=a.shown=Pu(a,o,t),this.age=t-a.at;let l=this.age<wn,c=e.fever?.active===!0,h=t-this.bossAt<1.32,u=Math.max(0,t-this.strikeAt),d=u<.4,f=h?i?.x??0:(s?.gx??K)-K,p=h?i?.z??0:(s?.gy??K)-K,y=Math.atan2(f-Tr,p-Ar),m=(h||d?y:Xf)-this.yaw;this.yaw+=fe(Math.atan2(Math.sin(m),Math.cos(m)),-.23,.23),this.headYaw=fe(y-this.yaw,-.56,.63),this.pose=l?"cheer":h?"point":d?"attack":c?"cheer":"idle",this.signal=h?Math.min(1,(1.32-(t-this.bossAt))*5):d?(1-u/.4)**2:0;let b=e.state?.settings?.reducedMotion?.35:1;this.drawYaw=this.yaw+(l&&b===1?Iu(this.age):0),this.jump=l?Lu(this.age)*1.2*b:c&&this.pose!=="cheer"?.14*Math.abs(Math.sin(t*10))*b:0,this.x=Tr,this.y=Lt,this.z=Ar}};var Jn=60,xl=12,Zi=Jn+xl+1,Rr=Cu.length*Sr,qf=Rr+1,rn=5,As=Zn.length-rn,Yf=.88,Tv=.8,Av=[-.26,.26,-.26,.26],Rv=[-.26,-.26,.26,.26],Du=["position","normal","color","aRM"];function Cv(){let n="#fbd4a0",e="#49a69b",t="#59435b",i="#f5b844";return[{seg:"body",prim:"sphere",color:e,pos:[0,.29,0],scale:[.43,.4,.33]},{seg:"body",prim:"rbox",color:t,pos:[-.116,.072,.05],scale:[.182,.133,.238]},{seg:"body",prim:"rbox",color:t,pos:[.116,.072,.05],scale:[.182,.133,.238]},{seg:"body",prim:"box",color:"#d0f2d9",pos:[0,.31,.162],scale:[.16,.079,.021]},{seg:"head",prim:"sphere",color:n,pos:[0,.54,0],scale:[.411,.359,.36]},{seg:"head",prim:"sphere",color:"#eaa17b",pos:[0,.51,.181],scale:[.068,.061,.057]},{seg:"head",prim:"sphere",color:i,pos:[0,.673,-.018],scale:[.477,.255,.436],rough:.34},{seg:"head",prim:"cyl",color:i,pos:[0,.633,.023],scale:[.527,.057,.482]},{seg:"head",prim:"sphere",color:"#18121e",pos:[-.09,.549,.167],scale:[.076,.083,.076],rough:.17},{seg:"head",prim:"sphere",color:"#18121e",pos:[.09,.549,.167],scale:[.076,.083,.076],rough:.17},{seg:"head",prim:"oct",color:"#fffaf1",pos:[-.101,.561,.201],scale:[.026,.026,.026]},{seg:"head",prim:"oct",color:"#fffaf1",pos:[.079,.561,.201],scale:[.026,.026,.026]},{seg:"head",prim:"oct",color:"#fff1ac",pos:[0,.695,.214],scale:[.115,.091,.067],rough:.19},{seg:"limbL",prim:"sphere",color:e,pos:[-.213,.337,.032],scale:[.15,.228,.16]},{seg:"limbL",prim:"sphere",color:n,pos:[-.223,.259,.068],scale:[.134,.137,.134]},{seg:"limbR",prim:"sphere",color:e,pos:[.213,.337,.032],scale:[.15,.228,.16]},{seg:"limbR",prim:"sphere",color:n,pos:[.223,.259,.068],scale:[.134,.137,.134]},{seg:"tool",prim:"rbox",color:"#936047",pos:[-.187,.266,-.089],scale:[.086,.126,.103]}].map(s=>({...s,mat:"std"})).concat(Nf())}var Pv={key:"worker",lift:0,stride:.055,starY:.97,fxSeg:-1,rest:[.12,0,.14],pivots:[[0,0,0],[0,.46,0],[0,.27,0],[-.19,.408,0],[.19,.408,0],[0,0,0]]};function Ta(n,e,t){let i=Uf()[n.prim].clone();e.position.fromArray(n.pos),e.scale.fromArray(n.scale),n.rot?e.rotation.set(...n.rot):e.rotation.set(0,0,0),e.updateMatrix(),i.applyMatrix4(e.matrix);let s=i.attributes.position.count;Df(i,n,t);let r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=n.rough??.53,r[a*3+1]=n.metal??.08,r[a*3+2]=n.emission??0;return i.setAttribute("aRM",new Re(r,3)),i}function Uu(n,e,t){let i=Zn.map(()=>[]);for(let r of n.parts)i[Zn.indexOf(r.seg)].push(Ta(r,e,t));let s=i.map(r=>{if(!r.length)return null;let a=_t(r);for(let o of r)o.dispose();return{geometry:a,id:-1}});return{...n,auraColor:new se(n.accent??0),std:s.slice(0,rn),glow:s.slice(rn)}}function Iv(n){n.vertexShader=`attribute vec3 aRM;
varying vec3 vRM;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRM = aRM;`),n.fragmentShader=`varying vec3 vRM;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vRM.y;").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
      #ifndef USE_ENVMAP
        totalEmissiveRadiance += diffuseColor.rgb * (.25 * smoothstep(.79, 1.0, vRM.y));
      #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        vec3 crewView = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
        float crewFacing = clamp(dot(normal, crewView), 0.0, 1.0);
        float crewInk = smoothstep(.27, .12, crewFacing);
        float crewRim = pow(1.0 - crewFacing, 2.3) * (1.0 - crewInk);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.085, .05, .035), crewInk * .78);
        totalEmissiveRadiance += vec3(1.0, .93, .76) * crewRim * .5 + diffuseColor.rgb * (.12 + vRM.z);
      }`)}function Aa(){let n=new st({vertexColors:!0,envMapIntensity:.6});return n.onBeforeCompile=Iv,n}function Lv(n,e,t,i){let s=0,r=0;for(let o of n)for(let l of o[e]){if(!l)continue;let{geometry:c}=l;s+=c.attributes.position.count,r+=c.index.count}let a=new Wo(Zi*i,s,r,t);a.perObjectFrustumCulled=!1,a.sortObjects=!1;for(let o of n)for(let l of o[e])l&&(l.id=a.addGeometry(l.geometry));for(let o=0;o<Zi*i;o++)a.setVisibleAt(a.addInstance(0),!1);return{mesh:a,setPart(o,l){a.setVisibleAt(o,!1),l&&(a.setGeometryIdAt(o,l.id),a.setVisibleAt(o,!0))},setMatrix(o,l){a.setMatrixAt(o,l)},flush(){},dispose(){a.dispose()}}}var Ea=class{constructor(e,t,i,s){this.geometry=new Xe;for(let o of Du)this.geometry.setAttribute(o,new Re(new Float32Array(t*3),3).setUsage(Pe));this.skinIndices=new Uint16Array(t*4);let r=new Float32Array(t*4);for(let o=0;o<r.length;o+=4)r[o]=1;this.geometry.setAttribute("skinIndex",new Re(this.skinIndices,4).setUsage(Pe)),this.geometry.setAttribute("skinWeight",new Re(r,4));let a=t>65535?Uint32Array:Uint16Array;this.geometry.setIndex(new Re(new a(i),1).setUsage(Pe)),this.geometry.setDrawRange(0,0),this.vertexStarts=new Uint32Array(e),this.bones=Array.from({length:e},()=>new ci),this.skeleton=new gr(this.bones),this.mesh=new mr(this.geometry,s),this.mesh.bindMode=su,this.mesh.bind(this.skeleton,new Te),this.mesh.frustumCulled=!1,this.parts=new Array(e).fill(null),this.dirty=!1}setPart(e,t){this.parts[e]!==t&&(this.parts[e]=t,this.dirty=!0)}setMatrix(e,t){this.bones[e].matrixWorld.copy(t)}flush(){if(!this.dirty)return;let e=this.geometry.attributes,t=this.geometry.index.array,i=0,s=0;for(let r=0;r<this.parts.length;r++){let a=this.parts[r]?.geometry;if(!a)continue;this.vertexStarts[r]=i;for(let c of Du){let h=e[c];h.array.set(a.attributes[c].array,i*h.itemSize)}let o=a.attributes.position.count;for(let c=i;c<i+o;c++)this.skinIndices[c*4]=r;let l=a.index.array;for(let c=0;c<l.length;c++)t[s++]=i+l[c];i+=o}for(let r of Du)e[r].needsUpdate=!0;e.skinIndex.needsUpdate=!0,this.geometry.index.needsUpdate=!0,this.geometry.setDrawRange(0,s),this.dirty=!1}dispose(){this.skeleton.dispose(),this.geometry.dispose()}};function Dv(n,e,t,i){let s=0,r=0;for(let a of n){let o=0,l=0;for(let c of a[e]){if(!c)continue;let{geometry:h}=c;o+=h.attributes.position.count,l+=h.index.count}s=Math.max(o,s),r=Math.max(l,r)}return new Ea(Zi*i,Zi*s,Zi*r,t)}var yl=class{constructor(e){this.root=e.blocks.pillarRoot,this.gpu=e.renderer;let t=globalThis.DigGame?.Config?.HELPERS,i=new Ge,s=new se;this.lookup=new Map,this.models=[],this.evolutions=Cu.map((r,a)=>{let o=t?.find(c=>c.key===r);this.lookup.set(r,a),this.lookup.set(o?.id??a,a);for(let c=1;c<=Sr;c++)this.models.push(Uu(kf(r,o,c),i,s));let l={};return vl(l),l}),this.models.push(Uu({...Pv,parts:Cv()},i,s));for(let r=1;r<=Sr;r++)this.models.push(Uu(Vf(r),i,s));this.standardMaterial=Aa(),this.glowMaterial=new $e({vertexColors:!0}),this.types=new Int16Array(Zi),this.glowTypes=new Int16Array(Zi),this.rig=new pl,this.unit=new Ge,this.matrix=new Te,this.sleepX=new Float32Array(Jn),this.sleepY=new Float32Array(Jn),this.sleepH=new Float32Array(Jn),this.attackUnits=new Array(Jn).fill(null),this.attackTimes=new Float64Array(Jn),this.cheerUntil=0,this.quakeAt=-1/0,this.quakeScale=1,this.contact=new Ge,this.rebuild()}rebuild(){this.standard&&(this.root.remove(this.standard,this.glow),this.standardBatch.dispose(),this.glowBatch.dispose());let e=this.gpu?.extensions.has("WEBGL_multi_draw")?Lv:Dv;this.standardBatch=e(this.models,"std",this.standardMaterial,rn),this.glowBatch=e(this.models,"glow",this.glowMaterial,As),this.standard=this.standardBatch.mesh,this.glow=this.glowBatch.mesh,this.standard.frustumCulled=this.glow.frustumCulled=!1,this.standard.visible=this.glow.visible=!1,this.standard.castShadow=!!this.castsShadow,this.standard.receiveShadow=!0,this.standard.layers.enable(Xn),this.glow.layers.enable(Fe),this.glow.userData.skipBloomDepth=!0,this.visibleCount=0,this.helperCount=0,this.sleepCount=0,this.types.fill(-1),this.glowTypes.fill(-1),this.root.add(this.standard,this.glow)}setQuality(e){this.cap=e.crewCap,this.castsShadow=e.tier==="high",this.standard.castShadow=this.castsShadow}attack(e,t,i){!t||e<0||e>=Jn||(this.attackUnits[e]=t,this.attackTimes[e]=i)}cheer(e){this.cheerUntil=e+1.2}evolve(e,t,i){let s=this.lookup.get(e);return s!==void 0&&gl(this.evolutions[s],t,i)}quake(e,t){this.quakeAt=e,this.quakeScale=t?.35:1}clear(){this.cheerUntil=0,this.quakeAt=-1/0,this.attackUnits.fill(null);for(let e of this.evolutions)vl(e)}update(e,t,i,s,r,a=!1){let o=e.visualHelpers,l=Math.min(o?.length||0,this.cap??Jn),c=a||t<this.cheerUntil,h=t-this.quakeAt,u=h>=0&&h<.29,d=u?Math.sin(h/.29*Math.PI)*.32*this.quakeScale:0,f=h>=.29&&h<2,p=e.state?.settings?.reducedMotion?.35:1,y=a&&p<1?0:t;r.beginCrewEffects();let g=0;for(let v=0;v<l;v++){let x=o[v],_=this.lookup.get(x.helperId)??0,M=this.evolutions[_],S=M.shown=Pu(M,x.stage,t),C=t-M.at,I=C<wn,U=_*Sr+S-1,O=this.models[U],E=!O.solo&&Number.isInteger(x.slot)&&x.slot>=0&&x.slot<4?x.slot:-1,k=x.gx+(E<0?0:Av[E]),R=x.gy+(E<0?0:Rv[E]),B=x.onLower&&O.lift<Tv?-Be:0,j=O.size*Yf,$=(x.targetGx??x.gx)-k,J=(x.targetGy??x.gy)-R,le=$*$+J*J>.0025?Math.atan2($,J):(x.facing<0?-1:1)*Math.PI*.25,ue=x.attackAnim||0,Z=Math.min(O.attackTime??.74,O.attackInterval*.73),ie=this.attackUnits[v]===x?1-(t-this.attackTimes[v])/Z:0,de=Math.max(ue,ie);O.aim&&de>0&&(le=(x.facing<0?-1:1)*Math.PI/2);let ge=x.burnT>0,L=x.pose||(x.moving?"move":"idle");a?L="cheer":ge?L="stunned":I?(L="cheer",p===1&&(le+=Iu(C))):u?L="idle":f||L==="stunned"&&h>=0?L="stunned":L==="stunned"&&h<0?L="idle":c?L="cheer":L!=="sleep"&&L!=="stunned"&&L!=="cheer"&&(de>0?L="attack":L==="attack"&&(L=x.moving?"move":"idle"));let w=a||ge?0:I?Lu(C)*p:d;this.place(v,U,L,y,x.hopPhase??x.phase??0,de,k-K,B,R-K,le,j,void 0,w,r),ge&&r.burningHelper(this.unit.position.x,this.unit.position.y+O.starY*j+this.root.position.y,this.unit.position.z,t,v,p<1),(I||S>=5)&&r.crewEffect(this.unit,O,this.rig.matrices[0],B,C,S,x.phase??v,y*p),L==="sleep"&&(this.sleepX[g]=k,this.sleepY[g]=R,this.sleepH[g++]=B+this.rig.alt+.55*Math.max(1,O.size))}let m=Math.min(i?.count??0,xl);for(let v=0;v<m;v++){let x=i.actors[v],_=a?"cheer":u?"idle":f?"stunned":c?"cheer":x.pose;this.place(l+v,Rr,_,y,x.phase,0,x.x,x.y,x.z,x.yaw,.81,x.role,a?0:d,r)}let b=l+m;if(s){let v=qf+s.stage-1;this.place(b++,v,a?"cheer":s.pose,y,0,a?0:s.signal,s.x,s.y,s.z,s.drawYaw,jf,s.headYaw,a?0:s.jump,r),(s.age<wn||s.stage>=5)&&r.crewEffect(this.unit,this.models[v],this.rig.matrices[0],s.y,s.age,s.stage,38,y*p)}r.finishCrewEffects();for(let v=b;v<this.visibleCount;v++){for(let x=0;x<rn;x++)this.standardBatch.setPart(v*rn+x,null);for(let x=0;x<As;x++)this.glowBatch.setPart(v*As+x,null);this.types[v]=this.glowTypes[v]=-1}this.standardBatch.flush(),this.glowBatch.flush(),this.visibleCount=b,this.helperCount=l,this.sleepCount=g,this.standard.visible=this.glow.visible=b>0}place(e,t,i,s,r,a,o,l,c,h,u,d,f,p){let y=this.models[t],g=this.rig.update(y,i,s,r,a,d),m=this.rig,b=Math.sin(h),v=Math.cos(h),x=this.unit;o+=(m.x*v+m.z*b)*u,c+=(m.z*v-m.x*b)*u;let _=m.alt+m.lift*u+f;if(x.position.set(o,l+_,c),x.rotation.set(m.pitch,h+m.yaw,m.roll,"YXZ"),x.scale.setScalar(u),x.updateMatrix(),this.types[e]!==t){for(let U=0;U<rn;U++)this.standardBatch.setPart(e*rn+U,y.std[U]);this.glowBatch.setPart(e*As+1,y.glow[1]),this.types[e]=t}let M=i==="stunned"?Rr:t===Rr?-1:t;this.glowTypes[e]!==M&&(this.glowBatch.setPart(e*As,M<0?null:this.models[M].glow[0]),this.glowTypes[e]=M);for(let U=0;U<rn;U++)this.standardBatch.setMatrix(e*rn+U,this.matrix.multiplyMatrices(x.matrix,g[U]));M>=0&&this.glowBatch.setMatrix(e*As,this.matrix.multiplyMatrices(x.matrix,g[5])),y.glow[1]&&this.glowBatch.setMatrix(e*As+1,this.matrix.multiplyMatrices(x.matrix,g[6]));let S=this.contact;S.rotation.set(0,h,0),S.position.set(o,l+.012,c);let C=t===Rr?.52:t>=qf?.86:.67*u/Yf,I=C*Math.max(.45,1-_*.48/C);S.scale.set(i==="sleep"?I*.94:I,1,i==="sleep"&&t!==Rr?I*1.5:I),S.updateMatrix(),p.crewEffectShadow(S.matrix,Math.max(.2,1-_*1.32))}dispose(){this.root.remove(this.standard,this.glow),this.standardBatch.dispose(),this.glowBatch.dispose(),this.standardMaterial.dispose(),this.glowMaterial.dispose();for(let e of this.models){for(let t of e.std)t?.geometry.dispose();for(let t of e.glow)t?.geometry.dispose()}}};var Kn=Math.PI*2,bl="#ead3ae",_l=["#568ebf","#a0def3","#c9f7ff"],Cr=["#a07ad9","#c8a0ff","#e7ceff"],Rs=["#485164","#667285","#8594a4"],Ra="#535b65",ku="#a57250",Nu=class{constructor(){this.solid=[],this.glow=[]}paint(e,t,i=!1,s=!1){let r=e.attributes.position.count,a=new se(t),o=new Float32Array(3*r);for(let l=0;l<r;l++)a.toArray(o,l*3);e.setAttribute("color",new Re(o,3)),e.setAttribute("flow",new Re(new Float32Array(r).fill(Number(s)),1)),(i?this.glow:this.solid).push(e)}box(e,t,i,s,r,a,o,l=0,c=!1,h=!1){this.paint(new ut(r,a,o).rotateZ(l).translate(t,i,s),e,c,h)}pebble(e,t,i,s,r,a,o,l=0,c=!1){this.paint(new ii(1).scale(r,a,o).rotateZ(l).translate(t,i,s),e,c)}column(e,t,i,s,r,a,o,l=6,c=0,h=!1){this.paint(new je(r,a,o,l).rotateZ(c).translate(t,i,s),e,h)}pipe(e,t,i,s,r,a,o,l){this.paint(new je(r,r,a,8,1,!0).rotateZ(o).translate(t,i,s),e),this.paint(new ni(r*.59,r,8).rotateX(-Math.PI/2).rotateZ(o).translate(t-Math.sin(o)*a/2,i+Math.cos(o)*a/2,s),l)}tube(e,t,i,s=5,r=i.length+2){let a=new Gi(i.map(([o,l,c])=>new A(o,l,c)));this.paint(new wi(a,r,t,s,!1),e)}lathe(e,t,i,s,r,a=!1){let o=r.map(([l,c])=>new re(l,c));this.paint(new Vi(o,8).translate(t,i,s),e,a)}gem(e,t,i,s,r,a,o,l){let c=new je(r*.72,r,a*.66,5).translate(0,a*.33,0),h=new Wi(r*.72,a*.34,5).translate(0,a*.83,0);this.paint(c.rotateZ(o).translate(t,i,s),e[1],l),this.paint(h.rotateZ(o).translate(t,i,s),e[2],l)}mushroom(e,t,i,s,r,a=!1){this.column(a?"#a2b7a0":"#ded2ab",e,t+s*.22,i,s*.085,s*.13,s*.44,6,-.12),this.lathe(r,e+s*.025,t+s*.43,i,[[0,0],[.41*s,0],[.38*s,.11*s],[.22*s,.24*s],[0,.28*s]],a),this.pebble(a?"#eeffd9":"#ffe8bf",e-s*.14,t+s*.62,i+s*.19,s*.064,s*.033,s*.06,0,a)}arch(e,t,i,s,r=!1){for(let a=0;a<t;a++){if(r&&a===1)continue;let o=(a+.5)*Math.PI/t;this.box(s[a%s.length],Math.cos(o)*e,Math.sin(o)*e,.12,e*Math.PI/t*.93,i,i*1.3,o-Math.PI/2)}for(let a of[-1,1])this.box(s[0],a*e,-.09,.13,i*1.5,.16,i*1.55,a*.07)}spiral(e,t,i,s,r){let a=[];for(let o=0;o<=13;o++){let l=o*.74,c=s*(.1+.9*o/13);a.push([e+c*Math.cos(l),t+c*Math.sin(l),i])}this.tube(r,s*.1,a,4,14)}gear(e,t,i,s,r,a=0){this.paint(new ni(s*.36,s,10).rotateZ(a).translate(e,t,i),r);for(let o=0;o<8;o++){let l=o*Kn/8+a;this.box(o%2?Ra:r,e+Math.cos(l)*s,t+Math.sin(l)*s,i,s*.45,s*.35,s*.27,l)}this.box(Ra,e,t,i-.03,s*1.55,s*.16,s*.25,a+.25)}disc(e,t,i,s,r,a,o=12,l=!1){this.paint(new je(r,r*.92,a,o).rotateX(Math.PI/2).translate(t,i,s),e,l)}hoop(e,t,i,s,r,a,o=Kn){this.paint(new Vt(r,a,5,14,o).translate(t,i,s),e)}finish(){let e=t=>{if(!t.length)return null;let i=_t(t);for(let s of t)s.dispose();return i};return{solid:e(this.solid),glow:e(this.glow)}}},Uv={hangingRoots(n){n.tube("#90502f",.085,[[-.41,.62,0],[-.26,.38,.14],[-.1,.1,.22],[-.16,-.38,.1]]),n.tube("#bd7849",.048,[[-.17,.28,.18],[.04,.06,.22],[.24,-.28,.12]]),n.tube("#aa6139",.066,[[.38,.58,0],[.28,.3,.17],[.34,-.13,.22],[.21,-.45,.07]])},pebbles(n){n.pebble("#ad906f",-.27,-.06,.1,.3,.18,.18,-.3),n.pebble("#d9b98c",.12,.05,.18,.25,.21,.16,.24),n.pebble("#8d7162",.43,-.14,.13,.17,.12,.14,-.25)},toadstools(n){n.mushroom(-.26,-.26,.26,.53,"#bf6243"),n.mushroom(.2,-.22,.22,.72,"#e68a59"),n.pebble("#996845",-.02,-.22,.04,.61,.14,.28)},greatRoots(n){n.tube("#955633",.2,[[-1.05,.96,-.12],[-.83,.64,.09],[-.26,.5,.27],[.22,.06,.28],[.94,-.63,.12]]),n.tube("#c08049",.11,[[-.4,.53,.22],[-.32,.09,.36],[-.74,-.34,.36],[-.7,-.88,.03]]),n.tube("#b77342",.1,[[.25,.04,.26],[.64,.09,.17],[1,.31,.15],[1.45,.18,-.07]]),n.tube("#825038",.075,[[-.56,-.23,.27],[-.22,-.55,.26],[.18,-.78,.05]])},sandstoneArch(n){n.arch(.39,7,.18,["#d7a46f","#c48c59","#f1bb81"])},shellFossil(n){n.pebble("#ad8059",0,.04,.09,.48,.33,.17),n.spiral(0,.03,.25,.27,"#f7deab")},amberDrops(n){n.pebble("#a97552",0,.15,.07,.53,.15,.18,.1);for(let e=0;e<3;e++)n.pebble(e%2?"#f59130":"#ffbd57",(e-1)*.25,.03-e*.08,.25,.1,.17+.04*e,.11)},windArch(n){n.arch(.89,11,.29,["#ca945f","#ecb584","#d3a170"]),n.pebble("#edb277",-.91,.35,.32,.25,.33,.15,-.39),n.pebble("#a56547",.87,.17,.27,.29,.22,.18,.39)},potsherds(n){for(let e=0;e<4;e++){let t=(e-1.5)*.25,i=Math.sin(e*2)*.12;n.box(e%2?"#b96854":"#d88160",t,i,.13,.21,.25,.11,e*.6-.76),n.box("#efd5a8",t,i+.03,.19,.15,.038,.021,e*.6-.76)}},clayPipes(n){n.pipe("#b55d4b",-.19,.05,.12,.16,.65,.62,"#f49b6b"),n.pipe("#d7906f",.24,-.02,.22,.12,.42,-.47,"#ffbc93")},stalactites(n){n.pebble("#976056",0,.32,.08,.56,.12,.22);for(let e=0;e<4;e++)n.column(e%2?"#c28b73":"#d9a791",(e-1.5)*.25,.09-e%3*.06,.18,.1,0,.44+e%3*.14,5,.07*e)},buriedJar(n){n.lathe("#b86a50",-.03,-.34,.16,[[.26,0],[.49,.2],[.53,.46],[.37,.71],[.24,.82],[.31,.88],[.23,.92],[.2,.81]]),n.tube("#d69770",.058,[[-.38,.3,.37],[-.63,.38,.35],[-.67,.11,.34],[-.5,0,.31]]),n.box("#f0b77e",-.03,.16,.57,.64,.05,.1,-.05),n.pebble("#996857",.45,-.23,.32,.39,.25,.28)},fossilRelief(n){n.pebble("#a68b6d",0,.04,.11,.51,.42,.18,.29),n.spiral(0,.05,.28,.3,bl)},fossilRibs(n){for(let e=0;e<3;e++){let t=(e-1)*.26;n.tube(bl,.047,[[t-.12,.24,.06],[t+.08,.15,.2],[t+.13,-.02,.25],[t-.01,-.23,.13]])}},fossilTeeth(n){n.box("#947c63",0,.16,.1,.88,.19,.22,-.11);for(let e=0;e<4;e++)n.column(bl,(e-1.5)*.18,-.014-.014*e,.2,.083,.017,.28+.08*(e%2),5,.34-e*.17)},greatFossil(n){for(let e=0;e<4;e++){let t=e*.25-.92;n.tube(e%2?"#f3deba":bl,.07,[[t,.52,.1],[t+.32,.34,.29],[t+.31,-.12,.34],[t+.12,-.53,.19]],4,5)}n.spiral(.74,-.03,.32,.41,"#f5d9a5")},icicles(n){for(let e=0;e<4;e++)n.column(_l[e%3],(e-1.5)*.24,.16-.09*(e%3),.19,.12,.006,.48+.18*(e%3),5,-.08*e)},iceCluster(n){for(let e=0;e<3;e++)n.gem(_l,(e-1)*.23,-.3,.23,.13,.48+.21*(e%2),(1-e)*.46,!1)},rimePlate(n){n.pebble("#729dbe",0,.05,.09,.57,.31,.19,-.28),n.pebble("#d3f0fb",.02,.09,.17,.55,.18,.2,-.2)},frozenTusk(n){n.pebble("#6da8cf",0,-.04,.14,.77,.54,.32,.14),n.tube("#fff5de",.1,[[-.53,-.22,.23],[-.31,-.26,.4],[.1,-.1,.47],[.4,.22,.38],[.48,.43,.27]]),n.gem(_l,-.53,-.22,.24,.14,.62,.47,!1),n.gem(_l,.3,-.29,.21,.16,.52,-.45,!1)},brickArch(n){n.arch(.41,8,.18,["#b36951","#92543e","#c78462"],!0)},oldRails(n){for(let e=0;e<4;e++)n.box("#94684e",(e-1.5)*.24,(e-1.5)*.048,.12,.1,.39,.12,-.25);n.box(Ra,0,.1,.23,1.04,.063,.09,.2),n.box("#89949e",0,-.13,.23,1.04,.06,.09,.2)},oldCog(n){n.gear(0,.06,.2,.34,ku,.2)},brokenLamp(n){n.box(Ra,-.1,.3,.15,.42,.08,.17,-.25),n.column(ku,.03,.11,.3,.14,.16,.1,6,-.17),n.column("#837451",.05,-.03,.3,.13,.085,.22,6,-.17),n.box("#62594c",.04,-.035,.4,.05,.3,.06,-.17)},ruinedGate(n){n.arch(.82,10,.31,["#b07555","#865a49","#c9956f"],!0),n.box("#935941",-.8,-.26,.15,.4,.32,.46,-.06),n.box("#c38461",.85,-.26,.15,.38,.32,.48,.14),n.box("#775346",.14,-.34,.28,.59,.31,.4,-.28),n.box(ku,0,.89,.32,.24,.24,.11,Math.PI/4)},glowMushrooms(n){n.mushroom(-.25,-.26,.14,.63,"#51dda5",!0),n.mushroom(.23,-.24,.27,.88,"#81f5ba",!0)},glowShelves(n){n.pebble("#426c62",-.17,.04,.09,.42,.29,.14,-.2),n.pebble("#47c6ae",-.17,.17,.27,.43,.083,.24,-.11,!0),n.pebble("#8ce7a7",.15,-.075,.23,.37,.077,.22,.16,!0)},vines(n){n.tube("#4f9e74",.044,[[-.35,.52,.04],[-.15,.24,.15],[.16,.01,.26],[.32,-.31,.1]]);for(let e=0;e<4;e++)n.pebble(e%2?"#88b977":"#6aa774",-.24+.18*e,.29-e*.14,.23,.14,.06,.09,(e%2-.5)*1.2)},sporeKnots(n){for(let e=0;e<4;e++)n.pebble(e%2?"#6ad4b5":"#aedf88",(e-1.5)*.2,.17*Math.sin(e*2),.23,.13,.14,.12,0,e%2===0)},umbrellaMushroom(n){n.pebble("#467e68",-.08,-.34,.12,.77,.24,.4),n.mushroom(-.12,-.35,.21,1.65,"#67efb1",!0),n.mushroom(.66,-.33,.25,.73,"#56caba",!0)},crystalCluster(n){n.pebble("#615375",0,-.29,.16,.57,.16,.25);for(let e=0;e<3;e++)n.gem(Cr,(e-1)*.25,-.25,.26,.13,[.56,.79,.51][e],(1-e)*.43,!0)},crystalFans(n){for(let e=0;e<3;e++)n.gem(Cr,-.06,-.24,.18+e*.07,.12,.58+.08*e,.62-.77*e,e!==0)},crystalNodule(n){n.pebble("#7e6489",0,.07,.11,.48,.31,.19,-.22),n.pebble("#c68bed",.04,.08,.27,.23,.19,.12,.31,!0),n.pebble("#f3cdff",-.19,.04,.25,.11,.1,.07,.24,!0)},geodeVault(n){n.pebble("#594666",0,-.32,.12,1.08,.29,.4,.15);for(let e=0;e<5;e++){let t=(e-2)*.37;n.gem(Cr,t,-.36,.23+.05*(e%2),.18,[1.18,.98,.73,1.16,.85][e],-.55*t,!0)}},hexColumn(n){n.column(Rs[0],-.24,0,.17,.26,.26,.86,6,-.08),n.column(Rs[2],.21,-.12,.23,.19,.2,.57,6,.05)},columnSteps(n){for(let e=0;e<3;e++)n.column(Rs[e],(e-1)*.26,-.19+e*.14,.18,.19,.19,.24+e*.28)},basaltRubble(n){n.pebble(Rs[0],-.27,-.1,.14,.3,.2,.2,.37),n.column(Rs[1],.2,.1,.23,.24,.22,.62,6,-.81),n.pebble(Rs[2],.42,-.19,.19,.22,.1,.12)},columnGrove(n){for(let e=0;e<5;e++){let t=[1.3,.64,1.66,1.05,.79][e];n.column(Rs[e%3],(e-2)*.36,-.46+t*.5,.18+.065*(e%2),.24,.26,t,6,.04*(e-2))}},lavaFall(n){n.pebble("#613b39",-.22,.66,.08,.34,.18,.23),n.pebble("#4a353d",.32,-.55,.12,.41,.18,.27),n.box("#ff7a37",-.09,.16,.2,.23,1.06,.045,-.12,!0,!0),n.box("#ffc25e",.12,-.2,.22,.14,1.05,.045,-.15,!0,!0)},obsidianSpikes(n){let e=["#31233c","#443150","#705482"];n.gem(e,-.19,-.29,.23,.13,.68,.46,!1),n.gem(e,.19,-.28,.2,.12,.54,-.38,!1),n.pebble("#35273f",-.01,-.27,.12,.53,.13,.26)},lavaBulbs(n){n.pebble("#57373c",0,.01,.12,.5,.28,.26,.26),n.pebble("#ff8f3c",-.17,.02,.32,.12,.085,.09,0,!0),n.pebble("#ffca6a",.18,.11,.32,.1,.09,.08,0,!0)},lavaPool(n){n.pebble("#684242",0,-.18,.19,1.08,.27,.51),n.pebble("#fa7134",0,-.12,.25,.91,.22,.48,0,!0),n.pebble("#ffb952",-.14,-.05,.31,.68,.17,.43,0,!0);for(let e=0;e<3;e++)n.pebble("#ffe699",-.4+.39*e,.05+.12*(e%2),.44,.085,.08,.065,0,!0)},sporeOrb(n){n.tube("#5b9b99",.065,[[-.35,-.31,.02],[-.22,-.16,.21],[-.1,.08,.33]]),n.pebble("#68ffda",0,.2,.28,.31,.32,.26,.08,!0);for(let e=0;e<4;e++)n.pebble("#d6fff9",Math.sin(e*2)*.27,-.05+e*.15,.47,.08,.07,.07,0,!0)},floatingShards(n){for(let e=0;e<4;e++)n.pebble(e%2?"#e0beff":"#a78ffb",(e-1.5)*.26,Math.sin(e*1.95)*.22,.3,.12,.29-.035*e,.105,.49*(e-1.5),!0)},iceRingFragment(n){n.paint(new Vt(.36,.09,5,10,4.3).rotateZ(-.75).rotateX(.32).translate(0,.08,.23),"#9cd7f7"),n.paint(new Vt(.48,.05,5,9,2.9).rotateZ(.4).rotateX(.32).translate(0,.08,.24),"#d1f6ff")},gearWreck(n){n.gear(.11,.21,.23,.49,"#c19562",-.28),n.box("#717582",-.18,-.29,.25,.79,.12,.22,-.33),n.box("#a17e58",.46,-.05,.35,.2,.12,.12,.43)},magmaVent(n){for(let e=0;e<3;e++){let t=(e-1)*.27;n.column("#553a49",t,-.15,.14,.13,.22,.42+e%2*.18,6,.11*(e-1)),n.box("#ff9548",t,.12+e%2*.065,.17,.09,.32+e%2*.19,.065,-.14*(e-1),!0,!0)}},riftCompass(n){n.paint(new je(.43,.48,.21,10).rotateX(Math.PI/2).translate(0,.04,.13),"#2f374f"),n.paint(new Vt(.352,.042,5,12).translate(0,.04,.268),"#a380cf"),n.paint(new Vt(.276,.019,4,12).translate(0,.04,.292),"#79e0d5",!0),n.pebble("#a6f8e2",.022,.055,.33,.11,.31,.07,-.46,!0),n.pebble("#c4a8fd",-.17,-.035,.29,.074,.18,.055,.47,!0),n.pebble("#fda777",.2,.06,.29,.055,.16,.05,-.34,!0)},shiftClock(n){n.box("#3d4554",0,.03,.14,1.15,.7,.29),n.box("#e4aa4d",0,.34,.3,1.1,.077,.07),n.box("#e4aa4d",0,-.27,.3,1.1,.077,.07),n.box("#131d31",0,.035,.294,1.01,.49,.071);for(let e=0;e<3;e++)n.box("#ffe2a0",-.27,.17-e*.139,.342,.207,.031,.026,0,!0);n.box("#ffe2a0",-.173,.033,.343,.031,.28,.027,0,!0),n.paint(new ni(.107,.15,12).scale(.76,1.02,1).translate(.016,.031,.343),"#ffe2a0",!0),n.paint(new ni(.074,.091,12).translate(.323,.023,.343),"#fba552",!0),n.box("#fba552",.323,.125,.343,.058,.03,.03,0,!0),n.box("#fba552",.336,.035,.343,.018,.071,.03,-.67,!0)},cautionBrace(n){n.box("#3f4855",0,0,.16,1.37,.41,.32),n.box("#cd892e",0,0,.337,1.27,.306,.09);for(let e=-2;e<=2;e++)n.box("#273344",e*.228,0,.392,.105,.336,.025,-.43);for(let e of[-.615,.615])n.box("#7c8d9c",e,0,.382,.121,.39,.12),n.pebble("#ffe780",e,.1,.463,.05,.049,.049,0,!0)},surveyStake(n){n.box("#916141",0,0,.09,.11,1.05,.17,-.1);for(let e=0;e<3;e++)n.box("#e1bc85",-.02+.025*e,-.2+e*.21,.19,e===1?.14:.24,.05,.03)},hempCoil(n){n.box(Ra,0,.19,.12,.4,.13,.28);for(let e=0;e<3;e++)n.hoop(e%2?"#af8b5f":"#bf986d",-.13+.13*e,-.04,.18+e*.028,.23,.043)},oreCradle(n){n.box("#704c38",0,-.18,.18,.73,.21,.33);for(let e=-1;e<=1;e++)n.pebble(e?"#869389":"#bda474",e*.22,-.02,.19,.17,.2,.19,e*.42);n.box("#c29865",0,-.1,.37,.79,.12,.08)},oilFlask(n){n.lathe("#a7774b",0,-.37,.18,[[.17,0],[.24,.1],[.22,.39],[.1,.46],[.09,.54]]),n.column("#55656a",0,.2,.18,.14,.14,.09),n.hoop("#7c6a54",.18,.04,.18,.15,.035)},headWheel(n){for(let e of[-1,1])n.box("#81583c",e*.55,-.48,.09,.21,1.5,.26,-e*.42);n.hoop("#ac8156",0,.16,.33,.78,.115);for(let e=0;e<4;e++)n.box("#927553",0,.16,.32,1.5,.083,.11,e*Math.PI/4);n.disc("#56646a",0,.16,.43,.19,.17),n.box("#9b896c",.87,-.32,.27,.052,1.22,.05)},aditDoors(n){n.box("#433e38",0,0,.06,1.69,1.48,.16);for(let e=0;e<6;e++)n.box(e%2?"#927354":"#7e6247",(e-2.5)*.25,-.01,.17,.235,1.3,.12);for(let e of[-1,1])n.box("#af885e",e*.4,-.13,.27,.11,1.16,.1,-e*.55),n.box("#a78c68",e*.82,.02,.22,.13,1.58,.14);n.box("#b49068",0,.76,.21,1.93,.19,.24)},haulBucket(n){n.hoop("#736b58",0,.38,.18,.56,.067,Math.PI),n.lathe("#97724e",0,-.7,.14,[[.37,0],[.62,.17],[.67,.94],[.53,.99]]);for(let e of[-.46,.17])n.column("#596468",0,e,.15,e>0?.71:.57,e>0?.68:.54,.12,10);for(let e=-1;e<=1;e++)n.pebble("#8f9590",e*.29,.23,.22,.23,.21,.17,e)},curlFern(n){n.spiral(0,.1,.14,.32,"#83a684"),n.tube("#638e70",.061,[[.29,.12,.13],[.23,-.15,.12],[.04,-.42,.03]])},bellPods(n){n.tube("#648776",.05,[[-.45,.36,.04],[0,.28,.18],[.42,.46,.02]]);for(let e=-1;e<=1;e++)n.lathe(e?"#a6aaa8":"#c79598",e*.24,-.24+.08*e*e,.21,[[.16,0],[.19,.06],[.12,.2],[.04,.4]])},gillRosette(n){for(let e=0;e<6;e++){let t=e*Kn/6;n.pebble(e%2?"#81a798":"#a4b78d",.19*Math.sin(t),.19*Math.cos(t),.15,.12,.23,.1,-t)}n.disc("#daca98",0,0,.24,.1,.09,7)},seedRaft(n){n.pebble("#65887b",0,-.11,.11,.46,.19,.21,.16);for(let e=-1;e<=1;e++)n.pebble("#b3aa8b",e*.24,.05+.05*e,.23,.11,.16,.1,-.35)},moonBlossom(n){for(let e=0;e<7;e++){let t=e*Kn/7;n.pebble(e%2?"#b794aa":"#a694b1",.49*Math.sin(t),.49*Math.cos(t),.13,.32,.53,.16,-t)}n.disc("#657c76",0,0,.33,.38,.19,10);for(let e=0;e<5;e++)n.pebble("#d4c797",.2*Math.cos(e*Kn/5),.2*Math.sin(e*Kn/5),.46,.086,.1,.06,0,!0)},sporeOrgan(n){n.pebble("#537e76",0,-.57,.08,1,.24,.27);for(let e=0;e<5;e++){let t=1.48-e*.2;n.lathe(e%2?"#93a795":"#759e99",(e-2)*.29,-.57,.15,[[.12,0],[.1,t*.66],[.2,t*.88],[.22,t],[.135,t]]),n.column("#5e7f7a",(e-2)*.29,t-.57-.035,.15,.135,.13,.04,8)}},seedLantern(n){n.tube("#648b7d",.11,[[-.85,.09,.03],[-.68,.76,.12],[0,.83,.21],[.05,.53,.25]]),n.lathe("#bb9caa",.05,-.63,.18,[[.07,0],[.41,.21],[.53,.6],[.38,.99],[.09,1.18]]);for(let e=-1;e<=1;e++)n.pebble("#bfc4a2",.05+.21*e,-.02,.57,.055,.28,.06,.16*e,!0)},prismClasp(n){n.gem(Cr,0,-.41,.12,.2,.86,-.18,!1),n.box("#a7936d",.07,0,.26,.44,.14,.1,.15)},splitLens(n){n.hoop("#a19179",0,0,.14,.32,.056);for(let e of[-1,1])n.pebble("#95b6cd",.11*e,.05*e,.15,.12,.24,.08,-.28)},sampleComb(n){n.box("#81758b",0,-.21,.08,.83,.15,.19,.08);for(let e=0;e<4;e++)n.gem(Cr,(e-1.5)*.18,-.18,.13,.08,.24+e*.11,-.12,!1)},pendulum(n){n.box("#a38d76",0,.23,.12,.045,.64,.05),n.pebble("#b6a2d0",0,-.21,.15,.22,.31,.14),n.disc("#827587",0,.43,.12,.11,.14,8)},orreryLens(n){n.hoop("#ac956e",0,0,.18,.84,.091),n.paint(new Vt(.67,.055,4,16).rotateY(.86).rotateZ(-.48).translate(0,0,.29),"#9e91a8"),n.pebble("#9eb0d2",0,0,.25,.37,.43,.23,-.42),n.disc("#d9be97",.59,.59,.22,.13,.15,8),n.box("#827889",0,-.8,.09,.68,.19,.24)},tuningFork(n){for(let e of[-1,1])n.gem(Cr,e*.46,-.32,.19,.22,1.4,0,!1),n.box("#a69585",e*.46,-.26,.2,.51,.15,.48);n.box("#786c80",0,-.43,.16,1.23,.27,.32),n.column("#91889a",0,-.7,.14,.18,.16,.39)},prismHarp(n){n.tube("#998879",.1,[[-.72,-.65,.1],[-.81,.48,.14],[-.63,.87,.16],[.77,-.29,.13],[.53,-.63,.1],[-.72,-.65,.1]],6,12);for(let e=0;e<5;e++)n.box("#aba2c8",-.55+e*.23,.05-e*.085,.17,.045,1.13-e*.17,.07);n.pebble("#c4a4cd",-.7,.67,.25,.17,.22,.11)},anchorScrew(n){n.column("#718998",0,.02,.14,.09,.07,.77,6,-.28);for(let e=-1;e<=1;e++)n.box("#abc2c9",e*.06,e*.19,.22,.28,.075,.15,.12)},firnMarker(n){n.box("#6b879b",0,0,.11,.09,.89,.16),n.box("#b39b7d",.14,.26,.16,.39,.23,.11,-.08),n.pebble("#bfd7da",-.03,-.33,.17,.29,.14,.18)},snowCornice(n){for(let e=-1;e<=1;e++)n.pebble(e?"#aec9d0":"#d3dbd8",e*.3,-.03+e*.07,.15,.29,.16,.2,.22);n.column("#97b6c6",.22,-.2,.17,.11,.015,.31,5)},sledRunner(n){for(let e of[-1,1])n.tube("#8796a4",.056,[[-.48,e*.12,.1],[.12,e*.12,.17],[.4,e*.12+.08,.18],[.48,e*.12+.2,.1]]);for(let e of[-.29,.15])n.box("#b79e7c",e,0,.15,.09,.41,.09)},polarRose(n){n.disc("#647f95",0,0,.08,.84,.17),n.hoop("#abc0bf",0,0,.21,.7,.055);for(let e=0;e<8;e++){let t=e*Kn/8,i=e%2?.27:.39;n.pebble(e%2?"#90afbf":"#c5cfb6",i*Math.sin(t),i*Math.cos(t),.23,.13,i,.08,-t)}n.disc("#bac6b9",0,0,.29,.13,.1,8)},sealedHatch(n){n.disc("#65849b",0,0,.07,.96,.17,8),n.disc("#9fb7c0",0,0,.15,.78,.12,8),n.disc("#718a9d",0,0,.24,.62,.09,8),n.hoop("#b2bec3",0,0,.33,.34,.055);for(let e=0;e<3;e++)n.box("#b4a78d",0,0,.34,.67,.054,.06,e*Math.PI/3);for(let e of[-1,1])n.box("#919da2",e*.78,0,.2,.17,.57,.15)},iceBell(n){n.box("#698195",0,.76,.05,1.23,.2,.24),n.lathe("#94b6ca",0,-.49,.19,[[.58,0],[.64,.11],[.43,.32],[.32,.92],[.16,1.16]]),n.pebble("#b6c9c8",0,-.53,.21,.18,.2,.16),n.hoop("#8694a0",0,.66,.18,.2,.056)},valveTap(n){n.pipe("#71858a",0,0,.09,.13,.78,.18,"#47565e"),n.hoop("#ba8664",.01,.02,.33,.24,.052),n.box("#b29274",.01,.02,.32,.46,.055,.06,.62)},oilGauge(n){n.disc("#616d76",0,0,.13,.36,.18),n.disc("#c7b99a",0,0,.25,.29,.07),n.box("#a76f53",.055,.075,.3,.048,.24,.035,-.58)},coilSpring(n){let e=[];for(let t=0;t<=22;t++)e.push([-.38+.76*t/22,.18*Math.sin(t*.98),.2+.13*Math.cos(t*.98)]);n.tube("#b39b7f",.047,e,4,25)},relayBox(n){n.box("#687980",0,0,.14,.56,.79,.25);for(let e=0;e<3;e++)n.box("#9fad9f",0,.2-.16*e,.28,.37,.046,.06);n.disc("#dfb681",.16,-.22,.28,.053,.07,6,!0)},turbineFan(n){n.disc("#475b65",0,0,.1,.95,.18),n.hoop("#a28769",0,0,.27,.84,.092);for(let e=0;e<6;e++){let t=e*Kn/6;n.pebble(e%2?"#99aaa8":"#899ba0",.43*Math.sin(t),.43*Math.cos(t),.29,.24,.38,.09,-t+.38)}n.disc("#c09c6e",0,0,.38,.21,.14)},pressureTank(n){n.lathe("#a4856b",0,-.87,.12,[[.3,0],[.52,.19],[.53,1.26],[.38,1.47],[.14,1.53]]);for(let e of[-.44,.31])n.column("#6c8084",0,e,.13,.56,.56,.105,10);n.disc("#c3b995",0,.16,.65,.19,.09),n.box("#805d4d",.03,.18,.71,.034,.2,.04,-.57)},pistonPress(n){for(let e of[-.67,.67])n.column("#73878c",e,-.02,.15,.13,.15,1.51);for(let e of[-.72,.71])n.box("#94785b",0,e,.16,1.71,.23,.36);n.column("#8b9a99",0,.36,.21,.19,.14,.51),n.box("#b39573",0,.04,.2,.76,.24,.37),n.box("#6a7881",0,-.46,.2,.89,.22,.37)},slagCup(n){n.lathe("#896c62",0,-.28,.11,[[.16,0],[.29,.08],[.36,.4],[.28,.42]]),n.column("#d78a60",0,.11,.12,.27,.26,.045,8,!0)},ventGrille(n){n.box("#5c5159",0,0,.09,.77,.54,.18);for(let e=-1;e<=1;e++)n.box("#b48370",0,e*.15,.21,.59,.063,.08,-.08)},clinkerBud(n){for(let e=-1;e<=1;e++)n.column(e?"#765b61":"#8c6460",e*.2,-.05,.12,.15,.14,.53+.17*e,5,-.21*e);n.box("#d7946b",.01,.09,.25,.064,.3,.05,.1,!0)},quenchFin(n){for(let e=-1;e<=1;e++)n.box("#93796c",e*.19,0,.17,.08,.59-.1*e,.34,-.16);n.box("#68585d",0,-.24,.11,.74,.16,.24)},kilnMouth(n){n.disc("#684b51",0,-.02,.09,.87,.18,10),n.disc("#a76853",0,-.01,.18,.66,.1,10),n.disc("#69474a",0,-.01,.25,.53,.09,10),n.arch(.79,9,.25,["#91726b","#7c6262","#aa7b68"]);for(let e=-2;e<=2;e++)n.box("#d99569",e*.18,-.05,.31,.065,.63-.09*Math.abs(e),.05,0,!0);n.box("#887066",0,-.61,.2,1.76,.21,.32)},castingLadle(n){n.hoop("#92766c",0,.21,.12,.62,.087,Math.PI),n.lathe("#966e64",0,-.69,.21,[[.31,0],[.54,.12],[.7,.73],[.58,.82]]),n.column("#cc8b61",0,.1,.22,.55,.54,.045,9,!0);for(let e of[-1,1])n.disc("#675965",e*.64,.11,.22,.16,.16,8)},heatExchanger(n){n.box("#5e515a",0,0,.08,1.6,1.32,.2);for(let e=-2;e<=2;e++)n.column(e%2?"#ac7866":"#937168",e*.27,0,.25,.11,.11,1.39,7);for(let e of[-.62,.62])n.box("#80646a",0,e,.3,1.78,.23,.31);n.disc("#c49870",0,.61,.48,.17,.09,8)},runePillar(n){n.column("#674b79",0,0,.05,.28,.37,2.21),n.column("#8b6896",0,1.07,.05,.39,.28,.22),n.column("#4d385d",0,-1.05,.09,.3,.48,.24),n.box("#4b2f63",0,.05,.365,.39,1.26,.13);for(let e=0;e<3;e++){let t=.42-e*.39,i=e===1?"#ffa3fc":"#c47dff";n.box(i,0,t,.444,.054,.24,.044,0,!0),n.box(i,-.067,t+.018,.444,.17,.044,.044,-.69,!0),n.box(i,.065,t-.018,.444,.17,.044,.044,.69,!0)}}};function Zf(n,e=!1){let t=new Nu;return e&&t.disc("#6b685f",0,-.14,-.14,.29,.58,8),Uv[n](t),t.finish()}var $n=-6.08,Ml=30,kv=17,Kf=20,Pr=Ml+Kf+1,Nv=24,$f=Pr*2+Math.ceil(Pr/12)+4,Ov=14.5,an=96;function on(n){return Number.isInteger(n?.round)&&n.pattern?n.pattern:globalThis.DigGame?.Config?.BIOMES?.[n?.biome]?.pattern??n?.pattern??"stone"}function Ji(n,e,t,i){let s=Math.imul(n+1,2654435761)^Math.imul(e,2246822519)^Math.imul(t+1,3266489917)^Math.imul(i+1,668265263);return s=Math.imul(s^s>>>16,2146121005),s=Math.imul(s^s>>>15,2221713035),((s^s>>>16)>>>0)/4294967296}function Bv(n,e,t,i,s,r,a){if(Ji(n,e,t,0)>=r)return null;let o=Math.floor(e/4)*4;if((s.prop||s.props)&&e-o===Math.floor(Ji(n,o,t,1)*4)){let p=s.props;return p?p[(Math.abs(o/4)+t)%p.length]:s.prop}let l=i.props.length;if(!l)return null;let c=Number.isInteger(a)&&l>=3,h=c?l-1:l,u=Math.floor(e/h)*h,f=(Math.floor(Ji(n,u,t,2)*h)+e-u)%h;return i.props[c?(f+a)%l:f]}function Fv(n,e){return e>=1&&e%12===2?Math.floor(Ji(n,e,2,0)*2):-1}function Bu(n,e,t){let i=new Rt(n,e,t);return i.frustumCulled=!1,i.count=0,i.instanceMatrix.setUsage(Pe),i.userData.skipBloomDepth=!0,i}function Fu(n){n.setColorAt(0,new se),n.instanceColor.setUsage(Pe)}function Ou(n){n.visible=n.count>0,n.visible&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}function zv(n,e,t){let i=new ot(Ov,Be),s=new Ct(new Float32Array(Pr*2),1),r=new Ct(new Float32Array(Pr*2*3),3);i.setAttribute("aCourse",new Ct(new Float32Array(Pr*2*3),3).setUsage(Pe)),i.setAttribute("aPhase",s.setUsage(Pe)),i.setAttribute("aSeam",r.setUsage(Pe));let a=new st({map:n.shaftWall.map,bumpMap:n.shaftWall.bumpMap,bumpScale:.057,roughness:.94,envMapIntensity:.13});a.onBeforeCompile=l=>{l.uniforms.uMantleStrength=e,l.uniforms.uMantleColor=t,l.vertexShader=`varying float vShaftY; attribute float aPhase; attribute vec3 aSeam; attribute vec3 aCourse; varying vec3 vCourse; varying vec3 vSeam; varying vec2 vPanel;
`+l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vShaftY = (modelMatrix * instanceMatrix * vec4(position, 1.0)).y;
        vPanel = uv;
        vSeam = aSeam;
        vCourse = vec3(aCourse.x, aCourse.y + uv.y, aCourse.z);
        vMapUv = vec2(uv.x * 3.9, (aPhase + uv.y) * .125);
        #ifdef USE_BUMPMAP
          vBumpMapUv = vMapUv;
        #endif`),l.fragmentShader=`uniform float uMantleStrength; uniform vec3 uMantleColor; varying float vShaftY; varying vec3 vSeam; varying vec3 vCourse; varying vec2 vPanel;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        // World-anchored relief: courses, folded beds, scales, escarpments and chevrons.
        float style = vCourse.x;
        vec2 p = vec2(vPanel.x * 6.5, vCourse.y * .50) / vCourse.z;
        float line;
        float shade;
        if (style < .5) {
          vec2 brick = fract(vec2(p.x + .5 * mod(floor(p.y), 2.), p.y));
          vec2 edge = min(brick, 1.-brick);
          line = min(edge.x * 1.7, edge.y);
          shade = brick.y;
        } else if (style < 1.5) {
          float bed = fract(.78*p.y + .28*p.x + .22*sin(p.x*3.1));
          line = min(bed, 1.-bed);
          shade = bed;
        } else if (style < 2.5) {
          float cell = abs(fract(p.x*.91)-.5)*2.;
          float arc = fract(p.y*.78 + .48*cell*cell);
          line = min(arc,1.-arc);
          shade = arc;
        } else if (style < 3.5) {
          float shift = .29*floor(p.y*.72);
          vec2 slab = fract(vec2(p.x*.66 + shift + .18*p.y,p.y*.72));
          vec2 edge = min(slab,1.-slab);
          line = min(edge.x,edge.y);
          shade = slab.x;
        } else {
          float band = fract(p.y*.82 + .91*abs(fract(p.x*.74)-.5));
          line = min(band,1.-band);
          shade = band;
        }
        float mortar = smoothstep(.012,.058,line);
        float chamfer = smoothstep(.045,.068,line)*(1.-smoothstep(.07,.15,line));
        diffuseColor.rgb *= (.59 + .39*mortar + .16*chamfer) * (.90 + .19*shade);
        float lift = (1.-smoothstep(-7., 6., vShaftY)) * uMantleStrength;
        diffuseColor.rgb += uMantleColor * lift * (.055 + .18*(1.-mortar));
        float lip = .895 + .030 * sin(vPanel.x * 48.0) + .020 * sin(vPanel.x * 107.0);
        float vein = 1.0 - smoothstep(.032, .115, abs(vPanel.y - lip));
        if (dot(vSeam, vSeam) > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, vSeam, vein * .75);`)};let o=Bu(i,a,Pr*2);return Fu(o),o.receiveShadow=!0,o}function Hv(n){if(!n)return null;let e=n.attributes.color,t=new se(0,0,0);for(let i=0;i<e.count;i++)t.r+=e.getX(i),t.g+=e.getY(i),t.b+=e.getZ(i);return t.multiplyScalar(1/e.count)}function Gv(n){let e=new Set(["runePillar","obsidianSpikes"]);for(let s of Object.values(n.BIOMES)){for(let r of s.props)e.add(r);e.add(s.feature)}for(let s of n.BIOME_PLANETS)if(s.prop&&e.add(s.prop),s.props)for(let r of s.props)e.add(r);for(let s of n.SCENE_WORLDS)for(let r of[...s.props,...s.landmarks])e.add(r);let t=new Set(n.SCENE_WORLDS.flatMap(s=>s.landmarks)),i=new Map;for(let s of e){let{solid:r,glow:a}=Zf(s,t.has(s)),o=new Zt;for(let l of[r,a])l&&(l.computeBoundingBox(),o.union(l.boundingBox));i.set(s,{solid:r,glow:a,bounds:o,haloTint:Hv(a),count:0,solidRow:-1,glowRow:-1,solidVertices:r?.index.count??0,glowVertices:a?.index.count??0})}return i}function Vv(n,e){let t=[],i=0,s=0;for(let c of n.values()){let h=c[e];if(!h)continue;let u=Math.ceil(h.index.count/an);c[e+"Row"]=i,t.push(h.toNonIndexed()),s=Math.max(s,u),i+=u*3}let r=new Uint16Array(4*an*i),a=rf.toHalfFloat,o=0;for(let c of t){let{position:h,normal:u,color:d,flow:f}=c.attributes;for(let p=0;p<h.count;p++){let y=Math.floor(p/an),g=4*((o+y*3)*an+p%an);for(let m=0;m<3;m++)r[g+m]=a(h.array[p*3+m]),r[g+an*4+m]=a(u.array[p*3+m]),r[g+an*8+m]=a(d.array[p*3+m]);r[g+3]=a(f.array[p])}o+=Math.ceil(h.count/an)*3,c.dispose()}let l=new Ci(r,an,i,ti,bn);return l.needsUpdate=!0,{atlas:l,capacity:$f*s}}function Jf(n,e,t,i){let{atlas:s,capacity:r}=Vv(n,e),o=e==="glow"?new $e({color:new se(1.4,1.4,1.4)}):new st({roughness:.8,envMapIntensity:.22});o.onBeforeCompile=h=>{h.uniforms.uArt={value:s},h.uniforms.uFlow={value:t},h.uniforms.uArtTime=i,h.vertexShader=`uniform highp sampler2D uArt;
      attribute float aArtRow;
      varying vec3 vArt;
      varying float vFlow;
      vec4 artVertex(int row) { return texelFetch(uArt, ivec2(gl_VertexID, int(aArtRow) + row), 0); }
    `+h.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal = artVertex(1).xyz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 art = artVertex(0);
        transformed = art.xyz;
        vArt = art.xyz;
        vFlow = art.w;
        vColor *= artVertex(2).rgb;`),h.fragmentShader=`uniform sampler2D uFlow; uniform float uArtTime; varying vec3 vArt; varying float vFlow;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if (vFlow > .5) {
          vec3 current = texture2D(uFlow, vec2(vArt.x * 3.1, vArt.y * .69 + uArtTime * .58)).rgb;
          diffuseColor.rgb *= .52 + current * 1.28;
        }`)};let l=new Xe;l.setAttribute("position",new Re(new Float32Array(s.image.width*3),3)),l.setAttribute("aArtRow",new Ct(new Float32Array(r),1).setUsage(Pe));let c=Bu(l,o,r);return Fu(c),{mesh:c,atlas:s}}var Wv=`
  varying vec2 vUv;
  varying vec3 vTint;
  void main() {
    vec4 p = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    p.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
    vUv = uv;
    vTint = instanceColor;
    gl_Position = projectionMatrix * p;
  }
`;function Xv(n){let e=new at({uniforms:{uMap:{value:n}},vertexShader:Wv,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying vec3 vTint;
      void main() {
        gl_FragColor = vec4(vTint, .30 * texture2D(uMap, vUv).a);
        #include <colorspace_fragment>
      }
    `,transparent:!0,blending:Bt,depthWrite:!1}),t=Bu(new ot,e,$f);return Fu(t),t}function jv(){let n=new at({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = abs(vUv * 2.0 - 1.0);
        float perimeter = max(p.x, p.y);
        float edge = abs(perimeter - .922);
        float light = (1.0 - smoothstep(.007, .059, edge)) * (.70 + .12 * sin(uTime * 2.0));
        float line = 1.0 - smoothstep(.005, .012, edge);
        gl_FragColor = vec4(.72, .035 + .049 * line, .065, light * .47);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,blending:Bt}),e=new We(new ot(11.22,11.22).rotateX(-Math.PI/2),n);return e.position.y=.032,e}function qv(){let n=new at({uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.0, .24, vUv.y) * (1.0 - smoothstep(.57, 1.0, vUv.y));
        float ribbons = .57 + .43 * pow(.5 + .5 * sin(vUv.x * 31.416 + uTime * 2.0 - vUv.y * 20.0), 3.0);
        vec3 mint = mix(vec3(.15, .87, 1.0), vec3(.79, 1.0, .90), ribbons);
        gl_FragColor = vec4(mint, edge * ribbons * .40);
        #include <colorspace_fragment>
      }`,side:gi,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:Bt}),e=new We(new je(.45,.14,4.45,14,1,!0),n);e.position.y=.62;let t=[new Vt(.92,.027,4,36).rotateX(-1.34).translate(0,1.1,0),new Vt(1.26,.022,4,36,Math.PI*1.63).rotateX(-1.75).translate(0,1.32,0)],i=new We(_t(t),new $e({color:"#86ffe8",transparent:!0,opacity:.8,depthWrite:!1,blending:Bt}));for(let s of t)s.dispose();return{beam:e,rings:i}}var Sl=class{constructor(e,t){this.config=globalThis.DigGame.Config,this.dummy=new Ge,this.tint=new se,this.accent=new se,this.rockTint=new se,this.haloPosition=new A,this.clock={value:0},this.scroll=new ft,this.mantleStrength={value:0},this.mantleColor={value:new se},this.walls=zv(t,this.mantleStrength,this.mantleColor),this.wallBumpMap=t.shaftWall.bumpMap,this.rowArt={},this.surfaceArt={},this.models=Gv(this.config),this.solid=Jf(this.models,"solid",t.strata.lava.map,this.clock),this.glow=Jf(this.models,"glow",t.strata.lava.map,this.clock);for(let r of this.models.values())r.solid?.dispose(),r.glow?.dispose(),r.solid=r.glow=null;this.halos=Xv(t.dust),this.scroll.add(this.walls,this.solid.mesh,this.glow.mesh,this.halos),this.special=new ft,this.arena=jv(),this.arena.material.uniforms.uTime=this.clock;let{beam:i,rings:s}=qv();this.beam=i,this.rings=s,this.beam.material.uniforms.uTime=this.clock,this.special.add(this.arena,i,s),e.add(this.scroll,this.special)}setQuality(e){this.profile=e;for(let i of[this.glow.mesh,this.arena,this.beam,this.rings])e.bloomPasses?i.layers.enable(Fe):i.layers.disable(Fe);let t=e.tier==="low"?null:this.wallBumpMap;this.walls.material.bumpMap!==t&&(this.walls.material.bumpMap=t,this.walls.material.needsUpdate=!0),this.depth=null}update(e,t,i){let{state:s,currentLayerStats:r}=e,a=Math.floor(s.depth),o=s.planetId,l=r?.type==="OBSIDIAN"&&!!(r.bossKind||e.boss?.archetype),c=r?.type==="CORE_SAMPLE";(a!==this.depth||o!==this.planet||l!==this.arena.visible||c!==this.beam.visible)&&(this.depth=a,this.planet=o,this.refresh(a,o,l,c)),this.scroll.position.y=this.special.position.y=t,this.clock.value=i,c&&(this.rings.rotation.y=i*(s.settings?.reducedMotion?.11:.31))}refresh(e,t,i,s){let{BIOMES:r,BIOME_SPECIALS:a,BIOME_PLANETS:o,EARTH_REGIONS:l,PLANET_THEMES:c}=this.config,h=o[t]??o[0],u=c[t]??l,d=globalThis.DigGame.Economy,f=this.profile.decorationDensity,p=d.getPlanetLayerCounts(t);this.regionHeight=p.layersPerRegion,this.config.getSceneStage(t,e,this.surfaceArt),this.accent.set(h.base),this.walls.count=this.solid.mesh.count=this.glow.mesh.count=this.halos.count=0;for(let x of this.models.values())x.count=0;this.arena.visible=i,this.beam.visible=this.rings.visible=s;let y=d.getTimelineLayerMeta(t,e-Ml-1),g=y.regionIdx,m=!!(h.mixed||h.backdrop),b=!m&&y.type==="CORE_SAMPLE",v=d.getStratumTheme?.(t,e-Ml-1)?.round;for(let x=e-Ml;x<=e+Kf;x++){let _=this.config.getSceneStage(t,x,this.rowArt),M=d.getTimelineLayerMeta(t,x),S=u[M.regionIdx%u.length],C=d.getStratumTheme?.(t,x),I=!m&&M.type==="CORE_SAMPLE",U=M.type==="OBSIDIAN",O=Number.isInteger(v)&&Number.isInteger(C?.round)&&v!==C.round,E=Math.floor((Math.max(1,x)-1)/4),k=M.regionIdx!==g||I!==b||O||x===1||!!h.mixed&&x>1&&(x-1)%4===0,R=(e-x)*Be;for(let B=0;B<2;B++){let j=h.mixed,$=j?j[(E+B*2)%j.length]:h.backdrop??S.biome,J=r[$]??r.roots,le=I?a.core:U?a.obsidian:h.wall?h:J;if(this.wallPanel(B,R,x,le,!m&&le===J?S.left:null,k,h.tint,C,_),I||x<e-kv)continue;if(_.exhibit&&B===_.landmarkWall){let Z=-2.15+Ji(t,x,B,8)*1.55,ie=R+(x%5-.83)*Be;this.placeProp(_.landmark,B,Z,ie,1.58,0,h.tint,.25);continue}if(U){M.bossKind||this.prop("obsidianSpikes",B,R+.12,x,!1,h.tint);continue}if(x>0&&B===_.landmarkWall&&Math.abs(_.inRound-7)<=2)continue;if(B===Fv(t,x)){this.prop(J.feature,B,R+.95,x,!0,h.tint);continue}if(Ji(t,x,B,12)>.63)continue;let ue=Bv(t,x,B,J,h,f,C?.round);if(ue&&Ji(t,x,B,10)<.55){let Z=((x+B)%3+3)%3;ue=_.props[(_.propStart+Z)%_.props.length]}ue&&this.prop(ue,B,R+.38,x,!1,h.tint)}g=M.regionIdx,b=I,v=C?.round}if(i)for(let x=0;x<2;x++)this.placeProp("runePillar",x,-2.52,1.6,.97,0,0),this.placeProp("runePillar",x,2.7,1.67,1.03,0,0);s&&!this.profile.bloomPasses&&(this.haloPosition.set(0,1.24,.23),this.addHalo(this.haloPosition,2.44,this.tint.set("#9bfff0"))),Ou(this.walls),this.walls.geometry.attributes.aCourse.needsUpdate=!0,this.walls.geometry.attributes.aPhase.needsUpdate=!0,this.walls.geometry.attributes.aSeam.needsUpdate=!0;for(let x of[this.solid,this.glow]){let{mesh:_}=x;Ou(_),_.count&&(_.geometry.attributes.aArtRow.needsUpdate=!0)}Ou(this.halos)}wallPanel(e,t,i,s,r,a,o,l,c){let{walls:h,dummy:u}=this,d=h.count++;u.position.set(e?1.13:$n,t-Be*.5,e?$n:1.13),u.rotation.set(0,e?0:Math.PI/2,0),u.scale.setScalar(1),u.updateMatrix(),h.setMatrixAt(d,u.matrix);let f=this.tint.set(s.wall);if(f.lerp(this.accent,o*.25),r){let p=l?.rocks?.[0];f.lerp(this.rockTint.set(p??r),p==null?.2:.34)}f.lerp(this.rockTint.set(c.stage.atmosphere),.13),f.multiplyScalar(.89+.19*Ji(0,i,e,5)),h.setColorAt(d,f),h.geometry.attributes.aPhase.setX(d,(-i%40+40)%40),h.geometry.attributes.aCourse.setXYZ(d,c.pattern,-i-1+c.region*this.regionHeight,c.course),f.set(a?s.seam:0),h.geometry.attributes.aSeam.setXYZ(d,f.r,f.g,f.b)}prop(e,t,i,s,r,a){let o=Ji(this.planet,s,t,r?7:3),l=r?-3.85+7.1*o:-5.08+10.55*o,c=(r?1.19:.72)+Ji(this.planet,s,t,4)*.34,h=(Ji(this.planet,s,t,5)-.5)*(r?.1:.25);this.placeProp(e,t,l,i,c,h,a)}placeProp(e,t,i,s,r,a,o,l=.012){let c=this.models.get(e);if(c.count>=Nv)return;c.count++;let{dummy:h}=this,u=$n+(e==="runePillar"?.23:l);h.position.set(t?i:u,s,t?u:i),h.rotation.set(0,t?0:Math.PI/2,a);let d=-me/2-.16-u;h.scale.set(r,r,Math.min(r,d/Math.max(.01,c.bounds.max.z))),h.updateMatrix();let f=this.tint.set(16777215).lerp(this.accent,o*.96);if(this.writeProp(this.solid,c.solidRow,c.solidVertices,h.matrix,f),this.writeProp(this.glow,c.glowRow,c.glowVertices,h.matrix,f),c.glowRow>=0&&!this.profile.bloomPasses){let p=c.bounds;this.haloPosition.set((p.min.x+p.max.x)/2,(p.min.y+p.max.y)/2,p.max.z+.09).applyMatrix4(h.matrix);let y=Math.max(.72,(p.max.x-p.min.x)*r*1.65);this.addHalo(this.haloPosition,y,f.copy(c.haloTint).lerp(this.accent,o*.72))}}writeProp(e,t,i,s,r){if(t<0)return;let a=e.mesh;for(let o=0;o<i;o+=an,t+=3){let l=a.count++;a.setMatrixAt(l,s),a.setColorAt(l,r),a.geometry.attributes.aArtRow.setX(l,t)}}addHalo(e,t,i){let s=this.halos.count++;this.dummy.position.copy(e),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(t,t,1),this.dummy.updateMatrix(),this.halos.setMatrixAt(s,this.dummy.matrix),this.halos.setColorAt(s,i)}restore(){this.solid.atlas.needsUpdate=this.glow.atlas.needsUpdate=!0,this.depth=null}dispose(){this.solid.atlas.dispose(),this.glow.atlas.dispose()}};var wl={hemi:.92,key:1.58,rim:.48},Yv={hemi:1.25,key:1.7,rim:0},Lt=.29,ui=-4.86,En=-4.41,Tn=-4.45,Tr=-5.29,Ar=1.84,El=class{constructor(e){this.scene=e.scene,this.textures=e.textures,this._buildLights(),this._buildShaftArchitecture(),this._buildServiceDeck()}_buildLights(){this.hemiLight=new Qo("#ffecc7","#4f3526",wl.hemi),this.scene.add(this.hemiLight),this.keyLight=new pa("#fff5db",wl.key),this.keyLight.position.set(11,22,9),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.near=6,this.keyLight.shadow.camera.far=42;let e=8.8;this.keyLight.shadow.camera.left=-e,this.keyLight.shadow.camera.right=e,this.keyLight.shadow.camera.top=e,this.keyLight.shadow.camera.bottom=-e,this.keyLight.shadow.bias=-8e-4,this.keyLight.shadow.normalBias=.02,this.scene.add(this.keyLight),this.rimLight=new pa("#8cd5fa",wl.rim),this.rimLight.position.set(-12,10,11),this.scene.add(this.rimLight),this.lanternLights=[new Ss("#ffbb55",0,14,1.5),new Ss("#ffbb55",0,14,1.5)],this.scene.add(...this.lanternLights)}setQuality(e){this.profile=e,this.kits.setQuality(e);let t=e.tier==="low",i=t?Yv:wl;this.hemiLight.intensity=i.hemi,this.keyLight.intensity=i.key,this.rimLight.intensity=i.rim,this.rimLight.visible=i.rim>0,this.lanternLights[1].visible=e.lanterns>1,this.sunbeams[0].visible=!t,this.sunbeams[1].visible=e.tier==="high",this.wallMat.bumpMap=t?null:this.textures.shaftWall.bumpMap,this.wallMat.needsUpdate=!0}_buildShaftArchitecture(){this.shaftGroup=new ft,this.scene.add(this.shaftGroup);let e=If();this.chamber=e.material.uniforms,this.shaftGroup.add(e),this.wallMat=new st({color:"#6b4f3b",roughness:.9,metalness:.04,map:this.textures.shaftWall.map,bumpMap:this.textures.shaftWall.bumpMap,bumpScale:.08,envMapIntensity:.22}),this.textures.shaftWall.map.repeat.set(2.5,5.5),this.textures.shaftWall.bumpMap.repeat.set(2.5,5.5);let t=34,i=14.5,s=$n-.48,r=new ut(i,t,.8),a=new We(r,this.wallMat);a.position.set(s,4,1.13),a.rotation.y=Math.PI/2,a.receiveShadow=!0,this.shaftGroup.add(a);let o=new We(r,this.wallMat);o.position.set(1.13,4,s),o.receiveShadow=!0,this.shaftGroup.add(o);let l=new st({color:"#1b120d",roughness:1,envMapIntensity:.22}),c=new We(new ut(12,44,1.2),l);c.position.set(s-.16,0,11.5),c.rotation.y=Math.PI/2,this.shaftGroup.add(c);let h=new We(new ut(12,44,1.2),l);h.position.set(11.5,0,s-.16),this.shaftGroup.add(h),this.scrollingShaft=new ft,this.shaftGroup.add(this.scrollingShaft),this.kits=new dl(this.scrollingShaft),this.shaftStepY=Be*5;let u=new je(1.5,4.4,22,16,1,!0);this.sunbeamMat=new $e({color:"#ffdf9e",transparent:!0,opacity:.055,side:gi,forceSinglePass:!0,blending:Bt,depthWrite:!1});let d=new We(u,this.sunbeamMat);d.position.set(-.6,8.8,-.6),d.rotation.set(.16,0,-.14),this.shaftGroup.add(d);let f=new We(u,this.sunbeamMat);f.position.set(1.4,9.2,-1.8),f.scale.set(.65,1,.65),f.rotation.set(.14,0,-.12),this.shaftGroup.add(f),this.sunbeams=[d,f]}_buildServiceDeck(){let e=[],t=new Ge,i=new se,s=["#986140","#ae744a","#c18555","#a86a46"],r="#7f8994";function a(l,c,h,u,d,f){e.push(Ta({prim:l,color:c,pos:h,scale:u,rot:d,metal:f,rough:f?.38:.76},t,i))}for(let l=0;l<20;l++){let c=-4.86+l*.5;a("box",s[l%4],[c,Lt-.067,ui],[.486,.134,.5]),l>0&&a("box",s[(l+1)%4],[ui,Lt-.067,c],[.5,.134,.486]),l%3===1&&(a("box","#714530",[c,Lt-.146,ui],[.18,.063,.55]),a("box","#714530",[ui,Lt-.146,c],[.55,.063,.18]))}for(let l of[-.136,.136])a("box",r,[.035,Lt+.021,ui+l],[9.72,.042,.034],null,.62),a("box",r,[ui+l,Lt+.021,.11],[.034,.042,9.57],null,.62);for(let l=-1;l<=1;l++)a("box",s[(l+2)%s.length],[Tr,Lt-.069,Ar+l*.28],[.95,.134,.275]);a("box","#674f4b",[Tr-.43,Lt-.143,Ar],[.101,.079,.88]);for(let l of[-1,1])a("box",r,[Tr-.31,Lt-.22,Ar+l*.265],[.103,.377,.101],[0,0,-.6],.48);a("rbox","#80573d",[En,Lt-.035,Tn],[.7,.16,.59]);for(let l of[-1,1])a("rbox","#aa7648",[En+l*.24,Lt+.33,Tn+.025],[.14,.68,.145]),a("box",r,[En+l*.24,Lt+.56,Tn+.102],[.16,.128,.034],null,.66);a("rbox","#c28852",[En,Lt+.76,Tn],[.67,.13,.17]),a("box",r,[En,Lt+.755,Tn+.16],[.115,.085,.37],null,.56),a("cyl",r,[En,Lt+.711,Tn+.315],[.144,.092,.144],[0,0,Math.PI/2],.66),this.serviceDeck=new ft,this.scene.add(this.serviceDeck);let o=new We(_t(e),Aa());for(let l of e)l.dispose();o.receiveShadow=!0,this.serviceDeck.add(o)}updateScroll(e,t,i){this.serviceDeck.position.y=i;let{depth:s,planetId:r}=e.state,a=this.kits.update(r,s,e.layerSlideProgress||0),o=this.kits.lamps,l=this.shaftStepY,c=-1,h=-1,u=-1/0,d=1/0;for(let m=0;m<o.length;m++){let b=o[m].y+a;b<=0&&b>u?(u=b,c=m):b>0&&b<d&&(d=b,h=m)}c<0&&(c=h),h<0&&(h=c);let f=c===h?1:Math.min(1,Math.max(0,-u/l)),p=.95+.04*Math.sin(t*7.2)+.015*Math.sin(t*17.3),[y,g]=this.lanternLights;if(this.profile.lanterns>1){let m=c%2===0?c:h,b=m===c?h:c,v=m===h?f:1-f;this.placeLight(y,o[m],a,5.4*v*p),this.placeLight(g,o[b],a,5.4*(1-v)*p)}else this.placeLight(y,o[c],a,3.6*p),this.placeLight(g,o[h],a,0),y.position.lerp(g.position,f),y.color.lerp(g.color,f)}placeLight(e,t,i,s){e.position.set(t.x,t.y+i,t.z),e.color.copy(t.color),e.intensity=s}};var gt=me*me,zu=2*Math.PI,Hu=.24,Zv=.045,Qf=Object.assign(Object.create(null),hl),Jv=[[0,.04,0,1.15,.15,-.1],[-.17,.01,.12,.78,-.35,.25],[.16,.01,-.11,.72,.25,.38]];function Kv(n){return n?.hp>0?n.hp:n?.special==="tnt"&&Number.isFinite(n.fuse)?Number.MIN_VALUE:0}function ep(n,e){let t=e?.rock;return Number.isInteger(t)&&t>=0&&t<=2&&n.rocks?.[t]!=null?t:-1}function Gu(n,e,t,i,s,r){if(!Number.isFinite(n.shade))return 1;let a=(Math.max(1,e)-1)%r%s%i/Math.max(1,i-1),o=t==="HARD"||t==="OBSIDIAN"||t==="CORE_SAMPLE"?1:a;return 1-.12*(.45*fe(n.shade,0,1)+.55*o)}function tp(n){n.vertexShader=`attribute vec4 aRockLayer;
    varying vec4 vRockLayer; varying vec3 vRockPosition; varying float vRockTop;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vRockLayer = aRockLayer;
      vRockPosition = position;
      vRockTop = normal.y;`),n.fragmentShader=`varying vec4 vRockLayer; varying vec3 vRockPosition; varying float vRockTop;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 face = vRockPosition.xz + vec2(.37, .73) * vRockPosition.y;
      if (vRockLayer.x > 1.5) {
        vec2 grain = fract(face * 31.0 + vec2(.31, .13)) - .5;
        float fleck = 1.0 - smoothstep(.10, .35, length(grain));
        diffuseColor.rgb *= .96 + fleck * .19;
      } else if (vRockLayer.x > .5) {
        float fracture = abs(sin(dot(face, vec2(11.0, 6.5)) + sin(dot(face, vec2(5.0, -8.0))) * .79));
        diffuseColor.rgb *= .81 + .21 * smoothstep(.06, .26, fracture);
      }
      // Outline every cell: a dark band at the top-face edge plus a light inner lip.
      if (vRockTop > .6) {
        float cellRim = max(abs(vRockPosition.x), abs(vRockPosition.z));
        diffuseColor.rgb *= 1.0 - .42 * smoothstep(.412, .474, cellRim);
        float cellLip = smoothstep(.32, .395, cellRim) - smoothstep(.395, .428, cellRim);
        diffuseColor.rgb *= 1.0 + .09 * cellLip;
        // Very dark tiles (boss arena, obsidian) cannot get darker edges: give them a faint light lip instead.
        diffuseColor.rgb += vec3(.07, .066, .085) * cellLip * (1.0 - smoothstep(.04, .22, dot(diffuseColor.rgb, vec3(.33))));
      }
      if (vRockLayer.y > .5 && vRockTop > .25) {
        float rim = max(abs(vRockPosition.x), abs(vRockPosition.z));
        float band = smoothstep(.395, .424, rim);
        float lip = smoothstep(.405, .422, rim) - smoothstep(.432, .451, rim);
        diffuseColor.rgb *= 1.0 - .53 * band;
        diffuseColor.rgb += vec3(.16, .10, .039) * lip;
      }
      if (abs(vRockLayer.z) > .5 && vRockTop > .6) {
        vec2 belt = vec2(vRockPosition.x * vRockLayer.z, abs(vRockPosition.z));
        float rails = smoothstep(.303, .314, belt.y) * (1.0 - smoothstep(.416, .428, belt.y));
        float tread = step(.42, fract((belt.x + .55 + belt.y * .70) * 6.4));
        float shaft = step(abs(belt.y), .047) * step(-.24, belt.x) * step(belt.x, .13);
        float head = step(.025, belt.x) * step(belt.x, .29) * step(belt.y, (.29 - belt.x) * .65);
        float plate = step(belt.y, .222) * step(abs(belt.x), .365) * (1.0 - vRockLayer.w);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.055,.072,.082), plate * .91);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.073,.086,.092), vec3(.54,.278,.052), tread), rails);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,.61,.14), max(shaft, head) * (1.0 - vRockLayer.w));
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .31, vRockLayer.w);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor = mix(metalnessFactor, .61, vRockLayer.w);`)}var Tl=class{constructor(e){this.scene=e.scene,this.textures=e.textures,this._dummy=e._dummy,this._color=e._color,this._color2=e._color2,this.specialTint=new se,this._buildGridInstancedMeshes(),this.buildSpecialMeshes(),this.hp=new Float64Array(gt),this.maxHp=new Float64Array(gt),this.bounce=new Float64Array(gt),this.rippleAt=new Float64Array(gt).fill(-1/0),this.rippleAmp=new Float32Array(gt),this.rippleUntil=-1/0,this.flash=new Float64Array(gt),this.special=new Array(gt),this.rockIds=new Int8Array(gt).fill(-1),this.shell=new Uint8Array(gt),this.restored=new Uint8Array(gt),this.fuseClock=new Float32Array(gt),this.fuseClock.fill(-1),this.impactAt=new Float64Array(gt),this.holdKind=new Uint8Array(gt),this.firstWeakIndex=-1,this.activeSlots=new Int16Array(gt),this.crackCounts=new Uint16Array(3),this.activeMatrixRange={start:0,count:0},this.activeColorRange={start:0,count:0},this.beltDirs=new Int8Array(me),this.nextBeltDirs=new Int8Array(me),this.beltOffsets=new Float32Array(gt),this.beltStretch=new Float32Array(gt).fill(1),this.beltAge=.35,this.spreadTimes=new WeakMap}ripple(e,t,i,s,r){for(let a=Math.max(0,t-s);a<=Math.min(me-1,t+s);a++)for(let o=Math.max(0,e-s);o<=Math.min(me-1,e+s);o++){let l=Math.hypot(o-e,a-t);if(l<.5||l>s+.3)continue;let c=a*me+o,h=i*(1-l/(s+1)),u=r+l*Zv;r<this.rippleAt[c]+Hu&&this.rippleAmp[c]>h||(this.rippleAt[c]=u,this.rippleAmp[c]=h,this.rippleUntil=Math.max(this.rippleUntil,u+Hu))}}drawnBounce(e,t,i){let s=e?.hitBounce||0;if(i>=this.rippleUntil)return s;let r=(i-this.rippleAt[t])/Hu;if(r<=0||r>=1)return s;let a=this.rippleAmp[t]*Math.sin(Math.PI*r);return Math.sin(fe(s,0,1)*Math.PI)>=a?s:Math.asin(Math.min(1,a))/Math.PI}_buildGridInstancedMeshes(){this.pillarRoot=new ft,this.scene.add(this.pillarRoot),this.blockGeo=new Nt(.97,Be,.97,1,.024),this.nextGeo=this.blockGeo.clone(),this.activeRockLayers=new Ct(new Float32Array(gt*4),4).setUsage(Pe),this.nextRockLayers=this.activeRockLayers.clone(),this.blockGeo.setAttribute("aRockLayer",this.activeRockLayers),this.nextGeo.setAttribute("aRockLayer",this.nextRockLayers),this.activeMat=new st({color:"#ffffff",roughness:.56,metalness:.08,bumpScale:.035,envMapIntensity:.14}),this.activeMat.onBeforeCompile=tp,this.activeBlocks=new Rt(this.blockGeo,this.activeMat,me*me),this.activeBlocks.castShadow=!0,this.activeBlocks.receiveShadow=!0,this.activeBlocks.instanceMatrix.setUsage(Pe),this.activeBlocks.setColorAt(0,new se("#ffffff")),this.activeBlocks.instanceColor.setUsage(Pe),this.pillarRoot.add(this.activeBlocks),this.nextMat=new st({color:"#ffffff",roughness:.68,metalness:.05,bumpScale:.03,envMapIntensity:.12}),this.nextMat.onBeforeCompile=tp,this.nextBlocks=new Rt(this.nextGeo,this.nextMat,me*me),this.nextBlocks.receiveShadow=!0,this.nextBlocks.instanceMatrix.setUsage(Pe),this.nextBlocks.setColorAt(0,new se("#ffffff")),this.nextBlocks.instanceColor.setUsage(Pe),this.pillarRoot.add(this.nextBlocks);let e=new Nt(.24,.09,.2,1,.03);this.oreMat=new st({color:"#ffffff",roughness:.22,metalness:.84,envMapIntensity:1,emissive:"#332200",emissiveIntensity:.25}),this.oreMesh=new Rt(e,this.oreMat,200),this.oreMesh.instanceMatrix.setUsage(Pe),this.oreMesh.setColorAt(0,new se("#ffd447")),this.oreMesh.instanceColor.setUsage(Pe),this.oreMesh.layers.enable(Fe),this.pillarRoot.add(this.oreMesh);let t=new Jt(.15,0);this.crystalMat=new st({color:"#ffffff",roughness:.14,metalness:.28,envMapIntensity:1,emissive:"#ff8c1a",emissiveIntensity:.36}),this.crystalMesh=new Rt(t,this.crystalMat,180),this.crystalMesh.instanceMatrix.setUsage(Pe),this.crystalMesh.setColorAt(0,new se("#ff942e")),this.crystalMesh.instanceColor.setUsage(Pe),this.crystalMesh.layers.enable(Fe),this.pillarRoot.add(this.crystalMesh);let i=new ut(.56,.045,.12);this.magmaMat=new st({color:"#ff962e",emissive:"#ff5e14",emissiveIntensity:1.5,roughness:.2,envMapIntensity:.18}),this.magmaMesh=new Rt(i,this.magmaMat,60),this.magmaMesh.instanceMatrix.setUsage(Pe),this.magmaMesh.layers.enable(Fe),this.pillarRoot.add(this.magmaMesh);let s=new ot(.92,.92);s.rotateX(-Math.PI/2),this.crackMeshes=this.textures.cracks.map(o=>{let l=new $e({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),c=new Rt(s,l,me*me);return c.count=0,c.renderOrder=3,c.instanceMatrix.setUsage(Pe),this.pillarRoot.add(c),c}),this.skirtGeo=new Nt(me-.04,Be-.015,me-.04,2,.06),this.simpleSkirtGeo=new Nt(me-.04,Be-.015,me-.04,1,.06),mu(this.skirtGeo,2.5),mu(this.simpleSkirtGeo,2.5),this.skirtMaps=[this.textures.shaftWall.map.clone(),this.textures.shaftWall.bumpMap.clone()];for(let o of this.skirtMaps)o.repeat.set(1,1);this.skirtMat=new st({color:"#ffffff",roughness:.72,metalness:.06,map:this.skirtMaps[0],bumpMap:this.skirtMaps[1],bumpScale:.035,envMapIntensity:.12}),this.skirtMesh=new Rt(this.skirtGeo,this.skirtMat,br),this.skirtMesh.receiveShadow=!0,this.skirtMesh.setColorAt(0,new se("#a37b4b")),this.skirtMesh.instanceColor.setUsage(Pe),this.pillarRoot.add(this.skirtMesh);let r=new ut(me+.05,.055,me+.05);this.seamMat=new $e({color:"#ffffff"}),this.seamMesh=new Rt(r,this.seamMat,br),this.seamMesh.setColorAt(0,new se("#ffd866")),this.seamMesh.instanceColor.setUsage(Pe),this.pillarRoot.add(this.seamMesh);let a=new $e({color:"#ff7e32"});this.lavaBands=new Rt(r,a,br),this.lavaBands.layers.enable(Fe),this.pillarRoot.add(this.lavaBands);for(let o of this.pillarRoot.children)o.frustumCulled=!1,o.count=0;this.lastActivePattern="",this.lastNextPattern=""}buildSpecialMeshes(){let e=this.specialParts=_r(),t=Sf(e,this.textures),i=new $e({map:t.fracture[1],transparent:!0,opacity:.78,depthWrite:!1}),s=new $e({color:"#ff4436",toneMapped:!1,transparent:!0,opacity:.95,depthWrite:!1}),r=e.geometry("weak-ring",()=>new ni(.342,.402,28).rotateX(-Math.PI/2)),a=e.geometry("weak-arrows",()=>{let o=new Xe;o.setAttribute("position",new we([0,0,.38,-.1,0,.56,.1,0,.56],3)),o.computeVertexNormals();let l=Array.from({length:4},(h,u)=>o.clone().rotateY(u*zu/4)),c=_t(l);for(let h of l)h.dispose();return o.dispose(),c});this.specialStatic=[this.tntBands=this.makeDecoration(t.tntBand),this.fuses=this.makeDecoration(t.fuse),this.goldVeins=this.makeDecoration(t.gold,!0),this.treasure=this.makeDecoration(t.treasure),this.iceShell=this.makeDecoration(t.ice),this.rockShell=this.makeDecoration(t.rock),this.shellCracks=this.makeDecoration([t.fracture[0],i],!1,!0)],this.iceShell.renderOrder=4,this.shellCracks.renderOrder=5,this.specialAnimated=[this.questions=this.makeDecoration(t.question,!0),this.sparks=this.makeDecoration(t.sparkle,!0,!0,gt*2),this.weakRings=this.makeDecoration([r,s],!0),this.weakArrows=this.makeDecoration([a,s],!0)],this.ruleFinish=_f(),this.lavaFinish=Mf(),this.ruleMeshes=Object.create(null);for(let o of xu){let l=o==="lava"?this.lavaFinish:this.ruleFinish;this.ruleMeshes[o]=this.makeDecoration([bu(e,o),l],o!=="gear"),this.specialAnimated.push(this.ruleMeshes[o])}this.weakRings.renderOrder=this.weakArrows.renderOrder=6,this.specialSimpleIce=e.geometry("ice-low",()=>new ut(1,Be,1))}makeDecoration([e,t],i=!1,s=!1,r=gt){let a=new Rt(e,t,r);return a.count=0,a.visible=a.frustumCulled=!1,a.userData.skipBloomDepth=!0,a.instanceMatrix.setUsage(Pe),s&&(a.setColorAt(0,new se("white")),a.instanceColor.setUsage(Pe)),i&&a.layers.enable(Fe),this.pillarRoot.add(a),a}setQuality(e){let t=e.tier==="low";if(this.simple!==t){this.simple=t,this.specialDirty=!0;for(let i of xu)this.ruleMeshes[i].geometry=bu(this.specialParts,i,t);this.iceShell.geometry=t?this.specialSimpleIce:this.specialParts.geometry("ice-shell"),this.rockShell.material.bumpMap=t?null:this.textures.strata.stone.bumpMap,this.rockShell.material.needsUpdate=!0,this.skirtMesh.geometry=t?this.simpleSkirtGeo:this.skirtGeo,this.skirtMat.bumpMap=t?null:this.skirtMaps[1],this.skirtMat.needsUpdate=!0,this.oreMat.metalness=t?.62:.84,this.oreMat.roughness=t?.28:.22,this.lastActivePattern=this.lastNextPattern=""}}collectGeometries(e){e.add(this.blockGeo).add(this.nextGeo).add(this.skirtGeo).add(this.simpleSkirtGeo)}disposeSpecials(){for(let e of this.specialStatic)e.removeFromParent(),e.dispose();for(let e of this.specialAnimated)e.removeFromParent(),e.dispose();this.shellCracks.material.dispose(),this.weakRings.material.dispose(),this.specialParts.dispose()}holdImpact(e,t,i,s,r){if(!e||t<0||t>=me||i<0||i>=me)return;e!==this.reactingGrid&&(this.reactingGrid=e,this.holdKind.fill(0));let a=i*me+t;this.impactAt[a]=s,this.holdKind[a]=r?1:2}displayedHp(e,t){return this.holdKind[t]===1?0:Kv(e)}spread(e,t,i,s){let r=e?.[i*me+t];r&&this.spreadTimes.set(r,s)}conveyorShift(){this.beltShifted=!0}updateConveyor(e){let t=this.nextBeltDirs.fill(0);for(let a=0;a<(e?.rows?.length||0);a++){let o=e.dirs?.[a];(o===1||o===-1)&&(t[e.rows[a]]=o)}let i=Number.isFinite(e?.shiftAge)?fe(e.shiftAge,0,.35):.35,s=this.beltShifted||i<this.beltAge,r=!1;for(let a=0;a<me;a++){let o=t[a],l=this.beltDirs[a]!==o;if(r||=l,this.beltDirs[a]=o,s&&o&&i<.35&&this.holdKind.fill(0,a*me,(a+1)*me),!l&&(!o||i===this.beltAge&&!this.beltShifted))continue;let c=(1-i/.35)**3;for(let h=0;h<me;h++){let u=a*me+h,d=o&&h===(o>0?0:me-1);this.beltOffsets[u]=-o*c*(d?.465:1),this.beltStretch[u]=d?1-.96*c:1}}return this.beltAge=i,this.beltShifted=!1,r||s}decorationMatrix(e){let t=this._dummy.matrix,i=t.elements,s=this.beltStretch[e];if(s!==1){let r=e%me-K;i[0]*=s,i[4]*=s,i[8]*=s,i[12]=r+(i[12]-r)*s}return i[12]+=this.beltOffsets[e],t}update(e,t){let i=e.currentLayerStats,s=e.nextLayerStats?.theme?e.nextLayerStats:i,r=e.grid,a=-(e.layerSlideProgress||0)*Be,o=this.pillarRoot.position.y!==a;if(this.pillarRoot.position.y=a,!i?.theme||!r?.length)return;this.reactingGrid!==r&&(this.reactingGrid=r,this.holdKind.fill(0)),this.bindTextures(i,s);let l=i.theme,c=s.theme,h=e.state.depth,u=e.state.planetId??0;if(u!==this.rockPlanet){this.rockPlanet=u;let R=globalThis.DigGame?.Economy?.getPlanetLayerCounts?.(u);this.rockRows=globalThis.DigGame?.Config?.CONSTANTS?.NUM_BLOCK_ROWS_PER_LEVEL||10,this.rockRoundSize=R?.layersPerRound??51,this.rockRegionSize=R?.layersPerRegion??257}let d=this.beltAge,f=this.updateConveyor(e.conveyor),p=d!==this.beltAge,y=f||r!==this.lastGrid||i.depth!==this.lastDepth||l.top!==this.lastTop||i.type!==this.lastType||l.rocks!==this.lastRocks||l.shade!==this.lastShade,g=y||p||l.vein!==this.lastVein||l.rareVein!==this.lastRareVein,m=this.specialDirty;for(let R=0;R<gt;R++){let B=r[R];this.holdKind[R]&&t>=this.impactAt[R]&&(this.holdKind[R]=0);let j=this.displayedHp(B,R);j>0!=this.hp[R]>0&&(y=!0),(this.hp[R]!==j||this.maxHp[R]!==(B?.maxHp||0)||this.bounce[R]!==this.drawnBounce(B,R,t)||this.special[R]!==B?.special)&&(g=!0)}let b=0,v=gt,x=-1,_=gt,M=-1,S=!1,C=i.type==="HARD",I=Gu(l,i.depth,i.type,this.rockRows,this.rockRoundSize,this.rockRegionSize),U=this._dummy,O=this._color,E=this._color2.set("#fffbe6");for(let R=0;R<gt;R++){let B=r[R],j=this.displayedHp(B,R),$=this.drawnBounce(B,R,t),J=B?.hitFlash||0,le=B?.special,ue=ep(l,B),Z=fe(B?.shell||0,0,this.holdKind[R]===2?this.shell[R]:5),ie=+(B?.restored===!0),de=le==="tnt"&&Number.isFinite(B.fuse),ge=de?B.fuse:-1,L=R%me,w=Math.floor(R/me);if(j>0){let H=y?b++:this.activeSlots[R];if(this.activeSlots[R]=H,y||p&&this.beltDirs[w]||this.bounce[R]!==$){let W=Math.sin(fe($,0,1)*Math.PI);U.position.set(L-K,-Be*.5-W*.08,w-K),U.rotation.set(0,0,0),U.scale.set(1+W*.06,1-W*.16,1+W*.06),U.updateMatrix(),this.activeBlocks.setMatrixAt(H,this.decorationMatrix(R)),v=Math.min(v,H),x=Math.max(x,H)}if((y||ue!==this.rockIds[R]||le!==this.special[R])&&(this.activeRockLayers.setXYZW(H,Math.max(0,ue),C?1:0,this.beltDirs[w],le==="gear"?1:0),S=!0),y||ue!==this.rockIds[R]||this.flash[R]!==J||le!==this.special[R]||ie!==this.restored[R]||ge!==this.fuseClock[R]||de){let W=Qf[le];if(ue<0||le==="lava"?O.set(W||l.top):(O.set(l.rocks[ue]),W&&O.lerp(this.specialTint.set(W),this.ruleMeshes[le]?.83:.39),O.multiplyScalar(I)),C&&O.multiplyScalar(.92),O.offsetHSL(0,0,(Ei(i.depth,L,w)-.5)*.13+(L+w&1?.022:-.022)),ie&&O.multiplyScalar(.55),de){let D=1-fe(ge/.25,0,1),N=Math.sin(D*(8+D*6));O.multiplyScalar(1.05+(.2+D*.63)*(.5+.5*N))}J>0&&O.lerp(E,fe(J*.72,0,.72)),this.activeBlocks.setColorAt(H,O),_=Math.min(_,H),M=Math.max(M,H)}}this.hp[R]=j,this.maxHp[R]=B?.maxHp||0,this.bounce[R]=$,this.flash[R]=J,(Z!==this.shell[R]||ie!==this.restored[R])&&(m=!0),this.shell[R]=Z,this.restored[R]=ie,this.fuseClock[R]=ge,this.special[R]=le,this.rockIds[R]=ue}y&&(this.activeBlocks.count=b,this.activeBlocks.visible=b>0),this.uploadRange(this.activeBlocks.instanceMatrix,this.activeMatrixRange,v,x),this.uploadRange(this.activeBlocks.instanceColor,this.activeColorRange,_,M),S&&(this.activeRockLayers.needsUpdate=!0),(g||y)&&this.updateDetails(i),(g||y||m)&&this.updateSpecialDetails(i),this.animateSpecials(r,t,e.state.settings?.reducedMotion),this.specialDirty=!1,(y||this.lastNextDepth!==s.depth||this.lastNextTop!==c.top||this.lastNextRocks!==c.rocks||this.lastNextShade!==c.shade||this.lastNextType!==s.type||this.lastNextGrid!==e.nextGrid)&&this.updateExposed(s,e.nextGrid),(this.skirtDepth!==h||this.skirtPlanet!==u)&&this.updateSkirt(h,u);let k=.72+.28*Math.sin(t*4.5);return this.crystalMat.emissiveIntensity=.28+k*.22,this.magmaMat.emissiveIntensity=1+(.65+.35*Math.sin(t*7.5))*1.1,this.lastGrid=r,this.lastDepth=i.depth,this.lastType=i.type,this.lastTop=l.top,this.lastRocks=l.rocks,this.lastShade=l.shade,this.lastVein=l.vein,this.lastRareVein=l.rareVein,this.lastNextDepth=s.depth,this.lastNextTop=c.top,this.lastNextRocks=c.rocks,this.lastNextShade=c.shade,this.lastNextType=s.type,this.lastNextGrid=e.nextGrid,o||y||x>=0}uploadRange(e,t,i,s){if(s<i)return;let r=e.itemSize,a=i*r,o=(s+1)*r;e.updateRanges.length&&(a=Math.min(a,t.start),o=Math.max(o,t.start+t.count)),t.start=a,t.count=o-a,e.updateRanges[0]=t,e.needsUpdate=!0}bindTextures(e,t){let i=on(e.theme);if(i!==this.lastActivePattern){this.lastActivePattern=i;let r=this.textures.strata[i]||this.textures.strata.stone;this.activeMat.map=r.map,this.activeMat.bumpMap=this.simple?null:r.bumpMap,this.activeMat.emissiveMap=r.emissiveMap,this.activeMat.emissive.set(r.emissiveMap?"#a8ffe2":"#000000"),this.activeMat.emissiveIntensity=.58;let a=i==="obsidian"||i==="core",o=a||i==="crystal"||i==="water";this.activeMat.roughness=o?.28:i==="snow"?.65:.56,this.activeMat.metalness=a?.35:.08,this.activeMat.needsUpdate=!0}let s=on(t.theme);if(s!==this.lastNextPattern){this.lastNextPattern=s;let r=this.textures.strata[s]||this.textures.strata.stone;this.nextMat.map=r.map,this.nextMat.bumpMap=this.simple?null:r.bumpMap,this.nextMat.emissiveMap=r.emissiveMap,this.nextMat.emissive.set(r.emissiveMap?"#a8ffe2":"#000000"),this.nextMat.emissiveIntensity=.58,this.nextMat.needsUpdate=!0}}updateDetails(e){let t=this._dummy,i=this._color,s=this.crackCounts;s.fill(0);let r=0,a=0,o=0;this.oreMat.emissive.set(e.theme.vein||"#f4c04a"),this.oreMat.emissiveIntensity=.14,this.crystalMat.emissive.set(e.theme.rareVein||"#ff942e");for(let l=0;l<gt;l++){if(this.hp[l]<=0)continue;let c=l%me,h=Math.floor(l/me),u=c-K,d=h-K,f=Ei(e.depth+13,c,h),p=Math.sin(fe(this.bounce[l],0,1)*Math.PI),y=-p*(.08+Be*.08),g=this.special[l];if(g==="ore"){i.set(e.theme.vein||"#ffd447");for(let b=0;b<2;b++){let v=(b===0?-.18:.19)+(f-.5)*.08,x=(b===0?-.12:.16)-(f-.5)*.08;t.position.set(u+v,y+.015,d+x),t.rotation.set(.12*(b?-1:1),f*6.2+b*1.4,.1),t.scale.set(b===0?1.15:.85,.85,b===0?1:.85),t.updateMatrix(),this.oreMesh.setMatrixAt(r,this.decorationMatrix(l)),this.oreMesh.setColorAt(r++,i)}}else if(g==="rare"&&a+3<=180){i.set(e.theme.rareVein||"#ff942e");for(let[b,v,x,_,M,S]of Jv)t.position.set(u+b,y+v,d+x),t.rotation.set(M,f*6.2,S),t.scale.set(_,_*1.35,_),t.updateMatrix(),this.crystalMesh.setMatrixAt(a,this.decorationMatrix(l)),this.crystalMesh.setColorAt(a++,i)}else if((g==="volatile"||!Qf[g]&&e.theme.pattern==="lava")&&o+2<=60)for(let b=0;b<2;b++)t.position.set(u,y+.012,d),t.rotation.set(0,f*3.14+b*1.15,0),t.scale.setScalar(1),t.updateMatrix(),this.magmaMesh.setMatrixAt(o++,this.decorationMatrix(l));let m=this.maxHp[l]>0?1-this.hp[l]/this.maxHp[l]:0;if(m>.14){let b=m>.66?2:m>.38?1:0;t.position.set(u,y+.008,d),t.rotation.set(0,Math.floor(f*4)*Math.PI*.5,0),t.scale.set(1+p*.06,1,1+p*.06),t.updateMatrix(),this.crackMeshes[b].setMatrixAt(s[b]++,this.decorationMatrix(l))}}this.publish(this.oreMesh,r),this.publish(this.crystalMesh,a),this.publish(this.magmaMesh,o);for(let l=0;l<3;l++)this.publish(this.crackMeshes[l],s[l])}placeDecoration(e,t,i,s,r,a=1,o=a,l=0,c,h=0){let u=this._dummy;u.position.set(i,s,r),u.rotation.set(0,l,h),u.scale.set(a,o,a),u.updateMatrix(),c!==void 0&&t.setColorAt(t.count,this._color.set(c)),t.setMatrixAt(t.count++,this.decorationMatrix(e))}updateSpecialDetails(e){for(let t of this.specialStatic)t.count=0;for(let t=0;t<gt;t++){if(this.hp[t]<=0)continue;let i=t%me,s=t/me|0,r=i-K,a=s-K,o=Math.sin(fe(this.bounce[t],0,1)*Math.PI),l=-o*(.08+Be*.08),c=1+o*.06,h=1-o*.16,u=this.shell[t],d=this.special[t],f=Math.floor(Ei(e.depth+12,i,s)*4)*zu/4,p=l+(u>0?.023+u*.021:0);if(d==="tnt"?(this.placeDecoration(t,this.tntBands,r,l,a,c,h),this.placeDecoration(t,this.fuses,r,p,a)):d==="gold"?this.placeDecoration(t,this.goldVeins,r,l,a,c,h,f):d==="treasure"&&this.placeDecoration(t,this.treasure,r,p-.18,a,.77,.77,.22),u>0&&d==="frozen"?this.placeDecoration(t,this.iceShell,r,(p+l)*.5-Be*h*.5,a,c*(.974+u*.014),h+(p-l)/Be):u>0&&this.placeDecoration(t,this.rockShell,r,(p+l)*.5-Be*h*.5,a,c*(.972+u*.009),h+(p-l)/Be),u>0&&d==="frozen"){let y=u>=3?"#cbf8ff":u===2?"#83dbfa":"#57a2c2";this.placeDecoration(t,this.shellCracks,r,p+.006,a,.64+u*.13,1,f,y)}else this.restored[t]&&this.placeDecoration(t,this.shellCracks,r,l+.007,a,.83,1,f,"#d07657")}for(let t of this.specialStatic)this.publish(t,t.count)}animateSpecials(e,t,i){this.firstWeakIndex=-1,this.ruleFinish.userData.clock.value=i?0:t,this.lavaFinish.userData.clock.value=this.ruleFinish.userData.clock.value;for(let s of this.specialAnimated)s.count=0;for(let s=0;s<gt;s++){if(this.hp[s]<=0)continue;let r=this.special[s],a=r==="tnt"&&this.fuseClock[s]>=0,o=e[s]?.weak===!0,l=this.ruleMeshes[r];if(!l&&!a&&!o&&r!=="mystery"&&(this.simple||r!=="treasure"))continue;let c=s%me-K,h=(s/me|0)-K,u=this.shell[s],d=-Math.sin(fe(this.bounce[s],0,1)*Math.PI)*(.08+Be*.08)+(u>0?.023+u*.021:0),f=Math.sin(t*4.3+s);if(l){let p=r==="spore"?t-(this.spreadTimes.get(e[s])??-1/0):1/0,y=1-(1-fe(p/.4,0,1))**2,g=r==="sporeMother"&&!i?Math.sin(t*1.85+s):0,m=Math.floor(Ei(13,c+K,h+K)*4)*zu/4,b=r==="gear"&&!i?m+t*.72:m;y>0&&this.placeDecoration(s,l,c,d+.005,h,y*(1+.034*g),y*(1+.059*g),b)}else if(r==="mystery")this.placeDecoration(s,this.questions,c,d+.122+f*.061,h,.78,.78,t*2.1+s);else if(a){let p=1-fe(this.fuseClock[s]/.25,0,1),y=.6+.4*Math.sin(t*43+p*4);this.placeDecoration(s,this.sparks,c+.12,d+.246,h-.035,.13+y*.15,.16+y*.23,t*12,"#ff922b",t*8),this.simple||this.placeDecoration(s,this.sparks,c+.12+.17*y,d+.2+.31*y,h+.06,.06,.14*(1-y)+.04,t*15,"#ffde6e",-.4)}else if(r==="treasure"&&!this.simple){let p=t*2.7+s,y=.1+.1*(.5+.5*f);this.placeDecoration(s,this.sparks,c+.44*Math.cos(p),d+.32+f*.12,h+.44*Math.sin(p),y,y*1.6,p,"#ffef98")}if(o){this.firstWeakIndex<0&&(this.firstWeakIndex=s);let p=Math.pow(.5+.5*Math.cos(t*11),5),y=1-t*1.8%1*.29;this.placeDecoration(s,this.weakRings,c,d+.03,h,.99+p*.13,1),this.placeDecoration(s,this.weakArrows,c,d+.039,h,y,1)}}this.weakRings.material.opacity=.65+.34*Math.pow(.5+.5*Math.cos(t*11),5);for(let s of this.specialAnimated)this.publish(s,s.count)}updateExposed(e,t){let i=0,s=this._dummy,r=this._color,a=e.theme,o=Gu(a,e.depth,e.type,this.rockRows,this.rockRoundSize,this.rockRegionSize),l=e.type==="HARD";s.rotation.set(0,0,0),s.scale.setScalar(1);for(let c=0;c<me;c++)for(let h=0;h<me;h++){let u=c*me+h,d=this.hp[u]<=0;if(!d&&h<me-1&&c<me-1)continue;s.position.set(h-K,-Be*1.5,c-K),s.updateMatrix(),this.nextBlocks.setMatrixAt(i,s.matrix);let f=ep(a,t?.[u]);f<0?r.set(a.top):r.set(a.rocks[f]).multiplyScalar(o),l&&f>=0&&r.multiplyScalar(.92),this.nextRockLayers.setXY(i,Math.max(0,f),l?1:0),r.offsetHSL(0,0,(Ei(e.depth,h,c)-.5)*.11+(h+c&1?.018:-.018));let p=d?.86:.82;d&&(h>0&&this.hp[u-1]>0&&(p-=.14),c>0&&this.hp[u-me]>0&&(p-=.14),h>0&&c>0&&this.hp[u-me-1]>0&&(p-=.08)),this.nextBlocks.setColorAt(i++,r.multiplyScalar(p))}this.publish(this.nextBlocks,i),this.nextRockLayers.needsUpdate=!0}updateSkirt(e,t){this.skirtDepth=e,this.skirtPlanet=t;let i=window.DigGame.Economy,s=this._dummy,r=this._color;s.rotation.set(0,0,0),s.scale.setScalar(1);let a=0,o=0;for(let l=0;l<br;l++){let c=e+2+l,h=i.getStratumTheme(t,c),u=i.getLayerType(c,t),d=-Be*(2.5+l);s.position.set(0,d,0),s.updateMatrix(),this.skirtMesh.setMatrixAt(l,s.matrix);let f=h.rocks?.[0],p=f!=null?Gu(h,c,u,this.rockRows,this.rockRoundSize,this.rockRegionSize):1,y=u==="HARD"?f==null?.88:.64:1;r.set(f??h.left).multiplyScalar(p*fe(1-l*.028,.56,1)*y),this.skirtMesh.setColorAt(l,r),(u==="OBSIDIAN"||u==="CORE_SAMPLE"||u==="HARD"||h.pattern==="lava")&&(s.position.y=d+Be*.48,s.updateMatrix(),h.pattern==="lava"&&u!=="HARD"?this.lavaBands.setMatrixAt(o++,s.matrix):(this.seamMesh.setMatrixAt(a,s.matrix),r.set(u==="CORE_SAMPLE"?"#5ef2ff":u==="OBSIDIAN"?"#b87cff":"#eab54d"),this.seamMesh.setColorAt(a++,r)))}this.publish(this.skirtMesh,br),this.publish(this.seamMesh,a),this.publish(this.lavaBands,o)}publish(e,t){e.count=t,e.visible=t>0,t&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}};var Cs=1.2,Wu=["fog","sky","ground","key","rim","beam"],Xu=["near","far","beamOpacity","exposure","coreLift"];function Vu(){let n={};for(let e of Wu)n[e]=new se;for(let e of Xu)n[e]=0;return n}var Al=class{constructor(){this.current=Vu(),this.from=Vu(),this.target=Vu(),this.base=new se,this.age=Cs}set(e,t){let i=this.mood!==void 0;this.planet=e,this.mood=t,this.base.set(e.base);for(let s of Wu){let r=this.target[s].set(t[s]),a=s==="key"||s==="sky"?.36:s==="fog"||s==="ground"?.22:.78;r.lerp(this.base,e.tint*a),this.from[s].copy(i?this.current[s]:r)}for(let s of Xu)this.target[s]=t[s]??0,this.from[s]=i?this.current[s]:this.target[s];this.age=i?0:Cs,this.advance(0)}advance(e){this.age=Math.min(Cs,this.age+e);let t=mt.smoothstep(this.age,0,Cs);for(let i of Wu)this.current[i].copy(this.from[i]).lerp(this.target[i],t);for(let i of Xu)this.current[i]=mt.lerp(this.from[i],this.target[i],t);return t}},$v=`
  uniform float uTime;
  uniform float uMix;
  uniform float uPixelRatio;
  uniform float uCoreLift;
  uniform vec4 uFromMotion;
  uniform vec4 uToMotion;
  uniform vec4 uFromInk;
  uniform vec4 uToInk;
  varying vec3 vInk;
  varying float vOpacity;
  varying float vShape;
  #include <fog_pars_vertex>

  void main() {
    // Stagger the handoff across a fixed-size pool. Both populations overlap
    // during a transition and every point fades out before it changes motion.
    float seed = fract(dot(position, vec3(41.37, 19.19, 83.21)));
    float split = mix(.15, .85, seed);
    bool incoming = uMix >= split;
    float crossfade = incoming ? smoothstep(split, min(1.0, split + .21), uMix)
                               : 1.0 - smoothstep(max(0.0, split - .21), split, uMix);
    vec4 motion = incoming ? uToMotion : uFromMotion;
    vec4 ink = incoming ? uToInk : uFromInk;
    float t = uTime * (.82 + .39 * seed);
    float height = fract(position.y + t * motion.x / 15.0);
    float across = fract(position.x + t * motion.y * (motion.w == 1.0 ? .89 : .13) / 18.0);
    vec3 world = vec3(
      across * 19.0 - 7.2 + sin(t * .71 + position.z * 26.0) * motion.y,
      height * 15.0 - 7.0,
      position.z * 19.0 - 7.2 + cos(t * .56 + position.x * 21.0) * motion.y * .71
    );
    vec4 mvPosition = modelViewMatrix * vec4(world, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(32.0 / -mvPosition.z * motion.z * (1.1 + seed * 3.4), 1.0, 10.0) * uPixelRatio;
    float edges = smoothstep(0.0, .12, height) * (1.0 - smoothstep(.82, 1.0, height));
    edges *= smoothstep(0.0, .09, across) * (1.0 - smoothstep(.91, 1.0, across));
    float flicker = .72 + .28 * sin(t * (motion.w >= 5.0 ? 5.4 : 1.6) + seed * 31.0);
    float density = 1.0 - smoothstep(.68 + uCoreLift*.32, .76 + uCoreLift*.32, seed);
    vOpacity = density * crossfade * ink.a * edges * flicker;
    vInk = ink.rgb;
    vShape = motion.w;
    #include <fog_vertex>
  }
`,Qv=`
  varying vec3 vInk;
  varying float vOpacity;
  varying float vShape;
  #include <fog_pars_fragment>

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    vec2 q = abs(p);
    float body = 1.0 - smoothstep(.07, .99, length(p));
    if (vShape == 1.0) {
      body = 1.0 - smoothstep(.32, 1.0, length(vec2(p.x, p.y * 1.9)));
    } else if (vShape == 2.0) {
      body = (1.0 - smoothstep(.10, 1.0, length(vec2(p.x * 2.8, p.y + .13)))) * (.61 - .34 * p.y);
    } else if (vShape == 3.0) {
      float branches = min(q.x, min(abs(.866 * p.x + .5 * p.y), abs(.866 * p.x - .5 * p.y)));
      body = (1.0 - smoothstep(.11, .36, branches)) * (1.0 - smoothstep(.57, 1.0, length(p)));
    } else if (vShape == 4.0) {
      body = .57 * body + .43 * (1.0 - smoothstep(.08, .33, length(p)));
    } else if (vShape == 5.0) {
      body = (1.0 - smoothstep(.02, .25, min(q.x, q.y))) * (1.0 - smoothstep(.09, 1.0, q.x + q.y));
    } else if (vShape == 6.0) {
      body = 1.0 - smoothstep(.10, .99, length(vec2(p.x * 2.05, p.y)));
    }
    float alpha = vOpacity * body;
    #ifdef USE_FOG
      alpha *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    gl_FragColor = vec4(vInk, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Rl=class{constructor(e){this.tint=new se,this.baseTint=new se;let t=new Float32Array(600);for(let r=0;r<t.length/3;r++)for(let a=0;a<3;a++)t[r*3+a]=Ei(r,a+7,116);let i=new Xe;i.setAttribute("position",new Re(t,3)),this.uniforms={...ma.clone(pe.fog),uTime:{value:0},uMix:{value:1},uPixelRatio:{value:1},uCoreLift:{value:0},uFromMotion:{value:new Ke},uToMotion:{value:new Ke},uFromInk:{value:new Ke},uToInk:{value:new Ke}};let s=new at({vertexShader:$v,fragmentShader:Qv,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:Bt,fog:!0});this.points=new Xo(i,s),this.points.frustumCulled=!1,e.add(this.points)}setQuality(e){this.points.geometry.setDrawRange(0,e.ambientParticles)}setPalette(e,t){if(this.planet===e&&this.particle===t)return;let{uMix:i,uFromMotion:s,uToMotion:r,uFromInk:a,uToInk:o}=this.uniforms;i.value>=.5&&(s.value.copy(r.value),a.value.copy(o.value));let l=this.tint.set(t.color);l.lerp(this.baseTint.set(e.base),e.tint*.6),r.value.set(t.speed,t.drift,t.size,t.shape),o.value.set(l.r,l.g,l.b,t.opacity),this.particle||(s.value.copy(r.value),a.value.copy(o.value)),this.planet=e,this.particle=t,this.age=s.value.equals(r.value)&&a.value.equals(o.value)?Cs:0}update(e,t,i,s){this.uniforms.uCoreLift.value=s,this.age=Math.min(Cs,this.age+e),this.uniforms.uMix.value=this.age/Cs,this.uniforms.uTime.value=t,this.uniforms.uPixelRatio.value=i}restore(){this.points.geometry.attributes.position.needsUpdate=!0,this.points.material.needsUpdate=!0}};var Cl=256,ju=80,Pl=100,Il=48,ip=48,Ca=72,np=128,sp=.06,rp=.54,qu=288,e2=128,ap=0,op=1,lp=2,Yu=3,cp=4,Zu=5,t2=6,i2=7,n2=`
  attribute vec4 aRuleCard;
  varying vec4 vRuleCard;
  varying vec2 vRuleUv;
  void main() {
    vRuleCard = aRuleCard;
    vRuleUv = position.xy * 2.0;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    if (aRuleCard.x == 3.0 || aRuleCard.x == 4.0 || aRuleCard.x == 7.0) {
      mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    } else {
      mv.xy += position.xy * vec2(instanceMatrix[0][0], instanceMatrix[1][1]);
      mv.z += .062;
    }
    gl_Position = projectionMatrix * mv;
  }
`,s2=`
  varying vec4 vRuleCard;
  varying vec2 vRuleUv;
  uniform float uRuleClock;

  float bulb(vec2 p, vec2 center, vec2 stretch) {
    return 1.0 - smoothstep(.13, .96, length((p - center) * stretch));
  }

  void main() {
    vec2 p = vRuleUv;
    int kind = int(vRuleCard.x + .5);
    float phase = vRuleCard.z;
    float age = vRuleCard.w;
    float clock = uRuleClock + phase;
    vec3 ink = vec3(1.0);
    float mask = 0.0;
    if (kind == 0) {
      float mist = bulb(p, vec2(-.32,.08), vec2(1.64,1.36)) * .52;
      mist += bulb(p, vec2(.31,.03), vec2(1.58,1.49)) * .56;
      mist += bulb(p, vec2(.01,-.32), vec2(1.20,1.68)) * .54;
      float seed = bulb(p, vec2(sin(phase) * .34, .30), vec2(2.24,1.91));
      ink = mix(vec3(.075,.56,.33), vec3(.57,1.0,.48), seed);
      mask = max(mist, seed * .64);
    } else if (kind == 1) {
      float y = clamp(p.y * .5 + .5, 0.0, 1.0);
      float bend = sin(y * 6.0 - clock * 12.0) * y * .31;
      float contour = abs(p.x - bend) / max(.045, (1.0 - y) * (.26 + 1.08 * sin(y * 2.8)));
      float body = (1.0 - smoothstep(.73, 1.01, contour)) * smoothstep(.02, .20, y) * (1.0 - smoothstep(.78, 1.0, y));
      float heart = bulb(p, vec2(.028,.04), vec2(3.75,1.97));
      ink = mix(vec3(1.0,.062,.012), mix(vec3(1.0,.46,.055), vec3(1.0,.96,.60), heart), 1.0 - smoothstep(.02, .94, contour));
      mask = max(body, heart * .76);
    } else if (kind == 2) {
      mask = .69 * bulb(p, vec2(-.14,-.22), vec2(1.33,1.62))
        + .48 * bulb(p, vec2(.29,.20), vec2(1.49,1.32));
      ink = mix(vec3(.028,.019,.027), vec3(.128,.086,.098), clamp(length(p), 0.0, 1.0));
    } else if (kind == 3) {
      float center = 1.0 - smoothstep(.08, .37, abs(p.y));
      float halo = (1.0 - smoothstep(.16, 1.0, abs(p.y))) * .53;
      float lengthMask = 1.0 - smoothstep(.75, 1.0, abs(p.x));
      vec3 hue = .62 + .37 * cos(vec3(0.0,2.1,4.2) + (p.x + 1.0) * (1.03 + phase * .27) - age * 2.0);
      vec3 tone = phase < 0.0 ? vec3(1.0,.53,.10)
        : mix(vec3(.20,.77,1.0), hue, smoothstep(.8, 5.0, phase));
      ink = mix(tone, vec3(.99,1.0,.91), center * .63);
      mask = max(center, halo) * lengthMask;
    } else if (kind == 4) {
      float r = length(p);
      float angle = atan(p.y, p.x);
      float inner = 1.0 - smoothstep(.009,.024,abs(r - .62));
      float outer = 1.0 - smoothstep(.009,.021,abs(r - .90));
      float arc = step(.12, fract(angle * 1.91 + phase));
      vec2 glyph = vec2(fract(angle * 1.91 + phase) - .5, (r - .76) * 4.0);
      float stem = (1.0 - smoothstep(.04,.088,abs(glyph.x))) * (1.0 - smoothstep(.18,.31,abs(glyph.y)));
      float barb = 1.0 - smoothstep(.08,.14,abs(glyph.x + .4 * glyph.y) + abs(glyph.y + .035) * .44);
      float spark = bulb(p, vec2(0.0), vec2(1.4)) * .14;
      ink = mix(vec3(.35,.17,1.0), vec3(.48,1.0,.98), .54 + .39 * sin(angle * 3.0 + age * 5.0));
      mask = max(max(inner, outer * arc), max(stem, barb)) + spark;
    } else if (kind == 5) {
      mask = 1.0 - smoothstep(.13, .89, abs(p.x) + abs(p.y));
      ink = phase < 0.0 ? vec3(1.0,.57,.098) : vec3(.74,1.0,.34);
    } else if (kind == 7) {
      float r = length(p);
      float a = atan(p.y, p.x + .00001);
      float wave = .024 * sin(a * 5.0 + clock * .9);
      float band = 1.0 - smoothstep(.015, .123, abs(r - .765 + wave));
      float dust = 1.0 - smoothstep(.08, .31, abs(fract(a * 1.91 - clock * .12) - .5));
      dust *= 1.0 - smoothstep(.009, .043, abs(r - .876 - wave));
      ink = mix(vec3(.105,.67,.31), vec3(.43,.91,.36), dust);
      mask = band * (.48 + .21 * sin(3.0 * a - clock)) + dust * .67;
    } else {
      float drift = sin(p.y * 6.0 - clock * 3.0) * .43;
      float strand = 1.0 - smoothstep(.07,.34,abs(p.x - drift));
      mask = strand * (1.0 - smoothstep(.03,.97,abs(p.y)));
      ink = mix(vec3(1.0,.35,.087), vec3(1.0,.78,.49), 1.0 - abs(p.y));
    }
    float alpha = clamp(mask * vRuleCard.y, 0.0, 1.0);
    if (alpha < .008) discard;
    gl_FragColor = vec4(ink, alpha);
    #include <colorspace_fragment>
  }
`,Ir={slam:.58,inferno:.36,bolt:.26,fang:.42},r2=`
  attribute vec2 aCrewEffect;
  varying vec2 vCrewEffect;
  varying vec2 vCard;
  void main() {
    vCrewEffect = aCrewEffect;
    vCard = position.xy * 2.0;
    vec4 center = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float size = instanceMatrix[0][0];
    center.xyz += vec3(position.xy * size, .31 * size);
    gl_Position = projectionMatrix * center;
  }
`,a2=`
  varying vec2 vCrewEffect;
  varying vec2 vCard;

  float sparkle(vec2 point, float radius) {
    vec2 p = abs(point) / max(radius, .001);
    return (1.0 - smoothstep(.05, .99, p.x + p.y))
      * (1.0 - smoothstep(.018, .28, min(p.x, p.y)));
  }

  void main() {
    float age = vCrewEffect.x;
    float phase = vCrewEffect.y;
    vec2 p = vCard;
    vec3 color = vec3(0.0);
    if (age < ${wn}) {
      float veil = 1.0 - smoothstep(.01, .27, abs(age - ${wa}));
      float inside = 1.0 - smoothstep(.13, .92, length(p * vec2(1.35, .90)));
      color += vec3(.91, .96, 1.0) * inside * veil * .85;
      float expansion = clamp((age - ${wa}) / (${wn} - ${wa}), 0.0, 1.0);
      if (expansion > 0.0) {
        float fade = 1.0 - smoothstep(.26, 1.0, expansion);
        float ellipse = length(vec2(p.x, (p.y + .41) * 3.05));
        float ring = 1.0 - smoothstep(.022, .080, abs(ellipse - mix(.19, .95, expansion)));
        color += vec3(.64, .90, 1.0) * ring * fade * .85;
        for (int i = 0; i < 6; i++) {
          float a = phase + float(i) * 1.0472;
          vec2 direction = vec2(cos(a), sin(a));
          vec2 particle = direction * (.19 + expansion * .76) + vec2(0.0, -expansion * expansion * .26);
          color += mix(vec3(1.0, .73, .32), vec3(.68, .93, 1.0), float(i) / 5.0)
            * sparkle(p - particle, mix(.17, .053, expansion)) * fade;
        }
      }
    }
    float opacity = max(max(color.r, color.g), color.b);
    if (opacity < .002) discard;
    gl_FragColor = vec4(color / opacity, min(1.0, opacity));
    #include <colorspace_fragment>
  }
`,o2=`
  attribute vec2 aCard;
  uniform vec2 uDotClip;
  varying vec2 vUv;
  varying vec2 vCard;
  varying vec3 vTint;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv;
    vCard = aCard;
    vTint = instanceColor;
    vec3 local = vec3(position.x, 0.0, -position.y);
    if (aCard.x < .5) local *= .95;
    if (aCard.x > 1.5) local = vec3(0.0);
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(local, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    if (aCard.x > 1.5) gl_Position.xy += position.xy * uDotClip * gl_Position.w;
    #include <fog_vertex>
  }
`,l2=`
  uniform sampler2D uContact;
  varying vec2 vUv;
  varying vec2 vCard;
  varying vec3 vTint;
  #include <fog_pars_fragment>
  ${Of}
  void main() {
    if (vCard.x < .5) {
      gl_FragColor = texture2D(uContact, vUv);
      gl_FragColor.a *= .92 * vCard.y;
      #include <tonemapping_fragment>
    } else {
      gl_FragColor = vec4(vTint, vCard.y * crewCoverage(vUv, vCard.x > 1.5));
    }
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Ps(n,e){return{items:Array.from({length:n},e),count:0,next:0}}function Qn(n,e=n.items.length){if(n.count<e)return n.items[n.count++];let t=n.next;return n.next=(t+1)%e,n.items[t]}function Is(n,e){let t=n.items[e];n.items[e]=n.items[--n.count],n.items[n.count]=t}function Ki(n,e,t,i,s=!1){let r=new Rt(e,t,i);return r.count=0,r.visible=r.frustumCulled=!1,r.instanceMatrix.setUsage(Pe),s&&(r.setColorAt(0,new se(16777215)),r.instanceColor.setUsage(Pe)),n.add(r),r}function yi(n,e){n.count=e,n.visible=e>0,e&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}function up(n){n.vertexShader=`attribute float aStratum;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    #ifdef USE_MAP
      vec2 tile = vec2(mod(aStratum, 4.0), 3.0 - floor(aStratum / 4.0));
      vMapUv = (tile + (clamp(vMapUv, 0.0, 1.0) * 124.0 + 2.0) / 128.0) * 0.25;
    #endif`)}function c2(n){up(n)}function h2(n){up(n),n.vertexShader=`attribute float aFlash;
varying float vFlash;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlash = aFlash;`),n.fragmentShader=`varying float vFlash;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.6), vFlash);`)}function Ju(n){n.vertexShader=`attribute float aOpacity;
varying float vOpacity;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOpacity = aOpacity;`),n.fragmentShader=`varying float vOpacity;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a *= vOpacity;`)}function Pa(n,e,t,i){let s=new Ct(new Float32Array(t),1).setUsage(Pe);e.setAttribute("aOpacity",s);let r=new $e({transparent:!0,blending:Bt,depthWrite:!1});r.onBeforeCompile=Ju;let a=Ki(n,e,r,t,!0);return a.userData.opacity=s,i&&a.layers.enable(Fe),a}function u2(n){yi(n,n.count),n.count&&(n.userData.opacity.needsUpdate=!0)}function d2(){let n=new je(.3,.47,.23,6,1,!1).translate(0,.115,0),e=new Wi(.47,.57,6,1,!1).rotateZ(Math.PI).translate(0,-.285,0),t=_t([n,e]);return n.dispose(),e.dispose(),t}function f2(){let n=new mi;for(let e=0;e<8;e++){let t=Math.PI*e/4,i=e%2?.19:.62,s=Math.sin(t)*i,r=Math.cos(t)*i;e===0?n.moveTo(s,r):n.lineTo(s,r)}return n.closePath(),new da(n)}function hp(n){if(n.castShadow){n.castShadow=!1,n.geometry.boundingSphere===null&&n.geometry.computeBoundingSphere();let e=Math.max(n.scale.x,n.scale.y,n.scale.z);n.userData.fxCastsShadow=n.geometry.boundingSphere.radius*e>.105}}var Ll=class{constructor(e){let{scene:t,pillarRoot:i,models:s,textures:r}=e;this.textures=r,this.blocks=e.blocks,this.camera=e.camera,this.dummy=e._dummy,this.color=e._color,this.mineralColor=e._color2,this.start=new A,this.end=new A,this.up=new A(0,0,1),this.pickPoint=new A,this.baseAuraColor=new se,this.baseSlashColor=new se,this.pickUpgradeAt=-1/0,this.upgradeRing={gx:0,gy:0,baseY:0};let a=new ot;this.crewEffectData=new Ct(new Float32Array(Zi*2),2).setUsage(Pe),a.setAttribute("aCrewEffect",this.crewEffectData),this.crewEvolution=Ki(i,a,new at({vertexShader:r2,fragmentShader:a2,transparent:!0,blending:Bt,depthWrite:!1}),Zi),this.crewEvolution.layers.enable(Fe),this.crewEvolution.renderOrder=4,this.crewView=e,this.crewCenter=new A,this.crewMote=new A;let o=Zi*5,l=new ot;this.crewCard=new Ct(new Float32Array(o*2),2).setUsage(Pe),l.setAttribute("aCard",this.crewCard);let c=ma.clone(pe.fog);c.uContact={value:r.contactShadow},c.uDotClip={value:new re},this.crewEffects=Ki(i,l,new at({uniforms:c,vertexShader:o2,fragmentShader:l2,transparent:!0,depthWrite:!1,fog:!0}),o,!0),this.crewEffects.renderOrder=2,this.ruleParticles=Ps(e2,()=>({})),this.ruleDummy=new Ge;let h=new ot;this.ruleCardData=new Ct(new Float32Array(qu*4),4).setUsage(Pe),h.setAttribute("aRuleCard",this.ruleCardData),this.ruleCards=Ki(t,h,new at({uniforms:{uRuleClock:{value:0}},vertexShader:n2,fragmentShader:s2,transparent:!0,depthWrite:!1,side:gi,forceSinglePass:!0}),qu),this.ruleCards.renderOrder=5,this.pickaxe=s.createPickaxe3D(),this.chest=s.createChest3D(),this.worm=s.createWorm3D(),this.chest.root.visible=this.worm.root.visible=!1,this.actors=new ft,this.actors.add(this.pickaxe.root,this.chest.root,this.worm.root),this.actors.traverse(hp),this.pickFinishes=[];for(let C of this.pickaxe.model.children){let I=C.children.find(B=>B.isMesh&&!B.layers.isEnabled(Fe));if(!I)continue;let U=I.material,O=U.onBeforeCompile,E=U.customProgramCacheKey(),k={value:0},R={value:0};U.onBeforeCompile=(B,j)=>{O(B,j),B.uniforms.feverHeat=k,B.uniforms.pickUpgradeFlash=R,B.fragmentShader=`uniform float feverHeat; uniform float pickUpgradeFlash;
`+B.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(1.0, 0.43, 0.085) * feverHeat + vec3(1.0, .78, .42) * pickUpgradeFlash;`)},U.customProgramCacheKey=()=>E+"/fever-pick",this.pickFinishes.push({solid:I,heat:k,glint:R})}i.add(this.actors);let u=new ft;t.add(u),this.treasure=s.createChest3D(),this.treasure.root.visible=!1,this.treasure.root.traverse(hp),this.treasure.root.traverse(C=>{C.userData.skipBloomDepth=!0}),this.treasureShadow=this.treasure.root.children.find(C=>C.isMesh&&C.material.transparent),this.treasurePop={age:1/0},u.add(this.treasure.root),this.flashLight=new Ss("#ffe066",0,5,1.8),this.flashSprite=new pr(new bs({map:r.softGlow,transparent:!0,depthWrite:!1,blending:Bt})),this.flashSprite.scale.set(1.25,1.25,1),this.flashSprite.visible=!1,u.add(this.flashLight,this.flashSprite),this.flashIntensity=0,this.clock=0;let d=r.shards.map,f=new Nt(.18,.18,.18,1,.023);this.chipStratum=new Ct(new Float32Array(Cl),1).setUsage(Pe),f.setAttribute("aStratum",this.chipStratum);let p=new st({map:d,roughness:.54,envMapIntensity:.14});p.onBeforeCompile=c2,this.chips=Ki(u,f,p,Cl,!0),this.chips.userData.skipBloomDepth=!0,this.debris=Ps(Cl,()=>({color:new se}));let y=e.blocks.blockGeo.clone();this.ghostFlash=new Ct(new Float32Array(Pl),1).setUsage(Pe),y.setAttribute("aFlash",this.ghostFlash),this.ghostStratum=new Ct(new Float32Array(Pl),1).setUsage(Pe),y.setAttribute("aStratum",this.ghostStratum);let g=new $e({map:d});g.onBeforeCompile=h2,this.ghosts=Ki(u,y,g,Pl,!0),this.ghosts.userData.skipBloomDepth=!0,this.breaks=Ps(Pl,()=>({})),this.lastBreak=new Float64Array(me*me).fill(-1/0);let m=new ot(1,1);this.dustOpacity=new Ct(new Float32Array(Il),1).setUsage(Pe),m.setAttribute("aOpacity",this.dustOpacity);let b=new $e({map:r.dust,transparent:!0,depthWrite:!1,opacity:.68});b.onBeforeCompile=Ju,this.dustClouds=Ki(u,m,b,Il,!0),this.dust=Ps(Il,()=>({}));let v=new je(.17,.17,.06,12).rotateX(Math.PI/2);this.worldCoins=Ki(u,v,new st({color:"#ffd43b",roughness:.2,metalness:.88,envMapIntensity:1,emissive:"#d97706",emissiveIntensity:.3}),ju),this.worldCoins.userData.skipBloomDepth=!0,this.coins=Ps(ju,()=>({}));let x=new ni(.76,1,28).rotateX(-Math.PI/2);this.rings=Pa(u,x,9,!1),this.glowRings=Pa(u,x.clone(),12,!0),this.booms=Pa(u,new si(.7,12,8),8,!0),this.lasers=Pa(u,new je(.056,.056,1,8).rotateX(Math.PI/2),16,!0),this.pending=[];let _=new si(1,18,12);this.blastWaves=Pa(u,_,8,!1);let M=this.blastWaves.material;M.onBeforeCompile=C=>{Ju(C),C.vertexShader=`varying vec3 vWaveNormal;
varying vec3 vWaveEye;
`+C.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          vWaveNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
          vWaveEye = -mvPosition.xyz;`),C.fragmentShader=`varying vec3 vWaveNormal;
varying vec3 vWaveEye;
`+C.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
          diffuseColor.a *= pow(1.0 - abs(dot(normalize(vWaveNormal), normalize(vWaveEye))), 2.5);`)},this.effectBatches=[this.rings,this.glowRings,this.booms,this.lasers,this.blastWaves];let S=new st({roughness:.22,metalness:.18,emissive:"#657389",emissiveIntensity:.26});this.diamonds=Ki(u,d2(),S,Ca,!0),this.crystals=Ki(u,new Jt(.54),S,Ca,!0),this.stars=Ki(u,f2(),new $e({toneMapped:!1,transparent:!0,opacity:.94,depthWrite:!1}),Ca,!0),this.stars.layers.enable(Fe),this.diamonds.userData.skipBloomDepth=this.crystals.userData.skipBloomDepth=!0,this.jewels=Ps(Ca,()=>({color:new se})),this.reveal=new Float64Array(me*me).fill(-1/0),this.tntStamps=new Float64Array(me*me).fill(-1/0),this.effects=Ps(ip,()=>({})),this.legacy=new WeakMap,this.legacySlots=Array.from({length:np},()=>({frame:-1})),this.legacySlot=0,this.frame=0}setQuality(e){this.profile=e,this.debrisCap=Math.round(Cl*e.particles),this.coinCap=Math.round(ju*e.particles),this.dustCap=Math.round(Il*e.particles),this.ringCap=Math.ceil(9*e.particles),this.glowRingCap=Math.ceil(12*e.particles),this.boomCap=Math.ceil(8*e.particles),this.laserCap=Math.ceil(16*e.particles),this.jewelCap=Math.round(Ca*e.particles),this.debris.count=Math.min(this.debris.count,this.debrisCap),this.coins.count=Math.min(this.coins.count,this.coinCap),this.dust.count=Math.min(this.dust.count,this.dustCap),this.jewels.count=Math.min(this.jewels.count,this.jewelCap),this.debris.next=this.coins.next=this.dust.next=this.jewels.next=0,this.actors.traverse(t=>{t.castShadow=e.tier==="high"&&!!t.userData.fxCastsShadow}),this.flashLight.visible=e.flashLight,this.flashSprite.visible=!e.flashLight&&this.flashIntensity>0,this.worldCoins.material.metalness=e.environment?.88:.65,this.worldCoins.material.roughness=e.environment?.2:.28,this.pickaxe.auraSprite.visible=!e.bloomPasses,this.feverAppearance=void 0}spawnWorldDebris(e,t,i,s=4,r=0,a="stone"){if(!Number.isFinite(e)||!Number.isFinite(t))return;let o=t*me+e;if(this.lastBreak[o]===this.clock)return;let l=Math.max(1,Math.round(s*this.profile.particles));this.spawnChips(e,t,r,a,i||"#d2aa72",null,l)}spawnChips(e,t,i,s,r,a,o){let l=this.stratumIndex(s),c=this.color.set(r),h=a?this.mineralColor.set(a):c,u;for(let d=0;d<o;d++){u=Qn(this.debris,this.debrisCap);let f=(d/o+Math.random()*.21)*Math.PI*2,p=1.15+Math.random()*1.95;u.x=e-K+(Math.random()-.5)*.42,u.y=i+.05+Math.random()*.13,u.z=t-K+(Math.random()-.5)*.42,u.floor=i-Be+.066,u.vx=Math.cos(f)*p,u.vy=1.7+Math.random()*1.45,u.vz=Math.sin(f)*p,u.rx=Math.random()*6,u.ry=Math.random()*6,u.vrx=(Math.random()-.5)*17,u.vry=(Math.random()-.5)*17,u.scale=.64+Math.random()*.9,u.stratum=l,u.color.copy(c).lerp(h,d%3===0?.93:.22),u.age=0,u.life=.52+Math.random()*.28,u.bounced=!1,u.fresh=!0,u.flight=0}return u}spawnWorldCoins(e,t,i=2,s=0){if(!Number.isFinite(e)||!Number.isFinite(t))return;let r=Math.max(1,Math.round(i*this.profile.particles));for(let a=0;a<r;a++){let o=Qn(this.coins,this.coinCap),l=Math.random()*Math.PI*2,c=.9+Math.random()*1.9;o.x=e-K+(Math.random()-.5)*.35,o.y=s+.32,o.z=t-K+(Math.random()-.5)*.35,o.vx=Math.cos(l)*c,o.vy=4.5+Math.random()*2.4,o.vz=Math.sin(l)*c,o.rot=Math.random()*Math.PI,o.age=0,o.life=.56+Math.random()*.18,o.fresh=!0}}flash(e,t,i,s=7.5,r=0){!Number.isFinite(e)||!Number.isFinite(t)||(this.flashLight.position.set(e-K,r+1.25,t-K),this.flashLight.color.set(i||"#ffe066"),this.flashSprite.position.set(e-K,r+.16,t-K),this.flashSprite.material.color.copy(this.flashLight.color),this.flashIntensity=Math.max(this.flashIntensity,s))}breakBlock(e,t,i){let{gx:s,gy:r,special:a}=e;if(!Number.isFinite(s)||!Number.isFinite(r)||a==="tnt")return;let o=Qn(this.breaks);o.gx=s,o.gy=r,o.baseY=i,o.pattern=on(t);let l=a==="ice"||a==="frozen";o.tint=l?"#8ae6ff":hl[a]||t?.top||"#d2aa72",o.special=o.type=a,o.vein=a==="ore"?t?.vein||"#ffd447":a==="rare"?t?.rareVein||"#ff942e":a==="gold"?"#ffd447":null,o.age=0,o.fresh=!0,this.lastBreak[r*me+s]=this.clock,o.stratum=this.stratumIndex(o.pattern)}spawnDust(e,t,i,s,r=.44,a=!1){let o=Qn(this.dust,this.dustCap);o.x=e-K,o.y=i,o.z=t-K,o.age=0,o.life=r,o.fresh=!0,o.tint=s,o.raw=a}shellHit(e,t,i){let{gx:s,gy:r,shellLeft:a}=e;if(!Number.isFinite(s)||!Number.isFinite(r)||!Number.isFinite(a))return;let o=t?.grid?.[r*me+s];if(!o)return;let l=o.special==="frozen",c=l?"#98eaff":"#a29aa5";this.spawnChips(s,r,i,l?"snow":"stone",c,l?"#d5fcff":null,Math.ceil((a?5:9)*this.profile.particles)),this.flash(s,r,c,l?6.3:3.5,i),l&&this.sprayJewels(s,r,i+.16,"#b9f8ff",5,"glint")}specialTrigger(e,t){let{gx:i,gy:s,type:r,outcome:a}=e;if(!(!Number.isFinite(i)||!Number.isFinite(s)||r!=="treasure"&&r!=="mystery"))if(this.reveal[s*me+i]=this.clock,r==="treasure"){let o=this.treasurePop;o.x=i-K,o.y=t,o.z=s-K,o.age=0,o.fresh=!0,o.gx=i,o.gy=s,this.flash(i,s,"#ffd77f",6,t)}else{let o=xf[a]||"#dc9dff";this.spawnDust(i,s,t,"#a350db",.64,!0),this.spawnDust(i+.28,s+.19,t+.14,"#7435a7",.54,!0),this.sprayJewels(i,s,t+.35,o,14,"glint"),this.addEffect("ring",i,s,t,.48,28,o,!0),this.flash(i,s,o,7,t)}}explodeTnt(e,t,i){let{gx:s,gy:r,chain:a}=e;if(!Number.isFinite(s)||!Number.isFinite(r))return;let o=r*me+s;this.tntStamps[o]!==this.clock&&(this.tntStamps[o]=this.clock,this.addEffect("tnt",s,r,t,.48,a>0?.95:1.15,"#ff8229",!0),this.spawnChips(s,r,t+.18,on(i),"#ed3d27","#ffbd5b",Math.ceil((a>0?17:29)*this.profile.particles)),this.spawnDust(s,r,t+.09,"#da5e36",.57),this.flash(s,r,"#ff842d",13,t))}sprayJewels(e,t,i,s,r,a,o=i-.24){let l=Math.ceil(r*this.profile.particles);for(let c=0;c<l;c++){let h=Qn(this.jewels,this.jewelCap),u=(c/l+Math.random()*.18)*Math.PI*2,d=a==="rain",f=a!=="glint",p=.5+Math.random()*(d?1.3:2.8),y=.11+Math.random()*(f?.2:.08);h.diamond=f&&c%3===0,h.star=!f,h.x=e-K+(d?Math.cos(u)*(1+Math.random()*3.2):0),h.z=t-K+(d?Math.sin(u)*(1+Math.random()*3.2):0),h.y=i+(d?Math.random()*3:0),h.vx=Math.cos(u)*p,h.vz=Math.sin(u)*p,h.vy=d?-1-Math.random():1.7+Math.random()*(f?4.5:2.7),h.scale=h.diamond?y*1.22:y,h.stretch=h.diamond?1:f?1.64:1.84,h.floor=o+y*.26,h.color.set(h.diamond?"#c5f9ff":f&&c%3===1?"#b37dff":s),h.spin=Math.random()*Math.PI,h.gravity=f?14:7,h.bounce=f,h.age=0,h.life=d?1.42+Math.random()*.76:f?.84+Math.random()*.48:.27+Math.random()*.36,h.fresh=!0}}throwStone(e,t,i,s,r,a,o){let l=Qn(this.debris,this.debrisCap);l.x=l.sx=e,l.y=l.sy=t,l.z=l.sz=i,l.tx=s-K,l.tz=r-K,l.floor=a+.1,l.flight=this.stoneFlight(o),l.age=0,l.life=l.flight,l.vx=l.vy=l.vz=0,l.rx=l.ry=o,l.vrx=9,l.vry=12,l.scale=2.25,l.color.set("#a3a0ae"),l.stratum=this.stratumIndex("stone"),l.fresh=!0}stoneFlight(e){return .33+e*.026}bossFragments(e,t){e.root.updateMatrixWorld(!0);for(let i=0;i<e.fragments.length;i++){if(this.profile.tier==="low"&&i%2)continue;let s=e.fragments[i],r=this.start.copy(s.center).applyMatrix4(s.bone.matrixWorld),a=this.spawnChips(r.x+K,r.z+K,r.y,"stone",s.color,null,1);a.floor=t+.05,a.scale=1.2+Math.random()*1.9,a.life=.79+Math.random()*.52}}stratumIndex(e){let t=this.textures.shards.indices;return t[e]??t.stone}detachActors(){this.actors.removeFromParent(),this.treasure.root.removeFromParent()}clear(){this.pending.length=0,this.breaks.count=this.debris.count=this.dust.count=this.coins.count=this.effects.count=this.jewels.count=0,this.lastBreak.fill(-1/0),this.reveal.fill(-1/0),this.tntStamps.fill(-1/0),this.flashIntensity=0,this.treasurePop.age=1/0,this.pickUpgradeAt=-1/0,yi(this.crewEffects,0),yi(this.crewEvolution,0),this.ruleParticles.count=this.ruleParticles.next=0,yi(this.ruleCards,0)}beginCrewEffects(){this.crewEffects.count=this.crewEvolution.count=0,this.ruleCards.count=0,this.crewEffects.material.uniforms.uDotClip.value.set(5.2/this.crewView.width,5.2/this.crewView.height)}crewEffectShadow(e,t){let i=this.crewEffects.count++;this.crewEffects.setMatrixAt(i,e),this.crewCard.setXY(i,0,t)}crewEffect(e,t,i,s,r,a,o,l){let{x:c,y:h,z:u}=e.position,d=e.scale.x,f=this.dummy,p=t.starY*d;if(r<wn){let x=this.crewEvolution.count++;f.position.set(c,h+p*.48,u),f.scale.setScalar(p*2.27),f.rotation.set(0,0,0),f.updateMatrix(),this.crewEvolution.setMatrixAt(x,f.matrix),this.crewEffectData.setXY(x,r,o)}if(a<5)return;let y=t.lift?h:s,g=Bf(t)*d,m=this.crewEffects,b=m.count++;if(f.matrix.makeScale(g,1,g).setPosition(c,y+.018,u),m.setMatrixAt(b,f.matrix),m.setColorAt(b,t.auraColor),this.crewCard.setXY(b,1,a===6?.39:.22),a<6)return;let v=this.crewCenter.set(0,t.starY*.42,0).applyMatrix4(i).applyMatrix4(e.matrix);for(let x=0;x<3;x++){let _=Ff(this.crewMote,x,l*.75+o,p,g).add(v);f.matrix.makeTranslation(_.x,_.y,_.z);let M=m.count++;m.setMatrixAt(M,f.matrix),m.setColorAt(M,t.auraColor),this.crewCard.setXY(M,2,.8)}}finishCrewEffects(){yi(this.crewEffects,this.crewEffects.count),this.crewEffects.visible&&(this.crewCard.needsUpdate=!0),yi(this.crewEvolution,this.crewEvolution.count),this.crewEvolution.visible&&(this.crewEffectData.needsUpdate=!0)}burningHelper(e,t,i,s,r,a){let o=a?0:s*1.7;this.ruleCard(op,e,t+.19,i,.49,.65,.94,r);let l=this.profile.tier==="low"?1:2;for(let c=0;c<l;c++){let h=(o+c*.49+r*.37)%1;this.ruleCard(lp,e+Math.sin(r+h*4)*h*.24,t+.44+h*.55,i,.24+h*.35,.27+h*.36,(1-h)*.72,r)}}queueRule(e,t,i,s,r,a=0,o=t,l=i,c=0){let h=Qn(this.ruleParticles);h.kind=e,h.x=t-K,h.z=i-K,h.fromX=o-K,h.fromZ=l-K,h.y=s,h.life=r,h.age=-c,h.params=a,h.fresh=!0}spread(e,t){this.queueRule("spread",e.gx,e.gy,t,.42,0,e.fromGx,e.fromGy)}sporeBurst({gx:e,gy:t,cells:i},s){this.queueRule("burst",e,t,s,.56,1.62);for(let r of i??[]){let a=Math.hypot(r.gx-e,r.gy-t);a&&this.queueRule("burst",r.gx,r.gy,s,.43,1,r.gx,r.gy,a*.071)}}refract(e,t){this.queueRule("refract",e.gx,e.gy,t,.18,e.hop||1,e.fromGx,e.fromGy)}columnClear({gx:e,gy:t},i){this.queueRule("column",e,t,i,.3)}lavaBurn({gx:e,gy:t},i){this.queueRule("lava",e,t,i,.55)}affix({index:e},t){this.queueRule("rune",K,K,t,1,(e||0)*.19)}ruleCard(e,t,i,s,r,a,o,l=0,c=0,h=0,u=!1){let d=this.ruleCards;if(d.count>=qu)return;let f=this.ruleDummy;f.position.set(t,i,s),f.rotation.set(u?-Math.PI/2:0,h,0,"YXZ"),f.scale.set(r,a,1),f.updateMatrix();let p=d.count++;d.setMatrixAt(p,f.matrix),this.ruleCardData.setXYZW(p,e,o,l,c)}updateRuleEffects(e,t,i,s){let r=this.ruleParticles,a=this.profile.tier==="low",o=e.state.settings?.reducedMotion,l=this.ruleCards;l.material.uniforms.uRuleClock.value=o?0:i;for(let u=r.count-1;u>=0;u--){let d=r.items[u];if(this.stepAge(d,t),d.age>=d.life){Is(r,u);continue}if(d.age<0)continue;let f=d.age/d.life,p=1-f;if(d.kind==="spread"){let y=mt.lerp(d.fromX,d.x,f),g=mt.lerp(d.fromZ,d.z,f);if(this.ruleCard(ap,y,d.y+.24+Math.sin(f*Math.PI)*.45,g,.58+f*.74,.41+f*.49,(.47+.51*Math.sin(f*Math.PI))*Math.min(1,p*4),u),!a)for(let m=0;m<4;m++){let b=Math.max(0,f-.077*m);this.ruleCard(Zu,mt.lerp(d.fromX,d.x,b)+Math.cos(m*2.4)*.18,d.y+.28+.56*Math.sin(b*Math.PI)+m*.026,mt.lerp(d.fromZ,d.z,b)+Math.sin(m*2.4)*.19,.13,.15,p,m)}}else if(d.kind==="burst"){let y=d.params*(.66+f*1.04);this.ruleCard(ap,d.x,d.y+.23+f*d.params*.79,d.z,y,y*.83,p*.96,u);let g=a?2:5;for(let m=0;m<g;m++){let b=u+m/g*Math.PI*2,v=(.18+f*.78)*d.params;this.ruleCard(Zu,d.x+Math.cos(b)*v,d.y+.33+f*(1.18+.13*m),d.z+Math.sin(b)*v,.13+p*.08,.09+p*.14,p,m)}}else if(d.kind==="refract"){let y=d.x-d.fromX,g=d.z-d.fromZ;this.ruleCard(Yu,(d.fromX+d.x)*.5,d.y+.48,(d.fromZ+d.z)*.5,Math.hypot(y,g)+.48,.38-.17*f,p**.65,d.params,f,-Math.atan2(g,y),!0)}else if(d.kind==="column")this.ruleCard(Yu,d.x,d.y+.2,0,me+.74,.82,p*.56,-1,f,-Math.PI/2,!0),this.ruleCard(Yu,d.x,d.y+.24,(f*2-1)*(K+.26),2.53,1.06,Math.min(1,p*4),-1,f,-Math.PI/2,!0);else if(d.kind==="lava"){let y=a?3:6;for(let g=0;g<y;g++){let m=g*2.4,b=.15+f*.75,v=d.x+Math.sin(m)*b,x=d.z+Math.cos(m)*b,_=.56+.9*Math.sin(f*Math.PI);this.ruleCard(op,v,d.y+_*.51,x,.38+f*.35,_*(1.13-g*.065),p**.7,m),a||(this.ruleCard(Zu,v+.1,d.y+.45+f*(1.3+g*.18),x,.16,.21,p,-1),g<3&&this.ruleCard(lp,v,d.y+.61+f*1.38,x,.39+.65*f,.41+.57*f,Math.sin(f*Math.PI)*.56,m))}}else if(d.kind==="rune"){let y=2.6+(o?0:.47*f),g=Math.min(1,.34+8*f,p*3.7);this.ruleCard(cp,-2.75,d.y+1.65,$n+.045,y,y,g,d.params,f),this.ruleCard(cp,$n+.045,d.y+1.65,-2.75,y,y,g,d.params+.37,f,Math.PI/2)}}let c=this.blocks.ruleMeshes.sporeMother,h=c.instanceMatrix.array;for(let u=0;u<c.count;u++){let d=u*16,f=1.19*Math.hypot(h[d],h[d+8]),p=1.19*Math.hypot(h[d+2],h[d+10]);this.ruleCard(i2,h[d+12],s+h[d+13]+.027,h[d+14],f,p,.52,u*2.41,0,0,!0)}if(!a&&!o&&this.blocks.ruleMeshes.lava.count>0){let{special:u,hp:d,beltOffsets:f}=this.blocks;for(let p=0;p<d.length;p++){if(!d[p]||u[p]!=="lava")continue;let y=(i*.87+p*.381)%1,g=p%me-K+f[p];this.ruleCard(t2,g,s+.26+y*.24,Math.floor(p/me)-K,.62,.54,Math.sin(y*Math.PI)*.24,p*1.7)}}yi(l,l.count),l.count&&(this.ruleCardData.needsUpdate=!0)}strike(e,t,i,s){!Number.isFinite(e)||!Number.isFinite(t)||this.hasRecent("ring",e,t)||(this.flash(e,t,i?"#fde047":"#fff3c4",i?9.5:3.5,s),this.addEffect("ring",e,t,s,i?.24:.17,i?32:19,i?"#fde047":"#ffedbc",i),this.sprayJewels(e,t,s+.12,i?"#ffe24a":"#fff1c9",i?8:3,"glint"))}layerCleared(e){let t=K;this.addEffect("ring",t,t,e,.42,70,"#ffe9a8",!0),this.sprayJewels(t,t,e+.2,"#ffe9a8",12,"glint")}helperAttack(e,t,i){let{gx:s,gy:r,attackType:a}=e;if(!Number.isFinite(s)||!Number.isFinite(r))return;let o=t?.visualHelpers?.[e.unitIndex],c=window.DigGame.Config?.HELPERS?.[e.helperId]?.accent;if(a==="bomb"||a==="meteor")this.hasRecent("explosion",s,r)||this.addEffect("explosion",s,r,i,.36,a==="meteor"?1.25:1,c),this.flash(s,r,"#ffab4e",7,i);else if(a==="slam")this.later(Ir.slam,()=>{let h=t?.currentLayerStats?.theme,u=on(h);this.addEffect("ring",s,r,i,.46,74,"#fff3c4",!0),this.addEffect("ring",s,r,i,.52,50,c||"#b9ee8f",!0,s,r,-.09),this.flash(s,r,"#fff1c9",7,i),this.spawnDust(s,r,i+.16,h?.rim||"#d8c7a2",.62);for(let[d,f]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){let p=s+d,y=r+f;p<0||y<0||p>=me||y>=me||(this.spawnWorldDebris(p,y,h?.rim,d||f?2:5,i,u),(d||f)&&this.spawnDust(p,y,i+.12,h?.rim||"#d8c7a2",.5))}});else if(a==="inferno"){let h=e.targets||[];for(let u=0;u<h.length;u++){let{gx:d,gy:f}=h[u],p=Ir.inferno+u*.085;this.addEffect("explosion",d,f,i,.34,.42,"#ff9a3d",!0,d,f,-p),u%2===0&&this.later(p,()=>{this.flash(d,f,"#ff8a3a",4.5,i),this.sprayJewels(d,f,i+.16,u%4?"#ffb347":"#ffe98a",3,"glint"),this.spawnDust(d,f,i+.2,"#5b4a48",.7)})}}else if(a==="bolt"){let h=e.targets||[],u=o?.gx??s,d=o?.gy??r;for(let f=0;f<h.length;f++){let{gx:p,gy:y}=h[f],g=Ir.bolt+f*.07,m=this.addEffect("bolt",p,y,i,.22,1,"#fff7b5",!0,u,d,-g);m.h0=3.1,m.seed=f*2.4+this.clock,this.addEffect("ring",p,y,i,.3,26,"#bfe3ff",!0,p,y,-g),this.later(g,()=>{this.flash(p,y,"#dff1ff",6,i),this.sprayJewels(p,y,i+.14,"#fff3a0",3,"glint")})}}else if(a==="fang"){let h=Ir.fang;for(let u of[-1,1])for(let d of[-1,1]){let f=fe(s+u*2,-.4,me-.6),p=fe(r+d*2,-.4,me-.6),y=this.addEffect("laser",f,p,i,.3,1.5,c||"#e3f1ff",!0,s,r,-h);y.h0=.12}this.addEffect("ring",s,r,i,.34,30,"#cdb7ff",!0,s,r,-h),this.later(h,()=>{this.flash(s,r,"#e6dcff",5,i),this.sprayJewels(s,r,i+.16,"#e9f4ff",6,"glint")})}else if(a==="jet"||a==="prism"||a==="breath"||a==="laser"){let h=e.targets?.[e.targets.length-1],u=h?.gx??s,d=h?.gy??r;this.hasRecent("laser",u,d)||this.addEffect("laser",u,d,i,.2,1,c||"#7dd3fc",!0,o?.gx??s-.45,o?.gy??r-.45)}else if(a==="sonic"||a==="frost"||a==="slime"||a==="anchor"||a==="blackhole")this.hasRecent("ring",s,r)||this.addEffect("ring",s,r,i,.3,28+(e.targets?.length||0)*2,c||(a==="frost"?"#9ce9ff":"#f0b4ff"));else{let h=t?.currentLayerStats?.theme;this.spawnWorldDebris(s,r,h?.rim,3,i,on(h)),this.flash(s,r,c||"#fff1bd",2.8,i)}}hasRecent(e,t,i){let{items:s,count:r}=this.effects;for(let a=0;a<r;a++){let o=s[a];if(o.kind===e&&o.gx===t&&o.gy===i&&o.age<.04)return!0}return!1}receiveEffect(e,t){let{kind:i}=e;if(i!=="ring"&&i!=="explosion"&&i!=="laser")return;let s=i==="laser"?e.x2??e.gx:e.gx,r=i==="laser"?e.y2??e.gy:e.gy;!Number.isFinite(s)||!Number.isFinite(r)||this.hasRecent(i,s,r)||this.addEffect(i,s,r,t,e.duration||.25,i==="ring"?e.radius||24:e.scale||1,e.color,e.crit||e.color==="#fde047"&&e.radius>=28,e.x1??s-.45,e.y1??r-.45,e.age||0)}addEffect(e,t,i,s,r,a,o,l=!1,c=t,h=i,u=0){let d=Qn(this.effects);return d.kind=e,d.gx=t,d.gy=i,d.x1=c,d.y1=h,d.baseY=s,d.life=r,d.size=a,d.color=o,d.glow=l,d.age=u,d.fresh=!0,d.h0=.76,d}later(e,t){this.pending.length<48&&this.pending.push({at:this.clock+e,run:t})}receiveLegacy(e,t){this.frame++;let i=this.frame;if(e)for(let s=Math.max(0,e.length-ip);s<e.length;s++){let r=e[s],a=r.age||0,o=this.legacy.get(r),l=o?.effect===r;l||(o=this.legacySlots[this.legacySlot],this.legacySlot=(this.legacySlot+1)%np,o.effect=r,this.legacy.set(r,o)),(!l||o.frame!==i-1||a<o.age||o.kind!==r.kind||o.gx!==r.gx||o.gy!==r.gy)&&this.receiveEffect(r,t),o.frame=i,o.age=a,o.kind=r.kind,o.gx=r.gx,o.gy=r.gy}}update(e,t,i,s){this.clock=i,this.updateActors(e,i,s),this.receiveLegacy(e.effects,s),this.profile.flashLight?this.flashLight.intensity=Math.min(3.2,this.flashIntensity*.42):(this.flashSprite.visible=this.flashIntensity>0,this.flashSprite.material.opacity=Math.min(.58,this.flashIntensity*.065)),this.flashIntensity=Math.max(0,this.flashIntensity-t*36);for(let r=this.pending.length-1;r>=0;r--){if(this.pending[r].at>i)continue;let[{run:a}]=this.pending.splice(r,1);a()}this.updateBreaks(t),this.updateTreasure(t,i),this.updateDebris(t),this.updateCoins(t),this.updateJewels(t),this.updateDust(t),this.updateEffects(t),this.updateRuleEffects(e,t,i,s)}updateActors(e,t,i){let s=e.pickaxe,r=this.pickaxe;if(r.root.visible=!!s,s){let l=e.state,c=window.DigGame.Config,h=c?.PICKAXE_TIERS,u=e.getPickaxeTier?.();if(!Number.isInteger(u)){u=0;for(let d=1;d<(h?.length||0);d++)l.heroLevel>=h[d].minHeroLv&&(u=d)}u=ba(u),(this.currentTier!==u||this.pickProfile!==this.profile)&&(this.restorePickAppearance(),this.currentTier!==void 0&&this.currentTier!==u&&(this.pickUpgradeAt=t,this.upgradeRing.gx=s.gx,this.upgradeRing.gy=s.gy,this.upgradeRing.baseY=i),r.setTier(u,h?.[u],!this.profile.environment),this.currentTier=u,this.pickProfile=this.profile),this.updatePickaxe(s,l,c,t,i,e.fever?.active===!0)}let a=e.chest;this.chest.root.visible=!!a,a&&(this.chest.root.position.set(a.gx-K,0,a.gy-K),this.chest.root.rotation.y=Math.PI*.25,this.chest.animate(t));let o=e.worm;this.worm.root.visible=!!o,o&&(this.worm.root.position.set(o.gx-K,0,o.gy-K),this.worm.root.rotation.y=Math.PI*.25,this.worm.animate(t,o))}updatePickaxe(e,t,i,s,r,a){let o=this.pickaxe,l=e.phase,c=fe(e.t||0,0,1),h=e.swing||0,u=.68+Math.sin(s*3.8)*(l?.034:.1),d=e.targetGx??e.gx,f=e.targetGy??e.gy,p=e.gx,y=e.gy,g=0,m=u,b=-.22,v=0,x=-.35;if(this.heroSleeping=(t.idleSeconds||0)>=(i?.CONSTANTS?.HERO_SLEEP_IDLE_SECONDS??30)&&(!l||l==="idle")&&h<=.01,this.heroSleeping)m=.42,b=.65+Math.sin(s*2.2)*.05;else if(l){if(l==="travel"){let S=c*c*(3-2*c),C=e.fromGx??e.gx,I=e.fromGy??e.gy;p=C+(d-C)*S,y=I+(f-I)*S,g=Math.sin(c*Math.PI)*Math.min(.6,.22+Math.hypot(d-C,f-I)*.08),b-=g*.6}else if(l==="windup")m+=c*.36,b-=c*.7;else if(l==="impact")m=.28,b=1.78,v=.78;else if(l==="recover"){let S=1-(1-c)**3;m=.28+(u-.28)*S+Math.sin(c*Math.PI)*.12,b=1.78-2*S,v=(1-c)**3*.58,x+=c*.52}}else{let S=h>0?Math.sin(h*Math.PI):0;m-=S*.36,b=h>0?-.58+S*1.48:-.22,v=fe((h-.22)*.9,0,.72),x+=S*.7}l==="impact"&&this.lastPickPhase!=="impact"&&this.strike(d,f,!1,r),this.lastPickPhase=l,o.root.position.set(p-K,.02+g,y-K),o.root.rotation.y=Math.PI*.25,o.shadow.position.y=.015-g,o.swingPivot.position.set(this.heroSleeping?.22:.32,m,.12),o.swingPivot.rotation.z=b,o.slashMat.opacity=v,o.slashMesh.visible=v>0,o.slashMesh.rotation.z=x,this.pickPoint.set(0,.69,0),o.model.localToWorld(this.pickPoint);let _=Math.max(0,1-(s-this.pickUpgradeAt)/rp)**2,M=this.profile.bloomPasses>0&&(a||_>0);if(this.pickGlowing!==M||this.feverAppearance!==a||this.feverTier!==this.currentTier||_>0||this.lastUpgradeFlash>0){this.pickGlowing=M,this.feverAppearance=a,this.feverTier=this.currentTier,this.lastUpgradeFlash=_;for(let{solid:S,heat:C,glint:I}of this.pickFinishes)M?S.layers.enable(Fe):S.layers.disable(Fe),C.value=a?.48:0,I.value=_*.94}if(a||_>0)if(this.auraOverride||(this.baseAuraColor.copy(o.auraSprite.material.color),this.baseAuraOpacity=o.auraSprite.material.opacity,this.baseAuraMask=o.auraSprite.layers.mask,this.baseSlashColor.copy(o.slashMat.color),this.auraOverride=!0),o.auraSprite.visible=!0,o.auraSprite.layers.enable(0),o.auraSprite.material.color.set(a?"#ffa439":"#fff1ae"),o.auraSprite.material.opacity=Math.min(.95,(a?.57+.13*Math.sin(s*16):0)+_*.89),a&&this.profile.feverScreen){let S=l==="windup"?Math.pow(c,2)*.3:l==="recover"?(1-c)*.86:v;o.slashMat.color.set("#ffac36"),o.slashMesh.layers.enable(Fe),o.slashMat.opacity=S,o.slashMesh.visible=S>0,o.slashMesh.scale.set(1.2,1.15,1),o.slashMesh.rotation.z=x+.27}else o.slashMesh.layers.disable(Fe),o.slashMesh.scale.setScalar(1),o.slashMat.color.copy(this.baseSlashColor);else this.restorePickAppearance()}restorePickAppearance(){let e=this.pickaxe;e.slashMesh.layers.disable(Fe),e.slashMesh.scale.setScalar(1),e.auraSprite.visible=!this.profile.bloomPasses,this.auraOverride&&(this.auraOverride=!1,e.auraSprite.material.color.copy(this.baseAuraColor),e.auraSprite.material.opacity=this.baseAuraOpacity,e.auraSprite.layers.mask=this.baseAuraMask,e.slashMat.color.copy(this.baseSlashColor))}stepAge(e,t){return e.fresh?(e.fresh=!1,0):(e.age+=t,t)}updateBreaks(e){let{items:t}=this.breaks,i=this.dummy;i.rotation.set(0,0,0);for(let s=this.breaks.count-1;s>=0;s--){let r=t[s];if(this.stepAge(r,e),r.age>=sp){let a=Math.max(2,Math.round((6+Math.floor(Math.random()*3))*this.profile.particles));this.spawnChips(r.gx,r.gy,r.baseY,r.pattern,r.tint,r.vein,a),r.special==="gold"?(this.spawnWorldCoins(r.gx,r.gy,14,r.baseY),this.flash(r.gx,r.gy,"#ffdb49",6,r.baseY)):r.special==="frozen"?this.sprayJewels(r.gx,r.gy,r.baseY+.1,"#99edff",9,"glint"):r.special==="mystery"&&this.clock-this.reveal[r.gy*me+r.gx]>.6&&this.specialTrigger(r,r.baseY),this.spawnDust(r.gx,r.gy,r.baseY-.15,r.tint,.34),Is(this.breaks,s)}}for(let s=0;s<this.breaks.count;s++){let r=t[s],a=1-(1-fe(r.age/sp,0,1))**3;i.scale.setScalar(1+a*.08),i.position.set(r.gx-K,r.baseY-Be*.5,r.gy-K),i.updateMatrix(),this.ghosts.setMatrixAt(s,i.matrix),this.ghosts.setColorAt(s,this.color.set(r.tint)),this.ghostFlash.setX(s,.52+a*.48),this.ghostStratum.setX(s,r.stratum)}yi(this.ghosts,this.breaks.count),this.breaks.count&&(this.ghostFlash.needsUpdate=!0,this.ghostStratum.needsUpdate=!0)}updateTreasure(e,t){let i=this.treasurePop;if(this.treasure.root.visible=i.age<.56,!this.treasure.root.visible)return;let s=i.age/.56,r=Math.sin(Math.PI*s)*.64;this.treasure.root.position.set(i.x,i.y-.16+r,i.z),this.treasure.root.rotation.y=.22+s*.46,this.treasure.root.scale.setScalar(.8*Math.min(1,(1-s)*5)),this.treasure.animate(t,Math.min(1,.12+s*5)),this.treasureShadow&&(this.treasureShadow.visible=!1);let a=i.age;this.stepAge(i,e),a<.087&&i.age>=.087&&(this.spawnWorldCoins(i.gx,i.gy,12,i.y+.3),this.sprayJewels(i.gx,i.gy,i.y+.6,"#62d8fb",13,"treasure"))}updateDebris(e){let{items:t}=this.debris,i=this.dummy;for(let s=this.debris.count-1;s>=0;s--){let r=t[s],a=this.stepAge(r,e);if(r.age>=r.life){r.flight&&this.spawnDust(r.tx+K,r.tz+K,r.floor,"#898593",.27),Is(this.debris,s);continue}if(r.flight){let o=r.age/r.flight;r.x=mt.lerp(r.sx,r.tx,o),r.y=mt.lerp(r.sy,r.floor,o)+1.42*Math.sin(Math.PI*o),r.z=mt.lerp(r.sz,r.tz,o),r.rx+=r.vrx*a,r.ry+=r.vry*a;continue}r.x+=r.vx*a,r.y+=r.vy*a-10*a*a,r.z+=r.vz*a,r.vy-=20*a,r.y<=r.floor&&(r.y=r.floor,r.bounced?(r.vy=0,r.vx*=.82,r.vz*=.82):(r.bounced=!0,r.vy*=-.34,r.vx*=.53,r.vz*=.53)),r.rx+=r.vrx*a,r.ry+=r.vry*a}for(let s=0;s<this.debris.count;s++){let r=t[s];i.position.set(r.x,r.y,r.z),i.rotation.set(r.rx,r.ry,0),i.scale.setScalar(r.scale*(r.flight?1:Math.max(.02,Math.min(1,(1-r.age/r.life)*2.4)))),i.updateMatrix(),this.chips.setMatrixAt(s,i.matrix),this.chips.setColorAt(s,r.color),this.chipStratum.setX(s,r.stratum)}yi(this.chips,this.debris.count),this.debris.count&&(this.chipStratum.needsUpdate=!0)}updateCoins(e){let{items:t}=this.coins,i=this.dummy;for(let s=this.coins.count-1;s>=0;s--){let r=t[s],a=this.stepAge(r,e);if(r.age>=r.life){Is(this.coins,s);continue}r.x+=r.vx*a,r.y+=r.vy*a,r.z+=r.vz*a,r.vy-=14*a,r.rot+=11*a}for(let s=0;s<this.coins.count;s++){let r=t[s];i.position.set(r.x,r.y,r.z),i.rotation.set(0,r.rot,0),i.scale.setScalar(fe((1-r.age/r.life)*2.8,.05,1)),i.updateMatrix(),this.worldCoins.setMatrixAt(s,i.matrix)}yi(this.worldCoins,this.coins.count)}updateJewels(e){let{items:t}=this.jewels;this.diamonds.count=this.crystals.count=this.stars.count=0;for(let i=this.jewels.count-1;i>=0;i--){let s=t[i],r=this.stepAge(s,e);if(s.age>=s.life){Is(this.jewels,i);continue}s.x+=s.vx*r,s.y+=s.vy*r-s.gravity*r*r*.5,s.z+=s.vz*r,s.vy-=s.gravity*r,s.bounce&&s.y<s.floor&&(s.y=s.floor,s.vy*=-.43,s.vx*=.65,s.vz*=.65),s.spin+=r*6.5}for(let i=0;i<this.jewels.count;i++){let s=t[i],r=s.star?this.stars:s.diamond?this.diamonds:this.crystals,a=s.scale*fe((s.life-s.age)*6,.02,1),o=this.dummy;o.position.set(s.x,s.y,s.z),s.star?(o.quaternion.copy(this.camera.quaternion),o.rotateZ(s.spin)):o.rotation.set(s.spin*.63,s.spin,s.spin*.37),o.scale.set(a,a*s.stretch,a),o.updateMatrix(),r.setColorAt(r.count,s.color),r.setMatrixAt(r.count++,o.matrix)}yi(this.diamonds,this.diamonds.count),yi(this.crystals,this.crystals.count),yi(this.stars,this.stars.count)}updateDust(e){let{items:t}=this.dust,i=this.dummy;i.quaternion.copy(this.camera.quaternion);for(let s=this.dust.count-1;s>=0;s--){let r=t[s];this.stepAge(r,e),r.age>=r.life&&Is(this.dust,s)}for(let s=0;s<this.dust.count;s++){let r=t[s],a=r.age/r.life,o=.52+a*1.16;i.position.set(r.x+a*.11,r.y+a*.45,r.z),i.scale.set(o,o*.72,1),i.updateMatrix(),this.dustClouds.setMatrixAt(s,i.matrix),this.color.set(r.tint),r.raw||this.color.lerp(this.mineralColor.set("#f4dbb0"),.45),this.dustClouds.setColorAt(s,this.color),this.dustOpacity.setX(s,(1-a)**2)}yi(this.dustClouds,this.dust.count),this.dust.count&&(this.dustOpacity.needsUpdate=!0)}addEffectInstance(e,t,i,s,r,a,o,l,c,h){let u=this.dummy;u.position.set(t,i,s),h?u.quaternion.setFromUnitVectors(this.up,h):u.rotation.set(0,0,0),u.scale.set(r,a,o),u.updateMatrix();let d=e.count++;e.setMatrixAt(d,u.matrix),e.setColorAt(d,this.color.set(l)),e.userData.opacity.setX(d,c)}setRing(e,t,i,s,r){this.addEffectInstance(e,t.gx-K,t.baseY+.095,t.gy-K,i,1,i,s,r)}updateEffects(e){let t=this.effects;for(let s=t.count-1;s>=0;s--){let r=t.items[s];this.stepAge(r,e),r.age>=r.life&&Is(t,s)}for(let s of this.effectBatches)s.count=0;let i=(this.clock-this.pickUpgradeAt)/rp;if(i<1){let s=this.profile.bloomPasses?this.glowRings:this.rings;this.setRing(s,this.upgradeRing,.4+(1-(1-i)**2)*2.85,"#fff1ae",(1-i)*.92)}for(let s=0;s<t.count;s++){let r=t.items[s];if(r.age<0)continue;let a=fe(r.age/r.life,0,1),o=r.gx-K,l=r.gy-K;if(r.kind==="bolt"){let c=(1-a)*(.6+.4*Math.sin(r.age*90+r.seed)),h=r.x1-K,u=r.baseY+r.h0,d=r.y1-K;for(let f=1;f<=3&&this.lasers.count<this.laserCap;f++){let p=f/3,y=f<3?.42:0,g=r.x1-K+(o-r.x1+K)*p+Math.sin(r.seed*3.7+f*2.1)*y,m=r.baseY+r.h0+(.08-r.h0)*p,b=r.y1-K+(l-r.y1+K)*p+Math.cos(r.seed*2.9+f*1.7)*y;this.end.set(g-h,m-u,b-d);let v=Math.max(.1,this.end.length());this.end.normalize(),this.addEffectInstance(this.lasers,(h+g)/2,(u+m)/2,(d+b)/2,1.5,1.5,v,f===2?"#ffffff":r.color,c,this.end),h=g,u=m,d=b}}else if(r.kind==="explosion"||r.kind==="tnt"){if(this.booms.count<this.boomCap){let c=(.42+r.size*.55)*(.45+Math.sin(a*Math.PI*.85)*.65);this.addEffectInstance(this.booms,o,r.baseY+.26,l,c*1.15,c*.7,c*1.15,a<.28?"#fff7d6":a<.62?"#ffae33":"#f95a16",(1-a)**2*.91)}if(r.kind==="tnt"&&this.blastWaves.count<8){let c=.33+(1-(1-a)**2)*2.2*r.size;this.addEffectInstance(this.blastWaves,o,r.baseY+.14,l,c,c,c,"#ffb752",(1-a)*.92)}this.glowRings.count<this.glowRingCap&&this.setRing(this.glowRings,r,(.5+a*1.85)*Math.min(1,r.size*1.6),"#ff9633",(1-a)*.88)}else if(r.kind==="ring"){let c=r.glow?this.glowRings:this.rings;if(c.count<(r.glow?this.glowRingCap:this.ringCap)){let h=Math.max(.2,r.size/22*(.35+a*1.05));this.setRing(c,r,h,r.color||"#fde047",(1-a)*.85)}}else if(r.kind==="laser"&&this.lasers.count<this.laserCap){this.start.set(r.x1-K,r.baseY+r.h0,r.y1-K),this.end.set(o,r.baseY+.08,l);let c=this.end.x-this.start.x,h=this.end.y-this.start.y,u=this.end.z-this.start.z,d=Math.max(.1,Math.hypot(c,h,u));this.start.lerp(this.end,.5),this.end.set(c,h,u).normalize(),this.addEffectInstance(this.lasers,this.start.x,this.start.y,this.start.z,(1.2-a*.5)*r.size,(1.2-a*.5)*r.size,d,r.color||"#7dd3fc",(1-a)*.95,this.end)}}for(let s of this.effectBatches)u2(s)}};var p2=Math.PI*2,dp=56,fp=20,Ku=[[.54,-3.1,2.85,-1.2],[1.1,3.3,3.55,-2.7],[1.68,-.6,4.7,-3.4],[2.38,2.9,3.25,.7],[3.18,-2.9,4.04,1.1],[3.94,2.8,4.85,-2.2]],pp=["#ffe183","#ffc04e","#ff9d85","#b8fdff"].map(n=>new se(n)),$u=["#ffbd3e","#ffe98f","#ffce55"].map(n=>new se(n)),m2=Object.freeze({});function es(n){let e=fe(n,0,1);return e*e*(3-2*e)}function mp(n,e,t,i,s){let r=new Rt(e,t,i);return r.instanceMatrix.setUsage(Pe),r.count=0,r.visible=r.frustumCulled=!1,r.userData.skipBloomDepth=!0,s&&r.layers.enable(Fe),n.add(r),r}function g2(){let n=[new je(.5,.5,.13,12)];for(let t of[-1,1])n.push(new je(.355,.355,.028,12).translate(0,t*.069,0)),n.push(new ut(.27,.025,.27).rotateY(Math.PI/4).translate(0,t*.083,0));let e=_t(n);for(let t of n)t.dispose();return e}function v2(){return new at({uniforms:{uAlpha:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vBeamUv;
      void main() {
        vBeamUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uAlpha;
      uniform float uTime;
      varying vec2 vBeamUv;
      void main() {
        float top = 1.0 - smoothstep(.27, 1.0, vBeamUv.y);
        float bands = pow(.5 + .5 * cos(vBeamUv.x * 50.265 + vBeamUv.y * 4.8 - uTime * 1.5), 4.0);
        float current = pow(.5 + .5 * cos(vBeamUv.y * 19.0 - uTime * 3.4 + bands * .5), 6.0);
        vec3 gold = mix(vec3(1.0,.37,.035), vec3(1.0,.95,.60), bands * .68 + current * .18);
        gl_FragColor = vec4(gold, uAlpha * top * (.10 + .28 * bands + current * .12));
        #include <colorspace_fragment>
      }
    `,transparent:!0,blending:Bt,depthWrite:!1,side:gi,forceSinglePass:!0})}var Dl=class{constructor(e){this.dummy=new Ge,this.beams=mp(e,new je(1.05,.71,1,24,1,!0),v2(),3,!0),this.beams.renderOrder=7,this.particles=mp(e,g2(),new st({roughness:.29,metalness:.44,envMapIntensity:.8,emissive:"#bd731f",emissiveIntensity:.26}),dp+Ku.length*fp,!1),this.particles.setColorAt(0,$u[0]),this.particles.instanceColor.setUsage(Pe),this.clear()}setQuality(e){this.low=e.tier==="low"}start(e){this.active||this.pendingDone||(this.reducedMotion=!!e,this.duration=this.reducedMotion?2:6,this.active=!0,this.age=0)}clear(){this.active=this.pendingDone=!1,this.cameraLift=0,this.beams.count=this.particles.count=0,this.beams.visible=this.particles.visible=!1}advance(e){if(this.active)if(this.age+=e,this.age+1e-6>=this.duration)this.clear(),this.pendingDone=!0;else{let t=es((this.duration-this.age)/.68);this.cameraLift=this.reducedMotion?0:3.55*es(this.age/3.45)*t}}publishDone(e){this.pendingDone&&(this.pendingDone=!1,e.emit("ceremony:done",m2))}draw(e){if(!this.active)return;let t=this.age,i=es(t/.23)*es((this.duration-t)/.48),s=2.8+9.2*es(t/(this.reducedMotion?.43:1.32)),r=this.beams;r.material.uniforms.uAlpha.value=i,r.material.uniforms.uTime.value=this.reducedMotion?0:t,r.count=this.low?2:3;for(let c=0;c<r.count;c++){let h=.27+c*.48;this.writeMatrix(r,c,0,e-.92+s/2,0,h,s,h,0,c*.64,0)}r.visible=!0,r.instanceMatrix.needsUpdate=!0,this.particles.count=0;let a=this.low||this.reducedMotion?24:dp,o=this.reducedMotion?.75:1.28;for(let c=0;c<a;c++){let h=Ei(c,77)*o+.24;if(t<h)continue;let u=(t-h)%o/o,d=(Ei(c,78)-.5)*12+u*.4,f=(Ei(c,79)-.5)*11+u*.25,p=e+6.85-u*(.95+5.2*u),y=(.17+Ei(c,80)*.24)*es(u*6)*es((1-u)*8)*i,g=this.reducedMotion?.64+c:t*5.7+c*2;this.particle(d,p,f,y,y,y,g,g*.52,c,$u[c%$u.length])}let l=this.low||this.reducedMotion?10:fp;for(let c=0;c<Ku.length;c++){let[h,u,d,f]=Ku[c],p=(t-h*(this.reducedMotion?.67:1))/.91;if(p<0||p>=1)continue;let y=.12+(this.reducedMotion?1.72:2.36)*(1-(1-p)**3),g=(.08+.19*(1-p))*es((1-p)*4)*i;for(let m=0;m<l;m++){let b=m*p2/l+c*.73,v=Math.cos(b),x=Math.sin(b);this.particle(u+y*v,e+d+y*x-p*p*.96,f+y*Math.sin(b*2)*.49,g,g*2.8,g,.65,m,-b,pp[(m+c)%pp.length])}}this.particles.visible=this.particles.count>0,this.particles.visible&&(this.particles.instanceMatrix.needsUpdate=!0,this.particles.instanceColor.needsUpdate=!0)}particle(e,t,i,s,r,a,o,l,c,h){let u=this.particles,d=u.count++;u.setColorAt(d,h),this.writeMatrix(u,d,e,t,i,s,r,a,o,l,c)}writeMatrix(e,t,i,s,r,a,o,l,c,h,u){let d=this.dummy;d.position.set(i,s,r),d.scale.set(a,o,l),d.rotation.set(c,h,u),d.updateMatrix(),e.setMatrixAt(t,d.matrix)}};var ln=[-1,1],An=[Math.PI/2,0,0],vp="#28202e";function Lr(n,e,t,i,s,r,a=!0){let o=n.material(vp);for(let l of ln)n.ball(e,o,[l*t,i,s],[.23,.26,.13]),n.ball(e,n.material(r),[l*t-.025,i+.035,s+.059],[.084,.09,.038]),a&&n.rock(e,o,[l*t,i+.19,s-.025],[.32,.09,.17],[0,0,l*.36])}function Qu(n,e,t,i,s,r,a){n.cylinder(e,n.material("#ffe5ad"),[t,i+r*.35,s],[r*.29,r*.7,r*.29],[0,0,-.18],.78,7),n.ball(e,n.material(a),[t+r*.055,i+r*.72,s],[r,r*.52,r*.94]),n.octa(e,n.material("#ffecc3"),[t-r*.11,i+r*.96,s+r*.06],[r*.16,r*.1,r*.16])}function y2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#915631"),o=n.material("#e8ad66"),l=n.material("#663a2a"),c=n.material("#be723e"),h=n.material("#7fa744");n.ball(e,a,[0,1.32,-.12],[2.15,2.45,1.61]),n.ball(e,o,[0,1.27,.54],[1.21,1.35,.48]),n.ball(t,a,[0,.21,.04],[1.59,1.34,1.05]),n.ball(t,o,[0,-.02,.49],[.85,.48,.56]),n.ball(t,l,[0,.073,.75],[.35,.24,.19]),Lr(n,t,.35,.37,.49,"#ffe1a0");for(let u of ln){let d=u<0?i:s;n.ball(t,a,[u*.65,.73,-.09],[.53,.55,.42]),n.ball(t,o,[u*.65,.76,.078],[.32,.34,.13]),n.ball(e,l,[u*.57,.31,.36],[.74,.59,.99]),n.ball(d,a,[u*.16,-.47,.14],[.73,1.36,.75],[0,0,u*.17]),n.tube(d,c,[[0,.06,.22],[u*.41,-.29,.38],[u*.16,-.7,.51],[u*.34,-.96,.39]],.105,8);for(let f=0;f<3;f++){let p=u*(.02+.17*f);n.rod(d,c,[p,-.86,.43],[p*1.1,-1.13+f*.035,.69],.16,.38)}n.tube(e,c,[[u*.8,2.14,.13],[u*.55,1.84,.67],[u*.34,1.35,.82],[u*.75,.91,.53]],.092,9),n.ball(r,h,[u*.53,.18,-.24],[1.03,.52,.82])}Qu(n,r,-.63,.36,-.28,.48,"#e55344"),Qu(n,r,.5,.36,-.23,.66,"#ff9655"),Qu(n,r,.91,.24,-.34,.36,"#f4ce69"),et(n.octa(r,pt(n,"#c7f875",.5),[.26,.46,-.02],[.15,.21,.15]))}function x2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#c57a25",{metalness:.3}),o=n.material("#f9bd4c",{metalness:.43}),l=n.material("#87502e"),c=n.material("#ffde93");n.ball(e,l,[0,1.25,-.08],[2.35,2,1.65]),n.cylinder(r,a,[0,.04,0],[2.24,.64,2.22],An,1.06,18),n.cylinder(r,c,[0,.04,.34],[2.02,.09,2.01],An,1,20),n.ring(r,o,[0,.04,.39],[1.94,1.94,.9],void 0,.048),n.ring(r,a,[0,.04,.405],[1.14,1.14,.71],void 0,.031),et(n.octa(r,pt(n,"#ffbc63",.56),[0,.04,.43],[.34,.44,.14]));for(let h=0;h<10;h++){let u=h*Math.PI/5;n.octa(r,o,[Math.sin(u)*.92,.04+Math.cos(u)*.92,.41],[.16,.18,.12],[0,0,-u])}n.ball(t,o,[0,.13,.17],[1.19,.8,.73]),Lr(n,t,.295,.23,.5,"#ffe79a");for(let h of ln){let u=h<0?i:s;n.ball(r,a,[h*1.03,-.09,-.29],[.78,1.07,.25],[0,h*.23,h*.6]),n.ball(r,c,[h*1.18,-.16,-.17],[.5,.71,.12],[0,0,h*.6]),n.rod(t,l,[h*.29,.43,.18],[h*.54,.85,.23],.13),n.ball(t,o,[h*.54,.85,.23],[.28,.25,.25]),n.ball(u,a,[h*.21,-.21,.12],[.56,.87,.52],[0,0,h*.62]);for(let d=0;d<2;d++)n.rod(e,l,[h*.71,.91-d*.3,-.48],[h*(1.3+d*.08),.15,-.63+d*.48],.23)}}function b2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#bb5636"),o=n.material("#e58554"),l=n.material("#513038"),c=pt(n,"#ff5422",1.4);n.box(e,a,[0,1.48,-.08],[1.86,1.88,1.26]),n.cylinder(e,l,[0,1.57,.61],[1.23,.19,1.31],An,1,13),et(n.ball(e,c,[0,1.46,.71],[.83,.76,.17])),n.ring(e,o,[0,1.58,.73],[1.28,1.36,1.3],void 0,.077);for(let h=0;h<3;h++)n.rock(e,l,[h*.24-.24,1.45,.82],[.095,.65,.13],[0,0,.08]),et(n.octa(e,pt(n,"#ffd45b",1.55),[h*.26-.26,1.26+h%2*.1,.82],[.16,.25,.14]));n.box(t,o,[0,.13,-.02],[1.36,.79,.94]),n.box(t,a,[0,-.21,.17],[.98,.26,.73]),n.box(t,l,[0,.12,.472],[.95,.27,.11]),n.cylinder(r,a,[0,.41,-.4],[.54,.62,.55],void 0,1.15,10,!0),n.ring(r,l,[0,.73,-.4],[.55,.55,.5],[-Math.PI/2,0,0],.06);for(let h of ln){let u=h<0?i:s;n.box(e,l,[h*.48,.3,.19],[.69,.53,.86]),n.cylinder(u,l,[h*.1,-.18,0],[.64,.66,.65],[0,0,h*.28],1,8),n.box(u,a,[h*.19,-.69,.15],[.66,.75,.79],[0,0,h*.12]),n.tube(u,l,[[h*.05,-.4,.527],[h*.27,-.57,.55],[h*.16,-.76,.55],[h*.3,-.87,.54]],.034,7),n.tube(e,l,[[h*.67,2.32,.53],[h*.48,2.13,.57],[h*.79,1.99,.54]],.036,6),et(n.box(t,c,[h*.27,.13,.543],[.28,.12,.075],[0,0,h*.2]))}}function _2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#6b676c"),o=["#858088","#aa9f97","#5b606c"].map(c=>n.material(c,{roughness:.55})),l=n.material("#d39b73");n.ball(e,a,[0,1.26,-.26],[2.13,2.43,1.66]),n.ball(e,l,[0,1.1,.5],[1.34,1.75,.45]);for(let c=0;c<4;c++)for(let h=-2;h<=2;h++){let u=h*.54+c%2*.16;n.rock(r,o[(h+3+c)%3],[Math.sin(u)*(1.07-c*.058),.94-c*.46,-.12-Math.cos(u)*.81],[.76-c*.05,.77,.46],[-.45+c*.26,-u,h*.17])}n.ball(t,o[1],[0,.04,.16],[1.24,.8,.99]),n.rock(t,l,[0,-.11,.63],[.82,.43,.88],[.08,0,0]),n.ball(t,n.material(vp),[0,-.07,1.01],[.26,.18,.16]),Lr(n,t,.33,.16,.554,"#ffca8c"),et(n.octa(t,pt(n,"#ffc18f",.48),[0,.4,.46],[.19,.22,.11]));for(let c of ln){let h=c<0?i:s;n.ball(e,a,[c*.54,.24,-.13],[.73,.46,1.08]),n.ball(h,a,[c*.12,-.33,.22],[.7,1.03,.8]);for(let u=0;u<2;u++)n.octa(h,o[1],[c*(.04+u*.24),-.67,.64],[.21,.36,.32])}for(let c=0;c<4;c++)n.rock(r,o[c%3],[0,-.83-c*.11,-.73-c*.24],[.82-c*.15,.53-c*.07,.76],[.19+c*.1,0,0])}function M2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#e6f6ff"),o=n.material("#669ec5"),l=n.material("#344964"),c=pt(n,"#8dedff",.9);n.ball(e,o,[0,1.24,-.14],[2.21,2.27,1.66]),n.ball(e,a,[0,1.29,.53],[1.46,1.71,.65]),n.ball(t,a,[0,.1,.1],[1.66,1.18,1.07]),n.ball(t,a,[0,-.16,.59],[.86,.49,.54]),n.ball(t,l,[0,-.055,.87],[.3,.18,.14]);for(let h of ln){let u=h<0?i:s;n.ball(t,l,[h*.47,.23,.46],[.37,.91,.3],[0,h*.18,h*-.29]),n.ball(t,o,[h*.64,.54,-.12],[.46,.47,.38]),n.ball(t,a,[h*.64,.56,.048],[.29,.28,.13]),n.ball(e,l,[h*.59,.23,.29],[.76,.45,.9]),n.ball(u,a,[h*.19,-.4,.1],[.67,1.33,.72],[0,0,h*.23]),n.ball(u,l,[h*.26,-.84,.3],[.64,.55,.76]),et(n.rod(t,c,[h*.43,-.19,.75],[h*.51,-.77,.75],.28,.08));for(let d=0;d<3;d++)et(n.octa(r,c,[h*(.38+d*.19),.35-d*.2,-.25],[.25,.81-d*.13,.36],[-.27,0,h*-.53]))}Lr(n,t,.37,.24,.614,"#b9fcff",!1)}function S2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#425668",{metalness:.64}),o=n.material("#bc7049",{metalness:.56}),l=n.material("#efb465",{metalness:.52});n.box(e,a,[0,1.42,-.14],[1.93,1.65,1.23]),n.box(e,o,[0,1.58,.33],[1.75,1.42,.58]),n.cylinder(e,a,[0,1.6,.69],[1.22,.19,1.22],An,1,16),n.cylinder(r,l,[0,0,0],[.91,.18,.91],An,1,14);for(let c=0;c<10;c++){let h=c*Math.PI/5;n.rock(r,l,[Math.sin(h)*.49,Math.cos(h)*.49,0],[.23,.29,.26],[0,0,-h])}n.cylinder(r,a,[0,0,.11],[.38,.1,.38],An,1,8),n.box(t,o,[0,.17,0],[1.34,.89,.91]),n.cylinder(t,a,[0,.185,.46],[.76,.21,.76],An),et(n.ball(t,pt(n,"#85ffe0",1.15),[0,.185,.587],[.5,.51,.23])),n.rod(t,a,[.39,.5,-.2],[.57,.99,-.22],.11),et(n.octa(t,pt(n,"#ffd77c",.66),[.57,.99,-.22],[.23,.24,.23]));for(let c of ln){let h=c<0?i:s;n.box(e,a,[c*.51,.28,.14],[.67,.54,.95]),n.cylinder(h,a,[c*.03,-.2,.06],[.53,.74,.57],[0,0,c*.12],.83,10),n.box(h,o,[c*.09,-.71,.16],[.66,.57,.74]),n.rock(h,l,[c*.1,-.71,.56],[.33,.27,.18])}}function w2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#8e4dbc"),o=n.material("#5b3c93"),l=n.material("#c77cec"),c=pt(n,"#c98dff",1);n.ball(e,o,[0,1.03,-.09],[2.48,1.44,1.69]),n.ball(e,a,[0,1.28,-.26],[2.47,1.43,1.72]),n.ball(t,l,[0,.075,.04],[1.55,.6,.49]),n.rock(t,o,[0,-.05,.3],[.52,.18,.2]),Lr(n,t,.44,.24,.27,"#ffd5ff",!1);for(let h of ln){let u=h<0?i:s;for(let f=0;f<3;f++){let p=-.69+f*.39;n.rod(e,o,[h*.98,.79,p],[h*(1.36+f*.06),.57,p],.25),n.rod(e,a,[h*(1.36+f*.06),.57,p],[h*(1.36+f*.13),.08,p+.12],.26,.4)}let d=h<0?1.18:.75;n.ball(u,a,[h*.19,.02,.39],[.81*d,.73*d,.83*d]),n.ball(u,l,[h*.18,.34*d,.67],[.53*d,.42*d,1.06*d],[.41,h*.31,0]),n.ball(u,a,[h*.14,-.24*d,.69],[.5*d,.36*d,.9*d],[-.25,h*-.22,0]);for(let f=0;f<3;f++){let p=h*(.28+f*.24);et(n.octa(r,c,[p,.44-f*.08,-.24+f*.18],[.48,1.52-f*.2,.5],[-.24+f*.12,0,h*-.3]))}}et(n.octa(r,pt(n,"#f4c6ff",1.1),[.03,.72,-.41],[.49,1.76,.46],[-.2,.26,.1]))}function E2(n,{body:e,head:t,left:i,right:s,back:r}){let a=n.material("#41303c"),o=n.material("#251f31"),l=n.material("#ffd598"),c=pt(n,"#ff5726",1.34);n.ball(e,a,[0,1.27,-.22],[1.98,2.38,1.53],[.28,0,0]),n.ball(e,n.material("#8c3736"),[0,1.28,.38],[1.24,1.56,.61]),n.ball(t,o,[0,.16,.17],[1.75,1.01,1.09]),n.ball(t,a,[0,-.16,.49],[1.74,.5,.82]),n.rock(t,n.material("#b04c45"),[0,-.095,.87],[1.21,.15,.16]),Lr(n,t,.48,.24,.626,"#ffd88a");for(let h=-2;h<=2;h++){let u=h*.27;n.rod(t,l,[u,.53-Math.abs(h)*.055,0],[u*1.32,1.06-Math.abs(h)*.115,-.09],.26,.06)}et(n.octa(t,c,[0,.65,.19],[.31,.41,.23])),n.tube(r,o,[[0,.04,-.1],[.13,-.46,-.64],[.53,-.78,-1.16],[1.03,-.65,-1.48]],.28,10),et(n.tube(r,c,[[0,.28,-.25],[.14,-.2,-.65],[.55,-.52,-1.13],[1.02,-.44,-1.45]],.052,10));for(let h of ln){let u=h<0?i:s;n.ball(e,o,[h*.53,.24,-.03],[.81,.51,1.13]),n.ball(u,a,[h*.13,-.34,.25],[.62,1.07,.7],[0,0,h*.25]);for(let d=0;d<3;d++)n.rod(u,l,[h*(.03+d*.17),-.63,.5],[h*(.03+d*.23),-.74,.74],.13,.26);n.tube(t,a,[[h*.65,.17,.23],[h*.93,.28,-.05],[h*1.02,.59,-.28]],.15,6),et(n.tube(r,c,[[h*.36,.84,-.31],[h*.6,.45,-.51],[h*.42,.2,-.73],[h*.63,-.06,-.63],[h*.45,-.42,-.76]],.054,10))}}var Ia=Object.freeze({root_bear:{build:y2,tint:"#a7dc66",rock:"#a65d3a",head:[0,2.41,.28],arms:[.9,1.96,.16],back:[0,2.18,-.7]},dune_beetle:{build:x2,tint:"#ffc35c",rock:"#c48733",head:[0,2.51,.34],arms:[.97,1.33,.27],back:[0,1.41,.3]},kiln_golem:{build:b2,tint:"#ff8052",rock:"#b95f42",head:[0,2.59,-.03],arms:[1,1.89,0],back:[0,2.24,-.12]},stoneback_pangolin:{build:_2,tint:"#e2b59a",rock:"#8d8290",head:[0,2.48,.3],arms:[.86,1.48,.2],back:[0,1.88,-.33]},frostfang_badger:{build:M2,tint:"#7bdcff",rock:"#9bc5df",head:[0,2.45,.19],arms:[.85,1.77,.12],back:[0,2.41,-.36]},gear_warden:{build:S2,tint:"#7ff6d4",rock:"#b97958",head:[0,2.35,-.07],arms:[1,1.82,.01],back:[0,1.6,.8]},crystal_crab:{build:w2,tint:"#c998ff",rock:"#a076ce",head:[0,1.56,.63],arms:[1.13,1.24,.38],back:[0,1.79,-.27]},magma_newt:{build:E2,tint:"#ff6541",rock:"#653746",head:[0,2.42,.34],arms:[.82,1.55,.11],back:[0,1.27,-.43]}}),gp={spore:{tint:"#64f1b1",rock:"#357864",ramp:["#244951","#358b70","#b1dc9c"]},crystal:{tint:"#b392ff",rock:"#7654a6",ramp:["#3b285d","#7551b6","#b3e1fb"]},frost:{tint:"#99e9ff",rock:"#5b93ba",ramp:["#244861","#6598c3","#e3f7ff"]},gear:{tint:"#ffc76b",rock:"#875d47",ramp:["#38414f","#a06b46","#edcb83"]},lava:{tint:"#ff783c",rock:"#54343d",ramp:["#262430","#55404e","#db815a"]}};function T2(n,{ramp:e,tint:t}){let i=e.map(a=>new se(a)),s=new Set,r={};for(let{material:a}of n){if(s.has(a))continue;s.add(a);let{color:o,emissive:l}=a;if(o.getHex()===2629678)continue;o.getHSL(r,Tt);let c=fe((r.l-.16)/.73,0,1);c<.52?o.copy(i[0]).lerp(i[1],c/.52):o.copy(i[1]).lerp(i[2],(c-.52)/.48),l.getHex()!==0&&l.set(t)}}function ed(n,e,t,i,s){let r=n.material("#69a68a"),a=n.material("#365e63"),o=n.geometry("variant-spore-cap",()=>new Vi([[0,.46],[.3,.45],[.49,.52],[.49,.58],[.4,.75],[.26,.83],[.09,.86],[0,.86]].map(([c,h])=>new re(c,h)),12)),l=Qe(e,t,i,[0,.2,-.2]);n.cylinder(l,r,[0,.23,0],[.23,.53,.23],void 0,.68,8),n.ball(l,a,[0,.47,0],[.82,.11,.82]),n.mesh(l,o,n.material(s,{roughness:.43}));for(let c=0;c<4;c++){let h=c*1.56+.28;et(n.ball(l,pt(n,"#a2ff92",.76),[Math.cos(h)*.255,.838,Math.sin(h)*.255],[.129,.067,.129]))}}function Ul(n,e,t,i,s,r,a){let o=Qe(e,t,i,[0,.24,s]);n.cylinder(o,n.material(r,{roughness:.22,metalness:.18,flatShading:!0}),[0,.29,0],[.36,.58,.36],void 0,.8,5),et(n.cylinder(o,pt(n,a,.48),[0,.7,0],[.288,.25,.288],void 0,0,5)),n.rod(o,n.material(a),[.086,.15,.157],[.071,.6,.137],.034,.7)}function A2(n,e){let t=Qe(e,[.13,.06,.42],.66,[0,.12,.16]),i=pt(n,"#b4efff",.5);n.cylinder(t,n.material("#4c779e"),[0,0,0],[1.01,.16,1.01],An,.81,6);for(let s=0;s<6;s++){let r=Qe(t,[0,0,.115],1,[0,0,s*Math.PI/3]);et(n.rod(r,i,[0,.035,0],[0,.45,0],.061));for(let a of ln)et(n.rod(r,i,[0,.25,0],[a*.134,.35,0],.046))}}function td(n,e,t,i){let s=Qe(e,t,i,[-.14,.16,-.17]),r=n.material("#3d2d3a"),a=n.material("#60434c");n.shape(s,r,[[-.45,-.17],[-.29,.34],[.22,.35],[.46,.12],[.33,-.28],[-.15,-.35]],.25,.06),n.rock(s,a,[-.27,.17,.16],[.31,.17,.1],[0,-.06,.43]);let o=pt(n,"#ff7736",1.06);et(n.tube(s,o,[[-.26,-.23,.186],[-.095,-.07,.178],[-.14,.032,.18],[.062,.13,.179],[.17,.31,.169]],.04,8)),et(n.tube(s,o,[[-.095,-.07,.179],[.076,-.118,.18],[.28,-.041,.176]],.026,6)),et(n.octa(s,pt(n,"#ffd272",.83),[-.113,.012,.19],[.105,.19,.062],[0,0,.51]))}function R2(n,e,t,i,s){let r=Qe(t,[.43,.57,-.24],1,[-.11,.14,-.1]),a=Qe(i,[.23,-.05,.33],1,[0,.2,-.16]);if(e==="spore")ed(n,r,[.1,.03,-.05],.91,"#5289b0"),ed(n,r,[-.4,.02,.08],.62,"#378d71"),ed(n,a,[.21,.04,.06],.49,"#38a880");else if(e==="crystal")n.rock(r,n.material("#514271"),[.04,.06,0],[.87,.33,.53],[0,.23,0]),Ul(n,r,[.05,.02,-.03],1.05,-.28,"#8d65ce","#c7a3ff"),Ul(n,r,[.26,.04,.11],.69,-.62,"#469bbb","#9be9ef"),Ul(n,r,[-.24,-.04,.07],.67,.32,"#a15bbd","#e2aaff"),Ul(n,a,[.18,-.14,.28],.64,-.53,"#5d90bf","#9aeaff");else if(e==="frost"){n.rock(r,n.material("#b4d9ed"),[.07,.14,.01],[.78,.41,.63],[0,-.18,-.19]),A2(n,r),n.box(a,n.material("#6d9abf"),[.04,-.02,.12],[.7,.31,.58],[.13,.17,-.23]);for(let o=0;o<3;o++){let l=o*.22-.13;et(n.rod(a,pt(n,"#9bdefa",.52),[l,-.05,.4],[l+.03,-.36-o%2*.16,.44],.17,.1))}}else if(e==="gear"){gf(n,Qe(r,[.08,.1,.12],.66,[.03,.15,.2]),"#cea057",.69);let o=n.material("#56616c",{metalness:.62,roughness:.47}),l=n.material("#dca56a",{metalness:.53});for(let c of[i,s]){let h=Qe(c,[c===i?.19:-.19,-.22,.41],.85,[0,c===i?.2:-.2,-.13]);n.box(h,o,[0,0,0],[.76,.58,.28]),n.box(h,l,[0,.02,.145],[.54,.39,.11],[0,0,-.055]);for(let u of[-.27,.27])for(let d of[-.173,.173])n.cylinder(h,l,[u,d,.156],[.13,.08,.13],An,.83,6);et(n.octa(h,pt(n,"#ffa344",.66),[.06,-.016,.21],[.15,.23,.085]))}}else e==="lava"&&(td(n,r,[.08,.07,.11],.85),td(n,a,[.09,-.24,.21],.99),td(n,s,[-.24,-.26,.53],.75))}function C2(n,e,t,i){let s=n.material,r=s.onBeforeCompile,a=s.customProgramCacheKey(),o={value:i?new se(i).multiplyScalar(.74):new se(.8,.027,.012)};s.onBeforeCompile=(l,c)=>{r(l,c),l.uniforms.bossPressure=e,l.uniforms.bossImpact=t,l.uniforms.bossPressureTint=o,l.fragmentShader=`uniform float bossPressure;
uniform float bossImpact;
uniform vec3 bossPressureTint;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += bossPressureTint * bossPressure + vec3(1.2) * bossImpact;`)},s.customProgramCacheKey=()=>a+"/boss",s.envMapIntensity=.58}function yp(n,e=null){if(!Object.hasOwn(Ia,n))return null;let t=Object.hasOwn(gp,e)?gp[e]:null,i=Ia[n],s=t?{...i,tint:t.tint,rock:t.rock}:i,r=_r(),a=Qe(),o=Qe(a,void 0,1,void 0,ci),l=Qe(o,s.head,1,void 0,ci),c=Qe(o,[-s.arms[0],s.arms[1],s.arms[2]],1,void 0,ci),h=Qe(o,s.arms,1,void 0,ci),u=Qe(o,s.back,1,void 0,ci);s.build(r,{body:o,head:l,left:c,right:h,back:u}),t&&(T2(jn(a),t),R2(r,e,l,h,c));let d=jn(a),f=d.filter(_=>!_.layers.isEnabled(Fe)),p=d.filter(_=>_.layers.isEnabled(Fe));a.updateMatrixWorld(!0);let y=d.map(_=>{let M=_.parent,S=_.position.clone();for(;!M.isBone&&M!==a;)S.applyMatrix4(M.matrix),M=M.parent;return{bone:M,center:S,color:_.material.color.clone()}}),g=r.rigidRig(a),m=r.batch(a,f,{skeleton:g,castShadow:!0}),b=r.batch(a,p,{skeleton:g,glowing:!0}),v={value:0},x={value:0};for(let _ of[m,b])C2(_,v,x,t?.tint);return m.userData.skipBloomDepth=!0,a.userData.dispose=()=>r.dispose(),{id:n,variant:t?e:null,def:s,root:a,body:o,head:l,left:c,right:h,back:u,solid:m,lit:b,pressure:v,impact:x,fragments:y}}function xp(n,e,t,i,s,r,a,o=1.2){let{id:l,body:c,head:h,left:u,right:d,back:f,pressure:p,impact:y}=n,g=Math.sin(i*3),m=1-fe(r/.17,0,1);c.scale.set(1+g*.022,1-g*.027,1+g*.022),c.position.set(0,g*.035,0),c.rotation.set(-m*.1,Math.sin(i*1.28)*.035,0),h.position.fromArray(n.def.head),u.position.x=-n.def.arms[0],d.position.x=n.def.arms[0],h.rotation.set(-m*.11,s*.54+Math.sin(i*1.52)*.13,g*.031),u.rotation.set(-g*.071,0,.04),d.rotation.set(g*.071,0,-.04),f.rotation.set(0,Math.sin(i*3.1)*.071,l==="gear_warden"?i*1.8:0),p.value=0,y.value=m*m*.78;let b=0;if(e==="rising"){let v=fe(t/1.5,0,1);b=-3.48*(1-v*v*(3-2*v)),c.rotation.x-=Math.sin(v*Math.PI)*.2,u.rotation.x-=Math.sin(v*Math.PI)*.51,d.rotation.x-=Math.sin(v*Math.PI)*.51}else if(e==="telegraph"){let v=fe(t/o,0,1);c.rotation.x-=.25*v,h.rotation.x-=.24*v,u.rotation.x-=.8*v,d.rotation.x-=.64*v,p.value=v*(.39+Math.sin(i*28)*.13),a==="sporeBloom"||a==="frostLock"?(h.rotation.x-=.24*v,u.rotation.z+=.36*v,d.rotation.z-=.36*v):(a==="crystalCoat"||a==="lavaBurst")&&(u.rotation.x-=.62*v,d.rotation.x-=.69*v)}else if(e==="attack"){let v=t<.22?-1+2*fe(t/.22,0,1)**2:(1-fe((t-.22)/.43,0,1))**2,x=a==="quake"||a==="lavaBurst";if(c.rotation.x+=v*(x?.58:.37),a==="shell"?(c.rotation.y-=v*.43,d.rotation.x+=v*1.4,d.rotation.z-=v*.43):a==="backfill"||a==="gearShift"?(u.rotation.x-=v*1.22,d.rotation.x-=v*1.3,c.position.z+=Math.max(0,v)*.43):x?(u.rotation.x+=v<0?v*2.55:v*.56,d.rotation.x+=v<0?v*2.55:v*.56,c.position.y-=Math.max(0,v)*.2):a==="sporeBloom"||a==="frostLock"?(h.rotation.x+=v*.39,c.position.z+=Math.max(0,v)*.2,u.rotation.z+=Math.max(0,v)*.42,d.rotation.z-=Math.max(0,v)*.42,p.value=Math.max(0,v)*.24):a==="crystalCoat"&&(u.rotation.x+=v*1.23,d.rotation.x+=v*1.12,u.rotation.z+=v*.3,d.rotation.z-=v*.3),l==="stoneback_pangolin"){let _=Math.sin(fe(t/.65,0,1)*Math.PI);c.scale.set(1+.12*_,1-.29*_,1+.15*_),c.rotation.x+=_*1.16,c.position.y-=_*.11,h.position.y-=_*.51,h.position.z-=_*.37,h.rotation.x+=_*.67,u.position.x+=_*.23,d.position.x-=_*.23,u.rotation.z-=_*.45,d.rotation.z+=_*.45,f.rotation.x-=_*.33}}else if(e==="interrupt"){let v=Math.sin(fe(t/.61,0,1)*Math.PI);c.rotation.x-=v*.62,c.rotation.z+=Math.sin(t*12)*v*.22,h.rotation.x-=v*.28,u.rotation.x-=v*.77,d.rotation.x-=v*.75}else if(e==="defeated"){let v=fe(t/.3,0,1);b=-.38*v*v,c.rotation.x+=v*.68,c.scale.y*=1-v*.26,y.value=(1-v)*.8}else if(e==="retreat"){let v=(1-fe(t/.78,0,1))*.95;u.rotation.x-=(1+Math.sin(t*31)*.67)*v,d.rotation.x-=(1-Math.sin(t*31)*.67)*v,u.rotation.z-=v*.49,d.rotation.z+=v*.49;let x=fe((t-.67)/.97,0,1);b=-3.48*x*x*(3-2*x)}return b}var Ls=-3.48,Ds=-3.65,La=.22,P2=me*4,bp=Object.freeze({amount:.6}),I2=Object.freeze({amount:.3}),L2=[-1,0,1,1,0,-1],D2=[-1,-1,-1,1,1,1],$i=[],_p=new Set(["shell","backfill","quake"]),Us={sporeBloom:{mark:0,life:.92},crystalCoat:{mark:1,life:.84},frostLock:{mark:2,life:.96},gearShift:{mark:3,life:.72},lavaBurst:{mark:4,life:.8}},Mp={spore:"#74f4a1",crystal:"#c1a2ff",frost:"#a4ecff",gear:"#ffc463",lava:"#ff7540"},Sp=5,U2=6,id=7,k2=8,wp=9,N2=10,nd=128,Ap=32,O2=new se("#bc90ff"),sd=new se("#7ef0f5"),B2=new se("#c4f4ff"),F2=2*Math.PI,Ep=n=>.042*n;function Tp(n,e){return Object.hasOwn(Us,n)||_p.has(n)?n:_p.has(e)?e:""}var z2=`
  attribute vec4 aCard;
  varying vec4 vCard;
  varying vec2 vPoint;
  void main() {
    vCard = aCard;
    vPoint = position.xy * 2.0;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    if (aCard.x < 5.0 || aCard.x == 7.0) {
      mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    } else {
      mv.xy += position.xy * vec2(instanceMatrix[0][0], instanceMatrix[1][1]);
      mv.z += .035;
    }
    gl_Position = projectionMatrix * mv;
  }
`,H2=`
  varying vec4 vCard;
  varying vec2 vPoint;

  float line(float x, float size, float edge) {
    return 1.0 - smoothstep(size, size + edge, abs(x));
  }

  float puff(vec2 p, vec2 center, vec2 stretch) {
    return 1.0 - smoothstep(.07, .99, length((p - center) * stretch));
  }

  void main() {
    vec2 p = vPoint;
    float r = length(p);
    float phase = vCard.z;
    float progress = vCard.w;
    int kind = int(vCard.x + .5);
    vec3 ink = vec3(1.0);
    float mask;
    if (kind <= 4) {
      float a = atan(p.y, p.x + .00001);
      float rim = line(r - .86, .014, .042) * (.32 + .56 * smoothstep(.3, .52, fract(a * 1.91 + phase * .18)));
      float glyph = 0.0;
      vec2 q = abs(p);
      if (kind == 0) {
        float shell = line(r - .57 - .055 * sin(a * 3.0 + phase), .026, .04);
        float seeds = puff(p, vec2(-.25,.19), vec2(5.3)) + puff(p, vec2(.24,.13), vec2(5.3))
          + puff(p, vec2(-.035,-.28), vec2(5.8));
        glyph = max(shell * .73, seeds);
        ink = mix(vec3(.16,.83,.44), vec3(.64,1.0,.30), clamp(seeds, 0.0, 1.0));
      } else if (kind == 1) {
        float diamond = line(q.x + q.y - .27, .022, .042);
        float shard = max(line(q.x + abs(q.y - .48) * .57, .045, .033),
          line(q.y + abs(q.x - .48) * .57, .045, .033));
        glyph = max(diamond, shard * .94);
        ink = mix(vec3(.62,.27,1.0), vec3(.41,1.0,.98), diamond);
      } else if (kind == 2) {
        float wedge = mod(a + 3.66519, 1.047198) - .523599;
        float shaft = line(sin(wedge) * r, .021, .024) * (1.0 - smoothstep(.61,.68,r));
        vec2 b = vec2(cos(wedge) * r, abs(sin(wedge)) * r);
        float spur = line(b.y - (b.x - .33) * .72, .015, .022) * smoothstep(.31,.35,b.x) * (1.0-smoothstep(.47,.51,b.x));
        glyph = max(shaft, spur);
        ink = mix(vec3(.28,.69,1.0), vec3(.84,.97,1.0), glyph * .88);
      } else if (kind == 3) {
        float tooth = smoothstep(.29,.39,abs(fract((a - phase) * 1.27324) - .5));
        float track = 1.0 - smoothstep(.031,.058,abs(r - .44 - tooth * .12));
        glyph = max(track, line(r - .20, .026, .034));
        ink = mix(vec3(1.0,.46,.09), vec3(1.0,.88,.36), glyph * .76);
      } else {
        float fault = line(p.x - .17 * sin(p.y * 9.4) + .08, .034,.039) * (1.0 - smoothstep(.49,.68,q.y));
        float fork = line(p.y + .76 * p.x - .04, .022, .047) * smoothstep(-.05,.09,p.x) * (1.0 - smoothstep(.43,.62,r));
        glyph = max(fault, fork);
        rim = max(rim, line(r - .65 - progress * .085, .014,.040) * .52);
        ink = mix(vec3(1.0,.17,.025), vec3(1.0,.78,.20), glyph * .87);
      }
      mask = max(glyph, rim);
    } else if (kind == 5 || kind == 6) {
      float n = phase + progress * 1.8;
      float haze = puff(p, vec2(-.31,.02), vec2(1.52,1.30)) * .60
        + puff(p, vec2(.29,.11), vec2(1.52,1.49)) * .57
        + puff(p, vec2(.03,-.26), vec2(1.15,1.79)) * .65;
      float speck = puff(p, vec2(.42*sin(n), .19 + .20*cos(n)), vec2(8.5,7.3));
      vec3 low = kind == 5 ? vec3(.035,.53,.20) : vec3(.26,.63,.91);
      vec3 high = kind == 5 ? vec3(.68,1.0,.37) : vec3(.84,.96,1.0);
      ink = mix(low, high, clamp(speck + haze * .42, 0.0, 1.0));
      mask = max(haze * .80, speck);
    } else if (kind == 7) {
      float track = line(abs(p.y) - .65, .042,.095);
      float slat = smoothstep(.34,.48,fract(p.x * 12.0 - p.y * .54 - phase)) * (1.0 - smoothstep(.4,.68,abs(p.y)));
      float sweep = 1.0 - smoothstep(.016,.23,abs(p.x - mix(-.94,.97,progress)));
      mask = max(track * .76, slat * (.29 + sweep * .68)) * (1.0 - smoothstep(.92,1.0,abs(p.x)));
      ink = mix(vec3(1.0,.38,.065), vec3(1.0,.91,.47), sweep);
    } else if (kind == 8) {
      float y = p.y * .5 + .5;
      float drift = sin(y * 8.0 - phase) * (.10 + .26 * y);
      float center = abs(p.x - drift);
      float width = .18 + .47 * (1.0 - y);
      float core = 1.0 - smoothstep(.04,width, center);
      float tongue = puff(p, vec2(-.26 + .09 * sin(phase),-.47), vec2(1.91,.96)) * .77;
      mask = max(core, tongue) * (1.0 - smoothstep(.73,1.0,y)) * smoothstep(0.0,.12,y);
      ink = mix(vec3(1.0,.066,.008), vec3(1.0,.89,.36), pow(core, 1.6) * (1.0-.48*y));
    } else {
      float cross = min(abs(p.x), abs(p.y));
      mask = (1.0-smoothstep(.04,.2,cross)) * (1.0-smoothstep(.15,.94,abs(p.x)+abs(p.y)));
      ink = kind == 10 ? vec3(.59,.92,1.0) : vec3(1.0,.69,.14);
    }
    float alpha = clamp(mask * vCard.y, 0.0, 1.0);
    if (alpha < .01) discard;
    gl_FragColor = vec4(ink, alpha);
    #include <colorspace_fragment>
  }
`;function G2(n){let e=new je(.36,.42,.67,5).translate(0,.335,0),t=new Wi(.36,.36,5).translate(0,.847,0),i=_t([e,t]);e.dispose(),t.dispose();let s=new Float32Array(i.attributes.position.count*3),r=i.attributes.normal;for(let l=0;l<r.count;l++){let c=.46+.48*Math.max(0,.37*r.getX(l)+.29*r.getY(l)+.82*r.getZ(l));s[l*3]=c,s[l*3+1]=c+.03,s[l*3+2]=c+.05}i.setAttribute("color",new Re(s,3));let a=new $e({vertexColors:!0,toneMapped:!1}),o=kl(n,i,Ap,a);return o.setColorAt(0,sd),o.instanceColor.setUsage(Pe),o.userData.skipBloomDepth=!0,o}function kl(n,e,t,i){let s=new Rt(e,i,t);return s.count=0,s.visible=s.frustumCulled=!1,s.layers.enable(Fe),s.renderOrder=6,s.instanceMatrix.setUsage(Pe),n.add(s),s}var Nl=class{constructor(e){this.renderer=e,this.scene=e.scene,this.shaft=e.shaft,this.fx=e.fx,this.dummy=new Ge,this.hand=new A,this.tint=new se,this.warningMaterial=new $e({color:"#ff392d",transparent:!0,depthWrite:!1,opacity:.8,toneMapped:!1}),this.rings=kl(this.scene,new ni(.865,1,32).rotateX(-Math.PI/2),9,this.warningMaterial),this.dashes=kl(this.scene,new ot(1,1).rotateX(-Math.PI/2),P2,this.warningMaterial);let t=new ot;this.variantCardData=new Ct(new Float32Array(nd*4),4).setUsage(Pe),t.setAttribute("aCard",this.variantCardData),this.variantCards=kl(this.scene,t,nd,new at({vertexShader:z2,fragmentShader:H2,transparent:!0,depthWrite:!1,side:gi,forceSinglePass:!0})),this.variantShards=G2(this.scene),this.impactTargets=$i,this.mix=0,this.phase="",this.lastHit=-1/0,this.targets=$i,this.warnTargets=$i,this.shellX=new Float32Array(6),this.shellZ=new Float32Array(6),this.remembered=null}setQuality(e){this.profile=e,this.baseHemi=this.shaft.hemiLight.intensity,this.baseRim=this.shaft.rimLight.intensity,this.model&&(this.model.solid.castShadow=e.bossShadow)}ensure(e,t){if(!Object.hasOwn(Ia,e))return!1;if(this.model?.id===e&&this.model.variant===t)return!0;this.removeModel(),this.model=yp(e,t),this.model.solid.castShadow=this.profile.bossShadow;let i=this.renderer.environment?.texture||null;return this.model.solid.material.envMap=this.model.lit.material.envMap=i,this.tint.set(this.model.def.tint),this.scene.add(this.model.root),!0}removeModel(){this.model&&(this.model.root.removeFromParent(),this.model.root.userData.dispose(),this.model=null)}transition(e,t){this.phase=e,this.since=t,this.actionDone=!1,e!=="telegraph"&&(this.warnTargets=$i),e!=="attack"&&(this.targets=$i),(e==="retreat"||e==="defeated"||e==="hidden")&&this.clearVariantEffects()}start(e,t,i,s=!0){let r=e?.variant;if(!this.ensure(e?.archetype,Object.hasOwn(Mp,r)?r:null)||(this.transition("rising",t),this.impactTargets=$i,this.model.root.visible=!1,this.lastHit=-1/0,this.weakX=this.weakZ=NaN,!s))return;let a=Ls+K,o=Ds+K;this.fx.spawnChips(a,o,i+.1,"stone",this.model.def.rock,null,Math.ceil(18*this.profile.particles)),this.fx.spawnDust(a-.35,o,i,this.model.def.rock,.66),this.fx.spawnDust(a+.35,o+.4,i-.12,this.model.def.rock,.76),window.DigGame.Bus?.emit("fx:trauma",I2)}telegraph(e,t,i,s,r,a,o,l){let c=Tp(e,o);if(!this.model||!c)return;this.transition("telegraph",a),this.attack=c,this.warningMaterial.color.set(Mp[l??this.model.variant]||"#ff392d"),this.duration=Number.isFinite(s)&&s>0?s:1.2,this.weakX=Number.isFinite(t)?t:K,this.weakZ=Number.isFinite(i)?i:K,this.warnTargets=r?.length?r:$i;let h=fe(this.weakX,1,me-2),u=fe(this.weakZ,1,me-2);for(let d=0;d<6;d++)this.shellX[d]=h+L2[d]*.75-K,this.shellZ[d]=u+D2[d]*.72-K}strike(e,t,i){if(!this.model)return;let s=Tp(e.attack,e.base);if(s){if(this.transition("attack",i),this.attack=s,this.targets=e.targets||$i,s==="quake")this.renderer.crew.quake(i+La,t?.state?.settings?.reducedMotion);else if(s==="shell"||s==="backfill"||s==="gearShift"||s==="crystalCoat"||s==="frostLock"){let r=s==="backfill"||s==="gearShift",a=Math.min(s==="backfill"?3:6,this.targets.length);for(let o=0;o<a;o++){let{gx:l,gy:c}=this.targets[o];if(!Number.isInteger(l)||!Number.isInteger(c))continue;let h=La;s==="gearShift"?h+=Ep(o):s==="shell"?h+=this.fx.stoneFlight(o):s==="frostLock"&&(h+=.26+o*.025),this.renderer.blocks.holdImpact(t?.grid,l,c,i+h,r)}}else if(s==="sporeBloom")for(let r=0;r<this.targets.length;r++){let{gx:a,gy:o}=this.targets[r];this.renderer.blocks.spread(t?.grid,a,o,i+La+.36+r*.035)}}}interrupt(e,t){this.model&&(this.transition("interrupt",e),this.fx.sprayJewels(Ls+K,Ds+K+.46,t+3.16,"#fff08b",11,"glint"),Number.isFinite(this.weakX)&&Number.isFinite(this.weakZ)&&(this.fx.sprayJewels(this.weakX,this.weakZ,t+.22,"#ff8d78",16,"glint"),this.fx.addEffect("ring",this.weakX,this.weakZ,t,.46,32,"#ff563d",!0),this.fx.flash(this.weakX,this.weakZ,"#ffb792",11,t)))}hit(e,t){!this.model||!this.activeBattle()||this.phase==="interrupt"||this.phase==="rising"||(e.src==="tap"||e.src==="helper")&&e.dealt>0&&t-this.lastHit>=.36&&(this.lastHit=t)}activeBattle(){let e=this.phase;return e!==""&&e!=="defeated"&&e!=="retreat"&&e!=="hidden"}update(e,t,i,s){let r=e.boss;if(r?.archetype&&Object.hasOwn(Ia,r.archetype)){(!this.model||this.model.id!==r.archetype||this.model.variant!==(r.variant??null)||this.phase==="")&&this.start(r,i-(r.phase==="rising"?0:1.5),s,!1),r.phase==="retreat"&&this.phase!=="retreat"&&this.phase!=="hidden"&&this.transition("retreat",i),r.phase==="defeated"&&this.phase!=="defeated"&&this.phase!=="hidden"&&this.transition("defeated",i),r.phase==="rising"&&this.remembered==="retreat"&&this.phase!=="rising"&&this.start(r,i,s);let p=r.telegraph;p&&this.phase!=="telegraph"&&(this.phase==="idle"||this.phase==="rising")&&this.telegraph(p.attack,p.weakGx,p.weakGy,p.dur,p.targets,i-(p.t||0),p.base,r.variant),this.phase==="telegraph"&&this.warnTargets===$i&&p?.targets?.length&&(this.warnTargets=p.targets)}else r===null&&this.activeBattle()&&this.transition("hidden",i);if(this.remembered=r?.phase,this.updateAtmosphere(t),!this.model)return;let a=Math.max(0,i-this.since);(this.phase==="rising"&&a>=1.5||this.phase==="attack"&&this.actionDone&&a>=.7||this.phase==="interrupt"&&a>=.62||this.phase==="telegraph"&&!r?.telegraph&&(r||a>this.duration))&&(this.transition("idle",i),a=0);let o=this.model.root;if(this.phase==="hidden"){o.visible=!1,this.clearWarnings(),this.clearVariantEffects();return}if(this.phase==="defeated"&&this.actionDone)return;if(this.phase==="retreat"&&a>1.65){this.transition("hidden",i),o.visible=!1,this.clearWarnings(),this.clearVariantEffects();return}let l=e.pickaxe,c=(l?.gx??K)-K-Ls,h=(l?.gy??K)-K-Ds,u=fe(Math.atan2(c,h)-Math.PI/4,-.62,.62),d=this.phase==="telegraph"?this.duration:1.2,f=xp(this.model,this.phase,a,i,u,i-this.lastHit,this.attack,d);o.visible=!0,o.position.set(Ls,s+.065+f,Ds),o.rotation.y=Math.PI/4+u*.19,this.variantCards.count=this.variantShards.count=0,this.phase==="attack"&&!this.actionDone&&a>=La&&this.fireAttack(s),this.phase==="defeated"&&a>=.29&&(this.actionDone=!0,this.fx.bossFragments(this.model,s),this.fx.spawnDust(Ls+K,Ds+K,s,this.model.def.rock,.79),this.fx.sprayJewels(K,K,s+4,this.model.def.tint,57,"rain",s),o.visible=!1),this.phase==="telegraph"?this.updateWarnings(s,a,i):this.clearWarnings(),this.updateVariantImpacts(s,i),this.publishVariantEffects()}fireAttack(e){if(this.actionDone=!0,Object.hasOwn(Us,this.attack))this.impactMove=this.attack,this.impactAt=this.since+La,this.impactTargets=this.targets,this.attack==="sporeBloom"?(this.model.root.updateMatrixWorld(!0),this.hand.set(0,.11,.72).applyMatrix4(this.model.head.matrixWorld)):this.attack==="lavaBurst"&&this.targets.length&&window.DigGame.Bus?.emit("fx:trauma",bp);else if(this.attack==="shell"){this.model.root.updateMatrixWorld(!0);let t=this.hand.set(.12,-.64,.39).applyMatrix4(this.model.right.matrixWorld);for(let i=0;i<Math.min(6,this.targets.length);i++){let{gx:s,gy:r}=this.targets[i];Number.isFinite(s)&&Number.isFinite(r)&&this.fx.throwStone(t.x,Math.max(e+.7,t.y),t.z,s,r,e,i)}}else if(this.attack==="backfill")for(let t=0;t<Math.min(3,this.targets.length);t++){let{gx:i,gy:s}=this.targets[t];if(!Number.isFinite(i)||!Number.isFinite(s))continue;let r=mt.lerp(Ls+K,i,.71),a=mt.lerp(Ds+K,s,.71);this.fx.spawnDust(r,a,e-.02,"#99634c",.4),this.fx.spawnDust(i,s,e,"#ad765a",.55),this.fx.spawnChips(i,s,e-.18,"clay","#b78362",null,Math.ceil(8*this.profile.particles))}else if(this.attack==="quake"){let t=Ls+K+.85,i=Ds+K+.79;this.fx.addEffect("ring",t,i,e,.64,134,"#ffac65",!0),this.fx.addEffect("ring",t,i,e+.01,.5,76,"#ffd48a",!1);for(let s=0;s<12;s++){let r=s*Math.PI/6;this.fx.spawnDust(t+Math.cos(r)*2.1,i+Math.sin(r)*2.1,e,"#b69a88",.44+s%3*.08)}window.DigGame.Bus?.emit("fx:trauma",bp)}}placeWarning(e,t,i,s,r,a,o=0){let l=this.dummy;l.position.set(t,i,s),l.rotation.set(0,o,0),l.scale.set(r,1,a),l.updateMatrix(),e.setMatrixAt(e.count++,l.matrix)}card(e,t,i,s,r,a,o,l=0,c=0){let h=this.variantCards;if(o<=0||h.count>=nd)return;let u=this.dummy;u.position.set(t,i,s),u.rotation.set(e<5||e===id?-Math.PI/2:0,0,0),u.scale.set(r,a,1),u.updateMatrix();let d=h.count++;h.setMatrixAt(d,u.matrix),this.variantCardData.setXYZW(d,e,o,l,c)}shard(e,t,i,s,r,a,o,l,c){let h=this.variantShards;if(r<=.002||h.count>=Ap)return;let u=this.dummy;u.position.set(e,t,i),u.rotation.set(0,o,c?Math.PI+a:a),u.scale.set(s,r,s),u.updateMatrix(),h.setMatrixAt(h.count,u.matrix),h.setColorAt(h.count++,l)}updateVariantImpacts(e,t){if(!this.impactTargets.length)return;let i=this.impactMove,s=Us[i],r=Math.max(0,t-this.impactAt);if(r>=s.life){this.impactTargets=$i;return}let a=r/s.life,o=1-a,l=this.profile.particles;if(i==="gearShift"){let c=this.impactTargets[0].gy-K;this.card(id,0,e+.159,c,me+.12,.98,o*.94,r*4.2,fe(r/.42,0,1))}for(let c=0;c<this.impactTargets.length;c++){let{gx:h,gy:u}=this.impactTargets[c];if(!Number.isFinite(h)||!Number.isFinite(u))continue;let d=h-K,f=u-K;if(i==="sporeBloom")this.sporeImpact(d,e,f,r-c*.035,l,c);else if(i==="crystalCoat"){let p=1-(1-fe(r/.23,0,1))**2,y=1-fe((r-.43)/.41,0,1),g=Math.ceil(4*l);this.card(s.mark,d,e+.22,f,.91+a*.48,.91+a*.48,o*.74,c,a);for(let m=0;m<g;m++){let b=c+m*F2/g,v=m?.3:.045;this.shard(d+Math.cos(b)*v,e,f+Math.sin(b)*v,(m?.27:.45)*Math.max(.1,y),p*y*(m?.63:c===0?1.29:.91),m?.32:-.08,b,m%2?sd:O2,!1)}}else if(i==="frostLock")this.frostImpact(d,e,f,r-c*.025,l,c);else if(i==="gearShift"){let p=r-Ep(c),y=.84+.22*Math.sin(Math.PI*fe(p*4,0,1));if(this.card(s.mark,d,e+.205,f,y,y,(.4+.57*Math.exp(-10*Math.abs(p)))*o,r*9+c),p>0&&p<.37)for(let g=0;g<Math.ceil(5*l);g++){let m=c+g*2.4;this.card(wp,d+Math.cos(m)*p*1.98,e+.17+2.5*p-4*p*p,f+Math.sin(m)*p*1.98,.18,.21,1-p/.37)}}else if(i==="lavaBurst"){let p=fe((r-c*.036)/.67,0,1),y=Math.sin(Math.PI*p**.62),g=.49+2.1*y;this.card(s.mark,d,e+.14,f,1.2+a*.65,1.2+a*.65,o*.89,c,a),this.card(k2,d,e+g*.5,f,.89+.29*p,g,y*.98,r*18+c*.72,p);for(let m=0;m<Math.ceil(8*l);m++){let b=m*2.4+c,v=.08+p*(.48+.08*(m%3)),x=.17+(.93+m%4*.24)*Math.sin(p*Math.PI*.86);this.card(wp,d+Math.sin(b)*v,e+x,f+Math.cos(b)*v,.13+.06*(m%2),.21,y)}}}}sporeImpact(e,t,i,s,r,a){if(s<0)return;for(let l=0;l<Math.ceil(4*r);l++){let c=(s-.041*l)/.36;if(c>0&&c<1){let h=Math.sin(a*2.1+l*1.2)*.23;this.card(Sp,mt.lerp(this.hand.x,e,c)+h,mt.lerp(this.hand.y,t+.32,c)+Math.sin(c*Math.PI)*(.6-.08*l),mt.lerp(this.hand.z,i,c)-h,.66+.24*c,.54+.18*c,.83*(1-l*.12),a+l,c)}}let o=fe((s-.29)/.57,0,1);if(o>0&&o<1){let l=.77+o*.98,c=Math.sin(o**.54*Math.PI);this.card(Sp,e,t+.4+o*.83,i,l,l*.86,c,a,o),this.card(Us.sporeBloom.mark,e,t+.13,i,l,l,c*.66,-a,o)}}frostImpact(e,t,i,s,r,a){if(s<0)return;let o=fe(s/.26,0,1),l=fe((s-.18)/.62,0,1);if(o<1){let c=o*o;for(let h=0;h<Math.ceil(4*r);h++){let u=h*2.4+a;this.shard(e+Math.cos(u)*.29,t+(1-c)*(2.75+.23*h)+.59,i+Math.sin(u)*.29,.23+.04*(h%2),.62+.17*(h%3),.08*Math.cos(u),u,h%2?sd:B2,!0)}}if(l>0&&l<1){let c=Math.sin(l**.51*Math.PI);this.card(U2,e,t+.31+l*.38,i,.74+.93*l,.54+.64*l,c*.92,a,l),this.card(Us.frostLock.mark,e,t+.17,i,1.12+.3*l,1.12+.3*l,c*.92,a,l);for(let h=0;h<Math.floor(4*r);h++){let u=h*2.4+a,d=.21+l*(.64+.12*(h%2));this.card(N2,e+Math.sin(u)*d,t+.2+Math.sin(l*Math.PI)*(.48+h*.1),i+Math.cos(u)*d,.14,.21,c)}}}publishVariantEffects(){let e=this.variantCards,t=this.variantShards;e.visible=e.count>0,t.visible=t.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,this.variantCardData.needsUpdate=!0),t.visible&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}updateWarnings(e,t,i){let s=fe(t/this.duration,0,1),r=Math.sin(i*(12+s*8));this.warningMaterial.opacity=.57+s*.19+r*.16;let a=e+.143;if(this.rings.count=this.dashes.count=0,Object.hasOwn(Us,this.attack)){let{mark:o}=Us[this.attack],l=.64+s*.21+r*.12;if(this.warnTargets.length)for(let{gx:c,gy:h}of this.warnTargets)Number.isFinite(c)&&Number.isFinite(h)&&this.card(o,c-K,a,h-K,1.13,1.13,l,i*3.1,s);else{let c=this.weakX-K,h=this.weakZ-K,u=1.56+s*.31+r*.064;this.attack==="gearShift"&&this.card(id,c,a-.013,h,2.53,.75,l*.69,i*3.7,s),this.card(o,c,a,h,u,u,l,i*3.1,s)}}else if(this.attack==="shell"){let o=.35+.075*r+s*.045,l=this.warnTargets.length>0,c=l?Math.min(this.warnTargets.length,6):6;for(let h=0;h<c;h++){let u=l?this.warnTargets[h]?.gx-K:this.shellX[h],d=l?this.warnTargets[h]?.gy-K:this.shellZ[h];Number.isFinite(u)&&Number.isFinite(d)&&this.placeWarning(this.rings,u,a,d,o,o)}}else if(this.attack==="backfill")if(this.warnTargets.length)for(let o=0;o<Math.min(this.warnTargets.length,3);o++){let l=this.warnTargets[o]?.gx-K,c=this.warnTargets[o]?.gy-K;if(!(!Number.isFinite(l)||!Number.isFinite(c)))for(let h=-1;h<=1;h++)this.placeWarning(this.dashes,l+h*.29,a,c,.18,.085)}else for(let o=0;o<me*2;o++){let l=o*.46-K+.13;this.placeWarning(this.dashes,l,a,-4.25,.27,.07),this.placeWarning(this.dashes,-4.25,a,l,.07,.27)}else if(this.attack==="quake")for(let o=0;o<3;o++){let l=.46+(t*1.65+o/3)%1*6.7;this.placeWarning(this.rings,0,a,0,l,l)}this.rings.visible=this.rings.count>0,this.dashes.visible=this.dashes.count>0,this.rings.count&&(this.rings.instanceMatrix.needsUpdate=!0),this.dashes.count&&(this.dashes.instanceMatrix.needsUpdate=!0)}updateAtmosphere(e){let t=this.activeBattle();this.mix=fe(this.mix+e*(t?1.45:-1/1.2),0,1);let i=1-this.mix*.13;this.scene.fog.color.multiplyScalar(i),this.scene.background.multiplyScalar(i),this.shaft.hemiLight.intensity=this.baseHemi*i;let s=this.shaft.rimLight;s.color.lerp(this.tint,this.mix*.54),s.intensity=mt.lerp(this.baseRim,.71,this.mix),s.visible=s.intensity>.001}clearWarnings(){this.rings.visible=this.dashes.visible=!1,this.rings.count=this.dashes.count=0}clearVariantEffects(){this.impactTargets=$i,this.variantCards.count=this.variantShards.count=0,this.variantCards.visible=this.variantShards.visible=!1}clear(){this.phase="",this.remembered=null,this.mix=0,this.removeModel(),this.clearWarnings(),this.clearVariantEffects()}dispose(){this.clear();for(let e of[this.rings,this.dashes,this.variantCards,this.variantShards])e.removeFromParent(),e.dispose(),e.geometry.dispose();this.warningMaterial.dispose(),this.variantCards.material.dispose(),this.variantShards.material.dispose()}};var ks=Lt+.045,Rp=-.8,V2=2.45,rd=3,W2=["cart","carrier","winch","lamp","cart","carrier","lamp","winch","support","support","support","support"],X2=[[.18,-5.02],[2.03,-5.02],[-5.02,2.93],[-5.02,3.73]],j2=[{axis:"x",from:-2.86,to:3.79,worker:0},{axis:"z",from:.3,to:4.03,worker:4}],Cp=En,Pp=Tn+.315,Ip=Lt+.713;function q2(n){n("rbox","#5d7883",[0,.103,0],[.383,.125,.44],null,.37,.47);for(let e of[-1,1]){n("box","#79939b",[e*.18,.204,0],[.041,.152,.414],[0,0,-e*.18],.38,.4),n("box","#dbad57",[0,.209,e*.205],[.395,.139,.044],[e*.18,0,0],.37,.34),n("cyl","#80563d",[e*.125,.197,-.257],[.041,.15,.041],[-1.09,0,0]);for(let t of[-1,1])n("cyl","#393642",[e*.136,.065,t*.133],[.129,.067,.129],[0,0,Math.PI/2],.39,.34),n("cyl","#9ea6a6",[e*.177,.065,t*.133],[.065,.022,.065],[0,0,Math.PI/2],.33,.66)}n("cyl","#976542",[0,.25,-.329],[.051,.315,.051],[0,0,Math.PI/2])}function Y2(n){n("oct","#ffc566",[-.072,.272,.058],[.225,.243,.235],[.27,.26,.21],.29,.28),n("oct","#ffdf83",[.09,.24,-.085],[.205,.201,.2],[-.16,.3,-.4],.27,.3),n("oct","#cf8d5e",[-.012,.255,-.096],[.18,.158,.156],[.32,-.31,.26],.35,.3)}function Z2(n){n("cyl","#ffcb49",[0,.035,0],[.164,.043,.164],[1.42,0,.21],.23,.42),n("star","#fff0ae",[0,.035,.026],[.093,.093,.093],[0,.1,.14],.24,.18),n("star","#ffe489",[-.181,.075,0],[.091,.111,.085],[0,-.4,-.28],.25,.13),n("star","#fff2b4",[.133,.193,.023],[.097,.097,.089],[0,.53,.44],.25,.13)}function J2(n){n("cyl","#bfe9da",[0,.023,0],[.145,.043,.145],null,.28,.03),n("cyl","#fff1c3",[0,.078,0],[.105,.105,.105],null,.26,.02),n("cyl","#ab6746",[0,.133,0],[.079,.008,.079],null,.45,0),n("torus","#fff2c7",[.06,.087,0],[.062,.064,.062],null,.27,0)}function K2(n){for(let e=0;e<8;e++){let t=e*Math.PI/4;n("box",e%2?"#bb834c":"#a46b47",[Math.cos(t)*.107,-.062,Math.sin(t)*.107],[.044,.162,.092],[.02,-t,-.13])}n("cyl","#87563c",[0,-.14,0],[.214,.055,.214],null,.62,.08),n("torus","#849099",[0,.008,0],[.227,.227,.176],[Math.PI/2,0,0],.35,.59),n("torus","#849099",[0,-.126,0],[.212,.212,.161],[Math.PI/2,0,0],.39,.56),n("torus","#939aa3",[0,.051,0],[.177,.154,.13],null,.38,.57)}function $2(n){n("cyl","#b38257",[0,0,0],[.177,.465,.177],[0,0,Math.PI/2],.47,.16);for(let e of[-.195,.195])n("cyl","#78848f",[e,0,0],[.225,.052,.225],[0,0,Math.PI/2],.33,.56);n("box","#d79c57",[.244,.092,0],[.041,.231,.062],null,.39,.27),n("cyl","#9c6955",[.275,.184,0],[.069,.127,.069],[0,0,Math.PI/2],.35,.33)}function Q2(n,e){let t=e>=4,i=X2[e-8],s=i?i[0]:n==="winch"?t?-4.66:-3.98:t?ui+.15:-1.93,r=i?i[1]:n==="winch"?t?-3.84:-4.52:t?n==="lamp"?-2.47:-.33:ui+.13;return{role:n,x:s,y:ks,z:r,homeX:s,homeZ:r,yaw:n==="winch"?t?2.78:-Math.PI/2:Math.PI*.25,phase:e*2.17,pose:"idle",state:"idle",age:0,targetX:0,targetZ:0,gateX:0,gateZ:0,depth:0,loaded:!1,tint:"#ffd447",drawnTint:null}}var Ol=class{constructor(e){this.root=e.shaft.serviceDeck,this.crew=e.crew,this.actors=W2.map(Q2),this.carts=j2.map((t,i)=>({...t,stage:"loading",age:i*.72,along:t.from,load:2,direction:1})),this.transform=new Ge,this.color=new se,this.clock=0,this.cap=8,this.baseCap=8,this.modifiersDirty=!0,this.count=0,this.createProps()}createProps(){let e=0,t=0,i=[],s=this.transform,r=this.color;function a(f){let p=[];f((g,m,b,v,x,_,M)=>{p.push(Ta({prim:g,color:m,pos:b,scale:v,rot:x,rough:_,metal:M},s,r))});let y=_t(p);for(let g of p)g.dispose();return{geometry:y}}function o(f){let p=i.length;return i.push(f),e+=f.geometry.attributes.position.count,t+=f.geometry.index.count,p}let l=a(q2),c=a(Y2),h=a(Z2);for(let f of this.carts)f.cartSlot=o(l),f.loadSlot=o(c),f.deliverySlot=o(h);let u=a(J2);for(let f of this.actors)f.cupSlot=o(u);let d=a(f=>f("rbox","#ffd447",[0,0,0],[.162,.162,.162],[.24,.18,-.16],.32,.43));this.actors[1].oreSlot=o(d),this.actors[5].oreSlot=o(d),this.oreVertices=d.geometry.attributes.position.count,this.drumSlot=o(a($2)),this.ropeSlot=o(a(f=>f("cyl","#af855b",[0,-.5,0],[.032,1,.032],null,.82,0))),this.bucketSlot=o(a(K2)),this.props=new Ea(i.length,e,t,Aa());for(let f=0;f<i.length;f++)this.props.setPart(f,i[f]),this.park(f);this.props.flush();for(let f of new Set(i))f.geometry.dispose();this.props.mesh.receiveShadow=!0,this.props.mesh.layers.enable(Xn),this.root.add(this.props.mesh)}setQuality(e){this.baseCap=e.tier==="high"?8:e.tier==="mid"?4:2,this.applyCap()}applyCap(){let e=Math.min(xl,this.baseCap+(this.bonus??0));for(let t=e;t<this.cap;t++)this.resetActor(this.actors[t]);this.cap=e}updateModifiers(e){let t=(e?.skillTimers?.crew_call||0)>0;if(!this.modifiersDirty&&e===this.modifierState&&t===this.callActive)return;let i=globalThis.DigGame?.Economy,s=e?i?.computeModifiers?.(e)?.crewVisualBonus:0;this.bonus=Number.isFinite(s)?Math.max(0,Math.floor(s)):0,this.modifierState=e,this.callActive=t,this.modifiersDirty=!1,this.applyCap()}rebuild(){this.dispose(),this.createProps();for(let e of this.actors)e.drawnTint=null}clear(){this.clock=0,this.sleeping=!1;for(let e of this.actors)this.resetActor(e);for(let e of this.carts)e.stage="loading",e.along=e.from,e.age=0,e.load=2,e.direction=1}resetActor(e){e.x=e.homeX,e.z=e.homeZ,e.y=ks,e.state=e.pose="idle",e.age=0,e.loaded=!1}breakBlock({special:e,gx:t,gy:i},s){if(e!=="ore"&&e!=="rare"||!s?.state||s.state.idleSeconds>=30||!Number.isFinite(t)||!Number.isFinite(i))return;let r,a=1/0,o=t-K,l=i-K;for(let u=0;u<this.cap;u++){let d=this.actors[u];if(d.role!=="carrier"||d.state!=="idle")continue;let f=(d.x-o)**2+(d.z-l)**2;f<a&&(r=d,a=f)}if(!r)return;let c=r===this.actors[5];r.gateX=c?ui+.11:o,r.gateZ=c?l:ui+.11,r.targetX=o+(c?-.44:0),r.targetZ=l+(c?0:-.44),r.depth=s.state.depth,r.state="toGate",r.age=0;let h=s.currentLayerStats?.theme;r.tint=e==="rare"?h?.rareVein||"#ff942e":h?.vein||"#ffd447"}update(e,t,i){this.updateModifiers(e.state),this.count=this.cap;let s=i<this.crew.cheerUntil;this.sleeping=!s&&e.state.idleSeconds>=30;let r=this.sleeping||s?0:Math.min(t,.08);this.clock+=r;let a=this.count>=4?this.clock:0,o=Math.sin(a*2.3),l=o*-3.2;for(let h=0;h<this.carts.length;h++){let u=this.carts[h];u.worker<this.count?this.updateCart(u,this.actors[u.worker],r):(this.park(u.cartSlot),this.park(u.loadSlot),this.park(u.deliverySlot))}for(let h=0;h<this.actors.length;h++){let u=this.actors[h],d=h<this.count;d?(u.role==="carrier"?this.updateCarrier(u,h===1?this.carts[0]:this.carts[1],r,e):u.role==="winch"?(u.pose="idle",u.phase=l+(h===7?Math.PI:0)):u.role==="lamp"&&this.updatePatrol(u,h===6,r),this.sleeping?(u.pose="sleep",this.placeProp(u.cupSlot,u.x+.19*Math.cos(u.yaw),u.y+.017,u.z-.19*Math.sin(u.yaw),0,u.yaw,0)):this.park(u.cupSlot)):this.park(u.cupSlot),u.oreSlot!=null&&(d&&u.loaded&&!this.sleeping&&!s?this.drawOre(u):this.park(u.oreSlot))}let c=Lt+.35+.109*o;this.placeProp(this.drumSlot,En,Lt+.44,Tn+.038,l,0,0),this.placeProp(this.ropeSlot,Cp,Ip,Pp,0,0,0,1,Ip-c-.111,1),this.placeProp(this.bucketSlot,Cp,c,Pp,0,0,.04*o)}updateCart(e,t,i){e.age+=i,e.stage==="loading"?(e.load<rd&&e.age>=1.65&&(e.load++,e.age=0),e.load===rd&&e.age>=.38&&(e.stage="out",e.direction=1)):e.stage==="out"?(e.along=Math.min(e.to,e.along+i*1.47),e.along>=e.to&&(e.load=0,e.age=0,e.stage="unloading")):e.stage==="unloading"?e.age>=.72&&(e.stage="back",e.direction=-1):(e.along=Math.max(e.from,e.along-i*1.67),e.along<=e.from&&(e.stage="loading",e.direction=1,e.age=0));let s=e.axis==="x",r=s?e.along:ui,a=s?ui:e.along,o=e.direction>0?s?Math.PI/2:0:s?-Math.PI/2:Math.PI;if(t.x=r-(s?e.direction*.52:0),t.z=a-(s?0:e.direction*.52),t.y=ks,t.yaw=o,t.pose=e.stage==="out"||e.stage==="back"?"move":"idle",this.placeProp(e.cartSlot,r,ks,a,0,o,0),e.load){let l=.51+e.load*.163;this.placeProp(e.loadSlot,r,ks+.22*(1-l),a,0,o,0,l,l,l)}else this.park(e.loadSlot);if(e.stage==="unloading"&&e.age<.58){let l=e.age/.58,c=Math.max(.001,1.4*Math.sin(Math.PI*l)**.6);this.placeProp(e.deliverySlot,r,ks+.31+.47*l,a,-.18,.74+l*1.12,-.12,c,c,c)}else this.park(e.deliverySlot)}updateCarrier(e,t,i,s){if(e.pose="idle",!i)return;switch(e.depth!==s.state.depth&&(e.state==="toGate"||e.state==="approach"||e.state==="pickup")&&(e.state="returnDock"),e.state){case"toGate":this.walk(e,e.gateX,e.gateZ,i)&&(e.state="approach");break;case"approach":this.walk(e,e.targetX,e.targetZ,i)&&(e.state="pickup",e.age=0);break;case"pickup":e.age+=i,e.age>=.23&&(e.loaded=!0,e.state="returnGate",e.pose="carry");break;case"returnGate":this.walk(e,e.gateX,e.gateZ,i)&&(e.state="returnDock"),e.pose="carry";break;case"returnDock":{let l=t.axis==="x"?t.from+.53:ui+.13,c=t.axis==="z"?t.from-.54:ui+.14;this.walk(e,l,c,i)&&(e.loaded&&t.stage==="loading"&&t.load<rd&&(t.load++,t.age=0,e.loaded=!1),e.loaded?e.yaw=t.axis==="x"?-Math.PI/2:0:e.state="idle"),e.loaded&&(e.pose="carry");break}}let r=e.x<=-4.63||e.z<=-4.63,a=!r&&s.getBlock?.(Math.round(e.x+K),Math.round(e.z+K)),o=r?ks:a?.hp>0?.02:-Be+.02;e.y+=(o-e.y)*Math.min(1,i*11)}updatePatrol(e,t,i){if(i)if(e.state==="idle"&&(e.state="toLamp"),e.state==="toLamp"){let s=t?e.homeX:Rp,r=t?Rp:e.homeZ;this.walk(e,s,r,i,1.08)&&(e.state="watch",e.age=0,e.yaw=t?-Math.PI/2:Math.PI)}else e.state==="watch"?(e.pose="idle",e.age+=i,e.age>=1.9&&(e.state="return")):this.walk(e,e.homeX,e.homeZ,i,1.08)&&(e.state="toLamp")}walk(e,t,i,s,r=V2){let a=t-e.x,o=i-e.z,l=Math.hypot(a,o);if(l<=.012)return e.pose="idle",!0;let c=Math.min(1,s*r/l);return e.x+=a*c,e.z+=o*c,e.yaw=Math.atan2(a,o),e.pose="move",c===1}drawOre(e){let t=Math.sin(e.yaw),i=Math.cos(e.yaw);if(this.placeProp(e.oreSlot,e.x+.193*t,e.y+.405,e.z+.193*i,.11,e.yaw,.1*Math.sin(this.clock*8+e.phase)),e.tint!==e.drawnTint){let s=this.props.geometry.attributes.color,r=this.props.vertexStarts[e.oreSlot],{r:a,g:o,b:l}=this.color.set(e.tint);for(let c=r;c<r+this.oreVertices;c++)s.setXYZ(c,a,o,l);s.needsUpdate=!0,e.drawnTint=e.tint}}park(e){this.placeProp(e,0,-20,0,0,0,0,.001,.001,.001)}placeProp(e,t,i,s,r,a,o,l=1,c=1,h=1){let u=this.transform;u.position.set(t,i,s),u.rotation.set(r,a,o,"YXZ"),u.scale.set(l,c,h),u.updateMatrix(),this.props.setMatrix(e,u.matrix)}dispose(){this.root.remove(this.props.mesh),this.props.dispose(),this.props.mesh.material.dispose()}};var ey="600 13px game-display, system-ui, sans-serif",ty='900 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',Lp=30,iy=24,ny="900 23px game-display, -apple-system, sans-serif",sy=["#fff6ea","#ffe16d","#ffc047","#ff9138"],Bl=class{constructor(e){this.canvas=e.overlayCanvas,this.ctx=this.canvas?.getContext("2d"),this.renderer=e,this.point={x:0,y:0},this.coins=Array.from({length:Lp},()=>({arrival:{amount:0}})),this.coinCount=0,this.hitAge=1/0,this.hitText="",this.arrivalTime=0,this.arrivalAlt=!1,this.dpr=1,this.maxDpr=2,this.coinsPerGain=3,this.painted=!1,this.comboAge=this.comboPop=1/0,this.comboCount=0,this.comboTier=0,this.endFlash=0,this.wasFever=!1,this.corners=[]}setQuality(e){this.coinsPerGain=Math.round(3*e.particles),this.feverScreen=e.feverScreen,this.maxDpr!==e.overlayDpr&&(this.maxDpr=e.overlayDpr,this.resizeBuffer(this.renderer.width,this.renderer.height))}resizeBuffer(e,t){if(!this.canvas)return;this.dpr=Math.min(window.devicePixelRatio||1,this.maxDpr);let i=Math.round(e*this.dpr),s=Math.round(t*this.dpr);(this.canvas.width!==i||this.canvas.height!==s)&&(this.canvas.width=i,this.canvas.height=s,this.painted=!1)}resize(e,t){if(this.canvas){if(this.resizeBuffer(e,t),this.ctx&&(e!==this.cornerWidth||t!==this.cornerHeight)){this.cornerWidth=e,this.cornerHeight=t;let i=Math.hypot(e*.6,t*.29);for(let s=0;s<4;s++){let r=s%2*e,a=(s>>1)*t,o=this.ctx.createRadialGradient(r,a,0,r,a,i);o.addColorStop(0,"rgba(255,126,25,.51)"),o.addColorStop(.39,"rgba(255,140,37,.19)"),o.addColorStop(1,"rgba(255,174,74,0)"),this.corners[s]=o}}if(this.gold=document.getElementById("hud-gold"),this.capsule=this.gold?.closest(".gold-pill"),this.gold){let i=this.canvas.getBoundingClientRect(),s=this.gold.getBoundingClientRect();this.goldX=(s.left+s.width*.5-i.left)*e/(i.width||e),this.goldY=(s.top+s.height*.5-i.top)*t/(i.height||t)}}}tap(e,t){let{gx:i,gy:s,hitsLeft:r}=e;!Number.isFinite(i)||!Number.isFinite(s)||(this.hitIndex=s*me+i,this.hitBlock=t?.grid?.[this.hitIndex],this.hitHint=r,this.hitAge=0,e.combo>0&&this.comboChanged(e.combo,t?.combo?.tier))}comboChanged(e,t){!Number.isFinite(e)||e<5||(t=Number.isInteger(t)?fe(t,0,3):e>=80?3:e>=40?2:e>=15?1:0,(this.comboCount<5||this.comboTier!==t||this.comboAge>=1||e<this.comboCount)&&(this.comboPop=0),e!==this.comboCount&&(this.comboText="×"+e),this.comboCount=e,this.comboTier=t,this.comboAge=0)}finishFever(){this.endFlash=.28,this.wasFever=!1}gain(e,t){let{gx:i,gy:s,amount:r}=e;if(!this.ctx||!this.gold||!Number.isFinite(i)||!Number.isFinite(s)||!(r>0))return;let a=Math.min(this.coinsPerGain,Math.max(1,Math.floor(r)),Lp-this.coinCount);if(!a){this.coins[this.coinCount-1].amount+=r;return}let o=Math.floor(r/a),l=r;for(let c=0;c<a;c++){let h=this.coins[this.coinCount++];h.gx=i,h.gy=s,h.baseY=t,h.lane=c-(a-1)*.5,h.age=-.06-c*.055,h.life=.48+c*.07,h.amount=c===a-1?l:o,l-=o,h.projected=!1}}update(e,t,i,s,r){let a=this.ctx;if(!a)return;this.arrivalTime>0&&(this.arrivalTime-=s,this.arrivalTime<=0&&this.clearBounce());let o=this.updateHit(e,s),l=e.pickaxe,c=t.heroSleeping&&l;this.comboAge+=s,this.comboPop+=s;let h=e.combo;h?.count>=5&&(h.count!==this.comboCount||Number.isInteger(h.tier)&&h.tier!==this.comboTier)&&this.comboChanged(h.count,h.tier);let u=l&&this.comboCount>=5&&this.comboAge<1,d=e.fever?.active===!0;this.wasFever&&!d&&this.finishFever(),this.wasFever=d,this.endFlash=Math.max(0,this.endFlash-s);let f=this.feverScreen&&(d||this.endFlash>0),p=e.boss?.telegraph,y=e.grid?.[this.renderer.blocks.firstWeakIndex],g=y?.weak===!0&&y.hp>0,m=c||i.sleepCount||e.floatingTexts?.length||o||this.coinCount||u||g||f;if(!m&&!this.painted)return;let b=this.dpr;if(a.setTransform(b,0,0,b,0,0),a.clearRect(0,0,this.renderer.width,this.renderer.height),this.painted=!!m,!!m){a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",f&&this.drawFever(d,r,e.state.settings?.reducedMotion),a.font=ey,c&&this.drawSleep(l.gx,l.gy,1.4,r,3);for(let v=0;v<i.sleepCount;v++)this.drawSleep(i.sleepX[v],i.sleepY[v],i.sleepH[v],r+v*.27,2);this.drawFloats(e.floatingTexts),o&&!this.hitBlock.weak&&this.drawHits(this.hitBlock,o),g&&this.drawHits(y,fe(3-(p?.hits||0),1,3),!0),u&&this.drawCombo(t.pickPoint),this.coinCount&&this.drawCoins(s),a.globalAlpha=1}}drawFever(e,t,i){let s=this.ctx,{width:r,height:a}=this.renderer;if(e){s.globalAlpha=i?.62:.76+Math.sin(t*5)*.12;for(let o=0;o<this.corners.length;o++)s.fillStyle=this.corners[o],s.fillRect(0,0,r,a)}this.endFlash>0&&(s.globalAlpha=(this.endFlash/.28)**2*(i?.12:.29),s.fillStyle="#ffd295",s.fillRect(0,0,r,a)),s.globalAlpha=1}drawCombo(e){let t=this.ctx,i=this.renderer.projectWorld(e,this.point),s=1+Math.sin(Math.PI*fe(this.comboPop/.34,0,1))*.39,r=fe(i.x,32,this.renderer.width-32),a=Math.max(29,i.y-21-(s-1)*16);t.setTransform(this.dpr*s,0,0,this.dpr*s,r*this.dpr,a*this.dpr),t.font=ny,t.globalAlpha=fe((1-this.comboAge)/.27,0,1),t.lineWidth=4.5,t.strokeStyle="#482014",t.fillStyle=sy[this.comboTier],t.strokeText(this.comboText,0,0),t.fillText(this.comboText,0,0),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.globalAlpha=1}drawSleep(e,t,i,s,r){let a=this.ctx,o=this.renderer.projectGrid(e,t,i,this.point);a.lineWidth=3.5,a.strokeStyle="#24140a",a.fillStyle="#fff8e1";for(let l=0;l<r;l++){let c=(s*.65+l*.33)%1;a.globalAlpha=Math.sin(c*Math.PI);let h=o.x+11+c*14+Math.sin(c*6)*3,u=o.y-c*26;a.strokeText("z",h,u),a.fillText("z",h,u)}a.globalAlpha=1}drawFloats(e){if(!e?.length)return;let t=this.ctx,i=this.dpr;t.strokeStyle="#21130a";for(let s=Math.max(0,e.length-iy);s<e.length;s++){let r=e[s],a=r.age/r.life,o=a<.14?.72+a/.14*.42:a<.28?1.14-(a-.14)/.14*.14:1,l=(r.h??2.2)+1.2*(1-Math.exp(-3*r.age));if(!Number.isFinite(r.gx)||!Number.isFinite(r.gy))continue;let c=this.renderer.projectGrid(r.gx,r.gy,l,this.point),h=(r.size??r.style?.size??13)/13,u=i*o*h,d=.92*this.renderer.width*i/u,f=Math.min(d,t.measureText(r.text).width)*u/2,p=fe(c.x*i,f+4,this.renderer.width*i-f-4);t.setTransform(u,0,0,u,p,c.y*i),t.globalAlpha=a<.68?1:fe((1-a)/.32,0,1),t.lineWidth=3.6/h,t.strokeText(r.text,0,0,d),t.fillStyle=r.color??r.style?.color??"#ffffff",t.fillText(r.text,0,0,d)}t.setTransform(i,0,0,i,0,0),t.globalAlpha=1}updateHit(e,t){if(this.hitAge>=2)return 0;this.hitAge+=t;let i=e.grid?.[this.hitIndex],s=i?.hitsLeft??this.hitHint;return this.hitAge>=2||i!==this.hitBlock||!i||i.hp<=0||!Number.isFinite(s)||s<=0?0:s}drawHits(e,t,i=!1){let s=this.renderer.projectGrid(e.gx,e.gy,i?.57:.48,this.point),r=this.ctx,a=s.y-4;if(r.globalAlpha=i?1:fe((2-this.hitAge)/.5,0,1),r.fillStyle=i?"#ff483c":"#fff2bf",r.strokeStyle=i?"#691e18":"#392416",t<=10){r.lineWidth=1.5;for(let o=0;o<t;o++)r.beginPath(),r.arc(s.x+(o-(t-1)*.5)*6,a,2.2,0,Math.PI*2),r.fill(),r.stroke()}else this.hitNumber!==t&&(this.hitNumber=t,this.hitText=String(t)),r.font=ty,r.lineWidth=3,r.strokeText(this.hitText,s.x,a),r.fillText(this.hitText,s.x,a);r.globalAlpha=1}drawCoins(e){let t=this.ctx,i=!1;for(let s=this.coinCount-1;s>=0;s--){let r=this.coins[s];if(!r.projected){let p=this.renderer.projectGrid(r.gx,r.gy,.19,this.point,r.baseY);r.x=p.x,r.y=p.y,r.projected=!0}if(r.age+=e,r.age<0)continue;if(r.age>=r.life){this.coins[s]=this.coins[--this.coinCount],this.coins[this.coinCount]=r,r.arrival.amount=r.amount,window.DigGame.Bus?.emit("hud:coinArrive",r.arrival),i=!0;continue}let a=r.age/r.life,o=1-a,l=(r.x+this.goldX)/2+r.lane*48+28,c=Math.min(r.y,this.goldY)-26-Math.abs(r.lane)*14,h=o*o*r.x+2*o*a*l+a*a*this.goldX,u=o*o*r.y+2*o*a*c+a*a*this.goldY,d=7-3.8*a,f=.34+.66*Math.abs(Math.cos(a*8+r.lane));t.beginPath(),t.ellipse(h,u,d*f,d,.2,0,Math.PI*2),t.fillStyle="#ffcb3d",t.fill(),t.strokeStyle="#a36715",t.lineWidth=1.45,t.stroke(),t.beginPath(),t.ellipse(h,u,d*.62*f,d*.62,.2,0,Math.PI*2),t.strokeStyle="#fff1a6",t.lineWidth=1.1,t.stroke()}if(i){this.arrivalAlt=!this.arrivalAlt,this.arrivalTime=.16,this.gold?.classList.add("hud-coin-arrive");let s=this.capsule||this.gold;s?.classList.add("hud-coin-arrive"),s?.classList.toggle("hud-coin-arrive-alt",this.arrivalAlt)}}clear(){this.coinCount=0,this.hitAge=1/0,this.hitBlock=null,this.arrivalTime=0,this.comboAge=this.comboPop=1/0,this.comboCount=this.comboTier=0,this.endFlash=0,this.wasFever=!1,this.clearBounce()}clearBounce(){this.gold?.classList.remove("hud-coin-arrive"),this.capsule?this.capsule.classList.remove("hud-coin-arrive","hud-coin-arrive-alt"):this.gold?.classList.remove("hud-coin-arrive-alt")}};var Dp=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ry=`
  varying vec2 vUv;
  uniform sampler2D source;
  uniform vec2 texel;
  uniform float radius;
  void main() {
    vec2 d = texel * radius;
    vec3 color = 4.0 * texture2D(source, vUv).rgb;
    color += texture2D(source, vUv + d).rgb;
    color += texture2D(source, vUv - d).rgb;
    color += texture2D(source, vUv + vec2(d.x, -d.y)).rgb;
    color += texture2D(source, vUv + vec2(-d.x, d.y)).rgb;
    gl_FragColor = vec4(color * 0.125, 1.0);
  }
`,ay=`
  varying vec2 vUv;
  uniform sampler2D source;
  uniform float strength;
  void main() {
    gl_FragColor = vec4(texture2D(source, vUv).rgb, 1.0);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= strength;
  }
`;function Dr(n){return new Hi(1,1,{depthBuffer:n,stencilBuffer:!1})}var Fl=class{constructor(e){this.renderer=e,this.strength=0,this.depthMaterial=new $e({color:0,colorWrite:!1}),this.geometry=new ot(2,2),this.blur=new at({vertexShader:Dp,fragmentShader:ry,uniforms:{source:{value:null},texel:{value:new re},radius:{value:1}},depthTest:!1,depthWrite:!1}),this.composite=new at({vertexShader:Dp,fragmentShader:ay,uniforms:{source:{value:null},strength:{value:this.strength}},blending:Bt,transparent:!0,depthTest:!1,depthWrite:!1}),this.quad=new We(this.geometry,this.blur),this.quad.frustumCulled=!1,this.screen=new Vn,this.screen.add(this.quad),this.camera=new xs,this.drawSize=new re,this.clearColor=new se,this.targets=null,this.passes=0}resize(e){let t=e.bloomPasses;if(!t){this.targets&&this.releaseTargets();return}this.passes!==t&&(this.releaseTargets(),this.passes=t,this.depthOcclusion=e.bloomDepth,this.strength=e.bloomStrength),this.targets??={source:Dr(this.depthOcclusion),half:Dr(!1),quarter:t===5?Dr(!1):null,up:t===5?Dr(!1):null,full:Dr(!1),finish:Dr(!1)},this.renderer.getDrawingBufferSize(this.drawSize);let i=Math.max(1,Math.floor(this.drawSize.x/e.bloomDivisor)),s=Math.max(1,Math.floor(this.drawSize.y/e.bloomDivisor)),r=Math.max(1,i>>1),a=Math.max(1,s>>1),{source:o,half:l,quarter:c,up:h,full:u,finish:d}=this.targets;o.setSize(i,s),l.setSize(r,a),c?.setSize(Math.max(1,r>>1),Math.max(1,a>>1)),h?.setSize(r,a),u.setSize(i,s),d.setSize(i,s)}blurInto(e,t,i){this.blur.uniforms.source.value=e.texture,this.blur.uniforms.texel.value.set(1/e.width,1/e.height),this.blur.uniforms.radius.value=i,this.renderer.setRenderTarget(t),this.renderer.render(this.screen,this.camera)}render(e,t,i=!1){if(!this.targets)return 0;let s=performance.now(),r=this.renderer,{source:a,half:o,quarter:l,up:c,full:h,finish:u}=this.targets,d=t.layers.mask,f=e.background,p=e.overrideMaterial,y=r.autoClear,g=r.shadowMap.enabled,m=r.getClearAlpha();r.getClearColor(this.clearColor);try{r.autoClear=!1,r.shadowMap.enabled=!1,e.background=null,r.setClearColor(0,1),r.setRenderTarget(a),r.clear(!0,this.depthOcclusion,!1),this.depthOcclusion&&(t.layers.set(Xn),e.overrideMaterial=this.depthMaterial,r.render(e,t)),t.layers.set(Fe),e.overrideMaterial=p,r.render(e,t),this.quad.material=this.blur,this.blurInto(a,o,1),l&&(this.blurInto(o,l,1),this.blurInto(l,c,1.25)),this.blurInto(c||o,h,1.25),this.blurInto(h,u,1.75),this.composite.uniforms.source.value=u.texture,this.composite.uniforms.strength.value=this.strength*(i?1.6:1),this.quad.material=this.composite,r.setRenderTarget(null),r.render(this.screen,this.camera)}finally{t.layers.mask=d,e.overrideMaterial=p,e.background=f,r.setRenderTarget(null),r.setClearColor(this.clearColor,m),r.autoClear=y,r.shadowMap.enabled=g}return performance.now()-s}releaseTargets(){if(this.targets){for(let e in this.targets)this.targets[e]?.dispose();this.targets=null}this.blur.uniforms.source.value=null,this.composite.uniforms.source.value=null,this.passes=0}dispose(){this.releaseTargets(),this.geometry.dispose(),this.depthMaterial.dispose(),this.blur.dispose(),this.composite.dispose()}};var ad={high:{tier:"high",decorationDensity:1,ambientParticles:200,bloomPasses:5,bloomDivisor:4,bloomDepth:!0,bloomStrength:.18,shadowType:iu,shadowSize:1024,crewCap:60,particles:1,environment:!0,lanterns:2,flashLight:!0,overlayDpr:2,bossShadow:!0,feverScreen:!0},mid:{tier:"mid",decorationDensity:.7,ambientParticles:120,bloomPasses:3,bloomDivisor:6,bloomDepth:!1,bloomStrength:.1,shadowType:il,shadowSize:512,crewCap:40,particles:.7,environment:!0,lanterns:1,flashLight:!0,overlayDpr:1.5,bossShadow:!0,feverScreen:!0},lite:{tier:"lite",decorationDensity:.6,ambientParticles:80,bloomPasses:0,shadowType:il,shadowSize:0,crewCap:40,particles:.6,environment:!0,lanterns:1,flashLight:!0,overlayDpr:1.5,bossShadow:!1,feverScreen:!0},low:{tier:"low",decorationDensity:.4,ambientParticles:60,bloomPasses:0,shadowType:il,shadowSize:0,crewCap:24,particles:.4,environment:!1,lanterns:1,flashLight:!1,overlayDpr:1,bossShadow:!1,feverScreen:!1}};function oy(){let n=globalThis.navigator,e=n?.userAgent||"",t=n?.hardwareConcurrency||0,i=n?.deviceMemory||0;if(t>0&&t<=4||i>0&&i<=3)return"low";let s=n?.userAgentData?.mobile??/Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(e),r=n?.maxTouchPoints>1&&/Macintosh/.test(e),a=!1;try{a=globalThis.self!==globalThis.top}catch{a=!0}return s||r||a&&n?.maxTouchPoints>0?"mid":"high"}var zl=class{constructor(){this.autoTier=oy(),this.preference="auto",this.profile=ad[this.autoTier],this.samples=new Float32Array(2048),this.resetWindow()}resetWindow(){this.samples.fill(1/0),this.samplesWritten=0,this.windowSeconds=0,this.slowWindows=0}update(e,t){if(Object.hasOwn(ad,e)||(e="auto"),e!==this.preference&&(this.preference=e,this.resetWindow()),e==="auto"&&this.autoTier!=="low"&&t>0){let i=this.samples;if(i[this.samplesWritten++%i.length]=t*1e3,this.windowSeconds+=t,this.windowSeconds>=5){let s=Math.min(i.length,this.samplesWritten);i.sort();let r=(i[s-1>>1]+i[s>>1])*.5;this.slowWindows=r>33?2:r>20?this.slowWindows+1:0,this.slowWindows>=2&&(this.autoTier={high:"mid",mid:"lite",lite:"low"}[this.autoTier]||"low",this.slowWindows=0),i.fill(1/0),this.samplesWritten=0,this.windowSeconds=0}}return this.profile=ad[e==="auto"?this.autoTier:e],this.profile}};var ly=2e6,Hl=.27,Up=Object.freeze({amount:.15}),cy=[{zoom:1,top:0,follow:0},{zoom:1,top:1,follow:0},{zoom:.66,top:0,follow:.7},{zoom:.45,top:0,follow:.92}],od=[0,2,3,1],ld={fog:.34,sky:.24,ground:.45,key:.09,rim:.24,beam:.19};function hy(n){n.isMesh&&!n.material.transparent&&n.material.depthWrite&&!n.layers.isEnabled(Fe)&&!n.userData.skipBloomDepth&&n.layers.enable(Xn)}function uy(n){n.material&&(n.material.needsUpdate=!0)}var Da=class{constructor(e,t){this.canvas=e,this.overlayCanvas=t||document.getElementById("fx-overlay-canvas"),this.width=400,this.height=720,this.pixelRatio=2,this.tileW=36,this.drawerFactor=0,this.cameraMode=0,this.cameraModeBlend=0,this.cameraZoom=1,this.cameraFollow=0,this.cameraFocusX=0,this.cameraFocusZ=0,this.punch=0,this.trauma=0,this.dropAge=Hl,this.time=0,this.paused=!1,this.contextLost=!1,this.hasDrawn=!1,this.quality=new zl,this.stats={calls:0,triangles:0,tier:this.quality.profile.tier,bloomMs:0},this._dummy=new Ge,this._color=new se,this._color2=new se,this._vec3=new A,this._raycaster=new tl,this._ndc=new re,this._plane=new Oi(new A(0,1,0),0),this._hitPt=new A,this.canvas.dataset.graphics="starting",this.overlay=new Bl(this),this._initThree(),this.removeFxListeners=[],this.unavailable||this._subscribe()}_initThree(){let e=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!e){this.canvas.dataset.graphics="unavailable",this.unavailable=!0;return}this.renderer=new Ho({canvas:this.canvas,context:e,antialias:!0}),this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=nu,this.renderer.toneMappingExposure=1.06,this.scene=new Vn,this.scene.background=new se("#241812"),this.scene.fog=new Go("#241812",26,54),this.camera=new ei(34,400/720,.5,90),this.camera.position.set(14.8,15.2,14.8),this.camera.lookAt(0,-1.7,0),this.textures=wf(),this.models=Af(this.textures),this.shaft=new El(this),this.biomes=new Sl(this.scene,this.textures),this.ambient=new Rl(this.scene),this.mood=new Al,this.stratumMood={};for(let t in ld)this.stratumMood[t]=new se;this.stratumTint=new se,this.blocks=new Tl(this),this.pillarRoot=this.blocks.pillarRoot,this.crew=new yl(this),this.captain=new ml,this.fx=new Ll(this),this.ceremony=new Dl(this.scene),this.boss=new Nl(this),this.workers=new Ol(this),this.scene.traverse(hy),this.postfx=new Fl(this.renderer),this._applyQuality(this.quality.profile),this.canvas.dataset.graphics="initialized",this._onContextLost=t=>{t.preventDefault(),this.contextLost=!0,this.quality.resetWindow(),this.canvas.dataset.graphics="lost"},this._onContextRestored=()=>{this.crew.rebuild(),this.workers.rebuild(),this.biomes.restore(),this.ambient.restore(),this.textures.restore(),this.postfx.releaseTargets(),this._releaseShadowMap(),this._releaseEnvironment(),this.contextLost=!1,this._applyQuality(this.quality.profile),this.hasDrawn=!1,this.canvas.dataset.graphics="initialized",this.resize(this.width,this.height)},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this.canvas.addEventListener("webglcontextrestored",this._onContextRestored)}_bindEnvironment(e){this.scene.environment=e,this.scene.traverse(t=>{let i=t.material;i?.isMeshStandardMaterial&&i.envMap!==e&&(i.envMap=e,i.needsUpdate=!0)})}_releaseEnvironment(){this.environment&&(this._bindEnvironment(null),this.environment.dispose(),this.environment=null)}bindEngine(e){this.engine=e}_subscribe(){let e=window.DigGame.Bus;e?.on&&(this.removeFxListeners=[e.on("fx:shake",({mag:t,time:i})=>this.addShake(t,i)),e.on("fx:trauma",t=>this.addTrauma(t?.amount??t)),e.on("fx:flash",({gx:t,gy:i,color:s,intensity:r})=>this.triggerImpactFlash(t,i,s,r)),e.on("fx:debris",({gx:t,gy:i,color:s,count:r})=>this.spawnWorldDebris(t,i,s,r)),e.on("fx:coins",({gx:t,gy:i,count:s})=>this.spawnWorldCoins(t,i,s)),e.on("fx:effect",t=>this.fx.receiveEffect(t,this._eventTop())),e.on("rule:spread",t=>{this.blocks.spread(this.engine?.grid,t.gx,t.gy,this.time),this.fx.spread(t,this._eventTop())}),e.on("rule:sporeBurst",t=>this.fx.sporeBurst(t,this._eventTop())),e.on("rule:refract",t=>this.fx.refract(t,this._eventTop())),e.on("rule:conveyor",()=>this.blocks.conveyorShift()),e.on("rule:columnClear",t=>this.fx.columnClear(t,this._eventTop())),e.on("rule:lavaBurn",t=>this.fx.lavaBurn(t,this._eventTop())),e.on("endless:affix",t=>this.fx.affix(t,this._eventTop())),e.on("game:clear",()=>this.ceremony.start(this.engine?.state.settings?.reducedMotion)),e.on("special:trigger",t=>this.fx.specialTrigger(t,this._eventTop())),e.on("tnt:explode",t=>{this.engine?.grid?.[t.gy*me+t.gx]?.special!=="volatile"&&this.fx.explodeTnt(t,this._eventTop(),this.engine?.currentLayerStats?.theme),this.engine?.state.settings?.reducedMotion||(this.blocks.ripple(t.gx,t.gy,.85,3,this.time),this.punch=1)}),e.on("block:shell",t=>this.fx.shellHit(t,this.engine,this._eventTop())),e.on("block:hit",t=>this.boss.hit(t,this.time)),e.on("block:break",t=>{this.fx.breakBlock(t,this.engine?.currentLayerStats?.theme,this._eventTop()),this.workers.breakBlock(t,this.engine),(t.src==="tap"||t.src==="skill")&&!this.engine?.state.settings?.reducedMotion&&(this.blocks.ripple(t.gx,t.gy,.5,2,this.time),this.punch=Math.max(this.punch,.7))}),e.on("tap:strike",t=>{this.overlay.tap(t,this.engine),this.fx.strike(t.gx,t.gy,t.crit,this._eventTop()),this.engine?.pickaxe?.phase==="impact"&&this.captain.strike(this.time),this.engine?.state.settings?.reducedMotion||(this.blocks.ripple(t.gx,t.gy,t.crit?.6:.36,t.crit?3:2,this.time),this.punch=Math.max(this.punch,t.crit?1:.3))}),e.on("helper:attack",t=>{this.crew.attack(t.unitIndex,this.engine?.visualHelpers?.[t.unitIndex],this.time),t.attackType!=="sonic"&&t.attackType!=="breath"&&this.fx.helperAttack(t,this.engine,this._eventTop()),t.attackType==="slam"&&!this.engine?.state.settings?.reducedMotion&&this.fx.later(Ir.slam,()=>{this.blocks.ripple(t.gx,t.gy,.9,3,this.time),this.punch=Math.max(this.punch,.85)})}),e.on("helper:evolve",t=>{this.crew.evolve(t?.helperId,t?.stage,this.time)&&e.emit("fx:trauma",Up)}),e.on("captain:evolve",t=>{gl(this.captain.evolution,t?.stage,this.time)&&e.emit("fx:trauma",Up)}),e.on("stratum:enter",()=>{this.stratumMoodDirty=!0}),e.on("fever:start",()=>this.crew.cheer(this.time)),e.on("fever:end",()=>{this.overlay.finishFever();let t=this.engine?.pickaxe;t&&this.quality.profile.feverScreen&&this.fx.flash(t.gx,t.gy,"#ffda91",8,this._eventTop())}),e.on("combo:change",({count:t,tier:i})=>this.overlay.comboChanged(t,i)),e.on("boss:start",t=>{this.crew.cheer(this.time),this.captain.bossStart(this.time),this.boss.start(t,this.time,this._eventTop())}),e.on("boss:telegraph",({attack:t,base:i,variant:s,weakSpot:r,dur:a,targets:o})=>{this.boss.telegraph(t,r?.gx,r?.gy,a,o??this.engine?.boss?.telegraph?.targets,this.time,i,s)}),e.on("boss:attack",t=>this.boss.strike(t,this.engine,this.time)),e.on("boss:interrupt",()=>this.boss.interrupt(this.time,this._eventTop())),e.on("boss:defeat",()=>this.boss.transition("defeated",this.time)),e.on("boss:fail",()=>this.boss.transition("retreat",this.time)),e.on("gold:gain",t=>this.overlay.gain(t,this._eventTop())),e.on("layer:clear",()=>{this.dropAge=0,this.fx.layerCleared(this._eventTop())}),e.on("state:changed",({reason:t})=>{this.workers.modifiersDirty=!0,(t==="import"||t==="reset"||t==="planet"||t==="prestige")&&(this.overlay.clear(),this.fx.clear(),this.crew.clear(),this.captain.clear(),this.workers.clear(),this.boss.clear())})])}_eventTop(){return this.engine?-(this.engine.layerSlideProgress||0)*Be:this.pillarRoot?.position.y||0}resize(e,t){this.width=Math.max(240,e),this.height=Math.max(420,t);let i=2,s=Math.sqrt(ly/(this.width*this.height));this.pixelRatio=Math.min(i,s),this.renderer&&!this.contextLost&&(this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this._updateCameraProjection(),this.postfx.resize(this.quality.profile)),this.overlay.resize(this.width,this.height),this.height<740?document.documentElement.dataset.lpCompactTools="":delete document.documentElement.dataset.lpCompactTools,this.tileW=Math.min(this.width*.86,390)/10,this.blockDepth=this.tileW*.45}setQuality(e,t=0){let i=this.quality.profile,s=this.quality.update(e,this.contextLost?0:t);return s!==i&&this._applyQuality(s),s.crewCap}_applyQuality(e){if(this.stats.tier=e.tier,!this.renderer)return;let t=this.renderer.shadowMap,i=this.shaft.keyLight,s=i.shadow,r=e.shadowSize>0;(t.enabled!==r||r&&s.mapSize.x!==e.shadowSize||t.type!==e.shadowType)&&(this.contextLost||this._releaseShadowMap(),r&&s.mapSize.set(e.shadowSize,e.shadowSize),t.type=e.shadowType,t.enabled=r,i.castShadow=r,this.scene.traverse(uy)),t.autoUpdate=e.tier==="high",t.needsUpdate=r,this.shaft.setQuality(e),this.biomes.setQuality(e),this.ambient.setQuality(e),this.blocks.setQuality(e),this.crew.setQuality(e),this.workers.setQuality(e),this.fx.setQuality(e),this.ceremony.setQuality(e),this.overlay.setQuality(e),this.boss.setQuality(e),this.contextLost||(e.environment||this._releaseEnvironment(),this.postfx.resize(e))}_releaseShadowMap(){let e=this.shaft.keyLight.shadow;e.map?.dispose(),e.mapPass?.dispose(),e.map=e.mapPass=null}getStats(){return this.stats}toggleCameraMode(){return this.cameraMode=od[(od.indexOf(this.cameraMode)+1)%od.length],this.cameraMode}setPaused(e){this.paused=!!e,this.paused&&this.quality.resetWindow()}addShake(e,t){if(!Number.isFinite(e)||e<=0)return;let i=e*.055*(t||.12)/.14;this.addTrauma(Math.sqrt(i/.35))}addTrauma(e){Number.isFinite(e)&&e>0&&(this.trauma=Math.min(1,this.trauma+e))}spawnWorldDebris(e,t,i,s=4){this.fx?.spawnWorldDebris(e,t,i,s,this._eventTop(),on(this.engine?.currentLayerStats?.theme))}spawnWorldCoins(e,t,i=2){this.fx?.spawnWorldCoins(e,t,i,this._eventTop())}triggerImpactFlash(e,t,i,s=7.5){this.fx?.flash(e,t,i,s,this._eventTop())}gridToScreen(e,t,i=0,s=0){return this.projectGrid(e,t,-i*Be,{x:0,y:0})}projectGrid(e,t,i,s,r=this.pillarRoot?.position.y||0){return this._vec3.set(e-K,r+i,t-K),this.projectWorld(this._vec3,s)}projectWorld(e,t){return this.camera?(this._vec3.copy(e).project(this.camera),t.x=(this._vec3.x*.5+.5)*this.width,t.y=(-this._vec3.y*.5+.5)*this.height):(t.x=this.width*.5,t.y=this.height*.4),t}screenToGrid(e,t,i=0){return this.pickGrid(e,t,{gx:4,gy:4,rawGx:4.5,rawGy:4.5})}pickGrid(e,t,i){return this.camera&&(this._ndc.set(e/this.width*2-1,1-t/this.height*2),this._raycaster.setFromCamera(this._ndc,this.camera),this._plane.constant=-(this.pillarRoot?.position.y||0),this._raycaster.ray.intersectPlane(this._plane,this._hitPt))?(i.rawGx=this._hitPt.x+K,i.rawGy=this._hitPt.z+K,i.gx=Math.floor(i.rawGx+.5),i.gy=Math.floor(i.rawGy+.5),i):(i.gx=i.gy=4,i.rawGx=i.rawGy=4.5,i)}render(e,t){if(this.unavailable||this.contextLost||this.paused)return;let i=this.quality.profile;i.environment&&!this.environment&&(this.environment=Pf(this.renderer),this._bindEnvironment(this.environment.texture)),this.engine=e,this.time+=t,this.lastDepth!=null&&e.state.depth>this.lastDepth&&e.layerSlideProgress>0&&this.dropAge>=Hl&&(this.dropAge=0),this.lastDepth=e.state.depth,this.ceremony.advance(t),this._updateCamera(t,e.state.settings?.reducedMotion);let s=this.blocks.update(e,this.time);i.tier==="mid"&&s&&(this.renderer.shadowMap.needsUpdate=!0);let r=this.pillarRoot.position.y;this.shaft.updateScroll(e,this.time,r),this.biomes.update(e,r,this.time),this._updateAtmosphere(e,t),this.boss.update(e,t,this.time,r),i.tier==="mid"&&this.boss.model?.root.visible&&(this.renderer.shadowMap.needsUpdate=!0),this.workers.update(e,t,this.time),this.captain.update(e,this.time,this.boss.model?.root.position),this.crew.update(e,this.time,this.workers,this.captain,this.fx,this.ceremony.active),this.fx.update(e,t,this.time,r),this.ceremony.draw(r);let a=this.renderer.info;if(this.renderer.render(this.scene,this.camera),this.stats.bloomMs=0,i.bloomPasses){a.autoReset=!1;try{this.stats.bloomMs=this.postfx.render(this.scene,this.camera,e.fever?.active===!0)}finally{a.autoReset=!0}}this.stats.calls=a.render.calls,this.stats.triangles=a.render.triangles,this.overlay.update(e,this.fx,this.crew,t,this.time),this.hasDrawn||(this.hasDrawn=!0,this.canvas.dataset.graphics="ready",this.renderer.compileAsync(this.scene,this.camera).catch(()=>{})),this.ceremony.publishDone(window.DigGame.Bus)}_updateAtmosphere(e,t){let{state:i,currentLayerStats:s}=e,{BIOMES:r,BIOME_PLANETS:a,BIOME_SPECIALS:o,EARTH_REGIONS:l,PLANET_THEMES:c}=window.DigGame.Config,h=a[i.planetId]??a[0],u=c[i.planetId]??l,d=r[s?.theme?.biome??u[(s?.regionIdx??0)%u.length].biome]??r.roots,f=this.biomes.arena.visible?o.arena.mood:this.biomes.beam.visible?o.core.mood:h.mood??d.mood,p=this.biomes.beam.visible?o.core.particle:h.particle??d.particle;this._setStratumMood(h,f,s,f===d.mood,this.biomes.surfaceArt),this.mood.advance(t),this.ambient.setPalette(h,p),this.ambient.update(t,this.time,this.pixelRatio,this.mood.current.coreLift);let y=this.mood.current,g=this.shaft,m=this.scene.fog;if(this.scene.background.copy(y.fog),m.color.copy(y.fog),m.near=y.near,m.far=y.far,g.hemiLight.color.copy(y.sky),g.hemiLight.groundColor.copy(y.ground),g.keyLight.color.copy(y.key),g.rimLight.color.copy(y.rim),this.biomes.mantleStrength.value=y.coreLift,this.biomes.mantleColor.value.copy(y.beam),g.chamber.stone.value.copy(y.fog),g.chamber.light.value.copy(y.beam),g.chamber.lift.value=y.coreLift,g.wallMat.color.copy(y.ground).multiplyScalar(.51),this.renderer.toneMappingExposure=y.exposure,g.sunbeams[0].visible){g.sunbeamMat.color.copy(y.beam);let b=i.boostDmgTimer>0||i.boostGoldTimer>0||i.skillTimers?.pick_storm>0||i.skillTimers?.dirt_destroyer>0;g.sunbeamMat.opacity=y.beamOpacity+(b?.026+.013*Math.sin(this.time*5.5):0)}}_setStratumMood(e,t,i,s,r){let a=i?.theme,o=s&&Number.isInteger(a?.round)?a.round:-1,l=i?.regionIdx??0;if(this.mood.planet===e&&this.baseMood===t&&this.moodRound===o&&this.moodRegion===l&&this.moodStage===r.stage&&!this.stratumMoodDirty)return;this.moodStage=r.stage,this.baseMood=t,this.moodRound=o,this.moodRegion=l,this.stratumMoodDirty=!1;let c=o>=0?a.rocks?.[0]:null,h=this.stratumMood;for(let f in ld)h[f].set(t[f]),c!=null&&h[f].lerp(this.stratumTint.set(c),ld[f]);let u=r.level,d=r.stage.coreLift;this.stratumTint.set(r.stage.atmosphere),h.fog.lerp(this.stratumTint,.045+u*.032),h.ground.lerp(this.stratumTint,.17+u*.095),h.rim.lerp(this.stratumTint,.18+u*.08),h.beam.lerp(this.stratumTint,.2+u*.15),h.near=t.near-u*.45,h.far=t.far-u*1.5,h.beamOpacity=t.beamOpacity*(1-.16*u),h.exposure=t.exposure,h.coreLift=d,this.mood.set(e,h)}_updateCameraProjection(){let e=this.width/this.height,t=Math.tan(36*Math.PI/360),i=29.8+this.drawerFactor*2.4,s=Math.tan(i*Math.PI/360)/Math.max(.35,e);this.camera.fov=Math.atan(Math.max(t,s))*360/Math.PI,this.camera.aspect=e,this.camera.updateProjectionMatrix()}_updateCamera(e,t){let i=this.engine.isDrawerOpen?1:0;this.drawerFactor+=(i-this.drawerFactor)*Math.min(1,e*11);let s=this.cameraMode>1&&(this.engine.boss||this.ceremony.active),r=cy[s?0:this.cameraMode];this.cameraModeBlend+=(r.top-this.cameraModeBlend)*Math.min(1,e*7),this.cameraZoom+=(r.zoom-this.cameraZoom)*Math.min(1,e*5),this.cameraFollow+=(r.follow-this.cameraFollow)*Math.min(1,e*5),this._updateCameraProjection();let a=this.engine.pickaxe,o=a?fe(a.gx-K,-3.4,3.4):0,l=a?fe(a.gy-K,-3.4,3.4):0;this.cameraFocusX+=(o-this.cameraFocusX)*Math.min(1,e*2.4),this.cameraFocusZ+=(l-this.cameraFocusZ)*Math.min(1,e*2.4);let c=this.cameraFocusX*this.cameraFollow,h=this.cameraFocusZ*this.cameraFollow,u=this.cameraZoom,d=fe((1-u)/.55,0,1),f=this.width/this.height<.58?-1.4:-.9,p=(f*(1-d*.75)-this.drawerFactor*3.85)*u+this.cameraModeBlend*.7;this.punch=Math.max(0,this.punch-e*8);let y=t?0:this.punch*this.punch*.022,g=(15.4-this.cameraModeBlend*2.2)*(1+this.drawerFactor*.14)*u*(1+d*.06)*(1-y),m=15.6+this.cameraModeBlend*4.4+this.drawerFactor*1.1-(f-this.drawerFactor*3.85)-this.cameraModeBlend*.7,b=p+m*u*(1-d*.2),v=this.ceremony.active&&this.ceremony.reducedMotion?0:t?.3:1,x=this.trauma**2*v,_=this.time,M=.6*Math.sin(_*42)+.29*Math.sin(_*67+1)+.11*Math.sin(_*94),S=.54*Math.sin(_*49+2)+.31*Math.sin(_*73)+.15*Math.sin(_*103),C=.56*Math.sin(_*38+3)+.31*Math.sin(_*64)+.13*Math.sin(_*88),I=x*.35/Math.max(1,Math.hypot(M,S,C)),U=x*Math.PI/120*(.65*Math.sin(_*43+1.4)+.35*Math.sin(_*71));this.trauma=Math.max(0,this.trauma-e*1.6),this.dropAge=Math.min(Hl,this.dropAge+e);let O=this.dropAge/Hl,E=O<.4?-.12*Math.sin(O/.4*Math.PI/2):-.12*Math.cos((O-.4)/.6*Math.PI/2)**2+.024*Math.sin((O-.4)/.6*Math.PI),k=this.ceremony.cameraLift,R=g+k*.45;this.camera.position.set(c+R+M*I,b+k+S*I+E*v,h+R+C*I),this.camera.lookAt(c+M*I*.4,p+k*.4+S*I*.4+E*v,h+C*I*.4),this.camera.rotateZ(U),this.camera.updateMatrixWorld()}dispose(){for(let i of this.removeFxListeners)i();if(this.overlay.clearBounce(),!this.renderer)return;this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("webglcontextrestored",this._onContextRestored),this.postfx.dispose(),this._releaseEnvironment(),this._releaseShadowMap(),this.biomes.dispose(),this.workers.dispose(),this.crew.dispose(),this.boss.dispose(),this.fx.detachActors();let e=new Set,t=new Set;this.scene.traverse(i=>{i.geometry&&!i.isSprite&&e.add(i.geometry),i.material&&t.add(i.material),i.isInstancedMesh&&i.dispose()}),this.models.dispose(),this.blocks.disposeSpecials(),this.blocks.collectGeometries(e);for(let i of e)i.dispose();for(let i of t)i.dispose();for(let i of this.blocks.skirtMaps)i.dispose();this.textures.dispose(),this.renderer.dispose()}};window.DigGame=window.DigGame||{};window.DigGame.PillarRenderer=Da;var{t:kp}=window.DigGame.I18n,qt=window.DigGame=window.DigGame||{};function Np(){let n=!1;try{n=window.self!==window.top}catch{n=!0}let e=!n&&window.innerWidth>540;document.documentElement.classList.toggle("standalone-desktop",e)}function Op(){Np(),qt.I18n.applyDocument();let n=document.getElementById("game-stage"),e=document.getElementById("game-canvas"),t=document.getElementById("fx-overlay-canvas"),i=document.getElementById("graphics-error"),s=new Da(e,t);s.unavailable&&i&&i.classList.remove("hidden");let r=new qt.GameEngine;s.bindEngine(r);let a=new qt.UIController(r,()=>s.toggleCameraMode()),o=new URLSearchParams(window.location.search).get("debug")==="1";try{o||=window.localStorage?.getItem("dig_debug")==="1"}catch{}o&&a.installDebug(),qt.Bus.on("fx:vibrate",({ms:R})=>{try{navigator.vibrate?.(R)}catch{}}),qt.app={renderer:s,engine:r,ui:a};let l=0;qt.Bus.on("fx:hitstop",({ms:R})=>{Number.isFinite(R)&&R>0&&(l=Math.max(l,performance.now()+R))});let c;function h(R=0){let B=s.setQuality(r.state.settings?.quality,R);B!==c&&(c=B,typeof r.setCrewCap=="function"&&r.setCrewCap(B))}let u=0,d=0;function f(){Np();let R=n.getBoundingClientRect();if(R.width>0&&R.height>0){s.resize(R.width,R.height);let B=e.getBoundingClientRect();u=B.left,d=B.top}}f(),window.addEventListener("resize",f),typeof ResizeObserver<"u"&&new ResizeObserver(f).observe(n);let p=new Set,y={gx:0,gy:0,rawGx:0,rawGy:0};e.addEventListener("pointerdown",R=>{if(R.button!==void 0&&R.button!==0||r.isModalOpen)return;let B=R.clientX-u,j=R.clientY-d;if(qt.Visit?.isActive()){let{gx:ie,gy:de}=s.pickGrid(B,j,y);qt.Visit.poke(ie,de);return}let $=(ie,de)=>{if(!ie)return!1;let ge=s.gridToScreen(ie.gx,ie.gy);return Math.hypot(B-ge.x,j-(ge.y-16))<de};if($(r.chest,44)){r.tapChest();return}if($(r.worm,42)){r.tapWorm();return}p.add(R.pointerId);let{gx:J,gy:le,rawGx:ue,rawGy:Z}=s.pickGrid(B,j,y);r.pointerDownGrid(J,le,ue,Z)});function g(R){R?.pointerId!==void 0?p.delete(R.pointerId):p.clear(),p.size||r.pointerUp()}e.addEventListener("pointerup",g),e.addEventListener("pointercancel",g),window.addEventListener("pointerup",g),window.addEventListener("blur",()=>g()),window.addEventListener("keydown",R=>{r.isModalOpen||R.target?.closest?.("input, textarea, select, [contenteditable]")||R.code==="Space"&&!R.repeat&&(R.preventDefault(),r.keyStrike())});let m=0,b=0,v=performance.now(),x=0,_=0,M=0,S=3,C=Date.now();function I(R){if(b=0,document.hidden)return;let B=Date.now(),j=(B-C)/1e3;C=B,j>S&&!m&&k(j);let $=Math.max(.001,(R-v)/1e3),J=Math.min(.1,$);v=R,h($);let le=performance.now()<l?0:Math.min(.08,J)*(a.debugSpeed||1),ue=Math.ceil(le/.05),Z=0,ie=qt.Visit?.activeEngine()||r;if(ie===r)for(let de=0;de<ue&&(r.update(le/ue),Z+=qt.Economy.stats.frameFullComputes,!(performance.now()<l));de++);else qt.Visit.tick(Math.min(.08,J));s.render(ie,J),x+=J,_++,M+=$,x>=.14&&(x=0,a.refreshDynamicUI(),ie!==r&&qt.Visit.paintBar(),o&&a.refreshDebug(_/M,s.getStats(),Z),_=0,M=0),b=requestAnimationFrame(I)}function U(){!b&&!document.hidden&&(v=performance.now(),C=Date.now(),b=requestAnimationFrame(I))}function O(){m||(m=Date.now(),g(),qt.Visit?.end(),r.save(),qt.Save.flush(),s.setPaused(!0),b&&(cancelAnimationFrame(b),b=0))}function E(){if(!document.hidden){if(s.setPaused(!1),m>0){let R=(Date.now()-m)/1e3;m=0,k(R)}U()}}function k(R){if(r.delayResearchForOffline(R),R<qt.Config.CONSTANTS.MIN_OFFLINE_POPUP_SECONDS)return;qt.Systems.Weekly.exit(r)&&a.showToast(()=>kp("main.backToTheMainMine"),()=>kp("main.challengeMineProgressSaved"),"mode_weekly");let B=qt.Economy.calculateOfflineEarnings(r.state,R);B.hasHelpers&&B.offlineGold>0&&a.showOfflineModal(B)}document.addEventListener("visibilitychange",()=>{document.hidden?O():E()}),window.addEventListener("pagehide",()=>O()),window.addEventListener("pageshow",R=>{R.persisted&&E()}),window.addEventListener("beforeunload",()=>{r.save(),qt.Save.flush()}),r.init(),h(),a.syncQuickSettings(),a.refreshDynamicUI(),U()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Op):Op();
