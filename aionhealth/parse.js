/* แปลงข้อความที่อ่านจากรูปแอปสุขภาพ (HUAWEI Health ภาษาไทย) เป็นตัวเลข
   รับ lines: [{t,x,y,x1,y1,w:[{t,x0,y0,x1,y1}]}] กับความกว้างรูป W คืน {kind,data,warn} */
(function(root){
const MON=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'],
  MSH=['มค','กพ','มีค','เมย','พค','มิย','กค','สค','กย','ตค','พย','ธค'];
const p2=n=>String(n).padStart(2,'0'),iso=(y,m,d)=>`${y}-${p2(m)}-${p2(d)}`;
/* ตัดวรรณยุกต์และช่องว่าง เพราะตัวอ่านมักพลาดตรงนี้ */
const bare=s=>s.replace(/ํา|ำ/g,'า').replace(/[\u0E47-\u0E4E\s"'“”.,:|@®©]/g,'').toLowerCase();
const grams=s=>{const o=new Set;for(let i=0;i<s.length-1;i++)o.add(s.slice(i,i+2));return o};
function like(a,b){a=bare(a);b=bare(b);if(!a||!b)return 0;if(a===b)return 1;const A=grams(a),B=grams(b);let k=0;for(const x of A)if(B.has(x))k++;return 2*k/(A.size+B.size||1)}
const num=s=>{const m=String(s).replace(/,(?=\d{3}\b)/g,'').match(/\d+(?:[.,]\d+)?/);return m?+m[0].replace(',','.'):null};
const within=(v,a,b)=>v!=null&&v>=a&&v<=b?v:null;
const secs=s=>{const m=String(s).match(/(?:(\d{1,2}):)?(\d{1,3}):(\d{2})(?!\d)/);return m&&+m[3]<60?(+m[1]||0)*3600+ +m[2]*60+ +m[3]:null};
const hm=s=>{const h=String(s).match(/(\d{1,2})\s*(?:ช|ซ|ฮ)[^\d]{0,9}(?:โมง|ม\.)/),m=String(s).match(/(\d{1,2})\s*นาที/);return h||m?(h?+h[1]*60:0)+(m?+m[1]:0):null};
/* ปีไม่มีในรูป: ใช้วันที่ล่าสุดที่ผ่านมาแล้ว */
function nearYear(m,d,now){let y=now.getFullYear();if(new Date(y,m-1,d)>now)y--;return iso(y,m,d)}
function thaiDate(t,now){const m=t.match(/(\d{1,2})\s*([ก-ฮ][ก-๙.\s]{1,12}?)(?:\s*(\d{4}))?(?=\s|$|”|"|เวลา)/);if(!m)return null;const b=bare(m[2]);let i=MON.findIndex(x=>like(x,b)>.6);if(i<0)i=MSH.indexOf(b);if(i<0||+m[1]>31||+m[1]<1)return null;
  if(m[3]){let y=+m[3];if(y>2400)y-=543;return iso(y,i+1,+m[1])}return nearYear(i+1,+m[1],now)}

function reader(L,W){
  const find=(name,min=.72)=>L.map(l=>({l,s:Math.max(like(l.t,name),...(l.w||[]).length>1?[like(l.w.slice(1).map(w=>w.t).join(''),name)]:[0])})).filter(o=>o.s>=min).sort((a,b)=>b.s-a.s||a.l.y-b.l.y).map(o=>o.l);
  /* ข้อความใต้หัวข้อ ในคอลัมน์เดียวกัน ตัดไอคอนด้านซ้ายที่ถูกอ่านเป็นตัวอักษร */
  const colX=l=>{const w=(l.w||[]).find(w=>/[ก-๙A-Za-z]{2}/.test(w.t));return w?w.x0:l.x};
  const below=(l,reach,re)=>{const x=colX(l);return L.filter(o=>o.y>l.y+W*.015&&o.y<l.y+W*reach&&o.x1>x&&o.x<x+W*.2&&o.x>x-W*.11).sort((a,b)=>a.y-b.y).map(o=>(o.w||[]).length?o.w.filter(w=>w.x0>=x-W*.025).map(w=>w.t).join(' '):o.t).find(t=>re.test(t))};
  const val=(name,re=/\d/,reach=.14,min)=>{for(const l of find(name,min)){const v=below(l,reach,re);if(v!=null)return v}return null};
  return{find,below,val};
}

function parseRun(L,W,now){
  const {val,find}=reader(L,W),d={type:'วิ่ง'},warn=[];
  for(const l of L){const dt=/เวลา|25\d\d|20\d\d/.test(l.t)&&thaiDate(l.t,now);if(dt){const c=l.t.match(/(\d{1,2}):(\d{2})/);d.date=dt+'T'+(c?p2(c[1])+':'+c[2]:'00:00');break}}
  if(L.some(l=>/เดิน/.test(l.t)&&l.y<W*.3))d.type='เดิน';else if(L.some(l=>/ปั่น|จักรยาน/.test(l.t)&&l.y<W*.3))d.type='ปั่นจักรยาน';
  const big=L.filter(l=>l.y<W*.9&&/^\D{0,2}\d{1,3}[.,]\d{2}\D*$/.test(l.t)&&!/:/.test(l.t)).sort((a,b)=>(b.y1-b.y)-(a.y1-a.y))[0];d.km=big?within(num(big.t),.01,500):null;
  const tl=L.map(l=>l.t).find(t=>/\b\d{1,2}:\d{2}:\d{2}\b/.test(t));d.sec=tl?secs(tl.match(/\d{1,2}:\d{2}:\d{2}/)[0]):secs(val('ระยะเวลา',/\d:\d\d/)||'');
  const g=(k,name,a,b,re,reach)=>{const v=val(name,re,reach);if(v!=null)d[k]=within(num(v),a,b)};
  g('kcal','แคลอรี่ทั้งหมด',1,9999);g('cad','รอบขาเฉลี่ย',40,260);g('stride','ช่วงก้าวเฉลี่ย',20,250);g('hr','อัตราการเต้นของหัวใจเฉลี่ย',40,230);
  if(d.hr==null)g('hr','อัตราการเต้นของ',40,230,/\d.*bpm|\d{2,3}/,.17);
  g('load','ปริมาณการฝึก',1,999);g('power','พลังงานเฉลี่ย',10,999);
  const st=find('ก้าว',.95).map(l=>reader(L,W).below(l,.14,/\d/)).find(Boolean);if(st)d.steps=within(+((st.match(/\d[\d\s,.]*/)||[''])[0].replace(/\D/g,'')),1,200000);
  const el=v=>v==null?null:num(v.replace(/(\d)\s+(\d)/,'$1.$2'));d.down=el(val('ทางลงทั้งหมด'));d.up=el(val('ค่าความชัน'));
  const vo=L.find(l=>/v\s*[o0]\s*2/i.test(l.t));if(vo)d.vo2=within(num(reader(L,W).below(vo,.14,/\d/)||''),10,95);
  g('recov','เวลาฟื้นตัว',1,200,/\d.*ช/);
  const gc=find('เวลาสัมผัสพื้นเฉลี่ย')[0];if(gc){const r=L.find(o=>o!==gc&&Math.abs(o.y-gc.y)<W*.035&&o.x>gc.x1&&/\d{3}/.test(o.t));if(r)d.gct=within(num(r.t),100,500)}
  for(const l of L){const m=l.t.match(/^(ซ|ข).{1,4}:?\s*(\d{2}\.\d)\s*%/);if(m)d[m[1]==='ซ'?'left':'right']=+m[2]}
  for(const k in d)if(d[k]==null)delete d[k];
  return{kind:'run',data:d,warn};
}

const COL=[['sec','ระยะเวลา'],['km','ระยะทาง'],['pace','ความเร็ว'],['hr','bpm'],['cad','รอบขาเฉลี่ย'],['stride','ช่วงก้าวเฉลี่ย'],['up','ได้รับ'],['down','ทางลงทั้งหมด'],['power','วัตต์']];
function parseSplits(L,W){
  const words=L.flatMap(l=>l.w||[]),cols=[];
  for(const [k,n] of COL){let b=null,s=.62;for(const w of words){const v=like(w.t.replace(/[()]/g,''),n);if(v>s)s=v,b=w}if(b)cols.push({k,x:b.x0+(k==='hr'||k==='power'?-3:0)})}
  const rows=[];for(const w of [...words].sort((a,b)=>a.y0-b.y0)){const r=rows.find(r=>Math.abs(r.y-w.y0)<W*.007);r?r.w.push(w):rows.push({y:w.y0,w:[w]})}
  const splits=[];let total=null;
  for(const r of rows){const o={};for(const w of r.w){const c=cols.reduce((a,c)=>Math.abs(c.x-w.x0)<Math.abs(a.x-w.x0)?c:a,cols[0]||{x:1e9});if(!c||Math.abs(c.x-w.x0)>W*.03||!/\d/.test(w.t))continue;
      o[c.k]=c.k==='sec'?secs(w.t):c.k==='pace'?null:num(w.t)}
    if(o.sec==null||o.km==null)continue;delete o.pace;
    const T=L.some(l=>Math.abs(l.y-r.y)<W*.012&&like(l.t.split(/\s/)[0],'ทั้งหมด')>.6&&l.x<W*.12);
    if(T)total=o;else splits.push(o)}
  if(!total&&splits.length>1){const s=splits[splits.length-1],k=splits.slice(0,-1).reduce((a,x)=>a+x.km,0);if(Math.abs(s.km-k)<.05){total=s;splits.pop()}}
  const d={splits};if(total){d.km=total.km;d.sec=total.sec;for(const k of['hr','cad','stride','up','down','power'])if(total[k]!=null)d[k]=total[k]}
  else if(splits.length){d.km=+splits.reduce((a,x)=>a+x.km,0).toFixed(2);d.sec=splits.reduce((a,x)=>a+x.sec,0)}
  return{kind:'run',data:d,warn:splits.length?[]:['อ่านตารางช่วงวิ่งไม่ได้'],partial:true};
}

function parseSleep(L,W,now){
  const {find,below,val}=reader(L,W),d={},warn=[];
  for(const l of L.filter(l=>l.y<W*.7)){const dt=thaiDate(l.t.replace(/^[^\d]*/,''),now);if(dt){d.date=dt;break}}
  for(const l of L){let m;if(!d.bed&&/เวลานอน/.test(l.t)&&(m=l.t.match(/(\d{1,2}):(\d{2})/)))d.bed=p2(m[1])+':'+m[2];if(!d.wake&&/ตื่นนอน/.test(l.t)&&(m=l.t.match(/(\d{1,2}):(\d{2})/)))d.wake=p2(m[1])+':'+m[2]}
  const tot=L.find(l=>l.y<W*.9&&hm(l.t)>=20&&/\d\s*นาที/.test(l.t));d.min=tot?hm(tot.t):hm(val('การนอนกลางคืน',/นาที/)||'');
  const st=(k,n)=>{for(const l of find(n,.7)){const v=below(l,.09,/\d.*นาที|\d.*โมง/);if(v){d[k]=hm(v);return}}};
  st('deep','การนอนหลับสนิท (N3)');st('light','การนอนหลับตื้น (N1/N2)');st('rem','ช่วงการหลับแบบ REM');
  const g=(k,n,a,b,re,r=.09)=>{const v=val(n,re,r);if(v!=null)d[k]=within(num(v),a,b);const l=find(n)[0],q=l&&below(l,.26,/^\D?\d{2,3}\s*[-–—]\s*\d{2,3}/);if(q){const m=q.match(/(\d{2,3})\s*[-–—]\s*(\d{2,3})/);if(+m[1]<+m[2])(d.rg||(d.rg={}))[k]=[+m[1],+m[2]]}};
  g('hr','อัตราการเต้นของหัวใจเฉลี่ย',30,130,/\d/);g('hrv','HRV เฉลี่ย',5,250,/\d/);g('rr','อัตราการหายใจเฉลี่ย',6,40,/\d/);
  const sp=L.find(l=>l.y>W*3&&/^\d{2,3}\s*%/.test(l.t)&&/มาตรฐาน/.test(l.t));if(sp){d.spo2=within(num(sp.t),60,100);const q=below({...sp,w:[]},.18,/\d{2}\s*[-–—]\s*\d{2,3}\s*%/);if(q){const m=q.match(/(\d{2})\s*[-–—]\s*(\d{2,3})/);(d.rg||(d.rg={})).spo2=[+m[1],+m[2]]}}
  const wk=val('จำนวนครั้งที่ตื่นนอน',/\d\s*ครั้ง/,.09);if(wk)d.wakes=num(wk);
  const sc=L.find(l=>/^\d{2,3}\s*คะแนน/.test(l.t));if(sc)d.score=within(num(sc.t),1,100);
  for(const k in d)if(d[k]==null)delete d[k];
  return{kind:'sleep',data:d,warn};
}

function parseHome(L,W,now){
  const {find,below}=reader(L,W),out=[],today=iso(now.getFullYear(),now.getMonth()+1,now.getDate());
  const at=l=>{const t=below(l,.55,/^\D{0,2}\d{1,2}\/\d{1,2}(\D|$)/),m=t&&t.match(/(\d{1,2})\/(\d{1,2})/);return m&&+m[2]<=12&&+m[1]<=31?nearYear(+m[2],+m[1],now):null};
  const add=(k,v,date)=>{if(v!=null)out.push({k,v,date:date||today,guess:!date})};
  const s=L.map(l=>l.t.match(/(\d[\d,.]*)\s*\/\s*(\d[\d,.]*)\s*(ก้าว|ค้าว|คาว)/)).find(Boolean);if(s)add('steps',+s[1].replace(/\D/g,''),today);
  const h=L.find(l=>/^HR\s*\d{2,3}/i.test(l.t));if(h)add('heart',within(num(h.t),30,230),at(h));
  const one=(k,ls,a,b,re)=>{for(const l of ls){const t=below(l,.13,re);const v=t&&within(num(t),a,b);if(v!=null){add(k,v,at(l));return}}};
  one('weight',find('น้ำหนัก',.7),20,300,/\d{2,3}/);
  one('spo2',L.filter(l=>/^(sp.{0,3}|5.{1,4}0.{0,2})$/i.test(l.t.trim())),60,100,/^\D?\d{2,3}/);
  one('temp',find('อุณหภูมิผิวหนัง',.7),20,43,/\d{2}/);
  const mo=find('สุขภาวะทางอารมณ์',.7)[0],mt=mo&&below(mo,.13,/[ก-ฮ]{2}/);if(mt)add('mood',mt.replace(/\s+/g,' ').trim().slice(0,20),null);
  return{kind:'vitals',data:out,warn:[]};
}

function classify(L){
  const has=(...n)=>n.filter(x=>L.some(l=>like(l.t,x)>.72)).length;
  if(L.some(l=>/bpm/.test(l.t)&&/\(/.test(l.t))&&has('เซสชั่น','ผลรวมย่อย','ระยะเวลา','ระยะทาง')>=2)return'splits';
  if(has('การนอนหลับ','การนอนกลางคืน','การนอนหลับสนิท (N3)','ช่วงการหลับแบบ REM','HRV เฉลี่ย')>=3)return'sleep';
  if(has('แคลอรี่ทั้งหมด','เพซเฉลี่ย','ความเร็วเฉลี่ย','รอบขาเฉลี่ย','ปริมาณการฝึก','ระยะเวลา')>=2)return'run';
  if(L.some(l=>/\d\s*\/\s*\d[\d,.]*\s*(ก้าว|ค้าว|คาว)/.test(l.t))||has('หัวใจ','น้ำหนัก','อุณหภูมิผิวหนัง','บันทึกการออกกำลังกาย')>=2)return'home';
  return null;
}
/* ตัวอ่านแยกภาษาไทยเป็นทีละตัวอักษร รวมกลับเป็นคำตามช่องว่างจริงของบรรทัด */
function regroup(l){
  const w=[...(l.w||[])],out=[];
  for(const t of l.t.split(/\s+/).filter(Boolean)){let c=null,s='';while(w.length&&s.length<t.length){const q=w.shift();s+=q.t;c=c?{...c,y0:Math.min(c.y0,q.y0),x1:q.x1,y1:Math.max(c.y1,q.y1)}:{...q}}if(c)out.push({...c,t})}
  return{...l,w:out};
}
function parseImage(L,W,now=new Date()){
  L=L.map(regroup);
  const k=classify(L);
  return k==='splits'?parseSplits(L,W):k==='sleep'?parseSleep(L,W,now):k==='run'?parseRun(L,W,now):k==='home'?parseHome(L,W,now):null;
}
/* รูปรายละเอียดกับตารางช่วงของการวิ่งครั้งเดียวกัน รวมเป็นรายการเดียว */
function mergeDrafts(ds){
  const out=[];
  for(const d of ds){if(d.kind==='run'){const m=out.find(o=>o.kind==='run'&&(!o.data.splits!==!d.data.splits)&&(o.data.sec==null||d.data.sec==null||Math.abs(o.data.sec-d.data.sec)<=2)&&(o.data.km==null||d.data.km==null||Math.abs(o.data.km-d.data.km)<.02));
      if(m){const a=m.data.splits?d.data:m.data,b=m.data.splits?m.data:d.data;m.data={...a,...b}/* ตารางอ่านแม่นกว่า ใช้ค่าจากตารางเมื่อซ้ำกัน */;m.warn=[...m.warn,...d.warn];m.n=(m.n||1)+1;continue}}
    out.push({...d,n:1})}
  return out;
}
const api={parseImage,mergeDrafts,classify,like,secs,nearYear};
if(typeof module!=='undefined')module.exports=api;else root.AHParse=api;
})(this);
