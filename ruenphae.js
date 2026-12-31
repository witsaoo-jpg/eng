var nd=0,qh=1,id=2;var sf=1,sd=2,ci=3,Jn=0,qe=1,ln=2,Oi=0,Zs=1,Qs=2,Yh=3,$h=4,rd=5,os=100,ad=101,od=102,cd=103,ld=104,hd=200,ud=201,fd=202,dd=203,Uc=204,Nc=205,pd=206,md=207,gd=208,xd=209,_d=210,vd=211,yd=212,Md=213,bd=214,Fc=0,Oc=1,zc=2,tr=3,Bc=4,kc=5,Vc=6,Gc=7,rf=0,Sd=1,wd=2,zi=0,Td=1,Ad=2,Ed=3,Cd=4,Rd=5,Id=6,Pd=7;var af=300,er=301,nr=302,Hc=303,Wc=304,So=306,Xc=1e3,hs=1001,qc=1002,bn=1003,Ld=1004;var pa=1005;var Cn=1006,tc=1007;var us=1008;var fi=1009,of=1010,cf=1011,Or=1012,rh=1013,fs=1014,Zn=1015,Yr=1016,ah=1017,oh=1018,ir=1020,lf=35902,hf=1021,uf=1022,Bn=1023,ff=1024,df=1025,Js=1026,sr=1027,ch=1028,lh=1029,pf=1030,hh=1031;var uh=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Yc=35840,$c=35841,Zc=35842,Jc=35843,Kc=36196,jc=37492,Qc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,cl=37816,ll=37817,hl=37818,ul=37819,fl=37820,dl=37821,$a=36492,pl=36494,ml=36495,mf=36283,gl=36284,xl=36285,_l=36286;var Za=2300,vl=2301,ec=2302,Zh=2400,Jh=2401,Kh=2402;var Dd=3200,Ud=3201;var Nd=0,Fd=1,Fi="",pn="srgb",lr="srgb-linear",wo="linear",me="srgb";var Ls=7680;var jh=519,Od=512,zd=513,Bd=514,gf=515,kd=516,Vd=517,Gd=518,Hd=519,Qh=35044,xf=35048;var tu="300 es",hi=2e3,Ja=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,yl=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function ic(i,t,e){return(1-e)*i+e*t}function Sr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],g=n[8],_=s[0],m=s[3],f=s[6],y=s[1],v=s[4],x=s[7],R=s[2],T=s[5],E=s[8];return r[0]=a*_+o*y+c*R,r[3]=a*m+o*v+c*T,r[6]=a*f+o*x+c*E,r[1]=l*_+h*y+d*R,r[4]=l*m+h*v+d*T,r[7]=l*f+h*x+d*E,r[2]=p*_+u*y+g*R,r[5]=p*m+u*v+g*T,r[8]=p*f+u*x+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,p=o*c-h*r,u=l*r-a*c,g=e*d+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sc.makeScale(t,e)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Qt;function _f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=Ka("canvas");return i.style.display="block",i}var eu={};function Pr(i){i in eu||(eu[i]=!0,console.warn(i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[lr]:{primaries:nu,whitePoint:su,transfer:wo,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:nu,whitePoint:su,transfer:me,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}});var Ds,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ds===void 0&&(Ds=Ka("canvas")),Ds.width=t.width,Ds.height=t.height;let n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jd=0,mn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=Cn,a=us,o=Bn,c=fi,l=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=hr(),this.name="",this.source=new ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xc:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xc:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=af;mn.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(u+1)/2,R=(f+1)/2,T=(h+p)/4,E=(d+_)/4,P=(g+m)/4;return v>x&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(p-h)/y,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==p||l!==u||h!==g){let m=1-o,f=c*p+l*u+h*g+d*_,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,f*y);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let x=o*y;if(c=c*m+p*x,l=l*m+u*x,h=h*m+g*x,d=d*m+_*x,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*u-l*p,t[e+1]=c*g+h*p+l*d-o*u,t[e+2]=l*g+h*u+o*p-c*d,t[e+3]=h*g-o*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),p=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"YZX":this._x=p*h*d+l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d-p*u*g;break;case"XZY":this._x=p*h*d-l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new D,ou=new Vn,pi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),ga.subVectors(this.max,wr),Us.subVectors(t.a,wr),Ns.subVectors(t.b,wr),Fs.subVectors(t.c,wr),Ii.subVectors(Ns,Us),Pi.subVectors(Fs,Ns),ts.subVectors(Us,Fs);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ts.y,ts.x,0];return!oc(e,Us,Ns,Fs,ga)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,Us,Ns,Fs,ga))?!1:(xa.crossVectors(Ii,Pi),e=[xa.x,xa.y,xa.z],oc(e,Us,Ns,Fs,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,ma=new pi,Us=new D,Ns=new D,Fs=new D,Ii=new D,Pi=new D,ts=new D,wr=new D,ga=new D,xa=new D,es=new D;function oc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Kd=new pi,Tr=new D,cc=new D,mi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(cc)),this.expandByPoint(Tr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new D,lc=new D,_a=new D,Li=new D,hc=new D,va=new D,uc=new D,zr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lc.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=Li.dot(this.direction),c=-Li.dot(_a),l=Li.lengthSq(),h=Math.abs(1-a*a),d,p,u,g;if(h>0)if(d=a*c-o,p=a*o-c,g=r*h,d>=0)if(p>=-g)if(p<=g){let _=1/h;d*=_,p*=_,u=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lc).addScaledVector(_a,p),u}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){hc.subVectors(e,t),va.subVectors(n,t),uc.crossVectors(hc,va);let a=this.direction.dot(uc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,t);let c=o*this.direction.dot(va.crossVectors(Li,va));if(c<0)return null;let l=o*this.direction.dot(hc.cross(Li));if(l<0||c+l>a)return null;let h=-o*Li.dot(uc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,p,u,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,p,u,g,_,m)}set(t,e,n,s,r,a,o,c,l,h,d,p,u,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=p-_*l,e[9]=-o*c,e[2]=_-p*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,u=c*d,g=l*h,_=l*d;e[0]=p+_*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=_+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,u=c*d,g=l*h,_=l*d;e[0]=p-_*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,u=a*d,g=o*h,_=o*d;e[0]=c*h,e[4]=g*l-u,e[8]=p*l+_,e[1]=c*d,e[5]=_*l+p,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,u=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-p*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+g,e[10]=p-_*d}else if(t.order==="XZY"){let p=a*c,u=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+_,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Qd)}lookAt(t,e,n){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Di.crossVectors(n,yn),Di.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Di.crossVectors(n,yn)),Di.normalize(),ya.crossVectors(yn,Di),s[0]=Di.x,s[4]=ya.x,s[8]=yn.x,s[1]=Di.y,s[5]=ya.y,s[9]=yn.y,s[2]=Di.z,s[6]=ya.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],y=n[3],v=n[7],x=n[11],R=n[15],T=s[0],E=s[4],P=s[8],S=s[12],M=s[1],C=s[5],k=s[9],z=s[13],G=s[2],Z=s[6],H=s[10],st=s[14],L=s[3],N=s[7],j=s[11],mt=s[15];return r[0]=a*T+o*M+c*G+l*L,r[4]=a*E+o*C+c*Z+l*N,r[8]=a*P+o*k+c*H+l*j,r[12]=a*S+o*z+c*st+l*mt,r[1]=h*T+d*M+p*G+u*L,r[5]=h*E+d*C+p*Z+u*N,r[9]=h*P+d*k+p*H+u*j,r[13]=h*S+d*z+p*st+u*mt,r[2]=g*T+_*M+m*G+f*L,r[6]=g*E+_*C+m*Z+f*N,r[10]=g*P+_*k+m*H+f*j,r[14]=g*S+_*z+m*st+f*mt,r[3]=y*T+v*M+x*G+R*L,r[7]=y*E+v*C+x*Z+R*N,r[11]=y*P+v*k+x*H+R*j,r[15]=y*S+v*z+x*st+R*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*p+n*l*p+s*o*u-n*c*u)+_*(+e*c*u-e*l*p+r*a*p-s*a*u+s*l*h-r*c*h)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+f*(-s*o*h-e*c*d+e*o*p+s*a*d-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=d*m*l-_*p*l+_*c*u-o*m*u-d*c*f+o*p*f,v=g*p*l-h*m*l-g*c*u+a*m*u+h*c*f-a*p*f,x=h*_*l-g*d*l+g*o*u-a*_*u-h*o*f+a*d*f,R=g*d*c-h*_*c-g*o*p+a*_*p+h*o*m-a*d*m,T=e*y+n*v+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=y*E,t[1]=(_*p*r-d*m*r-_*s*u+n*m*u+d*s*f-n*p*f)*E,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*f+n*c*f)*E,t[3]=(d*c*r-o*p*r-d*s*l+n*p*l+o*s*u-n*c*u)*E,t[4]=v*E,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*f+e*p*f)*E,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*E,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*u+e*c*u)*E,t[8]=x*E,t[9]=(g*d*r-h*_*r-g*n*u+e*_*u+h*n*f-e*d*f)*E,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*E,t[12]=R*E,t[13]=(h*_*s-g*d*s+g*n*p-e*_*p-h*n*m+e*d*m)*E,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*E,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*p+e*o*p)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,p=r*l,u=r*h,g=r*d,_=a*h,m=a*d,f=o*d,y=c*l,v=c*h,x=c*d,R=n.x,T=n.y,E=n.z;return s[0]=(1-(_+f))*R,s[1]=(u+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(u-x)*T,s[5]=(1-(p+f))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+v)*E,s[9]=(m-y)*E,s[10]=(1-(p+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let l=1/r,h=1/a,d=1/o;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=hi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),u,g;if(o===hi)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ja)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hi){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),p=(e+t)*l,u=(n+s)*h,g,_;if(o===hi)g=(a+r)*d,_=-2*d;else if(o===Ja)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new D,On=new ce,jd=new D(0,0,0),Qd=new D(1,1,1),Di=new D,ya=new D,yn=new D,cu=new ce,lu=new Vn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tp=0,hu=new D,zs=new Vn,ri=new ce,Ma=new D,Ar=new D,ep=new D,np=new Vn,uu=new D(1,0,0),fu=new D(0,1,0),du=new D(0,0,1),pu={type:"added"},ip={type:"removed"},Bs={type:"childadded",child:null},fc={type:"childremoved",child:null},Sn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new hn,n=new Vn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ar,Ma,this.up):ri.lookAt(Ma,Ar,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(ri),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new D(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new D,ai=new D,dc=new D,oi=new D,ks=new D,Vs=new D,mu=new D,pc=new D,mc=new D,gc=new D,xc=new Ue,_c=new Ue,vc=new Ue,cs=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ai.subVectors(n,e),dc.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(ai),c=zn.dot(dc),l=ai.dot(ai),h=ai.dot(dc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),_c.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ai.subVectors(t,e),zn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),zn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Vs.subVectors(r,n),pc.subVectors(t,n);let c=ks.dot(pc),l=Vs.dot(pc);if(c<=0&&l<=0)return e.copy(n);mc.subVectors(t,s);let h=ks.dot(mc),d=Vs.dot(mc);if(h>=0&&d<=h)return e.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ks,a);gc.subVectors(t,r);let u=ks.dot(gc),g=Vs.dot(gc);if(g>=0&&u<=g)return e.copy(r);let _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Vs,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return mu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(mu,o);let f=1/(m+_+p);return a=_*f,o=p*f,e.copy(n).addScaledVector(ks,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ba={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Wd(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yc(a,r,t+1/3),this.g=yc(a,r,t),this.b=yc(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ae.fromWorkingColorSpace(rn.copy(this),t),Math.round(Je(rn.r*255,0,255))*65536+Math.round(Je(rn.g*255,0,255))*256+Math.round(Je(rn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=pn){ae.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ba);let n=ic(Ui.h,ba.h,e),s=ic(Ui.s,ba.s,e),r=ic(Ui.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Bt;Bt.NAMES=vf;var sp=0,ki=class extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=hr(),this.name="",this.blending=Zs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Nc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vi=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new D,Sa=new ft,ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qh&&(t.usage=this.usage),t}};var eo=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=0,En=new ce,Mc=new Sn,Gs=new D,Mn=new pi,Er=new pi,Xe=new D,Se=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(Mn.min,Er.min),Mn.expandByPoint(Xe),Xe.addVectors(Mn.max,Er.max),Mn.expandByPoint(Xe)):(Mn.expandByPoint(Er.min),Mn.expandByPoint(Er.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xe.fromBufferAttribute(o,l),c&&(Gs.fromBufferAttribute(t,l),Xe.add(Gs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new D,c[P]=new D;let l=new D,h=new D,d=new D,p=new ft,u=new ft,g=new ft,_=new D,m=new D;function f(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),p.fromBufferAttribute(r,P),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),u.sub(p),g.sub(p);let C=1/(u.x*g.y-g.x*u.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(C),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(_),o[S].add(_),o[M].add(_),c[P].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,S=y.length;P<S;++P){let M=y[P],C=M.start,k=M.count;for(let z=C,G=C+k;z<G;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new D,x=new D,R=new D,T=new D;function E(P){R.fromBufferAttribute(s,P),T.copy(R);let S=o[P];v.copy(S),v.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(T,S);let C=x.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,S=y.length;P<S;++P){let M=y[P],C=M.start,k=M.count;for(let z=C,G=C+k;z<G;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),u=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?u=c[_]*o.data.stride+o.offset:u=c[_]*h;for(let f=0;f<h;f++)p[g++]=l[u++]}return new ne(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new ce,ns=new zr,wa=new mi,xu=new D,Ta=new D,Aa=new D,Ea=new D,bc=new D,Ca=new D,_u=new D,Ra=new D,ge=class extends Sn{constructor(t=new Se,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(bc.fromBufferAttribute(d,t),a?Ca.addScaledVector(bc,h):Ca.addScaledVector(bc.sub(e),h))}e.add(Ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(wa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(wa,xu)===null||ns.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=a[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,R=v;x<R;x+=3){let T=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);s=Ia(this,f,t,n,l,h,d,T,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){let y=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=Ia(this,a,t,n,l,h,d,y,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=a[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,R=v;x<R;x+=3){let T=x,E=x+1,P=x+2;s=Ia(this,f,t,n,l,h,d,T,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){let y=m,v=m+1,x=m+2;s=Ia(this,a,t,n,l,h,d,y,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ap(i,t,e,n,s,r,a,o){let c;if(t.side===qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Jn,o),c===null)return null;Ra.copy(o),Ra.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ra);return l<e.near||l>e.far?null:{distance:l,point:Ra.clone(),object:i}}function Ia(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ta),i.getVertexPosition(c,Aa),i.getVertexPosition(l,Ea);let h=ap(i,t,e,n,Ta,Aa,Ea,_u);if(h){let d=new D;cs.getBarycoord(_u,Ta,Aa,Ea,d),s&&(h.uv=cs.getInterpolatedAttribute(s,o,c,l,d,new ft)),r&&(h.uv1=cs.getInterpolatedAttribute(r,o,c,l,d,new ft)),a&&(h.normal=cs.getInterpolatedAttribute(a,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new D,materialIndex:0};cs.getNormal(Ta,Aa,Ea,p.normal),h.face=p,h.barycoord=d}return h}var gi=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],p=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function g(_,m,f,y,v,x,R,T,E,P,S){let M=x/E,C=R/P,k=x/2,z=R/2,G=T/2,Z=E+1,H=P+1,st=0,L=0,N=new D;for(let j=0;j<H;j++){let mt=j*C-z;for(let Ut=0;Ut<Z;Ut++){let Jt=Ut*M-k;N[_]=Jt*y,N[m]=mt*v,N[f]=G,l.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[f]=T>0?1:-1,h.push(N.x,N.y,N.z),d.push(Ut/E),d.push(1-j/P),st+=1}}for(let j=0;j<P;j++)for(let mt=0;mt<E;mt++){let Ut=p+mt+Z*j,Jt=p+mt+Z*(j+1),q=p+(mt+1)+Z*(j+1),rt=p+(mt+1)+Z*j;c.push(Ut,Jt,rt),c.push(Jt,q,rt),L+=6}o.addGroup(u,L,S),u+=L,p+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var cp={clone:rr,merge:cn},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},io=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new D,vu=new ft,yu=new ft,Ke=class extends io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Ws=1,wl=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let c=new Ke(Hs,Ws,t,e);c.layers=this.layers,this.add(c);let l=new Ke(Hs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},so=class extends mn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Oi});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Cn),new wl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sc=new D,up=new D,fp=new Qt,li=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new mi,Pa=new D,ro=class{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],p=s[7],u=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,p-l,m-u,x-f).normalize(),n[1].setComponents(c+r,p+l,m+u,x+f).normalize(),n[2].setComponents(c+a,p+h,m+g,x+y).normalize(),n[3].setComponents(c-a,p-h,m-g,x-y).normalize(),n[4].setComponents(c-o,p-d,m-_,x-v).normalize(),e===hi)n[5].setComponents(c+o,p+d,m+_,x+v).normalize();else if(e===Ja)n[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){let g=d[p],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){let _=d[u];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Gi=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,p=e/c,u=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let y=f*p-a;for(let v=0;v<l;v++){let x=v*d-r;g.push(x,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let v=y+l*f,x=y+l*(f+1),R=y+1+l*(f+1),T=y+1+l*f;u.push(v,x,T),u.push(x,R,T)}this.setIndex(u),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,k0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:yp,aomap_pars_fragment:Mp,batching_pars_vertex:bp,batching_vertex:Sp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Ep,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Fp,common:Op,cube_uv_reflection_fragment:zp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Hp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:$p,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:am,envmap_vertex:Jp,fog_vertex:Kp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:om,lights_toon_pars_fragment:cm,lights_phong_fragment:lm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Em,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Im,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Hm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:c0,uv_pars_fragment:l0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:y0,distanceRGBA_vert:M0,distanceRGBA_frag:b0,equirect_vert:S0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:E0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:z0,meshtoon_vert:B0,meshtoon_frag:k0,points_vert:V0,points_frag:G0,shadow_vert:H0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},gt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},$n={basic:{uniforms:cn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:cn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:cn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:cn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:cn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:cn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:cn([gt.points,gt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:cn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:cn([gt.common,gt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:cn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:cn([gt.sprite,gt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:cn([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:cn([gt.lights,gt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};$n.physical={uniforms:cn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var La={r:0,b:0,g:0},ss=new hn,Y0=new ce;function $0(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,d=null,p=0,u=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=g(y);x===null?f(o,c):x&&x.isColor&&(f(x,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===So)?(h===void 0&&(h=new ge(new gi(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:rr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(v.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(ss)),h.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,(d!==x||p!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,p=x.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ge(new Gi(2,2),new Ne({name:"BackgroundMaterial",uniforms:rr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||p!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,p=x.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(La,yf(i)),n.buffers.color.setClear(La.r,La.g,La.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(o,c)},render:_,addToRenderList:m}}function Z0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(M,C,k,z,G){let Z=!1,H=d(z,k,C);r!==H&&(r=H,l(r.object)),Z=u(M,z,k,G),Z&&g(M,z,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(M,C,k,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,k){let z=k.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Z=G[C.id];Z===void 0&&(Z={},G[C.id]=Z);let H=Z[z];return H===void 0&&(H=p(c()),Z[z]=H),H}function p(M){let C=[],k=[],z=[];for(let G=0;G<e;G++)C[G]=0,k[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:z,object:M,attributes:{},index:null}}function u(M,C,k,z){let G=r.attributes,Z=C.attributes,H=0,st=k.getAttributes();for(let L in st)if(st[L].location>=0){let j=G[L],mt=Z[L];if(mt===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),j===void 0||j.attribute!==mt||mt&&j.data!==mt.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function g(M,C,k,z){let G={},Z=C.attributes,H=0,st=k.getAttributes();for(let L in st)if(st[L].location>=0){let j=Z[L];j===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let mt={};mt.attribute=j,j&&j.data&&(mt.data=j.data),G[L]=mt,H++}r.attributes=G,r.attributesNum=H,r.index=z}function _(){let M=r.newAttributes;for(let C=0,k=M.length;C<k;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){let k=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;k[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),G[M]!==C&&(i.vertexAttribDivisor(M,C),G[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let k=0,z=C.length;k<z;k++)C[k]!==M[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function v(M,C,k,z,G,Z,H){H===!0?i.vertexAttribIPointer(M,C,k,G,Z):i.vertexAttribPointer(M,C,k,z,G,Z)}function x(M,C,k,z){_();let G=z.attributes,Z=k.getAttributes(),H=C.defaultAttributeValues;for(let st in Z){let L=Z[st];if(L.location>=0){let N=G[st];if(N===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){let j=N.normalized,mt=N.itemSize,Ut=t.get(N);if(Ut===void 0)continue;let Jt=Ut.buffer,q=Ut.type,rt=Ut.bytesPerElement,xt=q===i.INT||q===i.UNSIGNED_INT||N.gpuType===rh;if(N.isInterleavedBufferAttribute){let ct=N.data,Lt=ct.stride,Vt=N.offset;if(ct.isInstancedInterleavedBuffer){for(let kt=0;kt<L.locationSize;kt++)f(L.location+kt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let kt=0;kt<L.locationSize;kt++)m(L.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let kt=0;kt<L.locationSize;kt++)v(L.location+kt,mt/L.locationSize,q,j,Lt*rt,(Vt+mt/L.locationSize*kt)*rt,xt)}else{if(N.isInstancedBufferAttribute){for(let ct=0;ct<L.locationSize;ct++)f(L.location+ct,N.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ct=0;ct<L.locationSize;ct++)m(L.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let ct=0;ct<L.locationSize;ct++)v(L.location+ct,mt/L.locationSize,q,j,mt*rt,mt/L.locationSize*ct*rt,xt)}}else if(H!==void 0){let j=H[st];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(L.location,j);break;case 3:i.vertexAttrib3fv(L.location,j);break;case 4:i.vertexAttrib4fv(L.location,j);break;default:i.vertexAttrib1fv(L.location,j)}}}}y()}function R(){P();for(let M in n){let C=n[M];for(let k in C){let z=C[k];for(let G in z)h(z[G].object),delete z[G];delete C[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let k in C){let z=C[k];for(let G in z)h(z[G].object),delete z[G];delete C[k]}delete n[M.id]}function E(M){for(let C in n){let k=n[C];if(k[M.id]===void 0)continue;let z=k[M.id];for(let G in z)h(z[G].object),delete z[G];delete k[M.id]}}function P(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function J0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,p){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function K0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!P)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function j0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new li,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,x=f.clippingState||null;c.value=x,x=h(g,p,v,u);for(let R=0;R!==v;++R)x[R]=e[R];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=u+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=u;v!==_;++v,x+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Q0(i){let t=new WeakMap;function e(a,o){return o===Hc?a.mapping=er:o===Wc&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hc||o===Wc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Tl(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Al=class extends io{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ys=4,Mu=[.125,.215,.35,.446,.526,.582],ls=20,wc=new Al,bu=new Bt,Tc=null,Ac=0,Ec=0,Cc=!1,as=(1+Math.sqrt(5))/2,Xs=1/as,Su=[new D(-as,Xs,0),new D(as,Xs,0),new D(-Xs,0,as),new D(Xs,0,as),new D(0,as,-Xs),new D(0,as,Xs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tc,Ac,Ec),this._renderer.xr.enabled=Cc,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Ec=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Yr,format:Bn,colorSpace:lr,depthBuffer:!1},s=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=eg(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,wc)}_sceneToCubeUV(t,e,n,s){let o=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(bu),h.toneMapping=zi,h.autoClear=!1;let u=new Vi({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ge(new gi,u),_=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,_=!0):(u.color.copy(bu),_=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):y===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;Da(s,y*v,f>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Da(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,wc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Su[(s-r-1)%Su.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ge(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ls-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ls;m>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let f=[],y=0;for(let E=0;E<ls;++E){let P=E/_,S=Math.exp(-P*P/2);f.push(S),E===0?y+=S:E<m&&(y+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;let x=this._sizeLods[s],R=3*x*(s>v-Ys?s-v+Ys:0),T=4*(this._cubeSize-x);Da(e,R,T,3*x,2*x),c.setRenderTarget(e),c.render(d,wc)}};function tg(i){let t=[],e=[],n=[],s=i,r=i-Ys+1+Mu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ys?c=Mu[a-i+Ys-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*u),v=new Float32Array(m*g*u),x=new Float32Array(f*g*u);for(let T=0;T<u;T++){let E=T%3*2/3-1,P=T>2?0:-1,S=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(S,_*g*T),v.set(p,m*g*T);let M=[T,T,T,T,T,T];x.set(M,f*g*T)}let R=new Se;R.setAttribute("position",new ne(y,_)),R.setAttribute("uv",new ne(v,m)),R.setAttribute("faceIndex",new ne(x,f)),t.push(R),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(i,t,e){let n=new di(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function eg(i,t,e){let n=new Float32Array(ls),s=new D(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Tu(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Au(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function ng(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Hc||c===Wc,h=c===er||c===nr;if(l||h){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new ao(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new ao(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let _=p.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let _=u[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(d){let p=[],u=d.index,g=d.attributes.position,_=0;if(u!==null){let y=u.array;_=u.version;for(let v=0,x=y.length;v<x;v+=3){let R=y[v+0],T=y[v+1],E=y[v+2];p.push(R,T,T,E,E,R)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let R=v+0,T=v+1,E=v+2;p.push(R,T,T,E,E,R)}}else return;let m=new(_f(p)?no:eo)(p,1);m.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let p=r.get(d);if(p){let u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function rg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];e.update(m,n,1)}function d(p,u,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/a,u[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=u[y]*_[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*R*4*d),E=new Qa(T,x,R,d);E.type=Zn,E.needsUpdate=!0;let P=v*4;for(let M=0;M<d;M++){let C=m[M],k=f[M],z=y[M],G=x*R*4*M;for(let Z=0;Z<C.count;Z++){let H=Z*P;u===!0&&(s.fromBufferAttribute(C,Z),T[G+H+0]=s.x,T[G+H+1]=s.y,T[G+H+2]=s.z,T[G+H+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),T[G+H+4]=s.x,T[G+H+5]=s.y,T[G+H+6]=s.z,T[G+H+7]=0),_===!0&&(s.fromBufferAttribute(z,Z),T[G+H+8]=s.x,T[G+H+9]=s.y,T[G+H+10]=s.z,T[G+H+11]=z.itemSize===4?s.w:1)}}p={count:d,texture:E,size:new ft(x,R)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function cg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var oo=class extends mn{constructor(t,e,n,s,r,a,o,c,l,h=Js){if(h!==Js&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Js&&(n=fs),n===void 0&&h===sr&&(n=ir),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bf=new mn,Eu=new oo(1,1),Sf=new Qa,wf=new Sl,Tf=new so,Cu=[],Ru=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),Ge(e,n)}}function pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Pu.set(n),i.uniformMatrix3fv(this.addr,!1,Pu),Ge(e,n)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Ge(e,n)}}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=gf,r=Eu):r=bf,e.setTexture2D(t||r,s)}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wf,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tf,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sf,s)}function Cg(i){switch(i){case 5126:return lg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Eg}}function Rg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Pg(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Lg(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Dg(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ug(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ng(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fg(i,t){i.uniform1iv(this.addr,t)}function Og(i,t){i.uniform2iv(this.addr,t)}function zg(i,t){i.uniform3iv(this.addr,t)}function Bg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function Vg(i,t){i.uniform2uiv(this.addr,t)}function Gg(i,t){i.uniform3uiv(this.addr,t)}function Hg(i,t){i.uniform4uiv(this.addr,t)}function Wg(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bf,r[a])}function Xg(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wf,r[a])}function qg(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Tf,r[a])}function Yg(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sf,r[a])}function $g(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return zg;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return Vg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}},Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function Zg(i,t,e){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),a=Rc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Du(e,l===void 0?new El(o,i,t):new Cl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Rl(o),Du(e,d)),e=d}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jg=37297,Kg=0;function jg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nu=new Qt;function Qg(i){ae._getMatrix(Nu,ae.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+jg(i.getShaderSource(t),a)}else return s}function t1(i,t){let e=Qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e1(i,t){let e;switch(t){case Td:e="Linear";break;case Ad:e="Reinhard";break;case Ed:e="Cineon";break;case Cd:e="ACESFilmic";break;case Id:e="AgX";break;case Pd:e="Neutral";break;case Rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ua=new D;function n1(){ae.getLuminanceCoefficients(Ua);let i=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function s1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function Ou(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(a1,c1)}var o1=new Map;function c1(i,t){let e=ee[t];if(e===void 0){let n=o1.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(l1,h1)}function h1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function f1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(t="ENVMAP_MODE_REFRACTION"),t}function p1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rf:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function m1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=u1(e),l=f1(e),h=d1(e),d=p1(e),p=m1(e),u=i1(e),g=s1(r),_=s.createProgram(),m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),f.length>0&&(f+=`
`)):(m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),f=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ee.tonemapping_pars_fragment:"",e.toneMapping!==zi?e1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Il(a),a=Ou(a,e),a=zu(a,e),o=Il(o),o=Ou(o,e),o=zu(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+a,x=y+f+o,R=Uu(s,s.VERTEX_SHADER,v),T=Uu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(R).trim(),G=s.getShaderInfoLog(T).trim(),Z=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let st=Fu(s,R,"vertex"),L=Fu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+st+`
`+L)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||G==="")&&(H=!1);H&&(C.diagnostics={runnable:Z,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(R),s.deleteShader(T),P=new js(s,_),S=r1(s,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Jg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var x1=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ll(t),e.set(t,n)),n}},Ll=class{constructor(t){this.id=x1++,this.code=t,this.usedTimes=0}};function _1(i,t,e,n,s,r,a){let o=new to,c=new Pl,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,k,z){let G=k.fog,Z=z.geometry,H=S.isMeshStandardMaterial?k.environment:null,st=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),L=st&&st.mapping===So?st.image.height:null,N=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let j=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mt=j!==void 0?j.length:0,Ut=0;Z.morphAttributes.position!==void 0&&(Ut=1),Z.morphAttributes.normal!==void 0&&(Ut=2),Z.morphAttributes.color!==void 0&&(Ut=3);let Jt,q,rt,xt;if(N){let pe=$n[N];Jt=pe.vertexShader,q=pe.fragmentShader}else Jt=S.vertexShader,q=S.fragmentShader,c.update(S),rt=c.getVertexShaderID(S),xt=c.getFragmentShaderID(S);let ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Vt=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,Yt=!!S.map,tt=!!S.matcap,lt=!!st,I=!!S.aoMap,Pt=!!S.lightMap,at=!!S.bumpMap,St=!!S.normalMap,dt=!!S.displacementMap,Wt=!!S.emissiveMap,Tt=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,B=S.clearcoat>0,J=S.dispersion>0,it=S.iridescence>0,K=S.sheen>0,Dt=S.transmission>0,_t=b&&!!S.anisotropyMap,At=B&&!!S.clearcoatMap,se=B&&!!S.clearcoatNormalMap,ot=B&&!!S.clearcoatRoughnessMap,Rt=it&&!!S.iridescenceMap,Xt=it&&!!S.iridescenceThicknessMap,$t=K&&!!S.sheenColorMap,It=K&&!!S.sheenRoughnessMap,re=!!S.specularMap,te=!!S.specularColorMap,Me=!!S.specularIntensityMap,U=Dt&&!!S.transmissionMap,vt=Dt&&!!S.thicknessMap,Y=!!S.gradientMap,nt=!!S.alphaMap,bt=S.alphaTest>0,yt=!!S.alphaHash,Kt=!!S.extensions,De=zi;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(De=i.toneMapping);let nn={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:q,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&z.instanceColor!==null,instancingMorph:Vt&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:lr,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:tt,envMap:lt,envMapMode:lt&&st.mapping,envMapCubeUVHeight:L,aoMap:I,lightMap:Pt,bumpMap:at,normalMap:St,displacementMap:p&&dt,emissiveMap:Wt,normalMapObjectSpace:St&&S.normalMapType===Fd,normalMapTangentSpace:St&&S.normalMapType===Nd,metalnessMap:Tt,roughnessMap:A,anisotropy:b,anisotropyMap:_t,clearcoat:B,clearcoatMap:At,clearcoatNormalMap:se,clearcoatRoughnessMap:ot,dispersion:J,iridescence:it,iridescenceMap:Rt,iridescenceThicknessMap:Xt,sheen:K,sheenColorMap:$t,sheenRoughnessMap:It,specularMap:re,specularColorMap:te,specularIntensityMap:Me,transmission:Dt,transmissionMap:U,thicknessMap:vt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Zs&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:yt,combine:S.combine,mapUv:Yt&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Pt&&_(S.lightMap.channel),bumpMapUv:at&&_(S.bumpMap.channel),normalMapUv:St&&_(S.normalMap.channel),displacementMapUv:dt&&_(S.displacementMap.channel),emissiveMapUv:Wt&&_(S.emissiveMap.channel),metalnessMapUv:Tt&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:_t&&_(S.anisotropyMap.channel),clearcoatMapUv:At&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(S.sheenRoughnessMap.channel),specularMapUv:re&&_(S.specularMap.channel),specularColorMapUv:te&&_(S.specularColorMap.channel),specularIntensityMapUv:Me&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:vt&&_(S.thicknessMap.channel),alphaMapUv:nt&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(St||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Yt||nt),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===me,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&S.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nn.vertexUv1s=l.has(1),nn.vertexUv2s=l.has(2),nn.vertexUv3s=l.has(3),l.clear(),nn}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let M=g[S.type],C;if(M){let k=$n[M];C=cp.clone(k.uniforms)}else C=S.uniforms;return C}function R(S,M){let C;for(let k=0,z=h.length;k<z;k++){let G=h[k];if(G.cacheKey===M){C=G,++C.usedTimes;break}}return C===void 0&&(C=new g1(i,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:P}}function v1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,u,g,_,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function o(d,p,u,g,_,m){let f=a(d,p,u,g,_,m);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function c(d,p,u,g,_,m){let f=a(d,p,u,g,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||y1),n.length>1&&n.sort(p||Vu),s.length>1&&s.sort(p||Vu)}function h(){for(let d=t,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function M1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gu,i.set(n,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w1=0;function T1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A1(i){let t=new b1,e=S1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ce,a=new ce;function o(l){let h=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,_=0,m=0,f=0,y=0,v=0,x=0,R=0,T=0,E=0;l.sort(T1);for(let S=0,M=l.length;S<M;S++){let C=l[S],k=C.color,z=C.intensity,G=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*z,d+=k.g*z,p+=k.b*z;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],z);E++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let st=C.shadow,L=e.get(C);L.shadowIntensity=st.intensity,L.shadowBias=st.bias,L.shadowNormalBias=st.normalBias,L.shadowRadius=st.radius,L.shadowMapSize=st.mapSize,n.directionalShadow[u]=L,n.directionalShadowMap[u]=Z,n.directionalShadowMatrix[u]=C.shadow.matrix,y++}n.directional[u]=H,u++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(k).multiplyScalar(z),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;let st=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,st.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=st.matrix,C.castShadow){let L=e.get(C);L.shadowIntensity=st.intensity,L.shadowBias=st.bias,L.shadowNormalBias=st.normalBias,L.shadowRadius=st.radius,L.shadowMapSize=st.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=Z,x++}_++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(k).multiplyScalar(z),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let st=C.shadow,L=e.get(C);L.shadowIntensity=st.intensity,L.shadowBias=st.bias,L.shadowNormalBias=st.normalBias,L.shadowRadius=st.radius,L.shadowMapSize=st.mapSize,L.shadowCameraNear=st.camera.near,L.shadowCameraFar=st.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(z),H.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let P=n.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,P.directionalLength=u,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=E,n.version=w1++)}function c(l,h){let d=0,p=0,u=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let v=l[f];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Hu(i){let t=new A1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function E1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hu(i),t.set(s,[o])):r>=a.length?(o=new Hu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dl=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`;function I1(i,t,e){let n=new ro,s=new ft,r=new ft,a=new Ue,o=new Dl({depthPacking:Ud}),c=new Ul,l={},h=e.maxTextureSize,d={[Jn]:qe,[qe]:Jn,[ln]:ln},p=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:C1,fragmentShader:R1}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ge(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sf;let f=this.type;this.render=function(T,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=f!==ci&&this.type===ci,G=f===ci&&this.type!==ci;for(let Z=0,H=T.length;Z<H;Z++){let st=T[Z],L=st.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let N=L.getFrameExtents();if(s.multiply(N),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,L.mapSize.y=r.y)),L.map===null||z===!0||G===!0){let mt=this.type!==ci?{minFilter:bn,magFilter:bn}:{};L.map!==null&&L.map.dispose(),L.map=new di(s.x,s.y,mt),L.map.texture.name=st.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let j=L.getViewportCount();for(let mt=0;mt<j;mt++){let Ut=L.getViewport(mt);a.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),k.viewport(a),L.updateMatrices(st,mt),n=L.getFrustum(),x(E,P,L.camera,st,this.type)}L.isPointLightShadow!==!0&&this.type===ci&&y(L,P),L.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function y(T,E){let P=t.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new di(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,P,p,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,P,u,_,null)}function v(T,E,P,S){let M=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let k=M.uuid,z=E.uuid,G=l[k];G===void 0&&(G={},l[k]=G);let Z=G[z];Z===void 0&&(Z=M.clone(),G[z]=Z,E.addEventListener("dispose",R)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,S===ci?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=P}return M}function x(T,E,P,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ci)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let z=t.update(T),G=T.material;if(Array.isArray(G)){let Z=z.groups;for(let H=0,st=Z.length;H<st;H++){let L=Z[H],N=G[L.materialIndex];if(N&&N.visible){let j=v(T,N,S,M);T.onBeforeShadow(i,T,E,P,z,j,L),i.renderBufferDirect(P,null,z,j,T,L),T.onAfterShadow(i,T,E,P,z,j,L)}}}else if(G.visible){let Z=v(T,G,S,M);T.onBeforeShadow(i,T,E,P,z,Z,null),i.renderBufferDirect(P,null,z,Z,T,null),T.onAfterShadow(i,T,E,P,z,Z,null)}}let k=T.children;for(let z=0,G=k.length;z<G;z++)x(k[z],E,P,S,M)}function R(T){T.target.removeEventListener("dispose",R);for(let P in l){let S=l[P],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var P1={[Fc]:Oc,[zc]:Vc,[Bc]:Gc,[tr]:kc,[Oc]:Fc,[Vc]:zc,[Gc]:Bc,[kc]:tr};function L1(i,t){function e(){let U=!1,vt=new Ue,Y=null,nt=new Ue(0,0,0,0);return{setMask:function(bt){Y!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),Y=bt)},setLocked:function(bt){U=bt},setClear:function(bt,yt,Kt,De,nn){nn===!0&&(bt*=De,yt*=De,Kt*=De),vt.set(bt,yt,Kt,De),nt.equals(vt)===!1&&(i.clearColor(bt,yt,Kt,De),nt.copy(vt))},reset:function(){U=!1,Y=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,vt=!1,Y=null,nt=null,bt=null;return{setReversed:function(yt){if(vt!==yt){let Kt=t.get("EXT_clip_control");vt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let De=bt;bt=null,this.setClear(De)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(yt){Y!==yt&&!U&&(i.depthMask(yt),Y=yt)},setFunc:function(yt){if(vt&&(yt=P1[yt]),nt!==yt){switch(yt){case Fc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){U=yt},setClear:function(yt){bt!==yt&&(vt&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){U=!1,Y=null,nt=null,bt=null,vt=!1}}}function s(){let U=!1,vt=null,Y=null,nt=null,bt=null,yt=null,Kt=null,De=null,nn=null;return{setTest:function(pe){U||(pe?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(pe){vt!==pe&&!U&&(i.stencilMask(pe),vt=pe)},setFunc:function(pe,Un,ei){(Y!==pe||nt!==Un||bt!==ei)&&(i.stencilFunc(pe,Un,ei),Y=pe,nt=Un,bt=ei)},setOp:function(pe,Un,ei){(yt!==pe||Kt!==Un||De!==ei)&&(i.stencilOp(pe,Un,ei),yt=pe,Kt=Un,De=ei)},setLocked:function(pe){U=pe},setClear:function(pe){nn!==pe&&(i.clearStencil(pe),nn=pe)},reset:function(){U=!1,vt=null,Y=null,nt=null,bt=null,yt=null,Kt=null,De=null,nn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,y=null,v=null,x=null,R=null,T=null,E=new Bt(0,0,0),P=0,S=!1,M=null,C=null,k=null,z=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,st=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(L)[1]),H=st>=1):L.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),H=st>=2);let N=null,j={},mt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Jt=new Ue().fromArray(mt),q=new Ue().fromArray(Ut);function rt(U,vt,Y,nt){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(U,yt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<Y;Kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(vt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let xt={};xt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(tr),at(!1),St(qh),ct(i.CULL_FACE),I(Oi);function ct(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Vt(U,vt){return d[U]!==vt?(i.bindFramebuffer(U,vt),d[U]=vt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=vt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function kt(U,vt){let Y=u,nt=!1;if(U){Y=p.get(vt),Y===void 0&&(Y=[],p.set(vt,Y));let bt=U.textures;if(Y.length!==bt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Kt=bt.length;yt<Kt;yt++)Y[yt]=i.COLOR_ATTACHMENT0+yt;Y.length=bt.length,nt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Y)}function Yt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let tt={[os]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};tt[cd]=i.MIN,tt[ld]=i.MAX;let lt={[hd]:i.ZERO,[ud]:i.ONE,[fd]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,vt,Y,nt,bt,yt,Kt,De,nn,pe){if(U===Oi){_===!0&&(Lt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),U!==rd){if(U!==m||pe!==S){if((f!==os||x!==os)&&(i.blendEquation(i.FUNC_ADD),f=os,x=os),pe)switch(U){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,v=null,R=null,T=null,E.set(0,0,0),P=0,m=U,S=pe}return}bt=bt||vt,yt=yt||Y,Kt=Kt||nt,(vt!==f||bt!==x)&&(i.blendEquationSeparate(tt[vt],tt[bt]),f=vt,x=bt),(Y!==y||nt!==v||yt!==R||Kt!==T)&&(i.blendFuncSeparate(lt[Y],lt[nt],lt[yt],lt[Kt]),y=Y,v=nt,R=yt,T=Kt),(De.equals(E)===!1||nn!==P)&&(i.blendColor(De.r,De.g,De.b,nn),E.copy(De),P=nn),m=U,S=!1}function Pt(U,vt){U.side===ln?Lt(i.CULL_FACE):ct(i.CULL_FACE);let Y=U.side===qe;vt&&(Y=!Y),at(Y),U.blending===Zs&&U.transparent===!1?I(Oi):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;o.setTest(nt),nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function St(U){U!==nd?(ct(i.CULL_FACE),U!==C&&(U===qh?i.cullFace(i.BACK):U===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),C=U}function dt(U){U!==k&&(H&&i.lineWidth(U),k=U)}function Wt(U,vt,Y){U?(ct(i.POLYGON_OFFSET_FILL),(z!==vt||G!==Y)&&(i.polygonOffset(vt,Y),z=vt,G=Y)):Lt(i.POLYGON_OFFSET_FILL)}function Tt(U){U?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+Z-1),N!==U&&(i.activeTexture(U),N=U)}function b(U,vt,Y){Y===void 0&&(N===null?Y=i.TEXTURE0+Z-1:Y=N);let nt=j[Y];nt===void 0&&(nt={type:void 0,texture:void 0},j[Y]=nt),(nt.type!==U||nt.texture!==vt)&&(N!==Y&&(i.activeTexture(Y),N=Y),i.bindTexture(U,vt||xt[U]),nt.type=U,nt.texture=vt)}function B(){let U=j[N];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(U){Jt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function It(U){q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function re(U,vt){let Y=l.get(vt);Y===void 0&&(Y=new WeakMap,l.set(vt,Y));let nt=Y.get(U);nt===void 0&&(nt=i.getUniformBlockIndex(vt,U.name),Y.set(U,nt))}function te(U,vt){let nt=l.get(vt).get(U);c.get(vt)!==nt&&(i.uniformBlockBinding(vt,nt,U.__bindingPointIndex),c.set(vt,nt))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,j={},d={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,y=null,v=null,x=null,R=null,T=null,E=new Bt(0,0,0),P=0,S=!1,M=null,C=null,k=null,z=null,G=null,Jt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Lt,bindFramebuffer:Vt,drawBuffers:kt,useProgram:Yt,setBlending:I,setMaterial:Pt,setFlipSided:at,setCullFace:St,setLineWidth:dt,setPolygonOffset:Wt,setScissorTest:Tt,activeTexture:A,bindTexture:b,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:Rt,texImage3D:Xt,updateUBOMapping:re,uniformBlockBinding:te,texStorage2D:se,texStorage3D:ot,texSubImage2D:K,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:At,scissor:$t,viewport:It,reset:Me}}function Wu(i,t,e,n){let s=D1(n);switch(e){case hf:return i*t;case ff:return i*t;case df:return i*t*2;case ch:return i*t/s.components*s.byteLength;case lh:return i*t/s.components*s.byteLength;case pf:return i*t*2/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case uf:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:case Jc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mf:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(i){switch(i){case fi:case of:return{byteLength:1,components:1};case Or:case cf:case Yr:return{byteLength:2,components:1};case ah:case oh:return{byteLength:2,components:4};case fs:case rh:case Zn:return{byteLength:4,components:1};case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function U1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,d,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return u?new OffscreenCanvas(A,b):Ka("canvas")}function _(A,b,B){let J=1,it=Tt(A);if((it.width>B||it.height>B)&&(J=B/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(J*it.width),Dt=Math.floor(J*it.height);d===void 0&&(d=g(K,Dt));let _t=b?g(K,Dt):d;return _t.width=K,_t.height=Dt,_t.getContext("2d").drawImage(A,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Dt+")."),_t}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,b,B,J,it=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),b===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),b===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let Dt=it?wo:ae.getTransfer(J);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Dt===me?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,b){let B;return A?b===null||b===fs||b===ir?B=i.DEPTH24_STENCIL8:b===Zn?B=i.DEPTH32F_STENCIL8:b===Or&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fs||b===ir?B=i.DEPTH_COMPONENT24:b===Zn?B=i.DEPTH_COMPONENT32F:b===Or&&(B=i.DEPTH_COMPONENT16),B}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==bn&&A.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),M(b)}function P(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,J=p.get(B);if(J){let it=J[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(A),Object.keys(J).length===0&&p.delete(B)}n.remove(A)}function S(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let B=A.source,J=p.get(B);delete J[b.__cacheKey],a.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let it=0;it<b.__webglFramebuffer[J].length;it++)i.deleteFramebuffer(b.__webglFramebuffer[J][it]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let J=0,it=B.length;J<it;J++){let K=n.get(B[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(A)}let C=0;function k(){C=0}function z(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Z(A,b){let B=n.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,A,b);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function H(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function st(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function L(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){rt(B,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let N={[Xc]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},j={[bn]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},mt={[Od]:i.NEVER,[Hd]:i.ALWAYS,[zd]:i.LESS,[gf]:i.LEQUAL,[Bd]:i.EQUAL,[Gd]:i.GEQUAL,[kd]:i.GREATER,[Vd]:i.NOTEQUAL};function Ut(A,b){if(b.type===Zn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===tc||b.magFilter===pa||b.magFilter===us||b.minFilter===Cn||b.minFilter===tc||b.minFilter===pa||b.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,N[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,N[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,N[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,j[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bn||b.minFilter!==pa&&b.minFilter!==us||b.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let J=b.source,it=p.get(J);it===void 0&&(it={},p.set(J,it));let K=G(b);if(K!==A.__cacheKey){it[K]===void 0&&(it[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),it[K].usedTimes++;let Dt=it[A.__cacheKey];Dt!==void 0&&(it[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(b)),A.__cacheKey=K,A.__webglTexture=it[K].texture}return B}function q(A,b,B){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let it=Jt(A,b),K=b.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+B);let Dt=n.get(K);if(K.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+B);let _t=ae.getPrimaries(ae.workingColorSpace),At=b.colorSpace===Fi?null:ae.getPrimaries(b.colorSpace),se=b.colorSpace===Fi||_t===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ot=_(b.image,!1,s.maxTextureSize);ot=Wt(b,ot);let Rt=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),$t=v(b.internalFormat,Rt,Xt,b.colorSpace,b.isVideoTexture);Ut(J,b);let It,re=b.mipmaps,te=b.isVideoTexture!==!0,Me=Dt.__version===void 0||it===!0,U=K.dataReady,vt=R(b,ot);if(b.isDepthTexture)$t=x(b.format===sr,b.type),Me&&(te?e.texStorage2D(i.TEXTURE_2D,1,$t,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,$t,ot.width,ot.height,0,Rt,Xt,null));else if(b.isDataTexture)if(re.length>0){te&&Me&&e.texStorage2D(i.TEXTURE_2D,vt,$t,re[0].width,re[0].height);for(let Y=0,nt=re.length;Y<nt;Y++)It=re[Y],te?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,It.width,It.height,Rt,Xt,It.data):e.texImage2D(i.TEXTURE_2D,Y,$t,It.width,It.height,0,Rt,Xt,It.data);b.generateMipmaps=!1}else te?(Me&&e.texStorage2D(i.TEXTURE_2D,vt,$t,ot.width,ot.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Rt,Xt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,$t,ot.width,ot.height,0,Rt,Xt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,$t,re[0].width,re[0].height,ot.depth);for(let Y=0,nt=re.length;Y<nt;Y++)if(It=re[Y],b.format!==Bn)if(Rt!==null)if(te){if(U)if(b.layerUpdates.size>0){let bt=Wu(It.width,It.height,b.format,b.type);for(let yt of b.layerUpdates){let Kt=It.data.subarray(yt*bt/It.data.BYTES_PER_ELEMENT,(yt+1)*bt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,yt,It.width,It.height,1,Rt,Kt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,It.width,It.height,ot.depth,Rt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,$t,It.width,It.height,ot.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,It.width,It.height,ot.depth,Rt,Xt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,$t,It.width,It.height,ot.depth,0,Rt,Xt,It.data)}else{te&&Me&&e.texStorage2D(i.TEXTURE_2D,vt,$t,re[0].width,re[0].height);for(let Y=0,nt=re.length;Y<nt;Y++)It=re[Y],b.format!==Bn?Rt!==null?te?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,$t,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,It.width,It.height,Rt,Xt,It.data):e.texImage2D(i.TEXTURE_2D,Y,$t,It.width,It.height,0,Rt,Xt,It.data)}else if(b.isDataArrayTexture)if(te){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,$t,ot.width,ot.height,ot.depth),U)if(b.layerUpdates.size>0){let Y=Wu(ot.width,ot.height,b.format,b.type);for(let nt of b.layerUpdates){let bt=ot.data.subarray(nt*Y/ot.data.BYTES_PER_ELEMENT,(nt+1)*Y/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,Rt,Xt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Rt,Xt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,ot.width,ot.height,ot.depth,0,Rt,Xt,ot.data);else if(b.isData3DTexture)te?(Me&&e.texStorage3D(i.TEXTURE_3D,vt,$t,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Rt,Xt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,$t,ot.width,ot.height,ot.depth,0,Rt,Xt,ot.data);else if(b.isFramebufferTexture){if(Me)if(te)e.texStorage2D(i.TEXTURE_2D,vt,$t,ot.width,ot.height);else{let Y=ot.width,nt=ot.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,$t,Y,nt,0,Rt,Xt,null),Y>>=1,nt>>=1}}else if(re.length>0){if(te&&Me){let Y=Tt(re[0]);e.texStorage2D(i.TEXTURE_2D,vt,$t,Y.width,Y.height)}for(let Y=0,nt=re.length;Y<nt;Y++)It=re[Y],te?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Rt,Xt,It):e.texImage2D(i.TEXTURE_2D,Y,$t,Rt,Xt,It);b.generateMipmaps=!1}else if(te){if(Me){let Y=Tt(ot);e.texStorage2D(i.TEXTURE_2D,vt,$t,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Xt,ot)}else e.texImage2D(i.TEXTURE_2D,0,$t,Rt,Xt,ot);m(b)&&f(J),Dt.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function rt(A,b,B){if(b.image.length!==6)return;let J=Jt(A,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let K=n.get(it);if(it.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+B);let Dt=ae.getPrimaries(ae.workingColorSpace),_t=b.colorSpace===Fi?null:ae.getPrimaries(b.colorSpace),At=b.colorSpace===Fi||Dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let se=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let nt=0;nt<6;nt++)!se&&!ot?Rt[nt]=_(b.image[nt],!0,s.maxCubemapSize):Rt[nt]=ot?b.image[nt].image:b.image[nt],Rt[nt]=Wt(b,Rt[nt]);let Xt=Rt[0],$t=r.convert(b.format,b.colorSpace),It=r.convert(b.type),re=v(b.internalFormat,$t,It,b.colorSpace),te=b.isVideoTexture!==!0,Me=K.__version===void 0||J===!0,U=it.dataReady,vt=R(b,Xt);Ut(i.TEXTURE_CUBE_MAP,b);let Y;if(se){te&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,re,Xt.width,Xt.height);for(let nt=0;nt<6;nt++){Y=Rt[nt].mipmaps;for(let bt=0;bt<Y.length;bt++){let yt=Y[bt];b.format!==Bn?$t!==null?te?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,yt.width,yt.height,$t,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,re,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,yt.width,yt.height,$t,It,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,re,yt.width,yt.height,0,$t,It,yt.data)}}}else{if(Y=b.mipmaps,te&&Me){Y.length>0&&vt++;let nt=Tt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,re,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){te?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Rt[nt].width,Rt[nt].height,$t,It,Rt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,re,Rt[nt].width,Rt[nt].height,0,$t,It,Rt[nt].data);for(let bt=0;bt<Y.length;bt++){let Kt=Y[bt].image[nt].image;te?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Kt.width,Kt.height,$t,It,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,re,Kt.width,Kt.height,0,$t,It,Kt.data)}}else{te?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,$t,It,Rt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,re,$t,It,Rt[nt]);for(let bt=0;bt<Y.length;bt++){let yt=Y[bt];te?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,$t,It,yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,re,$t,It,yt.image[nt])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),K.__version=it.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function xt(A,b,B,J,it,K){let Dt=r.convert(B.format,B.colorSpace),_t=r.convert(B.type),At=v(B.internalFormat,Dt,_t,B.colorSpace),se=n.get(b),ot=n.get(B);if(ot.__renderTarget=b,!se.__hasExternalTextures){let Rt=Math.max(1,b.width>>K),Xt=Math.max(1,b.height>>K);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,K,At,Rt,Xt,b.depth,0,Dt,_t,null):e.texImage2D(it,K,At,Rt,Xt,0,Dt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,it,ot.__webglTexture,0,at(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,it,ot.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(A,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let J=b.depthTexture,it=J&&J.isDepthTexture?J.type:null,K=x(b.stencilBuffer,it),Dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=at(b);St(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,K,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,A)}else{let J=b.textures;for(let it=0;it<J.length;it++){let K=J[it],Dt=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),At=v(K.internalFormat,Dt,_t,K.colorSpace),se=at(b);B&&St(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,At,b.width,b.height):St(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);let it=J.__webglTexture,K=at(b);if(b.depthTexture.format===Js)St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===sr)St(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Vt(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Lt(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(b.__webglDepthbuffer[J],A,!1);else{let it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ct(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(A,b,B){let J=n.get(A);b!==void 0&&xt(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Vt(A)}function Yt(A){let b=A.texture,B=n.get(A),J=n.get(b);A.addEventListener("dispose",E);let it=A.textures,K=A.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[_t]=[];for(let At=0;At<b.mipmaps.length;At++)B.__webglFramebuffer[_t][At]=i.createFramebuffer()}else B.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let _t=0;_t<b.mipmaps.length;_t++)B.__webglFramebuffer[_t]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let _t=0,At=it.length;_t<At;_t++){let se=n.get(it[_t]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&St(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let _t=0;_t<it.length;_t++){let At=it[_t];B.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[_t]);let se=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),Rt=v(At.internalFormat,se,ot,At.colorSpace,A.isXRRenderTarget===!0),Xt=at(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Rt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,B.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,b);for(let _t=0;_t<6;_t++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)xt(B.__webglFramebuffer[_t][At],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,At);else xt(B.__webglFramebuffer[_t],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,At=it.length;_t<At;_t++){let se=it[_t],ot=n.get(se);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Ut(i.TEXTURE_2D,se),xt(B.__webglFramebuffer,A,se,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),m(se)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,J.__webglTexture),Ut(_t,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)xt(B.__webglFramebuffer[At],A,b,i.COLOR_ATTACHMENT0,_t,At);else xt(B.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,_t,0);m(b)&&f(_t),e.unbindTexture()}A.depthBuffer&&Vt(A)}function tt(A){let b=A.textures;for(let B=0,J=b.length;B<J;B++){let it=b[B];if(m(it)){let K=y(A),Dt=n.get(it).__webglTexture;e.bindTexture(K,Dt),f(K),e.unbindTexture()}}}let lt=[],I=[];function Pt(A){if(A.samples>0){if(St(A)===!1){let b=A.textures,B=A.width,J=A.height,it=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(A),_t=b.length>1;if(_t)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);let se=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,it,i.NEAREST),c===!0&&(lt.length=0,I.length=0,lt.push(i.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.resolveDepthBuffer===!1&&(lt.push(K),I.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);let se=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function at(A){return Math.min(s.maxSamples,A.samples)}function St(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Wt(A,b){let B=A.colorSpace,J=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==lr&&B!==Fi&&(ae.getTransfer(B)===me?(J!==Bn||it!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Tt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=st,this.setTextureCube=L,this.rebindTextures=kt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function N1(i,t){function e(n,s=Fi){let r,a=ae.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.BYTE;if(n===cf)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Bn)return i.RGBA;if(n===ff)return i.LUMINANCE;if(n===df)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===pf)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===$c||n===Zc||n===Jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===jc)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mf||n===gl||n===xl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},kn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:O1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,g=null,_=new Fl,m=e.getContextAttributes(),f=null,y=null,v=[],x=[],R=new ft,T=null,E=new Ke;E.viewport=new Ue;let P=new Ke;P.viewport=new Ue;let S=[E,P],M=new Nl,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=v[q];return rt===void 0&&(rt=new Dr,v[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=v[q];return rt===void 0&&(rt=new Dr,v[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=v[q];return rt===void 0&&(rt=new Dr,v[q]=rt),rt.getHandSpace()};function z(q){let rt=x.indexOf(q.inputSource);if(rt===-1)return;let xt=v[rt];xt!==void 0&&(xt.update(q.inputSource,q.frame,l||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<v.length;q++){let rt=x[q];rt!==null&&(x[q]=null,v[q].disconnect(rt))}C=null,k=null,_.reset(),t.setRenderTarget(f),u=null,p=null,d=null,s=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new di(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,xt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?sr:Js,xt=m.stencil?ir:fs);let Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new di(p.textureWidth,p.textureHeight,{format:Bn,type:fi,depthTexture:new oo(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(q){for(let rt=0;rt<q.removed.length;rt++){let xt=q.removed[rt],ct=x.indexOf(xt);ct>=0&&(x[ct]=null,v[ct].disconnect(xt))}for(let rt=0;rt<q.added.length;rt++){let xt=q.added[rt],ct=x.indexOf(xt);if(ct===-1){for(let Vt=0;Vt<v.length;Vt++)if(Vt>=x.length){x.push(xt),ct=Vt;break}else if(x[Vt]===null){x[Vt]=xt,ct=Vt;break}if(ct===-1)break}let Lt=v[ct];Lt&&Lt.connect(xt)}}let H=new D,st=new D;function L(q,rt,xt){H.setFromMatrixPosition(rt.matrixWorld),st.setFromMatrixPosition(xt.matrixWorld);let ct=H.distanceTo(st),Lt=rt.projectionMatrix.elements,Vt=xt.projectionMatrix.elements,kt=Lt[14]/(Lt[10]-1),Yt=Lt[14]/(Lt[10]+1),tt=(Lt[9]+1)/Lt[5],lt=(Lt[9]-1)/Lt[5],I=(Lt[8]-1)/Lt[0],Pt=(Vt[8]+1)/Vt[0],at=kt*I,St=kt*Pt,dt=ct/(-I+Pt),Wt=dt*-I;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Wt),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Lt[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Tt=kt+dt,A=Yt+dt,b=at-Wt,B=St+(ct-Wt),J=tt*Yt/A*Tt,it=lt*Yt/A*Tt;q.projectionMatrix.makePerspective(b,B,J,it,Tt,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function N(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let rt=q.near,xt=q.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),M.near=P.near=E.near=rt,M.far=P.far=E.far=xt,(C!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,k=M.far),E.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,M.layers.mask=E.layers.mask|P.layers.mask;let ct=q.parent,Lt=M.cameras;N(M,ct);for(let Vt=0;Vt<Lt.length;Vt++)N(Lt[Vt],ct);Lt.length===2?L(M,E,P):M.projectionMatrix.copy(E.projectionMatrix),j(q,M,ct)};function j(q,rt,xt){xt===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let mt=null;function Ut(q,rt){if(h=rt.getViewerPose(l||a),g=rt,h!==null){let xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let ct=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Vt=0;Vt<xt.length;Vt++){let kt=xt[Vt],Yt=null;if(u!==null)Yt=u.getViewport(kt);else{let lt=d.getViewSubImage(p,kt);Yt=lt.viewport,Vt===0&&(t.setRenderTargetTextures(y,lt.colorTexture,p.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(y))}let tt=S[Vt];tt===void 0&&(tt=new Ke,tt.layers.enable(Vt),tt.viewport=new Ue,S[Vt]=tt),tt.matrix.fromArray(kt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(kt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Vt===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(tt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Vt=d.getDepthInformation(xt[0]);Vt&&Vt.isValid&&Vt.texture&&_.init(t,Vt,s.renderState)}}for(let xt=0;xt<v.length;xt++){let ct=x[xt],Lt=v[xt];ct!==null&&Lt!==void 0&&Lt.update(ct,rt,l||a)}mt&&mt(q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Jt=new Mf;Jt.setAnimationLoop(Ut),this.setAnimationLoop=function(q){mt=q},this.dispose=function(){}}},rs=new hn,B1=new ce;function k1(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,yf(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,rs.copy(x),rs.x*=-1,rs.y*=-1,rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(rs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(y,R);let T=t.render.frame;r[y.id]!==T&&(p(y),r[y.id]=T)}function h(y){let v=d();y.__bindingPointIndex=v;let x=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let v=s[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=x.length;T<E;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=P.length;S<M;S++){let C=P[S];if(u(C,T,S,R)===!0){let k=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],G=0;for(let Z=0;Z<z.length;Z++){let H=z[Z],st=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+G,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,G),G+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,x,R){let T=y.value,E=v+"_"+x;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let P=R[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[E]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){let v=y.uniforms,x=0,R=16;for(let E=0,P=v.length;E<P;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,C=S.length;M<C;M++){let k=S[M],z=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=z.length;G<Z;G++){let H=z[G],st=_(H),L=x%R,N=L%st.boundary,j=L+N;x+=N,j!==0&&R-j<st.storage&&(x+=R-j),k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=st.storage}}}let T=x%R;return T>0&&(x+=R-T),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var co=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=zi,this.toneMappingExposure=1;let x=this,R=!1,T=0,E=0,P=null,S=-1,M=null,C=new Ue,k=new Ue,z=null,G=new Bt(0),Z=0,H=e.width,st=e.height,L=1,N=null,j=null,mt=new Ue(0,0,H,st),Ut=new Ue(0,0,H,st),Jt=!1,q=new ro,rt=!1,xt=!1,ct=new ce,Lt=new ce,Vt=new D,kt=new Ue,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function lt(){return P===null?L:1}let I=n;function Pt(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),I===null){let F="webgl2";if(I=Pt(F,w),I===null)throw Pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let at,St,dt,Wt,Tt,A,b,B,J,it,K,Dt,_t,At,se,ot,Rt,Xt,$t,It,re,te,Me,U;function vt(){at=new ig(I),at.init(),te=new N1(I,at),St=new K0(I,at,t,te),dt=new L1(I,at),St.reverseDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),Wt=new ag(I),Tt=new v1,A=new U1(I,at,dt,Tt,St,te,Wt),b=new Q0(x),B=new ng(x),J=new dp(I),Me=new Z0(I,J),it=new sg(I,J,Wt,Me),K=new cg(I,it,J,Wt),$t=new og(I,St,A),ot=new j0(Tt),Dt=new _1(x,b,B,at,St,Me,ot),_t=new k1(x,Tt),At=new M1,se=new E1(at),Xt=new $0(x,b,B,dt,K,u,c),Rt=new I1(x,K,St),U=new V1(I,Wt,St,dt),It=new J0(I,at,Wt),re=new rg(I,at,Wt),Wt.programs=Dt.programs,x.capabilities=St,x.extensions=at,x.properties=Tt,x.renderLists=At,x.shadowMap=Rt,x.state=dt,x.info=Wt}vt();let Y=new Ol(x,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(w){w!==void 0&&(L=w,this.setSize(H,st,!1))},this.getSize=function(w){return w.set(H,st)},this.setSize=function(w,F,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,st=F,e.width=Math.floor(w*L),e.height=Math.floor(F*L),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(H*L,st*L).floor()},this.setDrawingBufferSize=function(w,F,V){H=w,st=F,L=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,F,V,W){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,F,V,W),dt.viewport(C.copy(mt).multiplyScalar(L).round())},this.getScissor=function(w){return w.copy(Ut)},this.setScissor=function(w,F,V,W){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,F,V,W),dt.scissor(k.copy(Ut).multiplyScalar(L).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){dt.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){N=w},this.setTransparentSort=function(w){j=w},this.getClearColor=function(w){return w.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(w=!0,F=!0,V=!0){let W=0;if(w){let O=!1;if(P!==null){let ht=P.texture.format;O=ht===uh||ht===hh||ht===lh}if(O){let ht=P.texture.type,Mt=ht===fi||ht===fs||ht===Or||ht===ir||ht===ah||ht===oh,Nt=Xt.getClearColor(),Ft=Xt.getClearAlpha(),Zt=Nt.r,jt=Nt.g,Ot=Nt.b;Mt?(g[0]=Zt,g[1]=jt,g[2]=Ot,g[3]=Ft,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Zt,_[1]=jt,_[2]=Ot,_[3]=Ft,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),At.dispose(),se.dispose(),Tt.dispose(),b.dispose(),B.dispose(),K.dispose(),Me.dispose(),U.dispose(),Dt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",zh),Y.removeEventListener("sessionend",Bh),Qi.stop()};function nt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=Wt.autoReset,F=Rt.enabled,V=Rt.autoUpdate,W=Rt.needsUpdate,O=Rt.type;vt(),Wt.autoReset=w,Rt.enabled=F,Rt.autoUpdate=V,Rt.needsUpdate=W,Rt.type=O}function yt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Kt(w){let F=w.target;F.removeEventListener("dispose",Kt),De(F)}function De(w){nn(w),Tt.remove(w)}function nn(w){let F=Tt.get(w).programs;F!==void 0&&(F.forEach(function(V){Dt.releaseProgram(V)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,W,O,ht){F===null&&(F=Yt);let Mt=O.isMesh&&O.matrixWorld.determinant()<0,Nt=Qf(w,F,V,W,O);dt.setMaterial(W,Mt);let Ft=V.index,Zt=1;if(W.wireframe===!0){if(Ft=it.getWireframeAttribute(V),Ft===void 0)return;Zt=2}let jt=V.drawRange,Ot=V.attributes.position,oe=jt.start*Zt,be=(jt.start+jt.count)*Zt;ht!==null&&(oe=Math.max(oe,ht.start*Zt),be=Math.min(be,(ht.start+ht.count)*Zt)),Ft!==null?(oe=Math.max(oe,0),be=Math.min(be,Ft.count)):Ot!=null&&(oe=Math.max(oe,0),be=Math.min(be,Ot.count));let Ae=be-oe;if(Ae<0||Ae===1/0)return;Me.setup(O,W,Nt,V,Ft);let fn,fe=It;if(Ft!==null&&(fn=J.get(Ft),fe=re,fe.setIndex(fn)),O.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*lt()),fe.setMode(I.LINES)):fe.setMode(I.TRIANGLES);else if(O.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),dt.setLineWidth(zt*lt()),O.isLineSegments?fe.setMode(I.LINES):O.isLineLoop?fe.setMode(I.LINE_LOOP):fe.setMode(I.LINE_STRIP)}else O.isPoints?fe.setMode(I.POINTS):O.isSprite&&fe.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))fe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let zt=O._multiDrawStarts,ni=O._multiDrawCounts,de=O._multiDrawCount,Nn=Ft?J.get(Ft).bytesPerElement:1,Ps=Tt.get(W).currentProgram.getUniforms();for(let vn=0;vn<de;vn++)Ps.setValue(I,"_gl_DrawID",vn),fe.render(zt[vn]/Nn,ni[vn])}else if(O.isInstancedMesh)fe.renderInstances(oe,Ae,O.count);else if(V.isInstancedBufferGeometry){let zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ni=Math.min(V.instanceCount,zt);fe.renderInstances(oe,Ae,ni)}else fe.render(oe,Ae)};function pe(w,F,V){w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,da(w,F,V),w.side=Jn,w.needsUpdate=!0,da(w,F,V),w.side=ln):da(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),f=se.get(V),f.init(F),v.push(f),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==V&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ht=O.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){let Nt=ht[Mt];pe(Nt,V,O),W.add(Nt)}else pe(ht,V,O),W.add(ht)}),v.pop(),f=null,W},this.compileAsync=function(w,F,V=null){let W=this.compile(w,F,V);return new Promise(O=>{function ht(){if(W.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&W.delete(Mt)}),W.size===0){O(w);return}setTimeout(ht,10)}at.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Un=null;function ei(w){Un&&Un(w)}function zh(){Qi.stop()}function Bh(){Qi.start()}let Qi=new Mf;Qi.setAnimationLoop(ei),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){Un=w,Y.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},Y.addEventListener("sessionstart",zh),Y.addEventListener("sessionend",Bh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,P),f=se.get(w,v.length),f.init(F),v.push(f),Lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Lt),xt=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,xt),m=At.get(w,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let ht=x.xr.getDepthSensingMesh();ht!==null&&Qo(ht,F,-1/0,x.sortObjects)}Qo(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(N,j),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Xt.addToRenderList(m,w),this.info.render.frame++,rt===!0&&ot.beginShadows();let V=f.state.shadowsArray;Rt.render(V,w,F),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){let ht=F.cameras;if(O.length>0)for(let Mt=0,Nt=ht.length;Mt<Nt;Mt++){let Ft=ht[Mt];Vh(W,O,w,Ft)}tt&&Xt.render(w);for(let Mt=0,Nt=ht.length;Mt<Nt;Mt++){let Ft=ht[Mt];kh(m,w,Ft,Ft.viewport)}}else O.length>0&&Vh(W,O,w,F),tt&&Xt.render(w),kh(m,w,F);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,F),Me.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],rt===!0&&ot.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Qo(w,F,V,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){W&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Lt);let Mt=K.update(w),Nt=w.material;Nt.visible&&m.push(w,Mt,Nt,V,kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let Mt=K.update(w),Nt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(Lt)),Array.isArray(Nt)){let Ft=Mt.groups;for(let Zt=0,jt=Ft.length;Zt<jt;Zt++){let Ot=Ft[Zt],oe=Nt[Ot.materialIndex];oe&&oe.visible&&m.push(w,Mt,oe,V,kt.z,Ot)}}else Nt.visible&&m.push(w,Mt,Nt,V,kt.z,null)}}let ht=w.children;for(let Mt=0,Nt=ht.length;Mt<Nt;Mt++)Qo(ht[Mt],F,V,W)}function kh(w,F,V,W){let O=w.opaque,ht=w.transmissive,Mt=w.transparent;f.setupLightsView(V),rt===!0&&ot.setGlobalState(x.clippingPlanes,V),W&&dt.viewport(C.copy(W)),O.length>0&&fa(O,F,V),ht.length>0&&fa(ht,F,V),Mt.length>0&&fa(Mt,F,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Vh(w,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new di(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Yr:fi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ht=f.state.transmissionRenderTarget[W.id],Mt=W.viewport||C;ht.setSize(Mt.z,Mt.w);let Nt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(G),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Xt.render(V);let Ft=x.toneMapping;x.toneMapping=zi;let Zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),rt===!0&&ot.setGlobalState(x.clippingPlanes,W),fa(w,V,W),A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht),at.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ot=0,oe=F.length;Ot<oe;Ot++){let be=F[Ot],Ae=be.object,fn=be.geometry,fe=be.material,zt=be.group;if(fe.side===ln&&Ae.layers.test(W.layers)){let ni=fe.side;fe.side=qe,fe.needsUpdate=!0,Gh(Ae,V,W,fn,fe,zt),fe.side=ni,fe.needsUpdate=!0,jt=!0}}jt===!0&&(A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht))}x.setRenderTarget(Nt),x.setClearColor(G,Z),Zt!==void 0&&(W.viewport=Zt),x.toneMapping=Ft}function fa(w,F,V){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=w.length;O<ht;O++){let Mt=w[O],Nt=Mt.object,Ft=Mt.geometry,Zt=W===null?Mt.material:W,jt=Mt.group;Nt.layers.test(V.layers)&&Gh(Nt,F,V,Ft,Zt,jt)}}function Gh(w,F,V,W,O,ht){w.onBeforeRender(x,F,V,W,O,ht),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,V,W,w,ht),O.transparent===!0&&O.side===ln&&O.forceSinglePass===!1?(O.side=qe,O.needsUpdate=!0,x.renderBufferDirect(V,F,W,O,w,ht),O.side=Jn,O.needsUpdate=!0,x.renderBufferDirect(V,F,W,O,w,ht),O.side=ln):x.renderBufferDirect(V,F,W,O,w,ht),w.onAfterRender(x,F,V,W,O,ht)}function da(w,F,V){F.isScene!==!0&&(F=Yt);let W=Tt.get(w),O=f.state.lights,ht=f.state.shadowsArray,Mt=O.state.version,Nt=Dt.getParameters(w,O.state,ht,F,V),Ft=Dt.getProgramCacheKey(Nt),Zt=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Zt===void 0&&(w.addEventListener("dispose",Kt),Zt=new Map,W.programs=Zt);let jt=Zt.get(Ft);if(jt!==void 0){if(W.currentProgram===jt&&W.lightsStateVersion===Mt)return Wh(w,Nt),jt}else Nt.uniforms=Dt.getUniforms(w),w.onBeforeCompile(Nt,x),jt=Dt.acquireProgram(Nt,Ft),Zt.set(Ft,jt),W.uniforms=Nt.uniforms;let Ot=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=ot.uniform),Wh(w,Nt),W.needsLights=ed(w),W.lightsStateVersion=Mt,W.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=jt,W.uniformsList=null,jt}function Hh(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=js.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Wh(w,F){let V=Tt.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Qf(w,F,V,W,O){F.isScene!==!0&&(F=Yt),A.resetTextureUnits();let ht=F.fog,Mt=W.isMeshStandardMaterial?F.environment:null,Nt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lr,Ft=(W.isMeshStandardMaterial?B:b).get(W.envMap||Mt),Zt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,jt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!V.morphAttributes.position,oe=!!V.morphAttributes.normal,be=!!V.morphAttributes.color,Ae=zi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ae=x.toneMapping);let fn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=fn!==void 0?fn.length:0,zt=Tt.get(W),ni=f.state.lights;if(rt===!0&&(xt===!0||w!==M)){let An=w===M&&W.id===S;ot.setState(W,w,An)}let de=!1;W.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ni.state.version||zt.outputColorSpace!==Nt||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==Ft||W.fog===!0&&zt.fog!==ht||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ot.numPlanes||zt.numIntersection!==ot.numIntersection)||zt.vertexAlphas!==Zt||zt.vertexTangents!==jt||zt.morphTargets!==Ot||zt.morphNormals!==oe||zt.morphColors!==be||zt.toneMapping!==Ae||zt.morphTargetsCount!==fe)&&(de=!0):(de=!0,zt.__version=W.version);let Nn=zt.currentProgram;de===!0&&(Nn=da(W,F,O));let Ps=!1,vn=!1,Mr=!1,Ee=Nn.getUniforms(),Yn=zt.uniforms;if(dt.useProgram(Nn.program)&&(Ps=!0,vn=!0,Mr=!0),W.id!==S&&(S=W.id,vn=!0),Ps||M!==w){dt.buffers.depth.getReversed()?(ct.copy(w.projectionMatrix),Yd(ct),$d(ct),Ee.setValue(I,"projectionMatrix",ct)):Ee.setValue(I,"projectionMatrix",w.projectionMatrix),Ee.setValue(I,"viewMatrix",w.matrixWorldInverse);let Ci=Ee.map.cameraPosition;Ci!==void 0&&Ci.setValue(I,Vt.setFromMatrixPosition(w.matrixWorld)),St.logarithmicDepthBuffer&&Ee.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ee.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,vn=!0,Mr=!0)}if(O.isSkinnedMesh){Ee.setOptional(I,O,"bindMatrix"),Ee.setOptional(I,O,"bindMatrixInverse");let An=O.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ee.setValue(I,"boneTexture",An.boneTexture,A))}O.isBatchedMesh&&(Ee.setOptional(I,O,"batchingTexture"),Ee.setValue(I,"batchingTexture",O._matricesTexture,A),Ee.setOptional(I,O,"batchingIdTexture"),Ee.setValue(I,"batchingIdTexture",O._indirectTexture,A),Ee.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Ee.setValue(I,"batchingColorTexture",O._colorsTexture,A));let br=V.morphAttributes;if((br.position!==void 0||br.normal!==void 0||br.color!==void 0)&&$t.update(O,V,Nn),(vn||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,Ee.setValue(I,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Yn.envMap.value=Ft,Yn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Yn.envMapIntensity.value=F.environmentIntensity),vn&&(Ee.setValue(I,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&td(Yn,Mr),ht&&W.fog===!0&&_t.refreshFogUniforms(Yn,ht),_t.refreshMaterialUniforms(Yn,W,L,st,f.state.transmissionRenderTarget[w.id]),js.upload(I,Hh(zt),Yn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(js.upload(I,Hh(zt),Yn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ee.setValue(I,"center",O.center),Ee.setValue(I,"modelViewMatrix",O.modelViewMatrix),Ee.setValue(I,"normalMatrix",O.normalMatrix),Ee.setValue(I,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let An=W.uniformsGroups;for(let Ci=0,Ri=An.length;Ci<Ri;Ci++){let Xh=An[Ci];U.update(Xh,Nn),U.bind(Xh,Nn)}}return Nn}function td(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function ed(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,V){Tt.get(w.texture).__webglTexture=F,Tt.get(w.depthTexture).__webglTexture=V;let W=Tt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let V=Tt.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,V=0){P=w,T=F,E=V;let W=!0,O=null,ht=!1,Mt=!1;if(w){let Ft=Tt.get(w);if(Ft.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Ft.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Ft.__hasExternalTextures)A.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&Tt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Mt=!0);let jt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[F])?O=jt[F][V]:O=jt[F],ht=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?O=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?O=jt[V]:O=jt,C.copy(w.viewport),k.copy(w.scissor),z=w.scissorTest}else C.copy(mt).multiplyScalar(L).floor(),k.copy(Ut).multiplyScalar(L).floor(),z=Jt;if(dt.bindFramebuffer(I.FRAMEBUFFER,O)&&W&&dt.drawBuffers(w,O),dt.viewport(C),dt.scissor(k),dt.setScissorTest(z),ht){let Ft=Tt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ft.__webglTexture,V)}else if(Mt){let Ft=Tt.get(w.texture),Zt=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,V||0,Zt)}S=-1},this.readRenderTargetPixels=function(w,F,V,W,O,ht,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Nt=Nt[Mt]),Nt){dt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{let Ft=w.texture,Zt=Ft.format,jt=Ft.type;if(!St.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&V>=0&&V<=w.height-O&&I.readPixels(F,V,W,O,te.convert(Zt),te.convert(jt),ht)}finally{let Ft=P!==null?Tt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,W,O,ht,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Nt=Nt[Mt]),Nt){let Ft=w.texture,Zt=Ft.format,jt=Ft.type;if(!St.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-W&&V>=0&&V<=w.height-O){dt.bindFramebuffer(I.FRAMEBUFFER,Nt);let Ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),I.readPixels(F,V,W,O,te.convert(Zt),te.convert(jt),0);let oe=P!==null?Tt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,oe);let be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qd(I,be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(Ot),I.deleteSync(be),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,V=0){w.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-V),O=Math.floor(w.image.width*W),ht=Math.floor(w.image.height*W),Mt=F!==null?F.x:0,Nt=F!==null?F.y:0;A.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,Mt,Nt,O,ht),dt.unbindTexture()},this.copyTextureToTexture=function(w,F,V=null,W=null,O=0){w.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,V=null);let ht,Mt,Nt,Ft,Zt,jt,Ot,oe,be,Ae=w.isCompressedTexture?w.mipmaps[O]:w.image;V!==null?(ht=V.max.x-V.min.x,Mt=V.max.y-V.min.y,Nt=V.isBox3?V.max.z-V.min.z:1,Ft=V.min.x,Zt=V.min.y,jt=V.isBox3?V.min.z:0):(ht=Ae.width,Mt=Ae.height,Nt=Ae.depth||1,Ft=0,Zt=0,jt=0),W!==null?(Ot=W.x,oe=W.y,be=W.z):(Ot=0,oe=0,be=0);let fn=te.convert(F.format),fe=te.convert(F.type),zt;F.isData3DTexture?(A.setTexture3D(F,0),zt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),zt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),zt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let ni=I.getParameter(I.UNPACK_ROW_LENGTH),de=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Nn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ps=I.getParameter(I.UNPACK_SKIP_ROWS),vn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,jt);let Mr=w.isDataArrayTexture||w.isData3DTexture,Ee=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Yn=Tt.get(w),br=Tt.get(F),An=Tt.get(Yn.__renderTarget),Ci=Tt.get(br.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,An.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Ri=0;Ri<Nt;Ri++)Mr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,O,jt+Ri),w.isDepthTexture?(Ee&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,O,be+Ri),I.blitFramebuffer(Ft,Zt,ht,Mt,Ot,oe,ht,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ee?I.copyTexSubImage3D(zt,O,Ot,oe,be+Ri,Ft,Zt,ht,Mt):I.copyTexSubImage2D(zt,O,Ot,oe,be+Ri,Ft,Zt,ht,Mt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ee?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(zt,O,Ot,oe,be,ht,Mt,Nt,fn,fe,Ae.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(zt,O,Ot,oe,be,ht,Mt,Nt,fn,Ae.data):I.texSubImage3D(zt,O,Ot,oe,be,ht,Mt,Nt,fn,fe,Ae):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Ot,oe,ht,Mt,fn,fe,Ae.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Ot,oe,Ae.width,Ae.height,fn,Ae.data):I.texSubImage2D(I.TEXTURE_2D,O,Ot,oe,ht,Mt,fn,fe,Ae);I.pixelStorei(I.UNPACK_ROW_LENGTH,ni),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ps),I.pixelStorei(I.UNPACK_SKIP_IMAGES,vn),O===0&&F.generateMipmaps&&I.generateMipmap(zt),dt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,V=null,W=null,O=0){return w.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,V,W,O)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){T=0,E=0,P=null,dt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Hi=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Br=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=bn,h=bn,d,p){super(null,a,o,c,l,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new ce,Xu=new ce,Na=[],qu=new pi,G1=new ce,Cr=new ge,Rr=new mi,ps=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),qu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Rr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Xu.multiplyMatrices(n,qs),Cr.matrixWorld=Xu,Cr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let c=Na[a];c.instanceId=r,c.object=this,e.push(c)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,ch,Zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zl=class extends ki{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lo=new D,ho=new D,Yu=new ce,Ir=new zr,Fa=new mi,Ic=new D,$u=new D,Bl=class extends Sn{constructor(t=new Se,e=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)lo.fromBufferAttribute(e,s-1),ho.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=lo.distanceTo(ho);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Yu.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=u,m=g-1;_<m;_+=l){let f=h.getX(_),y=h.getX(_+1),v=Oa(this,t,Ir,c,f,y);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(u),f=Oa(this,t,Ir,c,_,m);f&&e.push(f)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=u,m=g-1;_<m;_+=l){let f=Oa(this,t,Ir,c,_,_+1);f&&e.push(f)}if(this.isLineLoop){let _=Oa(this,t,Ir,c,g-1,u);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oa(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(lo.fromBufferAttribute(a,s),ho.fromBufferAttribute(a,r),e.distanceSqToSegment(lo,ho,Ic,$u)>n)return;Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Zu=new D,Ju=new D,uo=class extends Bl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zu.fromBufferAttribute(e,s),Ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zu.distanceTo(Ju);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kl=class extends ki{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new ce,Vl=new zr,za=new mi,Ba=new D,kr=class extends Sn{constructor(t=new Se,e=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;Ku.copy(s).invert(),Vl.copy(t.ray).applyMatrix4(Ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=p,_=u;g<_;g++){let m=l.getX(g);Ba.fromBufferAttribute(d,m),ju(Ba,m,c,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=p,_=u;g<_;g++)Ba.fromBufferAttribute(d,g),ju(Ba,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ju(i,t,e,n,s,r,a){let o=Vl.distanceSqToPoint(i);if(o<e){let c=new D;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fo=class extends mn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],a=[],o=new D,c=new ce;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Je(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Je(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vr=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends Vr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ka=new D,Pc=new dh,Lc=new dh,Dc=new dh,ms=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Pc.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,g,_,m),Lc.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,g,_,m),Dc.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Lc.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Dc.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(Pc.calc(c),Lc.calc(c),Dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function H1(i,t){let e=1-i;return e*e*t}function W1(i,t){return 2*(1-i)*i*t}function X1(i,t){return i*i*t}function Ur(i,t,e,n){return H1(i,t)+W1(i,e)+X1(i,n)}function q1(i,t){let e=1-i;return e*e*e*t}function Y1(i,t){let e=1-i;return 3*e*e*i*t}function $1(i,t){return 3*(1-i)*i*i*t}function Z1(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return q1(i,t)+Y1(i,e)+$1(i,n)+Z1(i,s)}var po=class extends Rn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends Rn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends Rn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Rn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Rn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Rn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,s.x,r.x,a.x),Ur(t,s.y,r.y,a.y),Ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Qu(o,c.x,l.x,h.x,d.x),Qu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:ms,CubicBezierCurve:po,CubicBezierCurve3:Hl,EllipseCurve:Vr,LineCurve:mo,LineCurve3:Wl,QuadraticBezierCurve:go,QuadraticBezierCurve3:xo,SplineCurve:_o}),Xl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vo[s.type]().fromJSON(s))}return this}},Gr=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new po(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Vr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gs=class i extends Se{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new D,p=new ft,u=new D,g=new D,_=new D,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,u.x=f*1,u.y=-m,u.z=f*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,u.x=f*1,u.y=-m,u.z=f*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(g)}for(let y=0;y<=e;y++){let v=n+y*h*s,x=Math.sin(v),R=Math.cos(v);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*x,d.y=t[T].y,d.z=t[T].x*R,a.push(d.x,d.y,d.z),p.x=y/e,p.y=T/(t.length-1),o.push(p.x,p.y);let E=c[3*T+0]*x,P=c[3*T+1],S=c[3*T+0]*R;l.push(E,P,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,R=x,T=x+t.length,E=x+t.length+1,P=x+1;r.push(R,T,P),r.push(E,P,T)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},yo=class i extends gs{constructor(t=1,e=1,n=4,s=8){let r=new Gr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var xi=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],g=0,_=[],m=n/2,f=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(u,2));function y(){let x=new D,R=new D,T=0,E=(e-t)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,C=M*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,G=z*c+o,Z=Math.sin(G),H=Math.cos(G);R.x=C*Z,R.y=-M*n+m,R.z=C*H,d.push(R.x,R.y,R.z),x.set(Z,E,H).normalize(),p.push(x.x,x.y,x.z),u.push(z,1-M),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=_[S][P],C=_[S+1][P],k=_[S+1][P+1],z=_[S][P+1];(t>0||S!==0)&&(h.push(M,C,z),T+=3),(e>0||S!==r-1)&&(h.push(C,k,z),T+=3)}l.addGroup(f,T,0),f+=T}function v(x){let R=g,T=new ft,E=new D,P=0,S=x===!0?t:e,M=x===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*M,0),p.push(0,M,0),u.push(.5,.5),g++;let C=g;for(let k=0;k<=s;k++){let G=k/s*c+o,Z=Math.cos(G),H=Math.sin(G);E.x=S*H,E.y=m*M,E.z=S*Z,d.push(E.x,E.y,E.z),p.push(0,M,0),T.x=Z*.5+.5,T.y=H*.5*M+.5,u.push(T.x,T.y),g++}for(let k=0;k<s;k++){let z=R+k,G=C+k;x===!0?h.push(G,G+1,z):h.push(G+1,G,z),P+=3}l.addGroup(f,P,x===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_i=class i extends xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ql=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new D,x=new D,R=new D;for(let T=0;T<e.length;T+=3)u(e[T+0],v),u(e[T+1],x),u(e[T+2],R),c(v,x,R,y)}function c(y,v,x,R){let T=R+1,E=[];for(let P=0;P<=T;P++){E[P]=[];let S=y.clone().lerp(x,P/T),M=v.clone().lerp(x,P/T),C=T-P;for(let k=0;k<=C;k++)k===0&&P===T?E[P][k]=S:E[P][k]=S.clone().lerp(M,k/C)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let M=Math.floor(S/2);S%2===0?(p(E[P][M+1]),p(E[P+1][M]),p(E[P][M])):(p(E[P][M+1]),p(E[P+1][M+1]),p(E[P+1][M]))}}function l(y){let v=new D;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let y=new D;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let x=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;a.push(x,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let v=a[y+0],x=a[y+2],R=a[y+4],T=Math.max(v,x,R),E=Math.min(v,x,R);T>.9&&E<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let y=new D,v=new D,x=new D,R=new D,T=new ft,E=new ft,P=new ft;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),T.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),R.copy(y).add(v).add(x).divideScalar(3);let C=m(R);_(T,M+0,y,C),_(E,M+2,v,C),_(P,M+4,x,C)}}function _(y,v,x,R){R<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},xs=class i extends ql{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hr=class extends Gr{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gr().fromJSON(s))}return this}},J1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Af(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,p,u;if(n&&(r=ex(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<o&&(o=d),p<c&&(c=p),d>l&&(l=d),p>h&&(h=p);u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return Wr(r,a,e,o,c,u,0),a}};function Af(i,t,e,n,s){let r,a;if(s===fx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=tf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=tf(r,i[r],i[r+1],a);return a&&Ao(a,a.next)&&(qr(a),a=a.next),a}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ao(e,e.next)||Ie(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ax(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?j1(i,n,s,r):K1(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),qr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Q1(_s(i),t,e),Wr(i,t,e,n,s,r,2)):a===2&&tx(i,t,e,n,s,r):Wr(_s(i),t,e,n,s,r,1);break}}}function K1(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,p=s>r?s>a?s:a:r>a?r:a,u=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=u&&$s(s,o,r,c,a,l,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function j1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,p=a.y,u=o<c?o<l?o:l:c<l?c:l,g=h<d?h<p?h:p:d<p?d:p,_=o>c?o>l?o:l:c>l?c:l,m=h>d?h>p?h:p:d>p?d:p,f=Yl(u,g,t,e,n),y=Yl(_,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=f&&x&&x.z<=y;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&$s(o,h,c,d,l,p,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&$s(o,h,c,d,l,p,x.x,x.y)&&Ie(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=u&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&$s(o,h,c,d,l,p,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&$s(o,h,c,d,l,p,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Q1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ao(s,r)&&Ef(s,n,n.next,r)&&Xr(s,r)&&Xr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),qr(n),qr(n.next),n=i=r),n=n.next}while(n!==i);return _s(n)}function tx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lx(a,o)){let c=Cf(a,o);a=_s(a,a.next),c=_s(c,c.next),Wr(a,t,e,n,s,r,0),Wr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ex(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Af(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(cx(l));for(s.sort(nx),r=0;r<s.length;r++)e=ix(s[r],e);return e}function nx(i,t){return i.x-t.x}function ix(i,t){let e=sx(i,t);if(!e)return t;let n=Cf(e,i);return _s(n,n.next),_s(e,e.next)}function sx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&$s(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Xr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&rx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function rx(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function ax(i,t,e,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Yl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $s(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hx(i,t)&&(Xr(i,t)&&Xr(t,i)&&ux(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Ao(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ao(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=Ga(Ie(i,t,e)),r=Ga(Ie(i,t,n)),a=Ga(Ie(e,n,i)),o=Ga(Ie(e,n,t));return!!(s!==r&&a!==o||s===0&&Va(i,e,t)||r===0&&Va(i,n,t)||a===0&&Va(e,i,n)||o===0&&Va(e,t,n))}function Va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function hx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function ux(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cf(i,t){let e=new $l(i.i,i.x,i.y),n=new $l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tf(i,t,e,n){let s=new $l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ef(t),nf(n,t);let a=t.length;e.forEach(ef);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,nf(n,e[c]);let o=J1.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mo=class i extends Se{constructor(t=new Hr([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:dx,v,x=!1,R,T,E,P;f&&(v=f.getSpacedPoints(h),x=!0,p=!1,R=f.computeFrenetFrames(h,!1),T=new D,E=new D,P=new D),p||(m=0,u=0,g=0,_=0);let S=o.extractPoints(l),M=S.shape,C=S.holes;if(!Fr.isClockWise(M)){M=M.reverse();for(let tt=0,lt=C.length;tt<lt;tt++){let I=C[tt];Fr.isClockWise(I)&&(C[tt]=I.reverse())}}let z=Fr.triangulateShape(M,C),G=M;for(let tt=0,lt=C.length;tt<lt;tt++){let I=C[tt];M=M.concat(I)}function Z(tt,lt,I){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(lt,I)}let H=M.length,st=z.length;function L(tt,lt,I){let Pt,at,St,dt=tt.x-lt.x,Wt=tt.y-lt.y,Tt=I.x-tt.x,A=I.y-tt.y,b=dt*dt+Wt*Wt,B=dt*A-Wt*Tt;if(Math.abs(B)>Number.EPSILON){let J=Math.sqrt(b),it=Math.sqrt(Tt*Tt+A*A),K=lt.x-Wt/J,Dt=lt.y+dt/J,_t=I.x-A/it,At=I.y+Tt/it,se=((_t-K)*A-(At-Dt)*Tt)/(dt*A-Wt*Tt);Pt=K+dt*se-tt.x,at=Dt+Wt*se-tt.y;let ot=Pt*Pt+at*at;if(ot<=2)return new ft(Pt,at);St=Math.sqrt(ot/2)}else{let J=!1;dt>Number.EPSILON?Tt>Number.EPSILON&&(J=!0):dt<-Number.EPSILON?Tt<-Number.EPSILON&&(J=!0):Math.sign(Wt)===Math.sign(A)&&(J=!0),J?(Pt=-Wt,at=dt,St=Math.sqrt(b)):(Pt=dt,at=Wt,St=Math.sqrt(b/2))}return new ft(Pt/St,at/St)}let N=[];for(let tt=0,lt=G.length,I=lt-1,Pt=tt+1;tt<lt;tt++,I++,Pt++)I===lt&&(I=0),Pt===lt&&(Pt=0),N[tt]=L(G[tt],G[I],G[Pt]);let j=[],mt,Ut=N.concat();for(let tt=0,lt=C.length;tt<lt;tt++){let I=C[tt];mt=[];for(let Pt=0,at=I.length,St=at-1,dt=Pt+1;Pt<at;Pt++,St++,dt++)St===at&&(St=0),dt===at&&(dt=0),mt[Pt]=L(I[Pt],I[St],I[dt]);j.push(mt),Ut=Ut.concat(mt)}for(let tt=0;tt<m;tt++){let lt=tt/m,I=u*Math.cos(lt*Math.PI/2),Pt=g*Math.sin(lt*Math.PI/2)+_;for(let at=0,St=G.length;at<St;at++){let dt=Z(G[at],N[at],Pt);ct(dt.x,dt.y,-I)}for(let at=0,St=C.length;at<St;at++){let dt=C[at];mt=j[at];for(let Wt=0,Tt=dt.length;Wt<Tt;Wt++){let A=Z(dt[Wt],mt[Wt],Pt);ct(A.x,A.y,-I)}}}let Jt=g+_;for(let tt=0;tt<H;tt++){let lt=p?Z(M[tt],Ut[tt],Jt):M[tt];x?(E.copy(R.normals[0]).multiplyScalar(lt.x),T.copy(R.binormals[0]).multiplyScalar(lt.y),P.copy(v[0]).add(E).add(T),ct(P.x,P.y,P.z)):ct(lt.x,lt.y,0)}for(let tt=1;tt<=h;tt++)for(let lt=0;lt<H;lt++){let I=p?Z(M[lt],Ut[lt],Jt):M[lt];x?(E.copy(R.normals[tt]).multiplyScalar(I.x),T.copy(R.binormals[tt]).multiplyScalar(I.y),P.copy(v[tt]).add(E).add(T),ct(P.x,P.y,P.z)):ct(I.x,I.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){let lt=tt/m,I=u*Math.cos(lt*Math.PI/2),Pt=g*Math.sin(lt*Math.PI/2)+_;for(let at=0,St=G.length;at<St;at++){let dt=Z(G[at],N[at],Pt);ct(dt.x,dt.y,d+I)}for(let at=0,St=C.length;at<St;at++){let dt=C[at];mt=j[at];for(let Wt=0,Tt=dt.length;Wt<Tt;Wt++){let A=Z(dt[Wt],mt[Wt],Pt);x?ct(A.x,A.y+v[h-1].y,v[h-1].x+I):ct(A.x,A.y,d+I)}}}q(),rt();function q(){let tt=s.length/3;if(p){let lt=0,I=H*lt;for(let Pt=0;Pt<st;Pt++){let at=z[Pt];Lt(at[2]+I,at[1]+I,at[0]+I)}lt=h+m*2,I=H*lt;for(let Pt=0;Pt<st;Pt++){let at=z[Pt];Lt(at[0]+I,at[1]+I,at[2]+I)}}else{for(let lt=0;lt<st;lt++){let I=z[lt];Lt(I[2],I[1],I[0])}for(let lt=0;lt<st;lt++){let I=z[lt];Lt(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(tt,s.length/3-tt,0)}function rt(){let tt=s.length/3,lt=0;xt(G,lt),lt+=G.length;for(let I=0,Pt=C.length;I<Pt;I++){let at=C[I];xt(at,lt),lt+=at.length}n.addGroup(tt,s.length/3-tt,1)}function xt(tt,lt){let I=tt.length;for(;--I>=0;){let Pt=I,at=I-1;at<0&&(at=tt.length-1);for(let St=0,dt=h+m*2;St<dt;St++){let Wt=H*St,Tt=H*(St+1),A=lt+Pt+Wt,b=lt+at+Wt,B=lt+at+Tt,J=lt+Pt+Tt;Vt(A,b,B,J)}}}function ct(tt,lt,I){c.push(tt),c.push(lt),c.push(I)}function Lt(tt,lt,I){kt(tt),kt(lt),kt(I);let Pt=s.length/3,at=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Yt(at[0]),Yt(at[1]),Yt(at[2])}function Vt(tt,lt,I,Pt){kt(tt),kt(lt),kt(Pt),kt(lt),kt(I),kt(Pt);let at=s.length/3,St=y.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Yt(St[0]),Yt(St[1]),Yt(St[3]),Yt(St[1]),Yt(St[2]),Yt(St[3])}function kt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Yt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return px(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vo[s.type]().fromJSON(s)),new i(n,t.options)}},dx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ft(a,1-c),new ft(l,1-d),new ft(p,1-g),new ft(_,1-f)]:[new ft(o,1-c),new ft(h,1-d),new ft(u,1-g),new ft(m,1-f)]}};function px(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ze=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new D,p=new D,u=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let y=[],v=f/n,x=0;f===0&&a===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let T=R/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(T+x,1-v),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let v=h[f][y+1],x=h[f][y],R=h[f+1][y],T=h[f+1][y+1];(f!==0||a>0)&&u.push(v,x,T),(f!==n-1||c<Math.PI)&&u.push(x,R,T)}this.setIndex(u),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ar=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new D,d=new D,p=new D;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let _=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,f=(s+1)*(u-1)+g,y=(s+1)*u+g;a.push(_,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var or=class i extends Se{constructor(t=new xo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,c=new D,l=new ft,h=new D,d=[],p=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(u,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),f()}function m(v){h=t.getPointAt(v/e,h);let x=a.normals[v],R=a.binormals[v];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,P=Math.sin(E),S=-Math.cos(E);c.x=S*x.x+P*R.x,c.y=S*x.y+P*R.y,c.z=S*x.z+P*R.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let R=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),E=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(R,T,P),g.push(T,E,P)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ha(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,o=2*e-n;break;case Kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:a=t,c=2*n-e;break;case Kh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,y=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,v=(-1-u)*m+(1.5+u)*_+.5*g,x=u*m-u*_;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+y*a[l+R]+v*a[c+R]+x*a[d+R];return r}},Jl=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*d+a[c+p]*h;return r}},Kl=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Za:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&mx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,u=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[p+g]||_!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=vl;var vs=class extends Gn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Za;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Gn{};jl.prototype.ValueTypeName="color";var Ql=class extends Gn{};Ql.prototype.ValueTypeName="number";var th=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},bo=class extends Gn{InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Gn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Za;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Gn{};eh.prototype.ValueTypeName="vector";var nh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},gx=new nh,ih=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var ph="\\[\\]\\.:\\/",xx=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",_x="[^"+ph.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",mh),yx=/(WCOD+)?/.source.replace("WCOD",_x),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Sx=new RegExp("^"+vx+yx+Mx+bx+"$"),wx=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=sh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Qn={w:"\u0E44\u0E21\u0E49",r:"\u0E40\u0E0A\u0E37\u0E2D\u0E01",i:"\u0E40\u0E2B\u0E25\u0E47\u0E01",f:"\u0E2D\u0E32\u0E2B\u0E32\u0E23",a:"\u0E19\u0E49\u0E33\u0E14\u0E37\u0E48\u0E21",c:"\u0E40\u0E1A\u0E35\u0E49\u0E22"},xe={ruen:{n:"\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E19\u0E2D\u0E19",ch:1,c:[18,3,0],d:"\u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19\u0E40\u0E1E\u0E34\u0E48\u0E21 2 / 4 / 7 \u0E04\u0E19"},tum:{n:"\u0E42\u0E2D\u0E48\u0E07\u0E19\u0E49\u0E33\u0E1D\u0E19",ch:1,c:[8,2,0],d:"\u0E40\u0E01\u0E47\u0E1A\u0E19\u0E49\u0E33\u0E14\u0E37\u0E48\u0E21 \u0E1D\u0E19\u0E15\u0E01\u0E22\u0E34\u0E48\u0E07\u0E40\u0E15\u0E47\u0E21\u0E44\u0E27"},krachang:{n:"\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07\u0E1B\u0E25\u0E32",ch:1,c:[12,5,0],wk:1,g:"pla",d:"\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E1B\u0E25\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23"},phak:{n:"\u0E41\u0E1B\u0E25\u0E07\u0E1C\u0E31\u0E01\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33",ch:1,c:[12,1,0],wk:1,g:"suan",d:"\u0E1B\u0E25\u0E39\u0E01\u0E1C\u0E31\u0E01\u0E1A\u0E19\u0E41\u0E1E"},krua:{n:"\u0E04\u0E23\u0E31\u0E27\u0E44\u0E1F",ch:1,c:[22,2,2],wk:1,g:"krua",d:"\u0E2B\u0E38\u0E07\u0E2B\u0E32\u0E40\u0E1B\u0E47\u0E19 \u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E2B\u0E21\u0E14\u0E0A\u0E49\u0E32\u0E25\u0E07 20 / 35 / 50%"},uu:{n:"\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E14\u0E33\u0E19\u0E49\u0E33",ch:2,c:[26,6,3],d:"\u0E25\u0E07\u0E14\u0E33\u0E19\u0E49\u0E33\u0E2B\u0E32\u0E2A\u0E21\u0E1A\u0E31\u0E15\u0E34\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E08\u0E21 \u0E23\u0E30\u0E14\u0E31\u0E1A\u0E2A\u0E39\u0E07\u0E01\u0E25\u0E31\u0E49\u0E19\u0E2B\u0E32\u0E22\u0E43\u0E08\u0E19\u0E32\u0E19\u0E02\u0E36\u0E49\u0E19"},yo:{n:"\u0E22\u0E2D\u0E22\u0E31\u0E01\u0E29\u0E4C",ch:2,c:[20,8,1],wk:1,g:"pla",d:"\u0E22\u0E01\u0E22\u0E2D\u0E14\u0E31\u0E01\u0E02\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E43\u0E2B\u0E49\u0E40\u0E2D\u0E07"},sala:{n:"\u0E28\u0E32\u0E25\u0E32\u0E17\u0E48\u0E32\u0E19\u0E49\u0E33",ch:2,c:[26,4,0],d:"\u0E04\u0E19\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02 \u0E41\u0E25\u0E30\u0E40\u0E23\u0E37\u0E2D\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32\u0E41\u0E27\u0E30\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19"},len:{n:"\u0E25\u0E32\u0E19\u0E27\u0E34\u0E48\u0E07\u0E40\u0E25\u0E48\u0E19",ch:2,c:[16,4,0],d:"\u0E0A\u0E34\u0E07\u0E0A\u0E49\u0E32\u0E01\u0E31\u0E1A\u0E27\u0E48\u0E32\u0E27 \u0E04\u0E19\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02\u0E02\u0E36\u0E49\u0E19\u0E21\u0E32\u0E01"},yung:{n:"\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27",ch:2,c:[24,2,2],d:"\u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E44\u0E14\u0E49\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19 \u0E2D\u0E22\u0E48\u0E32\u0E07\u0E25\u0E30 70 / 140 / 210"},pet:{n:"\u0E40\u0E25\u0E49\u0E32\u0E40\u0E1B\u0E47\u0E14",ch:3,c:[18,4,0],d:"\u0E44\u0E02\u0E48\u0E40\u0E1B\u0E47\u0E14\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19 \u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E04\u0E19"},chang:{n:"\u0E42\u0E23\u0E07\u0E0A\u0E48\u0E32\u0E07",ch:3,c:[28,2,5],wk:1,g:"chang",d:"\u0E15\u0E35\u0E40\u0E2B\u0E25\u0E47\u0E01\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19 \u0E41\u0E25\u0E30\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E02\u0E2D\u0E07\u0E16\u0E39\u0E01\u0E25\u0E07"},hokhom:{n:"\u0E2B\u0E2D\u0E42\u0E04\u0E21\u0E44\u0E1F",ch:3,c:[24,6,5],d:"\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E40\u0E2B\u0E47\u0E19\u0E44\u0E1F\u0E41\u0E25\u0E49\u0E27\u0E21\u0E32\u0E2B\u0E32\u0E1A\u0E48\u0E2D\u0E22\u0E02\u0E36\u0E49\u0E19"},mo:{n:"\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E2B\u0E21\u0E2D\u0E22\u0E32",ch:4,c:[26,2,4],wk:1,g:"mo",d:"\u0E04\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E27\u0E31\u0E14\u0E2B\u0E32\u0E22\u0E44\u0E27\u0E02\u0E36\u0E49\u0E19 4 \u0E40\u0E17\u0E48\u0E32"},kanghan:{n:"\u0E01\u0E31\u0E07\u0E2B\u0E31\u0E19\u0E25\u0E21",ch:4,c:[34,8,12],d:"\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E41\u0E1E\u0E23\u0E2D\u0E1A\u0E46 8 \u0E0A\u0E48\u0E2D\u0E07\u0E40\u0E23\u0E47\u0E27\u0E02\u0E36\u0E49\u0E19 25 / 50 / 75%"},kwai:{n:"\u0E04\u0E2D\u0E01\u0E04\u0E27\u0E32\u0E22\u0E40\u0E1C\u0E37\u0E2D\u0E01",sp:1,d:"\u0E0A\u0E48\u0E27\u0E22\u0E44\u0E16 \u0E41\u0E1B\u0E25\u0E07\u0E1C\u0E31\u0E01\u0E17\u0E38\u0E01\u0E41\u0E1B\u0E25\u0E07\u0E44\u0E14\u0E49\u0E1C\u0E25\u0E40\u0E1E\u0E34\u0E48\u0E21 50%"},chaang:{n:"\u0E0A\u0E49\u0E32\u0E07\u0E2B\u0E25\u0E07\u0E19\u0E49\u0E33",sp:1,d:"\u0E0A\u0E48\u0E27\u0E22\u0E25\u0E32\u0E01\u0E02\u0E2D\u0E07 \u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E44\u0E14\u0E49\u0E40\u0E1E\u0E34\u0E48\u0E21 50%"},sampao:{n:"\u0E0B\u0E32\u0E01\u0E2A\u0E33\u0E40\u0E20\u0E32",sp:1,d:"\u0E15\u0E48\u0E2D\u0E40\u0E1B\u0E47\u0E19\u0E1A\u0E49\u0E32\u0E19\u0E43\u0E2B\u0E0D\u0E48 \u0E19\u0E2D\u0E19\u0E44\u0E14\u0E49 6 \u0E04\u0E19 \u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21 120"}},xh=3,bs=["","\u0E17\u0E38\u0E48\u0E07\u0E23\u0E31\u0E1A\u0E19\u0E49\u0E33","\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E25\u0E32\u0E07\u0E19\u0E49\u0E33","\u0E1B\u0E48\u0E32\u0E08\u0E32\u0E01","\u0E15\u0E25\u0E32\u0E14\u0E19\u0E49\u0E33","\u0E1B\u0E32\u0E01\u0E2D\u0E48\u0E32\u0E27","\u0E40\u0E01\u0E32\u0E30\u0E41\u0E01\u0E49\u0E27\u0E2A\u0E38\u0E14\u0E02\u0E2D\u0E1A\u0E19\u0E49\u0E33"],je=(i,t,e=1)=>i.cells.filter(n=>n.k===t&&n.lv>=e).length,Rf=(i,t)=>i.cells.filter(e=>e.k&&e.lv>=t&&!xe[e.k].sp).length,Tx=[[],[["\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33",i=>[i.st.haul,5],"\u0E41\u0E15\u0E30\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E25\u0E2D\u0E22\u0E1C\u0E48\u0E32\u0E19\u0E21\u0E32 \u0E41\u0E1E\u0E08\u0E30\u0E40\u0E2B\u0E27\u0E35\u0E48\u0E22\u0E07\u0E15\u0E30\u0E02\u0E2D\u0E44\u0E1B\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E40\u0E2D\u0E07"],["\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49 6 \u0E0A\u0E48\u0E2D\u0E07",i=>[i.cells.length,6],"\u0E01\u0E14 \u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01 \u0E15\u0E48\u0E2D\u0E41\u0E1E \u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E02\u0E49\u0E32\u0E07\u0E41\u0E1E"],["\u0E15\u0E31\u0E49\u0E07\u0E42\u0E2D\u0E48\u0E07\u0E19\u0E49\u0E33\u0E1D\u0E19",i=>[je(i,"tum"),1],"\u0E01\u0E14 \u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E2D\u0E48\u0E07\u0E19\u0E49\u0E33\u0E1D\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E41\u0E1E\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07"],["\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07\u0E1B\u0E25\u0E32",i=>[je(i,"krachang"),1],"\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07\u0E1B\u0E25\u0E32\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E04\u0E19\u0E40\u0E1D\u0E49\u0E32 1 \u0E04\u0E19 \u0E40\u0E02\u0E32\u0E40\u0E14\u0E34\u0E19\u0E44\u0E1B\u0E40\u0E2D\u0E07"],["\u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19\u0E1E\u0E2D 4 \u0E04\u0E19",i=>[Wi(i),4],"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E19\u0E2D\u0E19\u0E40\u0E1E\u0E34\u0E48\u0E21 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E40\u0E14\u0E34\u0E21\u0E41\u0E25\u0E49\u0E27\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21"],["\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33",i=>[i.st.save,1],"\u0E40\u0E2B\u0E47\u0E19\u0E04\u0E19\u0E42\u0E1A\u0E01\u0E21\u0E37\u0E2D\u0E01\u0E25\u0E32\u0E07\u0E19\u0E49\u0E33\u0E44\u0E2B\u0E21 \u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E42\u0E22\u0E19\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E0A\u0E48\u0E27\u0E22"]],[["\u0E41\u0E1E\u0E01\u0E27\u0E49\u0E32\u0E07 12 \u0E0A\u0E48\u0E2D\u0E07",i=>[i.cells.length,12],"\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E35\u0E01"],["\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E14\u0E33\u0E19\u0E49\u0E33",i=>[je(i,"uu"),1],"\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E14\u0E33\u0E19\u0E49\u0E33\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E40\u0E21\u0E19\u0E39 \u0E2A\u0E23\u0E49\u0E32\u0E07"],["\u0E14\u0E33\u0E19\u0E49\u0E33\u0E2B\u0E32\u0E2A\u0E21\u0E1A\u0E31\u0E15\u0E34",i=>[i.st.dive,1],"\u0E41\u0E15\u0E30\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D \u0E41\u0E25\u0E49\u0E27\u0E01\u0E14 \u0E25\u0E07\u0E14\u0E33\u0E19\u0E49\u0E33"],["\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E28\u0E32\u0E25\u0E32\u0E17\u0E48\u0E32\u0E19\u0E49\u0E33",i=>[je(i,"sala"),1],"\u0E21\u0E35\u0E28\u0E32\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27\u0E40\u0E23\u0E37\u0E2D\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32\u0E08\u0E30\u0E41\u0E27\u0E30\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19"],["\u0E04\u0E19\u0E1A\u0E19\u0E41\u0E1E 5 \u0E04\u0E19",i=>[i.ppl.length,5],"\u0E21\u0E35\u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19\u0E27\u0E48\u0E32\u0E07 \u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E08\u0E30\u0E02\u0E36\u0E49\u0E19\u0E21\u0E32\u0E2D\u0E22\u0E39\u0E48\u0E14\u0E49\u0E27\u0E22\u0E44\u0E14\u0E49"],["\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E27\u0E32\u0E22\u0E40\u0E1C\u0E37\u0E2D\u0E01",i=>[je(i,"kwai"),1],"\u0E04\u0E27\u0E32\u0E22\u0E40\u0E1C\u0E37\u0E2D\u0E01\u0E15\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E19\u0E01\u0E2D\u0E07\u0E1F\u0E32\u0E07 \u0E41\u0E15\u0E30\u0E23\u0E31\u0E27\u0E46 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E36\u0E07\u0E02\u0E36\u0E49\u0E19\u0E41\u0E1E"]],[["\u0E41\u0E1E\u0E01\u0E27\u0E49\u0E32\u0E07 18 \u0E0A\u0E48\u0E2D\u0E07",i=>[i.cells.length,18],"\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E35\u0E01"],["\u0E44\u0E25\u0E48\u0E08\u0E23\u0E30\u0E40\u0E02\u0E49",i=>[i.st.croc,2],"\u0E08\u0E23\u0E30\u0E40\u0E02\u0E49\u0E21\u0E32\u0E07\u0E31\u0E1A\u0E41\u0E1E \u0E41\u0E15\u0E30\u0E23\u0E31\u0E27\u0E46 \u0E15\u0E35\u0E1D\u0E32\u0E2B\u0E21\u0E49\u0E2D\u0E44\u0E25\u0E48\u0E21\u0E31\u0E19"],["\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2B\u0E2D\u0E42\u0E04\u0E21\u0E44\u0E1F",i=>[je(i,"hokhom"),1],"\u0E44\u0E1F\u0E2A\u0E39\u0E07\u0E0A\u0E48\u0E27\u0E22\u0E43\u0E2B\u0E49\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E2B\u0E32\u0E40\u0E23\u0E32\u0E40\u0E08\u0E2D"],["\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E31\u0E49\u0E19\u0E2A\u0E2D\u0E07",i=>[Rf(i,2),2],"\u0E41\u0E15\u0E30\u0E2D\u0E32\u0E04\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E01\u0E14 \u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21"],["\u0E04\u0E19\u0E1A\u0E19\u0E41\u0E1E 8 \u0E04\u0E19",i=>[i.ppl.length,8],"\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E40\u0E1E\u0E34\u0E48\u0E21"]],[["\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E44\u0E14\u0E49\u0E40\u0E1A\u0E35\u0E49\u0E22",i=>[Math.floor(i.st.earn),120],"\u0E41\u0E15\u0E30\u0E40\u0E23\u0E37\u0E2D\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32\u0E17\u0E35\u0E48\u0E08\u0E2D\u0E14\u0E02\u0E49\u0E32\u0E07\u0E41\u0E1E \u0E41\u0E25\u0E49\u0E27\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E2B\u0E25\u0E37\u0E2D"],["\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E01\u0E31\u0E07\u0E2B\u0E31\u0E19\u0E25\u0E21",i=>[je(i,"kanghan"),1],"\u0E27\u0E32\u0E07\u0E01\u0E25\u0E32\u0E07\u0E01\u0E25\u0E38\u0E48\u0E21\u0E41\u0E1B\u0E25\u0E07\u0E1C\u0E31\u0E01\u0E01\u0E31\u0E1A\u0E01\u0E23\u0E30\u0E0A\u0E31\u0E07\u0E08\u0E30\u0E04\u0E38\u0E49\u0E21\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14"],["\u0E0A\u0E48\u0E27\u0E22\u0E0A\u0E49\u0E32\u0E07\u0E2B\u0E25\u0E07\u0E19\u0E49\u0E33",i=>[je(i,"chaang"),1],"\u0E0A\u0E49\u0E32\u0E07\u0E40\u0E01\u0E32\u0E30\u0E02\u0E2D\u0E19\u0E44\u0E21\u0E49\u0E25\u0E2D\u0E22\u0E21\u0E32 \u0E41\u0E15\u0E30\u0E23\u0E31\u0E27\u0E46 \u0E43\u0E2B\u0E49\u0E2A\u0E38\u0E14\u0E41\u0E23\u0E07"],["\u0E41\u0E1E\u0E01\u0E27\u0E49\u0E32\u0E07 26 \u0E0A\u0E48\u0E2D\u0E07",i=>[i.cells.length,26],"\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E35\u0E01"],["\u0E04\u0E19\u0E1A\u0E19\u0E41\u0E1E 12 \u0E04\u0E19",i=>[i.ppl.length,12],"\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E40\u0E1E\u0E34\u0E48\u0E21"]],[["\u0E1C\u0E48\u0E32\u0E19\u0E1E\u0E32\u0E22\u0E38\u0E43\u0E2B\u0E0D\u0E48",i=>[i.st.storm5||0,2],"\u0E41\u0E1E\u0E0A\u0E48\u0E2D\u0E07\u0E44\u0E2B\u0E19\u0E2A\u0E31\u0E48\u0E19 \u0E43\u0E2B\u0E49\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E14\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E25\u0E38\u0E14"],["\u0E14\u0E33\u0E19\u0E49\u0E33\u0E40\u0E08\u0E2D\u0E0B\u0E32\u0E01\u0E2A\u0E33\u0E40\u0E20\u0E32",i=>[je(i,"sampao"),1],"\u0E14\u0E33\u0E19\u0E49\u0E33\u0E17\u0E35\u0E48\u0E1B\u0E32\u0E01\u0E2D\u0E48\u0E32\u0E27 \u0E2B\u0E32\u0E0B\u0E32\u0E01\u0E2A\u0E33\u0E40\u0E20\u0E32\u0E17\u0E35\u0E48\u0E01\u0E49\u0E19\u0E2D\u0E48\u0E32\u0E27"],["\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21\u0E16\u0E36\u0E07\u0E0A\u0E31\u0E49\u0E19\u0E2A\u0E32\u0E21",i=>[Rf(i,3),2],"\u0E41\u0E15\u0E30\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E0A\u0E31\u0E49\u0E19\u0E2A\u0E2D\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"],["\u0E41\u0E1E\u0E01\u0E27\u0E49\u0E32\u0E07 34 \u0E0A\u0E48\u0E2D\u0E07",i=>[i.cells.length,34],"\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E35\u0E01"],["\u0E04\u0E19\u0E1A\u0E19\u0E41\u0E1E 16 \u0E04\u0E19",i=>[i.ppl.length,16],"\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E40\u0E1E\u0E34\u0E48\u0E21"]],[["\u0E41\u0E1E\u0E01\u0E27\u0E49\u0E32\u0E07 42 \u0E0A\u0E48\u0E2D\u0E07",i=>[i.cells.length,42],"\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E35\u0E01"],["\u0E04\u0E19\u0E1A\u0E19\u0E41\u0E1E 20 \u0E04\u0E19",i=>[i.ppl.length,20],"\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E40\u0E1E\u0E34\u0E48\u0E21"],["\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02 80",i=>[Math.floor(i.hap),80],"\u0E28\u0E32\u0E25\u0E32 \u0E25\u0E32\u0E19\u0E40\u0E25\u0E48\u0E19 \u0E04\u0E23\u0E31\u0E27 \u0E41\u0E25\u0E30\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E2B\u0E21\u0E2D\u0E0A\u0E48\u0E27\u0E22\u0E43\u0E2B\u0E49\u0E04\u0E19\u0E21\u0E35\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E38\u0E02"]]],_h=i=>Tx[i.ch].map(t=>{let[e,n]=t[1](i);return{t:t[0],x:Math.min(e,n),y:n,ok:e>=n,h:t[2]}}),Ax=["\u0E08\u0E38\u0E01","\u0E41\u0E01\u0E25\u0E30","\u0E40\u0E1B\u0E35\u0E22","\u0E42\u0E01\u0E4A\u0E30","\u0E41\u0E1E\u0E23","\u0E1A\u0E31\u0E27","\u0E1B\u0E31\u0E49\u0E19","\u0E02\u0E27\u0E31\u0E0D","\u0E17\u0E2D\u0E07\u0E14\u0E35","\u0E21\u0E30\u0E25\u0E34","\u0E2A\u0E32\u0E22\u0E1A\u0E31\u0E27","\u0E40\u0E23\u0E37\u0E2D\u0E07","\u0E0A\u0E1A\u0E32","\u0E01\u0E25\u0E49\u0E32","\u0E41\u0E15\u0E19","\u0E2D\u0E34\u0E48\u0E21","\u0E25\u0E33\u0E14\u0E27\u0E19","\u0E0A\u0E37\u0E48\u0E19","\u0E40\u0E1E\u0E0A\u0E23","\u0E1E\u0E25\u0E2D\u0E22","\u0E2B\u0E27\u0E32\u0E19","\u0E41\u0E01\u0E49\u0E27","\u0E40\u0E07\u0E34\u0E19","\u0E08\u0E31\u0E19\u0E17\u0E23\u0E4C","\u0E41\u0E2A\u0E07","\u0E2B\u0E34\u0E19","\u0E43\u0E1A\u0E1A\u0E31\u0E27","\u0E40\u0E01\u0E14","\u0E1E\u0E38\u0E14","\u0E14\u0E32\u0E27","\u0E2B\u0E19\u0E38\u0E48\u0E22","\u0E01\u0E49\u0E2D\u0E19","\u0E41\u0E15\u0E49\u0E27","\u0E1B\u0E25\u0E34\u0E27","\u0E04\u0E33","\u0E1D\u0E19"],Ro={pla:"\u0E2B\u0E32\u0E1B\u0E25\u0E32",suan:"\u0E17\u0E33\u0E2A\u0E27\u0E19",krua:"\u0E17\u0E33\u0E04\u0E23\u0E31\u0E27",chang:"\u0E07\u0E32\u0E19\u0E0A\u0E48\u0E32\u0E07",mo:"\u0E2B\u0E21\u0E2D\u0E22\u0E32"},Ex=Object.keys(Ro),Kn=Math.random,Ye=(i,t)=>i+Kn()*(t-i),Ms=i=>i[Kn()*i.length|0],Wi=i=>i.cells.reduce((t,e)=>t+(e.br?0:e.k==="ruen"?[0,2,4,7][e.lv]:e.k==="sampao"?6:0),0),Zr=i=>90+i.cells.reduce((t,e)=>t+(e.br?0:e.k==="yung"?70*e.lv:e.k==="sampao"?120:0),0),In=(i,t,e)=>i.cells.find(n=>n.x===t&&n.z===e),gh=(i,t,e)=>[[1,0],[-1,0],[0,1],[0,-1]].map(([n,s])=>In(i,t+n,e+s)).filter(Boolean),Io=i=>[5+Math.floor(i.cells.length/2.6),1+Math.floor(i.cells.length/16),0],Cx=i=>1-.1*Math.min(3,Math.max(0,...i.cells.filter(t=>t.k==="chang"&&!t.br&&t.on).map(t=>t.lv))),fr=(i,t,e=0)=>{let n=xe[t],s=Cx(i),r=e?1.2+e*.9:1+je(i,t)*.14;return n.c.map((a,o)=>Math.ceil((a*r+(e&&o===2?e*4:0))*s))},jn=(i,t)=>i.res.w>=t[0]&&i.res.r>=t[1]&&i.res.i>=t[2],Eo=(i,t)=>{i.res.w-=t[0],i.res.r-=t[1],i.res.i-=t[2]};function If(i){let t=i.ppl.map(n=>n.n),e=Ax.filter(n=>!t.includes(n));return{id:++i.uid,n:e.length?Ms(e):"\u0E19\u0E49\u0E2D\u0E07"+i.uid,s:Ms(Ex),h:Ms([1,2,3,3,4,6,6,9]),c:Kn()*8|0,b:Kn()*6|0,k:Kn()*4|0,job:0,ill:0}}function Po(){let i={v:1,ch:1,t:51,uid:0,res:{w:14,r:5,i:0,f:14,a:14,c:0},cells:[],ppl:[],hap:62,st:{haul:0,save:0,storm:0,croc:0,earn:0,dive:0,built:0},wx:"clear",wt:60,roof:0,nst:272,ncr:80,sel:{},end:0,cid:0},t=(e,n,s="")=>i.cells.push({id:++i.cid,x:e,z:n,k:s,lv:s?1:0});t(0,0,"ruen"),t(1,0),t(0,1),t(1,1);for(let e of["\u0E41\u0E1E\u0E23","\u0E08\u0E38\u0E01"]){let n=If(i);n.n=e,n.h=e==="\u0E08\u0E38\u0E01"?1:3,n.s=e==="\u0E08\u0E38\u0E01"?"pla":"suan",i.ppl.push(n)}return i}var Co=class{constructor(t){this.G=t||Po(),this.it=[],this.hk=[],this.lo=[],this.ev=[],this.croc=null,this.mer=null,this.acc=0,this.sp=2,this.uid=1,this.pr=16,this.storm=null,this.beast=null,this.bt=25,this.mt=0,this.G.cells.forEach(e=>{e.on=0}),this.assign();for(let e=0;e<5;e++){let n=this.spawn(["log","rope","log","fruit","log"][e]);n.x=-24+e*5}}e(t,e={}){this.ev.push({e:t,...e})}get night(){let t=this.G.t/170%1;return t>.78||t<.2?1:t>.7?(t-.7)/.08:t<.28?1-(t-.2)/.08:0}bounds(){let t=this.G.cells;return{x0:Math.min(...t.map(e=>e.x))*3.2-3.2/2,x1:Math.max(...t.map(e=>e.x))*3.2+3.2/2,z0:Math.min(...t.map(e=>e.z))*3.2-3.2/2,z1:Math.max(...t.map(e=>e.z))*3.2+3.2/2}}get maxHook(){return 2+(this.G.ch>2?1:0)+(this.G.ch>4?1:0)}get reach(){return 11+this.G.ch*.6}add(t,e,n){let s=this.G,r=t==="c"?1e6:Zr(s),a=s.res[t];return s.res[t]=Math.max(0,Math.min(Math.max(r,a),a+e)),!n&&e>0&&s.res[t]===a&&this.e("full",{k:t}),s.res[t]-a}spawn(t){let e=this.G,n=this.bounds(),r=Kn()<.72?n.z1+Ye(1.8,this.reach-1.5):n.z0-Ye(1.8,this.reach*.75),a=[["log",34],["rope",17],["fruit",14],["tum",9],["iron",e.ch>1?9:4],["chest",e.ch>1?3.4:1.2],["bundle",7]];if(!t){let l=Kn()*a.reduce((h,d)=>h+d[1],0);for(let[h,d]of a)if((l-=d)<0){t=h;break}t=t||"log"}let o={log:["w",Ye(4,7)],rope:["r",Ye(2,4)],fruit:["f",Ye(4,7)],tum:["a",Ye(6,10)],iron:["i",Ye(2,4)],chest:["c",Ye(8,16)],bundle:["w",Ye(7,11)]}[t],c={id:this.uid++,k:t,x:-34,z:r,v:Ye(1.5,2.1),a:Kn()*6,r:o?o[0]:"",n:o?Math.round(o[1]):0,st:0};return t==="man"&&(c.p=If(e),c.v=1.35),this.it.push(c),c}hook(t){let e=this.it.find(r=>r.id===t);if(!e||e.st)return!1;if(e.k==="beast")return this.pull();if(this.hk.length>=this.maxHook)return this.e("busy"),!1;let n=this.edge(e.x,e.z),s=Math.hypot(e.x-n.x,e.z-n.z);return s>this.reach+2.5?(this.e("far"),!1):(e.st=1,this.hk.push({o:e,p:n,t:0,d:s,ph:0}),this.e("throw",{x:n.x,z:n.z,o:e}),!0)}edge(t,e){let n=null,s=1e9;for(let r of this.G.cells){let a=Math.max(r.x*3.2-1.6,Math.min(r.x*3.2+1.6,t)),o=Math.max(r.z*3.2-3.2/2,Math.min(r.z*3.2+3.2/2,e)),c=Math.hypot(a-t,o-e);c<s&&(s=c,n={x:a,z:o,c:r})}return n}land(t){let e=this.G;if(this.it=this.it.filter(s=>s!==t),t.k==="man"){if(e.ppl.length>=Wi(e)){this.e("nobed");return}t.p.x0=t.x,t.p.z0=t.z,e.ppl.push(t.p),e.st.save++,this.assign(),this.e("save",{p:t.p});return}let n=Math.round(t.n*(je(e,"chaang")?1.5:1));this.add(t.r,n),e.st.haul++,this.e("got",{r:t.r,n,x:t.x,z:t.z,k:t.k})}assign(){let t=this.G;for(let s of t.ppl)if(s.job){let r=t.cells.find(a=>a.id===s.job);(!r||r.off||r.br||s.ill||!r.k||!xe[r.k].wk)&&(s.job=0)}let e=t.res.f<t.ppl.length*2,n=t.cells.filter(s=>s.k&&xe[s.k].wk&&!s.off&&!s.br&&!t.ppl.some(r=>r.job===s.id)).sort((s,r)=>{let a=o=>["krachang","phak"].includes(o.k)?e?0:1:o.k==="mo"?t.ppl.some(c=>c.ill)?0:4:o.k==="krua"?2:3;return a(s)-a(r)});for(let s of n){let r=t.ppl.filter(a=>!a.job&&!a.ill);if(!r.length)break;(r.find(a=>a.s===xe[s.k].g)||r[0]).job=s.id}for(let s of t.cells)s.on=s.k&&!s.br&&!s.off&&(!xe[s.k].wk||t.ppl.some(r=>r.job===s.id))?1:0}wind(t){let e=0;for(let n of this.G.cells)n.k==="kanghan"&&!n.br&&Math.abs(n.x-t.x)<2&&Math.abs(n.z-t.z)<2&&(e=Math.max(e,n.lv));return 1+e*.25}rate(t){if(!t.on)return null;let e=this.G,n=t.lv,s=e.ppl.find(o=>o.job===t.id),r=(s&&s.s===xe[t.k].g?1.4:1)*(.65+Math.min(1,e.hap/80)*.4)*this.wind(t),a=this.wx==="rain"||this.wx==="storm";switch(t.k){case"tum":return["a",[0,8,17,28][n]*(a?4:1)];case"krachang":return["f",[0,8,17,28][n]*r];case"phak":return["f",[0,7,15,25][n]*r*(je(e,"kwai")?1.5:1)];case"pet":return["f",[0,5,11,18][n]*this.wind(t)];case"chang":return["i",[0,5,10,16][n]*r]}return null}get wx(){return this.G.wx}use(){let t=this.G,e=Math.max(0,...t.cells.filter(n=>n.k==="krua"&&n.on).map(n=>[0,.2,.35,.5][n.lv]));return{f:t.ppl.length*2.4*(1-e),a:t.ppl.length*2.2}}days(){let t=this.G,e=this.use();return Math.min(t.res.f/Math.max(.1,e.f),t.res.a/Math.max(.1,e.a))}net(t){let e=0;for(let s of this.G.cells){let r=this.rate(s);r&&r[0]===t&&(e+=r[1])}let n=this.use();return e-(n[t]||0)}hapT(){let t=this.G,e=s=>Math.max(0,...t.cells.filter(r=>r.k===s&&r.on).map(r=>r.lv)),n=54+(e("sala")?8+e("sala")*4:0)+(e("len")?6+e("len")*4:0)+(e("krua")?3+e("krua")*2:0)+(e("mo")?4:0)+je(t,"chaang")*3+je(t,"kwai")*2;return t.res.f<=0&&(n-=28),t.res.a<=0&&(n-=28),t.ppl.length>Wi(t)&&(n-=14),n-=t.ppl.filter(s=>s.ill).length*3,Math.max(5,Math.min(100,n))}step(t){let e=this.G;if(this.mv){this.mv.t+=t,this.drift(t*5),this.mv.t>5.5&&(e.ch=this.mv.ch,this.mv=null,e.nst=e.t+170*(e.ch===5?.5:1.2),e.ncr=60,this.it=[],this.bt=30,this.e("arrive",{ch:e.ch}));return}e.t+=t,this.acc+=t,this.acc>=1&&(this.acc-=1,this.tick());let n=!!this.storm;this.sp-=t*(this.boom>0?3:n?.4:1),this.boom>0&&(this.boom-=t),this.sp<=0&&(this.sp=Ye(2.4,4.2),this.it.length<14&&this.spawn());let s=Wi(e)-e.ppl.length,r=Math.max(0,...e.cells.filter(a=>a.k==="hokhom"&&!a.br).map(a=>a.lv));this.pr-=t*(1+r*.6),this.pr<=0&&(this.pr=Ye(44,68),s>0&&e.ppl.length<30&&!this.it.some(a=>a.k==="man")&&!n&&this.e("man",{o:this.spawn("man")})),this.drift(t*(n?1.5:1));for(let a of this.hk)if(a.t+=t,!a.ph)a.t>=a.d/26+.12&&(a.ph=1,a.t=0,a.sx=a.o.x,a.sz=a.o.z,this.e("splash",{x:a.o.x,z:a.o.z}));else{let o=Math.min(1,a.t/(a.d/11+.25));a.o.x=a.sx+(a.p.x-a.sx)*o,a.o.z=a.sz+(a.p.z-a.sz)*o,o>=1&&(a.x=1,this.land(a.o))}this.hk=this.hk.filter(a=>!a.x),this.weather(t),this.crocs(t),this.beasts(t)}drift(t){for(let e of this.it)if(!e.st&&e.k!=="beast"){e.x+=e.v*t,e.a+=t*.3;let n=this.bounds();if(e.x>34&&(e.x9=1),e.x>n.x0-1.5&&e.x<n.x1+1.5){let s=this.edge(e.x,e.z);Math.hypot(e.x-s.x,e.z-s.z)<1.4&&(e.z+=(e.z>=(n.z0+n.z1)/2?1:-1)*t*2.4)}}this.it=this.it.filter(e=>!e.x9)}tick(){let t=this.G;for(let r of t.cells){let a=this.rate(r);if(a&&this.add(a[0],a[1]/170,1),r.k==="yo"&&r.on&&(r.yt=(r.yt||0)+1,r.yt>=[0,13,9,6][r.lv]/this.wind(r))){r.yt=0;let o={log:["w",5],rope:["r",2],fish:["f",3]}[Ms(["log","log","rope","fish"])],c=Math.round(o[1]*(1+.2*r.lv));this.add(o[0],c),t.st.haul++,this.e("yo",{c:r,r:o[0],n:c})}}let e=this.use();this.add("f",-e.f/170,1),this.add("a",-e.a/170,1),t.hap+=(this.hapT()-t.hap)*.025;let n=t.cells.some(r=>r.k==="mo"&&r.on);for(let r of t.ppl)r.ill>0&&(r.ill-=n?4:1,r.ill<=0&&(r.ill=0,this.e("well",{p:r})));this.assign();for(let r of["f","a"])t.res[r]<=0&&!(this["w"+r]>t.t)&&(this["w"+r]=t.t+45,this.e("low",{k:r}));if(this.mer)this.mer.t-=1,this.mer.t<=0&&(this.mer=null,this.e("merout"));else if(t.cells.some(r=>r.k==="sala"&&!r.br)&&!this.storm){let r=Math.floor(t.t/170),a=t.t/170%1;a>.36&&a<.6&&t.md!==r&&(t.md=r,this.mer={t:70},this.e("merin"))}let s=_h(t);s.every(r=>r.ok)&&!t.rdy?(t.rdy=1,t.ch<6?this.e("ready"):t.end||(t.end=1,this.e("end"))):s.every(r=>r.ok)||(t.rdy=0)}weather(t){let e=this.G;if(this.storm){let n=this.storm;if(n.t+=t,n.n-=t,n.n<=0&&n.t<n.T-7){n.n=Ye(...n.g);let s=e.cells.filter(r=>gh(e,r.x,r.z).length<4&&!r.br&&!this.lo.some(a=>a.c===r));if(s.length&&this.lo.length<5){let r=Ms(s);this.lo.push({c:r,t:0,T:e.ch<3?11:9}),this.e("loose",{c:r})}}for(let s of this.lo)s.t+=t,s.t>s.T&&(s.x=1,this.lose(s.c));this.lo=this.lo.filter(s=>!s.x),n.t>n.T&&(this.storm=null,this.lo=[],e.wx="rain",e.wt=22,this.boom=26,e.st.storm++,e.ch===5&&(e.st.storm5=(e.st.storm5||0)+1),e.nst=e.t+170*(e.ch===5?Ye(.7,1):Ye(1.7,2.6)),this.e("calm"));return}if(e.ch>1&&e.t>e.nst-16&&!this.warn&&(this.warn=1,e.wx="cloud",e.wt=99,this.e("warn")),e.ch>1&&e.t>e.nst){this.warn=0,e.wx="storm",this.mer=null,this.storm={t:0,T:32+e.ch*3,n:4,g:e.ch===5?[2.6,4]:e.ch<3?[6,8]:[4,6]},this.e("storm");return}if(!this.warn&&(e.wt-=t,e.wt<=0)){let n=Kn();e.wx=n<.5?"clear":n<.72?"cloud":"rain",e.wt=e.wx==="rain"?Ye(24,40):Ye(45,90),this.e("wx",{k:e.wx})}}lose(t){let e=this.G;if(t.k){if(t.br=1,this.assign(),this.e("broke",{c:t}),Kn()<.4){let n=Ms(e.ppl);n.ill||(n.ill=110,this.e("sick",{p:n}))}}else e.cells.length>6&&this.safe(t)?(e.cells=e.cells.filter(n=>n!==t),this.e("gone",{c:t})):this.e("held",{c:t})}safe(t){let e=this.G.cells.filter(r=>r!==t),n=new Set([e[0].id]),s=[e[0]];for(;s.length;){let r=s.pop();for(let a of e)!n.has(a.id)&&Math.abs(r.x-a.x)+Math.abs(r.z-a.z)===1&&(n.add(a.id),s.push(a))}return n.size===e.length}tie(t){let e=this.lo.find(n=>n.c===t);return e?(this.lo=this.lo.filter(n=>n!==e),this.G.res.r>=1&&(this.G.res.r-=1),this.e("tied",{c:t}),!0):!1}crocs(t){let e=this.G;if(this.croc){let n=this.croc;if(n.t+=t,n.ph===0){let s=Math.min(1,n.t/6);n.x=n.sx+(n.tx-n.sx)*s,n.z=n.sz+(n.tz-n.sz)*s,s>=1&&(n.ph=1,n.t=0,this.e("bite",{c:n.c}))}else n.ph===1?n.t>11&&(this.lose(n.c),n.ph=2,n.t=0):(n.x+=t*5*(n.tx>=0?1:-1),n.z+=t*4*(n.tz>=0?1:-1),n.t>4&&(this.croc=null));return}if(!(e.ch<3||this.storm)&&(e.ncr-=t,e.ncr<=0)){e.ncr=Ye(70,120);let n=e.cells.filter(h=>gh(e,h.x,h.z).length<4&&!h.br);if(!n.length)return;let s=Ms(n.filter(h=>!In(e,h.x,h.z+1)).length?n.filter(h=>!In(e,h.x,h.z+1)):n),r=!In(e,s.x,s.z+1),a=r?1:In(e,s.x,s.z-1)?0:-1,o=a?0:In(e,s.x+1,s.z)?-1:1,c=s.x*3.2+o*3.5,l=s.z*3.2+a*3.5;this.croc={c:s,ph:0,t:0,hp:6,tx:c,tz:l,sx:c+o*20-9,sz:l+a*20,x:c+o*20-9,z:l+a*20,dx:o,dz:a},this.e("croc")}}hitCroc(){let t=this.croc;return!t||t.ph===2?!1:(t.hp--,this.e("bang",{x:t.x,z:t.z}),t.hp<=0&&(t.ph=2,t.t=0,this.G.st.croc++,this.add("f",4),this.e("scared",{x:t.x,z:t.z})),!0)}beasts(t){let e=this.G,n=e.ch===2&&!je(e,"kwai")&&e.ppl.length>=4?"kwai":e.ch===4&&!je(e,"chaang")&&e.ppl.length>=9?"chaang":"";if(this.beast){let s=this.beast;s.p=Math.max(0,s.p-t*.055);let r=this.bounds();if(s.z=s.z0+(r.z1+1.2-s.z0)*s.p,s.x+=((s.x<r.x0?1.6:0)+((r.x0+r.x1)/2-s.x)*.15)*t,s.t+=t,s.p>=1){this.it=this.it.filter(a=>a!==s),this.beast=null,this.special(s.b);return}s.t>50&&(this.it=this.it.filter(a=>a!==s),this.beast=null,this.bt=40,this.e("beastout"));return}if(!(!n||this.storm)&&(this.bt-=t,this.bt<=0)){let s=this.bounds();this.beast={id:this.uid++,k:"beast",b:n,x:-26,z0:s.z1+9,z:s.z1+9,v:0,a:0,p:0,t:0,st:0},this.it.push(this.beast),this.bt=40,this.e("beast",{b:n})}}pull(){let t=this.beast;return t?(t.p+=t.b==="chaang"?.065:.085,this.e("heave",{x:t.x,z:t.z}),!0):!1}special(t){let e=this.G,n=e.cells.find(s=>!s.k);if(!n){let s=this.open()[0];if(!s)return;n={id:++e.cid,x:s[0],z:s[1],k:"",lv:0},e.cells.push(n)}n.k=t,n.lv=1,this.assign(),this.e("special",{k:t,c:n})}open(){let t=this.G,e=new Set,n=[];for(let s of t.cells)for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=s.x+r,c=s.z+a,l=o+","+c;Math.abs(o)<=5&&Math.abs(c)<=5&&!e.has(l)&&!In(t,o,c)&&(e.add(l),n.push([o,c]))}return n.sort((s,r)=>s[0]*s[0]+s[1]*s[1]-r[0]*r[0]-r[1]*r[1])}floor(t,e){let n=this.G,s=Io(n);if(In(n,t,e)||!gh(n,t,e).length||Math.abs(t)>5||Math.abs(e)>5)return"\u0E15\u0E49\u0E2D\u0E07\u0E15\u0E48\u0E2D\u0E15\u0E34\u0E14\u0E01\u0E31\u0E1A\u0E41\u0E1E\u0E40\u0E14\u0E34\u0E21";if(!jn(n,s))return"\u0E02\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D";Eo(n,s);let r={id:++n.cid,x:t,z:e,k:"",lv:0};return n.cells.push(r),this.e("floor",{c:r}),""}build(t,e){let n=this.G,s=xe[e];if(!t||t.k)return"\u0E0A\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E21\u0E35\u0E02\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27";if(s.ch>n.ch)return"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1B\u0E25\u0E14\u0E25\u0E47\u0E2D\u0E01";let r=fr(n,e);return jn(n,r)?(Eo(n,r),t.k=e,t.lv=1,t.br=0,t.off=0,n.st.built++,this.assign(),this.e("built",{c:t}),""):"\u0E02\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D"}up(t){let e=this.G;if(!t.k||xe[t.k].sp||t.lv>=xh||t.br)return"\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49";let n=fr(e,t.k,t.lv);return jn(e,n)?(Eo(e,n),t.lv++,this.assign(),this.e("built",{c:t,up:1}),""):"\u0E02\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D"}fixCost(t){return[Math.ceil((xe[t.k].c?xe[t.k].c[0]:20)*.3),1,0]}fix(t){if(!t.br)return"";let e=this.fixCost(t);return jn(this.G,e)?(Eo(this.G,e),t.br=0,this.assign(),this.e("built",{c:t,up:1}),""):"\u0E02\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D"}raze(t){if(!t.k||xe[t.k].sp)return;let e=xe[t.k].c;this.add("w",Math.floor(e[0]*.5),1),t.k="",t.lv=0,t.br=0,t.off=0,this.assign(),this.e("razed",{c:t})}move(t,e){if(!t.k||e.k)return!1;for(let n of["k","lv","br","off","yt"])e[n]=t[n],t[n]=n==="k"?"":0;for(let n of this.G.ppl)n.job===t.id&&(n.job=e.id);return this.assign(),this.e("built",{c:e,up:1}),!0}trade(t){let e=vh[t],n=this.G;return!this.mer||n.res[e.a]<e.x?!1:e.b!=="c"&&n.res[e.b]>=Zr(n)?(this.e("full",{k:e.b}),!1):(this.add(e.a,-e.x),this.add(e.b,e.y),e.b==="c"&&(n.st.earn+=e.y),this.e("trade"),!0)}go(){let t=this.G;return!t.rdy||t.ch>=6||this.storm||this.mv?!1:(this.mv={t:0,ch:t.ch+1},t.rdy=0,this.mer=null,this.croc=null,this.warn=0,this.e("sail",{ch:t.ch+1}),!0)}dive(t){for(let e in t)"wrifac".includes(e)&&this.add(e,t[e],1);this.G.st.dive++,t.sampao&&!je(this.G,"sampao")&&this.special("sampao"),this.e("dived")}away(t){let e=this.G,n=Math.min(t,6*3600)/170*.35;if(n<.15)return null;let s={};for(let o of["f","a","i"]){let c=this.net(o)*Math.min(n,12),l=e.res[o];e.res[o]=c>=0?Math.max(l,Math.min(Zr(e),l+c)):Math.max(Math.min(l,e.ppl.length*2),l+c),s[o]=Math.round(e.res[o]-l)}let r=e.cells.filter(o=>o.k==="yo"&&o.on).reduce((o,c)=>o+c.lv,0),a=Math.min(60,Math.round(Math.min(n,12)*(4+r*6)));s.w=Math.round(this.add("w",a,1));for(let o of e.ppl)o.ill=0;return s}save(){let{sel:t,...e}=this.G;return JSON.parse(JSON.stringify(e))}},vh=[{a:"f",x:10,b:"c",y:7},{a:"w",x:10,b:"c",y:6},{a:"a",x:10,b:"c",y:5},{a:"c",x:6,b:"r",y:6},{a:"c",x:9,b:"i",y:5},{a:"c",x:8,b:"w",y:14}];function Jr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Se,l=0;for(let h=0;h<i.length;++h){let d=i[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Pf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][p]);let g=Pf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ne(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){let _=h.getComponent(p,g);o.setComponent(p+d,g,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Lo(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},l={},h=[],d=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let y=0,v=o.length;y<v;y++){let x=o[y],R=i.attributes[x];c[x]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let T=i.morphAttributes[x];T&&(l[x]||(l[x]=[]),T.forEach((E,P)=>{let S=new E.array.constructor(E.count*E.itemSize);l[x][P]=new E.constructor(S,E.itemSize,E.normalized)}))}let u=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=u*_;for(let y=0;y<r;y++){let v=n?n.getX(y):y,x="";for(let R=0,T=o.length;R<T;R++){let E=o[R],P=i.getAttribute(E),S=P.itemSize;for(let M=0;M<S;M++)x+=`${~~(P[d[M]](v)*_+m)},`}if(x in e)h.push(e[x]);else{for(let R=0,T=o.length;R<T;R++){let E=o[R],P=i.getAttribute(E),S=i.morphAttributes[E],M=P.itemSize,C=c[E],k=l[E];for(let z=0;z<M;z++){let G=d[z],Z=p[z];if(C[Z](a,P[G](v)),S)for(let H=0,st=S.length;H<st;H++)k[H][Z](a,S[H][G](v))}}e[x]=a,h.push(a),a++}}let f=i.clone();for(let y in i.attributes){let v=c[y];if(f.setAttribute(y,new v.constructor(v.array.slice(0,a*v.itemSize),v.itemSize,v.normalized)),y in l)for(let x=0;x<l[y].length;x++){let R=l[y][x];f.morphAttributes[y][x]=new R.constructor(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return f.setIndex(h),f}var Rx=new ce,Ix=new hn,Lf=i=>new Bt(i),$=(i,t=0,e=0,n=0,s=0,r=0,a=0,o=1)=>i.applyMatrix4(Rx.makeRotationFromEuler(Ix.set(s,r,a)).scale(Array.isArray(o)?new D(...o):new D(o,o,o)).setPosition(t,e,n)),qt=(i,t=10,e=8)=>new ze(i,t,e),yi=(i,t,e=7)=>new yo(i,t,2,e),gn=(i,t,e,n=9)=>new xi(i,t,e,n),Tn=(i,t,e=7)=>new _i(i,t,e),$e=(i,t,e)=>new gi(i,t,e,1,1,1),un=(i,t,e=6.2832,n=5,s=14)=>new ar(i,t,n,s,e),dr=(i,t=11)=>new gs(i.map(e=>new ft(...e)),t),Df=i=>i.index?i.toNonIndexed():i,yh=class{constructor(){this.L=[]}a(t,e={}){t=Df(t);let n=t.attributes.position.count,s=Lf(e.c||"#fff"),r=new Float32Array(n*3),a=new Float32Array(n*4),o=new Float32Array(n*3);for(let c=0;c<n;c++)r.set([s.r,s.g,s.b],c*3),a.set([e.s||0,e.j||0,e.k||0,e.v||0],c*4),o.set(e.p||[0,0,0],c*3);return e.s!==5&&t.setAttribute("uv",new ne(new Float32Array(n*2).fill(-1),2)),t.setAttribute("color",new ne(r,3)),t.setAttribute("aD",new ne(a,4)),t.setAttribute("aP",new ne(o,3)),this.L.push(t),this}out(){return Jr(this.L)}},ti=.62,Uf=.3,Do=1.02,Kr=1.14;function Nf(){let i=new yh,t=[0,Kr,0];for(let a of[1,-1]){let o=a>0?1:2,c=[a*.15,ti,0];i.a($(yi(.115,.16),a*.15,ti-.12,0),{s:2,j:o,p:c}),i.a($(yi(.088,.14),a*.15,ti-.3,0),{s:3,j:o,p:c}),i.a($(yi(.092,.18),a*.15,ti-.42,0),{s:1,j:o,k:1,p:c}),i.a($(qt(.13),a*.15,ti-.56,.06,0,0,0,[.85,.55,1.35]),{c:"#2a2320",j:o,k:1,p:c});let l=[a*.27,Do,0],h=a>0?3:4;i.a($(yi(.095,.12),a*.33,Do-.07,0,0,0,a*.5),{s:1,j:h,p:l}),i.a($(yi(.068,.2),a*.42,Do-.23,0,0,0,a*.35),{s:3,j:h,p:l}),i.a($(qt(.095),a*.48,Do-.38,0),{s:3,j:h,p:l})}i.a($(dr([[.02,0],[.2,0],[.24,.1],[.25,.26],[.2,.4],[.09,.46],[.01,.47]]),0,ti+.02,0,0,0,0,[1.08,1,.82]),{s:1,j:6}),i.a($(gn(.235,.245,.12),0,ti+.02,0,0,0,0,[1,1,.85]),{s:2,j:6}),i.a($($e(.09,.34,.02),0,ti+.27,.205,-.06),{s:2,j:6}),i.a($(un(.115,.03),0,Kr-.06,0,1.57),{s:2,j:6});let e=qt(.42,18,14);{let a=e.attributes.uv,o=e.attributes.position;for(let c=0;c<a.count;c++){let l=o.getX(c),h=o.getY(c);o.getZ(c)>.02?a.setXY(c,.5+l/.86,.5+h/.86):a.setXY(c,-1,-1)}}i.a($(e,0,Kr+.36,0,0,0,0,[1,.96,.95]),{s:5,j:5,p:t});for(let a of[-1,1])i.a($(qt(.09),a*.41,Kr+.33,0,0,0,0,[.6,1,1]),{s:3,j:5,p:t});let n=(a,o,c={})=>i.a(a,{s:4,j:5,p:t,v:o,...c}),s=Kr+.36,r=(a,o,c=[1.04,1,1.02])=>n($(new ze(.43,14,7,0,6.2832,0,a),0,s,-.015,-.22,0,0,c),o);r(1,1),n($(qt(.15),0,s+.5,-.02),1),n($(un(.1,.035),0,s+.41,-.01,1.57),1,{s:2}),n($(Tn(.06,.2),0,s+.68,-.02),1);for(let a of[-1,1])n($(qt(.2),a*.33,s+.28,-.02),2),n($(Tn(.09,.3),a*.5,s+.22,-.04,0,0,-a*2),2),n($(un(.09,.03),a*.4,s+.26,-.03,0,1.57,0),2,{s:2});r(.8,2),r(1.35,3);for(let a=0;a<5;a++)n($(qt(.12-a*.014),.02,s-.02-a*.14,-.42-a*.05),3);n($(qt(.07),.02,s-.7,-.66),3,{s:2});for(let a of[-1,0,1])n($(Tn(.12,.2),a*.17,s+.26,.33,2.7),3);r(.62,4,[1,1,1]);for(let a=0;a<4;a++)n($(Tn(.09,.34),(a-1.5)*.1,s+.5,-.02+Math.abs(a-1.5)*-.05,-.2,0,-(a-1.5)*.3),4);return n($(dr([[.64,-.02],[.62,.03],[.36,.17],[.12,.32],[.01,.36]]),0,s+.2,0),6),n($(un(.36,.03),0,s+.33,0,1.57),6,{s:2}),n($(new ze(.44,20,8,0,6.2832,0,1.12),0,s,-.01,-.15),9),n($(un(.4,.055),0,s+.17,-.02,1.45),9),n($(Tn(.09,.28),.3,s+.14,-.36,-2.3),9),n($(Tn(.08,.26),.16,s+.1,-.42,-2.5),9),i.out()}function Ff(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=512/2;[[0,0],[1,0],[0,1],[1,1]].forEach(([r,a],o)=>{e.save(),e.translate(r*n+n/2,a*n+n/2),e.lineCap="round";let c=l=>{if(o===3){e.strokeStyle="#1a1210",e.lineWidth=8;for(let h of[-1,1])e.beginPath(),e.moveTo(l-14,-14*h-2),e.lineTo(l+14,14*h-2),e.stroke();return}if(o===1){e.strokeStyle="#1a1210",e.lineWidth=9,e.beginPath(),e.arc(l,6,17,Math.PI*1.12,Math.PI*1.88),e.stroke();return}e.fillStyle="#fff",e.beginPath(),e.ellipse(l,0,19,o===2?25:23,0,0,7),e.fill(),e.fillStyle="#1a1210",e.beginPath(),e.ellipse(l+(l<0?3:-3),2,12,17,0,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(l+(l<0?7:1),-6,5.5,0,7),e.fill()};c(-34),c(34),e.strokeStyle="#1a1210",e.lineWidth=8;for(let l of[-1,1]){e.beginPath();let h=o===2?10:o===3?-6:0;e.moveTo(l*17,-34+h),e.lineTo(l*52,-38-h*.8),e.stroke()}e.fillStyle="rgba(240,110,90,.4)";for(let l of[-1,1])e.beginPath(),e.ellipse(l*58,30,15,9,0,0,7),e.fill();o===0?(e.lineWidth=7,e.beginPath(),e.arc(0,34,17,.35,2.8),e.stroke()):o===3?(e.lineWidth=7,e.beginPath(),e.moveTo(-18,50),e.quadraticCurveTo(-9,38,0,50),e.quadraticCurveTo(9,60,18,48),e.stroke()):(e.fillStyle="#7a1a1a",e.beginPath(),e.ellipse(0,46,o===2?25:22,o===2?25:18,0,0,o===2?7:Math.PI),o===1&&e.closePath(),e.fill(),e.fillStyle="#ff8a80",e.beginPath(),e.ellipse(0,o===2?60:56,12,7,0,0,7),e.fill(),o===2&&(e.fillStyle="#fff",e.fillRect(-14,24,28,8))),e.restore()});let s=new fo(t);return s.flipY=!1,s.anisotropy=4,s}var wn=class{constructor(){this.L=[]}a(t,e){t=Df(t);let n=t.attributes.position.count,s=Lf(e),r=new Float32Array(n*3);for(let a=0;a<n;a++)r.set([s.r,s.g,s.b],a*3);return t.setAttribute("color",new ne(r,3)),t.deleteAttribute("uv"),this.L.push(t),this}out(){return Jr(this.L)}},vi=(i,t,e=20)=>new or(new ms(i.map(n=>new D(...n))),e,t,8),Xi={khang(){let i=new wn;i.a(dr([[.01,-1],[.12,-.8],[.7,-.1],[1,.35],[.95,.6],[.5,.78],[.16,.85],[.14,1.2],[.01,1.22]]),"#c8702a"),i.a($(un(.98,.07),0,.42,0,1.57),"#ffd84a"),i.a($(un(.62,.06),0,-.14,0,1.57),"#e0342a");for(let t=0;t<6;t++)i.a($(qt(.12),Math.cos(t*1.047)*.92,.5,Math.sin(t*1.047)*.92),t%2?"#fff":"#2a9be0");return i.out()},bang(){let i=new wn;i.a($(gn(.34,.34,2.6),0,0,0,1.57),"#e0342a"),i.a($(Tn(.36,.9),0,0,1.75,1.57),"#ffd84a");for(let t=0;t<4;t++)i.a($(un(.35,.05),0,0,-1.1+t*.7),t%2?"#fff":"#ffd84a");i.a($(gn(.06,.09,4.6),0,-.42,-1.6,1.57),"#b98a4a");for(let t=0;t<3;t++){let e=t*2.09;i.a($($e(.06,.8,.7),Math.sin(e)*.5,Math.cos(e)*.5,-1.1,0,0,-e),"#2a9be0")}return i.out()},croc(){let i=new wn,t="#3f9a4a",e="#2c7438";i.a($(qt(1),0,1,0,0,0,0,[.95,.75,1.8]),t),i.a($(qt(.9),0,.8,.1,0,0,0,[.85,.6,1.6]),"#cfe08a"),i.a($(qt(.62),0,1.35,1.75,0,0,0,[1,.85,1]),t),i.a($($e(.85,.26,1.7),0,1.42,2.7,-.22),t),i.a($($e(.76,.2,1.6),0,.98,2.6,.12),"#cfe08a");for(let s of[-1,1]){i.a($(qt(.22),s*.34,1.86,1.8),"#fff"),i.a($(qt(.11),s*.36,1.88,1.98),"#1a1210");for(let r=0;r<6;r++)i.a($(Tn(.07,.2,6),s*.36,1.24+r*.045,2.05+r*.24,3.14),"#fff");for(let r of[-.9,.9])i.a($(yi(.2,.5),s*.95,.45,r,0,0,s*.6),e),i.a($(qt(.24),s*1.18,.14,r+.12,0,0,0,[1,.5,1.3]),e)}for(let s=0;s<6;s++)i.a($(Tn(.17,.36,6),0,1.78-Math.abs(s-2)*.08,1-s*.5),e);let n=[[0,1,-1.5],[.2,1,-2.6],[1.1,1.2,-3.5],[2.3,1.6,-3.6]];return i.a(vi(n,.42),t),i.a($(qt(.42),2.3,1.6,-3.6),t),i.a($(Tn(.4,1.5),3,1.85,-3.4,0,0,-1.2),t),i.out()},kite(){let i=new wn,t=new Hr;t.moveTo(0,2.2);for(let[e,n]of[[.5,.8],[2.2,.5],[.7,-.1],[.5,-1.5],[0,-.8],[-.5,-1.5],[-.7,-.1],[-2.2,.5],[-.5,.8]])t.lineTo(e,n);i.a(new Mo(t,{depth:.08,bevelEnabled:!1}),"#fff2d8");for(let[e,n,s]of[[0,.9,"#e0342a"],[1.1,.4,"#2a9be0"],[-1.1,.4,"#2a9be0"],[0,-.4,"#ffd84a"]])i.a($(gn(.26,.26,.12),e,n,.05,1.57),s);i.a(vi([[0,-.8,0],[.5,-2,0],[-.4,-3,0],[.3,-4,0]],.05),"#e0342a");for(let e=0;e<4;e++)i.a($(Tn(.2,.4,4),[.45,0,-.35,.2][e],-1.8-e*.65,0,0,0,e%2?1.2:-1.2),["#ff5aa8","#ffd84a","#2fae7a","#2a9be0"][e]);return i.out()},chang(){let i=new wn,t="#9aa0c0",e="#7a80a4";i.a($(qt(1.5),0,2.3,-.3,0,0,0,[1,.95,1.25]),t),i.a($(qt(1.05),0,3.2,1.6),t);for(let n of[-1,1]){i.a($(qt(.85),n*1.1,3.3,1.3,0,n*-.5,0,[.95,1.1,.16]),e),i.a($(qt(.6),n*1.08,3.25,1.4,0,n*-.5,0,[.8,1,.14]),"#ffb0c0"),i.a($(qt(.2),n*.45,3.55,2.4),"#fff"),i.a($(qt(.11),n*.46,3.56,2.57),"#1a1210"),i.a(vi([[n*.4,2.8,2.3],[n*.55,2.4,2.9],[n*.5,2.7,3.4]],.11,10),"#fff6dc");for(let s of[-1.3,.8])i.a($(gn(.45,.5,1.6),n*.8,.8,s),t),i.a($(gn(.52,.54,.2),n*.8,.1,s),"#fff")}return i.a(vi([[0,3,2.5],[0,2.2,3.1],[0,1.6,3.3],[0,1.5,3.9],[0,2,4.2]],.26),t),i.a(vi([[0,2.6,-2],[0,2,-2.5],[.2,1.5,-2.5]],.07,10),e),i.a($(qt(1.1),0,3,-.3,0,0,0,[1.1,.6,1.1]),"#e0342a"),i.a($(un(1.16,.1),0,2.85,-.3,1.57),"#ffd84a"),i.a($(qt(.5),0,4.1,1.5,0,0,0,[1,.4,1]),"#ffd84a"),i.out()},tuk(){let i=new wn;i.a($($e(1.7,.5,3),0,.75,-.2),"#2a6fd8"),i.a($($e(1.5,.7,.9),0,1.1,1.35,-.2),"#2a6fd8"),i.a($($e(1.8,.14,3.1),0,2.5,-.1),"#ffd84a"),i.a($($e(1.86,.1,3.2),0,2.4,-.1),"#e0342a");for(let t of[-1,1]){for(let e of[-1.5,1.1])i.a($(gn(.05,.05,1.6),t*.8,1.7,e),"#fff");i.a($(gn(.42,.42,.24),t*.85,.42,-1.1,0,0,1.57),"#1a1a1a"),i.a($(gn(.2,.2,.28),t*.86,.42,-1.1,0,0,1.57),"#ddd")}i.a($(gn(.42,.42,.26),0,.42,1.75,0,0,1.57),"#1a1a1a"),i.a($(qt(.24),0,1.25,1.86),"#fff6b0"),i.a($($e(1.4,.6,.2),0,1.25,-1.3),"#e0342a"),i.a($($e(1.4,.2,.7),0,1.05,-1),"#e0342a");for(let t=0;t<5;t++)i.a($(qt(.09),-.8+t*.4,2.62,1.5),["#ff5aa8","#2fae7a","#fff","#2a9be0","#ff8a1e"][t]);return i.out()},kwai(){let i=new wn,t="#5a5260",e="#443e4a";i.a($(qt(.95),0,1.35,-.2,0,0,0,[.85,.85,1.35]),t),i.a($(qt(.55),0,1.65,1.25,0,0,0,[.85,.9,1.1]),t),i.a($(qt(.36),0,1.42,1.75,0,0,0,[1,.8,.8]),"#b0a0a8");for(let n of[-1,1]){i.a($(qt(.06),n*.14,1.45,2.03),"#1a1210"),i.a($(qt(.14),n*.28,1.85,1.68),"#fff"),i.a($(qt(.08),n*.29,1.86,1.79),"#1a1210"),i.a(vi([[n*.3,2,1.2],[n*1.05,2.15,1.05],[n*1.25,2.6,.75]],.12,12),"#d8cfc0"),i.a($(qt(.24),n*.62,1.75,1.1,0,0,0,[1.3,.6,.4]),e);for(let s of[-.95,.6])i.a($(gn(.2,.2,.9),n*.45,.5,s),t),i.a($(gn(.22,.23,.16),n*.45,.08,s),"#1a1210")}return i.a(vi([[0,1.7,-1.4],[0,1.2,-1.75],[.12,.8,-1.7]],.05,10),e),i.a($(un(.5,.07),0,1.4,.95,.4),"#e0342a"),i.a($(qt(.15),0,.92,1.2),"#ffd84a"),i.out()},ong(){let i=new wn;return i.a(dr([[.01,0],[.55,0],[.75,.25],[1.05,.9],[1.1,1.4],[.85,1.95],[.72,2.1],[.85,2.25],[.8,2.32],[.6,2.2],[.6,1.9]],22),"#a5602c"),i.a($(un(1.09,.05),0,1.25,0,1.57),"#e8b45a"),i.a($(un(.98,.05),0,1.7,0,1.57),"#e8b45a"),i.a(vi([[-.9,1.45,.66],[-.4,1.62,1.02],[0,1.38,1.12],[.45,1.6,1],[.85,1.42,.72]],.09),"#ffd84a"),i.a($(qt(.18),.92,1.5,.72),"#ffd84a"),i.out()},krad(){let i=new wn;i.a($(gn(2.3,2.1,.14,28),0,0,0,1.57),"#e8c078"),i.a($(un(2.3,.16,6.2832,8,32),0,0,.05),"#b07a34");for(let t=-3;t<=3;t++){let e=Math.sqrt(4.4-t*t*.36)*2;i.a($($e(e,.12,.05),0,t*.6,.1),"#d0a050"),i.a($($e(.12,e,.05),t*.6,0,.11),"#f4d898")}return i.out()},yak(){let i=new wn,t="#2fae7a";i.a($(qt(1.7),0,3.2,0),t),i.a($(qt(1.72),0,3.9,-.05,0,0,0,[1.02,.6,1.02]),"#ffd84a");for(let e=0;e<5;e++)i.a($(gn(1-e*.18,1.2-e*.18,.42),0,5+e*.4,0),e%2?"#e0342a":"#ffd84a");i.a($(Tn(.2,1.3),0,7.4,0),"#ffd84a");for(let e of[-1,1]){i.a($(qt(.42),e*.62,3.5,1.42),"#fff"),i.a($(qt(.2),e*.6,3.48,1.78),"#1a1210"),i.a($($e(.95,.2,.3),e*.64,4,1.45,0,0,e*.35),"#1a1210"),i.a($(Tn(.17,.75),e*.62,2.55,1.5),"#fff"),i.a($(qt(.5),e*1.75,3.2,0,0,0,0,[.5,1.2,.8]),"#ffd84a"),i.a($(yi(.55,1.6),e*2.5,1.9,.8,-.9,0,e*.5),t),i.a($(qt(.95),e*2.9,1.9,2.2,0,0,0,[1,1.15,.6]),t);for(let n=0;n<4;n++)i.a($(yi(.2,.6),e*2.9+(n-1.5)*.45,3.05,2.35,0,0,-(n-1.5)*.18),t);i.a($(un(.62,.16),e*2.72,1.35,1.7,.6),"#ffd84a")}return i.a($(qt(.3),0,3.05,1.7),"#23906a"),i.a($($e(1.5,.36,.3),0,2.45,1.45),"#a5281c"),i.a($(qt(1.6),0,1.2,-.2,0,0,0,[1.15,.95,.9]),"#a5281c"),i.a($(un(1.5,.18),0,1.6,-.1,1.4),"#ffd84a"),i.out()},phi(){let i=new wn,t=["#e0342a","#ffd84a","#2a9be0","#2fae7a","#ff5aa8"];i.a(dr([[.01,0],[.75,0],[.6,.9],[.35,1.6],[.01,1.7]]),"#8a4ac0");for(let e=0;e<14;e++){let n=e/14*6.283;i.a($($e(.2,.8,.05),Math.sin(n)*.62,.5,Math.cos(n)*.62,.2*Math.cos(n),n,0),t[e%5]),i.a($($e(.16,.5,.05),Math.sin(n)*.42,1.2,Math.cos(n)*.42,.2,n,0),t[(e+2)%5])}i.a($(qt(.62),0,2.05,0,0,0,0,[.85,1.15,.6]),"#fff6e0");for(let e of[-1,1])i.a($(qt(.17),e*.24,2.2,.32,0,0,0,[1,1,.5]),"#e0342a"),i.a($(qt(.09),e*.24,2.2,.4),"#1a1210"),i.a($(yi(.13,.6),e*.75,1.4,.1,0,0,e*1.9),"#8a4ac0");i.a(vi([[0,2.1,.35],[0,2.02,.75],[0,2.3,1.05],[0,2.45,1]],.1,12),"#2fae7a"),i.a($($e(.62,.16,.12),0,1.68,.32),"#1a1210");for(let e=0;e<4;e++)i.a($($e(.09,.12,.14),-.2+e*.135,1.7,.33),"#fff");return i.a($(dr([[.72,0],[.7,.08],[.5,.42],[.3,.8],[.2,.62],[.35,.3]]),0,2.45,0,-.15,0,0,[1,1.1,.55]),"#d8b068"),i.out()}};var Uo=new Bt,Sh=i=>i.index?i.toNonIndexed():i,pt=(i,t,e,n=8)=>new xi(i,t,e,n),X=(i,t,e)=>new gi(i,t,e),Ct=(i,t=9,e=7)=>new ze(i,t,e),ie=(i,t,e=8)=>new _i(i,t,e),tn=(i,t,e=6.2832,n=6,s=14)=>new ar(i,t,n,s,e),ia=(i,t=12)=>new gs(i.map(e=>new ft(...e)),t),Yi=(i,t,e=12,n=6)=>new or(new ms(i.map(s=>new D(...s))),e,t,n),Gt=class{constructor(){this.L=[],this.x=this.y=this.z=0}o(t,e,n){return this.x=t,this.y=e,this.z=n,this}a(t,e,n=0,s=0,r=0,a=0,o=0,c=0,l=1,h={}){t=Sh(t),$(t,n+this.x,s+this.y,r+this.z,a,o,c,l),t.deleteAttribute("uv");let d=t.attributes.position.count,p=new Float32Array(d*3),u=new Float32Array(d*4);Uo.set(e);let g=h.pv||[0,0,0],_=(h.m||0)+(h.e?10:0);for(let m=0;m<d;m++)p.set([Uo.r,Uo.g,Uo.b],m*3),u.set([_,g[0]+this.x,g[1]+this.y,g[2]+this.z],m*4);return t.setAttribute("color",new ne(p,3)),t.setAttribute("aM",new ne(u,4)),this.L.push(t),this}g(t,e=0,n=0,s=0,r=0,a=1){let o=t.clone();$(o,e+this.x,n+this.y,s+this.z,0,r,0,a);let c=o.attributes.position.count;o.setAttribute("aM",new ne(new Float32Array(c*4),4));for(let l in o.attributes)["position","normal","color","aM"].includes(l)||o.deleteAttribute(l);return this.L.push(o),this}out(){return Lo(Jr(this.L.map(Sh)),1e-4)}},Hn="#ff00ff",Ts="#dd00ff",sa=[["#c2452c","#9a3220"],["#2f8f7c","#22695c"],["#c9a35a","#a27c3c"],["#4a5fb0","#36468a"],["#d8812a","#ad611a"],["#a84a86","#7f3465"]],Ze="#b07a45",we="#94622f",he="#6f4524",Ce="#d2b45e",bi="#a98a3c",Te="#f4e6c4",xn="#4f9a3c",Si="#6fb84a",As="#3a7a34",Mi="#5a6068",Pn=(i,t,e,n,s=1,r=0)=>{let a={m:1,pv:[t,e,n]};i.a(pt(.15,.11,.22,7),r%2?"#b8592f":"#3f7f8a",t,e+.11,n,0,0,0,s);for(let o=0;o<5;o++){let c=o*1.257+r;i.a(ie(.09,.5,4),o%2?xn:Si,t+Math.sin(c)*.12*s,e+.42*s,n+Math.cos(c)*.12*s,Math.cos(c)*.6,0,-Math.sin(c)*.6,s,a)}},Qe=(i,t,e,n,s=1)=>{i.a(pt(.015,.015,.22,4),he,t,e+.18*s,n),i.a(Ct(.11,8,6),"#ffd27a",t,e,n,0,0,0,[s,s*1.15,s],{e:1,m:5,pv:[t,e+.3,n]}),i.a(pt(.07,.07,.04,6),he,t,e+.12*s,n)},Be=(i,t,e,n,s,r=.06,a=he)=>i.a(pt(r,r*1.1,s,6),a,t,e+s/2,n),na=(i,t,e,n,s,r,a,o,c=[Ze,we],l="y")=>{for(let h=0;h<o;h++){let d=(h+.5)/o-.5;l==="y"?i.a(X(s,r/o*.94,a),c[h%c.length],t,e+r/2+d*r,n):l==="x"?i.a(X(s/o*.94,r,a),c[h%c.length],t+d*s,e+r/2,n):i.a(X(s,r,a/o*.94),c[h%c.length],t,e+r/2,n+d*a)}},Ss=(i,t,e,n,s,r={})=>{t>.1&&i.a(X(e+.16,.1,n+.16),he,-.28,t+.05,-.36),na(i,-.28,t+.1,-.36-n/2,e,s-.1,.07,5,r.c||[Ze,we]),na(i,-.28-e/2,t+.1,-.36,.07,s-.1,n,1,[r.c2||we],"x");for(let c of[-1,1])for(let l of[-1,1])Be(i,-.28+c*e/2,t,-.36+l*n/2,s);if(i.a(X(.5,.42,.03),"#8fd0d8",-.28+e*.18,t+s*.58,-.36-n/2+.05),i.a(X(.58,.06,.06),Te,-.28+e*.18,t+s*.58+.23,-.36-n/2+.06),t>.1)for(let[c,l,h,d]of[[-.28,-.36+n/2,e,0],[-.28+e/2,-.36,n,1]])i.a(X(d?.04:h,.05,d?h:.04),Ce,c,t+.5,l)},jr=(i,t,e,n,s={})=>{let o=s.h||.85,c=e+.5,l=s.f==null?.55:s.f,h=Math.atan2(o,n/2+.25),d=Math.hypot(o,n/2+.25);for(let u=0;u<3;u++){let g=(u+.5)/3;i.a(X(c,.09,d/3+.05),u%2?Ts:Hn,-.28,t+o*(1-g)+.02*u,-.36-(n/2+.25)*g,-h)}let p=2;for(let u=0;u<p;u++){let g=(u+.5)/p*l;i.a(X(c,.09,d*l/p+.05),u%2?Ts:Hn,-.28,t+o*(1-g)+.02*u,-.36+(n/2+.25)*g,h)}i.a(X(c+.1,.1,.14),Te,-.28,t+o+.05,-.36);for(let u of[-1,1])i.a(ie(.07,.42,5),Te,-.28+u*(c/2+.02),t+o+.26,-.36,0,0,-u*.35),i.a(X(.05,.12,d),Te,-.28+u*c/2,t+o/2,-.36-(n/2+.25)/2,-h),i.a(X(.05,.12,d*l),Te,-.28+u*c/2,t+o*(1-l/2),-.36+(n/2+.25)*l/2,h)},Qr=(i,t,e,n,s)=>{i.a(X(.62,.16,1.15),he,t,e+.13,n),i.a(X(.56,.12,1.08),Te,t,e+.26,n),i.a(X(.58,.13,.7),s,t,e+.28,n+.2),i.a(X(.4,.1,.22),"#fff",t,e+.36,n-.4)},pr=(i,t,e,n,s)=>{for(let r of[-1,1])i.a(X(.05,s+.15,.05),Ce,t+r*.15,e+s/2,n+.12,-.22);for(let r=0;r<5;r++)i.a(X(.3,.04,.05),bi,t,e+(r+.5)*s/5,n+.12+(.5-(r+.5)/5)*s*.22,0)},mr=(i,t,e,n,s=1,r="#a5602c")=>{i.a(ia([[.01,0],[.2,0],[.34,.2],[.4,.45],[.32,.68],[.25,.74],[.3,.8],[.24,.8],[.22,.72]],10),r,t,e,n,0,0,0,s),i.a(pt(.23,.23,.03,10),"#5fb8c8",t,e+.72*s,n,0,0,0,s)},ea=(i,t,e,n,s=1)=>{i.a(Ct(.22,7,6),"#d8c08a",t,e+.19*s,n,0,0,0,[s,s*1.1,s*.9]),i.a(ie(.08,.14,6),"#d8c08a",t,e+.46*s,n,3.14,0,0,s)},qi=(i,t,e,n,s=.4)=>{i.a(X(s,s,s),Ze,t,e+s/2,n);for(let r of[.08,.92])i.a(X(s*1.04,s*.1,s*1.04),he,t,e+s*r,n)},Of=(i,t,e,n,s,r,a)=>{let o=a,c={m:3,pv:[t,e,n]},l=t+Math.cos(o)*s,h=n+Math.sin(o)*s;i.a(Ct(.12,7,5),r,l,e,h,0,-o,0,[.6,.5,1.6],c),i.a(ie(.08,.16,4),r,l-Math.cos(o+1.57)*-.2,e,h-Math.sin(o+1.57)*.22,1.57,-o,0,[1,1,.4],c)},Px=(i,t,e,n,s,r)=>{let a={m:3,pv:[t,e,n]},o=t+Math.cos(r)*s,c=n+Math.sin(r)*s;i.a(Ct(.15,8,6),"#fff8e0",o,e+.1,c,0,-r,0,[.8,.75,1.25],a);let l=o-Math.sin(r)*-0+Math.cos(r+1.57)*.13,h=c+Math.sin(r+1.57)*.13;i.a(Ct(.09,7,6),"#2f7a4a",l,e+.27,h,0,0,0,1,a),i.a(X(.05,.03,.1),"#f2a02a",l+Math.cos(r+1.57)*.1,e+.26,h+Math.sin(r+1.57)*.1,0,-r,0,1,a)},Lx=(i,t,e,n,s,r=1)=>{let a={m:1,pv:[t,e-.1,n]};if(s===0)i.a(Ct(.13,7,5),Si,t,e+.08,n,0,0,0,[r,r*.8,r],a),i.a(Ct(.08,6,5),"#c8e88a",t,e+.15,n,0,0,0,r,a);else if(s===1){for(let o=0;o<3;o++)i.a(ie(.06,.34,4),xn,t+(o-1)*.06,e+.15,n,0,o,(o-1)*-.4,r,a);i.a(Ct(.05,6,4),"#e0342a",t+.05,e+.13,n+.05,0,0,0,r,a)}else i.a(pt(.02,.02,.5,4),As,t,e+.25,n,0,0,0,r,a),i.a(Ct(.1,6,5),Si,t,e+.48,n,0,0,0,[1.2,.6,1.2],a)},ws=(i,t,e,n,s,r=1)=>{i.a(pt(.02,.02,.8*r,4),he,t,e+.4*r,n),i.a(X(.34,.22,.02),s,t+.18*r,e+.68*r,n,0,0,0,r,{m:1,pv:[t,e+.2,n]})},Oo={ruen(i){let t=new Gt,e=["#c2452c","#2f7f9a","#d8a02a"],n=1.42;for(let s=0;s<i;s++){let a=s*n;Ss(t,a,2.1,2,n,{c:s%2?["#c89458","#b07a45"]:[Ze,we],c2:s%2?Ze:we}),Qr(t,-.95,a+.05,-.72,e[s%3]),s?Qr(t,-.05,a+.05,-.72,e[(s+1)%3]):(t.a(X(.5,.3,.4),we,.3,a+.2,-1.05),t.a(pt(.07,.09,.2,7),"#3f7f8a",.3,a+.44,-1.05)),Qe(t,-.2,a+n-.42,.2),t.a(X(.5,.02,.9),s?"#2f7f9a":"#c2452c",-.35,a+.11,.12)}for(let s=1;s<i;s++)pr(t,.55,(s-1)*n,.62,n);return jr(t,i*n,2.1,2),Pn(t,.65,0,.5,1,i),i>1&&Pn(t,.6,n+.08,.45,.8,1),i>2&&(Pn(t,-1.1,2*n+.08,.5,.8,3),ws(t,.75,i*n+.1,-1.2,"#f2c23a")),t.out()},tum(i){let t=new Gt,e=[[-.7,-.7,1.35],[.25,-.85,1.05],[-.75,.3,.95],[.2,.1,.8],[-.2,-1.2,.7]];for(let n=0;n<[0,2,4,5][i];n++)mr(t,e[n][0],0,e[n][1],e[n][2],n%2?"#8a4a24":"#a5602c"),t.a(tn(.4*e[n][2],.02,6.283,4,14),"#e8b45a",e[n][0],.45*e[n][2],e[n][1],1.57);if(i>1){for(let[n,s]of[[-1.3,-1.4],[.8,-1.4],[-1.3,.6],[.8,.6]])Be(t,n,0,s,1.7);t.a(X(2.4,.07,1.2),Hn,-.25,1.85,-.95,-.34),t.a(X(2.4,.08,.12),Ce,-.25,1.62,-.36)}if(i>2){t.a(pt(.09,.09,1.3,7),Ce,.2,1.1,-.36),t.a(pt(.5,.55,.9,12),"#6f4524",-.7,2.5,-1);for(let n of[2.2,2.75])t.a(tn(.54,.025,6.283,4,14),Mi,-.7,n,-1,1.57)}return Pn(t,.65,0,.5,.9,2),t.out()},krachang(i){let t=new Gt,e=i>1?2:1;t.a(X(2.35,.05,2.25),"#1f5f72",-.28,.06,-.36);for(let[s,r,a,o]of[[-.28,-1.5,2.45,.14],[-.28,.78,2.45,.14],[-1.5,-.36,.14,2.4],[.94,-.36,.14,2.4]])t.a(X(a,.26,o),Ce,s,.13,r);e>1&&t.a(X(.12,.24,2.2),bi,-.28,.12,-.36);let n=["#ff8a2a","#ffd84a","#f4f0e0","#e0503a"];for(let s=0;s<3+i*2;s++)Of(t,e>1?s%2?-.88:.32:-.28,.1,-.4+(s%3-1)*.3,.28+s%3*.12,n[s%4],s*1.3);for(let[s,r]of[[-1.5,-1.5],[.94,-1.5],[-1.5,.78]])Be(t,s,0,r,1.1,.05,bi);for(let s of[.55,.95])t.a(X(2.4,.03,.03),Te,-.28,s,-1.5),t.a(X(.03,.03,2.2),Te,-1.5,s,-.36);if(t.a(pt(.22,.18,.26,9),bi,.62,.13,.45),t.a(Ct(.2,8,5),"#8fd0d8",.62,.27,.45,0,0,0,[1,.4,1]),i>1&&(t.a(Ct(.3,9,6),"#e8f4ff",-.9,.12,-1,0,0,0,[1,.12,1]),t.a(Ct(.06,6,5),"#ff7ab0",-.9,.2,-1)),i>2){for(let s of[-1.5,.94])Be(t,s,0,-1.5,2.1,.06);t.a(X(2.7,.07,1),Hn,-.28,2.15,-1.25,-.3);for(let s=0;s<4;s++)t.a(Ct(.12,7,5),"#e8a060",-.95+s*.45,1.72,-1.4,0,0,0,[.5,1.5,.3],{m:5,pv:[-.95+s*.45,2,-1.4]});Qe(t,.6,1.75,-1.1)}return t.out()},phak(i){let t=new Gt;for(let e=0;e<3;e++){let n=-1.15+e*.78;t.a(X(2.3,.26,.6),he,-.28,.13,n),t.a(X(2.18,.06,.5),"#4a3020",-.28,.27,n);for(let s=0;s<6;s++)Lx(t,-1.2+s*.37,.28,n,(e+i)%3,1.15)}if(i>1){for(let e of[-1.4,.85])for(let n of[-1.45,-.75])Be(t,e,0,n,1.7,.045,bi);for(let e=0;e<6;e++)t.a(X(2.4,.04,.04),Ce,-.28,1.7,-1.45+e*.14);for(let e=0;e<9;e++){let n=-1.35+e*.27;t.a(Ct(.2,6,5),e%2?xn:Si,n,1.76,-1.1+(e%3-1)*.26,0,0,0,[1.2,.55,1],{m:1,pv:[n,1.2,-1.1]}),e%2&&t.a(Ct(.1,7,6),"#e8d060",n,1.46,-1.1,0,0,0,[.8,1.7,.8],{m:5,pv:[n,1.7,-1.1]})}}if(i>2){t.a(pt(.03,.03,1.3,5),he,.55,.65,.5),t.a(X(.8,.05,.05),he,.55,.95,.5),t.a(X(.5,.45,.18),"#2f7f9a",.55,.82,.5),t.a(Ct(.17,8,6),Te,.55,1.24,.5),t.a(ie(.38,.24,10),Ce,.55,1.42,.5);for(let e of[-1.1,-.5])for(let n=0;n<3;n++)t.a(Ct(.14,7,5),"#f28a2a",e+n*.1,.34,.42-n%2*.12)}return t.out()},krua(i){let t=new Gt,e=1.45;Ss(t,0,2.1,2,e),t.a(X(1.5,.42,.5),"#9a5a3a",-.45,.21,-1.05);for(let s of[-.85,-.2])t.a(pt(.2,.24,.2,9),"#5a3a2a",s,.52,-1.05),t.a(Ct(.09,6,5),"#ff8a2a",s,.5,-.83,0,0,0,1,{e:1}),t.a(Ct(.22,9,6),s<-.5?"#3a3a40":"#b8592f",s,.72,-1.05,0,0,0,[1,.75,1]),t.a(Ct(.13,7,5),"#ffffff",s+.02,1.05,-1.05,0,0,0,[1,.7,1],{m:1,pv:[s,.4,-1.05]});for(let s=0;s<4;s++)t.a(pt(.1,.1,.05,8),s%2?Mi:"#c87a3a",-1+s*.36,1.18,-1.28,1.57);t.a(X(.7,.36,.45),we,.35,.2,.1),t.a(Ct(.13,8,6),"#e0342a",.2,.45,.1),t.a(Ct(.12,8,6),Si,.45,.45,.15),mr(t,-1.05,0,.25,.6),Qe(t,.1,e-.35,.2);for(let s=0;s<4;s++)t.a(ie(.04,.24,5),s%2?"#e0342a":xn,.3+s*.1,e-.2,-.6,3.14,0,0,1,{m:5,pv:[.3+s*.1,e,-.6]});let n=e;if(i>1){Ss(t,e,2.1,2,1.3,{c:["#c89458",Ze]}),t.a(X(1.1,.08,.7),we,-.3,e+.55,-.6);for(let s of[-.7,.1])Be(t,s,e+.08,-.6,.45,.04);for(let s=0;s<4;s++)t.a(pt(.12,.1,.05,9),Te,-.7+s*.27,e+.62,-.6+s%2*.18-.1);Qe(t,-.3,e+.95,0),pr(t,.55,0,.62,e),n=e+1.3}if(i>2){for(let s=0;s<5;s++)t.a(Ct(.1,7,5),"#e8a060",-1+s*.35,n-.3,.5,0,0,0,[.45,1.4,.3],{m:5,pv:[-1+s*.35,n,.5]});ea(t,.5,e+.08,.3,.8),ws(t,.8,n,-1.2,"#e0342a")}return jr(t,n,2.1,2),t.a(pt(.13,.15,1,8),"#7a4a3a",-.9,n+.7,-1),t.out()},uu(i){let t=new Gt;for(let n of[-1.2,.35])for(let s of[-1,1])t.a(X(.1,.7,.1),he,-.3+s*.55,.32,n,0,0,s*.35);let e=n=>new ze(1,12,6,0,6.283,1.57,1.57);t.a(e(),we,-.3,.95,-.4,0,0,0,[.5,.5,1.35]),t.a(tn(1,.05,6.283,5,20),Te,-.3,.95,-.4,1.57,0,0,[.5,1.35,1]);for(let n of[-.9,0])t.a(X(.86,.05,.18),Ze,-.3,.88,n);if(Be(t,-1.35,0,-1.3,2.5,.08),t.a(X(1.7,.09,.09),he,-.6,2.45,-1.3),t.a(X(.07,.9,.07),he,-1,2.1,-1.3,0,0,-.8),t.a(pt(.015,.015,.75,4),Te,.15,2.05,-1.3),t.a(ia([[.01,.62],[.2,.6],[.33,.42],[.38,.12],[.42,0],[.36,0]],12),"#c87a3a",.15,1.1,-1.3,0,0,0,1,{m:5,pv:[.15,2.4,-1.3]}),t.a(pt(.1,.1,.05,9),"#ffe9a0",.15,1.36,-.95,1.57,0,0,1,{e:1,m:5,pv:[.15,2.4,-1.3]}),qi(t,.6,0,.45,.36),t.a(tn(.2,.06,6.283,6,12),Te,.62,.42,.45,1.57),i>1){t.a(pt(.32,.32,.85,10),"#2f7f9a",.6,.42,-1.1);for(let n of[.15,.7])t.a(tn(.33,.03,6.283,4,12),Ce,.6,n,-1.1,1.57);t.a(Yi([[.6,.85,-1.1],[.4,1.4,-1.1],[.2,1.5,-1.25]],.04),Mi),Qe(t,-1.1,2.1,-1.1)}if(i>2){for(let n of[-1.35,.85])Be(t,n,0,.65,2.5,.06);t.a(X(2.6,.07,1.4),Hn,-.25,2.75,.05,.18),t.a(X(2.6,.07,1.2),Ts,-.25,2.78,-1.1,-.16),t.a(Ct(.2,8,6),"#ffd84a",.2,.55,.3),t.a(ie(.2,.5,6),"#ffd84a",.2,.8,.3)}return t.out()},yo(i){let t=new Gt;t.a(X(1.3,.1,1.3),we,-.5,.4,-.6);for(let o of[-1,1])for(let c of[-1,1])Be(t,-.5+o*.55,0,-.6+c*.55,.4);for(let o of[-1,1])t.a(pt(.06,.07,2.6,6),he,-.5+o*.35,1.6,-.6,0,0,o*.24);t.a(pt(.05,.05,.8,6),he,-.5,2.55,-.6,0,0,1.57);let e={m:4,pv:[-.5,2.55,-.6]};t.a(pt(.045,.06,4.4,6),Ce,-.2,2.75,.5,1.35,.25,0,1,e),t.a(Ct(.26,8,6),"#7a7068",-.68,2.3,-1.5,0,0,0,1,e);let n=.3,s=2.35,r=1.5,a=1.05+i*.14;for(let[o,c]of[[1,1],[1,-1],[-1,1],[-1,-1]])t.a(Yi([[n,r+1.6,s],[n+o*a*.7,r+1.1,s+c*a*.7],[n+o*a,r,s+c*a]],.03,8,5),bi,0,0,0,0,0,0,1,e);for(let o=-3;o<=3;o++){let c=o/3*a,l=.25*(1-Math.abs(o)/3);t.a(Yi([[n-a,r,s+c],[n,r-.28-l*.6,s+c],[n+a,r,s+c]],.013,8,3),Te,0,0,0,0,0,0,1,e),t.a(Yi([[n+c,r,s-a],[n+c,r-.28-l*.6,s],[n+c,r,s+a]],.013,8,3),Te,0,0,0,0,0,0,1,e)}return t.a(pt(.24,.2,.32,9),bi,.45,.16,-.9),i>1&&(Of(t,.45,.36,-.9,.02,"#8fd0d8",1),qi(t,-1.2,0,.4,.42),t.a(X(1.7,.06,1.2),Hn,-.5,3.3,-.95,-.3)),i>2&&(Qe(t,-.95,2.1,-.2),ws(t,-1.1,2.9,-1.2,"#2f7f9a"),ea(t,.5,0,-.2,.8)),t.out()},sala(i){let t=new Gt,e=1+i*.03;t.a(X(2.45,.28,2.35),he,-.28,.14,-.36),t.a(X(2.35,.06,2.25),Ze,-.28,.3,-.36),t.a(X(.8,.14,.3),we,-.28,.07,.9);for(let r of[-1,1])for(let a of[-1,1])t.a(pt(.075,.085,1.6,8),"#a5281c",-.28+r*1.02,1.1,-.36+a*.95);for(let[r,a,o,c]of[[-.28,-1.25,1.9,.34],[-1.15,-.36,.34,1.5]])t.a(X(o,.08,c),we,r,.62,a),t.a(X(o,.3,.05),Ce,r,.84,a-c/2);t.a(pt(.3,.3,.05,10),we,.1,.62,-.3),t.a(pt(.05,.05,.3,6),he,.1,.46,-.3),t.a(pt(.09,.11,.14,8),"#3f7f8a",.1,.72,-.3);let n=(r,a)=>{let o=new _i(1,1,4,1);t.a(o,Hn,-.28,r+.36*a,-.36,0,.785,0,[2.05*a,.8*a,1.95*a]),t.a(new _i(1,1,4,1),Ts,-.28,r+.3*a,-.36,0,.785,0,[2.12*a,.6*a,2.02*a])};n(1.9,1),i>1&&n(2.5,.68),i>2&&n(2.98,.42);let s=[0,2.75,3.1,3.35][i];t.a(ie(.06,.75,6),"#f2c23a",-.28,s+.25,-.36),t.a(Ct(.1,7,5),"#f2c23a",-.28,s-.05,-.36);for(let r of[-1,1])for(let a of[-1,1])t.a(ie(.05,.4,5),"#f2c23a",-.28+r*1.44,2.08,-.36+a*1.37,a*.5,0,-r*.5),(a>0||i>1)&&Qe(t,-.28+r*1,1.55,-.36+a*1.15);if(Pn(t,.6,.3,.45,.9,1),i>1&&Pn(t,-1.15,.3,.45,.9,3),i>2)for(let r=0;r<7;r++)t.a(ie(.08,.16,3),["#e0342a","#f7c531","#2a9be0"][r%3],-1.2+r*.31,1.72,.72,3.14,0,0,1,{m:1,pv:[-1.2+r*.31,2,.72]});return t.out()},len(i){let t=new Gt;t.a(X(2.4,.03,2.3),"#d8b878",-.28,.02,-.36);for(let n of[-1.2,.1])for(let s of[-1,1])t.a(pt(.045,.05,1.9,6),"#e0342a",n,.92,-.9+s*.35,s*-.35);t.a(pt(.045,.045,1.5,6),"#f7c531",-.55,1.8,-.9,0,0,1.57);let e={m:5,pv:[-.55,1.8,-.9]};for(let n of[-1,1])t.a(pt(.015,.015,1.25,4),Te,-.55+n*.2,1.18,-.9,0,0,0,1,e);t.a(X(.5,.05,.24),Ze,-.55,.55,-.9,0,0,0,1,e),t.a(ia([[.01,0],[.05,.06],[.2,.24],[.17,.36],[.04,.4],[.04,.52]],10),"#2a9be0",.5,.03,-.3,.1),t.a(Ct(.14,8,6),"#c98a2a",-.95,.16,.35);for(let n=0;n<5;n++)t.a(pt(.1,.1,.18,8),["#e0342a","#fff","#2fae7a"][n%3],.2+n%3*.24-(n>2?-.12:0),.1+(n>2?.19:0),.45);if(i>1){Be(t,.75,0,-1.3,2.6,.04,Ce),t.a(pt(.01,.01,2.2,3),"#fff",.2,3.2,-1.3,0,0,.75,1,{m:1,pv:[.75,2.4,-1.3]});let n={m:1,pv:[-.3,2,-1.3]};t.a(X(.8,.8,.03),"#f7c531",-.65,4.05,-1.3,0,0,.785,1,n),t.a(X(.38,.38,.05),"#e0342a",-.65,4.05,-1.3,0,0,.785,1,n);for(let s=0;s<4;s++)t.a(ie(.08,.2,3),s%2?"#2a9be0":"#ff7ab0",-.65,3.35-s*.22,-1.3,0,0,s%2?.5:-.5,1,n)}if(i>2){for(let n=0;n<8;n++){let s=-1.4+n*.31;t.a(ie(.09,.2,3),["#e0342a","#f7c531","#2a9be0","#2fae7a"][n%4],s,1.6-Math.sin(n/7*3.14)*.2,.75,3.14,0,0,1,{m:1,pv:[s,2,.75]})}for(let n of[-1.45,.85])Be(t,n,0,.75,1.7,.04,Ce);t.g(Xi.khang(),-1,.36,-.1,0,.34),Qe(t,.75,2.5,-1.05)}return t.out()},yung(i){let t=new Gt,e=.9+i*.35;for(let n of[-1,1])for(let s of[-1,1])Be(t,-.28+n*.85,0,-.4+s*.75,.55,.09);t.a(X(2.1,.1,1.9),he,-.28,.58,-.4),na(t,-.28,.63,-1.25,1.9,e,.08,4),na(t,-1.2,.63,-.4,.08,e,1.7,1,[we],"x"),t.a(X(.08,e,1.7),we,.64,.63+e/2,-.4),na(t,-.75,.63,.42,.95,e,.08,4),t.a(X(.85,e*.75,.02),"#3a2416",.15,.63+e*.4,.36),jr(t,.63+e,1.9,1.7,{f:.9,h:.95}),pr(t,.2,0,.62,.6);for(let n=0;n<1+i;n++)ea(t,-.95+n*.42,0,.62,.85);return i>1&&(t.a(pt(.36,.36,.06,14),Ce,.72,.95,.1,1.57,1.57),qi(t,.62,0,-1.1,.5)),i>2&&(qi(t,.62,.5,-1.1,.36),t.a(Ct(.26,8,6),"#e8c04a",.1,.95,.2,0,0,0,[1.2,.6,.8]),Qe(t,-.28,.55+e,.68),ws(t,.7,.63+e+.3,-1.1,"#2fae7a")),t.out()},pet(i){let t=new Gt;t.a(pt(.92,.98,.16,18),"#8a7a5a",-.45,.08,-.2),t.a(pt(.84,.84,.05,18),"#5fb8c8",-.45,.15,-.2);for(let n=0;n<2+i;n++)Px(t,-.45,.17,-.2,.32+n%2*.28,n*1.7);let e=.45;for(let n of[-.35,.35])for(let s of[-.25,.25])Be(t,.4+n,0,-1.05+s,e,.05);t.a(X(.95,.7,.75),Ze,.4,e+.35,-1.05),t.a(X(.3,.4,.02),"#3a2416",.4,e+.25,-.66);for(let n of[-1,1])t.a(X(1.15,.07,.6),n>0?Hn:Ts,.4,e+.87,-1.05+n*.24,n*.6);t.a(X(.28,.05,.75),we,.4,.24,-.4,.5);for(let n=0;n<i*2;n++)t.a(Ct(.08,6,5),"#fdf4dc",-1.2+n*.17,.2,.62,0,0,0,[1,1.25,1]);if(t.a(X(.2+i*.34,.12,.3),Ce,-1.05+i*.14,.08,.62),i>1&&(Pn(t,-1.3,0,-1.2,1.1,2),t.a(Ct(.28,9,5),xn,-.9,.18,-.55,0,0,0,[1,.12,1]),t.a(Ct(.07,6,5),"#ff7ab0",-.9,.25,-.55)),i>2){for(let n=0;n<9;n++)t.a(pt(.025,.025,.5,4),Ce,-1.45+n*.28,.25,-1.45);t.a(X(2.4,.04,.04),Ce,-.3,.4,-1.45),Qe(t,.4,1.75,-.55)}return t.out()},chang(i){let t=new Gt,e=1.45;Ss(t,0,2.1,2,e,{c:["#8a5a34",he]}),t.a(X(.8,.55,.65),"#6a6058",-.85,.28,-.95),t.a(X(.5,.12,.4),"#ff7a1a",-.85,.58,-.95,0,0,0,1,{e:1}),t.a(ie(.12,.3,5),"#ffd04a",-.85,.75,-.95,0,0,0,1,{e:1,m:1,pv:[-.85,.5,-.95]}),t.a(pt(.16,.3,1.4,6),"#5a5048",-.85,1.6,-1.15),t.a(pt(.17,.2,.34,8),he,.05,.17,-.35),t.a(X(.46,.14,.2),Mi,.05,.42,-.35),t.a(ie(.08,.26,6),Mi,.36,.43,-.35,0,0,-1.57);for(let s=0;s<4;s++)t.a(pt(.02,.02,.42,4),Ze,-.1+s*.22,1.05,-1.28),t.a(X(.13,.1,.05),Mi,-.1+s*.22,1.24,-1.26);qi(t,.5,0,.35,.4),t.a(X(.3,.08,.12),"#9aa4b0",.5,.45,.35),Qe(t,0,e-.32,.2);let n=e;if(i>1){Ss(t,e,2.1,2,1.3),t.a(X(1.3,.08,.5),we,-.4,e+.6,-1);for(let s=0;s<4;s++)t.a(pt(.05,.05,.5,6),s%2?Ce:Ze,-.9+s*.3,e+.7,-1,1.57,.3*s);pr(t,.55,0,.62,e),Qe(t,-.3,e+.95,.1),n+=1.3}if(i>2){t.a(tn(.36,.07,6.283,5,12),Mi,.6,e+.7,.5,0,0,0,1,{m:2,pv:[.6,e+.7,.5]});for(let s=0;s<6;s++)t.a(X(.1,.12,.12),Mi,.6+Math.cos(s*1.047)*.44,e+.7+Math.sin(s*1.047)*.44,.5,0,0,s*1.047,1,{m:2,pv:[.6,e+.7,.5]});ws(t,.8,n,-1.2,"#5a6068")}return jr(t,n,2.1,2),t.out()},hokhom(i){let t=new Gt,e=1.9+i*.95;for(let n of[-1,1])for(let s of[-1,1])t.a(pt(.06,.08,e,6),he,-.28+n*.62,e/2,-.4+s*.62,s*-.09,0,n*.09);for(let n=1;n<e/.9;n++)for(let[s,r,a]of[[0,.62,0],[0,-.62,0],[.62,0,1],[-.62,0,1]]){let o=1-n*.9/e*.22;t.a(X(a?.05:1.3*o,.05,a?1.3*o:.05),Ce,-.28+s*o,n*.9,-.4+r*o)}t.a(X(1.5,.1,1.5),we,-.28,e,-.4);for(let n of[-1,1])for(let s of[-1,1])Be(t,-.28+n*.6,e,-.4+s*.6,1,.045);for(let[n,s,r]of[[0,.65,0],[0,-.65,0],[.65,0,1],[-.65,0,1]])t.a(X(r?.04:1.3,.05,r?1.3:.04),Ce,-.28+n,e+.42,-.4+s);if(t.a(Ct(.3+i*.04,10,8),"#ffd67a",-.28,e+.55,-.4,0,0,0,[1,1.2,1],{e:1}),t.a(ie(1.15,.6,4),Hn,-.28,e+1.3,-.4,0,.785),t.a(ie(.05,.4,5),"#f2c23a",-.28,e+1.75,-.4),pr(t,.55,0,.35,1.6),i>1)for(let n of[-1,1])Qe(t,-.28+n*.8,e-.25,.2,1.1);if(i>2){for(let n=0;n<6;n++)t.a(ie(.08,.18,3),["#e0342a","#f7c531","#2a9be0"][n%3],-1+n*.3,e-.15-Math.sin(n/5*3.14)*.14,.36,3.14,0,0,1,{m:1,pv:[-1+n*.3,e,.36]});t.a(pt(.2,.28,.22,8),"#c8a03a",-.28,e*.5,.3)}return qi(t,.55,0,-1.1,.4),t.out()},mo(i){let t=new Gt,e=1.45;Ss(t,0,2.1,2,e,{c:["#e8dcc0","#d8c8a4"],c2:"#d8c8a4"}),Qr(t,-.95,.05,-.72,"#7ac0a0"),t.a(X(1,1.05,.26),we,.2,.56,-1.2);let n=["#e0342a","#f7c531",xn,"#2a9be0",Te];for(let r=0;r<10;r++)t.a(pt(.06,.06,.14,7),n[r%5],-.18+r%5*.19,.55+(r>4?.38:0),-1.05);for(let r=0;r<6;r++)t.a(ie(.07,.34,5),r%2?As:Si,-1+r*.33,e-.2,.35,3.14,0,0,1,{m:5,pv:[-1+r*.33,e,.35]});t.a(pt(.17,.12,.26,9),"#7a7068",.35,.13,.1),t.a(pt(.035,.045,.4,6),Ze,.4,.36,.1,0,0,-.4),Pn(t,.65,0,.5,1.1,2),Qe(t,-.3,e-.3,0),t.a(pt(.3,.3,.05,14),"#fff",.82,e-.2,.3,1.57),t.a(Ct(.16,7,5),xn,.82,e-.2,.34,0,0,.6,[.55,1.1,.2]);let s=e;if(i>1&&(Ss(t,e,2.1,2,1.3,{c:["#e8dcc0","#d8c8a4"]}),Qr(t,-.95,e+.05,-.72,"#e8a060"),Qr(t,-.1,e+.05,-.72,"#7ac0a0"),pr(t,.55,0,.62,e),Qe(t,-.3,e+.95,0),s+=1.3),i>2){for(let r of[-1.1,-.3,.4])Pn(t,r,e+.08,.5,.8,r>0?1:0);ws(t,.8,s,-1.2,"#fff")}return jr(t,s,2.1,2),t.out()},kanghan(i){let t=new Gt,e=3+i*.6;for(let o of[-1,1])for(let c of[-1,1])t.a(pt(.05,.09,e,6),Te,-.28+o*.36,e/2,-.4+c*.36,c*-.1,0,o*.1);for(let o=1;o<e/.75;o++){let c=1.35*(1-o*.75/e*.55);for(let l of[-1,1])t.a(X(c*.95,.04,.04),Ce,-.28,o*.75,-.4+l*c*.42),t.a(X(.04,.04,c*.95),Ce,-.28+l*c*.42,o*.75,-.4)}t.a(X(.45,.4,.8),Hn,-.28,e+.1,-.3),t.a(ie(.32,.3,4),Ts,-.28,e+.45,-.3,0,.785);let n=[-.28,e+.1,.2],s={m:2,pv:n};t.a(Ct(.15,8,6),"#f2c23a",-.28,e+.1,.2,0,0,0,1,s);let r=i>2?6:i>1?5:4,a=1.35+i*.12;for(let o=0;o<r;o++){let c=o/r*6.283;t.a(X(.06,a,.05),he,-.28+Math.sin(c)*a/2,e+.1+Math.cos(c)*a/2,.2,0,0,-c,1,s),t.a(X(.34,a*.72,.03),o%2?Te:"#f0b0a0",-.28+Math.sin(c)*a*.6+Math.cos(c)*.17,e+.1+Math.cos(c)*a*.6-Math.sin(c)*.17,.2,0,0,-c,1,s)}return t.a(X(1.6,.12,1.6),we,-.28,.06,-.4),t.a(pt(.4,.44,.5,10),"#7a7068",-.28,.35,-.4),i>1&&Qe(t,.35,1.5,.2),i>2&&ws(t,.6,.1,-1.2,"#2a9be0",1.3),ea(t,.6,0,.4,.8),t.out()},kwai(){let i=new Gt;i.a(X(2.4,.08,2.3),"#d8b04a",-.28,.04,-.36);for(let n=0;n<8;n++)i.a(ie(.1,.24,4),"#e8c868",-1.3+n*.77%2.1,.16,-1.3+n*.53%1.9,.4,n);for(let[n,s,r,a]of[[-.28,-1.5,2.4,0],[-1.5,-.36,2.3,1]])for(let o of[.4,.75])i.a(X(a?.06:r,.07,a?r:.06),Ze,n,o,s);for(let[n,s]of[[-1.5,-1.5],[.9,-1.5],[-1.5,.8],[-.3,-1.5]])Be(i,n,0,s,.95,.07);let t=Xi.kwai(),e=t.attributes.color;for(let n=0;n<e.count;n++){let s=e.getX(n);Math.abs(s-e.getY(n))<.06&&s<.2&&s>.03&&e.setXYZ(n,.92,.78,.72)}return i.g(t,-.3,.08,-.35,.5,.56),i.a(X(.9,.26,.4),he,.4,.14,.6),i.a(Ct(.3,7,5),xn,.4,.3,.6,0,0,0,[1.3,.5,.6]),i.out()},chaang(){let i=new Gt;i.a(X(2.6,.08,2.6),"#d8b04a",-.2,.04,-.3),i.g(Xi.chang(),-.35,.06,-.55,.45,.56);for(let t=0;t<3;t++)i.a(ie(.06,.5,4),Si,.65+t*.09,.3,.5,0,0,.4*(t-1));return i.a(Ct(.2,7,5),"#ffd84a",.6,.16,.75,0,0,0,[1.4,.6,1]),i.out()},sampao(){let i=new Gt,t=new ze(1,14,7,0,6.283,1.4,1.75);i.a(t,"#7a3a24",-.3,1,-.5,0,0,0,[1.05,.95,1.75]),i.a(tn(1,.06,6.283,5,22),"#f2c23a",-.3,1.13,-.5,1.57,0,0,[1.05,1.75,1]),i.a(X(1.7,.08,2.8),Ze,-.3,1.05,-.5);for(let n of[-1,1])i.a(Ct(.2,9,6),"#fff",-.3+n*.72,.85,.85,0,0,0,[.5,1,1]),i.a(Ct(.1,7,5),"#1a1210",-.3+n*.82,.85,.93);i.a(X(1.3,.9,1),we,-.3,1.5,-1.4),i.a(X(.4,.5,.03),"#ffd27a",-.3,1.5,-.88,0,0,0,1,{e:1});for(let n of[-1,1])i.a(X(1.6,.08,.75),n>0?Hn:Ts,-.3,2.15,-1.4+n*.28,n*.55);let e=(n,s,r,a,o)=>{Be(i,n,1,s,r+.4,.07);for(let c=0;c<5;c++)i.a(X(a*(1-c*.08),r/5*.94,.04),c%2?o:"#e8c08a",n+.18,1.5+(c+.5)*r/5,s,0,.25,0,1,{m:1,pv:[n,.4,s]}),i.a(pt(.025,.025,a*(1-c*.08)+.1,4),he,n+.18,1.5+(c+1)*r/5,s+.03,0,.25,1.57,1,{m:1,pv:[n,.4,s]})};return e(-.3,-.3,2.7,1.5,"#c2452c"),e(-.35,.75,1.9,1,"#c2452c"),Qe(i,.6,1.6,.75,1.3),i.out()}},wh=[()=>null,()=>{let i=new Gt;return Pn(i,-.9,0,-.9,1.3,1),Pn(i,-.45,0,-1.05,1,2),i.out()},()=>{let i=new Gt;return qi(i,-.9,0,-.95,.5),qi(i,-.4,0,-1.05,.36),i.a(tn(.2,.06,6.283,6,12),Te,-.9,.55,-.95,1.57),i.out()},()=>{let i=new Gt;return mr(i,-.95,0,-.95,.75),Pn(i,-.4,0,-1,1.1,0),i.out()},()=>null,()=>{let i=new Gt;i.a(X(1.1,.09,.4),we,-.7,.36,-1);for(let t of[-1.1,-.3])Be(i,t,0,-1,.34,.05);return i.a(pt(.02,.03,1.9,5),Ce,.2,.95,-1.2,0,0,.25),i.out()}];function zo(i,t){let e=new Gt,n=["#c08a50","#b07c44","#a8743e","#bd8850"];for(let s=0;s<6;s++)e.a(X(3.18,.12,.5),n[(s+i)%4],0,-.06,-1.333+s*.533);for(let s of[-1.1,0,1.1])e.a(X(3.2,.14,.14),he,0,-.18,s);for(let s=0;s<4;s++)e.a(pt(.21,.21,3.2,7),s%2?bi:"#8a9a4a",0,-.42,-1.2+s*.8,0,0,1.5708);for(let[s,r]of t){let a=!!s,o=s*1.52,c=r*1.52;for(let l=-1;l<=1;l+=2)Be(e,o+(a?0:l*1.1),0,c+(a?l*1.1:0),.52,.055,he);if(e.a(Yi(a?[[o,.46,-1.1],[o,.34,0],[o,.46,1.1]]:[[-1.1,.46,c],[0,.34,c],[1.1,.46,c]],.022,8,4),Te),e.a(X(a?.08:3.2,.16,a?3.2:.08),he,s*1.6,-.08,r*1.6),(i+(a?1:0)+(s+r>0?1:0))%2){let h=s*1.44,d=r*1.44;e.a(X(a?.3:1.5,.24,a?1.5:.3),i%3?"#8a5a34":"#2f7f8a",h,.12,d);for(let p=0;p<7;p++){let u=(p/6-.5)*1.5*.88,g=h+(a?0:u),_=d+(a?u:0),m={m:1,pv:[g,.1,_]};e.a(ie(.09,.42,4),p%2?xn:Si,g,.4,_,.25*(p%3-1),p,.3*(p%2*2-1),1,m),(p+i)%3===0&&e.a(Ct(.07,6,5),["#ff7ab0","#f7c531","#e0342a","#fff"][i],g,.55,_,0,0,0,1,m),p%2&&e.a(Ct(.13,6,4),As,h+(a?s*.2:u),.02,d+(a?u:r*.2),0,0,0,[1,1.5,1],m)}}}return e.out()}var ra={log(){let i=new Gt;for(let[t,e]of[[-.22,0],[.22,0],[0,.24]]){i.a(pt(.17,.17,1.7,8),"#9a6438",0,e,t,0,0,1.5708);for(let n of[-1,1])i.a(pt(.12,.12,.02,8),"#e0b880",n*.86,e,t,0,0,1.5708)}return i.out()},bundle(){let i=new Gt;for(let t=0;t<7;t++)i.a(pt(.13,.13,2.3,7),t%2?Ce:"#9ab04a",0,t%2*.2,-.5+t*.17,0,0,1.5708);for(let t of[-.7,.7])i.a(X(.1,.5,1.35),Te,t,.08,0);return i.out()},rope(){let i=new Gt;i.a(pt(.42,.42,.12,10),we,0,0,0);for(let t=0;t<3;t++)i.a(tn(.3-t*.03,.075,6.283,6,14),"#f0dcaa",0,.13+t*.12,0,1.57);return i.out()},fruit(){let i=new Gt;i.a(pt(.5,.36,.36,11),Ce,0,.05,0),i.a(tn(.5,.05,6.283,5,14),bi,0,.24,0,1.57);let t=["#f2a02a","#e0342a","#8ac04a","#f7d84a","#f2a02a"];for(let e=0;e<7;e++)i.a(Ct(.17,7,6),t[e%5],e<5?Math.cos(e*1.257)*.26:.1*(e-5),e<5?.32:.48,e<5?Math.sin(e*1.257)*.26:0);return i.out()},tum(){let i=new Gt;return mr(i,0,-.25,0,1.15),i.out()},iron(){let i=new Gt;return i.a(X(1,.2,.75),we,0,0,0),i.a(Ct(.3,9,6),"#4a5058",-.2,.25,0,0,0,0,[1,.7,1]),i.a(tn(.2,.05,3.14,5,9),"#4a5058",-.2,.4,0),i.a(X(.34,.14,.2),"#9aa4b0",.28,.2,.1,0,.4),i.a(X(.34,.14,.2),"#8a94a0",.25,.33,-.05,0,-.3),i.out()},chest(){let i=new Gt;i.a(X(.85,.42,.55),"#8a3a24",0,.1,0),i.a(pt(.28,.28,.85,10),"#a5482c",0,.32,0,0,0,1.5708);for(let t of[-.3,.3])i.a(X(.08,.75,.6),"#f2c23a",t,.18,0);return i.a(X(.16,.18,.06),"#ffe07a",0,.28,.3,0,0,0,1,{e:1}),i.out()},raft(){let i=new Gt;for(let t=0;t<4;t++)i.a(pt(.16,.16,1.9,7),t%2?Ze:we,0,0,-.5+t*.33,0,0,1.5708);for(let t of[-.6,.6])i.a(X(.1,.1,1.4),Te,t,.17,0);return i.out()},straw(){let i=new Gt;i.a(Ct(1.35,10,6),"#d8b04a",0,-.1,0,0,0,0,[1.25,.35,1]);for(let t=0;t<14;t++)i.a(ie(.12,.5,4),t%2?"#e8c868":"#c89a3a",Math.cos(t*.45)*1.4,.1,Math.sin(t*.45)*1.1,Math.sin(t)*.8,0,Math.cos(t*2)*.8);return i.out()},hook(){let i=new Gt;i.a(pt(.05,.05,.5,6),he,0,.1,0);for(let t=0;t<3;t++){let e=t*2.09;i.a(Yi([[0,-.15,0],[Math.cos(e)*.22,-.2,Math.sin(e)*.22],[Math.cos(e)*.3,.05,Math.sin(e)*.3]],.035,8,5),Mi)}return i.out()},boat(){let i=new Gt;i.a(new ze(1,14,6,0,6.283,1.45,1.6),"#8a5a34",0,.35,0,0,0,0,[2.3,.62,.72]),i.a(tn(1,.05,6.283,5,22),Te,0,.42,0,1.57,0,0,[2.3,.72,1]),i.a(X(3.6,.06,1),Ze,0,.32,0);for(let e of[-.6,1.2])for(let n of[-.45,.45])Be(i,e,.3,n,1.35,.04,Ce);for(let e of[-1,1])i.a(X(2.1,.06,.62),e>0?"#e0342a":"#f7c531",.3,1.78,e*.26,e*.5);let t=["#e0342a","#f2a02a","#8ac04a","#f7d84a"];for(let e=0;e<12;e++)i.a(Ct(.13,6,5),t[e%4],-1.5+e%6*.17,.45+(e>5?.14:0),-.2+e%3*.2);return mr(i,.9,.33,-.15,.55),mr(i,.5,.33,.1,.45,"#3f7f8a"),ea(i,.1,.33,-.1,.8),i.a(Ct(.13,8,6),"#ffd27a",-.6,1.45,.45,0,0,0,1,{e:1,m:5,pv:[-.6,1.7,.45]}),i.a(pt(.03,.03,2.4,5),Ze,-1.7,.9,.3,.3,0,.9),i.out()}},Mh=(i,t,e,n,s=5)=>{i.a(Yi([[0,-1,0],[.25,s*.5,0],[.1,s,.1]],.16,7,6),"#8a6240",t,0,e,0,t,0,n);for(let r=0;r<8;r++){let a=r*.785+t;i.a(ie(.42,2.6,4),r%2?xn:As,t+Math.sin(a)*1.15*n,(s-.15)*n,e+Math.cos(a)*1.15*n,Math.cos(a)*1.85,0,-Math.sin(a)*1.85,[n,n,n*.5])}for(let r=0;r<3;r++)i.a(Ct(.17,6,5),"#7a5a2a",t+Math.cos(r*2)*.25*n,(s-.35)*n,e+Math.sin(r*2)*.25*n,0,0,0,n)},No=(i,t,e,n,s=xn)=>{i.a(pt(.3,.42,3,7),"#6b4a2c",t,.4*n,e,0,0,0,n);for(let[r,a,o,c]of[[0,2.6,0,1.7],[1.2,2,.4,1.15],[-1.15,2.1,-.3,1.25],[.2,3.6,0,1.1]])i.a(Ct(c,9,7),c>1.6?s:Si,t+r*n,a*n,e+o*n,0,0,0,[n,n*.85,n])},bh=(i,t,e,n,s,r="#b5452f",a="#8f3423")=>{let o=(c,l,h,d,p,u=0,g=0)=>{let _=Math.cos(s),m=Math.sin(s),f=new hn(u,s,g,"YXZ"),y=Sh(c);y.applyMatrix4(new ce().makeRotationFromEuler(f)),i.a(y,l,t+(h*_+p*m)*n,d*n,e+(-h*m+p*_)*n,0,0,0,n)};o(X(4.6,1.6,3),"#c89a64",0,-.2,0),o(X(1,.8,.1),"#3a2416",.8,.1,1.52);for(let c of[-1,1])o(X(5.6,.16,1.35),r,0,1.5,c*.62,c*.72),o(X(5.7,.16,1.2),a,0,.75,c*1.6,c*.55);o(X(5.8,.16,.2),Te,0,1.95,0);for(let c of[-1,1])o(ie(.12,.8,5),Te,c*2.85,2.2,0,0,-c*.3)},ta=(i,t,e,n,s="#d8a888",r="#c08868")=>{i.a(pt(3.6,4.2,1.6,14),r,t,-.2*n,e,0,0,0,n),i.a(pt(2.9,3.3,1,14),s,t,1.1*n,e,0,0,0,n),i.a(new ze(2.6,14,9,0,6.283,0,1.6),s,t,1.6*n,e,0,0,0,[n,n*1.5,n]),i.a(X(1.7,.9,1.7),r,t,5.6*n,e,0,0,0,n);for(let a=0;a<6;a++)i.a(pt(.78-a*.11,.86-a*.11,.36,10),a%2?s:r,t,(6.3+a*.38)*n,e,0,0,0,n);i.a(ie(.24,3,8),s,t,10*n,e,0,0,0,n),i.a(Ct(.16,6,5),"#ffd84a",t,11.5*n,e,0,0,0,n,{e:1})},zf=(i,t,e,n)=>{let s="#c89878",r="#a87858";for(let a=0;a<2;a++)i.a(X(7-a*1.3,1.4,7-a*1.3),a?s:r,t,(.1+a*1.3)*n,e,0,0,0,n);for(let a=0;a<8;a++){let o=2.3*Math.sqrt(1-Math.pow(a/8.6,2));i.a(pt(o*.9,o,1.15,10),a%2?s:r,t,(2.7+a*1.1)*n,e,0,0,0,n)}for(let a=0;a<4;a++)i.a(X(1.3,2.6,1.3),r,t+Math.cos(a*1.571)*2.3*n,3.1*n,e+Math.sin(a*1.571)*2.3*n,0,0,0,n);i.a(ie(.24,2,7),"#f2c23a",t,12.3*n,e,0,0,0,n)},Dx=(i,t,e,n)=>{for(let s=0;s<9;s++){let r=s*.7+t;i.a(ie(.3,3.6,4),s%3?As:xn,t+Math.sin(r)*.7*n,1.4*n,e+Math.cos(r)*.7*n,Math.cos(r)*.42,0,-Math.sin(r)*.42,[n,n,n*.5],{m:1,pv:[t,-1,e]})}},Fo=(i,t,e,n,s=0)=>{let r=s%2?"#8a9a8e":"#a4a898";i.a(new xs(1,1),r,t,1.6*n,e,s,s*2,0,[n*2.4,n*4.4,n*2]),i.a(new xs(1,1),"#7a8a80",t+1.6*n,.6*n,e+.6*n,s,1,0,[n*1.7,n*2.4,n*1.6]);for(let a=0;a<5;a++)i.a(Ct(1,7,5),a%2?xn:As,t+Math.cos(a*1.3+s)*1.2*n,(4.4+a%2*.9)*n,e+Math.sin(a*1.3)*1*n,0,0,0,[n*1.2,n*.8,n*1.1])},Bf=(i,t,e,n,s)=>{for(let r of[-1.4,0,1.4])for(let a of[-1,1])Be(i,t+r*n,-2,e+a*n,3.2,.1*n);i.a(X(3.6,.14,2.8),he,t,1.2,e,0,0,0,[n,1,n]),i.a(X(2.8,1.5,1.8),s%2?"#c89a64":"#b07a45",t,2,e-.3*n,0,0,0,[n,1,n]),i.a(X(.7,1,.05),"#ffd27a",t+.5*n,1.9,e+.62*n,0,0,0,1,{e:1});for(let r of[-1,1])i.a(X(3.7,.14,1.5),["#b5452f","#2f8f7c","#c9a35a"][s%3],t,3.1,e-.3*n+r*.62*n,r*.6,0,0,[n,1,n]);i.a(Ct(.18,7,6),"#ff9a3a",t-1.5*n,1.9,e+1.3*n,0,0,0,1,{e:1})},Ux=i=>{let t=i*9301+49297;return()=>(t=(t*9301+49297)%233280)/233280};function kf(i){let t=new Gt,e=Ux(i*7+3),n=(s,r,a,o,c=.35)=>{let l=0,h=0;for(;l<s&&h++<400;){let d=e()*6.283,p=r+e()*(a-r),u=Math.cos(d)*p*1.15,g=Math.sin(d)*p;g>20&&e()>c||Math.abs(g)<16&&Math.abs(u)>24&&Math.abs(u)<60&&Math.abs(g)<18||o(u,g,.8+e()*.7,l++)}};if(i===1&&(n(16,32,85,(s,r,a)=>Mh(t,s,r,a*1.1)),n(9,34,80,(s,r,a,o)=>bh(t,s,r,a,e()*3,o%2?"#c9a35a":"#b5452f",o%2?"#a27c3c":"#8f3423")),n(9,36,90,(s,r,a)=>No(t,s,r,a*1.2)),n(7,28,60,(s,r,a)=>{t.a(Ct(1.4,9,6),"#d8b04a",s,.2,r,0,0,0,[a,a,a]),t.a(ie(.5,1,6),"#c89a3a",s,1.7*a,r)}),n(26,20,55,(s,r)=>{for(let a=0;a<4;a++)t.a(ie(.05,1.1,3),"#b8c85a",s+a*.25,.3,r+a%2*.3,.1,a,(a-1.5)*.16,1,{m:1,pv:[s,-1,r]})},.7)),i===2){ta(t,-30,-46,1.35),ta(t,-14,-50,1.6),ta(t,2,-47,1.35),zf(t,28,-50,1.35),zf(t,-54,-14,1.1),ta(t,50,-24,1),n(8,34,70,(s,r,a)=>bh(t,s,r,a*1.25,e()*3,"#c2452c","#d8812a")),n(7,36,80,(s,r,a)=>No(t,s,r,a*1.2)),n(6,26,42,(s,r,a)=>{t.a(pt(.6,.7,3.4,9),"#c08868",s,.6*a,r,.1,0,.08,a)}),t.a(Ct(1.6,12,9),"#c8a088",14,1.4,-34,0,0,0,[1,1.15,1]),t.a(ie(.5,1.2,8),"#c8a088",14,3.8,-34);for(let s of[-1,1])t.a(Ct(.3,8,6),"#b88868",14+s*1.6,1.2,-34,0,0,0,[.5,2,.9]);t.a(X(.9,.12,.2),"#8a5a44",14,.95,-32.4);for(let s of[-1,1])t.a(X(.6,.09,.2),"#8a5a44",14+s*.6,1.75,-32.5,0,0,s*-.1)}if(i===3&&(n(44,27,75,(s,r,a)=>Dx(t,s,r,a*1.15),.5),n(20,34,80,(s,r,a)=>No(t,s,r,a*1.5,As)),n(10,30,62,(s,r,a)=>{for(let o=0;o<5;o++)t.a(Yi([[0,1.6,0],[Math.cos(o*1.25)*1.1,.9,Math.sin(o*1.25)*1.1],[Math.cos(o*1.25)*1.5,-.8,Math.sin(o*1.25)*1.5]],.1,6,5),"#7a5a3a",s,0,r,0,0,0,a);t.a(pt(.2,.3,2.4,6),"#7a5a3a",s,2.5*a,r,0,0,0,a),t.a(Ct(1.5,9,7),xn,s,4.2*a,r,0,0,0,[a*1.2,a*.8,a*1.2])})),i===4){for(let r=0;r<9;r++)Bf(t,-46+r*11.4,-31-r*37%5,1.2,r);for(let r=0;r<4;r++)Bf(t,-36+r*24,34+r*17%6,1.1,r+1);t.a(X(98,.16,1.6),we,0,1.1,-27),n(10,28,70,(r,a,o)=>Mh(t,r,a,o*1.1));let s=ra.boat();for(let[r,a,o]of[[-22,-22,.2],[-9,-24,-.1],[7,-23,.15],[20,-21,2.9],[34,-23,.1]])t.g(s,r,-.1,a,o,1.1);for(let r=0;r<30;r++)t.a(Ct(.2,7,5),["#e0342a","#f7c531","#ff8a3a"][r%3],-48+r*3.3,3.6-Math.sin(r%6/5*3.14)*.7,-27,0,0,0,1,{e:1});n(8,42,85,(r,a,o)=>No(t,r,a,o*1.3))}if(i===5){n(12,38,95,(s,r,a,o)=>Fo(t,s,r,a*1.1,o),.25);for(let[s,r,a]of[[-30,-34,.4],[36,-40,-.5]])t.a(new ze(1,14,7,0,6.283,1.4,1.75),"#6a3a28",s,.4,r,.2,a,.35,[2.4,2.2,5]),t.a(pt(.16,.2,8,6),he,s,3.4,r,.2,a,.35),t.a(X(3.4,.12,.12),he,s-1,5,r,.2,a,.35);n(7,30,60,(s,r)=>{t.a(pt(.5,.6,.5,10),"#e0342a",s,.1,r),t.a(ie(.42,1.1,8),"#fff",s,.9,r),t.a(Ct(.15,6,5),"#ffd27a",s,1.5,r,0,0,0,1,{e:1})})}if(i===6){for(let[s,r,a]of[[0,-58,1],[-46,-40,.6],[52,-36,.55]]){t.a(Ct(1,18,8),"#f0dca8",s,-.6,r,0,0,0,[24*a,2.2,12*a]),t.a(Ct(1,16,8),"#7ac05a",s,-.2,r-1,0,0,0,[19*a,3.6,9*a]);for(let o=0;o<7;o++)Mh(t,s+(o-3)*5.2*a,r+4*a+Math.sin(o*2)*2,.9+o%3*.15);Fo(t,s+7*a,r-6*a,1.9*a,1),Fo(t,s-8*a,r-7*a,1.5*a,2)}ta(t,-3,-57,.75,"#fff4dc","#f2c23a"),bh(t,9,-51,1,.2,"#c2452c","#d8812a"),n(9,34,80,(s,r,a,o)=>Fo(t,s,r,a*.7,o),.3)}for(let s=0;s<14;s++){let r=s/14*6.283,a=135;t.a(new _i(22+s*7%9*2,14+s*5%7*3,5),i===3?"#4a7a5a":"#7a9a94",Math.cos(r)*a,1,Math.sin(r)*a,0,s)}return t.out()}var Es=(i,t,e)=>i<t?t:i>e?e:i,en=(i,t,e)=>i+(t-i)*e,Th=Math.hypot,gr=(i,t)=>i+","+t,Bo=i=>{let t=new Bt(i);return Math.round(t.r*255)*65536+Math.round(t.g*255)*256+Math.round(t.b*255)},Nx=["#d8463a","#f2c23a","#2f8f9a","#5aa84a","#f4ead0","#8a5ab8","#e87a9a","#e88a3a"],Fx=["#3a4a8a","#6a3a2a","#2f6a5a","#8a3a4a","#4a4038","#a87a2a"],Ox=["#e8b088","#d89a6c","#c48250","#a86a40"],zx=[null,{t:"#4a9ad8",h:"#ffe9c0",w:"#2f8f9a",l:"#7fd0c4",d:"#1f6a80"},{t:"#3f86c8",h:"#ffd8a8",w:"#2f7f8a",l:"#8ac8b8",d:"#1c5a6a"},{t:"#5aa0a8",h:"#d8e8b8",w:"#3a7a5a",l:"#8ab87a",d:"#24523e"},{t:"#4a90d0",h:"#ffd0b0",w:"#3a8a8a",l:"#9ad8c0",d:"#22606a"},{t:"#4a7098",h:"#d0dce0",w:"#2a6a8a",l:"#8ac0d0",d:"#164a68"},{t:"#2f8fe0",h:"#fff0d0",w:"#20a0b0",l:"#a0f0e0",d:"#14788c"}],Bx=(i,t,e,n)=>n*(Math.sin(i*.16+e*1.15)*.55+Math.sin(t*.21-e*.85+i*.07)*.35+Math.sin((i+t)*.11+e*.6)*.4),ko="float WV(vec2 q,float t,float a){return a*(sin(q.x*.16+t*1.15)*.55+sin(q.y*.21-t*.85+q.x*.07)*.35+sin((q.x+q.y)*.11+t*.6)*.4);}",Ah=`uniform float uN,uFl;uniform vec3 uSun,uFog;uniform sampler2D uG;vec3 toon(vec3 c,vec3 n,vec3 v){float d=dot(n,normalize(vec3(-.45,.8,.5)));float k=mix(.6,1.,smoothstep(-.06,.06,d))+.13*smoothstep(.62,.68,d);float r=pow(1.-max(dot(n,v),0.),3.)*.3*step(0.,d);return c*k*mix(vec3(.9,.88,1.04),vec3(1.05,1.,.93),smoothstep(-.1,.3,d))+r*vec3(1.,.9,.7)*.6;}
vec3 lit(vec3 c,vec3 n,vec3 w,float e,float fd){vec3 v=cameraPosition-w;float ds=length(v);vec3 k=toon(c,n,v/ds)*uSun;float g=texture2D(uG,w.xz/51.2+.5).g;k+=c*vec3(1.,.6,.26)*g*uN*.85;k=mix(k,c*mix(1.02,1.7,uN)+vec3(.12,.06,0.)*uN,e);k+=c*uFl*.6;return mix(k,uFog,smoothstep(55.,185.,ds)*fd);}`,Vo=class{constructor(t){let e=this.R=new co({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.outputColorSpace=pn,this.dpr=Math.min(devicePixelRatio||1,2),this.Sc=new Hi,this.cam=new Ke(34,1,.5,420);let n=s=>({value:s});this.gd=new Uint8Array(1024*4),this.gt=new Br(this.gd,32,32),this.gt.magFilter=this.gt.minFilter=Cn,this.gt.needsUpdate=!0,this.U={uT:n(0),uN:n(0),uFl:n(0),uSun:n(new Bt(1,1,1)),uFog:n(new Bt),uG:n(this.gt),uA:n(.13),uW:n(1),uL:n([0,1,2,3,4].map(()=>new D(99,99,0))),uTop:n(new Bt),uHor:n(new Bt),uWa:n(new Bt),uWl:n(new Bt),uWd:n(new Bt),uSt:n(0),uR:n(0),uO:n(.03),uDk:n(0)},this.tm=0,this.cx=0,this.cz=1,this.yaw=.42,this.pit=.46,this.zm=19,this.am=.13,this.P={},this.PT=[],this.geoC={},this.boot(),this.size()}size(){let t=innerWidth,e=innerHeight;this.R.setPixelRatio(this.dpr),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t<e?52:40,this.cam.updateProjectionMatrix()}mat(t="",e={}){return new Ne({uniforms:e.u?{...this.U,...e.u}:this.U,vertexColors:!0,side:e.ln?qe:e.ds?ln:Jn,vertexShader:`${t}
attribute vec4 aM;
#ifdef RAFT
attribute vec2 aC;uniform vec3 uL[5];
#endif
varying vec3 vN,vC,vW;varying float vE;uniform float uT,uA,uW,uO;${ko}
void main(){vec3 p=position,n=normal;float m=mod(aM.x,10.);vE=step(9.5,aM.x);vec3 q=aM.yzw;
if(m>.5&&m<1.5){float h=max(0.,p.y-q.y);p.x+=sin(uT*1.7+q.x*.9+q.z*.7)*.07*h*uW;p.z+=cos(uT*1.3+q.x)*.03*h*uW;}
else if(m>1.5&&m<2.5){float a=uT*(.9+uW*.7),c=cos(a),s=sin(a);p.xy=mat2(c,s,-s,c)*(p.xy-q.xy)+q.xy;n.xy=mat2(c,s,-s,c)*n.xy;}
else if(m>2.5&&m<3.5){float a=uT*.55+q.x,c=cos(a),s=sin(a);p.xz=mat2(c,s,-s,c)*(p.xz-q.xz)+q.xz;n.xz=mat2(c,s,-s,c)*n.xz;}
else if(m>3.5&&m<4.5){float a=.3*smoothstep(.1,.9,sin(uT*.75+q.x)),c=cos(a),s=sin(a);p.yz=mat2(c,s,-s,c)*(p.yz-q.yz)+q.yz;}
else if(m>4.5){float a=sin(uT*1.5+q.x*2.+q.z)*.1*uW,c=cos(a),s=sin(a);p.xy=mat2(c,s,-s,c)*(p.xy-q.xy)+q.xy;}
vec4 w=modelMatrix*vec4(p,1.);n=normalize(mat3(modelMatrix)*n);
#ifdef RAFT
for(int i=0;i<5;i++)if(distance(aC,uL[i].xy)<.1){float k=uL[i].z;w.y+=sin(uT*31.)*.05*k+.08*k;w.x+=sin(uT*37.+w.y)*.07*k;w.xz+=(aC-vec2(0.))*0.;}
w.y+=WV(w.xz,uT,uA)*.8+.5;
#endif
#ifdef LINE
w.xyz+=n*uO;
#endif
vN=n;vC=color;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:e.ln?`varying vec3 vW,vC;uniform vec3 uFog,uSun;void main(){float d=distance(cameraPosition,vW);gl_FragColor=vec4(mix(vC*.16*uSun+vec3(.012,.008,.014),uFog,smoothstep(45.,150.,d)),1.);
#include <colorspace_fragment>
}`:`varying vec3 vN,vC,vW;varying float vE;${Ah}void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;gl_FragColor=vec4(lit(vC,n,vW,vE,1.),1.);
#include <colorspace_fragment>
}`})}add(t,e,n=1){let s=new kn,r=e?this.mR:this.mN,a=new ge(t,r);if(a.frustumCulled=!e,s.add(a),n){let o=new ge(t,e?this.lR:this.lN);o.frustumCulled=!e,s.add(o)}return this.Sc.add(s),s}boot(){let t=this.Sc,e=this.U;this.mN=this.mat("",{ds:1}),this.mR=this.mat(`#define RAFT
`,{ds:1}),this.lN=this.mat(`#define LINE
`,{ln:1}),this.lR=this.mat(`#define RAFT
#define LINE
`,{ln:1});let n="float h1(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}";this.sky=new ge(new ze(300,32,20),new Ne({side:qe,depthWrite:!1,uniforms:e,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float uT,uN,uSt,uFl,uDk;uniform vec3 uTop,uHor;${n}void main(){vec3 d=normalize(p);float y=max(d.y,0.);vec3 s=mix(uHor,uTop,smoothstep(0.,.55,pow(y,.75)));vec2 q=d.xz/(y+.16);float c=ns(q*1.1+uT*.012)*.6+ns(q*2.7-uT*.02)*.4;float cv=mix(.56,.3,uSt);vec3 cc=mix(mix(vec3(1.),uHor,.35),uHor*.75,uSt);cc=mix(cc,vec3(.16,.18,.3),uN);s=mix(s,cc,smoothstep(cv,cv+.09,c)*smoothstep(.02,.2,y)*.85);vec3 sd=normalize(vec3(-.42,mix(.62,.12,uDk),-.8));float a=distance(d,sd);s=mix(s,vec3(1.,.97,.82),smoothstep(.075,.07,a)*(1.-uN)*(1.-uSt));s+=vec3(1.,.6,.25)*.3*exp(-a*3.5)*(1.-uN)*(1.-uSt);vec3 md=normalize(vec3(.4,.42,-.8));float b=distance(d,md);s=mix(s,vec3(1.,.97,.86),smoothstep(.072,.067,b)*uN*(1.-uSt));s+=vec3(.5,.6,.9)*.25*exp(-b*5.)*uN*(1.-uSt);vec2 g=d.xz/(d.y+.4)*42.;float st=step(.985,h1(floor(g)))*smoothstep(.35,.1,length(fract(g)-.5));s+=st*uN*(1.-uSt)*(.6+.4*sin(uT*3.+h1(floor(g))*40.));s+=uFl*vec3(.7,.75,1.)*(.4+c);gl_FragColor=vec4(s,1.);
#include <colorspace_fragment>
}`})),this.sky.renderOrder=-2,this.sky.frustumCulled=!1,t.add(this.sky);let s=new Se,r=70,a=96,o=new Float32Array((r+1)*a*3),c=[];for(let m=0;m<=r;m++)for(let f=0;f<a;f++){let y=Math.pow(m/r,1.9)*250,v=f/a*6.28319;if(o.set([Math.cos(v)*y,0,Math.sin(v)*y],(m*a+f)*3),m<r){let x=(f+1)%a;c.push(m*a+f,m*a+x,(m+1)*a+f,m*a+x,(m+1)*a+x,(m+1)*a+f)}}s.setAttribute("position",new ne(o,3)),s.setIndex(c),this.wat=new ge(s,new Ne({uniforms:e,side:ln,vertexShader:`varying vec3 vW;varying float vH;uniform float uT,uA;${ko}void main(){vec4 w=modelMatrix*vec4(position,1.);vH=WV(w.xz,uT,uA);w.y+=vH;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW;varying float vH;uniform float uT,uA,uSt,uR,uDk;uniform vec3 uWa,uWl,uWd,uHor;${Ah}${n}void main(){vec2 q=vW.xz;vec2 f=q-vec2(uT*1.5,sin(uT*.2)*.4);float ds=distance(cameraPosition,vW);float n=ns(f*vec2(.22,.42))*.6+ns(f*vec2(.6,1.1)+uT*.12)*.4;float n2=ns(f*vec2(.34,.95)-uT*.1);vec3 c=mix(uWd,uWa,smoothstep(.32,.36,n+vH*.25/(uA+.2)*.35));c=mix(c,mix(uWa,uWl,.5),smoothstep(.6,.63,n));float far=smoothstep(26.,80.,ds);float ln=smoothstep(.045,.018,abs(n2-.52))*smoothstep(.45,.6,n)*(1.-far);c=mix(c,uWl,ln*.85);float wc=smoothstep(.62,1.,vH/(uA+.01))*smoothstep(.3,.6,uSt)*smoothstep(.5,.56,ns(f*vec2(1.6,3.6)));c=mix(c,vec3(.93,.97,1.),wc*.7);
vec4 g=texture2D(uG,q/51.2+.5);vec4 g2=texture2D(uG,(q+vec2(-.9,-1.3))/51.2+.5);c*=1.-.42*smoothstep(.55,.95,g2.r)*(1.-uN*.5);float wb=g.r+(ns(q*1.7+uT*.5)-.5)*.16+sin(uT*1.4+q.x*.6)*.03;float fo=smoothstep(.86,.89,wb)+smoothstep(.71,.73,wb)*smoothstep(.77,.75,wb)*.55;c=mix(c,vec3(.95,.99,1.),clamp(fo,0.,1.)*.88);
vec3 v=normalize(cameraPosition-vW);float fr=pow(1.-max(v.y,0.),4.);c=mix(c,uHor*.95,fr*.55);c*=uSun;c+=uWl*uFl*.5;float gl=step(.86,ns(f*vec2(3.2,5.)+uT*.8))*smoothstep(.5,.62,n);c+=vec3(1.,.9,.7)*gl*(1.-far)*mix(.32,.1,uN)*(1.-uSt);vec4 g3=texture2D(uG,(q+vec2(0.,-1.6))/51.2+.5);c+=vec3(1.,.55,.2)*max(g.g,g3.g*.8)*uN*(.07+.5*step(.56,ns(f*vec2(1.1,4.))))*smoothstep(.12,.7,max(g.g,g3.g));
if(uR>.01){vec2 rc=floor(q*1.1),rf=fract(q*1.1)-.5;float rh=h1(rc),rt=fract(uT*1.3+rh*7.);float rr=length(rf-(vec2(h1(rc+3.),h1(rc+7.))-.5)*.5);c+=smoothstep(.05,.0,abs(rr-rt*.4))*(1.-rt)*.4*uR*(1.-far);}
c=mix(c,uFog,smoothstep(60.,200.,ds));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),this.wat.frustumCulled=!1,t.add(this.wat);let l=700,h=new Float32Array(l*6),d=new Float32Array(l*2);for(let m=0;m<l;m++){let f=(Math.random()-.5)*50,y=Math.random()*24,v=(Math.random()-.5)*50;h.set([f,y,v,f,y,v],m*6),d.set([0,1],m*2)}let p=new Se;p.setAttribute("position",new ne(h,3)),p.setAttribute("k",new ne(d,1)),this.rain=new uo(p,new Ne({transparent:!0,depthWrite:!1,uniforms:{...e,c:{value:new ft}},vertexShader:"attribute float k;uniform float uT,uSt;uniform vec2 c;varying float a;void main(){vec3 p=position;p.y=mod(p.y-uT*26.,24.);p.x+=p.y*.22*(1.+uSt*1.6);p.y+=k*.9;p.x+=k*.2*(1.+uSt*1.6);p.xz+=c;a=k;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float uR;varying float a;void main(){gl_FragColor=vec4(.85,.93,1.,uR*.5*a);}"})),this.rain.frustumCulled=!1,t.add(this.rain);let u=this.pn=260,g=new Se;this.pp=new Float32Array(u*3),this.pa=new Float32Array(u*4),this.ps=new Float32Array(u*2),g.setAttribute("position",new ne(this.pp,3)),g.setAttribute("a",new ne(this.pa,4)),g.setAttribute("s",new ne(this.ps,2)),this.PT=Array.from({length:u},()=>({l:0})),this.pi=0,this.pm=new kr(g,new Ne({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 a;attribute vec2 s;varying vec4 c;varying float k;uniform float h;void main(){c=a;k=s.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(s.x*h/-p.z,h*.09);}",fragmentShader:"varying vec4 c;varying float k;void main(){vec2 u=gl_PointCoord-.5;float r=length(u);if(k<.5){if(r>.48)discard;}else if(k<1.5){float a=atan(u.y,u.x);if(r>.2+.26*pow(abs(cos(a*2.5)),3.))discard;}else if(k<2.5){float a=r<.12?0.:0.;if(r>.48||r<.36)discard;}gl_FragColor=k>2.5?vec4(c.rgb,c.a*exp(-r*r*14.)*(1.-smoothstep(.4,.5,r))):c;}"})),this.pm.frustumCulled=!1,t.add(this.pm),this.hg=new Se,this.hp=new Float32Array(270),this.hs=new Float32Array(90),this.hg.setAttribute("position",new ne(this.hp,3)),this.hg.setAttribute("s",new ne(this.hs,1)),this.hm=new kr(this.hg,new Ne({transparent:!0,depthWrite:!1,blending:Qs,uniforms:{...e,h:{value:600}},vertexShader:`attribute float s;uniform float h,uT,uA;${ko}void main(){vec3 q=position;q.y+=WV(q.xz,uT,uA)*.8+.5;vec4 p=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(s*h/-p.z,h*.6);}`,fragmentShader:"uniform float uN;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.62,.26)*exp(-r*r*5.)*(1.-smoothstep(.8,1.,r))*uN*.42,1.);}"})),this.hm.frustumCulled=!1,t.add(this.hm);let _=new Gi(3,3).rotateX(-1.5708);this.gh=new ps(_,new Ne({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`varying vec2 u;varying vec3 c;uniform float uT,uA;${ko}void main(){u=uv;c=instanceColor;vec4 w=instanceMatrix*vec4(position,1.);w.y+=WV(w.xz,uT,uA)*.8+.56;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying vec2 u;varying vec3 c;uniform float uT;void main(){vec2 d=abs(u-.5);float e=max(d.x,d.y);float a=smoothstep(.42,.44,e)*.95+.24+.1*sin(uT*4.);float p=smoothstep(.05,.035,min(d.x,d.y))*step(e,.17)*.9;gl_FragColor=vec4(c,max(a,p));}"}),70),this.gh.frustumCulled=!1,this.gh.count=0,this.gh.setColorAt(0,new Bt),t.add(this.gh),this.men(),this.ropes(),this.raft=null,this.scn=null}men(){let t=this.nm=38,e=Lo(Nf(),1e-4);for(let a of["iA","iB","iC","iD"])e.setAttribute(a,new ds(new Float32Array(t*4),4).setUsage(xf));this.pg=e;let n=`attribute vec4 aD;attribute vec3 aP;attribute vec4 iA,iB,iC,iD;varying vec3 vN,vC,vW;varying vec2 vU;varying float vF;uniform float o;vec3 u3(float f){return vec3(floor(f/65536.),floor(mod(f,65536.)/256.),mod(f,256.))/255.;}vec3 rX(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}vec3 rY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}vec3 rZ(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
  void main(){vec3 p=position,n=normal;float j=aD.y,v=floor(iC.w/8.),f=iC.w-v*8.;if(aD.w>.5&&abs(aD.w-v)>.1)p=aP;
  if(j>.5&&j<2.5){float a=j<1.5?iA.x:iA.y,k=j<1.5?iA.z:iA.w;p-=aP;if(aD.z>.5){vec3 kn=vec3(0.,-${Uf.toFixed(2)},0.);p=rX(p-kn,k)+kn;n=rX(n,k);}p=rX(p,a)+aP;n=rX(n,a);}else if(j>2.5&&j<4.5){float a=j<3.5?iB.x:iB.y,z=j<3.5?iB.z:iB.w;p=rX(rZ(p-aP,z),a)+aP;n=rX(rZ(n,z),a);}else if(j>4.5&&j<5.5){p=rX(p-aP,iC.z)+aP;n=rX(n,iC.z);}
  if(j>2.5){vec3 h=vec3(0.,${ti.toFixed(2)},0.);p=rX(rY(p-h,iC.y),iC.x)+h;n=rX(rY(n,iC.y),iC.x);}
  vec4 w=instanceMatrix*vec4(p,1.);vN=normalize(mat3(instanceMatrix)*n);w.xyz+=vN*o;vW=w.xyz;float s=aD.x;vC=s<.5?color:s<1.5?u3(iD.x):s<2.5?u3(iD.y):s<3.5?u3(iD.z):s<4.5?u3(iD.w):u3(iD.z);vF=s>4.5?1.:0.;vU=uv.x<0.?vec2(-1.):(vec2(uv.x,1.-uv.y)+vec2(mod(f,2.),floor(f/2.)))*.5;gl_Position=projectionMatrix*viewMatrix*w;}`,s=Ff(),r=a=>new Ne({vertexColors:!0,side:a?qe:ln,uniforms:{...this.U,o:a?this.U.uO:{value:0},f:{value:s}},vertexShader:n,fragmentShader:a?`varying vec3 vC;void main(){gl_FragColor=vec4(.05,.03,.04,1.);
#include <colorspace_fragment>
}`:`uniform sampler2D f;varying vec3 vN,vC,vW;varying vec2 vU;varying float vF;${Ah}void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 b=vC;if(vF>.5&&vU.x>=0.){vec4 q=texture2D(f,vU);b=mix(b,pow(q.rgb/max(q.a,.01),vec3(2.2)),q.a);}gl_FragColor=vec4(lit(b,n,vW,0.,1.),1.);
#include <colorspace_fragment>
}`});this.mm=new ps(e,r(0),t),this.mo=new ps(e,r(1),t),this.mo.instanceMatrix=this.mm.instanceMatrix;for(let a of[this.mm,this.mo])a.frustumCulled=!1,this.Sc.add(a);this.vp=new Map}ropes(){let t=new xi(.035,.035,1,5).translate(0,.5,0);this.rp=new ps(t,new Vi({color:"#f0dcaa"}),70),this.rp.frustumCulled=!1,this.rp.count=0,this.Sc.add(this.rp),this.hkM=[0,1,2,3].map(()=>{let e=this.add(this.geo("i_hook",ra.hook));return e.visible=!1,e})}geo(t,e){return this.geoC[t]||(this.geoC[t]=e())}bake(t){let e=[],n=sa[t.roof||0].map(m=>new Bt(m));for(let m of t.cells){let f=[[1,0],[-1,0],[0,1],[0,-1]].filter(([x,R])=>!In(t,m.x+x,m.z+R)),y=f.map(x=>x.join("")).join("_"),v=(m.x*7+m.z*13+99)%4;if(e.push([this.geo("f"+y+v,()=>zo(v,f)),m,0]),m.k)e.push([this.geo("b"+m.k+m.lv,()=>Oo[m.k](m.lv)),m,m.br?1:0]);else{let x=(m.x*5+m.z*11+77)%wh.length,R=this.geo("d"+x,wh[x]);R&&e.push([R,m,0])}}let s=0,r=0;for(let[m]of e)s+=m.attributes.position.count,r+=m.index.count;let a=new Float32Array(s*3),o=new Float32Array(s*3),c=new Float32Array(s*3),l=new Float32Array(s*4),h=new Float32Array(s*2),d=new Uint32Array(r),p=0,u=0;for(let[m,f,y]of e){let v=f.x*3.2,x=f.z*3.2,R=m.attributes,T=R.position.count,E=R.position.array,P=R.color.array,S=R.aM.array;o.set(R.normal.array,p*3);for(let C=0;C<T;C++){let k=E[C*3],z=E[C*3+1],G=E[C*3+2];if(y){let j=z;z=z*.86-k*.16*.6,k=k+j*.16,G+=j*.08}a[(p+C)*3]=k+v,a[(p+C)*3+1]=z,a[(p+C)*3+2]=G+x;let Z=P[C*3],H=P[C*3+1],st=P[C*3+2];if(H<.001&&st>.99){let N=n[Z>.9?0:1];Z=N.r,H=N.g,st=N.b}let L=y?.5:1;c[(p+C)*3]=Z*L,c[(p+C)*3+1]=H*L,c[(p+C)*3+2]=st*L,l[(p+C)*4]=y?S[C*4]%10:S[C*4],l[(p+C)*4+1]=S[C*4+1]+v,l[(p+C)*4+2]=S[C*4+2],l[(p+C)*4+3]=S[C*4+3]+x,h[(p+C)*2]=v,h[(p+C)*2+1]=x}let M=m.index.array;for(let C=0;C<M.length;C++)d[u+C]=M[C]+p;p+=T,u+=M.length}let g=new Se;if(g.setAttribute("position",new ne(a,3)),g.setAttribute("normal",new ne(o,3)),g.setAttribute("color",new ne(c,3)),g.setAttribute("aM",new ne(l,4)),g.setAttribute("aC",new ne(h,2)),g.setIndex(new ne(d,1)),this.raft){let m=this.raft.children[0].geometry;for(let f of this.raft.children)f.geometry=g;m.dispose()}else this.raft=this.add(g,1);this.nvR=s;let _=[];for(let m of t.cells){if(m.br)continue;let f={hokhom:2.4+m.lv*.5,ruen:1.5,krua:1.6,chang:1.7,sala:1.4,mo:1.4,uu:1,sampao:1.7,krachang:m.lv>2?1:0,yo:m.lv>2?1:0,yung:m.lv>2?1:0,len:m.lv>2?1:0,pet:m.lv>2?1:0,kanghan:m.lv>1?.8:0}[m.k]||0;f&&_.push([m.x*3.2-.3,m.z*3.2,f,m.k==="hokhom"?2.45+m.lv*.95:m.k==="sala"?1.5:1.1+(m.lv-1)*1.2])}this.li=_;for(let m=0;m<32;m++)for(let f=0;f<32;f++){let y=(f+.5)*1.6-25.6,v=(m+.5)*1.6-25.6,x=9;for(let E of t.cells)x=Math.min(x,Th(Math.max(0,Math.abs(y-E.x*3.2)-1.6),Math.max(0,Math.abs(v-E.z*3.2)-1.6)));let R=0;for(let[E,P,S]of _)R+=S*Math.exp(-((y-E)**2+(v-P)**2)/(S*S*3.4))*.62;let T=(m*32+f)*4;this.gd[T]=Es(1-x/3.4,0,1)*255,this.gd[T+1]=Es(R,0,1)*255,this.gd[T+3]=255}this.gt.needsUpdate=!0,_.slice(0,90).forEach(([m,f,y,v],x)=>{this.hp.set([m,v,f+.2],x*3),this.hs[x]=y*2.6}),this.hg.setDrawRange(0,Math.min(90,_.length)),this.hg.attributes.position.needsUpdate=this.hg.attributes.s.needsUpdate=!0,this.cellsV=t.cells.map(m=>m.x+","+m.z)}place(t){this.scn&&(this.Sc.remove(this.scn),this.scn.children[0].geometry.dispose()),this.scn=this.add(kf(t),0,1),this.ch=t}pt(t,e,n,s,r,a,o,c,l,h=0,d=9){let p=this.PT[this.pi=(this.pi+1)%this.pn],u=this.cc||(this.cc=new Bt);u.set(l),u.convertLinearToSRGB(),Object.assign(p,{x:t,y:e,z:n,vx:s,vy:r,vz:a,s:o,l:c,L:c,r:u.r,g:u.g,b:u.b,k:h,gr:d})}burst(t,e,n,s,r,a=0,o=3,c=.2){for(let l=0;l<s;l++)this.pt(t,e,n,(Math.random()-.5)*o*2,Math.random()*o*1.5,(Math.random()-.5)*o*2,c*(.6+Math.random()*.8),.5+Math.random()*.6,Array.isArray(r)?r[Math.random()*r.length|0]:r,a)}wy(t,e){return Bx(t,e,this.tm,this.am)}node(t){let[e,n]=t.split(",").map(Number);return[e*3.2+1.2,n*3.2+1.17]}path(t,e){if(t===e)return[];let n=new Set(this.cellsV);if(!n.has(t)||!n.has(e))return null;let s={[t]:0},r=[t];for(;r.length;){let o=r.shift();if(o===e)break;let[c,l]=o.split(",").map(Number);for(let[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=gr(c+h,l+d);n.has(p)&&!(p in s)&&(s[p]=o,r.push(p))}}if(!(e in s))return null;let a=[];for(let o=e;o&&o!==t;o=s[o])a.unshift(o);return a}spot(t,e){let n={ruen:[[-.1,.25,3.1],[.3,-.2,2.6]],krua:[[-.55,-.45,3.14]],krachang:[[.4,1.05,3.3]],phak:[[-.5,.98,3.14]],yo:[[-.45,.15,.1]],chang:[[.05,.12,3.14]],mo:[[.2,-.6,3.14]],sala:[[-.3,-.98,0,.34],[-1.1,-.4,1.57,.34],[.1,.3,3.14,.33]],len:[[-.55,-.88,0,.12],[-.4,.1,.6],[.3,.1,-.6]],hokhom:[[.6,.6,.8]],pet:[[.7,.2,-1.6]],uu:[[.5,.8,3.6]],chaang:[[.8,.6,3.6]],sampao:[[.8,1,3.4]],"":[[-.6,.2,.4],[.1,-.4,-.5],[-.3,.7,.2]]}[t]||[[.2,1,0]];return n[e%n.length]}folk(t,e){let n=t.G,s=t.night,r=Object.fromEntries(n.cells.map(d=>[gr(d.x,d.z),d])),a=new Map(n.cells.map(d=>[d.id,d])),o=new Set,c=[],l=0,h=n.cells.filter(d=>(d.k==="ruen"||d.k==="sampao")&&!d.br);n.ppl.forEach((d,p)=>{o.add(d.id);let u=this.vp.get(d.id);if(!u){let x=n.cells[0];d.x0!=null?(x=t.edge(d.x0,d.z0).c,delete d.x0,delete d.z0):x=n.cells[p%n.cells.length];let R=this.node(gr(x.x,x.z));u={x:R[0],z:R[1],y:0,c:gr(x.x,x.z),dx:0,dz:1,Q:[],w:Math.random()*2,ph:Math.random()*6,v:0,st:"idle",in:0},this.vp.set(d.id,u)}if(!r[u.c]){let x=null,R=1e9;for(let E of n.cells){let P=Th(E.x*3.2-u.x,E.z*3.2-u.z);P<R&&(R=P,x=E)}u.c=gr(x.x,x.z);let T=this.node(u.c);u.x=T[0],u.z=T[1],u.Q=[],u.in=0,u.w=0,u.at=""}let g=a.get(d.job),_=null,m=0,f=s>.8&&(d.id%7!==n.ppl.length%7||d.ill);(f||d.ill)&&h.length?(_=h[p%h.length],u.md="sleep"):g?(_=g,u.md="work"):u.md="idle";let y=u.md+(_?_.id:"");if(u.w-=e,u.md==="idle"){if(u.w<=0&&!u.Q.length){u.w=7+Math.random()*9;let x=n.cells.filter(R=>["sala","len","","chaang","kwai"].includes(R.k)&&!R.br);_=(x.length?x:n.cells)[Math.random()*(x.length||n.cells.length)|0],m=Math.random()*3|0,u.at=""}}else(u.at===y||u.Q.length&&u.go===y)&&(_=null);if(_&&!u.jump){let x=gr(_.x,_.z),R=this.path(u.c,x);if(R){let T=[];u.in&&T.push([u.x,u.z0c],this.node(u.c));for(let P of R)T.push([...this.node(P),P]);let E=this.spot(_.br?"":_.k,m+(u.md==="sleep"?p:0));T.push([_.x*3.2+E[0],_.z*3.2+1.17]),T.push([_.x*3.2+E[0],_.z*3.2+E[1],x,E[2],E[3]||0,_.br?"":_.k]),u.Q=T,u.go=y,u.in=0}}let v=0;if(u.Q.length){let x=u.Q[0],R=x[0]-u.x,T=x[1]-u.z,E=Th(R,T),P=t.storm?2.6:1.55;if(E<.08||E<P*e)u.x=x[0],u.z=x[1],x[2]&&(u.c=x[2]),x.length>3&&(u.in=1,u.z0c=+u.c.split(",")[1]*3.2+1.17,u.fa=x[3],u.y=x[4],u.kd=x[5],u.at=u.go),u.Q.shift();else{u.y=0,u.x+=R/E*P*e,u.z+=T/E*P*e;let S=Math.min(1,e*9);u.dx+=(R/E-u.dx)*S,u.dz+=(T/E-u.dz)*S,v=P/2.2}}else if(u.in){let x=Math.min(1,e*6);u.dx+=(Math.sin(u.fa)-u.dx)*x,u.dz+=(Math.cos(u.fa)-u.dz)*x}u.v=v,u.ph+=v*e*5.2,u.st=v?"walk":u.in?u.md==="sleep"&&f?"sleep":u.md==="work"?u.kd:u.kd==="sala"?"sit":u.kd==="len"?"play":"idle":"idle",d.ill&&!v&&(u.st="ill"),u.tw>0&&(u.tw-=e,u.st="throw"),u.ch>0&&(u.ch-=e,v||(u.st="cheer")),c.push([d,u])});for(let d of this.vp.keys())o.has(d)||this.vp.delete(d);return c}pose(t,e,n){let s={A:[0,0,0,0],B:[0,0,.1,-.1],C:[0,0,0,0],y:0,rx:0,rz:0,yw:0},r=Math.sin,a=n+e.ph0;if(t==="walk"){let o=e.ph,c=.75;s.A=[r(o)*c,-r(o)*c,Math.max(0,-Math.cos(o))*c,Math.max(0,Math.cos(o))*c],s.B=[-r(o)*c,r(o)*c,.1,-.1],s.y=Math.abs(Math.cos(o))*.05}else if(t==="sleep")s.A=[-1.4,-1.4,1.3,1.3],s.y=-.42,s.C=[.12,0,.45+r(a)*.04,1],s.B=[-.5,-.5,.05,-.05];else if(t==="sit")s.A=[-1.5,-1.5,1.5,1.5],s.y=-.3,s.B=[-.5+r(a*1.4)*.25,-.5,.15,-.15],s.C=[0,r(a*.6)*.2,0,1];else if(t==="krua")s.B=[-1.1+r(a*4)*.2,-.8,.1+Math.cos(a*4)*.25,-.3],s.C=[.15,r(a*4)*.08,.15,0];else if(t==="phak"){let o=r(a*2.6);s.B=[-1-o*.5,-1-o*.5,-.15,.15],s.C=[.45+o*.2,0,-.1,0],s.A=[.2,-.3,.2,.4]}else if(t==="chang"){let o=Math.max(0,r(a*5));s.B=[-1-o*1.7,-.7,0,-.1],s.C=[.2-o*.2,.1,0,2]}else t==="krachang"||t==="yo"?(s.B=[-1.25+r(a*1.1)*.18,-1.1+r(a*1.1)*.18,-.15,.15],s.C=[.1,0,0,0]):t==="mo"?(s.B=[-1.1+r(a*6)*.15,-1,-.1,.2],s.C=[.2,0,.2,0]):t==="play"||t==="cheer"?(s.A=[-.2,.2,.4,.4],s.B=[-2.7,-2.7,.3+r(a*8)*.25,-.3-r(a*8)*.25],s.C=[-.1,0,-.15,1],s.y=Math.abs(r(a*6))*.3):t==="throw"?(s.B=[-2.4+e.tw*4,-.6,.1,-.3],s.C=[.2,-.4,0,2],s.A=[-.4,.5,.2,.2]):t==="ill"?(s.A=[-1.4,-1.4,1.3,1.3],s.y=-.42,s.C=[.3,0,.5,3],s.B=[-.9,-.9,-.1,.1]):t==="wave"?(s.B=[-2.9,-2.9,.5+r(a*7)*.4,-.5-r(a*7)*.4],s.C=[0,0,-.2,2]):(s.B=[r(a*1.2)*.08,-r(a*1.2)*.08,.12,-.12],s.C=[0,r(a*.5)*.25,r(a*.7)*.08,a%9<3?1:0]);return s}put(t,e,n,s,r,a,o,c=.66){let l=this.ni++;if(l>=this.nm)return;let h=this.mt||(this.mt=new ce),d=this.qt||(this.qt=new Vn),p=this.eu||(this.eu=new hn(0,0,0,"YXZ")),u=this.vt||(this.vt=new D),g=this.sv||(this.sv=new D);p.set(o.rx,Math.atan2(r,a)+o.yw,o.rz,"YXZ"),h.compose(u.set(e,n+o.y*c,s),d.setFromEuler(p),g.set(c,c,c)),this.mm.setMatrixAt(l,h);let _=this.pg.attributes;_.iA.array.set(o.A,l*4),_.iB.array.set(o.B,l*4),_.iC.array.set([o.C[0],o.C[1],o.C[2],o.C[3]+8*t.h],l*4),_.iD.array.set([Bo(Nx[t.c%8]),Bo(Fx[t.b%6]),Bo(Ox[t.k%4]),Bo(t.h===9||t.n==="\u0E15\u0E32"?"#d8d4cc":"#1c1512")],l*4)}draw(t,e,n={}){let s=this.U,r=t.G;this.tm+=e;let a=this.tm;s.uT.value=a;let o=t.storm?Es(Math.min(t.storm.t/3,(t.storm.T-t.storm.t)/4),0,1):0,c=.12+(r.ch===5?.1:0)+o*(r.ch===5?.62:.42);this.am+=(c-this.am)*Math.min(1,e*.8),s.uA.value=this.am;let l=t.storm?1:r.wx==="cloud"?.55:r.wx==="rain"?.6:0,h=(L,N,j=1.2)=>{s[L].value+=(N-s[L].value)*Math.min(1,e*j)};h("uSt",l),h("uR",t.storm?1:r.wx==="rain"?.7:0),h("uW",t.storm?3.4:r.wx==="clear"?1:1.6);let d=n.night!=null?n.night:t.night;s.uN.value=d;let p=Math.max(0,1-Math.abs(d-.45)/.45);s.uDk.value=Math.max(p,d),this.fl=(this.fl||0)*Math.exp(-e*7),t.storm&&Math.random()<e*.22&&(this.fl=1,this.th&&this.th()),s.uFl.value=this.fl;let u=zx[this.ch||r.ch],g=this.c1||(this.c1=new Bt),_=this.c2||(this.c2=new Bt),m=s.uSt.value,f=(L,N,j,mt,Ut,Jt,q,rt)=>{g.set(N),p>0&&g.lerp(_.set(Ut),p*Jt),g.lerp(_.set(j),d*mt),g.lerp(_.set(q).multiplyScalar(1-d*.7),m*rt),s[L].value.copy(g)};if(f("uTop",u.t,"#0a1238",.95,"#5a4a9a",.7,"#4a5a68",.8),f("uHor",u.h,"#2a3a6a",.92,"#ff9a4a",.85,"#8a98a0",.75),f("uWa",u.w,u.w,0,"#8a6a7a",.15,"#3a5a68",.6),f("uWl",u.l,u.l,0,"#ffb888",.55,"#9ab0b8",.5),f("uWd",u.d,u.d,0,"#4a3a5a",.2,"#22404e",.6),s.uFog.value.copy(s.uHor.value).lerp(s.uTop.value,.22),s.uSun.value.setRGB(en(en(1.03,1.08,p),.3,d)*(1-m*.28),en(en(1,.8,p),.37,d)*(1-m*.25),en(en(.96,.68,p),.62,d)*(1-m*.2)),this.sun=s.uSun.value,this.scn){let L=0;if(t.mv){let N=t.mv.t/5.5;N<.5?L=Math.pow(N/.5,2)*190:(this.ch!==t.mv.ch&&this.place(t.mv.ch),L=-Math.pow((1-N)/.5,2)*190)}else this.ch!==r.ch&&this.place(r.ch);this.scn.position.x=L,this.scn.position.y=-.3}for(let L=0;L<5;L++){let N=t.lo[L];N?s.uL.value[L].set(N.c.x*3.2,N.c.z*3.2,.6+N.t/N.T):s.uL.value[L].set(99,99,0)}t.croc&&t.croc.ph===1&&s.uL.value[4].set(t.croc.c.x*3.2,t.croc.c.z*3.2,.5+t.croc.t*.06);let y=new Set;this.ni=0;for(let L of t.it){y.add(L.id);let N=this.P[L.id];if(!N){let Ut=L.k==="man"?"raft":L.k==="beast"?"straw":L.k;if(N=this.P[L.id]=this.add(this.geo("i_"+Ut,ra[Ut])),L.k==="beast"){let Jt=this.geo("bs_"+L.b,()=>{let xt=new Gt;return xt.g(L.b==="kwai"?Xi.kwai():Xi.chang(),0,.2,0,1.2,L.b==="kwai"?.62:.6),xt.out()}),q=new ge(Jt,this.mN),rt=new ge(Jt,this.lN);N.add(q,rt)}}let j=this.wy(L.x,L.z),mt=L.st===1?.25:0;if(N.position.set(L.x,j+.12+mt,L.z),N.rotation.set(Math.sin(a*1.3+L.id)*.1,L.k==="man"||L.k==="beast"?Math.sin(a*.4+L.id)*.3:L.a*.4,Math.cos(a*1.1+L.id)*.1),L.k==="man"){let Ut={ph0:L.id,ph:0};this.put(L.p,L.x,j+.3,L.z,.3,1,this.pose("wave",Ut,a))}L.st===1&&Math.random()<e*20&&this.pt(L.x,j+.1,L.z,(Math.random()-.5)*2,1.6,(Math.random()-.5)*2,.16,.4,"#fff",0,6)}for(let L in this.P)!y.has(+L)&&!isNaN(+L)&&(this.Sc.remove(this.P[L]),delete this.P[L]);let v=0,x=this.m2||(this.m2=new ce),R=this.up||(this.up=new D(0,1,0)),T=this.dv||(this.dv=new D),E=this.q2||(this.q2=new Vn),P=this.s2||(this.s2=new D),S=this.p2||(this.p2=new D);if(this.hkM.forEach((L,N)=>{let j=t.hk[N];if(L.visible=!!j,!j)return;let mt=j.p.x,Ut=j.p.z,Jt=this.wy(mt,Ut)*.8+1.35,q,rt,xt;if(j.ph)q=j.o.x,xt=j.o.z,rt=this.wy(q,xt)+.5;else{let Yt=Es(j.t/(j.d/26+.12),0,1);q=en(mt,j.o.x,Yt),xt=en(Ut,j.o.z,Yt),rt=en(Jt,this.wy(q,xt)+.4,Yt)+Math.sin(Yt*3.14)*(1.2+j.d*.12)}L.position.set(q,rt,xt),L.rotation.set(0,a*6,j.ph?0:a*9);let ct=16,Lt=mt,Vt=Jt,kt=Ut;for(let Yt=1;Yt<=ct;Yt++){let tt=Yt/ct,lt=j.ph?.35:.6,I=en(mt,q,tt),Pt=en(Ut,xt,tt),at=en(Jt,rt+.2,tt)-Math.sin(tt*3.14)*lt;T.set(I-Lt,at-Vt,Pt-kt);let St=T.length()||.01;E.setFromUnitVectors(R,T.multiplyScalar(1/St)),this.rp.setMatrixAt(v++,x.compose(S.set(Lt,Vt,kt),E,P.set(1,St,1))),Lt=I,Vt=at,kt=Pt}}),t.beast){let L=t.beast,N=t.edge(L.x,L.z),j=N.x,mt=N.z,Ut=this.wy(N.x,N.z)*.8+1.1,Jt=L.x,q=L.z,rt=this.wy(Jt,q)+1.1;for(let xt=1;xt<=6;xt++){let ct=xt/6,Lt=en(N.x,Jt,ct),Vt=en(N.z,q,ct),kt=en(this.wy(N.x,N.z)*.8+1.1,rt,ct);T.set(Lt-j,kt-Ut,Vt-mt);let Yt=T.length()||.01;E.setFromUnitVectors(R,T.multiplyScalar(1/Yt)),v<70&&this.rp.setMatrixAt(v++,x.compose(S.set(j,Ut,mt),E,P.set(1.6,Yt,1.6))),j=Lt,Ut=kt,mt=Vt}}this.rp.count=v,this.rp.visible=v>0,this.rp.instanceMatrix.needsUpdate=!0,this.rp.material.color.set("#f0dcaa").multiply(this.sun);let M=t.croc;if(M){if(!this.cro){let j=new Gt;j.g(Xi.croc(),0,-.75,0,0,.62),this.cro=this.add(j.out())}this.cro.visible=!0;let L=this.wy(M.x,M.z),N=M.ph===1;this.cro.position.set(M.x,L+(N?.28+Math.abs(Math.sin(a*5))*.16:M.ph===2?-.1-M.t*.2:-.05),M.z),this.cro.rotation.y=N?Math.atan2(-M.dx,-M.dz)+Math.sin(a*9)*.12:M.ph===2?Math.atan2(M.tx>=0?1:-1,M.tz>=0?1:-1):Math.atan2(M.tx-M.sx,M.tz-M.sz),this.cro.rotation.x=N?-.12-Math.sin(a*9)*.1:0,Math.random()<e*14&&this.pt(M.x+(Math.random()-.5)*2,L+.2,M.z+(Math.random()-.5)*2,0,2,0,.2,.4,"#fff",0,6)}else this.cro&&(this.cro.visible=!1);let C=t.mer,k=t.bounds();if(C||this.mbx!=null){this.boat||(this.boat=this.add(this.geo("i_boat",ra.boat))),this.boat.visible=!0;let L=C?(k.x0+k.x1)/2:44;this.mbx==null&&(this.mbx=-40),this.mbx+=Es((L-this.mbx)*1.2,-9,9)*e+(C?0:e*2);let N=k.z1+2.1,j=this.wy(this.mbx,N);this.boat.position.set(this.mbx,j,N),this.boat.rotation.set(0,Math.sin(a*.7)*.04,Math.sin(a*1.1)*.03),this.put({h:6,c:2,b:1,k:2},this.mbx-1.2,j+.36,N,0,-1,this.pose(C&&Math.abs(L-this.mbx)<2?"wave":"yo",{ph0:3,ph:0},a)),this.mbx>42&&(this.mbx=null,this.boat.visible=!1)}let z=this.folk(t,e);this.FL=z;for(let[L,N]of z){N.ph0==null&&(N.ph0=L.id*1.7);let j=this.wy(N.x,N.z)*.8+.5+(N.y||0);this.put(L,N.x,j,N.z,N.dx,N.dz,this.pose(N.st,N,a),L.n==="\u0E08\u0E38\u0E01"||L.id%5===3?.56:.66)}let G=Math.min(this.ni,this.nm);this.mm.count=this.mo.count=G,this.mm.instanceMatrix.needsUpdate=!0;for(let L of["iA","iB","iC","iD"])this.pg.attributes[L].needsUpdate=!0;let Z=n.ghost||[];if(this.gh.count=Math.min(70,Z.length),this.gh.visible=Z.length>0,Z.slice(0,70).forEach(([L,N,j],mt)=>{this.gh.setMatrixAt(mt,x.makeTranslation(L*3.2,0,N*3.2)),this.gh.setColorAt(mt,g.set(j))}),Z.length&&(this.gh.instanceMatrix.needsUpdate=!0,this.gh.instanceColor.needsUpdate=!0),Math.random()<e*5){let L=r.cells.filter(N=>N.k==="krua"&&N.on);if(L.length){let N=L[Math.random()*L.length|0],j=[0,1.45,2.75,2.75][N.lv]+1.8;this.pt(N.x*3.2-.9,j+this.wy(N.x*3.2,N.z*3.2),N.z*3.2-1,.35+Math.random()*.3*s.uW.value,.7,0,.42,2.6,d>.5?"#8a90a8":"#fdf8f0",0,-.05)}}if(d>.5&&Math.random()<e*7){let L=Math.random()*6.28,N=9+Math.random()*16;this.pt(this.cx+Math.cos(L)*N,.8+Math.random()*2.5,this.cz+Math.sin(L)*N,(Math.random()-.5)*.6,.2,(Math.random()-.5)*.6,.26,2.4,"#d8ff7a",3,-.05)}let H=this.PT;for(let L=0;L<this.pn;L++){let N=H[L];if(N.l<=0){this.ps[L*2]=0;continue}N.l-=e,N.vy-=N.gr*e,N.x+=N.vx*e,N.y+=N.vy*e,N.z+=N.vz*e,N.gr>2&&N.y<this.wy(N.x,N.z)-.1&&(N.l=0),this.pp.set([N.x,N.y,N.z],L*3);let j=N.k===2?N.s*(2-N.l/N.L):N.s;this.pa.set([N.r,N.g,N.b,Es(N.l/N.L*2,0,1)],L*4),this.ps.set([j,N.k],L*2)}for(let L of["position","a","s"])this.pm.geometry.attributes[L].needsUpdate=!0;this.camera(e);let st=innerHeight*this.dpr*.5/Math.tan(this.cam.fov*Math.PI/360);this.pm.material.uniforms.h.value=st,this.hm.material.uniforms.h.value=st,this.rain.visible=s.uR.value>.02,this.rain.material.uniforms.c.value.set(this.cx,this.cz),this.sky.position.copy(this.cam.position),this.R.render(this.Sc,this.cam)}camera(t){let e=this.cam,n=Math.cos(this.pit),s=this.zm*(innerWidth<innerHeight?1.28:1);this.sx=en(this.sx==null?this.cx:this.sx,this.cx,Math.min(1,t*10)),this.sz=en(this.sz==null?this.cz:this.sz,this.cz,Math.min(1,t*10));let r=.9+(this.li?.4:0);e.position.set(this.sx+Math.sin(this.yaw)*n*s,r+Math.sin(this.pit)*s,this.sz+Math.cos(this.yaw)*n*s),this.shk>.01&&(this.shk*=Math.exp(-5*t),e.position.y+=(Math.random()-.5)*this.shk),e.rotation.z=0,e.lookAt(this.sx,r,this.sz),e.rotateZ(Math.sin(this.tm*.8)*this.am*.025),e.updateMatrixWorld(),this.U.uO.value=Es(s*.00135,.018,.06)}px(t,e,n){let s=this.v4||(this.v4=new D);return s.set(t,e,n).project(this.cam),[(s.x+1)/2*innerWidth,(1-s.y)/2*innerHeight,s.z]}cell(t,e,n=.55){let s=this.v5||(this.v5=new D),r=this.cam.position;if(s.set(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(this.cam).sub(r),s.y>=0)return null;let a=(n-r.y)/s.y,o=r.x+s.x*a,c=r.z+s.z*a;return{x:o,z:c,cx:Math.round(o/3.2),cz:Math.round(c/3.2)}}};var xr=(i,t,e)=>i<t?t:i>e?e:i,aa=Math.hypot,_n=(i,t)=>i+Math.random()*(t-i),kx={coin:["c",4],jar:["a",6],pot:["i",3],wood:["w",6],chest:["c",18],shell:["c",7],rope:["r",4]},Vx={coin(){let i=new Gt;for(let t=0;t<4;t++)i.a(pt(.2,.2,.06,10),t%2?"#ffd84a":"#f2b82a",t%2*.12-.06,t*.07,t%3*.05,.1*t,0,.1,1,{e:1});return i.out()},jar(){let i=new Gt;return i.a(ia([[.01,0],[.2,0],[.34,.2],[.4,.45],[.3,.7],[.24,.8]],10),"#3f8f9a",0,0,0,.5,0,.4),i.a(tn(.36,.03,6.283,4,12),"#f4e6c4",-.12,.38,.12,1.2),i.out()},pot(){let i=new Gt;return i.a(Ct(.32,9,7),"#5a6470",0,.2,0,0,0,0,[1,.75,1]),i.a(tn(.27,.05,6.283,5,12),"#8a94a0",0,.36,0,1.57),i.out()},wood(){let i=new Gt;for(let t=0;t<3;t++)i.a(pt(.12,.12,1.2,7),"#9a6438",0,.12+t%2*.2,t*.16,0,0,1.57);return i.out()},chest(){let i=new Gt;i.a(X(1,.5,.65),"#8a3a24",0,.25,0),i.a(pt(.33,.33,1,10),"#a5482c",0,.5,0,0,0,1.57);for(let t of[-.34,.34])i.a(X(.1,.86,.7),"#f2c23a",t,.42,0);return i.a(Ct(.12,7,5),"#ffe07a",0,.5,.36,0,0,0,1,{e:1}),i.out()},shell(){let i=new Gt;for(let t=0;t<7;t++)i.a(ie(.08,.5,5),t%2?"#ffb0c8":"#ffe0e8",Math.sin((t-3)*.35)*.2,.25,0,0,0,-(t-3)*.35);return i.a(Ct(.1,8,6),"#fff",0,.12,.1,0,0,0,1,{e:1}),i.out()},rope(){let i=new Gt;for(let t=0;t<3;t++)i.a(tn(.3-t*.03,.075,6.283,6,14),"#f0dcaa",0,.1+t*.12,0,1.57);return i.out()}},Gx=()=>{let i=new Gt;i.a(new ze(.5,14,7,0,6.283,0,1.6),"#ff9ad8",0,0,0,0,0,0,[1,.85,1],{e:1});for(let t=0;t<7;t++){let e=t*.9;i.a(pt(.03,.015,1.1,4),"#ffc8ec",Math.cos(e)*.28,-.55,Math.sin(e)*.28,0,0,0,1,{m:5,pv:[Math.cos(e)*.28,0,Math.sin(e)*.28]})}return i.out()},Hx=i=>{let t=new Gt;return t.a(Ct(.22,8,6),i,0,0,0,0,0,0,[1.6,.9,.5]),t.a(ie(.18,.28,4),i,-.42,0,0,0,0,-1.57,[1,1,.35]),t.a(Ct(.04,5,4),"#1a1210",.22,.05,.1),t.a(X(.06,.36,.12),"#fff",.05,0,0,0,0,0,[1,.9,1]),t.out()},Go=class{constructor(t,e,n){this.V=t,this.G=e;let s=this.W=9,r=this.D=30+Math.min(6,e.ch)*4;this.s=new Hi,this.x=0,this.y=-1,this.vx=this.vy=0,this.air=this.A=34+n*13,this.got={},this.n=0,this.t=0,this.hurt=0,this.done=0,this.ev=[],this.fd=1;let a=(f,y=1)=>{let v=new kn,x=new ge(f,t.mN);return v.add(x),y&&v.add(new ge(f,t.lN)),this.s.add(v),v};this.add=a;let o=new Gt,c=["#c89878","#a87858","#d8b098"],l=f=>(Math.sin(f*127.1+e.ch*7)*43758.5%1+1)%1;o.a(X(60,3,16),"#c8b088",0,-r-1.6,-3);for(let f=0;f<16;f++)o.a(Ct(1.4,8,5),f%2?"#d8c098":"#b8a078",-20+f*2.7,-r-.4,-2-l(f)*4,0,0,0,[1.4,.5+l(f+9)*.5,1]);for(let f of[-1,1])for(let y=0;y<r+4;y+=3.1){let v=y*1.3+f;if(o.a(new xs(1,0),l(v)>.5?"#7a8a80":"#8a9a8e",f*(s+2.6+l(v)*1.2),-y,-1-l(v+3)*2,l(v)*6,l(v+1)*6,0,[2.6,2.6,2.4]),l(v+5)>.4)for(let x=0;x<4;x++)o.a(pt(.07,.02,1.6,4),["#ff8a7a","#ffb84a","#c87ad8"][(y|0)%3],f*(s+.4+x*.14),-y+.9+x*.1,.6,0,0,f*(.3+x*.2),1,{m:1,pv:[f*s,-y,0]})}let h=(f,y,v)=>{o.a(pt(3.6,4.2,1.6,14),c[1],f,-r+.6*v,y,0,0,0,v),o.a(new ze(2.8,14,9,0,6.283,0,1.6),c[0],f,-r+1.4*v,y,0,0,0,[v,v*1.5,v]),o.a(X(1.7,.9,1.7),c[1],f,-r+5.9*v,y,0,0,.06,v);for(let x=0;x<6;x++)o.a(pt(.78-x*.11,.86-x*.11,.36,10),x%2?c[0]:c[1],f-x*.03,-r+(6.6+x*.38)*v,y,0,0,.06,v);o.a(ie(.24,3,8),c[0],f-.3,-r+10.3*v,y,0,0,.08,v)};h(-4.5,-7,1.05),h(5.5,-9,1.35);for(let f=0;f<7;f++){let y=-s+1+f*2.7,v=2+l(f+20)*4.5;o.a(pt(.42,.5,v,10),c[f%3],y,-r+v/2,-3.4,0,0,(l(f)-.5)*.2),o.a(X(1.2,.3,1.2),c[(f+1)%3],y,-r+v,-3.4,0,0,(l(f)-.5)*.2)}for(let f=1;f<=4;f++){let y=-r*f/5,v=f%2?-1:1,x=v*(s-1.6);o.a(X(4.6,.7,3.4),c[f%3],x,y-.4,-1.6,0,0,v*.05);for(let R=0;R<3;R++)o.a(X(.9,.5,.8),c[(f+R)%3],x-v*(1.4-R*.9),y+.2,-2.2,0,R*.4)}for(let f=0;f<46;f++){let y=f<30,v=y?-s-1+f*.7:(f%2?-1:1)*(s-.5-l(f)*3),x=y?-r-.1:-r*(1+f%4)/5-.05,R=1+l(f+40)*2;for(let T=0;T<3;T++)o.a(ie(.13,R,4),["#3f9a5a","#6fc05a","#2f7a5a"][(f+T)%3],v+T*.2,x+R/2,-1.2-l(f)*2,0,T,(T-1)*.12,1,{m:1,pv:[v,x,0]})}e.ch===5&&!e.cells.some(f=>f.k==="sampao")&&(this.sp=1,o.a(new ze(1,14,7,0,6.283,1.4,1.75),"#7a3a24",0,-r+1.1,-1.6,0,1.57,.2,[1.6,1.5,4]),o.a(tn(1,.06,6.283,5,22),"#f2c23a",0,-r+1.5,-1.6,1.57,.2,0,[4,1.6,1]),o.a(pt(.12,.14,5,6),"#6f4524",.4,-r+3.6,-1.8,0,0,.3),o.a(X(2.2,1.6,.05),"#c2452c",.9,-r+4.2,-1.7,0,0,.3,1,{m:1,pv:[0,-r+2,0]})),a(o.out()),this.it=[];let d=["coin","coin","coin","jar","pot","wood","shell","rope"];for(let f=0;f<17+e.ch;f++){let y=.12+.85*(f+.5)/(17+e.ch),v=y>.45&&f%5===4?"pot":d[Math.random()*d.length|0];this.drop(v,_n(-s+1.2,s-1.2),-r*y)}this.drop("chest",_n(-5,5),-r+.3),this.sp&&this.drop("sampao",0,-r+3),this.je=[];for(let f=0;f<4+e.ch;f++){let y=a(this.gj||(this.gj=Gx()));this.je.push({m:y,x:_n(-s+2,s-2),y:-r*(.2+.75*(f+.5)/(4+e.ch)),a:Math.random()*6,s:_n(.5,1)*(Math.random()<.5?-1:1)})}this.fi=[];let p=["#ffb03a","#5ac8e0","#ff7a6a"].map(Hx);for(let f=0;f<18;f++){let y=a(p[f%3],0);this.fi.push({m:y,x:_n(-s,s),y:-3-(f/6|0)*r/3.4-_n(0,3),z:_n(-3,-.6),v:_n(1,1.8)*((f/6|0)%2?-1:1),o:_n(0,6)})}this.bu=[];let u=new ze(.55,12,9),g=new Vi({color:"#dff8ff",transparent:!0,opacity:.42});for(let f=0;f<4;f++){let y=new ge(u,g);this.s.add(y),this.bu.push({m:y,x:_n(-s+2,s-2),y:-r*(.3+f*.2)})}let _=new Gi(2.6,r*.9),m=new Ne({transparent:!0,depthWrite:!1,blending:Qs,side:ln,uniforms:t.U,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT;void main(){float a=smoothstep(0.,.5,u.x)*smoothstep(1.,.5,u.x)*u.y*u.y*(.13+.05*sin(uT*.8+u.x*4.));gl_FragColor=vec4(vec3(.8,1.,.95)*a,1.);}"});for(let f=0;f<5;f++){let y=new ge(_,m);y.position.set(-7+f*3.6,-r*.42,-1.5-f%2*2),y.rotation.z=.16,this.s.add(y)}this.s.add(t.mm,t.mo,t.pm),t.PT.forEach(f=>f.l=0),this.bg=new Bt,this.s.background=this.bg,this.who=e.ppl[0]}drop(t,e,n){let s=t==="sampao"?new kn:this.add(Vx[t]());s.position.set(e,n,.2),this.it.push({k:t,x:e,y:n,m:s,o:Math.random()*6})}step(t,e,n){if(this.done)return;this.t+=t;let s=aa(e,n);s>1&&(e/=s,n/=s);let r=Math.min(1,t*3.2);this.vx+=(e*6.4-this.vx)*r,this.vy+=(n*6.4+(s<.1?.25:0)-this.vy)*r,this.x=xr(this.x+this.vx*t,-this.W+.6,this.W-.6),this.y=xr(this.y+this.vy*t,-this.D+.7,-.3),Math.abs(e)>.15&&(this.fd=Math.sign(e)),this.air-=t,this.hurt-=t;for(let a of this.it)if(!a.g&&aa(a.x-this.x,a.y+.3-this.y)<(a.k==="sampao"?2.4:1.15)){if(a.g=1,a.m.visible=!1,this.n++,a.k==="sampao")this.got.sampao=1;else{let o=kx[a.k],c=Math.round(o[1]*(1+this.G.ch*.12));this.got[o[0]]=(this.got[o[0]]||0)+c,this.ev.push({e:"got",r:o[0],n:c,x:a.x,y:a.y})}this.V.burst(a.x,a.y+.3,.5,14,["#ffd84a","#fff"],1,2.4,.3),a.k==="sampao"&&this.ev.push({e:"sampao"})}for(let a of this.je)a.a+=t,a.x+=a.s*t,Math.abs(a.x)>this.W-1.4&&(a.s=-Math.abs(a.s)*Math.sign(a.x)),a.yy=a.y+Math.sin(a.a*1.4)*.7,this.hurt<=0&&aa(a.x-this.x,a.yy-.2-this.y)<1.05&&(this.hurt=1.6,this.air-=5,this.vx=(this.x-a.x)*6,this.vy=(this.y-a.yy)*6,this.ev.push({e:"sting"}));for(let a of this.bu)a.y+=t*.5,a.y>-1&&(a.y=-this.D+1),aa(a.x-this.x,a.y-this.y)<1.15&&(this.air=Math.min(this.A,this.air+9),a.y=-this.D*_n(.5,1),a.x=_n(-this.W+2,this.W-2),this.ev.push({e:"air"}));if(this.air<=0){this.done=2;for(let a in this.got)a!=="sampao"&&(this.got[a]=Math.ceil(this.got[a]*.6))}else this.y>-.45&&this.t>4&&this.n&&(this.done=1)}draw(t){let e=this.V,n=e.U,s=e.tm+=t;n.uT.value=s,n.uN.value=0,n.uFl.value=0,n.uA.value=0,n.uW.value=1.4;let r=xr(-this.y/this.D,0,1);n.uSun.value.setRGB(.72-r*.3,.98-r*.26,1.04-r*.16),this.bg.setRGB(.035+.05*(1-r),.42-r*.31,.5-r*.29),n.uFog.value.copy(this.bg);for(let m=0;m<5;m++)n.uL.value[m].set(99,99,0);e.ni=0;let a=Math.atan2(this.vy,Math.abs(this.vx)+.001),o=aa(this.vx,this.vy),c=Math.sin(s*(4+o)),l={A:[c*.5,-c*.5,.2,.2],B:[-2.7+c*.25,-2.7-c*.25,.15,-.15],C:[0,0,-.35,this.hurt>.6?3:o>2?1:0],y:0,rx:0,rz:0,yw:0};l.rx=1.25-a*.95,e.put(this.who,this.x,this.y-.5,.5,this.fd,.25,l,.95),e.mm.count=e.mo.count=1,e.mm.instanceMatrix.needsUpdate=!0;for(let m of["iA","iB","iC","iD"])e.pg.attributes[m].needsUpdate=!0;for(let m of this.it)m.g||(m.m.position.y=m.y+Math.sin(s*1.6+m.o)*.12,m.m.rotation.y=s*.8+m.o);for(let m of this.je){m.m.position.set(m.x,m.yy||m.y,.3);let f=1+Math.sin(m.a*4)*.12;m.m.scale.set(f,2-f,f)}for(let m of this.fi)m.x+=m.v*t,m.x>this.W+3&&(m.x=-this.W-3),m.x<-this.W-3&&(m.x=this.W+3),m.m.position.set(m.x,m.y+Math.sin(s*1.5+m.o)*.4,m.z),m.m.rotation.y=(m.v>0?0:Math.PI)+Math.sin(s*9+m.o)*.25;for(let m of this.bu)m.m.position.set(m.x+Math.sin(s*2+m.x)*.2,m.y,.4);Math.random()<t*7&&e.pt(this.x+this.fd*.5,this.y+.3,.5,_n(-.2,.2),1.3,0,_n(.12,.26),1.6,"#dff8ff",2,-1.2);let h=e.PT;for(let m=0;m<e.pn;m++){let f=h[m];if(f.l<=0){e.ps[m*2]=0;continue}f.l-=t,f.vy-=(f.gr>2?1.5:f.gr)*t,f.x+=f.vx*t,f.y+=f.vy*t,f.z+=f.vz*t,e.pp.set([f.x,f.y,f.z],m*3),e.pa.set([f.r,f.g,f.b,xr(f.l/f.L*2,0,1)],m*4),e.ps.set([f.s,f.k],m*2)}for(let m of["position","a","s"])e.pm.geometry.attributes[m].needsUpdate=!0;let d=e.cam,p=innerWidth<innerHeight?15:14,u=Math.tan(d.fov*Math.PI/360)*p*d.aspect,g=xr(this.x,-Math.max(0,this.W+1-u),Math.max(0,this.W+1-u)),_=Math.min(1,t*4);this.kx=this.kx==null?g:this.kx+(g-this.kx)*_,this.ky=this.ky==null?this.y:this.ky+(xr(this.y,-this.D+3.4,-1.5)-this.ky)*_,d.position.set(this.kx,this.ky,p),d.up.set(0,1,0),d.lookAt(this.kx,this.ky,0),d.updateMatrixWorld(),e.pm.material.uniforms.h.value=innerHeight*e.dpr*.5/Math.tan(d.fov*Math.PI/360),n.uO.value=.03,e.R.render(this.s,d)}end(){let t=this.V;t.Sc.add(t.mm,t.mo,t.pm),t.PT.forEach(e=>e.l=0),this.s.traverse(e=>{e.geometry&&e!==t.mm&&e!==t.mo&&e!==t.pm&&e.geometry.dispose()})}};var Pe,oa,Ho,ca=!0,Vf=!0,Gf={},Hf,Wf,et={get on(){return ca},wx:0,night:0,live:0,init(){if(Pe){Pe.state==="suspended"&&Pe.resume();return}try{Pe=new(window.AudioContext||window.webkitAudioContext)}catch{return}oa=Pe.createDynamicsCompressor();let i=et.g=Pe.createGain();i.gain.value=ca?.8:0,oa.connect(i).connect(Pe.destination),Ho=Pe.createBuffer(1,Pe.sampleRate*2,Pe.sampleRate);let t=Ho.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;let e=(n,s,r)=>{let a=Pe.createBufferSource(),o=Pe.createBiquadFilter(),c=Pe.createGain();return a.buffer=Ho,a.loop=!0,o.type=r,o.frequency.value=n,o.Q.value=s,c.gain.value=0,a.connect(o).connect(c).connect(oa),a.start(),c};Hf=e(420,.6,"lowpass"),Wf=e(3200,.5,"bandpass"),et.band()},set(i,t){ca=i,Vf=t,et.g&&et.g.gain.setTargetAtTime(i?.8:0,Pe.currentTime,.05)},n(i,t,e,n,s,r="bandpass",a){let o=Pe.createBufferSource(),c=Pe.createBiquadFilter(),l=Pe.createGain();o.buffer=Ho,o.loop=!0,c.type=r,c.frequency.setValueAtTime(e,i),a&&c.frequency.exponentialRampToValueAtTime(a,i+t),c.Q.value=n,l.gain.setValueAtTime(s,i),l.gain.exponentialRampToValueAtTime(8e-4,i+t),o.connect(c).connect(l).connect(oa),o.start(i,Math.random()),o.stop(i+t)},o(i,t,e,n,s="sine",r){let a=Pe.createOscillator(),o=Pe.createGain();a.type=s,a.frequency.setValueAtTime(e,i),r&&a.frequency.exponentialRampToValueAtTime(r,i+t),o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(n,i+.008),o.gain.exponentialRampToValueAtTime(8e-4,i+t),a.connect(o).connect(oa),a.start(i),a.stop(i+t+.02)},fx(i){if(!Pe||!ca)return;let t=Pe.currentTime;if(t-(Gf[i]||-9)<.05)return;Gf[i]=t;let e={tick(){et.o(t,.07,880,.08,"triangle")},ok(){et.o(t,.12,660,.1,"triangle"),et.o(t+.08,.18,990,.1,"triangle")},no(){et.o(t,.2,200,.1,"square",140)},throw(){et.n(t,.3,900,1,.16,"bandpass",2600)},splash(){et.n(t,.35,1400,.7,.24,"bandpass",420),et.o(t,.12,300,.08,"sine",90)},got(){et.o(t,.1,740,.1,"triangle"),et.o(t+.07,.16,1110,.1,"triangle"),et.n(t,.08,600,1,.12)},coin(){for(let n of[0,.07,.15])et.o(t+n,.25,1500+n*2400,.05,"triangle")},hammer(){for(let n of[0,.17,.34])et.o(t+n,.08,190,.3,"triangle",110),et.n(t+n,.05,1900,1.5,.2)},tie(){et.n(t,.22,1200,2,.2,"bandpass",600),et.o(t+.14,.1,240,.2,"triangle",160)},crack(){et.n(t,.45,900,.8,.4,"bandpass",200),et.o(t,.3,110,.3,"sawtooth",45)},bang(){for(let n of[1,2.4,3.7])et.o(t,.3/n,420*n,.12/n)},bite(){et.n(t,.12,700,1,.3),et.o(t,.12,90,.3,"square",60)},cheer(){[523,659,784,1046].forEach((n,s)=>et.o(t+s*.08,.3,n,.09,"triangle"))},warn(){for(let n of[0,.5,1])for(let s of[1,2.01,2.98])et.o(t+n,.9/s,330*s,.12/s)},thunder(){et.n(t,2.6,260,.4,.6,"lowpass",50),et.n(t,.3,1600,.5,.16)},heave(){et.o(t,.14,130,.25,"triangle",170)},eleph(){for(let n of[1,1.5,2])et.o(t,.9,320*n,.06,"sawtooth",560*n)},moo(){et.o(t,1,150,.16,"sawtooth",112),et.o(t,1,302,.05,"sawtooth",220)},horn(){et.o(t,.9,196,.14,"sawtooth",208),et.o(t,.9,294,.07,"sawtooth",310)},bub(){for(let n=0;n<4;n++)et.o(t+n*.06,.09,300+Math.random()*400,.07,"sine",900)},sting(){et.o(t,.35,700,.1,"square",160)},boom(){et.n(t,.9,900,.5,.3,"lowpass",80),et.o(t,.3,300,.08,"sine",900)},win(){[392,440,523,587,659,784,1046].forEach((n,s)=>{et.o(t+s*.16,.7,n,.11,"triangle"),et.o(t+s*.16,.4,n*2,.035)})}};e[i]&&e[i]()},band(){let i=0,t=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784],e=[4,-1,5,4,3,-1,2,-1,3,-1,4,3,2,-1,0,-1,2,-1,3,2,1,-1,0,1,2,-1,4,-1,3,2,3,-1,5,-1,6,5,4,-1,5,-1,4,3,2,-1,3,-1,-1,-1,1,-1,2,1,0,-1,2,3,4,-1,3,2,0,-1,-1,-1],n=()=>{if(Pe.state==="running"){let s=Pe.currentTime;if(Hf.gain.setTargetAtTime(et.live?.05+et.wx*.12:0,s,.8),Wf.gain.setTargetAtTime(et.live?et.wx*.11:0,s,.8),et.live&&Vf&&ca&&et.wx<.9&&!document.hidden){let r=s+.03,a=e[i%64];if(a>=0){let o=et.night>.5?.5:1;et.o(r,.5,t[a]*o*1,.034,"triangle"),et.o(r,.12,t[a]*o*3,.01),i%4===0&&et.o(r,.7,t[a]*o/2,.026)}i%16===0&&et.o(r,1.6,1046,.012),i%8===4&&et.o(r,.2,130,.05,"sine",90)}}i++,setTimeout(n,et.night>.5?262:226)};n()}};var wt=i=>document.getElementById(i),Fh="ruenphae1",ke=(i,t,e)=>i<t?t:i>e?e:i,Ji=Math.hypot;var Xn={snd:1,mus:1},wi=null;try{let i=JSON.parse(localStorage.getItem(Fh)||"null");i&&i.G&&i.G.v===1&&Array.isArray(i.G.cells)&&i.G.cells.length&&i.G.ppl.length&&(wi=i),i&&i.O&&(Xn={...Xn,...i.O})}catch{}var Q,Et,ut,on="",Rs=null,ye=null,_e=null,We=0,Le=0,Wo=[];var Zi=0,Eh=0,Ch=0,Rh=0,Xo=0,Ih=0,Lh="",Dh="",Ti=0,Ln=0,Zo=0,Ei=()=>{if(!(!Et||!We))try{localStorage.setItem(Fh,JSON.stringify({G:Et.save(),O:Xn,at:Date.now()}))}catch{}},Wn=(i,t="")=>`<svg viewBox="0 0 24 24" class="${t}">${i}</svg>`,Dn={w:Wn('<rect x="2" y="13" width="20" height="6" rx="3" fill="#b07a45"/><rect x="4" y="6" width="16" height="6" rx="3" fill="#94622f"/><circle cx="19" cy="16" r="2" fill="#e8c090"/><circle cx="17" cy="9" r="2" fill="#e8c090"/>'),r:Wn('<circle cx="12" cy="12" r="8" fill="none" stroke="#e0c47e" stroke-width="5"/><circle cx="12" cy="12" r="8" fill="none" stroke="#a8843c" stroke-width="1.4" stroke-dasharray="3 3"/>'),i:Wn('<path d="M3 17l4-8h10l4 8z" fill="#7d8894"/><path d="M7 9h10l1.5 3h-13z" fill="#b4bec8"/>'),f:Wn('<path d="M3 11h18c0 5-4 9-9 9s-9-4-9-9z" fill="#3f8f9a"/><path d="M4 11c1-5 4-7 8-7s7 2 8 7z" fill="#fff6e0"/><circle cx="9" cy="8" r="1.6" fill="#e0503a"/><circle cx="14" cy="7" r="1.6" fill="#6fb84a"/>'),a:Wn('<path d="M12 2c4 5 7 8.500 7 12.500a7 7 0 0 1-14 0C5 10.500 8 7 12 2z" fill="#4ab0d8"/><path d="M8.500 14c0 2 1.200 3.500 3 4" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>'),c:Wn('<ellipse cx="12" cy="12" rx="8" ry="9.500" fill="#f4e2b8" stroke="#c89a4a" stroke-width="1.600"/><path d="M12 5v14M9.500 8h5M9.500 12h5M9.500 16h5" stroke="#a5702a" stroke-width="1.500"/>'),m:Wn('<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'),b:Wn('<path d="M5 20V10l7-6 7 6v10M10 20v-6h4v6" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linejoin="round"/>'),p:Wn('<circle cx="9" cy="8" r="3.600" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M2.500 20c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500M16 5.200a3.400 3.400 0 0 1 0 6M18 14.200c2.200.9 3.500 3 3.500 5.800" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'),x:Wn('<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>'),d:Wn('<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>')},Jo=i=>["w","r","i"].map((t,e)=>i[e]?`<span class="${Et.G.res[t]<i[e]?"no":""}">${Dn[t]}${i[e]}</span>`:"").join(""),ve=(i,t="")=>{let e=wt("msg");if(t==="hint"&&(e.children.length||performance.now()<qf))return!1;for(;e.children.length>(t?0:1);)e.firstChild.remove();let n=document.createElement("p");return n.textContent=i,n.className=t,e.append(n),setTimeout(()=>n.remove(),t==="hint"?7e3:t==="bad"?4600:3200),!0},qf=0,$i=(i,t="")=>{qf=performance.now()+3300;let e=wt("big");e.innerHTML=`<b>${i}</b>${t?`<small>${t}</small>`:""}`,e.classList.remove("on"),e.offsetWidth,e.classList.add("on")},la=(i,t,e,n,s="#fff")=>Wo.push({t:i,x:t,y:e,z:n,c:s,l:1.5}),Uh={};function Wx(){let i=Q.R,t=176,e=132;i.setPixelRatio(1),i.setSize(t,e,!1);let n=new Hi;n.background=new Bt("#bfe3dc");let s=new Ke(26,t/e,.1,60),r=new ge(new Se,Q.mN),a=new ge(r.geometry,Q.lN);n.add(r,a);let o=Q.U,c=o.uFog.value.clone();o.uSun.value.setRGB(1.04,1,.96),o.uO.value=.03;let l=(h,d,p,u)=>{{let g=d.clone(),_=g.attributes.color,m=sa[0].map(f=>new Bt(f));for(let f=0;f<_.count;f++)if(_.getY(f)<.001&&_.getZ(f)>.99){let y=m[_.getX(f)>.9?0:1];_.setXYZ(f,y.r,y.g,y.b)}d=g}r.geometry=a.geometry=d,s.position.set(u*.52,p+u*.42,u*.78),s.lookAt(-.2,p,-.2),i.render(n,s),Uh[h]=i.domElement.toDataURL("image/webp",.86),d.dispose()};l("floor",Q.geo("fth",()=>zo(1,[[1,0],[0,1],[-1,0],[0,-1]])),0,9.5);for(let h in xe)l(h,Q.geo("b"+h+1,()=>Oo[h](1)),{hokhom:1.7,kanghan:1.9,sampao:2,yo:1.5,uu:1.2,tum:.4,krachang:.35,phak:.35}[h]??.95,{hokhom:12.5,kanghan:14,sampao:12,yo:12,tum:7,krachang:7.6,phak:7,pet:7.4,uu:10}[h]||9);o.uFog.value.copy(c),Q.size()}function Xx(){let i=ut.res,t=Zr(ut),e=["w","r","i","f","a","c"].map(u=>Math.floor(i[u])).join()+t;e!==Lh&&(Lh=e,wt("res").innerHTML=["w","r","i","f","a","c"].map(u=>`<span class="${u!=="c"&&i[u]>=t?"fl":(u==="f"||u==="a")&&i[u]<ut.ppl.length*1.5?"no":""}" title="${Qn[u]}">${Dn[u]}${Math.floor(i[u])}</span>`).join(""));let n=Et.days(),s=`\u0E41\u0E1E ${Math.round(ut.cells.length*3.2*3.2)} \u0E15\u0E23.\u0E21. \xB7 \u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07 ${n>99?"99+":n.toFixed(1)} \u0E27\u0E31\u0E19 \xB7 ${ut.ppl.length}/${Wi(ut)} \u0E04\u0E19 \xB7 \u0E2A\u0E38\u0E02 ${Math.round(ut.hap)}`;wt("st").textContent!==s&&(wt("st").textContent=s);let r=_h(ut),a=r.findIndex(u=>!u.ok),o=ut.end&&a<0?'<div class="nx"><span>\u0E2D\u0E22\u0E39\u0E48\u0E14\u0E35\u0E21\u0E35\u0E2A\u0E38\u0E02\u0E1A\u0E19\u0E41\u0E1E</span></div>':r.map((u,g)=>`<div class="${u.ok?"ok":""}${g===a?" nx":""}"><span>${u.t}</span><span>${u.y>1?u.x+"/"+u.y:""}</span></div>`).join(""),c=`<b>${bs[ut.ch]}</b>${o}`;c!==Dh&&(Dh=c,wt("goal").innerHTML=c),wt("goal").hidden=a<0&&!ut.end&&ut.ch<6;let l=ut.rdy&&ut.ch<6&&!Et.mv;if(wt("sail").hidden=!l,l&&(wt("sail").textContent="\u0E16\u0E2D\u0E19\u0E2A\u0E21\u0E2D"),a>=0&&We&&!Et.storm&&!Et.mv&&!on&&wt("pan").hidden){let u=ut.ch+"-"+a;(u!==Xo.k||performance.now()-Xo.t>5e4)&&ve(r[a].h,"hint")&&(Xo={k:u,t:performance.now()})}let h=ut.t/170%1,d=Et.storm?"\u0E1E\u0E32\u0E22\u0E38":ut.wx==="rain"?"\u0E1D\u0E19\u0E15\u0E01":h>.78||h<.2?"\u0E01\u0E25\u0E32\u0E07\u0E04\u0E37\u0E19":h<.35?"\u0E40\u0E0A\u0E49\u0E32":h<.6?"\u0E01\u0E25\u0E32\u0E07\u0E27\u0E31\u0E19":"\u0E40\u0E22\u0E47\u0E19",p=`\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 ${Math.floor(ut.t/170)+1} ${d}`;wt("wx").textContent!==p&&(wt("wx").textContent=p)}var Ko=(i,t="")=>{let e=wt("pan");e.className=t,e.innerHTML=i,e.hidden=!1,document.body.classList.add("po")},an=()=>{wt("pan").hidden=!0,document.body.classList.remove("po"),ye=null,on="",Rs=null,wt("bb").setAttribute("aria-pressed",!1)},jo=(i,t="")=>`<div class="hd"><b>${i}</b>${t?`<small>${t}</small>`:""}<button class="x" data-a="shut" aria-label="\u0E1B\u0E34\u0E14">${Dn.x}</button></div>`;function Yf(){on="",wt("bb").setAttribute("aria-pressed",!0);let i=Io(ut),t=ye?"":`<button data-a="floor" class="${jn(ut,i)?"":"po"}"><img src="${Uh.floor}" alt=""><b>\u0E15\u0E48\u0E2D\u0E41\u0E1E</b><span class="cs">${Jo(i)}</span></button>`;Ko(jo("\u0E2A\u0E23\u0E49\u0E32\u0E07",ye?"\u0E25\u0E07\u0E0A\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E25\u0E37\u0E2D\u0E01":"")+`<div class="cards">${t}${Object.entries(xe).filter(([,e])=>!e.sp).sort((e,n)=>e[1].ch-n[1].ch).map(([e,n])=>{let s=n.ch>ut.ch,r=fr(ut,e);return`<button data-a="card:${e}" ${s?"disabled":""} class="${jn(ut,r)?"":"po"}"><img src="${Uh[e]}" alt=""><b>${n.n}</b><span class="cs">${s?`<i>\u0E16\u0E36\u0E07${bs[n.ch]}</i>`:Jo(r)}</span></button>`}).join("")}</div><p class="ds" id="ds">${ye?"\u0E41\u0E15\u0E30\u0E01\u0E32\u0E23\u0E4C\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E08\u0E30\u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E1A\u0E19\u0E41\u0E1E"}</p>`,"bd")}var qx=i=>{let t=Et.rate(i);return t?`${Qn[t[0]]} +${t[1]<10?t[1].toFixed(1):Math.round(t[1])} \u0E15\u0E48\u0E2D\u0E27\u0E31\u0E19`:i.k==="ruen"?`\u0E19\u0E2D\u0E19\u0E44\u0E14\u0E49 ${[0,2,4,7][i.lv]} \u0E04\u0E19`:i.k==="yung"?`\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E25\u0E30 ${70*i.lv}`:xe[i.k].d};function qo(i){if(ye=i,on="",!i.k){Yf();return}let t=xe[i.k],e=ut.ppl.find(a=>a.job===i.id),n=!t.sp&&i.lv<xh,s=n&&fr(ut,i.k,i.lv),r=i.br?"\u0E40\u0E2A\u0E35\u0E22\u0E2B\u0E32\u0E22 \u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49":i.off?"\u0E1E\u0E31\u0E01\u0E07\u0E32\u0E19\u0E2D\u0E22\u0E39\u0E48":t.wk?e?`${e.n} \u0E17\u0E33\u0E07\u0E32\u0E19\u0E2D\u0E22\u0E39\u0E48${e.s===t.g?" (\u0E16\u0E19\u0E31\u0E14)":""}`:"\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E19\u0E27\u0E48\u0E32\u0E07\u0E21\u0E32\u0E17\u0E33":t.sp?"\u0E02\u0E2D\u0E07\u0E1E\u0E34\u0E40\u0E28\u0E29":"";Ko(jo(t.n+(t.sp?"":` \u0E0A\u0E31\u0E49\u0E19 ${i.lv}`),r)+`<p class="ds">${i.br?"\u0E0B\u0E48\u0E2D\u0E21\u0E41\u0E25\u0E49\u0E27\u0E08\u0E30\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E17\u0E33\u0E07\u0E32\u0E19\u0E15\u0E48\u0E2D\u0E17\u0E31\u0E19\u0E17\u0E35":qx(i)}</p><div class="rw">${i.br?`<button class="go" data-a="fix">\u0E0B\u0E48\u0E2D\u0E21<span class="cs">${Jo(Et.fixCost(i))}</span></button>`:""}${i.k==="uu"&&!i.br?`<button class="go" data-a="dive" ${Ln>0?"disabled":""}>${Ln>0?"\u0E1E\u0E31\u0E01\u0E2B\u0E32\u0E22\u0E43\u0E08 "+Math.ceil(Ln)+" \u0E27\u0E34":"\u0E25\u0E07\u0E14\u0E33\u0E19\u0E49\u0E33"}</button>`:""}${i.k==="sala"&&Et.mer?'<button class="go" data-a="shop">\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22</button>':""}${n&&!i.br?`<button class="${jn(ut,s)?"":"po"}" data-a="up">\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21\u0E0A\u0E31\u0E49\u0E19 ${i.lv+1}<span class="cs">${Jo(s)}</span></button>`:""}${t.wk&&!i.br?`<button data-a="off">${i.off?"\u0E40\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19":"\u0E1E\u0E31\u0E01\u0E07\u0E32\u0E19"}</button>`:""}<button data-a="move">\u0E22\u0E49\u0E32\u0E22</button>${t.sp?"":'<button data-a="raze">\u0E23\u0E37\u0E49\u0E2D</button>'}</div>`)}var Yx=()=>Ko(jo("\u0E0A\u0E32\u0E27\u0E41\u0E1E",`${ut.ppl.length} \u0E04\u0E19 \u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19 ${Wi(ut)}`)+`<div class="pp">${ut.ppl.map(i=>{let t=ut.cells.find(e=>e.id===i.job);return`<div><b>${i.n}</b><span>\u0E16\u0E19\u0E31\u0E14${Ro[i.s]}</span><small>${i.ill?"\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E27\u0E31\u0E14 \u0E1E\u0E31\u0E01\u0E2D\u0E22\u0E39\u0E48":t?xe[t.k].n:"\u0E27\u0E48\u0E32\u0E07"}</small></div>`}).join("")}</div>`),Nh=()=>Ko(jo("\u0E40\u0E23\u0E37\u0E2D\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32",`\u0E21\u0E35 ${Math.floor(ut.res.c)} \u0E40\u0E1A\u0E35\u0E49\u0E22`)+`<div class="tr">${vh.map((i,t)=>`<button data-a="tr:${t}" ${ut.res[i.a]<i.x?"disabled":""}>${Dn[i.a]}${i.x}<em>\u0E41\u0E25\u0E01</em>${Dn[i.b]}${i.y}<small>${i.b==="c"?"\u0E02\u0E32\u0E22"+Qn[i.a]:"\u0E0B\u0E37\u0E49\u0E2D"+Qn[i.b]}</small></button>`).join("")}</div>`),Yo=()=>{Le=1,Ki(`<div class="bx"><h2>\u0E1E\u0E31\u0E01\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48</h2><div class="cl"><button class="go" data-a="re">\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D</button><button data-a="photo">\u0E16\u0E48\u0E32\u0E22\u0E23\u0E39\u0E1B\u0E41\u0E1E</button><button data-a="how">\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19</button></div><h3>\u0E2A\u0E35\u0E2B\u0E25\u0E31\u0E07\u0E04\u0E32</h3><div class="rf">${sa.map((i,t)=>`<button data-a="roof:${t}" aria-pressed="${(ut.roof||0)===t}" aria-label="\u0E2A\u0E35\u0E2B\u0E25\u0E31\u0E07\u0E04\u0E32\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48 ${t+1}" style="background:linear-gradient(${i[0]} 55%,${i[1]} 55%)"></button>`).join("")}</div><div class="tg"><button data-a="tg:snd" aria-pressed="${!!Xn.snd}">\u0E40\u0E2A\u0E35\u0E22\u0E07</button><button data-a="tg:mus" aria-pressed="${!!Xn.mus}">\u0E40\u0E1E\u0E25\u0E07\u0E23\u0E30\u0E19\u0E32\u0E14</button></div><div class="tg"><button data-a="wipe">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E41\u0E1E\u0E43\u0E2B\u0E21\u0E48</button><a class="bt" href="index.html">\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</a></div></div>`)},$x=()=>Ki(`<div class="bx"><h2>\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19</h2><dl><dt>\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E2D\u0E07</dt><dd>\u0E41\u0E15\u0E30\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E21\u0E32</dd><dt>\u0E0A\u0E48\u0E27\u0E22\u0E04\u0E19</dt><dd>\u0E41\u0E15\u0E30\u0E04\u0E19\u0E17\u0E35\u0E48\u0E42\u0E1A\u0E01\u0E21\u0E37\u0E2D \u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35\u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19\u0E27\u0E48\u0E32\u0E07</dd><dt>\u0E2A\u0E23\u0E49\u0E32\u0E07</dt><dd>\u0E01\u0E14\u0E1B\u0E38\u0E48\u0E21\u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E41\u0E1E\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07 \u0E41\u0E15\u0E30\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E15\u0E48\u0E2D\u0E40\u0E15\u0E34\u0E21 \u0E22\u0E49\u0E32\u0E22 \u0E2B\u0E23\u0E37\u0E2D\u0E0B\u0E48\u0E2D\u0E21</dd><dt>\u0E1E\u0E32\u0E22\u0E38</dt><dd>\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E41\u0E1E\u0E17\u0E35\u0E48\u0E2A\u0E31\u0E48\u0E19 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E14\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E25\u0E38\u0E14</dd><dt>\u0E08\u0E23\u0E30\u0E40\u0E02\u0E49</dt><dd>\u0E41\u0E15\u0E30\u0E23\u0E31\u0E27\u0E46 \u0E15\u0E35\u0E1D\u0E32\u0E2B\u0E21\u0E49\u0E2D\u0E44\u0E25\u0E48</dd><dt>\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07</dt><dd>\u0E19\u0E34\u0E49\u0E27\u0E40\u0E14\u0E35\u0E22\u0E27\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19 \u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E2B\u0E21\u0E38\u0E19 \u0E0B\u0E39\u0E21 \u0E41\u0E25\u0E30\u0E01\u0E49\u0E21\u0E40\u0E07\u0E22 \u0E04\u0E2D\u0E21\u0E43\u0E0A\u0E49\u0E25\u0E39\u0E01\u0E01\u0E25\u0E34\u0E49\u0E07\u0E01\u0E31\u0E1A\u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E25\u0E32\u0E01</dd><dt>\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01</dt><dd>\u0E40\u0E01\u0E21\u0E08\u0E33\u0E43\u0E2B\u0E49\u0E40\u0E2D\u0E07\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27\u0E41\u0E1E\u0E22\u0E31\u0E07\u0E17\u0E33\u0E07\u0E32\u0E19\u0E15\u0E48\u0E2D\u0E0A\u0E49\u0E32\u0E46</dd></dl><button class="go" data-a="${We?"re":"home"}">\u0E40\u0E02\u0E49\u0E32\u0E43\u0E08\u0E41\u0E25\u0E49\u0E27</button></div>`),Ki=(i,t="")=>{let e=wt("scr");e.className=t,e.innerHTML=i,e.hidden=!1,e.scrollTop=0},Ph=0,_r=i=>i?(ve(i,"bad"),et.fx("no"),!1):(Q.bake(ut),!0),ji={shut:an,bb(){if(!wt("pan").hidden&&wt("pan").className==="bd"){an();return}an(),Yf()},pb(){let i=!wt("pan").hidden&&wt("pan").querySelector(".pp");an(),i||Yx()},floor(){ye=null,wt("pan").hidden=!0,document.body.classList.remove("po"),on="floor",$o("\u0E15\u0E48\u0E2D\u0E41\u0E1E \u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27")},card(i){if(ye&&!ye.k){let t=ye,e=Et.build(t,i);_r(e)&&an();return}if(!jn(ut,fr(ut,i))){_r("\u0E02\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D "+xe[i].n),wt("ds").textContent=xe[i].d;return}if(!ut.cells.some(t=>!t.k)){_r("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07 \u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E01\u0E48\u0E2D\u0E19");return}wt("pan").hidden=!0,document.body.classList.remove("po"),on="put",Rs=i,$o(xe[i].n+" \u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27")},up(){let i=ye;_r(Et.up(i))&&qo(i)},fix(){let i=ye;_r(Et.fix(i))&&qo(i)},off(){ye.off=ye.off?0:1,Et.assign(),qo(ye)},raze(){let i=ye;if(performance.now()-Ph>3e3){Ph=performance.now(),ve(`\u0E01\u0E14 \u0E23\u0E37\u0E49\u0E2D \u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E23\u0E37\u0E49\u0E2D${xe[i.k].n} \u0E44\u0E14\u0E49\u0E44\u0E21\u0E49\u0E04\u0E37\u0E19\u0E04\u0E23\u0E36\u0E48\u0E07\u0E2B\u0E19\u0E36\u0E48\u0E07`,"bad");return}Ph=0,Et.raze(i),Q.bake(ut),an()},move(){if(Rs=ye,wt("pan").hidden=!0,document.body.classList.remove("po"),!ut.cells.some(i=>!i.k)){ve("\u0E44\u0E21\u0E48\u0E21\u0E35\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07\u0E43\u0E2B\u0E49\u0E22\u0E49\u0E32\u0E22 \u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E01\u0E48\u0E2D\u0E19","bad"),an();return}on="move",$o("\u0E22\u0E49\u0E32\u0E22"+xe[Rs.k].n+" \u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E27\u0E48\u0E32\u0E07")},shop(){Nh()},tr(i){Et.trade(+i)?(et.fx("coin"),Nh()):et.fx("no")},dive(){Zx()},menu(){an(),Yo()},re(){Le=0,wt("scr").hidden=!0,Zi=0},how(){$x()},roof(i){ut.roof=+i,Q.bake(ut),Yo()},tg(i){Xn[i]=Xn[i]?0:1,et.set(!!Xn.snd,!!Xn.mus),Ei(),Yo()},photo(){wt("scr").hidden=!0,Le=0,Zo=1,document.body.classList.add("ph"),setTimeout(()=>ve("\u0E08\u0E31\u0E14\u0E21\u0E38\u0E21\u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E1B\u0E38\u0E48\u0E21\u0E01\u0E25\u0E49\u0E2D\u0E07"),50)},shot(){Q.draw(Et,0,{}),Q.R.domElement.toBlob(async i=>{if(!i)return;let t=new File([i],"ruenphae.png",{type:"image/png"});try{if(navigator.canShare&&navigator.canShare({files:[t]})){await navigator.share({files:[t]});return}}catch(n){if(n&&n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="ruenphae.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)},"image/png")},unph(){Zo=0,document.body.classList.remove("ph")},wipe(){Ki(`<div class="bx"><h2>\u0E40\u0E23\u0E34\u0E48\u0E21\u0E41\u0E1E\u0E43\u0E2B\u0E21\u0E48?</h2><p>\u0E41\u0E1E ${ut.cells.length} \u0E0A\u0E48\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E0A\u0E32\u0E27\u0E41\u0E1E ${ut.ppl.length} \u0E04\u0E19\u0E08\u0E30\u0E2B\u0E32\u0E22\u0E44\u0E1B \u0E40\u0E2D\u0E32\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49</p><div class="cl"><button class="go" data-a="${We?"re":"home"}">\u0E44\u0E21\u0E48 \u0E40\u0E01\u0E47\u0E1A\u0E41\u0E1E\u0E19\u0E35\u0E49\u0E44\u0E27\u0E49</button><button data-a="wipe2">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48</button></div></div>`)},wipe2(){try{localStorage.removeItem(Fh)}catch{}wi=null,Oh(Po()),ji.play()},home:$f,play(){if(et.init(),et.live=1,We=1,Le=0,wt("scr").hidden=!0,wt("hud").hidden=!1,Zi=0,Xo={k:"",t:0},wi&&wi.at){let i=Et.away((Date.now()-wi.at)/1e3);if(wi=null,i){let t=Object.entries(i).filter(([,e])=>e>0);t.length&&(Le=1,Ki(`<div class="bx"><h2>\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E2D\u0E22\u0E39\u0E48</h2><p>\u0E0A\u0E32\u0E27\u0E41\u0E1E\u0E17\u0E33\u0E07\u0E32\u0E19\u0E15\u0E48\u0E2D \u0E44\u0E14\u0E49\u0E02\u0E2D\u0E07\u0E21\u0E32\u0E40\u0E01\u0E47\u0E1A\u0E44\u0E27\u0E49</p><div class="aw">${t.map(([e,n])=>`<span>${Dn[e]}+${n} ${Qn[e]}</span>`).join("")}</div><button class="go" data-a="re">\u0E14\u0E35\u0E08\u0E31\u0E07</button></div>`))}}else $i(bs[ut.ch],ut.t<170?"\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E43\u0E2B\u0E0D\u0E48 \u0E21\u0E35\u0E41\u0E1E 4 \u0E0A\u0E48\u0E2D\u0E07\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E19":"");Ei()},sail(){an(),Le=1,Ki(`<div class="bx"><h2>\u0E25\u0E48\u0E2D\u0E07\u0E44\u0E1B${bs[ut.ch+1]}</h2><p>${["","","\u0E22\u0E2D\u0E14\u0E40\u0E08\u0E14\u0E35\u0E22\u0E4C\u0E42\u0E1C\u0E25\u0E48\u0E1E\u0E49\u0E19\u0E19\u0E49\u0E33 \u0E21\u0E35\u0E2A\u0E21\u0E1A\u0E31\u0E15\u0E34\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E08\u0E21\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E14\u0E33\u0E25\u0E07\u0E44\u0E1B\u0E2B\u0E32","\u0E19\u0E49\u0E33\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27 \u0E2B\u0E34\u0E48\u0E07\u0E2B\u0E49\u0E2D\u0E22\u0E40\u0E22\u0E2D\u0E30 \u0E23\u0E30\u0E27\u0E31\u0E07\u0E08\u0E23\u0E30\u0E40\u0E02\u0E49\u0E14\u0E49\u0E27\u0E22","\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E44\u0E21\u0E49\u0E01\u0E31\u0E1A\u0E40\u0E23\u0E37\u0E2D\u0E02\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E40\u0E15\u0E47\u0E21\u0E04\u0E25\u0E2D\u0E07 \u0E21\u0E35\u0E02\u0E2D\u0E07\u0E41\u0E25\u0E01\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19","\u0E04\u0E25\u0E37\u0E48\u0E19\u0E41\u0E23\u0E07 \u0E1E\u0E32\u0E22\u0E38\u0E16\u0E35\u0E48 \u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E44\u0E27\u0E49\u0E40\u0E22\u0E2D\u0E30\u0E46","\u0E19\u0E49\u0E33\u0E43\u0E2A \u0E2B\u0E32\u0E14\u0E17\u0E23\u0E32\u0E22 \u0E17\u0E35\u0E48\u0E17\u0E35\u0E48\u0E04\u0E19\u0E40\u0E25\u0E48\u0E32\u0E27\u0E48\u0E32\u0E19\u0E49\u0E33\u0E08\u0E30\u0E25\u0E14\u0E01\u0E48\u0E2D\u0E19\u0E43\u0E04\u0E23"][ut.ch+1]}</p><div class="cl"><button class="go" data-a="sail2">\u0E2D\u0E2D\u0E01\u0E40\u0E23\u0E37\u0E2D</button><button data-a="re">\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D\u0E2D\u0E35\u0E01\u0E2B\u0E19\u0E48\u0E2D\u0E22</button></div></div>`)},sail2(){ji.re(),Et.go()},dvok(){_e.end();let i=_e.got;_e=null,wt("dv").hidden=!0,wt("hud").hidden=!1,wt("scr").hidden=!0,Le=0,et.live=1,Et.dive(i),Ln=75,Q.bake(ut),Zi=0,Ei()},fend(){Le=0,wt("scr").hidden=!0}},$o=i=>{wt("bar").hidden=!1,wt("bt").textContent=i};document.addEventListener("click",i=>{let t=i.target.closest("[data-a]");if(!t||t.disabled)return;et.init(),et.fx("tick");let[e,n]=t.dataset.a.split(":");ji[e](n)});function $f(){We=0,Le=0,wt("hud").hidden=!0,et.live=0;let i=!!wi||ut.t>170*.5;Ki(`<div class="ttl"><h1><span>\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E41\u0E1E</span><span>\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</span></h1><p>\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E17\u0E31\u0E49\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E17\u0E38\u0E01\u0E04\u0E19</p></div><nav><button class="go" data-a="play">${i?"\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E41\u0E1E":"\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E1E"}</button><button data-a="how">\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19</button>${i?'<button data-a="wipe">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48</button>':""}<a class="bt" href="index.html">\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</a></nav>`,"mn")}var He={x:0,y:0,id:null,ox:0,oy:0},Fe={};function Zx(){if(Ln>0||!ye)return;let i=ye.lv;an(),_e=new Go(Q,ut,i),wt("hud").hidden=!0,wt("dv").hidden=!1,He.x=He.y=0,He.id=null,et.fx("splash"),wt("dt").textContent="\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E27\u0E48\u0E32\u0E22 \u0E40\u0E01\u0E47\u0E1A\u0E02\u0E2D\u0E07\u0E41\u0E25\u0E49\u0E27\u0E02\u0E36\u0E49\u0E19\u0E1C\u0E34\u0E27\u0E19\u0E49\u0E33\u0E01\u0E48\u0E2D\u0E19\u0E2B\u0E21\u0E14\u0E25\u0E21",wt("dt").classList.add("on"),setTimeout(()=>wt("dt").classList.remove("on"),4200)}function Jx(){let i=_e.got,t=Object.entries(i).filter(([e])=>e!=="sampao");Le=1,et.fx(_e.done===1?"win":"cheer"),Ki(`<div class="bx"><h2>${_e.done===1?"\u0E02\u0E36\u0E49\u0E19\u0E16\u0E36\u0E07\u0E1C\u0E34\u0E27\u0E19\u0E49\u0E33\u0E41\u0E25\u0E49\u0E27":"\u0E2B\u0E21\u0E14\u0E25\u0E21\u0E01\u0E48\u0E2D\u0E19"}</h2><p>${_e.done===1?"\u0E44\u0E14\u0E49\u0E02\u0E2D\u0E07\u0E04\u0E23\u0E1A\u0E17\u0E38\u0E01\u0E0A\u0E34\u0E49\u0E19":"\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E14\u0E36\u0E07\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E02\u0E36\u0E49\u0E19\u0E21\u0E32\u0E17\u0E31\u0E19 \u0E02\u0E2D\u0E07\u0E2B\u0E25\u0E48\u0E19\u0E44\u0E1B\u0E1A\u0E49\u0E32\u0E07"}</p><div class="aw">${i.sampao?'<span class="sp">\u0E40\u0E08\u0E2D\u0E0B\u0E32\u0E01\u0E2A\u0E33\u0E40\u0E20\u0E32! \u0E25\u0E32\u0E01\u0E21\u0E32\u0E15\u0E48\u0E2D\u0E40\u0E1B\u0E47\u0E19\u0E1A\u0E49\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27</span>':""}${t.map(([e,n])=>`<span>${Dn[e]}+${n} ${Qn[e]}</span>`).join("")||"<span>\u0E23\u0E2D\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</span>"}</div><button class="go" data-a="dvok">\u0E01\u0E25\u0E31\u0E1A\u0E02\u0E36\u0E49\u0E19\u0E41\u0E1E</button></div>`)}var qn=new Map,Cs=null,vr=0,Is=wt("gl");Is.addEventListener("pointerdown",i=>{et.init();try{Is.setPointerCapture(i.pointerId)}catch{}if(qn.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,b:i.button,t:performance.now()}),_e){He.id=i.pointerId,He.ox=i.clientX,He.oy=i.clientY;return}if(qn.size===1&&(vr=0),qn.size===2){vr=1;let[t,e]=[...qn.values()];Cs={d:Ji(t.x-e.x,t.y-e.y),a:Math.atan2(e.y-t.y,e.x-t.x),y:(t.y+e.y)/2}}});Is.addEventListener("pointermove",i=>{let t=qn.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,_e){if(i.pointerId===He.id){let l=t.x-He.ox,h=t.y-He.oy,d=Ji(l,h),p=58;d>p&&(He.ox+=l*(1-p/d),He.oy+=h*(1-p/d),l*=p/d,h*=p/d),He.x=l/p,He.y=-h/p}return}if(!We)return;if(qn.size===2&&Cs){let[l,h]=[...qn.values()],d=Ji(l.x-h.x,l.y-h.y),p=Math.atan2(h.y-l.y,h.x-l.x),u=(l.y+h.y)/2,g=p-Cs.a;g>3.1416&&(g-=6.2832),g<-3.1416&&(g+=6.2832),Q.yaw+=g,Q.zm=ke(Q.zm*Cs.d/Math.max(20,d),8,60),Q.pit=ke(Q.pit+(u-Cs.y)*.0032,.2,1.25),Cs={d,a:p,y:u};return}if(!vr&&Ji(t.x-t.sx,t.y-t.sy)>(i.pointerType==="mouse"?5:9)&&(vr=1),!vr)return;if(t.b===2){Q.yaw-=e*.006,Q.pit=ke(Q.pit+n*.005,.2,1.25);return}let s=Q.zm*2*Math.tan(Q.cam.fov*Math.PI/360)/innerHeight*(innerWidth<innerHeight?1.28:1),r=Math.cos(Q.yaw),a=Math.sin(Q.yaw),o=-e*s,c=-n*s/Math.max(.4,Math.sin(Q.pit));Q.cx=ke(Q.cx+r*o+a*c,-22,22),Q.cz=ke(Q.cz-a*o+r*c,-22,22)});var Zf=i=>{let t=qn.get(i.pointerId);if(qn.delete(i.pointerId),_e){i.pointerId===He.id&&(He.id=null,He.x=He.y=0);return}qn.size<2&&(Cs=null),t&&!vr&&!qn.size&&We&&!Le&&t.b!==2&&i.type==="pointerup"&&Jf(t.x,t.y)};Is.addEventListener("pointerup",Zf);Is.addEventListener("pointercancel",Zf);addEventListener("wheel",i=>{!We||Le||_e||i.target!==Is||(Q.zm=ke(Q.zm*Math.exp(i.deltaY*.001),8,60))},{passive:!0});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());addEventListener("keydown",i=>{if(Fe[i.code]=1,_e){/Arrow|Space/.test(i.code)&&i.preventDefault();return}We&&(i.code==="Escape"&&(on||!wt("pan").hidden?Ai():Le&&wt("scr").querySelector("[data-a=re]")?ji.re():Le||ji.menu()),i.code==="KeyB"&&!Le&&ji.bb())});addEventListener("keyup",i=>Fe[i.code]=0);var Ai=()=>{on="",Rs=null,wt("bar").hidden=!0,an()};ji.end=Ai;var ha=(i,t,e,n,s,r)=>{let[a,o,c]=Q.px(e,n,s);return c<1?Ji(a-i,o-t)-r:1e9};function Jf(i,t){if(Et.mv)return;let e=Q.cell(i,t,.5+Q.wy(Q.cx,Q.cz)*.8),n=e&&In(ut,e.cx,e.cz);if(on==="floor"){if(!e)return;let a=Et.floor(e.cx,e.cz);a?(ve(a,"bad"),et.fx("no"),a==="\u0E02\u0E2D\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E2D"&&Ai()):(Q.bake(ut),jn(ut,Io(ut))?$o("\u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E2D\u0E35\u0E01\u0E44\u0E14\u0E49 \u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27"):Ai());return}if(on==="put"){if(!n||n.k){ve("\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E41\u0E1E\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07","bad");return}let a=Et.build(n,Rs);_r(a)&&Ai();return}if(on==="move"){if(!n||n.k){ve("\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E41\u0E1E\u0E17\u0E35\u0E48\u0E27\u0E48\u0E32\u0E07","bad");return}Et.move(Rs,n)&&(Q.bake(ut),Ai());return}if(Et.lo.length){let a=null,o=0;for(let l of Et.lo){let h=ha(i,t,l.c.x*3.2,.8,l.c.z*3.2,62);h<o&&(o=h,a=l)}let c=a||Et.lo.find(l=>l.c===n);if(c){Et.tie(c.c);return}}if(Et.croc&&Et.croc.ph<2&&ha(i,t,Et.croc.x,.8,Et.croc.z,80)<0){Et.hitCroc();return}if(Et.beast&&ha(i,t,Et.beast.x,1.2,Et.beast.z,90)<0){Et.pull();return}let s=null,r=0;for(let a of Et.it){if(a.st||a.k==="beast")continue;let o=ha(i,t,a.x,.3+(a.k==="man"?.6:0),a.z,a.k==="man"?56:46);o<r&&(r=o,s=a)}if(s&&(!n||r<-24)){if(s.k==="man"&&ut.ppl.length>=Wi(ut)){ve("\u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19\u0E40\u0E15\u0E47\u0E21 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E19\u0E2D\u0E19\u0E01\u0E48\u0E2D\u0E19","bad"),et.fx("no");return}Et.hook(s.id);return}if(Et.mer&&Q.mbx!=null&&ha(i,t,Q.mbx,.8,Et.bounds().z1+2.1,80)<0&&!(n&&n.k)){an(),Nh();return}if(n){et.fx("tick");let a=ye===n&&!wt("pan").hidden;an(),a||qo(n)}else an()}function Kx(){let i=Et.ev;Et.ev=[];for(let t of i)switch(t.e){case"throw":{et.fx("throw");let e=null,n=5;for(let[s,r]of Q.FL||[]){let a=Ji(r.x-t.x,r.z-t.z);a<n&&(n=a,e=r)}if(e){e.tw=.5,e.dx=t.o.x-e.x,e.dz=t.o.z-e.z;let s=Ji(e.dx,e.dz)||1;e.dx/=s,e.dz/=s}break}case"splash":et.fx("splash"),Q.burst(t.x,.3,t.z,14,"#fff",0,2,.22);break;case"got":et.fx(t.r==="c"?"coin":"got"),la(`+${t.n} ${Qn[t.r]}`,t.x,1.4,t.z,t.r==="c"?"#ffe27a":"#fff"),Q.burst(t.x,1,t.z,t.r==="c"?16:7,t.r==="c"?["#ffd84a","#fff"]:"#fff",1,1.6,.24);break;case"yo":la(`+${t.n} ${Qn[t.r]}`,t.c.x*3.2,2.4,t.c.z*3.2+1.6);break;case"busy":ve("\u0E15\u0E30\u0E02\u0E2D\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E27\u0E48\u0E32\u0E07 \u0E23\u0E2D\u0E2A\u0E31\u0E01\u0E04\u0E23\u0E39\u0E48");break;case"far":ve("\u0E44\u0E01\u0E25\u0E40\u0E01\u0E34\u0E19 \u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E25\u0E2D\u0E22\u0E40\u0E02\u0E49\u0E32\u0E21\u0E32\u0E43\u0E01\u0E25\u0E49");break;case"man":t.o&&ve("\u0E21\u0E35\u0E04\u0E19\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33\u0E21\u0E32 \u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0A\u0E48\u0E27\u0E22");break;case"save":if(et.fx("cheer"),ve(`\u0E0A\u0E48\u0E27\u0E22${t.p.n}\u0E02\u0E36\u0E49\u0E19\u0E41\u0E1E\u0E41\u0E25\u0E49\u0E27 \u0E16\u0E19\u0E31\u0E14${Ro[t.p.s]}`),Q.FL)for(let[,e]of Q.FL)e.ch=1.8;break;case"nobed":ve("\u0E17\u0E35\u0E48\u0E19\u0E2D\u0E19\u0E40\u0E15\u0E47\u0E21","bad");break;case"full":Et["z"+t.k]>ut.t||(Et["z"+t.k]=ut.t+60,ve(`${Qn[t.k]}\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27 \u0E43\u0E0A\u0E49\u0E2B\u0E23\u0E37\u0E2D\u0E02\u0E32\u0E22\u0E01\u0E48\u0E2D\u0E19${ut.ch>1?" \u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E22\u0E38\u0E49\u0E07":""}`));break;case"low":ve(t.k==="f"?"\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E2B\u0E21\u0E14 \u0E0A\u0E32\u0E27\u0E41\u0E1E\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2B\u0E34\u0E27":"\u0E19\u0E49\u0E33\u0E14\u0E37\u0E48\u0E21\u0E2B\u0E21\u0E14 \u0E15\u0E31\u0E49\u0E07\u0E42\u0E2D\u0E48\u0E07\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E15\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33","bad"),et.fx("no");break;case"floor":et.fx("hammer"),Q.burst(t.c.x*3.2,.7,t.c.z*3.2,10,"#e8c890",0,2,.18);break;case"built":et.fx("hammer"),Q.burst(t.c.x*3.2-.3,1.6,t.c.z*3.2-.3,22,["#ffd84a","#fff","#8ae0a0"],1,2.6,.3),Q.shk=.12;break;case"razed":et.fx("crack");break;case"wx":t.k==="rain"&&ve("\u0E1D\u0E19\u0E15\u0E01 \u0E42\u0E2D\u0E48\u0E07\u0E19\u0E49\u0E33\u0E40\u0E15\u0E47\u0E21\u0E44\u0E27");break;case"warn":et.fx("warn"),ve("\u0E1F\u0E49\u0E32\u0E21\u0E37\u0E14\u0E41\u0E25\u0E49\u0E27 \u0E1E\u0E32\u0E22\u0E38\u0E01\u0E33\u0E25\u0E31\u0E07\u0E21\u0E32 \u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E44\u0E27\u0E49","bad");break;case"storm":et.fx("thunder"),Ai(),$i("\u0E1E\u0E32\u0E22\u0E38!","\u0E41\u0E15\u0E30\u0E0A\u0E48\u0E2D\u0E07\u0E41\u0E1E\u0E17\u0E35\u0E48\u0E2A\u0E31\u0E48\u0E19 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E14\u0E40\u0E0A\u0E37\u0E2D\u0E01");break;case"loose":et.fx("crack");break;case"tied":et.fx("tie"),la("\u0E21\u0E31\u0E14\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27",t.c.x*3.2,1.6,t.c.z*3.2,"#b8ffc8"),Q.burst(t.c.x*3.2,1,t.c.z*3.2,10,"#b8ffc8",1,2,.26);break;case"broke":et.fx("crack"),Q.shk=.4,ve(`${xe[t.c.k].n}\u0E1E\u0E31\u0E07 \u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0B\u0E48\u0E2D\u0E21`,"bad"),Q.bake(ut);break;case"gone":et.fx("crack"),Q.shk=.4,ve("\u0E41\u0E1E\u0E2B\u0E25\u0E38\u0E14\u0E44\u0E1B\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E0A\u0E48\u0E2D\u0E07","bad"),Q.bake(ut);break;case"held":break;case"sick":ve(`${t.p.n}\u0E40\u0E1B\u0E35\u0E22\u0E01\u0E1D\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E27\u0E31\u0E14`,"bad");break;case"well":ve(`${t.p.n}\u0E2B\u0E32\u0E22\u0E2B\u0E27\u0E31\u0E14\u0E41\u0E25\u0E49\u0E27`);break;case"calm":et.fx("win"),$i("\u0E1F\u0E49\u0E32\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27","\u0E02\u0E2D\u0E07\u0E25\u0E2D\u0E22\u0E21\u0E32\u0E40\u0E22\u0E2D\u0E30 \u0E23\u0E35\u0E1A\u0E40\u0E01\u0E47\u0E1A");break;case"croc":et.fx("warn"),ve("\u0E08\u0E23\u0E30\u0E40\u0E02\u0E49\u0E21\u0E32! \u0E41\u0E15\u0E30\u0E17\u0E35\u0E48\u0E15\u0E31\u0E27\u0E21\u0E31\u0E19\u0E23\u0E31\u0E27\u0E46","bad");break;case"bite":et.fx("bite"),Q.shk=.25;break;case"bang":et.fx("bang"),Q.shk=.12,la("\u0E41\u0E1B\u0E4A\u0E07!",t.x+(Math.random()-.5),2,t.z,"#ffe27a");break;case"scared":et.fx("cheer"),ve("\u0E08\u0E23\u0E30\u0E40\u0E02\u0E49\u0E2B\u0E19\u0E35\u0E44\u0E1B\u0E41\u0E25\u0E49\u0E27 \u0E17\u0E34\u0E49\u0E07\u0E1B\u0E25\u0E32\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49\u0E14\u0E49\u0E27\u0E22");break;case"beast":et.fx(t.b==="kwai"?"moo":"eleph"),ve(t.b==="kwai"?"\u0E04\u0E27\u0E32\u0E22\u0E40\u0E1C\u0E37\u0E2D\u0E01\u0E15\u0E34\u0E14\u0E01\u0E2D\u0E07\u0E1F\u0E32\u0E07 \u0E41\u0E15\u0E30\u0E23\u0E31\u0E27\u0E46 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E36\u0E07\u0E02\u0E36\u0E49\u0E19\u0E41\u0E1E":"\u0E0A\u0E49\u0E32\u0E07\u0E2B\u0E25\u0E07\u0E19\u0E49\u0E33! \u0E41\u0E15\u0E30\u0E23\u0E31\u0E27\u0E46 \u0E43\u0E2B\u0E49\u0E2A\u0E38\u0E14\u0E41\u0E23\u0E07");break;case"heave":et.fx("heave"),la("\u0E2E\u0E38\u0E22\u0E40\u0E25\u0E2E\u0E38\u0E22",t.x+(Math.random()-.5)*2,2.6,t.z);break;case"beastout":ve("\u0E25\u0E2D\u0E22\u0E40\u0E25\u0E22\u0E44\u0E1B\u0E41\u0E25\u0E49\u0E27 \u0E40\u0E14\u0E35\u0E4B\u0E22\u0E27\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E43\u0E2B\u0E21\u0E48");break;case"special":et.fx(t.k==="kwai"?"moo":t.k==="chaang"?"eleph":"win"),$i(xe[t.k].n,xe[t.k].d),Q.bake(ut);break;case"merin":et.fx("horn"),ve("\u0E40\u0E23\u0E37\u0E2D\u0E1E\u0E48\u0E2D\u0E04\u0E49\u0E32\u0E21\u0E32\u0E41\u0E25\u0E49\u0E27 \u0E41\u0E15\u0E30\u0E17\u0E35\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22");break;case"merout":wt("pan").querySelector(".tr")&&an();break;case"ready":et.fx("win"),$i("\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E2D\u0E2D\u0E01\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07","\u0E01\u0E14 \u0E16\u0E2D\u0E19\u0E2A\u0E21\u0E2D \u0E40\u0E21\u0E37\u0E48\u0E2D\u0E2D\u0E22\u0E32\u0E01\u0E44\u0E1B\u0E15\u0E48\u0E2D");break;case"sail":Ai(),et.fx("horn"),$i("\u0E16\u0E2D\u0E19\u0E2A\u0E21\u0E2D","\u0E25\u0E48\u0E2D\u0E07\u0E44\u0E1B"+bs[t.ch]);break;case"arrive":et.fx("win"),$i(bs[t.ch]),Q.bake(ut),Ei();break;case"end":Ti=.01,Ai();break;case"dived":break}}function jx(i){let t=Ti;Ti+=i,t<.02&&(ut.wx="clear",ut.wt=90,ut.nst=Math.max(ut.nst,ut.t+170),wt("msg").innerHTML="",$i("\u0E19\u0E49\u0E33\u0E40\u0E23\u0E34\u0E48\u0E21\u0E25\u0E14\u0E41\u0E25\u0E49\u0E27","\u0E04\u0E37\u0E19\u0E19\u0E35\u0E49\u0E0A\u0E32\u0E27\u0E41\u0E1E\u0E25\u0E2D\u0E22\u0E01\u0E23\u0E30\u0E17\u0E07\u0E02\u0E2D\u0E1A\u0E04\u0E38\u0E13\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33"),et.fx("win"));let e=Et.bounds();if(Math.random()<i*9){let n=e.x0+Math.random()*(e.x1-e.x0),s=e.z1+1+Math.random()*2;Q.pt(n,.6,s,.9+Math.random()*.6,.02,.3+Math.random()*.5,.7,9,"#ffc05a",3,0)}if(Math.random()<i*1.5){let n=Q.cx+(Math.random()-.5)*26,s=Q.cz-12-Math.random()*10,r=11+Math.random()*6,a=["#ff6a5a","#ffd84a","#7ae0ff","#a8ff8a","#ff9ae0"][Math.random()*5|0];for(let o=0;o<26;o++){let c=Math.random()*6.28,l=Math.acos(Math.random()*2-1);Q.pt(n,r,s,Math.sin(l)*Math.cos(c)*5,Math.cos(l)*5,Math.sin(l)*Math.sin(c)*5,.5,1.5,a,3,1.6)}et.fx("boom")}if(Q.FL)for(let[,n]of Q.FL)n.ch=.5;Q.yaw+=i*.08,Ti>24&&(Ti=0,Ei(),Le=1,Ki(`<div class="bx"><h2>\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E41\u0E1E\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</h2><p>\u0E08\u0E32\u0E01\u0E41\u0E1E 4 \u0E0A\u0E48\u0E2D\u0E07 \u0E01\u0E25\u0E32\u0E22\u0E40\u0E1B\u0E47\u0E19\u0E1A\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E04\u0E19 ${ut.ppl.length} \u0E04\u0E19 \u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32 ${Math.floor(ut.t/170)+1} \u0E27\u0E31\u0E19\u0E1A\u0E19\u0E19\u0E49\u0E33</p><table><tr><th>\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E41\u0E1E</th><td>${Math.round(ut.cells.length*3.2*3.2)} \u0E15\u0E23.\u0E21.</td></tr><tr><th>\u0E04\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E44\u0E27\u0E49</th><td>${ut.st.save} \u0E04\u0E19</td></tr><tr><th>\u0E02\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E44\u0E14\u0E49</th><td>${ut.st.haul} \u0E0A\u0E34\u0E49\u0E19</td></tr><tr><th>\u0E1E\u0E32\u0E22\u0E38\u0E17\u0E35\u0E48\u0E1C\u0E48\u0E32\u0E19\u0E21\u0E32</th><td>${ut.st.storm} \u0E25\u0E39\u0E01</td></tr><tr><th>\u0E14\u0E33\u0E19\u0E49\u0E33</th><td>${ut.st.dive} \u0E04\u0E23\u0E31\u0E49\u0E07</td></tr></table><p>\u0E19\u0E49\u0E33\u0E25\u0E14\u0E41\u0E25\u0E49\u0E27 \u0E41\u0E15\u0E48\u0E17\u0E38\u0E01\u0E04\u0E19\u0E2D\u0E22\u0E32\u0E01\u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E19\u0E41\u0E1E\u0E15\u0E48\u0E2D \u0E15\u0E48\u0E2D\u0E41\u0E1E\u0E44\u0E14\u0E49\u0E44\u0E21\u0E48\u0E08\u0E1A</p><button class="go" data-a="fend">\u0E2D\u0E22\u0E39\u0E48\u0E1A\u0E19\u0E41\u0E1E\u0E15\u0E48\u0E2D</button></div>`))}var ua=wt("ov"),ue=ua.getContext("2d");function Xf(i){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,2);if((ua.width!==(t*n|0)||ua.height!==(e*n|0))&&(ua.width=t*n|0,ua.height=e*n|0),ue.setTransform(n,0,0,n,0,0),ue.clearRect(0,0,t,e),!We||Zo||_e)return;let s=(o,c,l,h=15,d="#fff",p="center")=>{ue.font=`700 ${h}px Sarabun`,ue.textAlign=p,ue.lineJoin="round",ue.lineWidth=4,ue.strokeStyle="rgba(28,18,14,.85)",ue.strokeText(o,c,l),ue.fillStyle=d,ue.fillText(o,c,l)},r=(o,c,l,h,d)=>{ue.lineWidth=7,ue.strokeStyle="rgba(28,18,14,.6)",ue.beginPath(),ue.arc(o,c,l,0,6.3),ue.stroke(),ue.lineWidth=4.5,ue.strokeStyle=d,ue.beginPath(),ue.arc(o,c,l,-1.57,-1.57+6.283*ke(h,0,1)),ue.stroke()},a=o=>o.x>-30&&o.x<30;for(let o of Et.it){if(o.st||!a(o))continue;let c=Q.wy(o.x,o.z);if(o.k==="man"){let[l,h,d]=Q.px(o.x,c+2.1,o.z);if(d<1)if(l<20||l>t-20||h<20||h>e){let p=ke(l,46,t-46),u=ke(h,96,e-90);s("\u0E0A\u0E48\u0E27\u0E22\u0E14\u0E49\u0E27\u0E22!",p,u,15,"#ffe27a")}else s("\u0E0A\u0E48\u0E27\u0E22\u0E14\u0E49\u0E27\u0E22!",l,h+Math.sin(Q.tm*6)*3,15,"#ffe27a")}else if(o.k!=="beast"&&ut.st.haul<8){let[l,h,d]=Q.px(o.x,c+.2,o.z),p=Et.edge(o.x,o.z);d<1&&Ji(o.x-p.x,o.z-p.z)<Et.reach&&(ue.lineWidth=2.5,ue.strokeStyle="#ffffffcc",ue.beginPath(),ue.arc(l,h,20+Math.sin(Q.tm*5)*3,0,6.3),ue.stroke())}}for(let o of Et.lo){let[c,l]=Q.px(o.c.x*3.2,1.2+Q.wy(o.c.x*3.2,o.c.z*3.2),o.c.z*3.2),h=ke(c,34,t-34),d=ke(l,80,e-70);r(h,d,21,1-o.t/o.T,o.t/o.T>.6?"#ff5a4a":"#ffd84a"),s("\u0E21\u0E31\u0E14",h,d+5,14)}if(Et.croc&&Et.croc.ph<2){let o=Et.croc,[c,l]=Q.px(o.x,2.2,o.z),h=ke(c,40,t-40),d=ke(l,90,e-70);r(h,d,22,o.hp/6,"#ff7a5a"),s("\u0E44\u0E25\u0E48!",h,d+5,14)}if(Et.beast){let o=Et.beast,[c,l]=Q.px(o.x,3.4,o.z),h=ke(c,60,t-60),d=ke(l,90,e-70);ue.fillStyle="rgba(28,18,14,.8)",ue.fillRect(h-52,d-8,104,14),ue.fillStyle="#8ae07a",ue.fillRect(h-50,d-6,100*o.p,10),s("\u0E14\u0E36\u0E07!",h,d-14,15,"#fff")}for(let o of ut.cells)if(o.br){let[c,l,h]=Q.px(o.x*3.2,2.2,o.z*3.2);h<1&&s("\u0E0B\u0E48\u0E2D\u0E21",c,l,14,"#ffb09a")}if(Et.mer&&Q.mbx!=null&&Math.abs(Q.mbx)<20){let[o,c,l]=Q.px(Q.mbx,3,Et.bounds().z1+2.1);l<1&&s("\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22",o,c,14,"#ffe27a")}for(let o of Wo){o.l-=i;let[c,l,h]=Q.px(o.x,o.y+(1.5-o.l)*.9,o.z);h<1&&(ue.globalAlpha=ke(o.l*2,0,1),s(o.t,c,l,16,o.c),ue.globalAlpha=1)}Wo=Wo.filter(o=>o.l>0)}function Qx(){return on==="floor"?Et.open().map(([i,t])=>[i,t,"#7af09a"]):on==="put"||on==="move"?ut.cells.filter(i=>!i.k).map(i=>[i.x,i.z,"#7af09a"]):ye&&!wt("pan").hidden?[[ye.x,ye.z,"#ffe27a"]]:[]}function Kf(i){if(_e){if(Le)_e&&(_e.t+=i);else{let t=He.x,e=He.y;t+=(Fe.ArrowRight||Fe.KeyD?1:0)-(Fe.ArrowLeft||Fe.KeyA?1:0),e+=(Fe.ArrowUp||Fe.KeyW||Fe.Space?1:0)-(Fe.ArrowDown||Fe.KeyS?1:0),_e.step(i,t,e);for(let n of _e.ev)n.e==="got"?(et.fx(n.r==="c"?"coin":"got"),wt("dn").innerHTML=Object.entries(_e.got).filter(([s])=>s!=="sampao").map(([s,r])=>`<span>${Dn[s]}${r}</span>`).join("")):n.e==="air"?et.fx("bub"):n.e==="sting"?et.fx("sting"):n.e==="sampao"&&(et.fx("win"),wt("dt").textContent="\u0E40\u0E08\u0E2D\u0E0B\u0E32\u0E01\u0E2A\u0E33\u0E40\u0E20\u0E32! \u0E27\u0E48\u0E32\u0E22\u0E01\u0E25\u0E31\u0E1A\u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B\u0E1A\u0E2D\u0E01\u0E17\u0E38\u0E01\u0E04\u0E19",wt("dt").classList.add("on"));_e.ev=[],wt("da").style.width=ke(_e.air/_e.A*100,0,100)+"%",wt("da").className=_e.air<9?"lo":"",_e.done&&Jx()}_e.draw(i),Xf(i);return}if(Ln=Math.max(0,Ln-i),Le||(We?(Et.step(i),Kx(),Ti&&jx(i),Eh+=i,Eh>8&&(Eh=0,Ei())):Q.yaw+=i*.05),We&&!Le){let t=i*Q.zm*.7,e=(Fe.ArrowRight||Fe.KeyD?1:0)-(Fe.ArrowLeft||Fe.KeyA?1:0),n=(Fe.ArrowDown||Fe.KeyS?1:0)-(Fe.ArrowUp||Fe.KeyW?1:0),s=Math.cos(Q.yaw),r=Math.sin(Q.yaw);Q.cx=ke(Q.cx+(s*e+r*n)*t,-22,22),Q.cz=ke(Q.cz+(-r*e+s*n)*t,-22,22),Q.yaw+=((Fe.KeyE?1:0)-(Fe.KeyQ?1:0))*i*1.4}if(Q.draw(Et,Le&&We?0:i,{ghost:Qx(),night:Ti?1:We?null:.42}),Xf(i),et.wx=Q.U.uR.value,et.night=Et.night,Ih-=i,We&&Ih<=0){if(Ih=.2,Xx(),ye&&ye.k==="uu"&&Ln>0&&!wt("pan").hidden){let t=wt("pan").querySelector("[data-a=dive]");t&&(t.textContent="\u0E1E\u0E31\u0E01\u0E2B\u0E32\u0E22\u0E43\u0E08 "+Math.ceil(Ln)+" \u0E27\u0E34")}else if(ye&&ye.k==="uu"&&!wt("pan").hidden){let t=wt("pan").querySelector("[data-a=dive]");t&&t.disabled&&(t.disabled=!1,t.textContent="\u0E25\u0E07\u0E14\u0E33\u0E19\u0E49\u0E33")}}}function jf(i){requestAnimationFrame(jf);let t=Zi?Math.min(.05,(i-Zi)/1e3):1/60,e=Zi?(i-Zi)/1e3:0;Zi=i,!window.__hold&&(Kf(t),e<.5&&(Rh+=e,++Ch>=80&&(Rh/Ch>.028&&Q.dpr>.8&&!Le&&(Q.dpr=Math.max(.75,Q.dpr*.82),Q.size()),Ch=Rh=0)))}function Oh(i){ut=i,Et=new Co(ut),ut=Et.G,Q.vp.clear(),Q.mbx=null,Q.bake(ut),Q.place(ut.ch);let t=Et.bounds();Q.cx=(t.x0+t.x1)/2,Q.cz=(t.z0+t.z1)/2+.6,Q.sx=Q.cx,Q.sz=Q.cz,Q.zm=ke(12+Math.max(t.x1-t.x0,t.z1-t.z0)*1.05,17,44),Lh=Dh="",Ti=0,Ln=0,an(),wt("bar").hidden=!0}addEventListener("resize",()=>Q.size());document.addEventListener("visibilitychange",()=>{document.hidden?(Ei(),et.live=0,We&&!Le&&!_e&&!Zo&&Yo()):et.live=We});addEventListener("pagehide",Ei);Q=new Vo(Is);Q.th=()=>et.fx("thunder");et.set(!!Xn.snd,!!Xn.mus);wt("mb").innerHTML=Dn.m;wt("bb").innerHTML=Dn.b+"<span>\u0E2A\u0E23\u0E49\u0E32\u0E07</span>";wt("pb").innerHTML=Dn.p+"<span>\u0E0A\u0E32\u0E27\u0E41\u0E1E</span>";wt("be").innerHTML=Dn.x;wt("goal").onclick=()=>{wt("goal").classList.toggle("min"),et.fx("tick")};window.__r={get sim(){return Et},get V(){return Q},get dive(){return _e},get st(){return{mode:on,sel:ye,hold:Le,play:We,cool:Ln,fin:Ti}},frame:Kf,A:ji,boot:Oh,tap:Jf,save:Ei,B:xe,set cool(i){Ln=i}};document.fonts.ready.then(()=>{Oh(wi?wi.G:Po()),Wx(),$f(),wt("load").remove(),window.__r.ok=1,requestAnimationFrame(jf)});"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
