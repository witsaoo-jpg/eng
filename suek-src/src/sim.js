// กติกาเกม: ชุดเดียวกันทั้งในมือถือและบนเซิร์ฟเวอร์ เดินทีละ 0.1 วินาที ผลต้องตรงกันทุกเครื่อง
import{CELL,N,HALF,SIZE,makeMap,hAt}from'./map.js';
export const DT=.1,VN=64,VC=SIZE/VN;
const cl=(v,a,b)=>v<a?a:v>b?b:v,sq=Math.sqrt;
/* c ชั้นเกราะ: i ราบ s หอก a ธนู h ม้า e ช้าง g ปืน b เรือ B อาคาร | m แบบเดิน 0 เท้า 1 ช้าง 2 เรือ */
export const UK={
 dab:{n:'ทหารดาบ',c:'i',m:0,hp:95,d:11,cd:10,r:1.9,sp:4.2,si:26,rad:.8,cost:[50,0],pop:1,t:70,vs:{s:1.5,B:.55},d1:'ถูก แข็งแรง ชนะทหารหอก'},
 hok:{n:'ทหารหอก',c:'s',m:0,hp:80,d:9,cd:11,r:2.7,sp:4,si:26,rad:.8,cost:[45,10],pop:1,t:75,vs:{h:2.4,e:3.8,B:.45},d1:'ชนะช้างและม้า'},
 tha:{n:'พลธนู',c:'a',m:0,hp:54,d:11,cd:14,r:24,sp:4.1,si:30,rad:.8,cost:[40,30],pop:1,t:85,vs:{s:1.35,e:.55,B:.18},ar:'arw',d1:'ยิงไกล ยิงข้ามน้ำได้'},
 mo:{n:'หมอหลวง',c:'a',m:0,hp:60,d:0,cd:10,r:8,sp:4.2,si:24,rad:.8,cost:[70,20],pop:1,t:110,vs:{},lv:2,d1:'รักษาทหารที่อยู่ใกล้'},
 ma:{n:'ม้าเร็ว',c:'h',m:0,hp:125,d:15,cd:10,r:2.4,sp:8.6,si:42,rad:1.3,cost:[80,25],pop:2,t:110,vs:{a:2,g:2.2,B:.5},d1:'เร็วที่สุด ชนะธนูและปืนใหญ่'},
 chang:{n:'ช้างศึก',c:'e',m:1,hp:600,d:42,cd:19,r:3.8,sp:3.3,si:30,rad:2.3,cost:[230,80],pop:5,t:260,vs:{B:1.7,s:.5,i:.85},spl:3,lv:2,d1:'พลังมาก ลุยน้ำท่วมได้ แพ้ทหารหอก'},
 puen:{n:'ปืนใหญ่',c:'g',m:0,hp:110,d:80,cd:52,r:50,mn:9,sp:2.4,si:26,rad:1.6,cost:[90,190],pop:4,t:260,vs:{B:2.8,e:1,b:1.4,i:.36,s:.36,a:.4,h:.45},spl:3.2,ar:'bal',lv:3,d1:'ยิงไกลมาก เหมาะรื้อค่าย ช้าและบอบบาง'},
 ruea:{n:'เรือรบ',c:'b',m:2,hp:340,d:34,cd:27,r:36,sp:6.4,si:38,rad:2.6,cost:[80,150],pop:3,t:200,vs:{B:1.5,b:1.2},spl:2.2,ar:'bal',lv:2,d1:'แล่นในแม่น้ำ หน้าน้ำแล่นเข้าทุ่งนาได้'},
 kw:{n:'เกวียนข้าว',c:'i',m:0,hp:260,d:0,cd:10,r:1,sp:2.5,si:20,rad:1.7,cost:[0,0],pop:0,t:10,vs:{},d1:'คุ้มกันให้ถึงพลับพลา'}};
export const BK={
 hq:{n:'พลับพลา',w:5,h:5,hp:2800,cost:[600,600],t:600,si:44,d1:'หัวใจของค่าย เสียแล้วแพ้'},
 yung:{n:'ยุ้งข้าว',w:3,h:3,hp:620,cost:[0,70],t:110,si:20,max:8,d1:'ได้ข้าวเพิ่ม และเลี้ยงทหารได้อีก 9 คน'},
 fuek:{n:'โรงฝึกทหาร',w:4,h:4,hp:950,cost:[0,110],t:150,si:24,tr:['dab','hok','tha','mo'],d1:'ฝึกทหารราบ พลธนู และหมอหลวง'},
 pom:{n:'ป้อมปืน',w:2,h:2,hp:1050,cost:[20,140],t:170,si:36,d:40,cd:30,r:33,spl:2,vs:{B:.5},max:8,d1:'ยิงข้าศึกที่เข้าใกล้เอง'},
 pha:{n:'เพนียดช้าง',w:5,h:4,hp:1200,cost:[60,180],t:220,si:24,tr:['ma','chang'],lv:2,d1:'ฝึกม้าเร็วและช้างศึก'},
 uthu:{n:'อู่เรือ',w:4,h:4,hp:1000,cost:[20,170],t:200,si:26,tr:['ruea'],lv:2,wat:1,d1:'ต่อเรือรบ ต้องสร้างริมแม่น้ำ'},
 lo:{n:'โรงหล่อปืน',w:4,h:3,hp:900,cost:[60,220],t:240,si:22,tr:['puen'],lv:3,d1:'หล่อปืนใหญ่'}};
export const UPG=[null,null,[150,180,300],[260,320,450]];
export const PT={na:{n:'ทุ่งนา',g:[56,0]},mai:{n:'ลานไม้',g:[0,56]},tha:{n:'ท่าน้ำ',g:[40,40]}};
export const SEA=[['dry',2100],['rise',300],['flood',1050],['fall',300]],WLV=6,WHI=1.72;
export const AIL=[{n:'หัดเล่น',inc:.62,ev:60,w:[8,14],mx:26,gr:.5},{n:'ปกติ',inc:.9,ev:32,w:[12,24],mx:46,gr:.75},{n:'ขุนศึก',inc:1.15,ev:18,w:[16,36],mx:70,gr:1}];
const ukI=Object.keys(UK),bkI=Object.keys(BK);
const DX=[1,1,0,-1,-1,-1,0,1],DZ=[0,1,1,1,0,-1,-1,-1];
export const cellOf=(x,z)=>cl(Math.floor((z+HALF)/CELL),0,N-1)*N+cl(Math.floor((x+HALF)/CELL),0,N-1);
const cx=c=>(c%N+.5)*CELL-HALF,cz=c=>(Math.floor(c/N)+.5)*CELL-HALF;

export class Sim{
 constructor(o){this.o=o;this.M=makeMap(o.map);this.t=0;this.rs=(o.seed|0)||1;this.id=1;this.U=[];this.B=[];this.S=[];this.ev=[];this.over=null;this.ver=1;
  this.P=o.players.map((p,i)=>({i,n:p.n,tm:p.tm,ai:p.ai==null?-1:p.ai,nat:p.nat?1:0,col:p.col,r:p.r==null?260:p.r,w:p.w==null?260:p.w,lv:p.lv||1,up:0,out:0,ret:0,kil:0,mk:0,A:{}}));
  this.pts=this.M.pts.map((p,i)=>({i,x:p[0],z:p[1],k:p[2],o:-1,by:-1,pg:0}));this.sea=0;this.st=0;this.wl=0;this.bl=new Uint8Array(N*N);this.init();
  if(o.setup)o.setup(this);else this.P.forEach((p,i)=>{const b=this.M.bases[o.players[i].base==null?i:o.players[i].base];this.camp(p.i,b.x,b.z)});this.vis();}
 init(){const T=this.M;this.F=new Map();this.byId=new Map();for(const u of this.U)this.byId.set(u.id,u);for(const b of this.B)this.byId.set(b.id,b);this.teams=[...new Set(this.P.map(p=>p.tm))].sort((a,b)=>a-b);this.V={};for(const t of this.teams)this.V[t]=new Uint8Array(VN*VN).fill(1);this.pass=[new Uint8Array(N*N),new Uint8Array(N*N),new Uint8Array(N*N)];this.reblock()}
 rnd(){let a=this.rs=this.rs+0x6D2B79F5|0,t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
 get W(){return this.wl/WLV*WHI}
 /* ค่าเดินทางต่อช่อง: 0 คือผ่านไม่ได้ */
 reblock(){this.ver++;this.F.clear();this.bl.fill(0);for(const b of this.B){for(let j=0;j<b.h;j++)for(let i=0;i<b.w;i++)this.bl[(b.cz+j)*N+b.cx+i]=1}
  const M=this.M,W=this.W;for(let c=0;c<N*N;c++){const st=M.blk[c]||this.bl[c],d=W-M.cell[c],g=M.brg[c];this.pass[0][c]=st?0:g?1:d<.5?1:d<1.5&&!M.rvc[c]?6:d<.55?2:0;this.pass[1][c]=st?0:g?1:d<.4?1:d<1.75?2:0;this.pass[2][c]=st?0:d>.8||g?1:M.cell[c]<1.35&&!st?60:0}}
 near(m,c,mx=26,wet){const P=this.pass[m],ok=q=>P[q]&&(m!==2||P[q]===1);if(ok(c))return c;const x=c%N,z=Math.floor(c/N);let b=-1,bd=1e9;for(let r=1;r<mx;r++){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.abs(i)!==r&&Math.abs(j)!==r)continue;const a=x+i,e=z+j;if(a<0||e<0||a>=N||e>=N)continue;const q=e*N+a;if(ok(q)&&i*i+j*j<bd){bd=i*i+j*j;b=q}}if(b>=0&&r*r>=bd*.5)return b}return b}
 /* สนามทิศทาง: คำนวณครั้งเดียวต่อจุดหมาย ทหารทั้งกองใช้ร่วมกัน */
 field(m,dst){const key=m*N*N+dst;let f=this.F.get(key);if(f)return f;if(this.F.size>90)this.F.delete(this.F.keys().next().value);const P=this.pass[m],D=new Int32Array(N*N).fill(1<<29);f=new Uint8Array(N*N).fill(255);const K=512,bk=Array.from({length:K},()=>[]);let cnt=1,cur=0;D[dst]=0;bk[0].push(dst);f[dst]=8;
  while(cnt>0){const L=bk[cur%K];if(!L.length){cur++;continue}const c=L.pop();cnt--;if(D[c]!==cur)continue;const x=c%N,z=(c-x)/N;for(let k=0;k<8;k++){const a=x+DX[k],e=z+DZ[k];if(a<0||e<0||a>=N||e>=N)continue;const q=e*N+a,pc=P[q];if(!pc)continue;if(k&1&&(!P[z*N+a]||!P[e*N+x]))continue;const nd=cur+(k&1?7:5)*Math.min(pc,60);if(nd<D[q]){D[q]=nd;f[q]=(k+4)%8;bk[nd%K].push(q);cnt++}}}
  this.F.set(key,f);return f}
 clear(m,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,L=sq(dx*dx+dz*dz),n=Math.ceil(L/1.5),P=this.pass[m],p0=P[cellOf(ax,az)]||9;for(let i=1;i<=n;i++){const v=P[cellOf(ax+dx*i/n,az+dz*i/n)];if(!v||v>p0+1)return false}return true}
 camp(o,x,z){const b=this.build(o,'hq',Math.floor((x+HALF)/CELL)-2,Math.floor((z+HALF)/CELL)-2,1);const s=x<0?1:-1;for(let i=0;i<4;i++)this.unit(o,'dab',x+s*(10+i*2),z+9);for(let i=0;i<2;i++)this.unit(o,'tha',x+s*(11+i*3),z+12);return b}
 unit(o,k,x,z){const K=UK[k],c=this.near(K.m,cellOf(x,z));if(this.pass[K.m][cellOf(x,z)]!==1&&c>=0){x=cx(c);z=cz(c)}const u={id:this.id++,o,k,x,z,hx:0,hz:1,hp:K.hp,cd:0,or:'',tx:x,tz:z,gx:x,gz:z,tg:0,ax:x,az:z,mv:0,at:0,stk:0,hold:0};this.U.push(u);this.byId.set(u.id,u);return u}
 build(o,k,cxx,czz,done){const K=BK[k],b={id:this.id++,o,k,bld:1,cx:cxx,cz:czz,w:K.w,h:K.h,x:(cxx+K.w/2)*CELL-HALF,z:(czz+K.h/2)*CELL-HALF,hp:done?K.hp:K.hp*.1,pg:done?K.t:0,q:[],qt:0,rx:null,rz:null,cd:0,tg:0,hit:-99};this.B.push(b);this.byId.set(b.id,b);this.reblock();
  for(const u of this.U)if(!this.pass[UK[u.k].m][cellOf(u.x,u.z)]){const c=this.near(UK[u.k].m,cellOf(u.x,u.z));if(c>=0){u.x=cx(c);u.z=cz(c)}}return b}
 done(b){return b.pg>=BK[b.k].t}
 pop(o){let n=0;for(const u of this.U)if(u.o===o)n+=UK[u.k].pop;for(const b of this.B)if(b.o===o)for(const q of b.q)n+=UK[q].pop;return n}
 cap(o){let n=20;for(const b of this.B)if(b.o===o&&b.k==='yung'&&this.done(b))n+=9;return Math.min(80,n)}
 inc(o){let r=112,w=80;for(const b of this.B)if(b.o===o&&b.k==='yung'&&this.done(b))r+=22;for(const p of this.pts)if(p.o===o){r+=PT[p.k].g[0];w+=PT[p.k].g[1]}const a=this.P[o].ai;const m=a>=0?AIL[a].inc:1;return[r*m,w*m]}
 cnt(o,k){let n=0;for(const b of this.B)if(b.o===o&&b.k===k)n++;return n}
 can(o,k,x,z){// วางอาคารได้ไหม คืนเหตุผลถ้าไม่ได้
  const K=BK[k],p=this.P[o],M=this.M;if(!K||!p||k==='hq'&&this.cnt(o,'hq'))return'สร้างไม่ได้';if((K.lv||1)>p.lv)return'ต้องยกระดับพลับพลาก่อน';if(K.max&&this.cnt(o,k)>=K.max)return'สร้างครบจำนวนแล้ว';if(p.r<K.cost[0])return'ข้าวไม่พอ';if(p.w<K.cost[1])return'ไม้ไม่พอ';
  if(x<3||z<3||x+K.w>N-3||z+K.h>N-3)return'ใกล้ขอบแผนที่เกินไป';const px=(x+K.w/2)*CELL-HALF,pz=(z+K.h/2)*CELL-HALF;let nr=0;for(const b of this.B)if(b.o===o&&this.done(b)){const dx=b.x-px,dz=b.z-pz;if(dx*dx+dz*dz<(b.k==='hq'?3600:1300))nr=1}if(!nr)return'ไกลค่ายเกินไป';
  let wat=0;for(let j=-1;j<=K.h;j++)for(let i=-1;i<=K.w;i++){const c=(z+j)*N+x+i,inn=i>=0&&j>=0&&i<K.w&&j<K.h;if(this.bl[c])return'ติดอาคารอื่น';if(inn&&(M.blk[c]||M.brg[c]||M.rvc[c]))return'พื้นที่นี้สร้างไม่ได้';if(inn&&M.cell[c]<.5)return'พื้นที่ต่ำเกินไป'}
  for(const q of this.pts){const dx=q.x-px,dz=q.z-pz;if(dx*dx+dz*dz<100)return'ใกล้ธงเกินไป'}for(const u of this.U)if(u.o!==o){const dx=u.x-px,dz=u.z-pz;if(dx*dx+dz*dz<60&&this.P[u.o].tm!==p.tm)return'มีข้าศึกอยู่ตรงนี้'}
  if(K.wat){for(let j=-4;j<K.h+4;j++)for(let i=-4;i<K.w+4;i++){const a=x+i,e=z+j;if(a>=0&&e>=0&&a<N&&e<N&&M.rvc[e*N+a]&&M.cell[e*N+a]<-1)wat++}if(wat<6)return'ต้องอยู่ริมแม่น้ำ'}return''}
 /* คำสั่งจากผู้เล่น ตรวจทุกค่าก่อนใช้ */
 cmd(o,c){const p=this.P[o];if(!p||p.out||this.over||!c)return;const num=v=>typeof v==='number'&&isFinite(v),us=()=>Array.isArray(c.u)?c.u.slice(0,120).map(i=>this.byId.get(i)).filter(u=>u&&!u.bld&&u.o===o):[],bb=()=>{const b=this.byId.get(c.b);return b&&b.bld&&b.o===o?b:null};
  if(c.t==='mv'&&num(c.x)&&num(c.z))this.move(us(),cl(c.x,-HALF+8,HALF-8),cl(c.z,-HALF+8,HALF-8),c.a?1:0);
  else if(c.t==='at'){const g=this.byId.get(c.g);if(g&&this.P[g.o].tm!==p.tm)for(const u of us()){if(!UK[u.k].d)continue;u.or='at';u.tg=g.id;u.hold=0}}
  else if(c.t==='st')for(const u of us()){u.or='';u.tg=0;u.ax=u.x;u.az=u.z;u.hold=c.h?1:0}
  else if(c.t==='bd'&&BK[c.k]&&Number.isInteger(c.x)&&Number.isInteger(c.z)){if(!this.can(o,c.k,c.x,c.z)){const K=BK[c.k];p.r-=K.cost[0];p.w-=K.cost[1];const b=this.build(o,c.k,c.x,c.z);this.ev.push({e:'bst',id:b.id,o})}}
  else if(c.t==='tr'&&UK[c.k]){const b=bb(),K=UK[c.k];if(b&&this.done(b)&&BK[b.k].tr&&BK[b.k].tr.includes(c.k)&&(K.lv||1)<=p.lv)for(let i=0;i<cl(c.n|0,1,5);i++){if(b.q.length>=6||p.r<K.cost[0]||p.w<K.cost[1]||this.pop(o)+K.pop>this.cap(o))break;p.r-=K.cost[0];p.w-=K.cost[1];b.q.push(c.k)}}
  else if(c.t==='ca'){const b=bb();if(b&&b.q.length){const k=b.q.pop();p.r+=UK[k].cost[0];p.w+=UK[k].cost[1];if(!b.q.length)b.qt=0}}
  else if(c.t==='ra'&&num(c.x)&&num(c.z)){const b=bb();if(b){b.rx=cl(c.x,-HALF+8,HALF-8);b.rz=cl(c.z,-HALF+8,HALF-8)}}
  else if(c.t==='up'){const L=p.lv+1,K=UPG[L];if(K&&!p.up&&p.r>=K[0]&&p.w>=K[1]&&this.cnt(o,'hq')){p.r-=K[0];p.w-=K[1];p.up=K[2]}}
  else if(c.t==='fx'){const b=bb(),K=b&&BK[b.k];if(b&&this.done(b)&&b.hp<K.hp&&p.w>=30&&!b.fx){p.w-=30;b.fx=100}}
  else if(c.t==='ex'){const f=c.k==='w'?'w':'r',g=f==='w'?'r':'w';if(p[f]>=100){p[f]-=100;p[g]=Math.min(3000,p[g]+70)}}
  else if(c.t==='_ai'){p.ai=c.v}
  else if(c.t==='gg')this.lose(o)}
 move(L,x,z,a){if(!L.length)return;const by=[[],[],[]];for(const u of L)by[UK[u.k].m].push(u);for(let m=0;m<3;m++){const A=by[m];if(!A.length)continue;const c=this.near(m,cellOf(x,z),40);if(c<0)continue;const snap=this.pass[m][cellOf(x,z)]===1,X=snap?x:cx(c),Z=snap?z:cz(c);
   // จัดแถว: ทัพหน้าอยู่หน้า ธนูและปืนอยู่หลัง
   let mx=0,mz=0,R=0;for(const u of A){mx+=u.x;mz+=u.z;R=Math.max(R,UK[u.k].rad)}mx/=A.length;mz/=A.length;let dx=X-mx,dz=Z-mz,l=sq(dx*dx+dz*dz);if(l<1){dx=0;dz=1;l=1}dx/=l;dz/=l;const w=Math.max(1,Math.ceil(sq(A.length*2.2))),sp=R*2+.9,rk=u=>UK[u.k].r>5||u.k==='mo'?1:0;A.sort((p,q)=>rk(p)-rk(q)||UK[q.k].hp-UK[p.k].hp||p.id-q.id);
   A.forEach((u,i)=>{const row=Math.floor(i/w),n=Math.min(w,A.length-row*w),s=(i%w-(n-1)/2)*sp,b=-row*sp;let tx=X+dx*b-dz*s,tz=Z+dz*b+dx*s;if(this.pass[m][cellOf(tx,tz)]!==1||!this.clear(m,X,Z,tx,tz)){tx=X;tz=Z}u.or=a?'am':'mv';u.tx=tx;u.tz=tz;u.gx=X;u.gz=Z;u.tg=0;u.stk=0;u.hold=0})}}
 lose(o){const p=this.P[o];if(p.out)return;p.out=1;for(const u of this.U)if(u.o===o&&u.hp>0){u.hp=0}for(const b of this.B)if(b.o===o&&b.hp>0)b.hp=0;this.ev.push({e:'out',o});this.chk()}
 chk(){if(this.over||this.o.noWin)return;const L=[...new Set(this.P.filter(p=>!p.out).map(p=>p.tm))];if(L.length<=1)this.over={tm:L.length?L[0]:-1,t:this.t}}
 foe(a,b){return this.P[a].tm!==this.P[b].tm}
 seen(tm,x,z){return this.V[tm][cl(Math.floor((z+HALF)/VC),0,VN-1)*VN+cl(Math.floor((x+HALF)/VC),0,VN-1)]===2}
 vis(){for(const t of this.teams){const V=this.V[t];for(let i=0;i<V.length;i++)if(V[i]===2)V[i]=1}const mk=(tm,x,z,r)=>{const V=this.V[tm],a=Math.floor((x+HALF)/VC),b=Math.floor((z+HALF)/VC),n=Math.ceil(r/VC),r2=(r/VC+.4)*(r/VC+.4);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){if(i*i+j*j>r2)continue;const p=a+i,q=b+j;if(p>=0&&q>=0&&p<VN&&q<VN)V[q*VN+p]=2}};
  for(const u of this.U)mk(this.P[u.o].tm,u.x,u.z,UK[u.k].si);for(const b of this.B)mk(this.P[b.o].tm,b.x,b.z,BK[b.k].si);for(const p of this.pts)if(p.o>=0)mk(this.P[p.o].tm,p.x,p.z,20)}
 grid(){const G=this.G=new Map();for(const u of this.U){const k=Math.floor((u.z+HALF)/8)*64+Math.floor((u.x+HALF)/8);let L=G.get(k);if(!L)G.set(k,L=[]);L.push(u)}}
 around(x,z,r,f){const a=Math.floor((x-r+HALF)/8),b=Math.floor((x+r+HALF)/8),c=Math.floor((z-r+HALF)/8),d=Math.floor((z+r+HALF)/8);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){const L=this.G.get(j*64+i);if(L)for(const u of L)f(u)}}
 dist(u,g){if(!g.bld){const dx=g.x-u.x,dz=g.z-u.z;return sq(dx*dx+dz*dz)-UK[g.k].rad*.7}const hw=g.w*CELL/2,hh=g.h*CELL/2,dx=Math.max(0,Math.abs(u.x-g.x)-hw),dz=Math.max(0,Math.abs(u.z-g.z)-hh);return sq(dx*dx+dz*dz)}
 pick(u,K,rg){const tm=this.P[u.o].tm;let b=null,bs=1e9;const ml=K.r<5;this.around(u.x,u.z,rg,e=>{if(e.hp<=0||!this.foe(u.o,e.o))return;if(ml&&e.k==='ruea'&&K.m!==1)return;const d=this.dist(u,e);if(d>rg||K.mn&&d<K.mn)return;if(d>K.si&&!this.seen(tm,e.x,e.z))return;const s=d-(K.vs[UK[e.k].c]||1)*4-(e.k==='mo'?3:0);if(s<bs){bs=s;b=e}});
  if(!b)for(const e of this.B){if(e.hp<=0||!this.foe(u.o,e.o))continue;const d=this.dist(u,e);if(d>rg||K.mn&&d<K.mn)continue;const s=d+(e.k==='pom'?-8:0);if(s<bs){bs=s;b=e}}return b}
 hurt(g,d,by,c0){if(g.hp<=0)return;const V=c0.vs[g.bld?'B':UK[g.k].c]||1;let q=d*V;if(g.bld&&!this.done(g))q*=1.3;if(g.bld&&this.t>12000)q*=Math.min(4,1+(this.t-12000)/4000);g.hp-=q;if(g.bld){if(this.t-g.hit>100)this.ev.push({e:'atk',o:g.o,x:g.x,z:g.z});g.hit=this.t}else{g.ls=this.t;if(!g.tg&&!g.or&&by&&UK[g.k].d&&this.foe(g.o,by.o))g.tg=by.id}if(g.hp<=0&&by){this.P[by.o].kil++}}
 fire(u,g,K){this.ev.push({e:'sh',a:u.id,k:u.k,x:u.x,z:u.z,gx:g.x,gz:g.z,g:g.id});if(!K.ar&&!u.bld){if(K.spl){this.splash(g.x,g.z,K,u,g)}else this.hurt(g,K.d,u,K);return}
  const d=this.dist(u,g),v=K.ar==='arw'?34:42;this.S.push({t:this.t+Math.max(1,Math.round(d/v*10)),x:g.x,z:g.z,g:g.id,o:u.o,by:u.id,k:u.k,b:u.bld?1:0})}
 splash(x,z,K,by,g){if(g)this.hurt(g,K.d,by,K);const r=K.spl;this.around(x,z,r+3,e=>{if(e===g||e.hp<=0||!this.foe(by.o,e.o))return;const dx=e.x-x,dz=e.z-z;if(dx*dx+dz*dz<(r+UK[e.k].rad)*(r+UK[e.k].rad))this.hurt(e,K.d*.5,by,K)})}
 step(cmds){this.ev=[];if(cmds)for(const c of cmds)this.cmd(c.o,c.c);if(this.over){this.t++;return}const t=++this.t;
  // ฤดูกาล
  if(!this.o.noSea){const S=this.o.sea||SEA;this.st++;if(this.sea===0&&this.st===S[0][1]-300)this.ev.push({e:'say',m:'น้ำเหนือกำลังมา อีก 30 วินาทีน้ำจะท่วมทุ่ง'});if(this.sea===2&&this.st===S[2][1]-200)this.ev.push({e:'say',m:'น้ำกำลังจะลด พาเรือกลับแม่น้ำ'});
   const w0=this.wl;if(this.sea===1)this.wl=Math.min(WLV,Math.floor(this.st/S[1][1]*(WLV+1)));if(this.sea===3)this.wl=Math.max(0,WLV-Math.floor(this.st/S[3][1]*(WLV+1)));if(this.st>=S[this.sea][1]){this.st=0;this.sea=(this.sea+1)%4;if(this.sea===2)this.wl=WLV;if(this.sea===0)this.wl=0;this.ev.push({e:'sea',s:S[this.sea][0]})}
   if(this.wl!==w0){this.reblock();for(const u of this.U){const m=UK[u.k].m;if(!this.pass[m][cellOf(u.x,u.z)]){const c=this.near(m,cellOf(u.x,u.z));if(c>=0){u.x=cx(c);u.z=cz(c)}}if(m===2&&this.pass[2][cellOf(u.x,u.z)]>1){const c=this.near(2,cellOf(u.x,u.z),40);if(c>=0){u.or='mv';u.tx=u.gx=cx(c);u.tz=u.gz=cz(c);u.tg=0}}}}}
  // เสบียง
  if(t%10===0)for(const p of this.P)if(!p.out){const[r,w]=this.inc(p.i);p.r=Math.min(3000,p.r+r/60);p.w=Math.min(3000,p.w+w/60)}
  for(const p of this.P)if(p.up&&--p.up===0){p.lv++;this.ev.push({e:'lv',o:p.i,l:p.lv})}
  // อาคาร
  this.grid();
  for(const b of this.B){const K=BK[b.k];if(b.pg<K.t){b.pg++;b.hp=Math.min(K.hp,b.hp+K.hp*.9/K.t);if(b.pg>=K.t)this.ev.push({e:'bok',id:b.id,o:b.o,k:b.k});continue}if(b.fx){b.fx--;b.hp=Math.min(K.hp,b.hp+K.hp*.003)}
   if(b.q.length){if(++b.qt>=UK[b.q[0]].t){const k=b.q.shift();b.qt=0;const s=b.z<0?1:-1,u=this.unit(b.o,k,b.x,b.z+s*(b.h*CELL/2+1.6));u.ax=u.x;u.az=u.z;this.P[b.o].mk++;if(b.rx!=null)this.move([u],b.rx,b.rz,1);this.ev.push({e:'uok',id:u.id,o:b.o,k})}}
   if(K.d){if(b.cd>0)b.cd--;else if((t+b.id)%3===0){const g=this.pick(b,{...K,si:K.si},K.r);if(g){b.tg=g.id;b.cd=K.cd;this.fire(b,g,K)}}}}
  this.grid();const U=this.U;for(const u of U)this.think(u,t);this.push();
  // กระสุนและลูกธนู
  if(this.S.length){const L=[];for(const s of this.S){if(s.t>t){L.push(s);continue}const K=s.b?BK[s.k]:UK[s.k],g=this.byId.get(s.g),by=this.byId.get(s.by)||{o:s.o,id:0};if(K.spl){this.ev.push({e:'bm',x:s.x,z:s.z,r:K.spl});let h=null;if(g&&g.hp>0){const dx=g.x-s.x,dz=g.z-s.z;if(g.bld||dx*dx+dz*dz<16)h=g}this.splash(s.x,s.z,K,by,h)}else if(g&&g.hp>0)this.hurt(g,K.d,by,K)}this.S=L}
  // ถอยกลับ และอาคารพัง
  let d=0;for(const u of U)if(u.hp<=0){d=1;this.byId.delete(u.id);this.P[u.o].ret++;this.ev.push({e:'ret',id:u.id,o:u.o,k:u.k,x:u.x,z:u.z})}if(d)this.U=U.filter(u=>u.hp>0);d=0;let hq=[];for(const b of this.B)if(b.hp<=0){d=1;this.byId.delete(b.id);this.ev.push({e:'bko',id:b.id,o:b.o,k:b.k,x:b.x,z:b.z});if(b.k==='hq')hq.push(b.o)}if(d){this.B=this.B.filter(b=>b.hp>0);this.reblock();for(const o of hq)if(!this.cnt(o,'hq')&&!this.o.keepHq)this.lose(o)}
  if(t%5===0){this.points();this.vis()}for(const p of this.P)if(p.ai>=0&&!p.out&&!p.nat&&(t+p.i*7)%AIL[p.ai].ev===0)this.brain(p);if(this.o.tick)this.o.tick(this)}
 think(u,t){const K=UK[u.k];if(u.cd>0)u.cd--;if(u.at>0)u.at--;u.mv=0;
  if(u.k==='mo'){let b=null,bs=0;if((t+u.id)%5===0||u.tg){this.around(u.x,u.z,14,e=>{if(this.foe(u.o,e.o)||e===u||e.k==='ruea'||e.hp<=0)return;const l=1-e.hp/UK[e.k].hp,dx=e.x-u.x,dz=e.z-u.z;if(l>bs&&dx*dx+dz*dz<196){bs=l;b=e}});u.tg=b?b.id:0;if(b&&u.or!=='mv'){const dd=this.dist(u,b);if(dd<K.r){u.at=6;if(t%5===0){b.hp=Math.min(UK[b.k].hp,b.hp+UK[b.k].hp*.022+3);this.ev.push({e:'hl',id:b.id})}this.face(u,b.x-u.x,b.z-u.z);if(!u.or)return}else if(!u.or){this.go(u,K,b.x,b.z);return}}}}
  let g=u.tg?this.byId.get(u.tg):null;if(g&&(g.hp<=0||u.k==='mo'||!this.foe(u.o,g.o)))g=null;if(!g&&u.tg&&u.k!=='mo'){u.tg=0;if(u.or==='at'){u.or='';u.ax=u.x;u.az=u.z}}
  if(u.or!=='mv'&&K.d&&(t+u.id)%4===0&&(!g||u.or!=='at'&&(g.bld||this.dist(u,g)>K.r+2))){const n=this.pick(u,K,Math.max(K.r+2,u.hold?K.r:K.si*.72));if(n&&(!g||n!==g)){u.tg=n.id;g=n}}
  if(g&&u.or!=='mv'){const d=this.dist(u,g),wet=K.m===0&&this.pass[0][cellOf(u.x,u.z)]>1;
   if(d<=K.r&&!(K.mn&&d<K.mn)){this.face(u,g.x-u.x,g.z-u.z);if(u.cd<=0){u.cd=wet?Math.round(K.cd*1.6):K.cd;u.at=Math.min(8,K.cd);this.fire(u,g,K)}return}
   if(u.hold){u.tg=0;return}const ax=u.x-u.ax,az=u.z-u.az;if(!u.or&&ax*ax+az*az>900){u.tg=0;u.or='mv';u.tx=u.gx=u.ax;u.tz=u.gz=u.az;return}
   if(u.or!=='at'&&d>K.si*1.3){u.tg=0}else{if(K.mn&&d<K.mn){this.go(u,K,u.x*2-g.x,u.z*2-g.z);return}if(!this.go(u,K,g.x,g.z,g)&&u.or!=='at')u.tg=0;return}}
  if(u.or==='am'||u.or==='mv'){const dx=u.tx-u.x,dz=u.tz-u.z,d=dx*dx+dz*dz;if(d<(u.stk>12?30:.8)||u.stk>45){u.or='';u.ax=u.x;u.az=u.z;u.stk=0;return}if(!this.go(u,K,u.tx,u.tz)){u.or='';u.ax=u.x;u.az=u.z}}}
 face(u,x,z){const l=sq(x*x+z*z);if(l>.001){u.hx=x/l;u.hz=z/l}}
 go(u,K,x,z,g){const m=K.m,P=this.pass[m],c=cellOf(u.x,u.z);let dx=x-u.x,dz=z-u.z,l=sq(dx*dx+dz*dz);if(l<.05)return true;
  if(!(l<26&&this.clear(m,u.x,u.z,x,z))){let dst=cellOf(g||l<20?x:u.gx,g||l<20?z:u.gz);if(!P[dst]||m===2&&P[dst]>1){dst=this.near(m,dst,g?14:30);if(dst<0)return false}const f=this.field(m,dst);let q=c,k=f[q];if(k===255){const e=this.near(m,c,8);if(e<0||f[e]===255)return false;dx=cx(e)-u.x;dz=cz(e)-u.z}else{for(let i=0;i<3&&k<8;i++){const n=q+DX[k]+DZ[k]*N;if(i&&!this.clear(m,u.x,u.z,cx(n),cz(n)))break;q=n;k=f[q]}if(q===c){if(g)return true;dx=x-u.x;dz=z-u.z}else{dx=cx(q)-u.x;dz=cz(q)-u.z}}l=sq(dx*dx+dz*dz)||1}
  const ter=P[c]||1,sp=K.sp*(m===0?(ter>1?.38:this.M.road[Math.floor(c/N)*this.M.V+c%N]>.5?1.15:1):m===1?(ter>1?.8:1):(ter>1?.3:1))*DT,s=Math.min(sp,l),ox=u.x,oz=u.z;dx/=l;dz/=l;const tn=m===2||K.c==='e'?.18:.45;let hx=u.hx+(dx-u.hx)*tn,hz=u.hz+(dz-u.hz)*tn;if(dx*u.hx+dz*u.hz<-.9){hx+=dz*.3;hz-=dx*.3}this.face(u,hx,hz);
  const vx=m===2?u.hx*(.35+.65*Math.max(0,dx*u.hx+dz*u.hz)):dx,vz=m===2?u.hz*(.35+.65*Math.max(0,dx*u.hx+dz*u.hz)):dz;this.slide(u,m,vx*s,vz*s);const mx=u.x-ox,mz=u.z-oz;u.mv=1;if(mx*mx+mz*mz<sp*sp*.08)u.stk++;else if(u.stk>0)u.stk--;return true}
 slide(u,m,dx,dz){const P=this.pass[m];if(P[cellOf(u.x+dx,u.z+dz)]){u.x+=dx;u.z+=dz}else if(P[cellOf(u.x+dx,u.z)])u.x+=dx;else if(P[cellOf(u.x,u.z+dz)])u.z+=dz}
 push(){for(const u of this.U){const K=UK[u.k];let px=0,pz=0;this.around(u.x,u.z,K.rad+2.6,e=>{if(e===u||e.hp<=0)return;const E=UK[e.k];if((K.m===2)!==(E.m===2))return;let dx=u.x-e.x,dz=u.z-e.z,r=K.rad+E.rad,d=dx*dx+dz*dz;if(d>=r*r)return;d=sq(d);if(d<.01){dx=u.id>e.id?.1:-.1;dz=.05;d=.11}const w=(r-d)*(E.rad/(K.rad+E.rad))*(u.mv||!e.mv?1:.35);px+=dx/d*w;pz+=dz/d*w});if(px||pz){const l=sq(px*px+pz*pz),q=Math.min(.42,l*.45)/l;this.slide(u,K.m,px*q,pz*q)}}}
 points(){for(const p of this.pts){const T={};this.around(p.x,p.z,9,u=>{const dx=u.x-p.x,dz=u.z-p.z;if(u.hp>0&&dx*dx+dz*dz<81&&UK[u.k].c!=='b'){const tm=this.P[u.o].tm;(T[tm]=T[tm]||{f:0,o:u.o,n:0}).n++;if('isah'.includes(UK[u.k].c)&&!T[tm].f){T[tm].f=1;T[tm].o=u.o}}});const k=Object.keys(T);if(k.length===1&&T[k[0]].f){const o=T[k[0]].o;if(p.o>=0&&!this.foe(p.o,o)){p.pg=Math.min(100,p.pg+8);p.by=p.o;continue}if(p.by!==o&&p.by>=0&&p.pg>0&&(p.by<0||this.foe(p.by,o))){p.pg-=12;if(p.pg<=0){p.pg=0;if(p.o>=0)this.ev.push({e:'lost',o:p.o,p:p.i});p.o=-1;p.by=o}}else{p.by=o;p.pg+=10;if(p.pg>=100){p.pg=100;if(p.o!==o){p.o=o;this.ev.push({e:'cap',o,p:p.i})}}}}else if(!k.length&&p.o<0&&p.pg>0)p.pg=Math.max(0,p.pg-4);else if(!k.length&&p.o>=0&&p.pg<100)p.pg=Math.min(100,p.pg+4)}}
 /* คอมพิวเตอร์: วางแผนเป็นรอบ ใช้คำสั่งชุดเดียวกับผู้เล่น */
 brain(p){const o=p.i,L=AIL[p.ai],A=p.A,hq=this.B.find(b=>b.o===o&&b.k==='hq');if(!hq)return;const my=this.U.filter(u=>u.o===o),bl=this.B.filter(b=>b.o===o),n=k=>bl.filter(b=>b.k===k).length,ok=k=>bl.some(b=>b.k===k&&this.done(b)),bg=bl.some(b=>!this.done(b)),pop=this.pop(o),cap=this.cap(o),T=this.t/600;
  const want=[['fuek',1],['yung',1],['pom',p.ai?1:0],['yung',2],['fuek',p.ai?2:1],['yung',3],['pha',p.lv>1?1:0],['pom',p.ai+1],['yung',4],['uthu',p.lv>1&&p.ai&&!A.nw?1:0],['lo',p.lv>2?1:0],['yung',5+p.ai],['pha',p.ai>1&&p.lv>2?2:1],['pom',2+p.ai*2]];
  if((!bg||p.ai>1&&p.w>400)&&!A.su)for(const[k,q]of want){if(n(k)>=q)continue;const K=BK[k];if((K.lv||1)>p.lv)continue;if(p.r<K.cost[0]||p.w<K.cost[1]){if(k!=='pom')A.sv=K.cost;break}A.sv=0;let done=0;for(let i=0;i<26&&!done;i++){const r=6+i*.55,ax=Math.round((this.rnd()*2-1)*r),az=Math.round((this.rnd()*2-1)*r),X=hq.cx+ax,Z=hq.cz+az;if(!this.can(o,k,X,Z)){this.cmd(o,{t:'bd',k,x:X,z:Z});done=1}}if(!done&&k==='uthu'){A.nw=(A.nt=(A.nt||0)+1)>8?1:0}break}
  A.su=0;if(!p.up&&p.lv<3&&T>(p.lv===1?[4.5,2.6,1.8][p.ai]:[11,6.5,4.6][p.ai])&&ok('fuek')&&n('yung')>1&&!(this.t-(A.df||-999)<200)){const K=UPG[p.lv+1];if(p.r>=K[0]&&p.w>=K[1])this.cmd(o,{t:'up'});else A.su=1}
  if(p.r>p.w+260)this.cmd(o,{t:'ex',k:'r'});else if(p.w>p.r+260)this.cmd(o,{t:'ex',k:'w'});
  // ฝึกทหาร แก้ทางตามที่เห็นข้าศึก
  if(pop<Math.min(cap,L.mx)&&!(A.su&&pop>9&&p.r<900)){let e={};for(const u of this.U)if(this.foe(o,u.o)&&this.seen(p.tm,u.x,u.z)){const c=UK[u.k].c;e[c]=(e[c]||0)+UK[u.k].pop}const W={dab:3+(e.s||0),hok:2+(e.e||0)*1.4+(e.h||0),tha:3+(e.i||0)*.5,mo:my.filter(u=>u.k==='mo').length<my.length/9?2:0,ma:1.5+(e.a||0)*.6,chang:3,puen:my.filter(u=>u.k==='puen').length<3?3:0,ruea:my.filter(u=>u.k==='ruea').length<(this.sea===2?4:2)?2:0};
   const hold=A.sv&&my.length>5?A.sv.slice():[0,0],thr0=this.t-(A.df||-999)<80;for(const b of bl.slice().reverse()){if(!BK[b.k].tr||!this.done(b)||b.q.length>1)continue;const Q=BK[b.k].tr.filter(k=>(UK[k].lv||1)<=p.lv);let k=b.nx;if(!k||thr0){let s=0;for(const k of Q)s+=W[k];let r=this.rnd()*s;for(const q of Q){r-=W[q];if(r<=0){k=q;break}}}if(!k)continue;const co=UK[k].cost;if(p.r-hold[0]>=co[0]&&p.w-hold[1]>=co[1]){b.nx=null;this.cmd(o,{t:'tr',b:b.id,k,n:1})}else{b.nx=k;if(co[0]+co[1]>200&&my.length>7&&!thr0){hold[0]+=co[0];hold[1]+=co[1]}}}}
  // แบ่งงาน: ยึดธง ป้องกันค่าย ยกทัพ
  const thr=[];for(const u of this.U)if(this.foe(o,u.o)&&bl.some(b=>{const dx=b.x-u.x,dz=b.z-u.z;return dx*dx+dz*dz<1500}))thr.push(u);const land=my.filter(u=>u.k!=='ruea'),free=land.filter(u=>!u.or&&!u.tg);
  if(thr.length){const h=thr[0],D=land.filter(u=>u.or!=='at'&&(u.x-hq.x)*(u.x-hq.x)+(u.z-hq.z)*(u.z-hq.z)<8100);if(D.length)this.cmd(o,{t:'mv',u:D.map(u=>u.id),x:h.x,z:h.z,a:1});A.df=this.t}
  const mine0=this.pts.filter(q=>q.o===o).length,pt=this.pts.filter(q=>(q.o<0||this.foe(o,q.o)&&(mine0<3||my.length>8))).sort((a,b)=>((a.x-hq.x)*(a.x-hq.x)+(a.z-hq.z)*(a.z-hq.z))-((b.x-hq.x)*(b.x-hq.x)+(b.z-hq.z)*(b.z-hq.z))||a.i-b.i),mine=mine0;
  if(pt.length&&mine<[2,4,6][p.ai]&&!thr.length){const q=pt[0],S=free.filter(u=>'isah'.includes(UK[u.k].c)&&u.k!=='mo').sort((a,b)=>((a.x-q.x)*(a.x-q.x)+(a.z-q.z)*(a.z-q.z))-((b.x-q.x)*(b.x-q.x)+(b.z-q.z)*(b.z-q.z))||a.id-b.id).slice(0,q.o<0?4:7);let ne=0;for(const u of this.U)if(this.foe(o,u.o)&&this.seen(p.tm,u.x,u.z)&&(u.x-q.x)*(u.x-q.x)+(u.z-q.z)*(u.z-q.z)<900)ne+=UK[u.k].pop;if(S.length>(q.o<0?1:3)&&S.length>ne&&!my.some(u=>u.or==='am'&&(u.gx-q.x)*(u.gx-q.x)+(u.gz-q.z)*(u.gz-q.z)<40))this.cmd(o,{t:'mv',u:S.map(u=>u.id),x:q.x,z:q.z,a:1})}
  const en=this.B.filter(b=>this.foe(o,b.o)),wv=Math.min(L.w[1],L.w[0]+(A.wv||0)*4);if(!en.length)return;
  if(A.atk){const G=land.filter(u=>A.g&&A.g.includes(u.id));if(G.length<Math.max(2,A.n*.28)){A.atk=0;A.g=null;if(p.ai&&G.length)this.cmd(o,{t:'mv',u:G.map(u=>u.id),x:hq.x,z:hq.z+(hq.z<0?14:-14),a:0})}else{const g=en.find(b=>b.id===A.tb)||this.tgtB(o,hq,en);A.tb=g.id;const I=G.filter(u=>!u.or&&!u.tg);if(I.length)this.cmd(o,{t:'mv',u:I.map(u=>u.id),x:g.x,z:g.z,a:1})}}
  else if(!thr.length&&T>[5,2.4,1.2][p.ai]&&this.sea!==1&&!(this.sea===0&&this.st>(this.o.sea||SEA)[0][1]-450)){const G=land.filter(u=>u.or!=='at'&&u.k!=='mo'||u.k==='mo');let v=0;for(const u of G)v+=UK[u.k].pop;if(v>=wv&&(this.sea!==2||G.some(u=>u.k==='chang')||p.ai<1)){const g=this.tgtB(o,hq,en);A.atk=1;A.tb=g.id;A.g=G.map(u=>u.id);A.n=G.length;A.wv=(A.wv||0)+1;this.cmd(o,{t:'mv',u:A.g,x:g.x,z:g.z,a:1});this.ev.push({e:'wave',o,x:g.x,z:g.z})}}
  const bo=my.filter(u=>u.k==='ruea'&&!u.or&&!u.tg);if(bo.length>1){const g=this.tgtB(o,hq,en);this.cmd(o,{t:'mv',u:bo.map(u=>u.id),x:g.x+(this.rnd()-.5)*30,z:g.z+(this.rnd()-.5)*30,a:1})}}
 tgtB(o,hq,en){let b=en[0],s=1e18;for(const e of en){const dx=e.x-hq.x,dz=e.z-hq.z,d=dx*dx+dz*dz+(e.k==='hq'?0:900)+(e.k==='pom'?3000:0);if(d<s){s=d;b=e}}return b}
 /* บันทึกสภาพทั้งเกม ใช้ตอนเข้าเล่นกลางคันหรือภาพไม่ตรงกัน */
 save(){const{t,rs,id,U,B,S,P,pts,sea,st,wl,over}=this,V={};for(const k of this.teams){let s='';for(const v of this.V[k])s+=v;V[k]=s}return JSON.parse(JSON.stringify({t,rs,id,U,B,S,P,pts,sea,st,wl,over,V,X:this.X||null}))}
 load(s){const{V,...r}=JSON.parse(JSON.stringify(s));Object.assign(this,r);this.init();for(const k of this.teams)if(V[k])for(let i=0;i<VN*VN;i++)this.V[k][i]=+V[k][i];this.ev=[];return this}
 hash(){let h=this.t|0;const m=v=>{h=Math.imul(h^(v*1024|0),16777619)};for(const u of this.U){m(u.id);m(u.x);m(u.z);m(u.hp)}for(const b of this.B){m(b.id);m(b.hp)}for(const p of this.P){m(p.r);m(p.w)}m(this.rs/4096);return h>>>0}
}
export{ukI,bkI,hAt,N,CELL,HALF,SIZE};
