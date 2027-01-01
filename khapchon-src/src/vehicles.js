// รถทุกคันปั้นจากรูปทรงพื้นฐาน เป็นดีไซน์สมมติ ไม่อิงยี่ห้อใด  หน้ารถ = +z, หน่วยเมตร
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {textTex} from './tex.js';
const M=new T.Matrix4(),C=new T.Color();
export function paintGeo(g,c){g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');g.deleteAttribute('uv1');const n=g.attributes.position.count,a=new Float32Array(n*3);C.set(c);for(let i=0;i<n;i++)C.toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g}
export const box=(w,h,d,x,y,z,c,rx=0,ry=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);g.applyMatrix4(M.makeRotationFromEuler(new T.Euler(rx,ry,rz)));g.translate(x,y,z);return paintGeo(g,c)};
export const cyl=(r1,r2,h,x,y,z,c,rx=0,rz=0,s=14)=>{const g=new T.CylinderGeometry(r1,r2,h,s);g.applyMatrix4(M.makeRotationFromEuler(new T.Euler(rx,0,rz)));g.translate(x,y,z);return paintGeo(g,c)};
export const ball=(r,x,y,z,c,sx=1,sy=1,sz=1,d=10)=>{const g=new T.SphereGeometry(r,d,Math.max(6,d*.7|0));g.scale(sx,sy,sz);g.translate(x,y,z);return paintGeo(g,c)};
function extr(shape,w,bev,c){const g=new T.ExtrudeGeometry(shape,{depth:w-bev*2,bevelEnabled:bev>0,bevelSize:bev,bevelOffset:-bev,bevelThickness:bev,bevelSegments:3,curveSegments:10});g.translate(0,0,-(w-bev*2)/2);g.applyMatrix4(M.makeRotationY(-Math.PI/2));return paintGeo(g,c)}
function smoothNormals(g){ // นอร์มัลนุ่มเฉพาะมุมตื้น
 const p=g.attributes.position,n=g.attributes.normal,m=new Map();for(let i=0;i<p.count;i++){const k=(p.getX(i)*500|0)+','+(p.getY(i)*500|0)+','+(p.getZ(i)*500|0);(m.get(k)||m.set(k,[]).get(k)).push(i)}
 const o=new Float32Array(n.count*3),a=new T.Vector3,b=new T.Vector3,s=new T.Vector3;for(const L of m.values())for(const i of L){a.fromBufferAttribute(n,i);s.set(0,0,0);for(const j of L){b.fromBufferAttribute(n,j);if(a.dot(b)>.62)s.add(b)}s.normalize();s.toArray(o,i*3)}g.setAttribute('normal',new T.BufferAttribute(o,3));return g}
function bodyShape(top,bottom,arches,r){const s=new T.Shape();const R=r+.07;s.moveTo(top[0][0],bottom);const ar=[...arches].sort((a,b)=>a-b);
 // ล่าง ซ้าย->ขวา แล้ววนบน
 for(const z of ar){const h=Math.max(0,r-bottom),dx=Math.sqrt(Math.max(.01,R*R-(r-bottom)**2));s.lineTo(z-dx,bottom);const a0=Math.atan2(bottom-r,-dx),a1=Math.atan2(bottom-r,dx);s.absarc(z,r,R,a0,a1,true)}
 const t=[...top].reverse();s.lineTo(t[0][0],bottom);for(const[z,y]of t)s.lineTo(z,y);s.closePath();return s}
const poly=p=>{const s=new T.Shape();p.forEach(([z,y],i)=>i?s.lineTo(z,y):s.moveTo(z,y));s.closePath();return s};
function curve(pts,n=5){const c=new T.SplineCurve(pts.map(p=>new T.Vector2(...p)));return c.getPoints((pts.length-1)*n).map(p=>[p.x,p.y])}
function wheel(r,w,rim='#c9ccd0',s=18){if(s<12){const a=[cyl(r,r,w,0,0,0,'#17181a',0,Math.PI/2,s),cyl(r*.62,r*.62,w+.02,0,0,0,'#85898d',0,Math.PI/2,s),cyl(r*.2,r*.2,w+.04,0,0,0,'#2c2e31',0,Math.PI/2,6)];return mergeGeometries(a)}const a=[cyl(r,r,w,0,0,0,'#17181a',0,Math.PI/2,s),cyl(r*.66,r*.66,w+.015,0,0,0,'#2c2e31',0,Math.PI/2,s),cyl(r*.17,r*.17,w+.04,0,0,0,rim,0,Math.PI/2,10)];for(let i=0;i<5;i++){const t=i*Math.PI*.4;a.push(box(w+.03,r*.6,r*.17,0,Math.cos(t)*r*.36,Math.sin(t)*r*.36,rim,t))}const g=new T.TorusGeometry(r*.66,r*.05,5,s);g.rotateY(Math.PI/2);for(const x of[-1,1]){const q=g.clone();q.translate(x*w/2,0,0);a.push(paintGeo(q,rim))}return mergeGeometries(a)}
const G='#10181d';
function taper(g,y0,y1,k){const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=Math.min(1,Math.max(0,(p.getY(i)-y0)/(y1-y0)));p.setX(i,p.getX(i)*(1-k*t))}g.computeVertexNormals();return g}
function car(o){const{W,top,bot=.24,ar,r,cab,roofT=.05}=o,P=[],Rr=[],Lm=[];
 const b=extr(bodyShape(top,bot,ar,r),W,.09,'#fff');P.push(smoothNormals(taper(b,.2,1.25,.07)));
 const tw=.19,cy=cab.y0,cT=cab.y1,pts=cab.p; // [หลังล่าง,หลังบน,หน้าบน,หน้าล่าง]
 const gl=extr(poly([[pts[0],cy-.06],[pts[1],cT],[pts[2],cT],[pts[3],cy-.06]]),W-.16,.05,G);Rr.push(smoothNormals(taper(gl,cy,cT,tw)));
 const rw=(W-.16)*(1-tw)+.05;const rs=curve([[pts[1]-.14,cT-.03],[pts[1]+.12,cT+.045],[(pts[1]+pts[2])/2,cT+.075],[pts[2]-.12,cT+.04],[pts[2]+.14,cT-.035]],4);P.push(smoothNormals(extr(poly([...rs,...[...rs].reverse().map(([z,y])=>[z,y-roofT])]),rw,.03,'#fff')));
 const pil=(z0,z1,w=.075)=>{for(const s of[-1,1]){const A=new T.Vector3(s*((W-.16)/2+.005)*(1-tw*.0),cy-.04,z0),B=new T.Vector3(s*((W-.16)/2+.012)*(1-tw),cT,z1),d=B.clone().sub(A),L=d.length(),g=new T.BoxGeometry(.045,L,w);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);P.push(paintGeo(g,'#fff'))}};
 pil(pts[3]-.02,pts[2]+.03,.09);pil(pts[0]+.03,pts[1]-.03,.16);if(cab.b!=null)pil(cab.b,cab.b-.04,.1);if(cab.b2!=null)pil(cab.b2,cab.b2,.1);
 const F=o.front,K=o.back,hy=o.hy??.68,ty=o.ty??.8;
 for(const s of[-1,1]){const x=s*(W/2-.3);
  Rr.push(box(.44,.17,.2,x,hy,F-.13,'#22262a',0,s*.3));Lm.push(box(.34,.085,.06,x-s*.01,hy+.015,F-.035,'#fff',0,s*.3));
  Lm.push(box(.4,.11,.06,x,ty,K+.02,'#ff2a1c',0,-s*.16));Rr.push(box(.46,.17,.08,x,ty,K+.05,'#3c0d0b',0,-s*.16));
  P.push(box(.2,.12,.1,s*(W/2+.07),cy+.08,pts[3]-.28,'#fff'));Rr.push(box(.17,.095,.02,s*(W/2+.07),cy+.08,pts[3]-.335,'#9fb0b8'));
  Rr.push(box(.02,.035,.15,s*(W/2-.018),cy-.12,(cab.b??0)-.22,'#c8ccd0'));
  Rr.push(box(.012,o.doorH??.52,.014,s*(W/2-.022),cy-.33,cab.b??0,'#26292c'));Rr.push(box(.012,o.doorH??.52,.014,s*(W/2-.022),cy-.33,pts[3]-.1,'#26292c'));
  Rr.push(box(.05,.09,ar[1]-ar[0]-r*2.5,s*(W/2-.03),bot+.02,(ar[0]+ar[1])/2,'#1b1d1f'))}
 Rr.push(box(W*.5,.16,.08,0,hy-.16,F-.035,'#14171a'),box(W*.34,.05,.09,0,hy+.01,F-.04,'#b9bec3'),box(W*.84,.08,.14,0,bot+.04,F-.1,'#1b1d1f'),box(W*.84,.09,.14,0,bot+.05,K+.1,'#1b1d1f'));
 Rr.push(box(.36,.13,.02,0,o.py??.52,K-.005,o.plate??'#f4f3ee'),box(.36,.12,.02,0,bot+.17,F+.005,o.plate??'#f4f3ee'),cyl(.035,.035,.12,-W*.28,bot+.0,K+.02,'#8b8f93',Math.PI/2));
 return{P,Rr,Lm}}
const wh4=(W,ar,r)=>[[W/2-.13,r,ar[1]],[-W/2+.13,r,ar[1]],[W/2-.13,r,ar[0]],[-W/2+.13,r,ar[0]]];
const out=(k,o)=>({kind:k,paint:mergeGeometries(k.P),rest:mergeGeometries(k.Rr),lamp:mergeGeometries(k.Lm),...o});
function sedan(){const ar=[-1.32,1.38],W=1.8,top=curve([[-2.22,.5],[-2.24,.86],[-2.05,1.0],[-1.55,1.0],[-.4,.97],[.85,.94],[1.5,.86],[2.05,.72],[2.24,.52]],4);return out(car({W,top,ar,r:.33,front:2.26,back:-2.28,hy:.64,ty:.83,cab:{y0:.97,y1:1.42,p:[-1.72,-1.0,.25,1.08],b:-.28}}),{wheels:wh4(W,ar,.33),wr:.33,ww:.22,len:4.55,wid:1.85})}
function sport(){const ar=[-1.25,1.35],W=1.92,top=curve([[-2.1,.45],[-2.14,.8],[-1.9,.95],[-1.25,.93],[-.3,.82],[.7,.8],[1.35,.78],[1.95,.6],[2.2,.4]],4);const c=car({W,top,bot:.17,ar,r:.35,front:2.2,back:-2.17,hy:.55,ty:.76,py:.42,cab:{y0:.82,y1:1.17,p:[-1.7,-.62,.12,1.02]}});c.Rr.push(box(1.6,.04,.3,0,1.1,-1.95,'#17191b',-.08));for(const s of[-1,1])c.Rr.push(box(.05,.18,.16,s*.62,1.0,-1.93,'#17191b'),cyl(.06,.06,.1,s*.35,.3,-2.14,'#9da1a5',Math.PI/2),box(.03,.2,.5,s*.95,.62,-.55,'#0e1012'));return out(c,{wheels:wh4(W,ar,.35),wr:.35,ww:.28,len:4.4,wid:1.95})}
function pickBase(rear){const ar=[-1.62,1.58],W=1.86,top=[[-2.62,.55],[-2.64,1.06],[-1.0,1.08],[-.9,1.08],...curve([[.1,1.06],[1.15,1.05],[1.9,1.0],[2.42,.88],[2.56,.6]],4)];const c=car({W,top,bot:.38,ar,r:.4,front:2.57,back:-2.66,hy:.82,ty:.88,py:.62,cab:{y0:1.06,y1:1.68,p:[-1.0,-.82,.42,1.18],b:.05}});rear(c,W);return out(c,{wheels:wh4(W,ar,.4),wr:.4,ww:.26,len:5.25,wid:1.9})}
const pickup=()=>pickBase(c=>{c.Rr.push(box(1.5,.03,1.5,0,1.085,-1.85,'#1d1f21'),box(1.3,.06,.06,0,1.5,-1.12,'#1c1e20'));for(const s of[-1,1])c.Rr.push(box(.06,.46,.06,s*.6,1.3,-1.12,'#1c1e20'))});
const songthaew=pax=>pickBase(c=>{const y=2.02;c.P.push(box(1.86,.1,2.2,0,y,-1.86,'#fff'),box(1.7,.08,2.0,0,y+.08,-1.86,'#fff'));c.Rr.push(box(1.5,.03,1.7,0,1.085,-1.85,'#2b2d30'));
 for(const s of[-1,1]){c.Rr.push(box(.42,.09,1.7,s*.56,1.28,-1.88,'#8c2f2a'),box(.06,.34,1.7,s*.8,1.5,-1.88,'#8c2f2a'));for(const z of[-2.85,-2.2,-1.55,-.92])c.Rr.push(cyl(.02,.02,.95,s*.86,1.55,z,'#cfd3d6'));c.Rr.push(box(.02,.02,1.95,s*.86,1.76,-1.88,'#cfd3d6'));
  const sk=['#a9745a','#8f5f47','#b98468'],sh=['#e8e2d2','#3e7cab','#d2a13a'];for(let i=0;i<(pax?s>0?3:2:0);i++){const z=-2.45+i*.56;c.Rr.push(ball(.12,s*.52,1.86-.08,z,sk[i]),ball(.125,s*.54,1.82,z-.01,'#1b1714',1,.8,1),box(.3,.42,.3,s*.56,1.52,z,sh[(i+(s>0))%3]),box(.34,.14,.26,s*.34,1.36,z,'#33405a'))}}
 c.Rr.push(box(1.3,.05,.34,0,.5,-2.85,'#3b3e41'),box(1.4,.2,.05,0,y+.22,-.8,'#f2c230'),box(.03,.03,.5,.4,2.1,-2.9,'#ccc'))});
function van(){const ar=[-1.5,1.72],W=1.92,top=[[-2.58,.55],[-2.62,1.25],[-.9,1.25],...curve([[.9,1.24],[1.5,1.2],[2.1,1.05],[2.5,.8],[2.56,.55]],4)];const c=car({W,top,ar,r:.36,front:2.56,back:-2.63,hy:.78,ty:1.05,py:.62,cab:{y0:1.24,y1:2.1,p:[-2.56,-2.45,1.05,1.98],b:-.35,b2:.62}});
 // ปิดกระจกหลังด้วยผนังทึบ
 for(const s of[-1,1]){const g=box(.03,.76,1.9,s*.825,1.63,-1.45,'#fff',0,0,s*.19);c.P.push(g);c.Rr.push(box(.02,.16,4.2,s*.94,.98,-.25,'#d4201c'),box(.02,.07,4.2,s*.935,1.14,-.25,'#1f5fa8'))}
 c.Rr.push(box(1.3,.07,.34,0,2.2,.55,'#2a2d30'),box(1.2,.05,.05,0,1.95,-2.6,'#d4201c'));c.P.push(box(1.35,.16,1.6,0,2.18,-1.1,'#fff'));return out(c,{wheels:wh4(W,ar,.36),wr:.36,ww:.24,len:5.2,wid:1.95,siren:1})}
function bus(){const W=2.45,ar=[-2.9,2.9];const P=[],R=[],L=[];P.push(smoothNormals(extr(bodyShape([[-4.9,.5],[-5,1],[-4.95,2.9],[-4.7,3.05],[4.6,3.05],[4.95,2.8],[5.05,1],[4.95,.5]],.35,ar,.48),W,.1,'#fff')));for(const s of[-1,1]){R.push(box(.03,.85,8.7,s*1.225,2.15,-.1,G));for(let z=-4.2;z<4.4;z+=1.25)P.push(box(.05,.86,.09,s*1.225,2.15,z,'#fff'));R.push(box(.03,.3,9.2,s*1.225,1.1,0,'#1d5c98'));L.push(box(.3,.2,.06,s*.9,.95,5.04,'#fff'),box(.26,.26,.06,s*.95,1,-4.99,'#ff2a1c'))}R.push(box(2.15,1.25,.05,0,2.05,5.0,G),box(1.9,.7,.05,0,2.25,-4.97,G),box(1.7,.3,.05,0,2.84,4.98,'#f2b41c'));return{paint:mergeGeometries(P),rest:mergeGeometries(R),lamp:mergeGeometries(L),wheels:wh4(W,ar,.48),wr:.48,ww:.3,len:10,wid:2.5}}
function moto(){const P=[],R=[],L=[],S=(z0,y0,z1,y1,r,c,x=0)=>{const d=Math.hypot(z1-z0,y1-y0);return cyl(r,r,d,x,(y0+y1)/2,(z0+z1)/2,c,Math.atan2(z1-z0,y1-y0))};
 const fa=curve([[-.95,.86],[-.5,.78],[0,.74],[.3,.9],[.52,1.02],[.62,.86],[.5,.55],[.1,.42],[-.35,.45],[-.6,.62]],3);P.push(smoothNormals(extr(poly(fa),.3,.07,'#fff')));P.push(smoothNormals(extr(poly(curve([[.42,.62],[.5,1.02],[.66,1.06],[.78,.82],[.72,.55]],3)),.36,.08,'#fff')));P.push(box(.13,.04,.42,0,.64,.72,'#fff',.1));
 R.push(box(.27,.09,.72,0,.85,-.36,'#1a1a1c',.05),box(.3,.3,.42,0,.4,-.05,'#3b3e42'),cyl(.05,.06,.62,.17,.36,-.52,'#a5a9ad',1.5),box(.02,.2,.22,0,1.14,.58,'#2b3a42',-.5));
 for(const s of[-1,1]){R.push(S(.62,.86,.74,.31,.028,'#9ea3a8',s*.1),S(.05,.36,-.66,.31,.03,'#2a2c2f',s*.11),cyl(.018,.018,.34,s*.2,1.06,.5,'#222',0,Math.PI/2),ball(.055,s*.33,1.2,.5,'#222',1.3,.8,.3))}
 L.push(box(.17,.1,.05,0,.9,.82,'#fff'),box(.16,.06,.05,0,.83,-.98,'#ff2a1c'));
 // คนขี่
 const sk='#a8745a',sh='#2f6fa5';R.push(box(.36,.54,.24,0,1.22,-.2,sh,.28),ball(.2,0,1.0,-.28,'#2c3038',1,.8,1));for(const s of[-1,1]){R.push(S(-.18,1.4,.14,1.16,.055,sh,s*.22),S(.14,1.16,.46,1.08,.045,sk,s*.26),S(-.25,.95,.18,.82,.085,'#2c3038',s*.15),S(.18,.82,-.02,.42,.065,'#2c3038',s*.17),box(.1,.08,.26,s*.17,.37,.04,'#1b1b1d'))}
 P.push(ball(.165,0,1.66,-.06,'#fff',1,1.03,1.12,16));R.push(ball(.15,0,1.66,-.005,'#0e1418',1,.55,1.05,14));
 return{paint:mergeGeometries(P),rest:mergeGeometries(R),lamp:mergeGeometries(L),wheels:[[0,.31,.76],[0,.31,-.66]],wr:.31,ww:.12,len:2,wid:.8,moto:1}}
export const KIND={sedan:sedan(),pickup:pickup(),songthaew:songthaew(1),songthaewP:songthaew(0),moto:moto(),ambulance:van(),sport:sport(),bus:bus()};
const wcache={};
export const wheelGeo=k=>wcache[k.wr+'|'+k.ww]??=wheel(k.wr,k.ww,k.moto?'#d0a93a':'#c9ccd0');
// รวมล้อเข้าไปกับชิ้นส่วนอื่น ใช้กับรถในการจราจร
export const npcRest=k=>mergeGeometries([k.rest,...k.wheels.map(([x,y,z])=>{const g=wheel(k.wr,k.ww,'',10);g.translate(x,y,z);return g})]);
export const PLAY=[
 {id:'songthaew',name:'สองแถว',note:'จอดรับคนโบกริมทาง นั่งพร้อมกันได้ 6 คน',color:'#c8281f',acc:4.2,top:31,grip:6.5,fare:1.4},
 {id:'sedan',name:'เก๋ง',note:'รับคนโบกและงานเรียกรถ นั่งได้ 3 คน ขับนุ่มได้ดาวเต็ม',color:'#f0efe9',acc:5,top:42,grip:8,fare:1.1},
 {id:'moto',name:'วินมอเตอร์ไซค์',note:'รับคนโบกซ้อนท้าย 1 คน ส่งไวได้ทิป',color:'#e2571c',acc:6.5,top:36,grip:7.5,fare:.9},
 {id:'ambulance',name:'รถพยาบาล',note:'รับผู้ป่วยส่ง รพ.ชลบุรี ให้ทันเวลา',color:'#f7f7f4',acc:5.4,top:42,grip:7.5,fare:1.6},
 {id:'pickup',name:'กระบะ',note:'ขนของจากตลาด หรือรับคนโบกนั่งท้ายได้ 4 คน',color:'#3b6f8c',acc:4.8,top:38,grip:7.2,fare:1.15,off:1},
 {id:'sport',name:'สปอร์ต',note:'รับคนโบกได้ 1 คน เร็วที่สุด แต่เสียแต้มง่าย',color:'#f0a800',acc:9.5,top:64,grip:10.5,fare:1.2}];
export const restMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.15});
export const lampMat=new T.MeshBasicMaterial({vertexColors:true});
// คน: ยืน (โบกรถ) หรือนั่ง
export const LOOK=[['#a9745a','#e5392f','#2b3550',0],['#b98468','#f0c93a','#5a3d6b',1],['#8f5f47','#3e7cab','#3a3a3c',0],['#c08a6c','#e88fb0','#28465a',1],['#a06b50','#f4f1e8','#6b4a2e',0],['#b47c5e','#4f9a6a','#2e2f45',1]];
export function person([sk,sh,pt,lady]){const P=[ball(.13,0,1.6,0,sk),ball(.142,0,1.65,-.02,'#1c1714',1,.85,1),box(.38,.56,.23,0,1.2,0,sh),box(.15,.85,.18,.1,.45,0,pt),box(.15,.85,.18,-.1,.45,0,pt),box(.16,.08,.27,.1,.05,.04,'#222'),box(.16,.08,.27,-.1,.05,.04,'#222'),cyl(.045,.045,.55,-.24,1.2,0,sk,0,-.1),ball(.019,.045,1.59,.121,'#1a1210',1,1.25,.6,6),ball(.019,-.045,1.59,.121,'#1a1210',1,1.25,.6,6),box(.062,.016,.012,0,1.54,.117,'#8c2f2a'),box(.014,.02,.012,.034,1.549,.114,'#8c2f2a'),box(.014,.02,.012,-.034,1.549,.114,'#8c2f2a')];if(lady)P.push(box(.25,.34,.1,0,1.5,-.11,'#1c1714'),box(.5,.3,.3,0,.84,0,pt));const arm=mergeGeometries([cyl(.05,.045,.34,0,.17,0,sh,0,0,8),cyl(.042,.04,.34,0,.48,0,sk,0,0,8),ball(.055,0,.67,0,sk)]);return{body:mergeGeometries(P),arm}}
export const seated=([sk,sh,pt],hel)=>mergeGeometries([box(.32,.46,.24,0,.3,0,sh),ball(.12,0,.66,.01,sk),ball(hel?.16:.128,0,hel?.7:.69,-.01,hel||'#1c1714',1,hel?1:.8,1.05),box(.34,.14,.42,0,.07,.18,pt),box(.3,.4,.13,0,-.14,.36,pt)]);
export function makePlayer(p){const k=KIND[p.id=='songthaew'?'songthaewP':p.id],g=new T.Group(),b=new T.Group();g.add(b);
 const pm=new T.MeshPhysicalMaterial({color:p.color,roughness:.32,metalness:.28,clearcoat:1,clearcoatRoughness:.06,vertexColors:true});
 const lm=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 for(const[q,m]of[[k.paint,pm],[k.rest,restMat],[k.lamp,lm]]){const o=new T.Mesh(q,m);o.castShadow=m!==lm;b.add(o)}
 if(p.id=='ambulance'){for(const s of[-1,1]){const t=new T.Mesh(new T.PlaneGeometry(1.7,.42),new T.MeshBasicMaterial({map:textTex('รถพยาบาล',512,128,null,'#c41d18'),transparent:true}));t.rotation.y=s*Math.PI/2;t.position.set(s*.862,1.5,-1.45);t.material.color.set('#ddd');b.add(t)}const t=new T.Mesh(new T.PlaneGeometry(1.1,.2),new T.MeshBasicMaterial({map:textTex('ฉุกเฉิน 1669',512,96,null,'#c41d18'),transparent:true}));t.rotation.y=Math.PI;t.position.set(0,1.1,-2.645);t.material.color.set('#ddd');b.add(t)}
 if(p.id=='songthaew'){const t=new T.Mesh(new T.PlaneGeometry(1.35,.2),new T.MeshBasicMaterial({map:textTex('บางแสน – ชลบุรี',512,76,'#f2c230','#7a1410')}));t.position.set(0,2.24,-.77);b.add(t)}
 let sir=null;if(k.siren){sir=[-1,1].map(s=>{const m=new T.Mesh(new T.BoxGeometry(.52,.13,.24),new T.MeshBasicMaterial({color:s>0?'#ff2020':'#2050ff',toneMapped:false}));m.position.set(s*.34,2.29,.55);b.add(m);return m})}
 const wg=wheelGeo(k),wheels=k.wheels.map(([x,y,z],i)=>{const o=new T.Group(),m=new T.Mesh(wg,restMat);m.castShadow=true;o.add(m);o.position.set(x,y,z);g.add(o);return{o,m,front:z>0}});
 // ผู้โดยสารและของที่เห็นจริงบนรถ
 const load=[];const addL=(q,x,y,z,ry=0)=>{const m=new T.Mesh(q,restMat);m.castShadow=true;m.position.set(x,y,z);m.rotation.y=ry;m.visible=false;b.add(m);load.push(m)};
 if(p.id=='songthaew')for(let i=0;i<6;i++){const s=i%2?1:-1;addL(seated(LOOK[i]),s*.56,1.32,-2.45+(i>>1)*.58,-s*Math.PI/2)}
 if(p.id=='moto'){addL(seated(LOOK[3],'#f2f2ee'),0,.92,-.62);const v=new T.Mesh(mergeGeometries([box(.385,.44,.275,0,1.24,-.19,'#f2711c',.28),box(.39,.05,.28,0,1.2,-.2,'#f6f3e6',.28)]),restMat);v.castShadow=true;b.add(v)}
 if(p.id=='pickup')addL(mergeGeometries([box(.62,.42,.5,-.36,1.33,-1.5,'#b48a55'),box(.55,.36,.5,.36,1.3,-1.45,'#9c7444'),box(.6,.34,.46,-.3,1.28,-2.15,'#3e7cab'),...Array.from({length:9},(_,i)=>cyl(.05,.05,.9,.14+(i%3)*.11,1.16+(i/3|0)*.1,-2.1,i%2?'#8a7a45':'#a58e57',Math.PI/2,0,7))]),0,0,0);
 if(p.id=='pickup')for(let i=0;i<4;i++){const s=i%2?1:-1;addL(seated(LOOK[i+1]),s*.62,1.24,-1.45-(i>>1)*.72,-s*Math.PI/2)}
 return{g,b,wheels,k,lm,sir,pm,load}}
