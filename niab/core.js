// Image engine: document, layers, compositing, selections, retouching. No page elements here.
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));c.x=c.getContext('2d',{willReadFrequently:true});return c};
const dup=c=>{const n=mk(c.width,c.height);n.x.drawImage(c,0,0);return n};
const cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)},tick=()=>new Promise(r=>setTimeout(r));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=(r,g,b)=>'#'+[r,g,b].map(v=>cl(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
let D={W:0,H:0,layers:[],act:0,tgt:'c',sel:null,name:'photo'},uid=1;
const mkLayer=(name,c,o)=>({id:uid++,name,type:'px',c,x:0,y:0,vis:true,op:1,bl:'source-over',m:null,...o});
const cur=()=>D.layers.find(l=>l.id===D.act),idx=()=>D.layers.findIndex(l=>l.id===D.act);
const addLayer=(l,at=idx()+1)=>{D.layers.splice(at,0,l);D.act=l.id;D.tgt='c';return l};
const BL={'source-over':'Normal',darken:'Darken',multiply:'Multiply','color-burn':'Color Burn',lighten:'Lighten',screen:'Screen','color-dodge':'Color Dodge',overlay:'Overlay','soft-light':'Soft Light','hard-light':'Hard Light',difference:'Difference',hue:'Hue',saturation:'Saturation',color:'Color',luminosity:'Luminosity'};

// ---- adjustments: each parameter object is never changed in place, so its table can be cached by identity
const ADJ={
 levels:{n:'Levels',p:()=>({ch:'rgb',v:{rgb:[0,1,255,0,255],r:[0,1,255,0,255],g:[0,1,255,0,255],b:[0,1,255,0,255]}})},
 curves:{n:'Curves',p:()=>({ch:'rgb',v:{rgb:[[0,0],[255,255]],r:[[0,0],[255,255]],g:[[0,0],[255,255]],b:[[0,0],[255,255]]}})},
 bc:{n:'Brightness/Contrast',p:()=>({b:0,c:0}),f:[['b','ความสว่าง',-100,100],['c','คอนทราสต์',-100,100]]},
 hue:{n:'Hue/Saturation',p:()=>({h:0,s:0,v:0,l:0}),f:[['h','Hue',-180,180],['s','Saturation',-100,100],['v','Vibrance',-100,100],['l','Lightness',-100,100]]},
 bal:{n:'Color Balance',p:()=>({w:0,t:0,sh:0,hi:0}),f:[['w','เย็น - อุ่น',-100,100],['t','เขียว - ชมพู',-100,100],['sh','เงามืด',-100,100],['hi','ส่วนสว่าง',-100,100]]},
 bw:{n:'Black & White',p:()=>({r:40,g:45,b:15}),f:[['r','แดง',0,100],['g','เขียว',0,100],['b','น้ำเงิน',0,100]]},
 inv:{n:'Invert',p:()=>({}),f:[]}};
function curveLut(pts){const p=[...pts].sort((a,b)=>a[0]-b[0]),n=p.length,o=new Float32Array(256),d=[],m=[];for(let i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/Math.max(1,p[i+1][0]-p[i][0]));
 for(let i=0;i<n;i++)m.push(i===0?d[0]||0:i===n-1?d[n-2]||0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
 for(let x=0;x<256;x++){if(x<=p[0][0]){o[x]=p[0][1];continue}if(x>=p[n-1][0]){o[x]=p[n-1][1];continue}let i=0;while(x>p[i+1][0])i++;const h=p[i+1][0]-p[i][0],t=(x-p[i][0])/h,t2=t*t,t3=t2*t;o[x]=cl((2*t3-3*t2+1)*p[i][1]+(t3-2*t2+t)*h*m[i]+(3*t2-2*t3)*p[i+1][1]+(t3-t2)*h*m[i+1],0,255)}return o}
const lv=(v,[b,g,w,ob,ow])=>ob+(ow-ob)*Math.pow(cl((v-b)/Math.max(1,w-b),0,1),1/g);
const lutOf=new WeakMap;
function tables(l){let t=lutOf.get(l.p);if(t)return t;const p=l.p,T=f=>[0,1,2].map(c=>Uint8ClampedArray.from({length:256},(_,v)=>f(v,c)));
 if(l.kind==='levels')t=T((v,c)=>lv(lv(v,p.v['rgb'[c]]),p.v.rgb));
 else if(l.kind==='curves'){const a=curveLut(p.v.rgb),q=[0,1,2].map(c=>curveLut(p.v['rgb'[c]]));t=T((v,c)=>a[Math.round(q[c][v])])}
 else if(l.kind==='bc'){const k=p.c>=0?1+p.c/60:1+p.c/130;t=T(v=>{v+=p.b/100*v*(255-v)/110;return(v-128)*k+128})}
 else if(l.kind==='bal')t=T((v,c)=>{const q=v*(255-v)/255/63;v+=q*(p.w*[.4,.06,-.45][c]+p.t*[.22,-.3,.22][c]);return v+p.sh*.6*(1-v/255)**3+p.hi*.6*(cl(v,0,255)/255)**3});
 else if(l.kind==='inv')t=T(v=>255-v);else t=[];lutOf.set(p,t);return t}
// colour-only steps are baked into a 33-point colour cube once, then read for every pixel
const CN=33;function cubeOf(run){const c=mk(CN*CN,CN),im=c.x.createImageData(CN*CN,CN),d=im.data,s=255/(CN-1);for(let g=0,j=0;g<CN;g++)for(let b=0;b<CN;b++)for(let r=0;r<CN;r++,j+=4){d[j]=r*s;d[j+1]=g*s;d[j+2]=b*s;d[j+3]=255}c.x.putImageData(im,0,0);run(c);const o=c.x.getImageData(0,0,CN*CN,CN).data,L=new Float32Array(CN*CN*CN*3);for(let i=0,j=0;j<o.length;j+=4){L[i++]=o[j];L[i++]=o[j+1];L[i++]=o[j+2]}return L}
const C0=new Uint8Array(256),CF=new Float32Array(256);for(let v=0;v<256;v++){const t=v*(CN-1)/255;C0[v]=Math.min(CN-2,Math.floor(t));CF[v]=t-C0[v]}
function cubeApply(d,L,m,op){const R=3,B=CN*3,G=CN*CN*3;let pr=-1,pg=-1,pb=-1,x=0,y=0,z=0;for(let j=0;j<d.length;j+=4){if(!d[j+3])continue;const q=m?op*m[j+3]/255:op;if(!q)continue;const r=d[j],g=d[j+1],b=d[j+2];if(r!==pr||g!==pg||b!==pb){pr=r;pg=g;pb=b;const u=CF[r],v=CF[g],w=CF[b],i=C0[r]*R+C0[g]*G+C0[b]*B,a0=(1-v)*(1-w),a1=(1-v)*w,a2=v*(1-w),a3=v*w,i1=i+B,i2=i+G,i3=i2+B,n=1-u;
  x=(L[i]*n+L[i+3]*u)*a0+(L[i1]*n+L[i1+3]*u)*a1+(L[i2]*n+L[i2+3]*u)*a2+(L[i3]*n+L[i3+3]*u)*a3;y=(L[i+1]*n+L[i+4]*u)*a0+(L[i1+1]*n+L[i1+4]*u)*a1+(L[i2+1]*n+L[i2+4]*u)*a2+(L[i3+1]*n+L[i3+4]*u)*a3;z=(L[i+2]*n+L[i+5]*u)*a0+(L[i1+2]*n+L[i1+5]*u)*a1+(L[i2+2]*n+L[i2+5]*u)*a2+(L[i3+2]*n+L[i3+5]*u)*a3}
  d[j]=r+(x-r)*q;d[j+1]=g+(y-g)*q;d[j+2]=b+(z-b)*q}}
const cubes=new WeakMap;
function adjust(d,l,m){if((l.kind==='hue'||l.kind==='mix')&&d.length>2e5){let L=cubes.get(l.p);if(!L)cubes.set(l.p,L=cubeOf(c=>{const im=c.x.getImageData(0,0,c.width,c.height);adjustRaw(im.data,{kind:l.kind,p:l.p,op:1},null);c.x.putImageData(im,0,0)}));return cubeApply(d,L,m,l.op)}adjustRaw(d,l,m)}
function adjustRaw(d,l,m){const T=tables(l),p=l.p,n=d.length,o=l.op;let px=null;
 if(l.kind==='bw'){const s=Math.max(1,p.r+p.g+p.b);px=(r,g,b)=>{const v=(r*p.r+g*p.g+b*p.b)/s;return[v,v,v]}}
 if(l.kind==='mix')px=mixer(p);
 if(l.kind==='hue'){const a=p.h*Math.PI/180,c=Math.cos(a),s=Math.sin(a),sa=1+p.s/100,L=p.l/100;const M=[.299+.701*c+.168*s,.587-.587*c+.33*s,.114-.114*c-.497*s,.299-.299*c-.328*s,.587+.413*c+.035*s,.114-.114*c+.292*s,.299-.3*c+1.25*s,.587-.588*c-1.05*s,.114+.886*c-.203*s];
  px=(r,g,b)=>{let R=M[0]*r+M[1]*g+M[2]*b,G=M[3]*r+M[4]*g+M[5]*b,B=M[6]*r+M[7]*g+M[8]*b;const y=.299*R+.587*G+.114*B,sp=(Math.max(r,g,b)-Math.min(r,g,b))/255,k=Math.max(0,sa+p.v/100*(1-sp));R=y+(R-y)*k;G=y+(G-y)*k;B=y+(B-y)*k;return L>0?[R+(255-R)*L,G+(255-G)*L,B+(255-B)*L]:[R*(1+L),G*(1+L),B*(1+L)]}}
 for(let i=0;i<n;i+=4){const a=m?o*m[i+3]/255:o;if(!a)continue;const r=d[i],g=d[i+1],b=d[i+2];if(px){const q=px(r,g,b);d[i]=r+(q[0]-r)*a;d[i+1]=g+(q[1]-g)*a;d[i+2]=b+(q[2]-b)*a}else{d[i]=r+(T[0][r]-r)*a;d[i+1]=g+(T[1][g]-g)*a;d[i+2]=b+(T[2][b]-b)*a}}}
// composite a region of the document at scale k
const padOf=ls=>ls.reduce((s,l)=>s+(!l.vis?0:l.kind==='tune'?tunePad(l.p):l.kind==='local'?tunePad(l.p.t):l.kind==='tone'?tonePad(l):0),0);
function comp(x=0,y=0,w=D.W,h=D.H,k=1,ls=D.layers){
 // blurs need their surroundings: render a larger piece, then cut it
 const P=w<D.W||h<D.H?padOf(ls):0;if(P){const X=Math.max(0,Math.floor(x-P)),Y=Math.max(0,Math.floor(y-P)),W=Math.min(D.W,Math.ceil(x+w+P))-X,H=Math.min(D.H,Math.ceil(y+h+P))-Y;if(W>w||H>h){const b=compose(X,Y,W,H,k,ls),o=mk(Math.ceil(w*k),Math.ceil(h*k));o.x.drawImage(b,-(x-X)*k,-(y-Y)*k);return o}}
 return compose(x,y,w,h,k,ls)}
function compose(x,y,w,h,k,ls,from){const a=from?dup(from.c):mk(Math.ceil(w*k),Math.ceil(h*k)),tr=c=>c.x.setTransform(k,0,0,k,-x*k,-y*k);
 if(from)ls=ls.slice(from.n);for(const l of ls){if(!l.vis||!l.op)continue;
  if(l.type==='adj'){let m=null;if(l.m){const t=mk(a.width,a.height);tr(t);t.x.drawImage(l.m,0,0);m=t.x.getImageData(0,0,t.width,t.height).data}if(l.kind==='tune'){tuneRun(a,l,x,y,k,m);continue}if(l.kind==='tone'){toneRun(a,l,x,y,k,m);continue}if(l.kind==='local'){localRun(a,l,x,y,k,m);continue}const im=a.x.getImageData(0,0,a.width,a.height);adjust(im.data,l,m);a.x.putImageData(im,0,0);continue}
  let s=null;if(l.m){s=mk(a.width,a.height);tr(s);s.x.drawImage(l.c,l.x,l.y);s.x.globalCompositeOperation='destination-in';s.x.drawImage(l.m,0,0)}
  a.x.globalAlpha=l.op;a.x.globalCompositeOperation=l.bl;if(s)a.x.drawImage(s,0,0);else{tr(a);a.x.drawImage(l.c,l.x,l.y);a.x.setTransform(1,0,0,1,0,0)}a.x.globalAlpha=1;a.x.globalCompositeOperation='source-over'}
 return a}
// whole picture at a small scale, remembering what lies under the layer that is being changed
const PC={key:'',sig:[],n:0,c:null,out:null},sigL=l=>[l.vis,l.op,l.bl,l.c,l.m,l.x,l.y,l.p,l.kind];
function compFast(k){const key=D.W+'x'+D.H+'@'+k,ls=D.layers,sig=ls.map(sigL);let d=0;if(PC.key===key)while(d<sig.length&&d<PC.sig.length&&sig[d].every((v,i)=>v===PC.sig[d][i]))d++;else PC.c=PC.out=null;if(PC.out&&d===sig.length&&d===PC.sig.length)return PC.out;
 if(d===sig.length)d--;const st=PC.c&&PC.n<=d?{c:PC.c,n:PC.n}:null;if(!st||st.n!==d){PC.c=compose(0,0,D.W,D.H,k,ls.slice(0,d),st);PC.n=d}PC.key=key;PC.sig=sig;return PC.out=compose(0,0,D.W,D.H,k,ls,{c:PC.c,n:d})}
const below=(x,y,w,h,k)=>comp(x,y,w,h,k,D.layers.slice(0,idx()+1));
// grow a pixel layer's canvas so that it covers the whole document
function cover(l){const x=Math.min(0,l.x),y=Math.min(0,l.y),r=Math.max(D.W,l.x+l.c.width),b=Math.max(D.H,l.y+l.c.height);if(x===l.x&&y===l.y&&r===l.x+l.c.width&&b===l.y+l.c.height)return;const n=mk(r-x,b-y);n.x.drawImage(l.c,l.x-x,l.y-y);l.c=n;l.x=x;l.y=y}

// ---- history: canvases are copied before an edit, so a state only needs to keep references
let hst=[],hi=-1;const LIMIT=(navigator.maxTouchPoints>0&&innerWidth<900?260:700)*1e6;
const snap=()=>({...D,layers:D.layers.map(l=>({...l}))});
const canv=s=>s.layers.flatMap(l=>[l.c,l.m]).concat(s.sel?.c).filter(Boolean);
function push(name,key){const e={name,key,s:snap()};if(key&&hst[hi]?.key===key){hst[hi]=e;hst.length=hi+1}else{hst.length=hi+1;hst.push(e);hi++}
 for(;;){const u=new Set(hst.flatMap(h=>canv(h.s)));let b=0;for(const c of u)b+=c.width*c.height*4;if(hst.length<=4||(hst.length<=50&&b<LIMIT))break;hst.shift();hi--}}
function jump(i){if(i<0||i>=hst.length)return false;hi=i;D={...hst[i].s,layers:hst[i].s.layers.map(l=>({...l}))};return true}

// ---- selections: a = coverage per pixel, c = the same as a canvas with alpha
function mkSel(a){let n=0;const c=mk(D.W,D.H),im=c.x.createImageData(D.W,D.H);let x0=D.W,y0=D.H,x1=0,y1=0;for(let i=0;i<a.length;i++)if(a[i]){n++;im.data[i*4+3]=a[i];const x=i%D.W,y=i/D.W|0;if(x<x0)x0=x;if(x>=x1)x1=x+1;if(y<y0)y0=y;if(y>=y1)y1=y+1}if(!n)return null;c.x.putImageData(im,0,0);return{a,c,x:x0,y:y0,w:x1-x0,h:y1-y0}}
const alphaOf=c=>{const d=c.x.getImageData(0,0,c.width,c.height).data,a=new Uint8ClampedArray(c.width*c.height);for(let i=0;i<a.length;i++)a[i]=d[i*4+3];return a};
function setSel(a,mode){const o=D.sel?.a;if(o&&mode==='add')a=a.map((v,i)=>Math.max(v,o[i]));if(mode==='sub')a=o?o.map((v,i)=>Math.min(v,255-a[i])):new Uint8ClampedArray(a.length);D.sel=mkSel(a)}
function flood(X,Y,tol,contig){const c=comp(),d=c.x.getImageData(0,0,D.W,D.H).data,W=D.W,H=D.H,a=new Uint8ClampedArray(W*H);X=cl(X|0,0,W-1);Y=cl(Y|0,0,H-1);const s=(Y*W+X)*4,r=d[s],g=d[s+1],b=d[s+2],al=d[s+3],ok=i=>Math.abs(d[i*4]-r)<=tol&&Math.abs(d[i*4+1]-g)<=tol&&Math.abs(d[i*4+2]-b)<=tol&&Math.abs(d[i*4+3]-al)<=tol;
 if(!contig){for(let i=0;i<a.length;i++)if(ok(i))a[i]=255;return a}
 const q=new Int32Array(W*H);let n=1,z=0;q[0]=Y*W+X;a[q[0]]=255;while(z<n){const i=q[z++],x=i%W;for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,i-W,i+W])if(j>=0&&j<a.length&&!a[j]&&ok(j)){a[j]=255;q[n++]=j}}return a}
// keep only what the selection covers
function clipSel(c,x=0,y=0){if(D.sel){c.x.globalCompositeOperation='destination-in';c.x.drawImage(D.sel.c,-x,-y);c.x.globalCompositeOperation='source-over'}return c}

// ---- skin: same colour test for the whole image or a small piece
const skinAt=(r,g,b)=>{const Y=.299*r+.587*g+.114*b,cb=128-.1687*r-.3313*g+.5*b,cr=128+.5*r-.4187*g-.0813*b;return 255*ss(28,55,Y)*ss(130,137,cr)*(1-ss(168,180,cr))*ss(72,82,cb)*(1-ss(122,129,cb))};
// mean over a (2r+1) square, edges clamped to the available pixels
function box(a,w,h,r){const t=new Float32Array(w*h),o=new Float32Array(w*h);
 for(let y=0;y<h;y++){let s=0,n=0,q=y*w;for(let x=0;x<Math.min(r,w);x++){s+=a[q+x];n++}
  for(let x=0;x<w;x++){if(x+r<w){s+=a[q+x+r];n++}if(x-r-1>=0){s-=a[q+x-r-1];n--}t[q+x]=s/n}}
 const c=new Float64Array(w);let n=0;for(let y=0;y<Math.min(r,h);y++){n++;for(let x=0;x<w;x++)c[x]+=t[y*w+x]}
 for(let y=0;y<h;y++){if(y+r<h){n++;for(let x=0,q=(y+r)*w;x<w;x++)c[x]+=t[q+x]}if(y-r-1>=0){n--;for(let x=0,q=(y-r-1)*w;x<w;x++)c[x]-=t[q+x]}
  for(let x=0,q=y*w;x<w;x++)o[q+x]=c[x]/n}
 return o}

const radius=()=>Math.max(3,Math.round(Math.max(D.W,D.H)/130));
function skinMask(d){const W=D.W,H=D.H,R=radius(),m=new Float32Array(W*H);for(let i=0,j=0;i<m.length;i++,j+=4)m[i]=d[j+3]?skinAt(d[j],d[j+1],d[j+2]):0;
 const o=box(box(m,W,H,Math.max(1,R>>1)),W,H,Math.max(1,R>>2)),big=box(m,W,H,R*2),a=new Uint8ClampedArray(W*H);for(let i=0;i<a.length;i++)a[i]=255*Math.max(ss(70,215,o[i]),ss(195,228,big[i]));return a}
// edge-preserving smoothing (guided filter) of rows y0..y0+h
function smoothRows(base,soft,y0,h){const W=D.W,H=D.H,R=radius(),p=2*R+1,Y=Math.max(0,y0-p),h2=Math.min(H,y0+h+p)-Y,n=W*h2,I=[0,1,2].map(()=>new Float32Array(n)),q=new Float32Array(n);
 for(let i=0,j=Y*W*4;i<n;i++,j+=4){let s=0;for(let c=0;c<3;c++){const v=base[j+c];I[c][i]=v;s+=v*v}q[i]=s}
 const M=I.map(a=>box(a,W,h2,R)),Q=box(q,W,h2,R),A=new Float32Array(n);for(let i=0;i<n;i++){const v=Math.max(0,Q[i]-M[0][i]**2-M[1][i]**2-M[2][i]**2);A[i]=v/(v+650);for(let c=0;c<3;c++)M[c][i]*=1-A[i]}
 const a=box(A,W,h2,R),b=M.map(m=>box(m,W,h2,R));for(let y=y0;y<y0+h;y++)for(let x=0;x<W;x++){const i=(y-Y)*W+x,j=(y*W+x)*4;for(let c=0;c<3;c++)soft[j+c]=a[i]*I[c][i]+b[c][i]}}
const SKIN={'ธรรมชาติ':{smooth:55,tex:45,glow:12,red:25,tone:0},'เนียนใส':{smooth:80,tex:30,glow:30,red:45,tone:-8},'ออกงาน':{smooth:95,tex:15,glow:38,red:60,tone:6}};
function skinPaint(base,soft,out,rg,S){const tx=S.tex/100,st=S.smooth/100,gl=S.glow/100*.75,rd=S.red/100,tn=S.tone*.35;for(let j=0;j<base.length;j+=4){let v=[0,0,0];for(let c=0;c<3;c++){const q=base[j+c]-soft[j+c];v[c]=base[j+c]+st*(q*tx*Math.exp(-q*q/110)-q)}let[r,g,b]=v;
  const x=r-g-rg;if(x>0){const z=x*rd;r-=z*.35;g+=z*.3;b+=z*.15}if(gl){r+=gl*r*(255-r)/255;g+=gl*g*(255-g)/255;b+=gl*b*(255-b)/255}if(tn<0){r-=tn*.5;g+=tn*.25;b-=tn*.6}else if(tn){r+=tn*.6;g+=tn*.2;b-=tn*.9}
  out[j]=r;out[j+1]=g;out[j+2]=b;out[j+3]=base[j+3]}}
// Copy clean skin from nearby into the area within r of a path, and shift its colour so that the rim matches.
// The whole path is one area with one source: healing it circle by circle would smear the blemish along.
function healPatch(pts,r){r=Math.max(3,r);const pad=Math.ceil(r*6.6)+2,xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.max(0,Math.floor(Math.min(...xs)-pad)),y0=Math.max(0,Math.floor(Math.min(...ys)-pad)),w=Math.min(D.W,Math.ceil(Math.max(...xs)+pad))-x0,h=Math.min(D.H,Math.ceil(Math.max(...ys)+pad))-y0;if(w<4||h<4)return null;
 const d=below(x0,y0,w,h).x.getImageData(0,0,w,h).data,Q=pts.map(p=>[p[0]-x0,p[1]-y0]),dist=(x,y)=>{let m=1e9;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[i+1]||a,vx=b[0]-a[0],vy=b[1]-a[1],L=vx*vx+vy*vy,t=L?cl(((x-a[0])*vx+(y-a[1])*vy)/L,0,1):0;m=Math.min(m,Math.hypot(x-a[0]-t*vx,y-a[1]-t*vy))}return m};
 const at=(x,y,c)=>d[(cl(Math.round(y),0,h-1)*w+cl(Math.round(x),0,w-1))*4+c],av=(x,y)=>[0,1,2].map(c=>{let s=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)s+=at(x+a,y+b,c);return s/9});
 let rim=[];for(const q of Q)for(let i=0;i<20;i++){const a=i/20*6.2832,x=q[0]+Math.cos(a)*r,y=q[1]+Math.sin(a)*r;if(dist(x,y)>r*.97)rim.push([x,y,0,q])}const step=Math.max(1,rim.length/56);rim=Array.from({length:Math.floor(rim.length/step)},(_,i)=>rim[Math.floor(i*step)]);for(const p of rim)p[2]=av(p[0],p[1]);const N=rim.length;if(!N)return null;
 const home=rim.reduce((s,p)=>s+skinAt(...p[2]),0)/N;let best=null,bc=1e9;
 for(const e of[2.3,3.1,4,5.4])for(let k=0;k<16;k++){const a=k/16*6.2832+e,u=Math.cos(a)*e*r,v=Math.sin(a)*e*r;if(Q.some(q=>q[0]+u-r<1||q[1]+v-r<1||q[0]+u+r>w-2||q[1]+v+r>h-2||dist(q[0]+u,q[1]+v)<r*2.1))continue;let c=e*1.5,l=0,l2=0,n=0;
  for(const p of rim)for(const f of[1,.55]){const q=av(p[3][0]+(p[0]-p[3][0])*f+u,p[3][1]+(p[1]-p[3][1])*f+v),y=(q[0]+q[1]+q[2])/3+q[0]-q[1];l+=y;l2+=y*y;n++;if(f===1)c+=(Math.abs(q[0]-p[2][0])+Math.abs(q[1]-p[2][1])+Math.abs(q[2]-p[2][2]))/N;c+=Math.max(0,home-skinAt(...q))/N/3}
  c+=2*Math.sqrt(Math.max(0,l2/n-(l/n)**2));if(c<bc){bc=c;best=[Math.round(u),Math.round(v)]}}
 if(!best)return null;const[u,v]=best,X=Q.map(q=>q[0]),Y=Q.map(q=>q[1]),px=Math.max(0,Math.floor(Math.min(...X)-r)),py=Math.max(0,Math.floor(Math.min(...Y)-r)),pw=Math.min(w,Math.ceil(Math.max(...X)+r)+1)-px,ph=Math.min(h,Math.ceil(Math.max(...Y)+r)+1)-py,out=mk(pw,ph),im=out.x.createImageData(pw,ph),o=im.data,df=rim.map(q=>{const s=av(q[0]+u,q[1]+v);return q[2].map((z,c)=>z-s[c])});
 for(let y=0;y<ph;y++)for(let x=0;x<pw;x++){const gx=x+px,gy=y+py,e=dist(gx,gy);if(e>r)continue;let t=0,c0=0,c1=0,c2=0;for(let i=0;i<N;i++){const z=1/((gx-rim[i][0])**2+(gy-rim[i][1])**2+1);t+=z;c0+=z*df[i][0];c1+=z*df[i][1];c2+=z*df[i][2]}const j=(y*pw+x)*4;o[j]=at(gx+u,gy+v,0)+c0/t;o[j+1]=at(gx+u,gy+v,1)+c1/t;o[j+2]=at(gx+u,gy+v,2)+c2/t;o[j+3]=255*(1-ss(.78,1,e/r))}
 out.x.putImageData(im,0,0);return{c:out,x:px+x0,y:py+y0}}
function healPath(l,pts,r){const p=healPatch(pts,r);if(p)l.c.x.drawImage(p.c,p.x-l.x,p.y-l.y);return p}
const healOn=(l,X,Y,r)=>healPath(l,[[X,Y]],r);
function findSpots(given){const W=D.W,H=D.H,base=below(0,0,W,H).x.getImageData(0,0,W,H).data,mask=given||skinMask(base),k=Math.max(1,Math.round(Math.max(W,H)/900)),w=Math.floor(W/k),h=Math.floor(H/k),f=new Float32Array(w*h),sk=new Uint8Array(w*h);let n=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0;for(let a=0;a<k;a++)for(let b=0;b<k;b++){const j=((y*k+a)*W+x*k+b)*4;s+=base[j]-base[j+1]}f[y*w+x]=s/k/k;const i=y*k*W+x*k,m=mask[i]>120&&(!D.sel||D.sel.a[i]>127);sk[y*w+x]=m;n+=m}
 if(n<50)return[];const g=box(f,w,h,1),b=box(f,w,h,Math.max(6,Math.round(Math.sqrt(n)*.045)));let v=0;for(let i=0;i<f.length;i++){f[i]=g[i]-b[i];if(sk[i])v+=f[i]*f[i]}
 const th=Math.max(8,1.9*Math.sqrt(v/n)),mx=Math.max(8,Math.sqrt(n)*.075),seen=new Uint8Array(w*h),out=[];
 for(let i=0;i<f.length;i++){if(seen[i]||f[i]<th)continue;const q=[i];seen[i]=1;let a=w,c=0,t=h,e=0;for(let z=0;z<q.length;z++){const p=q[z],x=p%w,y=p/w|0;a=Math.min(a,x);c=Math.max(c,x);t=Math.min(t,y);e=Math.max(e,y);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,o=Y*w+X;if(X>=0&&Y>=0&&X<w&&Y<h&&!seen[o]&&f[o]>=th){seen[o]=1;q.push(o)}}}
  const bw=c-a+1,bh=e-t+1,d=Math.max(bw,bh);if(q.length<5||d>mx||d/Math.min(bw,bh)>2.2||q.length<bw*bh*.4)continue;const X=(a+c)/2,Y=(t+e)/2;let ok=0;for(let z=0;z<16;z++){const x=Math.round(X+Math.cos(z*.3927)*(d+2)),y=Math.round(Y+Math.sin(z*.3927)*(d+2));ok+=x>=0&&y>=0&&x<w&&y<h&&sk[y*w+x]}
  if(ok>13)out.push([(X+.5)*k,(Y+.5)*k,(d*.75+1.5)*k])}
 return out.sort((a,b)=>b[2]-a[2]).slice(0,90)}

// ---- filters on raw pixels; colour is weighted by alpha so that transparent edges stay clean
function blurred(d,w,h,r){const P=[0,1,2,3].map(c=>{const a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=c<3?d[i*4+c]*d[i*4+3]/255:d[i*4+3];let b=a;for(let k=0;k<3;k++)b=box(b,w,h,r);return b}),o=new Uint8ClampedArray(d.length);for(let i=0;i<w*h;i++){const a=P[3][i];if(a>.01)for(let c=0;c<3;c++)o[i*4+c]=P[c][i]*255/a;o[i*4+3]=a}return o}
const FIL={
 blur:{n:'Gaussian Blur',p:{r:6},f:[['r','รัศมี',1,60]],go:(d,w,h,p)=>blurred(d,w,h,Math.max(1,Math.round(p.r*.6)))},
 sharp:{n:'Unsharp Mask',p:{a:80,r:2,t:3},f:[['a','ปริมาณ',0,250],['r','รัศมี',1,12],['t','ขีดเริ่ม',0,40]],go:(d,w,h,p)=>{const b=blurred(d,w,h,p.r),o=d.slice();for(let i=0;i<d.length;i++)if(i%4<3){const q=d[i]-b[i];if(Math.abs(q)>=p.t)o[i]=d[i]+q*p.a/100}return o}},
 clar:{n:'Clarity',p:{a:35},f:[['a','ปริมาณ',-100,100]],go:(d,w,h,p)=>{const b=blurred(d,w,h,Math.max(6,Math.round(Math.max(w,h)/60))),o=d.slice();for(let i=0;i<d.length;i+=4){const y=(d[i]*.3+d[i+1]*.59+d[i+2]*.11),q=(y-(b[i]*.3+b[i+1]*.59+b[i+2]*.11))*p.a/100*(1-Math.abs(y-128)/150);o[i]+=q;o[i+1]+=q;o[i+2]+=q}return o}},
 grain:{n:'Grain',p:{a:20},f:[['a','ปริมาณ',0,100]],go:(d,w,h,p)=>{const o=d.slice();let s=9;for(let i=0;i<d.length;i+=4){s=(s*16807)%2147483647;const q=(s/2147483647-.5)*p.a;o[i]=d[i]+q;o[i+1]=d[i+1]+q;o[i+2]=d[i+2]+q}return o}},
 vig:{n:'Vignette',p:{a:45,s:55},f:[['a','ความเข้ม',0,100],['s','ขนาดกลาง',10,90]],go:(d,w,h,p)=>{const o=d.slice();for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const k=1-p.a/100*ss(p.s/100,1.25,Math.hypot(x/w*2-1,y/h*2-1));o[i]*=k;o[i+1]*=k;o[i+2]*=k}return o}}};

// ---- geometry
const FONTS=['Anuphan','Sarabun','Mitr','Chonburi','Charm'];
function drawText(l){const p=l.p,f=`${p.b?700:400} ${p.size}px "${p.font}","Noto Sans Thai",sans-serif`,t=mk(1,1);t.x.font=f;const L=p.t.split('\n'),pad=Math.ceil(p.size*.4),w=Math.max(...L.map(s=>t.x.measureText(s).width)),c=mk(Math.ceil(w)+pad*2,Math.ceil(L.length*p.size*1.4)+pad*2);c.x.font=f;c.x.fillStyle=p.color;c.x.textBaseline='middle';L.forEach((s,i)=>c.x.fillText(s,pad,pad+p.size*(.7+i*1.4)));l.c=c}
const reMask=(m,w,h,f)=>{const n=mk(w,h);f(n.x);n.x.drawImage(m,0,0);return n};
function cropTo(r){r={x:Math.round(r.x),y:Math.round(r.y),w:Math.max(1,Math.round(r.w)),h:Math.max(1,Math.round(r.h))};for(const l of D.layers){if(l.c){l.x-=r.x;l.y-=r.y}if(l.m)l.m=reMask(l.m,r.w,r.h,x=>x.translate(-r.x,-r.y))}D.W=r.w;D.H=r.h;D.sel=null}
const raster=l=>{if(l.type==='text'){l.type='px';delete l.p}};
function rotate90(dir){const{W,H}=D;const tr=(x,w,h)=>{if(dir>0){x.translate(h,0);x.rotate(Math.PI/2)}else{x.translate(0,w);x.rotate(-Math.PI/2)}};for(const l of D.layers){if(l.c){raster(l);const w=l.c.width,h=l.c.height,n=mk(h,w);tr(n.x,w,h);n.x.drawImage(l.c,0,0);l.c=n;[l.x,l.y]=dir>0?[H-l.y-h,l.x]:[l.y,W-l.x-w]}if(l.m)l.m=reMask(l.m,H,W,x=>tr(x,W,H))}D.W=H;D.H=W;D.sel=null}
function flip(v){const{W,H}=D,f=(x,w,h)=>v?(x.translate(0,h),x.scale(1,-1)):(x.translate(w,0),x.scale(-1,1));for(const l of D.layers){if(l.c){raster(l);const w=l.c.width,h=l.c.height,n=mk(w,h);f(n.x,w,h);n.x.drawImage(l.c,0,0);l.c=n;if(v)l.y=H-l.y-h;else l.x=W-l.x-w}if(l.m)l.m=reMask(l.m,W,H,x=>f(x,W,H))}D.sel=null}
function resizeTo(w){const k=w/D.W,h=Math.max(1,Math.round(D.H*k));for(const l of D.layers){if(l.c){l.x=Math.round(l.x*k);l.y=Math.round(l.y*k);if(l.type==='text'){l.p={...l.p,size:Math.max(4,l.p.size*k)};drawText(l)}else{const n=mk(l.c.width*k,l.c.height*k);n.x.imageSmoothingQuality='high';n.x.drawImage(l.c,0,0,n.width,n.height);l.c=n}}if(l.m){const n=mk(w,h);n.x.drawImage(l.m,0,0,w,h);l.m=n}}D.W=w;D.H=h;D.sel=null}
function mergeDown(){const i=idx();if(i<1)return false;const a=D.layers[i-1],b=D.layers[i];if(!a.c)return false;const c=comp(0,0,D.W,D.H,1,[{...a,bl:'source-over'},b]),n=mkLayer(a.name,c,{bl:a.bl});D.layers.splice(i-1,2,n);D.act=n.id;D.tgt='c';return true}
function flatten(){const c=mk(D.W,D.H);c.x.fillStyle='#fff';c.x.fillRect(0,0,D.W,D.H);c.x.drawImage(comp(),0,0);const n=mkLayer('Background',c);D.layers=[n];D.act=n.id;D.tgt='c'}
function histo(ls){const k=Math.min(1,360/Math.max(D.W,D.H)),c=comp(0,0,D.W,D.H,k,ls),d=c.x.getImageData(0,0,c.width,c.height).data,h=[0,1,2,3].map(()=>new Float32Array(256));for(let i=0;i<d.length;i+=4)if(d[i+3]){h[0][d[i]]++;h[1][d[i+1]]++;h[2][d[i+2]]++;h[3][Math.round(.3*d[i]+.59*d[i+1]+.11*d[i+2])]++}return h}
const packed=()=>JSON.stringify({niab:1,...D,sel:null,layers:D.layers.map(l=>({...l,c:l.c?.toDataURL(),m:l.m?.toDataURL()}))});
async function unpack(t){const o=JSON.parse(t);if(o.niab!==1||!Array.isArray(o.layers)||!o.layers.length)throw 0;const im=async u=>{if(!/^data:image\/png;base64,/.test(u))throw 0;const i=new Image;i.src=u;await i.decode();const c=mk(i.width,i.height);c.x.drawImage(i,0,0);return c};const ls=[];for(const l of o.layers){if(l.type==='adj'&&!ADJ[l.kind])throw 0;ls.push({...l,id:uid++,name:String(l.name),bl:BL[l.bl]?l.bl:'source-over',c:l.c?await im(l.c):undefined,m:l.m?await im(l.m):null})}D={W:+o.W,H:+o.H,layers:ls,act:ls.at(-1).id,tgt:'c',sel:null,name:String(o.name||'photo')}}
function demo(){const c=document.createElement('canvas');c.width=1000;c.height=1100;const x=c.getContext('2d'),E=(a,b,w,h,f,r=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,w,h,r,0,7);x.fill()},L=(p,s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.lineCap='round';x.stroke(new Path2D(p))},F=(p,f)=>{x.fillStyle=f;x.fill(new Path2D(p))};
 let g=x.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#8fb7b9');g.addColorStop(1,'#5f8f98');x.fillStyle=g;x.fillRect(0,0,1000,1100);
 F('M500 70C230 70 190 320 190 560C190 800 150 950 130 1100H870C850 950 810 800 810 560C810 320 770 70 500 70Z','#2a1a1c');
 F('M400 780H600V930C680 970 800 985 860 1100H140C200 985 320 970 400 930Z','#d59c7c');F('M400 840C450 900 550 900 600 840V800H400Z','#bd8164');F('M140 1100C190 1000 300 975 385 945C430 1050 570 1050 615 945C700 975 810 1000 860 1100Z','#f4efe9');
 g=x.createRadialGradient(440,430,60,500,520,420);g.addColorStop(0,'#f0c3a4');g.addColorStop(.6,'#e4b090');g.addColorStop(1,'#cf9574');F('M500 190C690 190 735 340 730 520C725 720 610 870 500 870C390 870 275 720 270 520C265 340 310 190 500 190Z',g);
 for(const[a,b]of[[350,640],[650,640]]){g=x.createRadialGradient(a,b,5,a,b,85);g.addColorStop(0,'#dd8c7a66');g.addColorStop(1,'#dd8c7a00');E(a,b,85,85,g)}
 for(const s of[-1,1]){const e=500+s*115;F(`M${e-62} 500Q${e} 445 ${e+62} 500Q${e} 538 ${e-62} 500Z`,'#fbf7f3');E(e,493,27,29,'#4a2a1f');E(e,493,13,14,'#150b0a');E(e+9,483,6,6,'#fff');L(`M${e-64} 500Q${e} 440 ${e+64} 500`,'#24120f',9);L(`M${e-70} ${425+s*6}Q${e} 385 ${e+70} ${425-s*6}`,'#3b2420',17)}
 L('M488 520Q470 600 462 628Q475 655 500 652Q525 655 538 628','#bb8063',6);
 F('M410 735Q460 705 500 722Q540 705 590 735Q500 748 410 735Z','#bf4a55');F('M410 735Q500 750 590 735Q550 800 500 800Q450 800 410 735Z','#d1606a');
 F('M500 150C330 150 250 300 250 560C300 480 330 340 420 270C520 330 690 330 740 520C760 300 670 150 500 150Z','#321f21');
 for(const[a,b,r]of[[345,600,13],[385,665,10],[318,660,9],[610,605,12],[660,650,14],[625,690,9],[450,345,11],[540,372,9],[500,330,8],[435,820,9],[560,826,11],[680,590,8],[365,720,10]]){g=x.createRadialGradient(a,b,0,a,b,r*1.5);g.addColorStop(0,'#c84d45');g.addColorStop(.5,'#cf6558cc');g.addColorStop(1,'#d9806b00');E(a,b,r*1.5,r*1.5,g);E(a-2,b-2,r*.25,r*.25,'#f6d9c0')}
 const d=x.getImageData(0,0,1000,1100),n=new Float32Array(1100000);let s=7;for(let i=0;i<n.length;i++){s=(s*16807)%2147483647;n[i]=s/2147483647-.5}const q=box(n,1000,1100,7),t=box(n,1000,1100,1);for(let i=0;i<n.length;i++){const v=q[i]*190+t[i]*34;d.data[i*4]+=v;d.data[i*4+1]+=v*1.1;d.data[i*4+2]+=v}x.putImageData(d,0,0);return c}

// ---- self test: small synthetic documents, the open document is put back afterwards
async function selfTest(){const keep=[D,hst,hi],R=[],T=async(n,f)=>{try{R.push([n,!!await f()])}catch(e){R.push([n+' ('+e.message+')',false])}},fill=(c,w=40,h=40)=>{const a=mk(w,h);a.x.fillStyle=c;a.x.fillRect(0,0,w,h);return a},fresh=(c='#808080',w=40,h=40)=>{D={W:w,H:h,layers:[],act:0,tgt:'c',sel:null,name:'t'};addLayer(mkLayer('a',fill(c,w,h)))},px=(x=20,y=20)=>[...comp().x.getImageData(x,y,1,1).data],near=(a,b,t=2)=>a.every((v,i)=>i>2||Math.abs(v-b[i])<=t),adj=(k,p)=>addLayer({id:uid++,name:k,type:'adj',kind:k,p:{...ADJ[k].p(),...p},vis:true,op:1,bl:'source-over',m:null});
 await T('เลเยอร์ซ้อนและความทึบ',()=>{fresh('#000000');addLayer(mkLayer('b',fill('#ffffff'),{op:.5}));return near(px(),[128,128,128])});
 await T('Blend mode Multiply',()=>{fresh('#808080');addLayer(mkLayer('b',fill('#808080'),{bl:'multiply'}));return near(px(),[64,64,64])});
 await T('Layer mask',()=>{fresh('#000000');const m=mk(40,40);m.x.fillRect(0,0,20,40);addLayer(mkLayer('b',fill('#ffffff'),{m}));return near(px(5),[255,255,255])&&near(px(30),[0,0,0])});
 await T('ค่าเริ่มต้นของทุก Adjustment ไม่เปลี่ยนภาพ',()=>['levels','curves','bc','hue','bal'].every(k=>{fresh('#b47850');adj(k);return near(px(),[180,120,80])}));
 await T('Levels',()=>{fresh('#404040');adj('levels',{v:{...ADJ.levels.p().v,rgb:[0,1,128,0,255]}});return near(px(),[128,128,128])});
 await T('Curves',()=>{fresh('#808080');adj('curves',{v:{...ADJ.curves.p().v,rgb:[[0,0],[128,180],[255,255]]}});return near(px(),[180,180,180])});
 await T('Invert และ Black & White',()=>{fresh('#ff0000');adj('inv');const a=near(px(),[0,255,255]);adj('bw');const q=px();return a&&q[0]===q[1]&&q[1]===q[2]});
 await T('Selection บวก ลบ กลับด้าน',()=>{fresh();const a=new Uint8ClampedArray(1600).fill(255,0,400),b=new Uint8ClampedArray(1600).fill(255,200,800);setSel(a);setSel(b,'add');const n=D.sel.a.filter(v=>v).length;setSel(b,'sub');return n===800&&D.sel.a.filter(v=>v).length===200});
 await T('Magic wand',()=>{fresh('#000000');D.layers[0].c.x.fillStyle='#fff';D.layers[0].c.x.fillRect(10,10,10,10);return flood(15,15,10,true).filter(v=>v).length===100});
 await T('ลบสิว: จุดแดงกลืนกับผิว',()=>{fresh('#e6b496',120,120);const x=D.layers[0].c.x;x.fillStyle='#c84040';x.beginPath();x.arc(60,60,5,0,7);x.fill();healOn(D.layers[0],60,60,11);return near(px(60,60),[230,180,150],6)});
 await T('หาสิวอัตโนมัติ',()=>{fresh('#e6b496',300,300);const x=D.layers[0].c.x;for(const[a,b]of[[80,90],[200,120],[150,220]]){x.fillStyle='#c85048';x.beginPath();x.arc(a,b,5,0,7);x.fill()}return findSpots().length===3});
 await T('ผิวเนียน: ลดความไม่เรียบ',()=>{fresh('#e6b496',100,100);const c=D.layers[0].c,im=c.x.getImageData(0,0,100,100);for(let i=0;i<im.data.length;i+=4){const q=((i/4*7919)%23)-11;im.data[i]+=q;im.data[i+1]+=q;im.data[i+2]+=q}const s=im.data.slice();smoothRows(im.data,s,0,100);const sd=a=>{let m=0,n=0;for(let i=0;i<a.length;i+=4)m+=a[i];m/=1e4;for(let i=0;i<a.length;i+=4)n+=(a[i]-m)**2;return n};return sd(s)<sd(im.data)*.3});
 await T('ฟิลเตอร์ทั้งหมด',()=>{fresh('#b47850');const d=D.layers[0].c.x.getImageData(0,0,40,40).data;return Object.values(FIL).every(f=>{const o=f.go(d,40,40,f.p);return o.length===d.length&&o[(20*40+20)*4+3]===255&&Math.abs(o[(20*40+20)*4]-180)<20})});
 await T('ครอป หมุน กลับด้าน ย่อ',()=>{fresh('#000000',60,40);D.layers[0].c.x.fillStyle='#f00';D.layers[0].c.x.fillRect(0,0,10,10);rotate90(1);const a=D.W===40&&D.H===60&&px(35,5)[0]===255;flip(false);const b=px(5,5)[0]===255;cropTo({x:0,y:0,w:20,h:30});resizeTo(10);return a&&b&&D.W===10&&D.H===15&&px(2,2)[0]>200});
 await T('ตัวอักษรไทย',()=>{fresh('#ffffff',200,100);const l=mkLayer('t',null,{type:'text',p:{t:'สวัสดี',size:40,font:'Anuphan',color:'#000000',b:false}});drawText(l);addLayer(l);const d=comp().x.getImageData(0,0,200,100).data;let n=0;for(let i=0;i<d.length;i+=4)n+=d[i]<100;return n>150});
 await T('ย้อนและทำซ้ำ',()=>{fresh('#000000');hst=[];hi=-1;push('a');const l=cur();l.c=dup(l.c);l.c.x.fillStyle='#fff';l.c.x.fillRect(0,0,40,40);push('b');jump(0);const a=px()[0]===0;jump(1);return a&&px()[0]===255});
 await T('บันทึกและเปิดโปรเจกต์',async()=>{fresh('#102030');adj('bc',{b:20,c:0});const a=px();await unpack(packed());return D.layers.length===2&&near(px(),a)});
 await T('สร้างไฟล์ JPG และ PNG',async()=>{fresh();const f=t=>new Promise(r=>comp().toBlob(r,t,.9));return(await f('image/jpeg')).type==='image/jpeg'&&(await f('image/png')).type==='image/png'});
 if(typeof moreTests==='function')await moreTests(T,{fresh,px,near,fill});
 [D,hst,hi]=keep;return R}
