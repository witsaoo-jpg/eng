// แผนที่: สร้างจากสูตรล้วน ใช้เฉพาะ + - * / sqrt เพื่อให้ทุกเครื่องได้ค่าตรงกันทุกบิต
export const CELL=3,N=128,SIZE=CELL*N,HALF=SIZE/2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const hs=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return mix(mix(hs(i,j),hs(i+1,j),a),mix(hs(i,j+1),hs(i+1,j+1),a),b)*2-1};
export const noise=vn;
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1),ex=x-a[0]-dx*t,ez=z-a[1]-dz*t;return Math.sqrt(ex*ex+ez*ez)};
export const lineD=(x,z,L)=>{let m=1e9;for(let i=1;i<L.length;i++){const d=segD(x,z,L[i-1],L[i]);if(d<m)m=d}return m};
// เส้นโค้งผ่านจุด (Catmull-Rom)
const curve=(P,closed,n=6)=>{const o=[],m=P.length,g=i=>closed?P[(i+m)%m]:P[cl(i,0,m-1)];for(let i=0;i<(closed?m:m-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}o.push(closed?o[0].slice():P[m-1].slice());return o};
const r2=([x,z])=>[-x,-z],r4=([x,z])=>[-z,x];
const rotN=(p,k,f)=>{for(let i=0;i<k;i++)p=f(p);return p};

function isle(){// เกาะเมือง: เมืองอยู่กลาง น้ำล้อม ข้าศึกมาจากฝั่งนอก
 const loop=curve([[-118,-18],[-101,-58],[-56,-78],[-4,-72],[50,-82],[99,-64],[121,-18],[117,32],[84,68],[32,61],[-20,73],[-74,65],[-111,28]],1,5);
 const R=[{l:loop,w:13},{l:curve([[-101,-58],[-130,-92],[-150,-140],[-196,-170]],0),w:13},{l:curve([[50,-82],[64,-120],[60,-160],[76,-196]],0),w:9},{l:curve([[121,-18],[150,-34],[170,-28],[196,-44]],0),w:9},{l:curve([[84,68],[104,104],[98,150],[112,196]],0),w:15}];
 const bridges=[{x:-4,z:-72,l:36,d:1},{x:119,z:8,l:36,d:0},{x:-20,z:73,l:36,d:1},{x:-116,z:6,l:36,d:0},{x:62,z:-138,l:28,d:0},{x:102,z:128,l:40,d:0}];
 const roads=[[[-104,6],[-60,4],[-6,2],[60,6],[107,8]],[[-4,-60],[-6,2],[-20,60]],[[-4,-86],[-10,-120],[-22,-150]],[[131,8],[150,30],[156,70]],[[-20,86],[-30,116],[-40,150]],[[-129,6],[-150,10],[-160,40]],[[-10,-120],[40,-138],[62,-138],[110,-132],[140,-100]],[[-30,116],[30,130],[80,128],[124,128],[150,110],[156,70]],[[-22,-150],[-80,-150],[-110,-120]]];
 const wall=curve([[-98,-16],[-84,-44],[-50,-61],[-4,-56],[46,-65],[84,-50],[102,-14],[98,26],[74,50],[32,45],[-20,56],[-68,49],[-93,22]],1,5);
 return{name:'เกาะเมืองอยุธยา',R,bridges,fords:[],roads,wall,gates:[[-4,-57],[101,8],[-20,56],[-97,6]],
  bases:[{x:-8,z:18,c:1},{x:-62,z:-22,c:1},{x:62,z:-24,c:1},{x:-22,z:-158},{x:152,z:82},{x:-156,z:52}],
  mounds:[[-150,-60,20,2.4],[20,-168,22,2.2],[160,-110,22,2.6],[40,160,22,2.4],[-110,140,24,2.6]],
  pts:[[-64,28,'na'],[52,26,'mai'],[-70,-110,'na'],[36,-112,'mai'],[156,14,'na'],[60,102,'na'],[-86,108,'mai'],[-160,-14,'mai'],[130,-86,'na']],
  ruins:[['san',-38,-30,1],['prang',30,-34,1],['viharn',9,-34,.82],['chedi',74,24,.8],['prang',-162,96,1.15],['chedi',70,-170,1],['viharn',150,-150,1],['chedi',14,150,.9]],nz:p=>vn(p[0],p[1])}}
function banks(){// สองฝั่งเจ้าพระยา: หมุน 180 องศาแล้วเหมือนเดิม
 const h=curve([[0,0],[16,-34],[22,-70],[4,-112],[-14,-150],[-8,-200]],0),riv=h.slice().reverse().map(r2).slice(0,-1).reverse(),L=[...h.slice().reverse(),...h.map(r2).slice(1)];
 const S=a=>[...a,...a.map(r2)],Q=a=>[...a,...a.map(o=>[...r2(o),...o.slice(2)])],Qr=a=>[...a,...a.map(o=>[o[0],-o[1],-o[2],o[3]])];
 const roads=[[[-132,44],[-80,30],[-18,0],[18,0]],[[-132,44],[-110,-30],[-70,-90],[-24,-112],[6,-112]],[[-80,30],[-60,84],[-28,112]]];
 return{name:'สองฝั่งเจ้าพระยา',R:[{l:L,w:14}],bridges:[{x:0,z:0,l:42,d:0}],fords:[[4,-112,13],[-4,112,13]],roads:[...roads,...roads.map(a=>a.map(r2))],
  bases:[{x:-140,z:48},{x:140,z:-48},{x:-140,z:-70},{x:140,z:70}],mounds:Q([[-70,-20,22,2.4],[-60,150,24,2.4],[-160,-140,24,2.4]]),
  pts:Q([[-92,-6,'na'],[-48,60,'mai'],[-72,-122,'na'],[-120,120,'mai']]),ruins:Qr([['prang',-46,-56,1],['chedi',-104,86,.8]]),sym:2,nz:p=>(vn(p[0],p[1])+vn(-p[0],-p[1]))*.7}}
function four(){// สี่ทัพล้อมบึง: หมุน 90 องศาแล้วเหมือนเดิม
 const ring=[],K=[[52,0],[48,22],[36.8,36.8],[22,48]];for(let i=0;i<4;i++)for(const p of K)ring.push(rotN(p,i,r4));ring.push(ring[0]);
 const arm=[[52,0],[90,6],[130,-6],[200,0]],arms=[0,1,2,3].map(i=>({l:curve(arm.map(p=>rotN(p,i,r4)),0),w:10}));
 const Q=a=>[0,1,2,3].flatMap(i=>a.map(o=>[...rotN([o[0],o[1]],i,r4),...o.slice(2)]));
 const rd=[[[128,-128],[80,-80],[37,-37],[14,-14]],[[128,-128],[134,-60],[132,-6],[134,60]],[[128,-128],[100,-60],[90,-20]]],roads=[0,1,2,3].flatMap(i=>rd.map(l=>l.map(p=>rotN(p,i,r4))));
 return{name:'สี่ทัพกลางบึง',R:[{l:ring,w:12},...arms],bridges:[0,1,2,3].map(i=>{const p=rotN([132,-5],i,r4);return{x:p[0],z:p[1],l:32,d:i%2?0:1}}),fords:Q([[36.8,-36.8,12]]),roads,
  bases:[[-134,134],[134,-134],[134,134],[-134,-134]].map(p=>({x:p[0],z:p[1]})),mounds:Q([[84,-140,20,2.4],[70,-44,14,1.8]]),pts:[...Q([[86,-104,'na'],[166,-60,'mai']]),[14,-14,'tha'],[-14,14,'tha']],ruins:[['prang',0,0,1.1],...[0,1,2,3].map(i=>['chedi',...rotN([110,-34],i,r4),.7])],sym:4,nz:p=>{let s=0;for(let i=0;i<4;i++){s+=vn(p[0],p[1]);p=r4(p)}return s*.5}}}
const DEF={isle,banks,four};
export const MAPS={isle:{n:'เกาะเมืองอยุธยา',d:'เมืองอยู่กลางเกาะ มีกำแพงและแม่น้ำล้อม',max:6},banks:{n:'สองฝั่งเจ้าพระยา',d:'แม่น้ำคั่นกลาง ข้ามได้ที่สะพานและหาดตื้น',max:4},four:{n:'สี่ทัพกลางบึง',d:'สี่ค่ายสี่มุม แย่งเกาะกลางบึง',max:4}};
const cache={};
export function makeMap(id){if(cache[id])return cache[id];const D=DEF[id](),V=N+1,h=new Float32Array(V*V),road=new Float32Array(V*V),padi=new Float32Array(V*V),riv=new Float32Array(V*V);
 const spots=[...D.bases.map(b=>[b.x,b.z,b.c?26:34]),...D.pts.map(p=>[p[0],p[1],10]),...D.ruins.map(p=>[p[1],p[2],(p[0]==='san'?24:17)*p[3]])];
 for(let j=0;j<V;j++)for(let i=0;i<V;i++){const x=i*CELL-HALF,z=j*CELL-HALF,k=j*V+i,nz=(f,o)=>D.nz([x/f+o,z/f+(D.sym?o:o*1.7)]);
  const n=(f,s)=>D.sym?D.nz([x/f,z/f]):vn(x/f+s,z/f-s);
  let y=1.55+.4*n(58,11)+.2*n(19,5);const pd=sm(.02,.22,n(66,31))*(1-0);y=mix(y,.74+.05*n(9,3),pd);let pv=pd;
  for(const m of D.mounds){const dx=x-m[0],dz=z-m[1],d=Math.sqrt(dx*dx+dz*dz);y+=m[3]*(1-sm(0,m[2],d));pv*=sm(m[2]*.6,m[2]*1.1,d)}
  for(const s of spots){const dx=x-s[0],dz=z-s[1],t=1-sm(s[2],s[2]+12,Math.sqrt(dx*dx+dz*dz));y=mix(y,Math.max(y,2.25),t);pv*=1-t}
  if(D.wall){/* ในกำแพงยกพื้นให้พ้นน้ำเป็นส่วนใหญ่ */const ins=inside(x,z,D.wall)?sm(0,10,lineD(x,z,D.wall)):0;y=mix(y,Math.max(y,2),ins*.9);pv*=1-ins*.75}
  let rd=1e9;for(const l of D.roads){const d=lineD(x,z,l);if(d<rd)rd=d}const rt=1-sm(2.4,7,rd);y=mix(y,Math.max(y,2.2),rt);pv*=1-rt;
  let rv=-1e9;for(const r of D.R){const d=r.w-lineD(x,z,r.l);if(d>rv)rv=d}let fd=0;for(const f of D.fords){const dx=x-f[0],dz=z-f[1];fd=Math.max(fd,1-sm(f[2]*.6,f[2],Math.sqrt(dx*dx+dz*dz)))}
  const c=sm(-4.5,4.5,rv);y=mix(y,mix(-4.2,-.28,fd),c);pv*=1-c;h[k]=y;road[k]=1-sm(1.6,3.4,rd);road[k]*=1-c;padi[k]=pv;riv[k]=c}
 const cell=new Float32Array(N*N),blk=new Uint8Array(N*N),brg=new Uint8Array(N*N),rvc=new Uint8Array(N*N);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*V+i,c=j*N+i;cell[c]=(h[k]+h[k+1]+h[k+V]+h[k+V+1])/4;rvc[c]=(riv[k]+riv[k+1]+riv[k+V]+riv[k+V+1])/4>.5?1:0;if(i<2||j<2||i>N-3||j>N-3)blk[c]=1}
 const ctr=c=>[(c%N+.5)*CELL-HALF,(Math.floor(c/N)+.5)*CELL-HALF];
 for(let c=0;c<N*N;c++){const[x,z]=ctr(c);for(const b of D.bridges){const u=b.d?z-b.z:x-b.x,v=b.d?x-b.x:z-b.z;if(Math.abs(u)<=b.l/2+1&&Math.abs(v)<=4.6)brg[c]=1}
  if(D.wall&&lineD(x,z,D.wall)<2.2){let g=0;for(const q of D.gates){const dx=x-q[0],dz=z-q[1];if(dx*dx+dz*dz<72)g=1}if(!g)blk[c]=1}
  for(const r of D.ruins){const s=(r[0]==='san'?[19,8]:r[0]==='viharn'?[9,6.5]:[8,8]);if(Math.abs(x-r[1])<s[0]*r[3]&&Math.abs(z-r[2])<s[1]*r[3])blk[c]=2}}
 // ต้นไม้: ประดับ วางนอกถนน ฐาน และน้ำ
 const trees=[];for(let j=0;j<64;j++)for(let i=0;i<64;i++){const u=hs(i*7+3,j*13+1),x=(i+.5+(hs(i,j)-.5)*.9)*6-HALF,z=(j+.5+(hs(j,i+99)-.5)*.9)*6-HALF,k=Math.round((z+HALF)/CELL)*V+Math.round((x+HALF)/CELL);if(road[k]>.02||riv[k]>.35||h[k]<.95||Math.abs(x)>HALF-3||Math.abs(z)>HALF-3)continue;let bad=0;for(const s of spots){const dx=x-s[0],dz=z-s[1];if(dx*dx+dz*dz<(s[2]+2)*(s[2]+2))bad=1}if(D.wall&&lineD(x,z,D.wall)<4)bad=1;if(bad)continue;const den=vn(x/34+7,z/34-3)+.18+(riv[k]>.02?.35:0);if(den>u*1.25)trees.push([x,z,hs(i+500,j),hs(i,j+500)])}
 return cache[id]={id,...D,h,road,padi,riv,cell,blk,brg,rvc,trees,V}}
function inside(x,z,L){let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
export function hAt(M,x,z){const V=M.V,u=cl((x+HALF)/CELL,0,N-.001),v=cl((z+HALF)/CELL,0,N-.001),i=Math.floor(u),j=Math.floor(v),k=j*V+i,a=u-i,b=v-j;return mix(mix(M.h[k],M.h[k+1],a),mix(M.h[k+V],M.h[k+V+1],a),b)}
