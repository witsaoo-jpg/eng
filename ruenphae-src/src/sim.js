// เรือนแพกรุงเก่า: กติกาทั้งหมด ไม่มีภาพ ทดสอบด้วยผู้เล่นจำลองได้
export const DAY=170,S=3.2,LIM=5;
export const RN={w:'ไม้',r:'เชือก',i:'เหล็ก',f:'อาหาร',a:'น้ำดื่ม',c:'เบี้ย'};
/* ch ด่านที่ปลดล็อก, c ราคา [ไม้ เชือก เหล็ก], wk ต้องมีคนทำงาน, g หมวดความถนัด */
export const B={
 ruen:{n:'เรือนนอน',ch:1,c:[18,3,0],d:'ที่นอนเพิ่ม 2 / 4 / 7 คน'},
 tum:{n:'โอ่งน้ำฝน',ch:1,c:[8,2,0],d:'เก็บน้ำดื่ม ฝนตกยิ่งเต็มไว'},
 krachang:{n:'กระชังปลา',ch:1,c:[12,5,0],wk:1,g:'pla',d:'เลี้ยงปลาเป็นอาหาร'},
 phak:{n:'แปลงผักลอยน้ำ',ch:1,c:[12,1,0],wk:1,g:'suan',d:'ปลูกผักบนแพ'},
 krua:{n:'ครัวไฟ',ch:1,c:[22,2,2],wk:1,g:'krua',d:'หุงหาเป็น อาหารหมดช้าลง 20 / 35 / 50%'},
 uu:{n:'อู่เรือดำน้ำ',ch:2,c:[26,6,3],d:'ลงดำน้ำหาสมบัติเมืองจม ระดับสูงกลั้นหายใจนานขึ้น'},
 yo:{n:'ยอยักษ์',ch:2,c:[20,8,1],wk:1,g:'pla',d:'ยกยอดักของลอยน้ำให้เอง'},
 sala:{n:'ศาลาท่าน้ำ',ch:2,c:[26,4,0],d:'คนมีความสุข และเรือพ่อค้าแวะทุกวัน'},
 len:{n:'ลานวิ่งเล่น',ch:2,c:[16,4,0],d:'ชิงช้ากับว่าว คนมีความสุขขึ้นมาก'},
 yung:{n:'ยุ้งข้าว',ch:2,c:[24,2,2],d:'เก็บของได้มากขึ้น อย่างละ 70 / 140 / 210'},
 pet:{n:'เล้าเป็ด',ch:3,c:[18,4,0],d:'ไข่เป็ดทุกวัน ไม่ต้องใช้คน'},
 chang:{n:'โรงช่าง',ch:3,c:[28,2,5],wk:1,g:'chang',d:'ตีเหล็กทุกวัน และสร้างของถูกลง'},
 hokhom:{n:'หอโคมไฟ',ch:3,c:[24,6,5],d:'คนลอยน้ำเห็นไฟแล้วมาหาบ่อยขึ้น'},
 mo:{n:'เรือนหมอยา',ch:4,c:[26,2,4],wk:1,g:'mo',d:'คนเป็นหวัดหายไวขึ้น 4 เท่า'},
 kanghan:{n:'กังหันลม',ch:4,c:[34,8,12],d:'งานของแพรอบๆ 8 ช่องเร็วขึ้น 25 / 50 / 75%'},
 kwai:{n:'คอกควายเผือก',sp:1,d:'ช่วยไถ แปลงผักทุกแปลงได้ผลเพิ่ม 50%'},
 chaang:{n:'ช้างหลงน้ำ',sp:1,d:'ช่วยลากของ ของที่เกี่ยวได้เพิ่ม 50%'},
 sampao:{n:'ซากสำเภา',sp:1,d:'ต่อเป็นบ้านใหญ่ นอนได้ 6 คน เก็บของเพิ่ม 120'}};
export const MAXLV=3;
export const PL=['','ทุ่งรับน้ำ','เกาะเมืองกลางน้ำ','ป่าจาก','ตลาดน้ำ','ปากอ่าว','เกาะแก้วสุดขอบน้ำ'];
const nB=(G,k,l=1)=>G.cells.filter(c=>c.k===k&&c.lv>=l).length,nLv=(G,l)=>G.cells.filter(c=>c.k&&c.lv>=l&&!B[c.k].sp).length;
export const GO=[[],
 [['เกี่ยวของลอยน้ำ',G=>[G.st.haul,5],'แตะของที่ลอยผ่านมา แพจะเหวี่ยงตะขอไปเกี่ยวเอง'],['ต่อแพให้ได้ 6 ช่อง',G=>[G.cells.length,6],'กด สร้าง แล้วเลือก ต่อแพ แตะช่องว่างข้างแพ'],['ตั้งโอ่งน้ำฝน',G=>[nB(G,'tum'),1],'กด สร้าง เลือกโอ่งน้ำฝน แล้วแตะช่องแพที่ว่าง'],['สร้างกระชังปลา',G=>[nB(G,'krachang'),1],'กระชังปลาต้องมีคนเฝ้า 1 คน เขาเดินไปเอง'],['ที่นอนพอ 4 คน',G=>[beds(G),4],'สร้างเรือนนอนเพิ่ม หรือแตะเรือนเดิมแล้วต่อเติม'],['ช่วยคนลอยน้ำ',G=>[G.st.save,1],'เห็นคนโบกมือกลางน้ำไหม แตะเพื่อโยนเชือกช่วย']],
 [['แพกว้าง 12 ช่อง',G=>[G.cells.length,12],'ต่อแพเพิ่มอีก'],['สร้างอู่เรือดำน้ำ',G=>[nB(G,'uu'),1],'อู่เรือดำน้ำอยู่ในเมนู สร้าง'],['ดำน้ำหาสมบัติ',G=>[G.st.dive,1],'แตะอู่เรือ แล้วกด ลงดำน้ำ'],['สร้างศาลาท่าน้ำ',G=>[nB(G,'sala'),1],'มีศาลาแล้วเรือพ่อค้าจะแวะทุกวัน'],['คนบนแพ 5 คน',G=>[G.ppl.length,5],'มีที่นอนว่าง คนลอยน้ำจะขึ้นมาอยู่ด้วยได้'],['ช่วยควายเผือก',G=>[nB(G,'kwai'),1],'ควายเผือกติดอยู่บนกองฟาง แตะรัวๆ เพื่อดึงขึ้นแพ']],
 [['แพกว้าง 18 ช่อง',G=>[G.cells.length,18],'ต่อแพเพิ่มอีก'],['ไล่จระเข้',G=>[G.st.croc,2],'จระเข้มางับแพ แตะรัวๆ ตีฝาหม้อไล่มัน'],['สร้างหอโคมไฟ',G=>[nB(G,'hokhom'),1],'ไฟสูงช่วยให้คนลอยน้ำหาเราเจอ'],['ต่อเติมอาคารเป็นชั้นสอง',G=>[nLv(G,2),2],'แตะอาคาร แล้วกด ต่อเติม'],['คนบนแพ 8 คน',G=>[G.ppl.length,8],'ช่วยคนลอยน้ำเพิ่ม']],
 [['ขายของได้เบี้ย',G=>[Math.floor(G.st.earn),120],'แตะเรือพ่อค้าที่จอดข้างแพ แล้วขายของที่เหลือ'],['สร้างกังหันลม',G=>[nB(G,'kanghan'),1],'วางกลางกลุ่มแปลงผักกับกระชังจะคุ้มที่สุด'],['ช่วยช้างหลงน้ำ',G=>[nB(G,'chaang'),1],'ช้างเกาะขอนไม้ลอยมา แตะรัวๆ ให้สุดแรง'],['แพกว้าง 26 ช่อง',G=>[G.cells.length,26],'ต่อแพเพิ่มอีก'],['คนบนแพ 12 คน',G=>[G.ppl.length,12],'ช่วยคนลอยน้ำเพิ่ม']],
 [['ผ่านพายุใหญ่',G=>[G.st.storm5||0,2],'แพช่องไหนสั่น ให้แตะเพื่อมัดเชือกก่อนหลุด'],['ดำน้ำเจอซากสำเภา',G=>[nB(G,'sampao'),1],'ดำน้ำที่ปากอ่าว หาซากสำเภาที่ก้นอ่าว'],['ต่อเติมถึงชั้นสาม',G=>[nLv(G,3),2],'แตะอาคารชั้นสอง แล้วต่อเติมอีกครั้ง'],['แพกว้าง 34 ช่อง',G=>[G.cells.length,34],'ต่อแพเพิ่มอีก'],['คนบนแพ 16 คน',G=>[G.ppl.length,16],'ช่วยคนลอยน้ำเพิ่ม']],
 [['แพกว้าง 42 ช่อง',G=>[G.cells.length,42],'ต่อแพเพิ่มอีก'],['คนบนแพ 20 คน',G=>[G.ppl.length,20],'ช่วยคนลอยน้ำเพิ่ม'],['ความสุข 80',G=>[Math.floor(G.hap),80],'ศาลา ลานเล่น ครัว และเรือนหมอช่วยให้คนมีความสุข']]];
export const goals=G=>GO[G.ch].map(q=>{const[x,y]=q[1](G);return{t:q[0],x:Math.min(x,y),y,ok:x>=y,h:q[2]}});
const NM=['จุก','แกละ','เปีย','โก๊ะ','แพร','บัว','ปั้น','ขวัญ','ทองดี','มะลิ','สายบัว','เรือง','ชบา','กล้า','แตน','อิ่ม','ลำดวน','ชื่น','เพชร','พลอย','หวาน','แก้ว','เงิน','จันทร์','แสง','หิน','ใบบัว','เกด','พุด','ดาว','หนุ่ย','ก้อน','แต้ว','ปลิว','คำ','ฝน'];
export const SK={pla:'หาปลา',suan:'ทำสวน',krua:'ทำครัว',chang:'งานช่าง',mo:'หมอยา'};
const SKK=Object.keys(SK),R=Math.random,rnd=(a,b)=>a+R()*(b-a),pk=a=>a[R()*a.length|0];
export const beds=G=>G.cells.reduce((s,c)=>s+(c.br?0:c.k==='ruen'?[0,2,4,7][c.lv]:c.k==='sampao'?6:0),0);
export const cap=G=>90+G.cells.reduce((s,c)=>s+(c.br?0:c.k==='yung'?70*c.lv:c.k==='sampao'?120:0),0);
export const at=(G,x,z)=>G.cells.find(c=>c.x===x&&c.z===z);
export const nbr=(G,x,z)=>[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>at(G,x+a,z+b)).filter(Boolean);
export const floorCost=G=>[5+Math.floor(G.cells.length/2.6),1+Math.floor(G.cells.length/16),0];
export const disc=G=>1-.1*Math.min(3,Math.max(0,...G.cells.filter(c=>c.k==='chang'&&!c.br&&c.on).map(c=>c.lv)));
export const costOf=(G,k,lv=0)=>{const b=B[k],d=disc(G),m=lv?1.2+lv*.9:1+nB(G,k)*.14;return b.c.map((v,i)=>Math.ceil((v*m+(lv?i===2?lv*4:0:0))*d))};
export const canPay=(G,c)=>G.res.w>=c[0]&&G.res.r>=c[1]&&G.res.i>=c[2];
const pay=(G,c)=>{G.res.w-=c[0];G.res.r-=c[1];G.res.i-=c[2]};
export function person(G){const u=G.ppl.map(p=>p.n),f=NM.filter(n=>!u.includes(n));return{id:++G.uid,n:f.length?pk(f):'น้อง'+G.uid,s:pk(SKK),h:pk([1,2,3,3,4,6,6,9]),c:R()*8|0,b:R()*6|0,k:R()*4|0,job:0,ill:0}}
export function fresh(){const G={v:1,ch:1,t:DAY*.3,uid:0,res:{w:14,r:5,i:0,f:14,a:14,c:0},cells:[],ppl:[],hap:62,st:{haul:0,save:0,storm:0,croc:0,earn:0,dive:0,built:0},wx:'clear',wt:60,roof:0,nst:DAY*1.6,ncr:80,sel:{},end:0,cid:0};const add=(x,z,k='')=>G.cells.push({id:++G.cid,x,z,k,lv:k?1:0});add(0,0,'ruen');add(1,0);add(0,1);add(1,1);for(const n of['แพร','จุก']){const p=person(G);p.n=n;p.h=n==='จุก'?1:3;p.s=n==='จุก'?'pla':'suan';G.ppl.push(p)}return G}
export class Sim{
 constructor(g){this.G=g||fresh();this.it=[];this.hk=[];this.lo=[];this.ev=[];this.croc=null;this.mer=null;this.acc=0;this.sp=2;this.uid=1;this.pr=16;this.storm=null;this.beast=null;this.bt=25;this.mt=0;this.G.cells.forEach(c=>{c.on=0});this.assign();for(let i=0;i<5;i++){const o=this.spawn(['log','rope','log','fruit','log'][i]);o.x=-24+i*5}}
 e(e,o={}){this.ev.push({e,...o})}
 get night(){const d=this.G.t/DAY%1;return d>.78||d<.2?1:d>.7?(d-.7)/.08:d<.28?1-(d-.2)/.08:0}
 bounds(){const c=this.G.cells;return{x0:Math.min(...c.map(q=>q.x))*S-S/2,x1:Math.max(...c.map(q=>q.x))*S+S/2,z0:Math.min(...c.map(q=>q.z))*S-S/2,z1:Math.max(...c.map(q=>q.z))*S+S/2}}
 get maxHook(){return 2+(this.G.ch>2?1:0)+(this.G.ch>4?1:0)}
 get reach(){return 11+this.G.ch*.6}
 add(k,v,q){const G=this.G,m=k==='c'?1e6:cap(G),o=G.res[k];G.res[k]=Math.max(0,Math.min(Math.max(m,o),o+v));if(!q&&v>0&&G.res[k]===o)this.e('full',{k});return G.res[k]-o}
 /* ── ของลอยน้ำ ── */
 spawn(k){const G=this.G,b=this.bounds(),fr=R()<.72;let z=fr?b.z1+rnd(1.8,this.reach-1.5):b.z0-rnd(1.8,this.reach*.75);const T=[['log',34],['rope',17],['fruit',14],['tum',9],['iron',G.ch>1?9:4],['chest',G.ch>1?3.4:1.2],['bundle',7]];if(!k){let s=R()*T.reduce((a,q)=>a+q[1],0);for(const[q,w]of T){if((s-=w)<0){k=q;break}}k=k||'log'}const v={log:['w',rnd(4,7)],rope:['r',rnd(2,4)],fruit:['f',rnd(4,7)],tum:['a',rnd(6,10)],iron:['i',rnd(2,4)],chest:['c',rnd(8,16)],bundle:['w',rnd(7,11)]}[k];const o={id:this.uid++,k,x:-34,z,v:rnd(1.5,2.1),a:R()*6,r:v?v[0]:'',n:v?Math.round(v[1]):0,st:0};if(k==='man'){o.p=person(G);o.v=1.35}this.it.push(o);return o}
 hook(id){const o=this.it.find(q=>q.id===id);if(!o||o.st)return false;if(o.k==='beast'){return this.pull()}if(this.hk.length>=this.maxHook){this.e('busy');return false}const p=this.edge(o.x,o.z),d=Math.hypot(o.x-p.x,o.z-p.z);if(d>this.reach+2.5){this.e('far');return false}o.st=1;this.hk.push({o,p,t:0,d,ph:0});this.e('throw',{x:p.x,z:p.z,o});return true}
 edge(x,z){let b=null,m=1e9;for(const c of this.G.cells){const px=Math.max(c.x*S-S/2,Math.min(c.x*S+S/2,x)),pz=Math.max(c.z*S-S/2,Math.min(c.z*S+S/2,z)),d=Math.hypot(px-x,pz-z);if(d<m){m=d;b={x:px,z:pz,c}}}return b}
 land(o){const G=this.G;this.it=this.it.filter(q=>q!==o);if(o.k==='man'){if(G.ppl.length>=beds(G)){this.e('nobed');return}o.p.x0=o.x;o.p.z0=o.z;G.ppl.push(o.p);G.st.save++;this.assign();this.e('save',{p:o.p});return}const n=Math.round(o.n*(nB(G,'chaang')?1.5:1));this.add(o.r,n);G.st.haul++;this.e('got',{r:o.r,n,x:o.x,z:o.z,k:o.k})}
 /* ── คนกับงาน ── */
 assign(){const G=this.G;for(const p of G.ppl)if(p.job){const c=G.cells.find(q=>q.id===p.job);if(!c||c.off||c.br||p.ill||!c.k||!B[c.k].wk)p.job=0}const low=G.res.f<G.ppl.length*2,free=G.cells.filter(c=>c.k&&B[c.k].wk&&!c.off&&!c.br&&!G.ppl.some(p=>p.job===c.id)).sort((a,b)=>{const s=c=>(['krachang','phak'].includes(c.k)?(low?0:1):c.k==='mo'?(G.ppl.some(p=>p.ill)?0:4):c.k==='krua'?2:3);return s(a)-s(b)});for(const c of free){const L=G.ppl.filter(p=>!p.job&&!p.ill);if(!L.length)break;(L.find(p=>p.s===B[c.k].g)||L[0]).job=c.id}for(const c of G.cells)c.on=c.k&&!c.br&&!c.off&&(!B[c.k].wk||G.ppl.some(p=>p.job===c.id))?1:0}
 wind(c){let m=0;for(const q of this.G.cells)if(q.k==='kanghan'&&!q.br&&Math.abs(q.x-c.x)<2&&Math.abs(q.z-c.z)<2)m=Math.max(m,q.lv);return 1+m*.25}
 rate(c){if(!c.on)return null;const G=this.G,l=c.lv,w=G.ppl.find(p=>p.job===c.id),e=(w&&w.s===B[c.k].g?1.4:1)*(.65+Math.min(1,G.hap/80)*.4)*this.wind(c),rn=this.wx==='rain'||this.wx==='storm';switch(c.k){case'tum':return['a',[0,8,17,28][l]*(rn?4:1)];case'krachang':return['f',[0,8,17,28][l]*e];case'phak':return['f',[0,7,15,25][l]*e*(nB(G,'kwai')?1.5:1)];case'pet':return['f',[0,5,11,18][l]*this.wind(c)];case'chang':return['i',[0,5,10,16][l]*e]}return null}
 get wx(){return this.G.wx}
 use(){const G=this.G,k=Math.max(0,...G.cells.filter(c=>c.k==='krua'&&c.on).map(c=>[0,.2,.35,.5][c.lv]));return{f:G.ppl.length*2.4*(1-k),a:G.ppl.length*2.2}}
 days(){const G=this.G,u=this.use();return Math.min(G.res.f/Math.max(.1,u.f),G.res.a/Math.max(.1,u.a))}
 net(k){let s=0;for(const c of this.G.cells){const r=this.rate(c);if(r&&r[0]===k)s+=r[1]}const u=this.use();return s-(u[k]||0)}
 hapT(){const G=this.G,s=k=>Math.max(0,...G.cells.filter(c=>c.k===k&&c.on).map(c=>c.lv));let h=54+(s('sala')?8+s('sala')*4:0)+(s('len')?6+s('len')*4:0)+(s('krua')?3+s('krua')*2:0)+(s('mo')?4:0)+nB(G,'chaang')*3+nB(G,'kwai')*2;if(G.res.f<=0)h-=28;if(G.res.a<=0)h-=28;if(G.ppl.length>beds(G))h-=14;h-=G.ppl.filter(p=>p.ill).length*3;return Math.max(5,Math.min(100,h))}
 /* ── เวลาเดิน ── */
 step(dt){const G=this.G;if(this.mv){this.mv.t+=dt;this.drift(dt*5);if(this.mv.t>5.5){G.ch=this.mv.ch;this.mv=null;G.nst=G.t+DAY*(G.ch===5?.5:1.2);G.ncr=60;this.it=[];this.bt=30;this.e('arrive',{ch:G.ch})}return}
  G.t+=dt;this.acc+=dt;if(this.acc>=1){this.acc-=1;this.tick()}
  const st=!!this.storm;this.sp-=dt*(this.boom>0?3:st?.4:1);if(this.boom>0)this.boom-=dt;if(this.sp<=0){this.sp=rnd(2.4,4.2);if(this.it.length<14)this.spawn()}
  const free=beds(G)-G.ppl.length,hl=Math.max(0,...G.cells.filter(c=>c.k==='hokhom'&&!c.br).map(c=>c.lv));this.pr-=dt*(1+hl*.6);if(this.pr<=0){this.pr=rnd(44,68);if(free>0&&G.ppl.length<30&&!this.it.some(o=>o.k==='man')&&!st)this.e('man',{o:this.spawn('man')})}
  this.drift(dt*(st?1.5:1));for(const h of this.hk){h.t+=dt;if(!h.ph){if(h.t>=h.d/26+.12){h.ph=1;h.t=0;h.sx=h.o.x;h.sz=h.o.z;this.e('splash',{x:h.o.x,z:h.o.z})}}else{const u=Math.min(1,h.t/(h.d/11+.25));h.o.x=h.sx+(h.p.x-h.sx)*u;h.o.z=h.sz+(h.p.z-h.sz)*u;if(u>=1){h.x=1;this.land(h.o)}}}this.hk=this.hk.filter(h=>!h.x);
  this.weather(dt);this.crocs(dt);this.beasts(dt)}
 drift(dt){for(const o of this.it)if(!o.st&&o.k!=='beast'){o.x+=o.v*dt;o.a+=dt*.3;const e=this.bounds();if(o.x>34)o.x9=1;if(o.x>e.x0-1.5&&o.x<e.x1+1.5){const p=this.edge(o.x,o.z),d=Math.hypot(o.x-p.x,o.z-p.z);if(d<1.4)o.z+=(o.z>=(e.z0+e.z1)/2?1:-1)*dt*2.4}}this.it=this.it.filter(o=>!o.x9)}
 tick(){const G=this.G;for(const c of G.cells){const r=this.rate(c);if(r)this.add(r[0],r[1]/DAY,1);if(c.k==='yo'&&c.on){c.yt=(c.yt||0)+1;if(c.yt>=[0,13,9,6][c.lv]/this.wind(c)){c.yt=0;const o={log:['w',5],rope:['r',2],fish:['f',3]}[pk(['log','log','rope','fish'])];const n=Math.round(o[1]*(1+.2*c.lv));this.add(o[0],n);G.st.haul++;this.e('yo',{c,r:o[0],n})}}}const u=this.use();this.add('f',-u.f/DAY,1);this.add('a',-u.a/DAY,1);G.hap+=(this.hapT()-G.hap)*.025;
  const mo=G.cells.some(c=>c.k==='mo'&&c.on);for(const p of G.ppl)if(p.ill>0){p.ill-=mo?4:1;if(p.ill<=0){p.ill=0;this.e('well',{p})}}this.assign();
  for(const k of['f','a'])if(G.res[k]<=0&&!(this['w'+k]>G.t)){this['w'+k]=G.t+45;this.e('low',{k})}
  if(this.mer){this.mer.t-=1;if(this.mer.t<=0){this.mer=null;this.e('merout')}}else if(G.cells.some(c=>c.k==='sala'&&!c.br)&&!this.storm){const d=Math.floor(G.t/DAY),f=G.t/DAY%1;if(f>.36&&f<.6&&G.md!==d){G.md=d;this.mer={t:70};this.e('merin')}}
  const gl=goals(G);if(gl.every(q=>q.ok)&&!G.rdy){G.rdy=1;if(G.ch<6)this.e('ready');else if(!G.end){G.end=1;this.e('end')}}else if(!gl.every(q=>q.ok))G.rdy=0}
 weather(dt){const G=this.G;if(this.storm){const s=this.storm;s.t+=dt;s.n-=dt;if(s.n<=0&&s.t<s.T-7){s.n=rnd(...s.g);const L=G.cells.filter(c=>nbr(G,c.x,c.z).length<4&&!c.br&&!this.lo.some(l=>l.c===c));if(L.length&&this.lo.length<5){const c=pk(L);this.lo.push({c,t:0,T:G.ch<3?11:9});this.e('loose',{c})}}for(const l of this.lo){l.t+=dt;if(l.t>l.T){l.x=1;this.lose(l.c)}}this.lo=this.lo.filter(l=>!l.x);if(s.t>s.T){this.storm=null;this.lo=[];G.wx='rain';G.wt=22;this.boom=26;G.st.storm++;if(G.ch===5)G.st.storm5=(G.st.storm5||0)+1;G.nst=G.t+DAY*(G.ch===5?rnd(.7,1):rnd(1.7,2.6));this.e('calm')}return}
  if(G.ch>1&&G.t>G.nst-16&&!this.warn){this.warn=1;G.wx='cloud';G.wt=99;this.e('warn')}if(G.ch>1&&G.t>G.nst){this.warn=0;G.wx='storm';this.mer=null;this.storm={t:0,T:32+G.ch*3,n:4,g:G.ch===5?[2.6,4]:G.ch<3?[6,8]:[4,6]};this.e('storm');return}
  if(!this.warn){G.wt-=dt;if(G.wt<=0){const r=R();G.wx=r<.5?'clear':r<.72?'cloud':'rain';G.wt=G.wx==='rain'?rnd(24,40):rnd(45,90);this.e('wx',{k:G.wx})}}}
 lose(c){const G=this.G;if(c.k){c.br=1;this.assign();this.e('broke',{c});if(R()<.4){const p=pk(G.ppl);if(!p.ill){p.ill=110;this.e('sick',{p})}}}else if(G.cells.length>6&&this.safe(c)){G.cells=G.cells.filter(q=>q!==c);this.e('gone',{c})}else this.e('held',{c})}
 safe(c){const L=this.G.cells.filter(q=>q!==c),s=new Set([L[0].id]),Q=[L[0]];while(Q.length){const a=Q.pop();for(const b of L)if(!s.has(b.id)&&Math.abs(a.x-b.x)+Math.abs(a.z-b.z)===1){s.add(b.id);Q.push(b)}}return s.size===L.length}
 tie(c){const l=this.lo.find(q=>q.c===c);if(!l)return false;this.lo=this.lo.filter(q=>q!==l);if(this.G.res.r>=1)this.G.res.r-=1;this.e('tied',{c});return true}
 crocs(dt){const G=this.G;if(this.croc){const c=this.croc;c.t+=dt;if(c.ph===0){const k=Math.min(1,c.t/6);c.x=c.sx+(c.tx-c.sx)*k;c.z=c.sz+(c.tz-c.sz)*k;if(k>=1){c.ph=1;c.t=0;this.e('bite',{c:c.c})}}else if(c.ph===1){if(c.t>11){this.lose(c.c);c.ph=2;c.t=0}}else{c.x+=dt*5*(c.tx>=0?1:-1);c.z+=dt*4*(c.tz>=0?1:-1);if(c.t>4)this.croc=null}return}
  if(G.ch<3||this.storm)return;G.ncr-=dt;if(G.ncr<=0){G.ncr=rnd(70,120);const L=G.cells.filter(c=>nbr(G,c.x,c.z).length<4&&!c.br);if(!L.length)return;const c=pk(L.filter(q=>!at(G,q.x,q.z+1)).length?L.filter(q=>!at(G,q.x,q.z+1)):L),fr=!at(G,c.x,c.z+1),dz=fr?1:!at(G,c.x,c.z-1)?-1:0,dx=dz?0:!at(G,c.x+1,c.z)?1:-1,tx=c.x*S+dx*3.5,tz=c.z*S+dz*3.5;this.croc={c,ph:0,t:0,hp:6,tx,tz,sx:tx+dx*20-9,sz:tz+dz*20,x:tx+dx*20-9,z:tz+dz*20,dx,dz};this.e('croc')}}
 hitCroc(){const c=this.croc;if(!c||c.ph===2)return false;c.hp--;this.e('bang',{x:c.x,z:c.z});if(c.hp<=0){c.ph=2;c.t=0;this.G.st.croc++;this.add('f',4);this.e('scared',{x:c.x,z:c.z})}return true}
 beasts(dt){const G=this.G,w=G.ch===2&&!nB(G,'kwai')&&G.ppl.length>=4?'kwai':G.ch===4&&!nB(G,'chaang')&&G.ppl.length>=9?'chaang':'';if(this.beast){const b=this.beast;b.p=Math.max(0,b.p-dt*.055);const e=this.bounds();b.z=b.z0+(e.z1+1.2-b.z0)*b.p;b.x+=((b.x<e.x0?1.6:0)+((e.x0+e.x1)/2-b.x)*.15)*dt;b.t+=dt;if(b.p>=1){this.it=this.it.filter(o=>o!==b);this.beast=null;this.special(b.b);return}if(b.t>50){this.it=this.it.filter(o=>o!==b);this.beast=null;this.bt=40;this.e('beastout')}return}if(!w||this.storm)return;this.bt-=dt;if(this.bt<=0){const e=this.bounds();this.beast={id:this.uid++,k:'beast',b:w,x:-26,z0:e.z1+9,z:e.z1+9,v:0,a:0,p:0,t:0,st:0};this.it.push(this.beast);this.bt=40;this.e('beast',{b:w})}}
 pull(){const b=this.beast;if(!b)return false;b.p+=b.b==='chaang'?.065:.085;this.e('heave',{x:b.x,z:b.z});return true}
 special(k){const G=this.G;let c=G.cells.find(q=>!q.k);if(!c){const o=this.open()[0];if(!o)return;c={id:++G.cid,x:o[0],z:o[1],k:'',lv:0};G.cells.push(c)}c.k=k;c.lv=1;this.assign();this.e('special',{k,c})}
 /* ── สร้าง ── */
 open(){const G=this.G,s=new Set,o=[];for(const c of G.cells)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=c.x+a,z=c.z+b,k=x+','+z;if(Math.abs(x)<=LIM&&Math.abs(z)<=LIM&&!s.has(k)&&!at(G,x,z)){s.add(k);o.push([x,z])}}return o.sort((a,b)=>a[0]*a[0]+a[1]*a[1]-b[0]*b[0]-b[1]*b[1])}
 floor(x,z){const G=this.G,c=floorCost(G);if(at(G,x,z)||!nbr(G,x,z).length||Math.abs(x)>LIM||Math.abs(z)>LIM)return'ต้องต่อติดกับแพเดิม';if(!canPay(G,c))return'ของไม่พอ';pay(G,c);const q={id:++G.cid,x,z,k:'',lv:0};G.cells.push(q);this.e('floor',{c:q});return''}
 build(c,k){const G=this.G,b=B[k];if(!c||c.k)return'ช่องนี้มีของแล้ว';if(b.ch>G.ch)return'ยังไม่ปลดล็อก';const p=costOf(G,k);if(!canPay(G,p))return'ของไม่พอ';pay(G,p);c.k=k;c.lv=1;c.br=0;c.off=0;G.st.built++;this.assign();this.e('built',{c});return''}
 up(c){const G=this.G;if(!c.k||B[c.k].sp||c.lv>=MAXLV||c.br)return'ต่อเติมไม่ได้';const p=costOf(G,c.k,c.lv);if(!canPay(G,p))return'ของไม่พอ';pay(G,p);c.lv++;this.assign();this.e('built',{c,up:1});return''}
 fixCost(c){return[Math.ceil((B[c.k].c?B[c.k].c[0]:20)*.3),1,0]}
 fix(c){if(!c.br)return'';const p=this.fixCost(c);if(!canPay(this.G,p))return'ของไม่พอ';pay(this.G,p);c.br=0;this.assign();this.e('built',{c,up:1});return''}
 raze(c){if(!c.k||B[c.k].sp)return;const b=B[c.k].c;this.add('w',Math.floor(b[0]*.5),1);c.k='';c.lv=0;c.br=0;c.off=0;this.assign();this.e('razed',{c})}
 move(a,b){if(!a.k||b.k)return false;for(const q of['k','lv','br','off','yt']){b[q]=a[q];a[q]=q==='k'?'':0}for(const p of this.G.ppl)if(p.job===a.id)p.job=b.id;this.assign();this.e('built',{c:b,up:1});return true}
 trade(i){const T=TR[i],G=this.G;if(!this.mer||G.res[T.a]<T.x)return false;if(T.b!=='c'&&G.res[T.b]>=cap(G)){this.e('full',{k:T.b});return false}this.add(T.a,-T.x);this.add(T.b,T.y);if(T.b==='c')G.st.earn+=T.y;this.e('trade');return true}
 go(){const G=this.G;if(!G.rdy||G.ch>=6||this.storm||this.mv)return false;this.mv={t:0,ch:G.ch+1};G.rdy=0;this.mer=null;this.croc=null;this.warn=0;this.e('sail',{ch:G.ch+1});return true}
 dive(o){for(const k in o)if('wrifac'.includes(k))this.add(k,o[k],1);this.G.st.dive++;if(o.sampao&&!nB(this.G,'sampao'))this.special('sampao');this.e('dived')}
 away(sec){const G=this.G,d=Math.min(sec,6*3600)/DAY*.35;if(d<.15)return null;const o={};for(const k of['f','a','i']){const n=this.net(k)*Math.min(d,12),b=G.res[k];G.res[k]=n>=0?Math.max(b,Math.min(cap(G),b+n)):Math.max(Math.min(b,G.ppl.length*2),b+n);o[k]=Math.round(G.res[k]-b)}const y=G.cells.filter(c=>c.k==='yo'&&c.on).reduce((s,c)=>s+c.lv,0),w=Math.min(60,Math.round(Math.min(d,12)*(4+y*6)));o.w=Math.round(this.add('w',w,1));for(const p of G.ppl)p.ill=0;return o}
 save(){const{sel,...g}=this.G;return JSON.parse(JSON.stringify(g))}
}
export const TR=[{a:'f',x:10,b:'c',y:7},{a:'w',x:10,b:'c',y:6},{a:'a',x:10,b:'c',y:5},{a:'c',x:6,b:'r',y:6},{a:'c',x:9,b:'i',y:5},{a:'c',x:8,b:'w',y:14}];
