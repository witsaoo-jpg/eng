// รพ.ชลบุรี ผังอาคาร ถนนภายใน และประตู ลอกแนวจากแผนที่ Papai (nav.oyadata.com) ของ Witsanukorn Oya
// พิกัดในตาราง = พิกเซลบนภาพผัง, หน้าจอด้านล่างคือถนนสุขุมวิท
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import * as X from './tex.js';
import {box,cyl,ball} from './vehicles.js';
const K=.282,A=.2810,ca=Math.cos(A),sa=Math.sin(A),FH=2.75; // ย่อผัง 70% ของจริง สูงชั้นละ 2.75 ม.
export const loc=([x,y,l])=>{if(l)return[x,y];const a=x-664,b=y-843;return[(a*ca+b*sa)*K,(-a*sa+b*ca+44.5)*K]};
export const RECT=[-82,94,-204,-.2];
// [ชื่อป้าย, จำนวนชั้น, มุม 4 จุด ซ้ายบน ขวาบน ขวาล่าง ซ้ายล่าง, ลายผนัง, สี]
const B=[
 ['อาคารธารน้ำใจ',4,[497,555],[528,565],[488,682],[456,673],0,'#f6efe0'],
 ['อาคารชลาทร',2,[553,589],[605,607],[572,712],[517,694],0,'#fff3df'],
 ['',1,[642,650],[700,667],[693,688],[632,680],0,'#efe7d8'],
 ['อาคารอำนวยการ',2,[655,663],[793,703],[785,727],[648,687],2,'#fffaf0'],
 ['',2,[712,628],[805,655],[794,696],[700,668],2,'#f5f1e8'],
 ['อาคารชลายุวัฒน์',6,[817,733],[942,770],[921,833],[796,797],2,'#ffffff'],
 ['อาคารเฉลิมราชสมบัติ',9,[724,470],[817,497],[784,604],[697,577],1,'#fbf6ec'],
 ['',9,[662,447],[722,465],[712,508],[650,490],1,'#fbf6ec'],
 ['อาคารชลาทิศ',4,[650,498],[694,511],[666,590],[634,575],0,'#f3ead6'],
 ['อาคารชลาธาร',4,[590,480],[628,493],[599,575],[567,562],0,'#f3ead6'],
 ['',2,[537,448],[588,466],[553,554],[500,538],2,'#eef1ee'],
 ['อาคารเฉลิมสิริบุญการ',7,[575,399],[660,425],[640,476],[555,452],1,'#fff7ea'],
 ['ตึกสงฆ์อาพาธ',4,[491,340],[535,355],[514,433],[473,418],0,'#f7e6c2'],
 ['อาคารบริการ',4,[534,275],[592,293],[574,356],[533,344],2,'#f2f2ee'],
 ['',2,[503,274],[530,284],[526,330],[492,320],0,'#ece8de'],
 ['อาคารเภสัชกรรม',2,[638,278],[706,299],[678,384],[608,362],2,'#f2f4f1'],
 ['อาคารจอดรถ',7,[672,152],[758,173],[735,274],[649,253],9,'#cfcdc6'],
 ['อาคาร 14 ชั้น',14,[802,186],[887,218],[858,297],[770,268],2,'#ffffff'],
 ['อาคารเวชชลาศรม',4,[912,220],[966,235],[942,325],[890,308],0,'#eee9dd'],
 ['ศูนย์ความเป็นเลิศทางการแพทย์',10,[985,262],[1079,290],[1057,383],[957,350],1,'#ffffff'],
 ['อาคารกุมารเวชกรรม',7,[901,405],[948,418],[921,510],[872,495],1,'#fdeedb'],
 ['',1,[868,408],[889,414],[868,472],[846,464],0,'#e9efe6'],
 ['ตึกชลารักษ์',4,[994,432],[1082,458],[1049,556],[960,523],0,'#fdebe2']];
const ROAD=[ // ถนนภายใน
 Array.from({length:25},(_,i)=>[-2.2+Math.cos(i*.2618)*14.2,-14.1+Math.sin(i*.2618)*9.6,1]),
 [[-9,3.3,1],[-4,-.6,1],[3,-4.3,1],[9,-4.9,1],[17,-7.4,1],[24,-8.4,1],[30,-5.6,1],[36,-3.7,1],[46,-3.4,1],[70,-3.4,1],[80,-2.4,1],[90,3.3,1]],
 [[455,706],[540,732],[626,760]],
 [[972,886],[985,850],[1062,585],[1100,432],[1068,398],[1104,245],[1092,222],[1020,195]],
 [[1064,576],[975,545],[875,510],[846,488],[822,452]],
 [[1090,404],[1000,378],[930,356],[885,350],[846,372],[812,440]],
 [[820,445],[700,407],[596,375],[600,330],[632,235],[668,112],[850,152],[1020,195]]];
const GREEN=[[540,620,26,74],[470,590,20,34],[500,655,18,40],[600,560,40,14],[570,655,26,30],[660,655,30,18],[590,770,44,8],[480,742,60,7],[800,560,8,30],[980,470,14,44],[1095,470,12,40],[1120,250,14,60],[1075,640,16,60],[1040,760,18,70]];
export const inPath=[[-21,4.8,1],[-12,4.5,1],[-5.5,1.2,1],[0,-3,1],[7,-4.7,1],[17,-7.4,1],[23.5,-8.6,1]].map(loc);
export const outPath=[[17,-7.4,1],[24,-8.4,1],[30,-5.6,1],[36,-3.7,1],[46,-3.4,1],[70,-3.4,1],[78,-2.8,1],[85,.3,1],[92,3.9,1],[100,4.8,1]].map(loc);
export const ER=[23.5,-8.6],GATE=-3,EXIT=85;
export function buildHospital({scene,o,std,uvb,nm,put,addBlock,pick,rnd,NC,TR,W,vc,po,sign}){
 const g=new T.Group;g.position.set(o.x,0,o.z);g.rotation.y=o.rot;scene.add(g);const cs=Math.cos(o.rot),sn=Math.sin(o.rot),w=(x,z)=>[o.x+x*cs+z*sn,o.z-x*sn+z*cs];
 const add=(q,m,s=1,r=1)=>{const a=new T.Mesh(q,m);a.castShadow=!!s;a.receiveShadow=!!r;g.add(a);return a};
 // ลานคอนกรีต
 const [x0,x1,z0]=RECT;{const q=new T.PlaneGeometry(x1-x0,-z0).rotateX(-Math.PI/2);q.translate((x0+x1)/2,.1,z0/2);const u=q.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*(x1-x0)/5,u.getY(i)*-z0/5);const t=X.paver();const m=std({map:t,color:'#e3e5e6',roughness:.95,...po(2)});W.wet.push(m);add(q,m,0)}
 // ถนนภายใน
 const rm=std({map:X.roadTex(3.1,[1.5],0),roughness:.9,...po(4)});W.wet.push(rm);const plan={r:[],b:[]};
 {const P=[],U=[],I=[];ROAD.forEach((L,ri)=>{const c=new T.CatmullRomCurve3(L.map(p=>{const[a,b]=loc(p);return new T.Vector3(a,0,b)}),false,'centripetal'),n=Math.ceil(c.getLength()/2.2),b=P.length/3,S=c.getSpacedPoints(n),y=.13+ri*.004;S.forEach((p,i)=>{const t=S[Math.min(n,i+1)].clone().sub(S[Math.max(0,i-1)]).normalize();P.push(p.x+t.z*3.1,y,p.z-t.x*3.1,p.x-t.z*3.1,y,p.z+t.x*3.1);U.push(0,i*2.2/12,1,i*2.2/12);if(i)for(const k of[[-2,-1,0],[0,-1,1]])I.push(...k.map(j=>b+i*2+j))});plan.r.push(S.map(p=>w(p.x,p.z)))});
  for(let i=0;i<I.length;i+=3){const[a,b,c]=[I[i],I[i+1],I[i+2]].map(j=>j*3);if((P[b+2]-P[a+2])*(P[c]-P[a])-(P[b]-P[a])*(P[c+2]-P[a+2])<0){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);q.computeVertexNormals();add(q,rm,0)}
 // ตึก
 const mats=[0,1,2].map(v=>{const m=nm(X.tower(v));m.vertexColors=true;return m}),by=[[],[],[]],D=[],names=B.filter(b=>b[0]),nh=72,C=new T.Color,lab=[];
 const at=X.tex(X.cv(1024,nh*names.length,c=>names.forEach((b,i)=>{c.fillStyle='#0f6f4b';c.fillRect(0,i*nh,1024,nh);X.fit(c,b[0],512,i*nh+nh/2+3,960,50,'#fff',700)})));
 for(const[n,fl,a,b,c,d,mt,col]of B){const Q=[a,b,c,d].map(loc),cx=Q.reduce((s,p)=>s+p[0],0)/4,cz=Q.reduce((s,p)=>s+p[1],0)/4,L=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),bw=(L(Q[0],Q[1])+L(Q[3],Q[2]))/2,bd=(L(Q[0],Q[3])+L(Q[1],Q[2]))/2,r=-Math.atan2(Q[1][1]-Q[0][1]+Q[2][1]-Q[3][1],Q[1][0]-Q[0][0]+Q[2][0]-Q[3][0]),h=fl*FH+.5;
  addBlock(...w(cx,cz),o.rot+r,bw/2,bd/2);plan.b.push(Q.map(p=>w(...p)));const M=q=>{q.rotateY(r);q.translate(cx,0,cz);return q};
  if(mt==9){for(let i=0;i<=fl;i++)D.push(M(box(bw,.35,bd,0,i*FH+.2,0,'#bdbab1')),...(i?[M(box(bw+.1,.9,.16,0,i*FH+.6,bd/2,'#dedbd2')),M(box(bw+.1,.9,.16,0,i*FH+.6,-bd/2,'#dedbd2')),M(box(.16,.9,bd,bw/2,i*FH+.6,0,'#dedbd2')),M(box(.16,.9,bd,-bw/2,i*FH+.6,0,'#dedbd2'))]:[]));for(const s of[-1,-.33,.33,1])for(const t of[-1,0,1])D.push(M(box(.7,fl*FH,.7,s*(bw/2-.5),fl*FH/2,t*(bd/2-.5),'#a9a69d')))}
  else{const u=bw/13,ud=bd/13,v=fl/4,q=uvb(bw,h,bd,0,h/2,0,{0:[0,0,ud,v],1:[0,0,ud,v],4:[0,0,u,v],5:[0,0,u,v],2:[0,.985,.01,.99],3:[0,.985,.01,.99]}),k=q.attributes.position.count,cc=new Float32Array(k*3);C.set(col);for(let i=0;i<k;i++)C.toArray(cc,i*3);q.setAttribute('color',new T.BufferAttribute(cc,3));by[mt].push(M(q));
   D.push(M(box(bw+.5,.7,.4,0,h+.1,bd/2,'#ece8de')),M(box(bw+.5,.7,.4,0,h+.1,-bd/2,'#ece8de')),M(box(.4,.7,bd,bw/2,h+.1,0,'#ece8de')),M(box(.4,.7,bd,-bw/2,h+.1,0,'#ece8de')));
   if(fl>3)D.push(M(box(bw*.3,2.6,bd*.3,bw*.15,h+1.3,-bd*.1,'#dcd8cd')),M(cyl(.9,.9,1.8,-bw*.25,h+.9,0,'#aeb4b7')));if(fl>1)D.push(M(box(Math.min(bw*.5,8),.22,2.4,0,3,bd/2+1.1,'#dfe3e1')))}
  if(n){const i=names.findIndex(b=>b[0]==n),sw=Math.min(bw*.94,15),sh=sw*72/1024*1.25;for(const[f,zz]of[[0,bd/2+.24],[Math.PI,bd/2+.24]]){const q=new T.PlaneGeometry(sw,sh),u=q.attributes.uv;for(let j=0;j<4;j++)u.setY(j,1-(i+1-u.getY(j))/names.length);q.translate(0,Math.max(3.9,h-1.1),zz);q.rotateY(f);lab.push(M(q))}}}
 by.forEach((L,i)=>L.length&&add(mergeGeometries(L),mats[i]));
 // ทางเชื่อมชั้น 2
 const link=(a,b,fl=1)=>{const P=loc(a),Q=loc(b),L=Math.hypot(Q[0]-P[0],Q[1]-P[1]),r=-Math.atan2(Q[1]-P[1],Q[0]-P[0]);for(let i=1;i<=fl;i++)for(const q of[box(L,.25,2.4,0,i*FH,0,'#d8d4c9'),box(L,.8,.1,0,i*FH+.5,1.15,'#efece3'),box(L,.8,.1,0,i*FH+.5,-1.15,'#efece3')]){q.rotateY(r);q.translate((P[0]+Q[0])/2,0,(P[1]+Q[1])/2);D.push(q)}const q=box(L+.4,.2,2.9,0,(fl+1)*FH,0,'#2f7f9a');q.rotateY(r);q.translate((P[0]+Q[0])/2,0,(P[1]+Q[1])/2);D.push(q)};
 link([760,655],[748,590]);link([655,545],[612,530],3);link([690,540],[705,545]);link([948,470],[985,482],2);
 // ลานหน้า รพ. สวนวงกลม แท่น และดอกไม้ (ไม่ปั้นองค์พระรูป)
 {const x=-2.2,z=-14.1;const el=(r,h,y,c,sx)=>{const q=cyl(r,r,h,0,0,0,c,0,0,28);q.scale(sx,1,1);q.translate(x,y,z);return q};D.push(el(6.5,.34,.22,'#e5e0d3',1.6),el(6.2,.36,.24,'#6f9a45',1.6),el(3.8,.4,.26,'#efe3b8',1.5),box(3.4,.7,3.4,x,.6,z,'#d9d4c8'),box(2.4,1.5,2.4,x,1.6,z,'#f3efe6'),box(2.8,.25,2.8,x,2.45,z,'#c9a34a'));for(let i=0;i<22;i++){const a=i/22*6.283;D.push(ball(.42,x+Math.cos(a)*8.2,.6,z+Math.sin(a)*4.9,['#e9c02f','#f2f0e6','#d9588f'][i%3],1,.7,1,6))}addBlock(...w(x,z),o.rot,8.6,5)}
 // ห้องฉุกเฉิน
 {const[x,z]=loc([790,768]),[ax,az]=loc([850,822]);D.push(box(7.6,.45,11,x+1.2,4.7,z,'#f4f4f0'),box(7.8,.32,11.2,x+1.2,4.45,z,'#c8211c'));for(const s of[-1,1])D.push(cyl(.2,.2,4.5,x-2.1,2.3,z+s*4.8,'#dfe2e0'));D.push(box(25,3.1,4,ax,1.6,az,'#f4f2ec'),box(25.6,.3,5.4,ax,3.3,az+.5,'#1f8a5d'));addBlock(...w(ax,az),o.rot,12.5,2);
  g.add(sign('ฉุกเฉิน  ER',9.5,1.35,'#c8211c','#fff',x-2.75,5.45,z,{ry:-Math.PI/2}),sign('ห้องฉุกเฉิน  EMERGENCY',13,1.15,'#c8211c','#fff',ax,4.1,az+2.6));D.push(box(.2,1.3,9.5,x-2.62,5.45,z,'#a51a15'),box(13,1.15,.2,ax,4.1,az+2.45,'#a51a15'));
  for(const p of[[790,735],[806,738]]){const[a,b]=loc(p),[c,d]=w(a,b);put('pk_ambulance',c,.14,d,o.rot+Math.PI,1,1,1)}}
 // ป้ายชื่อโรงพยาบาลและเสาป้าย
 {const[x]=loc([586,775]);D.push(box(16,3.1,.7,x,1.6,-4.2,'#f4f1e8'),box(17,.5,1.2,x,.3,-4.2,'#8d8a82'));g.add(sign(['โรงพยาบาลชลบุรี','CHONBURI HOSPITAL'],15,2.7,null,'#0d6b47',x,1.75,-3.82));addBlock(...w(x,-4.2),o.rot,8,.6);
  const px=6.2;D.push(box(3.2,11,.9,px,5.5,-.9,'#f6f4ee'),box(3.5,.6,1.2,px,11.1,-.9,'#1f8a5d'),box(1.9,.55,1.0,px,9.4,-.9,'#1f8a5d'),box(.55,1.9,1.0,px,9.4,-.9,'#1f8a5d'));for(const s of[1,-1])g.add(sign(['โรงพยาบาล','ชลบุรี'],3,3,null,'#0d6b47',px,6.6,-.9+s*.48,{ry:s>0?0:Math.PI}));addBlock(...w(px,-.9),o.rot,1.7,.6)}
 // รั้ว ป้อมยาม ประตู
 const fence=(a,b)=>{if(b-a<1)return;D.push(box(b-a,.75,.35,(a+b)/2,.45,-.9,'#e6e1d5'),box(b-a,.07,.07,(a+b)/2,1.5,-.9,'#2f6f57'));for(let x=a+.3;x<b;x+=.9)D.push(box(.06,.75,.06,x,1.15,-.9,'#2f6f57'));addBlock(...w((a+b)/2,-.9),o.rot,(b-a)/2,.25)};
 fence(x0+1,GATE-7);fence(GATE+6.5,EXIT-7);fence(EXIT+6.5,x1-1);for(const x of[GATE-7,GATE+6.5,EXIT-7,EXIT+6])D.push(box(.9,3,.9,x,1.5,-.9,'#efeadf'),box(1.1,.25,1.1,x,3.1,-.9,'#1f8a5d'));
 {const x=EXIT+7.4;D.push(box(2.2,2.5,2.2,x,1.3,-4,'#f0ede4'),box(2.25,.9,1.5,x,1.7,-4,'#26424c'),box(3,.2,3,x,2.65,-4,'#1f8a5d'))}
 for(const[x,t,c]of[[GATE-9.2,'ทางเข้า','#0c4da2'],[EXIT+8.2,'ทางออก','#c8211c']]){D.push(cyl(.05,.05,2.6,x,1.3,.1,'#999',0,0,6));g.add(sign(t,2.4,.8,c,'#fff',x,2.5,.2))}
 // สะพานลอยสีฟ้าข้ามสุขุมวิท
 {const x=loc([762,860])[0],len=27,zc=14.4,bl='#3f93c4';D.push(box(2.6,.35,len,x,6.6,zc,'#c9ccc9'),box(.12,1.1,len,x-1.25,7.3,zc,bl),box(.12,1.1,len,x+1.25,7.3,zc,bl),box(3.1,.16,len,x,9.5,zc,bl));for(let z=zc-len/2+.5;z<=zc+len/2;z+=4.1)for(const s of[-1.2,1.2])D.push(box(.12,2.8,.12,x+s,8.1,z,bl));for(const z of[zc-len/2+1.2,zc,zc+len/2-1.2])D.push(box(.9,6.5,.9,x,3.25,z,'#b9bab5'));
  for(const[z,s]of[[zc-len/2+1.2,1],[zc+len/2-1.2,1]]){const st=box(10.4,.3,1.9,0,0,0,'#c9ccc9',0,0,-.68),r1=box(10.4,.9,.08,0,.6,.95,bl,0,0,-.68),r2=box(10.4,.9,.08,0,.6,-.95,bl,0,0,-.68);for(const q of[st,r1,r2]){q.translate(x+s*5.1,3.4,z);D.push(q)}}
  g.add(sign('ข้ามถนน ใช้สะพานลอย',9,1,'#0c4da2','#fff',x-1.4,7.3,zc-6,{ry:-Math.PI/2}),sign('โรงพยาบาลชลบุรี',9,1,'#0c4da2','#fff',x+1.4,7.3,zc-6,{ry:Math.PI/2}))}
 // ที่ก่อสร้างอาคาร OPD ใหม่
 {const Q=[[835,518],[992,566],[955,690],[803,645]].map(loc),cx=Q.reduce((s,p)=>s+p[0],0)/4,cz=Q.reduce((s,p)=>s+p[1],0)/4,hw=21.5,hd=17.5;D.push(box(hw*2,.1,hd*2,cx,.13,cz,'#a98b62'));for(const s of[-1,1]){D.push(box(hw*2,2.2,.12,cx,1.2,cz+s*hd,'#3c8f5a'),box(.12,2.2,hd*2,cx+s*hw,1.2,cz,'#3c8f5a'))}for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)D.push(box(.8,3.4+((i+j)&1)*1.5,.8,cx+i*7.4,2,cz+j*10,'#b3b0a7'));D.push(box(30,.4,11,cx,3.8,cz-5,'#c2bfb6'));addBlock(...w(cx,cz),o.rot,hw,hd);g.add(sign('พื้นที่ก่อสร้าง อาคาร OPD ใหม่',17,1.6,'#f0b91f','#1b1b1b',cx,1.4,cz+hd+.1));
  const y='#e8b21c',tx=cx-13,tz=cz-11;D.push(box(1.1,44,1.1,tx,22,tz,y),box(34,1,1,tx+10,43.4,tz,y),box(.6,5,.6,tx,46,tz,y),box(2.4,1.8,1.5,tx-5.6,42.4,tz,'#8d8a82'),box(.06,16,.06,tx+20,35,tz,'#333'),box(1.6,1.6,1.4,tx+.9,41.8,tz+.9,'#dfe5e8'))}
 // สวน ต้นไม้ รถจอด
 const gr=[];for(const[x,y,a,b]of GREEN){const[c,d]=loc([x,y]);gr.push(box(a*K*1.0,.12,b*K,c,.14,d,'#6f9a45'));const n=Math.max(1,a*b/340|0);for(let i=0;i<n;i++){const X0=c+(rnd()-.5)*a*K*.8,Z0=d+(rnd()-.5)*b*K*.8,[p,q]=w(X0,Z0);if(Z0<-2&&X0<x1-1)put(rnd()<.25?'palm':'tree',p,.1,q,rnd()*6,.7+rnd()*.4,.8+rnd()*.4,.7+rnd()*.4,pick(TR))}}add(mergeGeometries(gr),vc,0);
 {const[x,z]=loc([722,812]);const[p,q]=w(x+3,z-.5);put('tree',p,.1,q,1,1.7,1.5,1.7,'#5f8c38')} // ต้นไทรหน้า รพ.
 const park=(p,q,n,r)=>{const[a,b]=loc(p),[c,d]=loc(q);for(let i=0;i<n;i++)if(rnd()<.82){const t=(i+.5)/n,[X0,Z0]=w(a+(c-a)*t,b+(d-b)*t);put('pk_'+pick(['sedan','sedan','pickup','sport']),X0,.14,Z0,o.rot+r,1,1,1,pick(NC));addBlock(X0,Z0,o.rot+r,.9,2.2)}};
 park([455,690],[540,716],8,0);park([815,690],[960,733],14,0);for(const y of[150,182,40,72,104])park([512+(182-y)*.28,y],[592+(182-y)*.28,y+23],8,0);park([870,162],[1000,196],11,0);
 for(let i=0;i<9;i++){const[a,b]=loc([436+i*1.5,600+i*7]),[p,q]=w(a+1.5,b);put('pk_moto',p,.14,q,o.rot+1.57,1,1,1,pick(NC))}
 for(const p of[[700,735],[800,850],[640,695],[880,850],[1075,560],[700,395],[930,345],[610,300],[1030,730]]){const[a,b]=loc(p),[c,d]=w(a,b);put('lamp',c,.1,d,o.rot);put('pool',c,.16,d,0)}
 add(mergeGeometries(D),vc);const lm=std({map:at,roughness:.6,emissive:'#fff',emissiveMap:at,emissiveIntensity:0});W.night.push(lm);add(mergeGeometries(lab),lm,0);
 W.plan=plan;W.inPath=inPath.map(p=>w(...p));W.outPath=outPath.map(p=>w(...p));W.er=w(...ER);W.gate=w(GATE,0);
}
