// โลกของเกม: ถนน ทางแยก ทะเล ตึก ต้นไม้ สถานที่สำคัญ
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {MAP} from './mapdata.js';
import * as X from './tex.js';
import {box,cyl,ball,paintGeo,KIND,npcRest,restMat,lampMat} from './vehicles.js';
const SW=3.4; // ทางเท้า
export const CLS={trunk:{hw:11,lanes:[3.3,6.5,9.6],med:1.3,lim:80},pri:{hw:7.6,lanes:[2,5.5],lim:60},sec:{hw:6.2,lanes:[2.9],lim:60},beach:{hw:6.2,lanes:[2.9],lim:40},loc:{hw:5,lanes:[2.4],lim:40},bridge:{hw:7.4,lanes:[2,5.4],lim:80}};
export const nodes=MAP.nodes.map(([x,z],i)=>({x,z,i,e:[],r:0}));
export const edges=MAP.edges.map((e,i)=>{const p=e.p,L=[0];for(let j=1;j<p.length;j++)L.push(L[j-1]+Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]));return{i,n:e.n,c:e.c,k:CLS[e.c],a:e.a,b:e.b,p,L,len:L[L.length-1],ta:0,tb:0}});
for(const e of edges){nodes[e.a].e.push(e);nodes[e.b].e.push(e)}
export function at(e,s,o={}){s=Math.max(0,Math.min(e.len,s));let i=Math.min(e.p.length-2,Math.floor(s/e.len*(e.p.length-1)));while(i>0&&e.L[i]>s)i--;while(i<e.p.length-2&&e.L[i+1]<s)i++;const a=e.p[i],b=e.p[i+1],l=e.L[i+1]-e.L[i]||1,t=(s-e.L[i])/l;o.x=a[0]+(b[0]-a[0])*t;o.z=a[1]+(b[1]-a[1])*t;
 // แทนเจนต์แบบนุ่ม
 const p=e.p,q=Math.max(0,i-1),r=Math.min(p.length-1,i+2);const ax=b[0]-p[q][0],az=b[1]-p[q][1],bx=p[r][0]-a[0],bz=p[r][1]-a[1],la=Math.hypot(ax,az)||1,lb=Math.hypot(bx,bz)||1;let tx=ax/la*(1-t)+bx/lb*t,tz=az/la*(1-t)+bz/lb*t;const k=Math.hypot(tx,tz)||1;o.tx=tx/k;o.tz=tz/k;return o}
// ทิศออกจากแยก
const outDir=(e,n)=>{const q=at(e,e.a==n.i?14:e.len-14),dx=q.x-n.x,dz=q.z-n.z;return Math.atan2(dx,dz)};
for(const n of nodes){n.ang=n.e.map(e=>outDir(e,n));let r=n.e.length>1?5:0;for(let i=0;i<n.e.length;i++)for(let j=i+1;j<n.e.length;j++){let d=Math.abs(n.ang[i]-n.ang[j])%6.28319;if(d>Math.PI)d=6.28319-d;const q=((n.e[i].k.hw+n.e[j].k.hw)/2+4)/Math.max(.14,Math.tan(d/2));r=Math.max(r,Math.min(44,q))}n.r=r;
 n.major=n.e.some(e=>e.c=='trunk'||e.c=='pri');n.light=n.e.length>=3&&(n.major||n.e.length>=4)}
for(const e of edges){e.ta=Math.min(nodes[e.a].r,e.len*.42);e.tb=Math.min(nodes[e.b].r,e.len*.42)}
// ค้นถนนใกล้สุด
const H=new Map(),HC=50,hk=(x,z)=>Math.floor(x/HC)*10007+Math.floor(z/HC);
for(const e of edges)for(let i=0;i<e.p.length-1;i++){const a=e.p[i],b=e.p[i+1],s=new Set;for(const t of[0,.5,1])s.add(hk(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t));for(const k of s)(H.get(k)||H.set(k,[]).get(k)).push([e,i])}
export function nearest(x,z,R=1,flt){let best=null,bd=1e9;for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){const L=H.get(hk(x+i*HC,z+j*HC));if(!L)continue;for(const[e,q]of L){if(flt&&!flt(e))continue;const a=e.p[q],b=e.p[q+1],vx=b[0]-a[0],vz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz||1))),dx=x-a[0]-vx*t,dz=z-a[1]-vz*t,d=Math.hypot(dx,dz);if(d-e.k.hw<bd){bd=d-e.k.hw;best={e,d,s:e.L[q]+Math.hypot(vx,vz)*t,x:a[0]+vx*t,z:a[1]+vz*t}}}}return best}
const land=[...MAP.coast,[4200,-3600],[4200,3900]];
export function onLand(x,z){let c=false;for(let i=0,j=land.length-1;i<land.length;j=i++){const a=land[i],b=land[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
// เขาสามมุข
const loop=edges.filter(e=>e.n=='เขาสามมุข'),khao=[];{const e=loop[0];khao.push(...e.p);const o=edges.find(q=>(q.a==e.a&&q.b==e.b||q.a==e.b&&q.b==e.a)&&q!=e);if(o){const same=o.a==e.b;khao.push(...(same?o.p:[...o.p].reverse()))}}
const inPoly=(x,z,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const kb=khao.reduce((m,[x,z])=>[Math.min(m[0],x),Math.max(m[1],x),Math.min(m[2],z),Math.max(m[3],z)],[1e9,-1e9,1e9,-1e9]);
export function hillH(x,z){if(x<kb[0]||x>kb[1]||z<kb[2]||z>kb[3]||!inPoly(x,z,khao))return 0;let d=1e9;for(const p of khao)d=Math.min(d,Math.hypot(x-p[0],z-p[1]));d=Math.max(0,d-12);const t=Math.min(1,d/95);return t*t*(3-2*t)*58+(d>2?(Math.sin(x*.09)*Math.cos(z*.075)+Math.sin(x*.21+z*.17)*.5)*Math.min(3,d*.1):0)}
export const blocks=[];// สิ่งกีดขวาง OBB {x,z,c,s,hx,hz}
const BG=new Map(),bk=(x,z)=>Math.floor(x/60)*10007+Math.floor(z/60);
export function addBlock(x,z,rot,hx,hz){const b={x,z,c:Math.cos(rot),s:Math.sin(rot),hx,hz};const r=Math.hypot(hx,hz);const S=new Set;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)S.add(bk(x+i*r,z+j*r));for(const k of S)(BG.get(k)||BG.set(k,[]).get(k)).push(b);blocks.push(b)}
export const blocksNear=(x,z)=>BG.get(bk(x,z))||[];

export function buildWorld(scene,Q){
 const W={mats:{},night:[],upd:[]},std=o=>new T.MeshStandardMaterial(o),add=(g,m,o={})=>{const q=new T.Mesh(g,m);q.receiveShadow=o.rs??true;q.castShadow=!!o.cs;if(o.ro!=null)q.renderOrder=o.ro;scene.add(q);return q};
 const geo=(P,U,I)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
 const chunks=(L,m,o)=>{const C=new Map;for(const g of L){g.computeBoundingBox();const b=g.boundingBox,k=Math.floor((b.min.x+b.max.x)/700)+'|'+Math.floor((b.min.z+b.max.z)/700);(C.get(k)||C.set(k,[]).get(k)).push(g)}for(const g of C.values())add(mergeGeometries(g),m,o)};
 const po=k=>({polygonOffset:true,polygonOffsetFactor:-k,polygonOffsetUnits:-k*2});
 // ---------- พื้นดิน + ทะเล
 const mg=std({map:X.ground(),roughness:1}),ms=std({map:X.sand(),roughness:1}),mr=std({map:X.rock(),roughness:1});
 {const v=land.map(p=>new T.Vector2(p[0],p[1])),f=T.ShapeUtils.triangulateShape(v,[]),P=[],U=[],I=[];land.forEach(p=>{P.push(p[0],-.04,p[1]);U.push(p[0]/26,p[1]/26)});f.forEach(t=>{const[a,b,c]=t,k=(land[b][0]-land[a][0])*(land[c][1]-land[a][1])-(land[b][1]-land[a][1])*(land[c][0]-land[a][0]);k>0?I.push(a,c,b):I.push(a,b,c)});add(geo(P,U,I),mg)}
 // ชายฝั่ง: ช่วงแรก beachN จุดเป็นหาดทราย
 const coast=MAP.coast,CN=coast.length,bn=MAP.beachN;
 const nrm=i=>{const a=coast[Math.max(0,i-1)],b=coast[Math.min(CN-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;if(onLand(coast[i][0]+nx*9,coast[i][1]+nz*9)){nx=-nx;nz=-nz}return[nx,nz]};
 const skirt=(i0,i1,prof,mat,uv,ins=0)=>{const P=[],U=[],I=[];let d=0;const m=prof.length;for(let i=i0;i<=i1;i++){const[nx,nz]=nrm(i);if(i>i0)d+=Math.hypot(coast[i][0]-coast[i-1][0],coast[i][1]-coast[i-1][1]);prof.forEach(([o,y])=>{P.push(coast[i][0]+nx*o,y,coast[i][1]+nz*o);U.push(d/uv,o/uv)});if(i>i0){const a=(i-i0-1)*m,b=(i-i0)*m;for(let k=0;k<m-1;k++)I.push(a+k,a+k+1,b+k,b+k,a+k+1,b+k+1)}}for(let i=0;i<I.length;i+=3){const[a,b,c]=[I[i],I[i+1],I[i+2]].map(j=>j*3);if((P[b+2]-P[a+2])*(P[c]-P[a])-(P[b]-P[a])*(P[c+2]-P[a+2])<0){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}}return add(geo(P,U,I),mat)};
 skirt(0,bn,[[-40,-.01],[1,0],[12,-.3],[30,-1.5],[60,-3.2]],ms,11);skirt(bn,CN-1,[[-7,.03],[-1,.3],[4,-.4],[9,-1.9],[16,-4]],mr,7);
 const wn=X.waterNormal();wn.repeat.set(620,620);const mw=std({color:'#1f6f78',roughness:.1,metalness:.12,normalMap:wn,normalScale:new T.Vector2(.55,.55),transparent:true,opacity:.93});W.mats.water=mw;
 const sea=add(new T.PlaneGeometry(11000,11000).rotateX(-Math.PI/2),mw);sea.position.set(-300,-1,300);
 const fm=new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.5,depthWrite:false,map:X.tex(X.cv(256,64,g=>{const r=X.rng(4);for(let i=0;i<700;i++){const y=r();g.fillStyle=`rgba(255,255,255,${.5*(1-Math.abs(y-.5)*2)})`;g.beginPath();g.ellipse(r()*256,y*64,3+r()*9,1+r()*2.5,0,0,7);g.fill()}}),{rep:1})});
 const foam=[];for(const[o,y]of[[17,-.86],[27,-.93],[41,-.95]]){const P=[],U=[],I=[];let d=0;for(let i=0;i<=bn;i++){const[nx,nz]=nrm(i);if(i)d+=Math.hypot(coast[i][0]-coast[i-1][0],coast[i][1]-coast[i-1][1]);P.push(coast[i][0]+nx*(o-2.6),y,coast[i][1]+nz*(o-2.6),coast[i][0]+nx*(o+2.6),y,coast[i][1]+nz*(o+2.6));U.push(d/16,0,d/16,1);if(i){const a=i*2-2;I.push(a,a+1,a+2,a+2,a+1,a+3)}}const m=add(geo(P,U,I),fm.clone(),{rs:false,ro:2});m.material.side=2;foam.push(m)}
 W.upd.push((dt,t)=>{wn.offset.set(t*.012,t*.019);foam.forEach((f,i)=>{const q=Math.sin(t*.5+i*2);f.position.set(q*1.6,0,-q*1.1);f.material.opacity=W.foam*(.55+.45*Math.cos(t*.5+i*2))})});W.foam=.6;
 // ---------- ถนน
 const wet=[];W.wet=wet;const ma=std({map:X.plainRoad(),roughness:.93,...po(2)}),mp=std({map:X.paver(),roughness:.95}),mk=std({map:X.kerb(),roughness:.9,side:2});wet.push(ma,mp);
 const ribbon=(out,e,s0,s1,o0,o1,y0,y1,vs,u0=0,u1=1)=>{const n=Math.max(1,Math.round((s1-s0)/7)),b=out.P.length/3,q={};for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;at(e,s,q);const lx=q.tz,lz=-q.tx;out.P.push(q.x+lx*o0,y0,q.z+lz*o0,q.x+lx*o1,y1,q.z+lz*o1);out.U.push(u0,s/vs,u1,s/vs);if(i){const a=b+i*2-2;out.I.push(a,a+2,a+1,a+1,a+2,a+3)}}};
 const B=()=>({P:[],U:[],I:[]}),up=o=>{const g=geo(o.P,o.U,o.I),n=g.attributes.normal;let s=0;for(let i=0;i<n.count;i+=7)s+=n.getY(i);if(s<0){const I=g.index;for(let i=0;i<I.count;i+=3){const t=I.getX(i);I.setX(i,I.getX(i+1));I.setX(i+1,t)}g.computeVertexNormals()}return g};
 const sw=B(),kb2=B(),grass=B();
 for(const c in CLS){const k=CLS[c],o=B();for(const e of edges)if(e.c==c)ribbon(o,e,e.ta,e.len-e.tb,k.hw,-k.hw,.06,.06,12);const m=std({map:X.roadTex(k.hw,k.lanes,k.med),roughness:.9,...po(1)});wet.push(m);add(up(o),m)}
 const rail=[],wallM=[];
 for(const e of edges){const k=e.k,s0=e.ta,s1=e.len-e.tb;e.over=false;let run=null;const q={};
  for(const sd of[1,-1]){ribbon(sw,e,s0,s1,sd*(k.hw+.22),sd*(k.hw+SW),.2,.2,5,0,.7);ribbon(sw,e,s0,s1,sd*(k.hw+SW),sd*(k.hw+SW+.01),.2,-.5,5,0,.1);
   const d=Math.min(22,(s1-s0)/3);const K=(a,b,v0,v1)=>{if(b-a<1)return;const n=Math.max(1,Math.round((b-a)/7)),bb=kb2.P.length/3;for(let i=0;i<=n;i++){const s=a+(b-a)*i/n;at(e,s,q);const lx=q.tz*sd,lz=-q.tx*sd;kb2.P.push(q.x+lx*k.hw,.04,q.z+lz*k.hw,q.x+lx*k.hw,.21,q.z+lz*k.hw,q.x+lx*(k.hw+.24),.21,q.z+lz*(k.hw+.24));const u=s/3;kb2.U.push(u,v0,u,(v0+v1)/2,u,v1);if(i){const j=bb+i*3-3;kb2.I.push(j,j+3,j+1,j+1,j+3,j+4,j+1,j+4,j+2,j+2,j+4,j+5)}}};
   K(s0,s0+d,.55,.95);K(s0+d,s1-d,.05,.45);K(s1-d,s1,.55,.95)}
  if(k.med){ribbon(grass,e,s0+3,s1-3,k.med,-k.med,.26,.26,6);for(const sd of[1,-1]){const n=Math.round((s1-s0-6)/7);const b=kb2.P.length/3;for(let i=0;i<=n;i++){const s=s0+3+(s1-s0-6)*i/n;at(e,s,q);const lx=q.tz*sd,lz=-q.tx*sd;kb2.P.push(q.x+lx*(k.med+.02),.04,q.z+lz*(k.med+.02),q.x+lx*(k.med+.02),.28,q.z+lz*(k.med+.02));kb2.U.push(s/3,.05,s/3,.45);if(i){const a=b+i*2-2;kb2.I.push(a,a+2,a+1,a+1,a+2,a+3)}}}}
  // สะพานเหนือน้ำ
  for(let s=0;s<e.len;s+=6){at(e,s,q);const w=!onLand(q.x,q.z);if(w){e.over=true;const r=Math.atan2(q.tx,q.tz);for(const sd of[1,-1]){const o=k.hw+SW-.15,x=q.x+q.tz*sd*o,z=q.z-q.tx*sd*o;if(s<s0||s>s1)continue;const g=box(.22,.85,.3,0,.6,0,'#e6e3da');const h=box(.16,.2,6.25,0,1.02,3,'#f0ede4'),h2=box(.1,.1,6.25,0,.62,3,'#d9d5cb');for(const u of[g,h,h2]){u.rotateY(r);u.translate(x,0,z);rail.push(u)}}if(s%24==0){const c=box(k.hw*2+5,.9,2,0,-.75,0,'#b6b1a6');c.rotateY(r);c.translate(q.x,0,q.z);rail.push(c);for(const sd of[-.6,.6]){const p=cyl(.8,.8,7,0,-4,0,'#a39e93');p.translate(q.x+q.tz*k.hw*sd,0,q.z-q.tx*k.hw*sd);rail.push(p)}}}}
 }
 // ทางแยก
 const jr=B(),jz=B(),q={};const zeb=B();
 for(const n of nodes){if(n.e.length<2)continue;const C=[];n.e.forEach((e,i)=>{const A=e.a==n.i,s=A?e.ta:e.len-e.tb;at(e,s,q);const sg=A?1:-1,tx=q.tx*sg,tz=q.tz*sg,lx=tz,lz=-tx;const k=e.k.hw;C.push({a:n.ang[i],L:[q.x+lx*k,q.z+lz*k],R:[q.x-lx*k,q.z-lz*k],LO:[q.x+lx*(k+SW),q.z+lz*(k+SW)],RO:[q.x-lx*(k+SW),q.z-lz*(k+SW)],tx,tz,x:q.x,z:q.z,k,e})});C.sort((a,b)=>a.a-b.a);n.app=C;
  // มุมเพิ่มขึ้น = หมุนไปทางซ้าย (L) ของทิศออก
  const pts=[];C.forEach(c=>pts.push(c.R,c.L));const b=jr.P.length/3;jr.P.push(n.x,.06,n.z);jr.U.push(n.x/8,n.z/8);pts.forEach(p=>{jr.P.push(p[0],.06,p[1]);jr.U.push(p[0]/8,p[1]/8)});for(let i=0;i<pts.length;i++)jr.I.push(b,b+1+i,b+1+(i+1)%pts.length);
  C.forEach((c,i)=>{const d=C[(i+1)%C.length],b=jz.P.length/3;for(const p of[c.L,c.LO,d.RO,d.R]){jz.P.push(p[0],.2,p[1]);jz.U.push(p[0]/5,p[1]/5)}jz.I.push(b,b+1,b+2,b,b+2,b+3);
   if(n.light&&c.k>5.5){const b=zeb.P.length/3,K=c.k-.5;for(const[o,v]of[[1,1],[5,0]])for(const s of[1,-1]){zeb.P.push(c.x+c.tx*o+c.tz*s*K,.075,c.z+c.tz*o-c.tx*s*K);zeb.U.push(s>0?0:1,v)}zeb.I.push(b,b+2,b+1,b+1,b+2,b+3)}})}
 const fix=o=>{for(let i=0;i<o.I.length;i+=3){const[a,b,c]=[o.I[i],o.I[i+1],o.I[i+2]].map(j=>j*3),P=o.P;if((P[b+2]-P[a+2])*(P[c]-P[a])-(P[b]-P[a])*(P[c+2]-P[a+2])<0){const t=o.I[i+1];o.I[i+1]=o.I[i+2];o.I[i+2]=t}}return o};
 add(geo(...Object.values(fix(jr))),ma);add(mergeGeometries([up(sw),geo(...Object.values(fix(jz)))]),mp);add(up(kb2),mk);add(up(grass),mg);
 const mz=new T.MeshStandardMaterial({map:X.zebra(),transparent:true,roughness:.8,...po(4)});add(geo(...Object.values(fix(zeb))),mz,{ro:1});
 if(rail.length)chunks(rail,std({vertexColors:true,roughness:.85}),{cs:1});
 // ---------- เขา
 {const nx=46,nz=90,P=[],C=[],I=[],r=X.rng(6),U=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=kb[0]+(kb[1]-kb[0])*i/nx,z=kb[2]+(kb[3]-kb[2])*j/nz,h=hillH(x,z);P.push(x,h>0?h:-1.5,z);U.push(x/14,z/14);const k=.62+r()*.25,rk=Math.sin(x*.05+z*.08)>.72&&h>6;C.push(...(rk?[k*1.05,k*1.0,k*.92]:[k*.62,k*.82,k*.42]))}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}const g=geo(P,U,I);g.setAttribute('color',new T.Float32BufferAttribute(C,3));add(g,std({vertexColors:true,map:mg.map,roughness:1}),{cs:1})}

 // ---------- ชนิดวัตถุแบบอินสแตนซ์ ------------
 const M=new T.Matrix4,V=new T.Vector3,Qn=new T.Quaternion,Sc=new T.Vector3,E=new T.Euler,Col=new T.Color;
 const types={};
 const type=(id,parts,cap,o={})=>{types[id]={cap,items:[],R:o.R??420,ms:parts.map(([g,m,cs=true])=>{const q=new T.InstancedMesh(g,m,cap);q.frustumCulled=false;q.castShadow=cs&&!o.ns;q.receiveShadow=!o.nr;q.count=0;q.nr=0;q.onBeforeShadow=()=>{q.ct=q.count;q.count=q.nr};q.onAfterShadow=()=>{q.count=q.ct};if(o.tint!==false)q.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3);if(o.ro)q.renderOrder=o.ro;scene.add(q);return q})}};
 const put=(id,x,y,z,ry,sx=1,sy=1,sz=1,col='#fff')=>{M.compose(V.set(x,y,z),Qn.setFromEuler(E.set(0,ry,0)),Sc.set(sx,sy,sz));Col.set(col);types[id].items.push({x,z,m:M.toArray(),c:[Col.r,Col.g,Col.b]})};
 W.types=types;
 const uvb=(w,h,d,x,y,z,F)=>{const g=new T.BoxGeometry(w,h,d).toNonIndexed();g.translate(x,y,z);const u=g.attributes.uv;for(let f=0;f<6;f++){const[a,b,c,e]=F[f]||F.all;for(let i=f*6;i<f*6+6;i++)u.setXY(i,a+(c-a)*u.getX(i),b+(e-b)*u.getY(i))}return g};
 const nm=t=>{const m=std({map:t.map,emissiveMap:t.emissiveMap,emissive:'#fff',emissiveIntensity:0,roughness:.88});W.night.push(m);return m};
 // ตึกแถว 4.4 x 13 x 14
 const wl=[340/512,1-690/1024,1,1],fc=[0,0,330/512,1],pc=i=>{const u=(340+(i%4)*43+20)/512,v=1-(720+(i>>2)*150+70)/1024;return{all:[u,v,u+.001,v+.001]}};
 for(let v=0;v<6;v++){const g=[uvb(4.4,14,13,0,7,0,{all:wl,4:fc})];g.push(uvb(4.3,.1,1.7,0,3.35,7.2,pc(v%2?0:1)),uvb(4.4,.16,.9,0,7.05,6.9,pc(7)),uvb(4.4,.16,.9,0,10.4,6.9,pc(7)),uvb(4.5,.5,.3,0,14.2,6.5,pc(7)),uvb(4.5,.5,.3,0,14.2,-6.4,pc(7)));
  for(const[x,y]of v%2?[[1.5,7.5],[-1.4,10.9]]:[[-1.5,7.5],[1.2,4.4]])g.push(uvb(.85,.6,.36,x,y,6.98,pc(2)),uvb(.5,.45,.02,x-.08,y,7.17,pc(4)));
  if(v%3!=1){g.push(uvb(.9,2.1,.16,1.75,5.3,7.5,pc([0,1,5][v%3]==5?5:v%2)))}
  if(v%2==0)g.push(uvb(2.6,2.4,3.4,.6,15.2,-3,{all:wl}));const tk=new T.CylinderGeometry(.62,.62,1.5,10).toNonIndexed();tk.translate(-1.1,15.1,1.5);const u=tk.attributes.uv,pp=pc(3).all;for(let i=0;i<u.count;i++)u.setXY(i,pp[0],pp[1]);g.push(tk);
  type('shop'+v,[[mergeGeometries(g),nm(X.shop(v))]],190)}
 for(let v=0;v<2;v++){const g=[uvb(18,26,13,0,13,0,{all:[0,0,1.2,2],0:[0,0,.9,2],1:[0,0,.9,2],4:[0,0,1.25,2],5:[0,0,1.25,2],2:[0,.99,.01,1],3:[0,.99,.01,1]}),uvb(6,3,5,2,27.5,0,{all:[.9,.97,.92,.99]}),uvb(18.5,.6,2.4,0,3.6,7.2,{all:[.9,.97,.92,.99]})];type('tower'+v,[[mergeGeometries(g),nm(X.tower(v))]],80,{R:620})}
 for(let v=0;v<3;v++){const g=[uvb(15,5.4,12,0,2.7,0,{all:[.1,.05,.9,.45],4:[0,.5,1,1]}),uvb(15.4,1.5,.3,0,4.9,6.3,{all:[.1,.05,.12,.07],4:[0,.77,1,.93]}),uvb(15.4,.2,3,0,3.95,7.4,{all:[.1,.1,.12,.12]})];type('mart'+v,[[mergeGeometries(g),nm(X.mart(v))]],30)}
 for(let v=0;v<2;v++){const g=[uvb(9,3.6,8,0,1.8,0,{all:[0,0,.5,1],2:[.02,.9,.03,.92],3:[.02,.9,.03,.92]})];for(const s of[-1,1]){const p=new T.PlaneGeometry(10.4,5.3).toNonIndexed();p.rotateX(-Math.PI/2+s*.5);p.translate(0,4.6,s*2.25);const u=p.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.5+u.getX(i)*.5,u.getY(i));g.push(p)}
  const t=new T.BufferGeometry;const e=4.5;t.setAttribute('position',new T.Float32BufferAttribute([e,3.5,4,e,3.5,-4,e,5.8,0,-e,3.5,-4,-e,3.5,4,-e,5.8,0],3));t.setAttribute('uv',new T.Float32BufferAttribute([.02,.9,.04,.9,.03,.95,.02,.9,.04,.9,.03,.95],2));t.computeVertexNormals();g.push(t,uvb(5,.15,2.4,0,2.9,5,{all:[.52,.5,.9,.6]}));const m=nm(X.house(v));m.side=2;type('house'+v,[[mergeGeometries(g),m]],170)}
 // ต้นไม้
 const lt=new T.MeshStandardMaterial({map:X.leaves(),alphaTest:.45,side:2,roughness:1}),bark=std({vertexColors:true,roughness:1});
 const crown=(n,R,cy,sz,seed,fl=.75)=>{const r=X.rng(seed),L=[];for(let i=0;i<n;i++){const a=r()*6.28,b=Math.acos(1-2*r()*.92),d=R*(.55+r()*.45),x=Math.sin(b)*Math.cos(a)*d,y=Math.cos(b)*d*fl,z=Math.sin(b)*Math.sin(a)*d;const p=new T.PlaneGeometry(sz,sz);p.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(r()*3,r()*3,r()*3)));p.translate(x,y+cy,z);const N=p.attributes.normal,v=new T.Vector3(x,y*1.3+R*.35,z).normalize();for(let j=0;j<4;j++)N.setXYZ(j,v.x,v.y,v.z);L.push(p)}return mergeGeometries(L)};
 type('tree',[[crown(Q.low?16:26,2.5,4.6,2.7,9),lt],[mergeGeometries([cyl(.13,.24,3.6,0,1.8,0,'#6b5947'),cyl(.06,.1,2,.5,3.7,.1,'#6b5947',0,-.6),cyl(.06,.1,2,-.45,3.8,-.2,'#6b5947',.2,.6)]),bark]],420,{R:300});
 type('bush',[[crown(7,.75,.5,1.15,19,.6),lt]],420,{R:150,ns:1});
 {const fr=[],ft=new T.MeshStandardMaterial({map:X.frond(),alphaTest:.35,side:2,roughness:.9});for(let i=0;i<11;i++){const p=new T.PlaneGeometry(3.7,1.15,5,1);p.rotateX(-Math.PI/2);p.translate(1.85,0,0);const q=p.attributes.position,dr=.5+(i%3)*.42;for(let j=0;j<q.count;j++){const x=q.getX(j)/3.7;q.setY(j,x*(1.35-dr)-x*x*(1.5+dr*.9)-Math.abs(q.getZ(j))*.35)}p.rotateY(i*2.4);p.translate(.55,7.5,0);const N=p.attributes.normal;for(let j=0;j<N.count;j++)N.setXYZ(j,0,1,0);fr.push(p)}const tr=[];for(let i=0;i<5;i++){const t=i/5;tr.push(cyl(.13-.012*i,.15-.012*i,1.6,.55*(t+.1)*(t+.1)*.9,.75+i*1.5,0,i%2?'#8d7e69':'#9a8b75',0,-.11*t,8))}for(let i=0;i<4;i++)tr.push(ball(.16,.55+Math.cos(i*1.6)*.25,7.15,Math.sin(i*1.6)*.25,'#7c8a35',1,1.2,1,7));type('palm',[[mergeGeometries(fr),ft],[mergeGeometries(tr),bark]],240,{R:330})}
 // เฟอร์นิเจอร์ถนน
 const vc=std({vertexColors:true,roughness:.7,metalness:.1}),gm=new T.MeshBasicMaterial({color:'#ffe3a8',toneMapped:false});W.lampM=gm;
 type('lamp',[[mergeGeometries([cyl(.07,.12,8.4,0,4.2,0,'#a6abad',0,0,8),cyl(.05,.05,2.3,0,8.5,1.05,'#a6abad',1.35,0,6),box(.3,.14,.75,0,8.73,2.3,'#8f9597')]),vc],[new T.BoxGeometry(.24,.05,.6).translate(0,8.64,2.3),gm,false]],150,{R:320,tint:false});
 type('lamp2',[[mergeGeometries([cyl(.09,.15,9.6,0,4.8,0,'#a6abad',0,0,8),...[-1,1].flatMap(s=>[cyl(.05,.05,3.4,s*1.6,9.8,0,'#a6abad',0,-s*1.4,6),box(.8,.14,.3,s*3.4,10.06,0,'#8f9597')])]),vc],[mergeGeometries([-1,1].map(s=>new T.BoxGeometry(.64,.05,.24).translate(s*3.4,9.97,0))),gm,false]],70,{R:380,tint:false});
 const gt=X.glow(),gl=new T.MeshBasicMaterial({map:gt,color:'#ffb866',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:true,...po(6)});W.pool=gl;
 type('pool',[[new T.PlaneGeometry(17,17).rotateX(-Math.PI/2),gl,false]],220,{R:300,ns:1,nr:1,ro:3,tint:false});
 type('pole',[[mergeGeometries([box(.26,9.4,.26,0,4.7,0,'#a39f96'),box(1.9,.13,.13,0,8.9,0,'#8a867d'),box(1.5,.13,.13,0,7.7,0,'#8a867d'),...[-.85,-.3,.3,.85].map(x=>cyl(.05,.07,.24,x,9.08,0,'#6b4233',0,0,6))]),vc]],130,{R:280,tint:false});
 type('xfmr',[[mergeGeometries([cyl(.34,.34,.95,.5,6.9,0,'#8f9492'),box(.5,.7,.3,-.35,5.2,0,'#c9c6bd')]),vc]],30,{R:220,tint:false});
 {const um=[],c=new T.ConeGeometry(1.7,.62,10,1,true);um.push(paintGeo(c.translate(0,2.35,0),'#fff'));const fr=[cyl(.03,.03,2.5,0,1.15,0,'#d9d9d5',0,0,6),cyl(.34,.34,.04,0,.55,0,'#eee8da',0,0,10)];for(const s of[-1,1])fr.push(box(.55,.04,.62,s*.95,.36,.25,'#3e7cab',-.18),box(.55,.04,.75,s*.95,.68,-.3,'#3e7cab',1.0),box(.04,.34,.9,s*.95+.27,.2,0,'#b99463',0),box(.04,.34,.9,s*.95-.27,.2,0,'#b99463',0));const v2=std({vertexColors:true,side:2,roughness:.8});type('umb',[[mergeGeometries(um),v2],[mergeGeometries(fr),vc]],380,{R:200})}
 type('stall',[[mergeGeometries([box(3,.08,2.6,0,2.5,0,'#fff',.1),box(3,.4,.04,0,2.28,1.3,'#fff')]),vc],[mergeGeometries([...[-1,1].flatMap(s=>[-1,1].map(t=>cyl(.03,.03,2.4,s*1.4,1.2,t*1.15,'#ccc',0,0,6))),box(2.7,.8,1.1,0,.5,.4,'#9a7b52'),...Array.from({length:14},(_,i)=>cyl(.05,.05,.55,-1.15+i*.177,1.2,.6,i%3?'#8a7a45':'#a58e57',.5,0,6)),...[0,1,2,3].map(i=>box(.5,.16,.4,-.95+i*.63,.98,.15,['#e9dcb9','#7b4a78','#dfe3c8','#c94b32'][i]))]),vc]],80,{R:200});
 {const c='#8b7355',f='#d3a58d';type('monkey',[[mergeGeometries([ball(.17,0,.24,0,c,1,1.3,.95),ball(.125,0,.55,.05,c),ball(.085,0,.53,.14,f,1,.9,.7),ball(.045,.12,.58,.04,f),ball(.045,-.12,.58,.04,f),ball(.07,.13,.1,.14,c,.8,.7,1.9),ball(.07,-.13,.1,.14,c,.8,.7,1.9),cyl(.03,.035,.34,.15,.3,.14,c,.6,0,6),cyl(.03,.035,.34,-.15,.3,.14,c,.6,0,6),cyl(.018,.025,.5,0,.14,-.34,c,1.2,0,6)]),vc]],70,{R:160})}
 const kinds=['sedan','pickup','songthaew','moto','bus','sport','ambulance'];for(const k of kinds){const g=KIND[k];type('pk_'+k,[[g.paint,new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.25})],[npcRest(g),restMat]],k=='moto'?60:40,{R:220})}

 // ---------- วางตึก ----------
 const rnd=X.rng(2569),PO=MAP.poi,pick=a=>a[rnd()*a.length|0];
 const keep=[];W.keep=keep;const D=(x,z,p)=>Math.hypot(x-p[0],z-p[1]);
 const side=(poi,dist,flt)=>{const n=nearest(poi[0],poi[1],4,flt);at(n.e,n.s,q);let lx=q.tz,lz=-q.tx;const s=Math.sign((poi[0]-q.x)*lx+(poi[1]-q.z)*lz)||1;lx*=s;lz*=s;const o=n.e.k.hw+SW+dist;return{x:q.x+lx*o,z:q.z+lz*o,rot:Math.atan2(-lx,-lz),n,lx,lz,tx:q.tx,tz:q.tz,ex:q.x,ez:q.z}};
 const LM={hosp:side(PO.hospital,46,e=>e.c=='trunk'),buu:side(PO.buu,10,e=>e.n=='ถนนลงหาดบางแสน'),gov:side(PO.gov,34,e=>e.c=='loc'),mon:side(PO.nongmon,4,e=>e.c=='trunk')};W.LM=LM;
 keep.push([LM.hosp.x,LM.hosp.z,58],[LM.buu.x,LM.buu.z,30],[LM.gov.x,LM.gov.z,40]);
 const angE=edges.find(e=>e.n=='ถนนอ่างศิลา'&&e.len>900)||edges.find(e=>e.n=='ถนนอ่างศิลา');{at(angE,angE.len*.62,q);const best=[1,-1].map(s=>[q.x+q.tz*s*40,q.z-q.tx*s*40,s]).sort((a,b)=>onLand(b[0]+b[2]*q.tz*40,b[1]-b[2]*q.tx*40)-onLand(a[0]+a[2]*q.tz*40,a[1]-a[2]*q.tx*40))[0];LM.naja={x:best[0],z:best[1],rot:Math.atan2(-q.tz*best[2],q.tx*best[2]),e:angE,s:angE.len*.62};keep.push([best[0],best[1],34])}
 const city=(x,z)=>x>1150&&z<-1300,beachE=edges.filter(e=>e.c=='beach');
 const free=(x,z,r)=>{if(!onLand(x,z))return false;for(const k of keep)if(Math.hypot(x-k[0],z-k[1])<k[2]+r)return false;return hillH(x,z)==0};
 const used=new Map,uk=(x,z)=>Math.floor(x/24)*10007+Math.floor(z/24);
 const clash=(x,z,r,id)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const u of used.get(uk(x+i*24,z+j*24))||[])if(u[3]!=id&&Math.hypot(x-u[0],z-u[1])<r+u[2])return true;return false};
 const corners=(x,z,rot,hx,hz)=>{const c=Math.cos(rot),s=Math.sin(rot);return[[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1]].map(([a,b])=>[x+a*hx*c+b*hz*s,z-a*hx*s+b*hz*c])};
 const okB=(x,z,rot,hx,hz,id)=>{for(const[a,b]of corners(x,z,rot,hx+.3,hz)){if(!onLand(a,b)||hillH(a,b)>0)return false;const n=nearest(a,b);if(n&&n.d<n.e.k.hw+SW-.1)return false}for(const k of keep)if(Math.hypot(x-k[0],z-k[1])<k[2]+Math.max(hx,hz))return false;return!clash(x,z,Math.max(hx,hz)*.95,id)};
 const reg=(x,z,rot,hx,hz,id)=>{const k=uk(x,z);(used.get(k)||used.set(k,[]).get(k)).push([x,z,Math.min(hx,hz)*1.05,id]);addBlock(x,z,rot,hx,hz)};
 const TR=['#6f9a3c','#5f8c38','#7fa64a','#4f7d35','#88a851'],TF=['#e08bb5','#e9c02f','#c25a8c'],NC=['#f2f1ec','#c9cdd1','#23262a','#8f969c','#a92a26','#2c5f8f','#d9b64a','#5b6c52','#e8e0cc'];
 for(const e of edges){const k=e.k;for(const sd of[1,-1]){const id=e.i*2+(sd>0);let s=e.ta+5,run=0,vv=0;const sea=e.c=='beach';
  while(s<e.len-e.tb-5){at(e,s,q);const lx=q.tz*sd,lz=-q.tx*sd,x0=q.x,z0=q.z;const pro=d=>[x0+lx*d,z0+lz*d];
   if(sea&&!onLand(...pro(90))){s+=12;continue} // ฝั่งทะเล จัดแยก
   if(!onLand(...pro(k.hw+SW+6))){s+=10;continue}
   const c=city(x0,z0),f=s/e.len;let ty;const u=rnd();
   if(run>0){ty='s';run--}else if(c)ty=u<.72?'S':u<.8?'t':u<.87?'m':'g';else if(sea)ty=u<.42?'S':u<.7?'t':u<.88?'m':'g';else if(e.c=='trunk')ty=u<.45?'S':u<.55?'t':u<.72?'m':u<.8?'h':'g';else if(e.c=='pri')ty=u<.5?'S':u<.6?'m':u<.68?'t':u<.82?'h':'g';else ty=u<.24?'S':u<.3?'m':u<.35?'t':u<.66?'h':'g';
   if(ty=='S'){run=3+rnd()*6|0;vv=rnd()*6|0;ty='s'}
   const face=Math.atan2(-lx,-lz);let w=4.4,dd=13,set=.1;
   if(ty=='s'){w=4.4;dd=13}else if(ty=='t'){w=20;dd=13;set=5}else if(ty=='m'){w=17;dd=12;set=7}else if(ty=='h'){w=13;dd=8;set=4+rnd()*3}else{w=9+rnd()*9}
   at(e,s+w/2,q);const Lx=q.tz*sd,Lz=-q.tx*sd,fr=Math.atan2(-Lx,-Lz),o=k.hw+SW+set+dd/2,x=q.x+Lx*o,z=q.z+Lz*o;
   if(ty!='g'&&s+w<e.len-e.tb-2&&okB(x,z,fr,(ty=='s'?4.4:ty=='t'?18:ty=='m'?15:9)/2,dd/2,id)){
    if(ty=='s'){const v=rnd()<.6?vv:(rnd()*6|0),fl=c&&rnd()<.25?1.25:.78+rnd()*.24;put('shop'+v,x,0,z,fr,1.003,fl,1,pick(['#fff','#f3e8d8','#e6eee9','#f6ddcc','#e9e9f0','#fff4dc']));reg(x,z,fr,2.2,6.5,id)}
    else if(ty=='t'){put('tower'+(rnd()*2|0),x,0,z,fr,1,.7+rnd()*(sea?.75:.55),1,pick(['#fff','#f4eadb','#e5edf0']));reg(x,z,fr,9,6.5,id);for(const a of[-7,7])put('palm',x-Lx*9+q.tx*a,0,z-Lz*9+q.tz*a,rnd()*6,.8,.7+rnd()*.3,.8)}
    else if(ty=='m'){put('mart'+(sea?pick([1,2,0]):rnd()*3|0),x,0,z,fr,1,1,1);reg(x,z,fr,7.5,6,id);for(let a=-5;a<=5;a+=3.4)if(rnd()<.55){const kd=pick(['sedan','pickup','sedan','sport']);put('pk_'+kd,x-Lx*9.5+q.tx*a,0,z-Lz*9.5+q.tz*a,fr+(rnd()<.5?Math.PI:0),1,1,1,pick(NC))}}
    else{put('house'+(rnd()*2|0),x,0,z,fr,1,1,1,pick(['#fff','#f6e6d0','#dfe9ea','#efe0e0']));reg(x,z,fr,4.5,4,id);put('tree',x+q.tx*6.5,0,z+q.tz*6.5,rnd()*6,.8,.8,.8,pick(TR))}
   }else{for(let i=0;i<3;i++){const a=k.hw+SW+3+rnd()*26,b=rnd()*w,xx=x0+lx*a+q.tx*b,zz=z0+lz*a+q.tz*b,n=nearest(xx,zz);if(free(xx,zz,1)&&!clash(xx,zz,3,-1)&&n&&n.d>n.e.k.hw+SW+1)put(rnd()<.24?'palm':'tree',xx,0,zz,rnd()*6,.9+rnd()*.6,.9+rnd()*.6,.9+rnd()*.6,rnd()<.1?pick(TF):pick(TR))}}
   s+=w+(ty=='s'?0:2)}
  // ต้นไม้ริมทาง เสาไฟ เสาไฟฟ้า
  const st=e.ta+4,en=e.len-e.tb-4;
  if(!k.med)for(let s=st+(sd>0?0:17);s<en;s+=34){at(e,s,q);const o=k.hw+.9,x=q.x+q.tz*sd*o,z=q.z-q.tx*sd*o;put('lamp',x,.2,z,Math.atan2(-q.tz*sd,q.tx*sd));put('pool',q.x+q.tz*sd*(k.hw-2),.1,q.z-q.tx*sd*(k.hw-2),0)}
  if(!e.over&&sd>0!=(e.c=='beach'))for(let s=st+6;s<en;s+=12){at(e,s,q);if(rnd()<.32){const o=k.hw+2.3;put('tree',q.x+q.tz*sd*o,.2,q.z-q.tx*sd*o,rnd()*6,.62,.75,.62,rnd()<.16?pick(TF):pick(TR))}}
 }
 if(k.med)for(let s=e.ta+10;s<e.len-e.tb-8;s+=38){at(e,s,q);const r=Math.atan2(q.tx,q.tz);put('lamp2',q.x,.2,q.z,r);for(const a of[-1,1])put('pool',q.x+q.tz*a*5,.1,q.z-q.tx*a*5,0,1.2,1,1.2);for(let j=4;j<36;j+=3.2){at(e,s+j,q);if(s+j<e.len-e.tb-5)put('bush',q.x,.2,q.z,rnd()*6,.8,.8,.8,rnd()<.3?'#d873a4':pick(TR))}}
 }
 // ตึกแถวที่สองหลังแนวถนน ให้เมืองดูแน่น
 for(let gx=-2700;gx<3200;gx+=23)for(let gz=-2900;gz<2900;gz+=23){const x=gx+rnd()*9,z=gz+rnd()*9,n=nearest(x,z,2);if(!n)continue;const d=n.d-n.e.k.hw;if(d<30||d>95||!onLand(x,z))continue;const c=city(x,z),u=rnd();at(n.e,n.s,q);const r=Math.atan2(q.x-x,q.z-z),id=-1e6-gx*7919-gz;if(u<(c?.62:.3)){const k=rnd();if(c&&k<.5){const v=rnd()*6|0;for(let i=0;i<3;i++){const a=(i-1)*4.4,xx=x+Math.cos(r)*a,zz=z-Math.sin(r)*a;if(okB(xx,zz,r,2.2,6.5,id)){put('shop'+v,xx,0,zz,r,1.003,.75+rnd()*.3,1,pick(['#fff','#f3e8d8','#e6eee9','#f6ddcc']));reg(xx,zz,r,2.2,6.5,id)}}}else if(k<(c?.66:.1)){if(okB(x,z,r,9,6.5,id)){put('tower'+(rnd()*2|0),x,0,z,r,1,.7+rnd()*.7,1,pick(['#fff','#f4eadb','#e5edf0']));reg(x,z,r,9,6.5,id)}}else if(okB(x,z,r,4.5,4,id)){put('house'+(rnd()*2|0),x,0,z,r,1,1,1,pick(['#fff','#f6e6d0','#dfe9ea']));reg(x,z,r,4.5,4,id)}}else if(u<.85&&free(x,z,2)&&!clash(x,z,4,-1))put(rnd()<.2?'palm':'tree',x,0,z,rnd()*6,1+rnd()*.6,1+rnd()*.6,1+rnd()*.6,pick(TR))}
 // สายไฟ
 {const P=[],w=(a,b,o,h)=>{const lx=a.lx,lz=a.lz,mx=b.lx,mz=b.lz;let p=null;for(let i=0;i<=5;i++){const t=i/5,x=a.x+lx*o+(b.x+mx*o-a.x-lx*o)*t,z=a.z+lz*o+(b.z+mz*o-a.z-lz*o)*t,y=h-4*t*(1-t)*(h>8?.7:1.15);if(p)P.push(...p,x,y,z);p=[x,y,z]}};
 for(const e of edges){if(e.over||e.c=='beach')continue;let pr=null,i=0;const sd=e.i%2?1:-1;for(let s=e.ta+3;s<e.len-e.tb;s+=30){at(e,s,q);const o=e.k.hw+1.5,lx=q.tz*sd,lz=-q.tx*sd,c={x:q.x+lx*o,z:q.z+lz*o,lx,lz};put('pole',c.x,.1,c.z,Math.atan2(q.tx,q.tz));if(i++%5==2)put('xfmr',c.x,.1,c.z,Math.atan2(q.tx,q.tz));if(pr){for(const u of[-.85,-.3,.3,.85])w(pr,c,u,9.2);for(const[u,h]of[[-.6,7.8],[.5,7.75],[.15,6.9],[.2,6.7],[.1,6.5]])w(pr,c,u,h)}pr=c}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:'#1d1f22',transparent:true,opacity:.75}));scene.add(l)}
 // หาดบางแสน
 for(const e of beachE)for(const sd of[1,-1]){at(e,e.len/2,q);if(onLand(q.x+q.tz*sd*90,q.z-q.tx*sd*90))continue;e.seaSide=sd;for(let s=10;s<e.len-6;s+=4.6){at(e,s,q);const P=d=>[q.x+q.tz*sd*d,q.z-q.tx*sd*d],rot=Math.atan2(q.tz*sd,-q.tx*sd);
  if((s/4.6|0)%3==0){const[x,z]=P(12.5+rnd()*5);put('palm',x,0,z,rnd()*6,1,.95+rnd()*.4,1)}
  const grp=Math.floor(s/46);if(s%46<33)for(let r=0;r<3;r++){const[x,z]=P(25+r*4.6);put('umb',x+rnd()*.4,0,z+rnd()*.4,rot,1,1,1,['#d8392f','#2f7fb8','#f0b91f','#2f9a6b','#e2662a'][grp%5])}
  if(rnd()<.14){const[x,z]=P(k0(e)+1.3);put('pk_moto',x-q.tz*sd*1.9,.06,z+q.tx*sd*1.9,rot+1.2,1,1,1,pick(NC))}}}
 function k0(e){return e.k.hw}
 // ลิงเขาสามมุข
 W.monk=[];for(const e of loop)for(let s=30;s<e.len-20;s+=17){at(e,s,q);for(const sd of[1,-1])if(rnd()<.5){const o=e.k.hw+.8+rnd()*1.8;put('monkey',q.x+q.tz*sd*o,.2,q.z-q.tx*sd*o,rnd()*6,1.25,1.25,1.25,pick(['#fff','#e6d6bd','#f4e8d4']))}}
 {const r=X.rng(88);for(let i=0;i<620;i++){const x=kb[0]+r()*(kb[1]-kb[0]),z=kb[2]+r()*(kb[3]-kb[2]),h=hillH(x,z);if(h>1.2){const s=1+r()*.9;put('tree',x,h-.4,z,r()*6,s,s*.9,s,pick(TR))}}}
 // รถจอดข้างทางในเมือง
 for(const e of edges)if(['loc','sec','beach'].includes(e.c)&&!e.over&&e.n!='เขาสามมุข')for(let s=e.ta+20;s<e.len-e.tb-20;s+=14)if(rnd()<(e.c=='beach'?.42:.16)){const sd=rnd()<.5?1:-1;at(e,s,q);const o=e.k.hw-1.02,kd=pick(['sedan','sedan','pickup','pickup','songthaew']);if(e.c!='loc'){const x=q.x+q.tz*sd*o,z=q.z-q.tx*sd*o,rr=Math.atan2(q.tx*sd,q.tz*sd);put('pk_'+kd,x,.06,z,rr,1,1,1,kd=='songthaew'?pick(['#c8281f','#1f5fa8']):pick(NC));addBlock(x,z,rr,.9,2.3)}}

 // ---------- สถานที่สำคัญ ----------
 const place=(o,g)=>{const a=new T.Group;a.position.set(o.x,0,o.z);a.rotation.y=o.rot;a.add(...g);scene.add(a);a.traverse(m=>{if(m.isMesh){m.castShadow=!m.userData.ns;m.receiveShadow=true}});return a};
 const sign=(t,w,h,bg,fg,x,y,z,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:X.textTex(t,Math.min(1024,Math.round(128*w/h*(Array.isArray(t)?1.6:1))),Array.isArray(t)?205:128,bg,fg,o),transparent:!bg,roughness:.6,emissive:'#fff',emissiveIntensity:0}));m.material.emissiveMap=m.material.map;W.night.push(m.material);m.position.set(x,y,z);m.rotation.y=o.ry??0;m.userData.ns=!bg;return m};
 {// รพ.ชลบุรี (ทรงอาคารสมมติ)
  const tm=nm(X.tower(2)),o=LM.hosp,g=[];const bx=(w,h,d,x,y,z)=>new T.Mesh(uvb(w,h,d,x,y+h/2,z,{all:[0,0,w/15,h/14],0:[0,0,d/15,h/14],1:[0,0,d/15,h/14],2:[0,.985,.01,.99],3:[0,.985,.01,.99]}),tm);
  g.push(bx(60,35,15,2,0,-22),bx(22,24.5,26,-26,0,-2),bx(44,10.5,18,12,0,-5));
  g.push(new T.Mesh(mergeGeometries([box(26,.7,11,10,5.2,9,'#f3f3ef'),box(26.2,.28,11.2,10,4.95,9,'#1f8a5d'),...[-1,1].flatMap(s=>[5,13].map(z=>cyl(.35,.35,5,10+s*11.5,2.5,z,'#e3e3de'))),box(60.6,5.6,.5,2,33.6,-14.4,'#f6f6f2'),box(60.8,.5,.7,2,30.9,-14.3,'#1f8a5d'),box(8,3,6,2,36.5,-22,'#e5e3dc'),box(96,.12,30,0,.1,24,'#4d4f52'),box(12,.5,.8,-26,24.9,11,'#1f8a5d'),box(10,.06,22,0,.14,35,'#55575a')]),vc));
  g.push(sign('โรงพยาบาลชลบุรี',38,5.2,null,'#0d6b47',2,33.7,-14.08),sign('ฉุกเฉิน  EMERGENCY',18,1.5,'#c8211c','#fff',10,6.3,14.62),sign(['โรงพยาบาลชลบุรี','CHONBURI HOSPITAL'],11,2.5,'#0f6f4b','#fff',-22,2.2,37.2));
  g.push(new T.Mesh(box(11.6,3.3,.5,-22,1.75,36.9,'#e9e7e0'),vc));const cr=new T.Mesh(mergeGeometries([box(4.2,1.3,.3,-26,18.5,11.2,'#d7261e'),box(1.3,4.2,.3,-26,18.5,11.2,'#d7261e')]),vc);g.push(cr);place(o,g);
  const c=Math.cos(o.rot),s=Math.sin(o.rot),w=(x,z)=>[o.x+x*c+z*s,o.z-x*s+z*c];for(const[x,z,hx,hz]of[[2,-22,30,7.5],[-26,-2,11,13],[12,-5,22,9]]){const p=w(x,z);addBlock(p[0],p[1],o.rot,hx,hz)}
  for(const x of[4,9]){const p=w(x,18);put('pk_ambulance',p[0],.16,p[1],o.rot+1.57,1,1,1)}for(let x=-42;x<46;x+=3.2)if(rnd()<.7){const p=w(x,29.5);if(Math.abs(x)>7)put('pk_'+pick(['sedan','pickup','sport','sedan']),p[0],.16,p[1],o.rot+(rnd()<.5?0:Math.PI),1,1,1,pick(NC))}
  for(let x=-44;x<=46;x+=8){const p=w(x,38.5);if(Math.abs(x)>8&&Math.abs(x+22)>9)put('palm',p[0],0,p[1],rnd()*6,.9,.9,.9)}}
 {// ม.บูรพา
  const o=LM.buu;const st='#cbbd9f';place(o,[new T.Mesh(mergeGeometries([box(22,2.9,.9,0,1.5,0,st),box(23,.35,1.4,0,3.05,0,'#9a8763'),box(1.7,7.5,1.7,-13.5,3.7,0,'#d8ccb2'),box(1.7,7.5,1.7,13.5,3.7,0,'#d8ccb2'),box(2.2,.5,2.2,-13.5,7.6,0,'#8d7547'),box(2.2,.5,2.2,13.5,7.6,0,'#8d7547')]),vc),sign(['มหาวิทยาลัยบูรพา','BURAPHA UNIVERSITY'],17,2.5,null,'#6b4a12',0,1.55,.5)]);addBlock(o.x,o.z,o.rot,14,1);const c=Math.cos(o.rot),s=Math.sin(o.rot);for(let i=0;i<3;i++){const x=-22+i*22,z=-24,px=o.x+x*c+z*s,pz=o.z-x*s+z*c;if(onLand(px,pz)){put('tower0',px,0,pz,o.rot,1,.5,1,'#f5ead2');addBlock(px,pz,o.rot,9,6.5)}}}
 {// ศาลากลาง
  const o=LM.gov,w='#f0ece0',rf='#9b3b25',g=[box(40,9,14,0,4.5,-8,w),box(13,10.5,6,0,5.2,0,w),box(42,.5,16,0,9.2,-8,'#c9b98d')];for(let x=-5.4;x<=5.5;x+=2.7)g.push(cyl(.4,.45,7.5,x,3.9,3.9,'#fbf8ee'));for(let x=-18;x<=18;x+=3)if(Math.abs(x)>6)for(const y of[2.6,6.4])g.push(box(1.5,2.2,.1,x,y,-.95,'#3d5360'));const rr=(w,d,h,x,y,z)=>{const q=new T.BufferGeometry,a=w/2,b=d/2;const P=[[-a,0,b],[a,0,b],[a*.8,h,0],[-a*.8,h,0],[a,0,-b],[-a,0,-b]],F=[[0,1,2],[0,2,3],[4,5,3],[4,3,2],[1,4,2],[5,0,3]];q.setAttribute('position',new T.Float32BufferAttribute(F.flat().flatMap(i=>P[i]),3));q.setAttribute('normal',new T.Float32BufferAttribute(new Array(54).fill(0),3));q.computeVertexNormals();q.translate(x,y,z);return paintGeo(q,rf)};g.push(rr(43,18,4.5,0,9.4,-8),rr(15,10,4,0,10.5,0),rr(10,7,3.4,0,12.8,0));place(o,[new T.Mesh(mergeGeometries(g),std({vertexColors:true,roughness:.8,side:2})),sign('ศาลากลางจังหวัดชลบุรี',12,1,null,'#8a6a1c',0,9.2,3.15)]);addBlock(o.x-Math.sin(o.rot)*8,o.z-Math.cos(o.rot)*8,o.rot,20,8)}
 {// วิหารจีนอ่างศิลา (ทรงสมมติ)
  const o=LM.naja,g=[],roof=(w,d,y,c)=>{const n=12,P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=8;j++){const u=i/n*2-1,v=j/8*2-1,e=Math.max(Math.abs(u),Math.abs(v));const h=(1-Math.pow(e,.75))*3+Math.pow(Math.abs(u*v),3)*1.5;P.push(u*w/2,y+h,v*d/2)}for(let i=0;i<n;i++)for(let j=0;j<8;j++){const a=i*9+j;I.push(a,a+1,a+9,a+9,a+1,a+10)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();return paintGeo(q,c)};
  g.push(box(30,1.2,22,0,.6,0,'#d8cfbd'));[[22,15,1.2,5.5],[16,11,8.3,4],[10.5,7.5,13.8,3.5],[6,5,18.6,3]].forEach(([w,d,y,h],i)=>{g.push(box(w,h,d,0,y+h/2,0,i%2?'#a8231b':'#b92a1f'),box(w+.3,.4,d+.3,0,y+h-.3,0,'#e0b040'),roof(w+5,d+5,y+h,['#d98f1c','#c9771a','#d98f1c','#e0a526'][i]));for(let x=-w/2+.6;x<=w/2;x+=(w-1.2)/5)g.push(cyl(.28,.28,h,x,y+h/2,d/2+.9,'#d4a43a',0,0,8))});g.push(ball(.8,0,25.4,0,'#f0c24a'));for(const s of[-1,1])g.push(box(3,2.2,2,s*13,1.1,14,'#8f8c85'),ball(1.1,s*13,2.9,14,'#9b978f',1,1.1,1),cyl(.2,.3,12,s*16.5,6,15,'#a8231b'));
  place(o,[new T.Mesh(mergeGeometries(g),std({vertexColors:true,roughness:.65,side:2})),sign('อ่างศิลา',6,1.5,'#7a140f','#f4cf62',0,5.6,8.6)]);addBlock(o.x,o.z,o.rot,15,11);
  // ครกหินอ่างศิลา
  at(o.e,o.s-60,q);const ss=Math.sign((o.x-q.x)*q.tz-(o.z-q.z)*q.tx)||1,d=o.e.k.hw+SW+3,mx=q.x+q.tz*ss*d,mz=q.z-q.tx*ss*d;const r2=Math.atan2(-q.tz*ss,q.tx*ss);place({x:mx,z:mz,rot:r2},[new T.Mesh(mergeGeometries([...[-4,0,4].flatMap((x,i)=>[cyl(1.3-i*.2,.9-i*.15,1.6-i*.2,x,.8-i*.1,0,'#8b8880'),cyl(1.02-i*.18,.9-i*.18,.06,x,1.62-i*.2,0,'#4d4b47'),cyl(.16,.24,1.7,x+.35,1.9,0,'#a19d94',0,-.4)]),box(6,1.3,.15,0,3.4,-.9,'#14558f'),cyl(.06,.06,3.4,-2.6,1.7,-.95,'#999'),cyl(.06,.06,3.4,2.6,1.7,-.95,'#999')]),vc),sign('ครกหินอ่างศิลา',5.6,1.1,'#14558f','#fff',0,3.4,-.8)])}
 {// ตลาดหนองมน
  const e=LM.mon.n.e,s0=LM.mon.n.s;for(const sd of[1,-1])for(let i=-9;i<=9;i++){at(e,s0+i*4,q);const o=e.k.hw+SW-1.5;put('stall',q.x+q.tz*sd*o,.2,q.z-q.tx*sd*o,Math.atan2(-q.tz*sd,q.tx*sd),1,1,1,['#d8392f','#2f7fb8','#f0b91f','#2f9a6b'][((i+20)+(sd>0))%4])}
  at(e,s0+44,q);const r=Math.atan2(-q.tx,-q.tz);place({x:q.x,z:q.z,rot:r},[new T.Mesh(mergeGeometries([cyl(.22,.25,8,-12.6,4,0,'#8f9597'),cyl(.22,.25,8,12.6,4,0,'#8f9597'),box(25.4,.3,.3,0,8,0,'#8f9597'),box(25.4,.3,.3,0,6.3,0,'#8f9597')]),vc),sign('ตลาดหนองมน  ของฝากชลบุรี',16,1.8,'#b3201c','#ffe9b0',0,7.15,.25),sign('ตลาดหนองมน  ของฝากชลบุรี',16,1.8,'#b3201c','#ffe9b0',0,7.15,-.25,{ry:Math.PI})])}
 const big=(t,x,z,rot,w,h,y,c1,c2)=>{const tx=X.textTex(t,1024,Math.round(1024*h/w),null,'#fff',{wt:800}),a=new T.Group;for(let i=0;i<9;i++){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,alphaTest:.5,color:i==8||i==0?c1:c2,side:2,roughness:.6}));m.position.z=-i*.09*(-1)-.4;m.castShadow=i==4;a.add(m)}a.position.set(x,y,z);a.rotation.y=rot;scene.add(a)};
 {const e=beachE.find(e=>nodes[e.a].i==1||nodes[e.b].i==1)||beachE[0],A=e.a==1,s=A?26:e.len-26;at(e,s,q);const sd=e.seaSide||1,x=q.x+q.tz*sd*18,z=q.z-q.tx*sd*18,r=Math.atan2(-q.tz*sd,q.tx*sd);keep.push([x,z,10]);place({x,z,rot:r},[new T.Mesh(box(15,.6,2.4,0,.3,0,'#f2efe6'),vc)]);big('บางแสน',x,z,r,14,4.6,2.5,'#e5392f','#f7f3e8');addBlock(x,z,r,7.5,1.2);for(const k of['palm','umb'])types[k].items=types[k].items.filter(i=>Math.hypot(i.x-x,i.z-z)>9.5)}
 {const e=edges.find(e=>e.n=='แหลมแท่น');at(e,e.len*.5,q);let sd=1;if(onLand(q.x+q.tz*60,q.z-q.tx*60))sd=-1;const d=e.k.hw+SW+4,x=q.x+q.tz*sd*d,z=q.z-q.tx*sd*d,r=Math.atan2(-q.tz*sd,q.tx*sd);place({x,z,rot:r},[new T.Mesh(box(12,.5,2,0,.25,0,'#e9e5da'),vc)]);big('แหลมแท่น',x,z,r,11,3,1.9,'#0b6f8a','#f7f3e8')}
 // ป้ายชื่อถนน + ป้ายบอกทางคร่อมถนน
 const names=[...new Set(edges.map(e=>e.n))],nh=40,nt=X.tex(X.cv(512,nh*names.length,g=>names.forEach((n,i)=>{g.fillStyle='#0c4da2';g.fillRect(0,i*nh,512,nh);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(4,i*nh+4,504,nh-8);X.fit(g,n,256,i*nh+nh/2+2,480,26,'#fff',600)})));
 {const P=[],pl=[];for(const n of nodes)if(n.app&&n.e.length>2)n.app.forEach(c=>{const o=c.k+1.3,x=c.x+c.tx*2.5+c.tz*o,z=c.z+c.tz*2.5-c.tx*o,i=names.indexOf(c.e.n);for(const f of[0,Math.PI]){const g=new T.PlaneGeometry(3.3,.42),u=g.attributes.uv;for(let j=0;j<4;j++)u.setY(j,1-(i+1-u.getY(j))/names.length);g.translate(0,0,.03);g.rotateY(Math.atan2(c.tx,c.tz)+Math.PI/2+f);g.translate(x,2.85,z);P.push(g)}pl.push(cyl(.04,.04,2.8,x,1.6,z,'#9aa0a3',0,0,6))});chunks(P,std({map:nt,roughness:.6}),{cs:0});chunks(pl,vc,{cs:1})}
 {const A=[];for(const n of nodes)if(n.light)for(const c of n.app)if(c.e.len>170&&c.k>6)A.push([n,c]);const cols=6,rows=Math.ceil(A.length/cols),cw=340,ch=150;const cvs=X.cv(cols*cw,rows*ch,g=>A.forEach(([n,c],i)=>{const X0=i%cols*cw,Y0=(i/cols|0)*ch;g.fillStyle='#0b6b43';g.fillRect(X0,Y0,cw,ch);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(X0+5,Y0+5,cw-10,ch-10);const inA=c.a+Math.PI;const L=n.app.filter(d=>d!=c).map(d=>{let a=(d.a-inA)%6.28319;if(a>Math.PI)a-=6.28319;if(a<-Math.PI)a+=6.28319;return[d.e.n.replace(/^ถนน/,''),a]}).sort((a,b)=>Math.abs(a[1])-Math.abs(b[1])).slice(0,3);L.forEach(([t,a],j)=>{const y=Y0+ch*(j+.5)/L.length,ax=X0+36;g.save();g.translate(ax,y);g.rotate(Math.abs(a)<.5?0:a>0?-1.57:1.57);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-15);g.lineTo(11,-1);g.lineTo(4,-1);g.lineTo(4,15);g.lineTo(-4,15);g.lineTo(-4,-1);g.lineTo(-11,-1);g.fill();g.restore();X.fit(g,t,X0+cw/2+26,y+2,cw-90,L.length>2?30:38,'#fff',600)})}));
  const P=[],pl=[];A.forEach(([n,c],i)=>{const d=48,s=c.e.a==n.i?c.e.ta+d:c.e.len-c.e.tb-d;at(c.e,s,q);const sg=c.e.a==n.i?-1:1,tx=q.tx*sg,tz=q.tz*sg,lx=tz,lz=-tx,o=c.k+1.6,w=5.6,h=2.5;const r=Math.atan2(-tx,-tz);const cx=q.x+lx*(c.k*.52),cz=q.z+lz*(c.k*.52);const g=new T.PlaneGeometry(w,h),u=g.attributes.uv;for(let j=0;j<4;j++)u.setXY(j,(i%cols+u.getX(j))/cols,1-((i/cols|0)+1-u.getY(j))/rows);g.rotateY(r);g.translate(cx-tx*.12,6.7,cz-tz*.12);P.push(g);const b=box(w,h,.06,0,0,0,'#8f9597');b.rotateY(r);b.translate(cx,6.7,cz);pl.push(b,cyl(.13,.16,7.8,q.x+lx*o,3.9,q.z+lz*o,'#8f9597',0,0,8));const ar=box(o-c.k*.52+1.5,.16,.16,0,0,0,'#8f9597');ar.rotateY(r);ar.translate(q.x+lx*(o+c.k*.52-1.5)/2,7.7,q.z+lz*(o+c.k*.52-1.5)/2);pl.push(ar)});
  add(mergeGeometries(P),std({map:X.tex(cvs),roughness:.55,emissive:'#fff',emissiveMap:X.tex(cvs),emissiveIntensity:.0}),{rs:0});chunks(pl,vc,{cs:1})}
 // สุดแผนที่
 for(const n of nodes)if(n.e.length==1){const e=n.e[0];at(e,e.a==n.i?4:e.len-4,q);const r=Math.atan2(q.tx,q.tz);const w=e.k.hw*2+4;place({x:q.x,z:q.z,rot:r},[new T.Mesh(mergeGeometries(Array.from({length:10},(_,i)=>box(w/10,1,.6,(i-4.5)*w/10,.6,0,i%2?'#f3efe4':'#d7342a'))),vc),sign('สุดเขตแผนที่ตอนนี้',7,1,'#f0b91f','#1b1b1b',0,2,.35),sign('สุดเขตแผนที่ตอนนี้',7,1,'#f0b91f','#1b1b1b',0,2,-.35,{ry:Math.PI})]);addBlock(q.x,q.z,r,w/2,.8)}
 // ---------- ไฟจราจร ----------
 const LN=[];for(const n of nodes)if(n.light){const ref=n.app[0].a;n.app.forEach(c=>{let d=Math.abs(c.a-ref)%Math.PI;c.ph=(d<.75||d>Math.PI-.75)?0:1;LN.push([n,c])});n.off=(n.i*7)%24}
 const lg=new T.SphereGeometry(.17,7,4),lamps=new T.InstancedMesh(lg,new T.MeshBasicMaterial({toneMapped:false}),LN.length*6);lamps.frustumCulled=false;scene.add(lamps);
 {const pl=[];LN.forEach(([n,c],i)=>{const tx=-c.tx,tz=-c.tz;/*ทิศเข้าแยก*/const lx=tz,lz=-tx,r=Math.atan2(c.tx,c.tz);[[c.k+1.1,3.4,0],[c.k*.55,6.3,1]].forEach(([o,y,ov],h)=>{const bx=c.x+lx*o-(ov?0:0),bz=c.z+lz*o;const b=box(.5,1.5,.34,0,0,0,'#16181a');b.rotateY(r);b.translate(bx,y,bz);pl.push(b);for(let j=0;j<3;j++){M.makeTranslation(bx+c.tx*.16,y+.47-j*.47,bz+c.tz*.16);lamps.setMatrixAt(i*6+h*3+j,M);lamps.setColorAt(i*6+h*3+j,Col.set('#111'))}});const px=c.x+lx*(c.k+1.1),pz=c.z+lz*(c.k+1.1);pl.push(cyl(.09,.12,6.9,px,3.45,pz,'#e8b21c',0,0,8));const a=box(c.k*.45+1.3,.12,.12,0,0,0,'#e8b21c');a.rotateY(r);a.translate((px+c.x+lx*c.k*.55)/2,6.9,(pz+c.z+lz*c.k*.55)/2);pl.push(a)});chunks(pl,vc,{cs:1})}
 const CY=34;W.sig=(n,c,t)=>{const u=(t+n.off)%CY,p=c.ph?(u+CY/2)%CY:u;return p<13?'g':p<15.4?'y':'r'};W.sigLeft=(n,c,t)=>{const u=(t+n.off)%CY,p=c.ph?(u+CY/2)%CY:u;return Math.ceil(p<13?13-p:p<15.4?15.4-p:CY-p)};
 let lastS=-1;W.upd.push((dt,t)=>{const k=Math.floor(t*4);if(k==lastS)return;lastS=k;LN.forEach(([n,c],i)=>{const s=W.sig(n,c,t);for(let h=0;h<2;h++)['r','y','g'].forEach((q,j)=>lamps.setColorAt(i*6+h*3+j,Col.set(q==s?{r:'#ff2418',y:'#ffb31a',g:'#22f08a'}[q]:{r:'#2a0705',y:'#2a1d05',g:'#062417'}[q])))});lamps.instanceColor.needsUpdate=true});
 // ---------- สตรีมวัตถุใกล้ตัว ----------
 for(const id in types){const t=types[id];t.cells=new Map;for(const i of t.items){const k=Math.floor(i.x/80)*10007+Math.floor(i.z/80);(t.cells.get(k)||t.cells.set(k,[]).get(k)).push(i)}}
 let lx=1e9,lz=1e9;W.stream=(x,z,force)=>{if(!force&&Math.hypot(x-lx,z-lz)<24)return;lx=x;lz=z;for(const id in types){const t=types[id],R=t.R*(W.far??1),n=Math.ceil(R/80),L=[];for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const c=t.cells.get((Math.floor(x/80)+i)*10007+Math.floor(z/80)+j);if(c)for(const o of c){const d=(o.x-x)**2+(o.z-z)**2;if(d<R*R){o.d=d;L.push(o)}}}if(L.length>t.cap)L.sort((a,b)=>a.d-b.d);const c=Math.min(t.cap,L.length);{const N=[],F=[];for(let i=0;i<c;i++)(L[i].d<11000?N:F).push(L[i]);t.near=N.length;let i=0;for(const o of N)L[i++]=o;for(const o of F)L[i++]=o}for(const m of t.ms){const A=m.instanceMatrix.array;for(let i=0;i<c;i++)A.set(L[i].m,i*16);m.instanceMatrix.needsUpdate=true;if(m.instanceColor){const B=m.instanceColor.array;for(let i=0;i<c;i++)B.set(L[i].c,i*3);m.instanceColor.needsUpdate=true}m.count=c;m.nr=t.near;m.visible=c>0}}};
 return W}
