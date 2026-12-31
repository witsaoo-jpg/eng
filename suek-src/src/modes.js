// โหมดเล่น: สู้กันเอง ร่วมกันป้องกันกรุง และภารกิจพร้อมเกร็ดความรู้
import{Sim,UK}from'./sim.js';
const EDGE={n:[-26,-172],e:[172,40],w:[-172,16],s:[-42,172],ne:[150,-96]};
const hqs=s=>s.B.filter(b=>b.k==='hq'&&s.P[b.o].tm===0);
const sent=(s,o,w,ed)=>{const[x,z]=EDGE[ed],L=[];let i=0;for(const k in w)for(let n=0;n<Math.round(w[k]);n++){const u=s.unit(o,k,x+(i%6-2.5)*3,z+Math.floor(i/6)*3*(z<0?-1:1)*.6);L.push(u);i++}const H=hqs(s);if(H.length&&L.length){let g=H[0],d=1e18;for(const h of H){const q=(h.x-x)*(h.x-x)+(h.z-z)*(h.z-z);if(q<d){d=q;g=h}}s.move(L,g.x,g.z,1)}return L};
const herd=(s,o)=>{if(s.t%50)return;const L=s.U.filter(u=>u.o===o&&!u.or&&!u.tg&&!u.gd),H=hqs(s);if(L.length&&H.length){const g=H[Math.floor(s.rnd()*H.length)];s.move(L,g.x,g.z,1)}};
const lost=s=>{if(!s.over&&s.P.every(p=>p.tm!==0||p.out))s.over={tm:1,t:s.t}};
const win=s=>{if(!s.over)s.over={tm:0,t:s.t}};
const has=(s,k,n)=>[Math.min(n,s.B.filter(b=>b.o===0&&b.k===k&&s.done(b)).length),n],un=(s,k,n)=>[Math.min(n,s.U.filter(u=>u.o===0&&(!k||u.k===k)).length),n],pt=(s,n)=>[Math.min(n,s.pts.filter(p=>p.o===0).length),n];
const foeCamp=(s,o,bi,ex)=>{const b=s.M.bases[bi];s.camp(o,b.x,b.z);for(const[k,dx,dz]of ex)s.build(o,k,Math.floor((b.x+dx+192)/3),Math.floor((b.z+dz+192)/3),1);for(const u of s.U)if(u.o===o){u.gd=1;u.ax=u.x;u.az=u.z}};
const G=(t,f)=>({t,f});
export const MISS=[
{n:'ทุ่งนาของกรุง',hint:['แตะปุ่ม สร้าง ด้านล่าง เลือกโรงฝึกทหาร แล้วลากไปวางใกล้พลับพลา','แตะ สร้าง อีกครั้ง แล้วเลือกยุ้งข้าว จะเลี้ยงทหารได้มากขึ้น','แตะกลุ่มทหาร แล้วแตะพื้นใกล้เสาธงสีขาว ยืนรอจนธงขึ้น','แตะโรงฝึกทหาร แล้วกดฝึกทหารดาบหรือพลธนู','แตะปุ่ม ทั้งกองทัพ แล้วแตะไปทางที่กองโจรมา'],b:'เสบียงคือหัวใจของเมือง ยึดทุ่งนา ฝึกทหาร แล้วไล่กองโจรที่มาแย่งข้าว',know:'ที่ลุ่มสองฝั่งแม่น้ำเจ้าพระยาเป็นแหล่งปลูกข้าวสำคัญของกรุงศรีอยุธยา ข้าวจึงเลี้ยงทั้งชาวเมืองและกองทัพ',src:'ศิลปวัฒนธรรม',url:'https://www.silpa-mag.com/?p=27300',sea:0,
 set(s){const b=s.M.bases[0];s.camp(0,b.x,b.z);s.X={w:0}},
 goals:[G('สร้างโรงฝึกทหาร',s=>has(s,'fuek',1)),G('สร้างยุ้งข้าว',s=>has(s,'yung',1)),G('ยึดธง 2 แห่งในเกาะเมือง',s=>pt(s,2)),G('ฝึกทหารให้ครบ 12 คน',s=>[Math.max(s.X.g3|0,un(s,null,12)[0]),12]),G('ไล่กองโจรที่บุกมา',s=>[s.X.w===2&&!s.U.some(u=>u.o===1)?1:0,1])],
 tick(s){if(s.U.filter(u=>u.o===0).length>=12)s.X.g3=12;if(s.X.w===0&&(MISS[0].goals.slice(0,4).every(g=>{const[a,b]=g.f(s);return a>=b})||s.t>4800)){s.X.w=2;sent(s,1,{dab:4,hok:2},'n');s.ev.push({e:'say',m:'กองโจรมาทางสะพานเหนือ'})}}},
{n:'ป้อมริมน้ำ',b:'ข้าศึกจะมา 5 ระลอก สร้างป้อมปืนคุมสะพาน และรักษาพลับพลาไว้',know:'ป้อมเพชรอยู่ตรงที่แม่น้ำมาบรรจบกันทางตะวันออกเฉียงใต้ของเกาะเมือง คอยคุมท่าที่เรือต่างชาติต้องทอดสมอรอตรวจ',src:'ayutthaya-history.com',url:'https://ayutthaya-history.com/pom-phet.html',sea:0,r:360,
 set(s){const b=s.M.bases[0];s.camp(0,b.x,b.z);s.build(0,'fuek',69,66,1);s.X={w:0,nx:900}},
 goals:[G('สร้างป้อมปืน 3 หลัง',s=>has(s,'pom',3)),G('ต้านข้าศึก 5 ระลอก',s=>[s.X.w-(s.X.w&&s.U.some(u=>u.o===1)?1:0),5])],
 tick(s){if(s.t>=s.X.nx&&s.X.w<5){const w=++s.X.w;s.X.nx=s.t+750;const e=['n','e','s','w','n'][w-1];sent(s,1,{dab:2+w*1.4,hok:1+w,tha:w*1.2,ma:w>2?w-1:0},e);s.ev.push({e:'say',m:`ระลอกที่ ${w} มาทาง${{n:'เหนือ',e:'ตะวันออก',s:'ใต้',w:'ตะวันตก'}[e]}`})}}},
{n:'เพนียดช้าง',b:'ยกระดับพลับพลา สร้างเพนียด ฝึกช้างศึก แล้วไปรื้อค่ายข้าศึกทางเหนือ',know:'เพนียดคล้องช้างทำจากซุงต้นใหญ่ที่เรียกว่าเสาตะลุง ปักเรียงห่างกันราวหนึ่งคืบล้อมเป็นคอก',src:'Thai PBS',url:'https://www.thaipbs.or.th/news/content/280452',sea:0,r:420,w:420,
 set(s){const b=s.M.bases[0];s.camp(0,b.x,b.z);s.build(0,'fuek',69,66,1);foeCamp(s,1,3,[['pom',-20,18],['pom',16,20],['fuek',18,-8]]);for(let i=0;i<5;i++)s.unit(1,i%2?'tha':'dab',-22+i*3,-132).gd=1;s.X={nx:2400}},
 goals:[G('ยกระดับพลับพลาเป็นขั้น 2',s=>[Math.min(2,s.P[0].lv),2]),G('สร้างเพนียดช้าง',s=>has(s,'pha',1)),G('ฝึกช้างศึก 2 เชือก',s=>[Math.max(s.X.g|0,un(s,'chang',2)[0]),2]),G('รื้อพลับพลาข้าศึก',s=>[s.P[1].out?1:0,1])],
 tick(s){if(un(s,'chang',2)[0]===2)s.X.g=2;if(s.t>=s.X.nx&&!s.P[1].out){s.X.nx=s.t+1300;sent(s,1,{dab:3,tha:2,hok:1},'n')}}},
{n:'หน้าน้ำหลาก',b:'น้ำกำลังท่วมทุ่ง ทหารเดินลำบากแต่เรือแล่นถึงทุกที่ ใช้เรือรบไปรื้อค่ายฝั่งตะวันออก',know:'เกาะเมืองอยุธยามีแม่น้ำล้อมทุกด้านและเป็นที่ลุ่ม พอถึงฤดูน้ำหลากน้ำจะท่วม คนจึงใช้เรือและคูคลองเป็นทางสัญจร',src:'มติชน',url:'https://www.matichon.co.th/prachachuen/news_1161902',sea:[['dry',300],['rise',300],['flood',9e8],['fall',300]],lv:2,r:480,w:520,
 set(s){const b=s.M.bases[0];s.camp(0,b.x,b.z);s.build(0,'fuek',69,66,1);const c=s.near(2,(64+22)*128+60,40);s.unit(0,'ruea',-14,78);s.unit(0,'ruea',-4,76);foeCamp(s,1,4,[['pom',-20,-14],['pom',-22,12],['pom',4,-24]]);s.X={nx:1800}},
 goals:[G('สร้างอู่เรือ',s=>has(s,'uthu',1)),G('มีเรือรบ 5 ลำ',s=>[Math.max(s.X.g|0,un(s,'ruea',5)[0]),5]),G('รื้อพลับพลาข้าศึก',s=>[s.P[1].out?1:0,1])],
 tick(s){s.X.g=Math.max(s.X.g|0,un(s,'ruea',5)[0]);if(s.t>=s.X.nx&&!s.P[1].out){s.X.nx=s.t+1200;const c=s.near(2,30*128+100,40),L=[];for(let i=0;i<2;i++)L.push(s.unit(1,'ruea',160+i*6,-34));s.move(L,20,70,1);s.ev.push({e:'say',m:'เรือข้าศึกมาทางแม่น้ำป่าสัก'})}}},
{n:'ขบวนข้าวเข้ากรุง',b:'เกวียนข้าว 6 เล่มเดินทางมาจากทิศใต้ คุ้มกันให้ถึงพลับพลาอย่างน้อย 4 เล่ม',know:'ข้าวเป็นพืชเศรษฐกิจสำคัญของอยุธยามาตั้งแต่แรกตั้งกรุง คู่กับของป่าและปลาน้ำจืด',src:'ศิลปวัฒนธรรม',url:'https://www.silpa-mag.com/?p=33900',sea:0,r:380,w:300,
 set(s){const b=s.M.bases[0];s.camp(0,b.x,b.z);s.build(0,'fuek',69,66,1);for(let i=0;i<3;i++)s.unit(0,'ma',-30+i*3,64);s.X={in:0,go:0,n:0,nx:700}},
 goals:[G('เกวียนถึงพลับพลา 4 เล่ม',s=>[Math.min(4,s.X.in),4])],
 tick(s){const X=s.X,h=hqs(s)[0];if(!h)return;if(X.n<6&&s.t>=600+X.n*420){X.n++;const u=s.unit(0,'kw',-46,170);u.kw=1;if(X.n===1)s.ev.push({e:'say',m:'เกวียนข้าวเล่มแรกออกเดินทางจากทิศใต้แล้ว'})}for(const u of s.U)if(u.kw&&u.hp>0){if(!u.or)s.move([u],h.x,h.z+13,0);const dx=u.x-h.x,dz=u.z-h.z;if(dx*dx+dz*dz<420){X.in++;u.hp=0;u.kw=0;u.in=1;s.P[0].r+=80;s.P[0].ret--;s.ev.push({e:'say',m:`เกวียนถึงแล้ว ${X.in} เล่ม`})}}
  if(s.t>=X.nx&&X.n<=6&&s.t<4200){X.nx=s.t+560;X.k=(X.k|0)+1;const L=[];for(let i=0;i<3+X.k*.6;i++)L.push(s.unit(1,i%3===2?'tha':i%2?'ma':'dab',(X.k%2?-110:70)+i*3,150));s.move(L,-36,122,1)}
  if(X.n===6&&X.in<4&&!s.U.some(u=>u.kw)&&s.t>3000)s.P[0].out=1}},
{n:'ศึกใหญ่รักษากรุง',b:'ทัพใหญ่ล้อมเมืองทั้งสี่ทิศ ยันไว้ให้ได้จนน้ำเหนือมาท่วมทุ่ง ข้าศึกจะต้องถอย',know:'พงศาวดารพม่าเล่าว่าฝ่ายอยุธยาเคยหวังพึ่งฤดูน้ำหลาก เพราะเมื่อน้ำมาทัพที่ตั้งล้อมอยู่นอกเมืองจะอยู่ต่อได้ยาก',src:'KMUTT Library',url:'https://www.lib.kmutt.ac.th/?p=65850',sea:[['dry',6000],['rise',400],['flood',9e8],['fall',300]],lv:2,r:600,w:600,
 set(s){const b=s.M.bases[0];s.camp(0,b.x,b.z);s.build(0,'fuek',69,66,1);s.build(0,'pom',86,66,1);s.build(0,'pom',40,66,1);s.build(0,'pom',62,48,1);s.build(0,'yung',52,74,1);s.X={w:0,nx:700}},
 goals:[G('รักษาพลับพลาจนน้ำท่วมทุ่ง',s=>[Math.min(600,Math.floor((s.sea>1?6000:s.t)/10)),600])],
 tick(s){const X=s.X;if(s.sea>=1&&s.wl>=5&&!X.end){X.end=1;s.ev.push({e:'say',m:'น้ำมาแล้ว ข้าศึกถอยทัพ'});for(const u of s.U)if(u.o===1)u.hp=0}if(s.t>=X.nx&&s.t<5800){const w=++X.w,e='nesw'[w%4];X.nx=s.t+Math.max(420,640-w*22);sent(s,1,{dab:2+w*.78,hok:1+w*.5,tha:1+w*.6,ma:w>3?w*.35:0,chang:w>5?w*.18:0,puen:w>7?1:0},e);if(w>5)sent(s,1,{dab:w*.6,hok:w*.3},'nesw'[(w+2)%4])}}}];
/* ร่วมกันป้องกันกรุง: 12 ระลอก คนมากข้าศึกก็มาก */
const defTick=s=>{const X=s.X,o=s.P.length-1,np=o;if(X.w<12&&s.t>=X.nx){const w=++X.w,k=(.62+np*.38)*[.5,.8,1.15][X.d];X.nx=s.t+620;const es=w<3?['nesw'[w%4]]:w<8?['nesw'[w%4],'nesw'[(w+2)%4]]:['n','e','s','w'];for(const e of es){const q=k/Math.sqrt(es.length);sent(s,o,{dab:(1.5+w*.9)*q,hok:(1+w*.55)*q,tha:(1+w*.6)*q,ma:w>3?w*.3*q:0,chang:w>5?w*.2*q:0,puen:w>7?w*.1*q:0},e)}s.ev.push({e:'say',m:`ระลอกที่ ${w} จาก 12`})}herd(s,o);lost(s);if(X.w>=12&&!s.U.some(u=>u.o===o))win(s)};
/* สร้างตัวเลือกจากค่าที่ส่งผ่านเครือข่ายได้ ทุกเครื่องจึงได้เกมเดียวกัน */
export function mkOpts(c){if(c.mode==='mis'){const m=MISS[c.mi];return{map:'isle',seed:c.seed,noWin:1,mis:m,players:[{...c.players[0],tm:0,r:m.r||300,w:m.w||300,lv:m.lv||1},{n:'ข้าศึก',tm:1,nat:1,col:7,r:0,w:0}],noSea:!m.sea,sea:m.sea||null,setup:m.set,tick(s){if(s.over)return;m.tick(s);if(!m.sea||1)if(c.mi!==4&&c.mi!==2&&c.mi!==3)herd(s,1);else if(s.t%50===0){const L=s.U.filter(u=>u.o===1&&!u.gd&&!u.or&&!u.tg&&u.k!=='ruea'),h=hqs(s)[0];if(L.length&&h)s.move(L,h.x,h.z,1)}lost(s);if(!s.over&&m.goals.every(g=>{const[a,b]=g.f(s);return a>=b}))win(s)}}}
 if(c.mode==='def'){const P=c.players.map((p,i)=>({...p,tm:0,ai:null,r:380,w:380}));return{map:'isle',seed:c.seed,noWin:1,players:[...P,{n:'ข้าศึก',tm:1,nat:1,col:7,r:0,w:0}],setup(s){P.forEach((p,i)=>{const b=s.M.bases[P.length===1?0:i];s.camp(i,b.x,b.z)});s.X={w:0,nx:900,d:c.lv||0}},tick:defTick}}
 return{map:c.map,seed:c.seed,players:c.players}}
export const mkSim=c=>new Sim(mkOpts(c));
