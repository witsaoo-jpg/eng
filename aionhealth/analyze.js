/* คำนวณและสรุปผล ทุกตัวเลขมาจากสูตรในไฟล์นี้ ไม่ใช้ AI
   ที่มา: เกณฑ์กิจกรรม WHO 2020, ภาระซ้อม session-RPE (Foster 2001), ชีพจรสูงสุด 208-0.7×อายุ (Tanaka 2001),
   ความหนักตามชีพจรสำรอง (ACSM), decoupling 5% เป็นแนวทางของโค้ช ไม่ใช่เกณฑ์แพทย์ */
(function(root){
const DAY=864e5,p2=n=>String(n).padStart(2,'0');
const dk=t=>{t=new Date(t);return`${t.getFullYear()}-${p2(t.getMonth()+1)}-${p2(t.getDate())}`};
const noon=k=>new Date(k+'T12:00:00').getTime(),addDay=(k,n)=>dk(noon(k)+n*DAY),gap=(a,b)=>Math.round((noon(b)-noon(a))/DAY);
const MON=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const day=k=>{const[,m,d]=k.slice(0,10).split('-');return`${+d} ${MON[m-1]}`};
const ago=(k,now)=>{const n=gap(k.slice(0,10),dk(now));return n===0?'วันนี้':n===1?'เมื่อวาน':n>1&&n<=14?`${n} วันก่อน`:day(k)};
const ms=s=>{s=Math.round(s);const h=Math.floor(s/3600);return(h?h+':'+p2(Math.floor(s%3600/60)):Math.floor(s/60))+':'+p2(s%60)};
const pace=s=>{s=Math.round(s);return`${Math.floor(s/60)}'${p2(s%60)}"`};
const hm=m=>`${Math.floor(m/60)}:${p2(Math.round(m%60))}`,avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
const kmh=r=>r.km&&r.sec?r.km/r.sec*3600:null;

/* ตรวจทานตัวเลขก่อนบันทึก */
function check(r){
  const ok=[],bad=[],S=r.splits||[];
  if(S.length>1){
    const t=S.reduce((a,s)=>a+s.sec,0),k=S.reduce((a,s)=>a+s.km,0);
    if(r.sec)Math.abs(t-r.sec)<=2?ok.push('เวลา'):bad.push(`เวลารวม ${ms(r.sec)} แต่บวกรายช่วงได้ ${ms(t)}`);
    if(r.km)Math.abs(k-r.km)<=.02?ok.push('ระยะทาง'):bad.push(`ระยะรวม ${r.km} กม. แต่บวกรายช่วงได้ ${k.toFixed(2)} กม.`);
    if(r.hr&&S.every(s=>s.hr)){const h=S.reduce((a,s)=>a+s.hr*s.sec,0)/t;Math.abs(h-r.hr)<=2?ok.push('ชีพจรเฉลี่ย'):bad.push(`ชีพจรเฉลี่ย ${r.hr} แต่คิดจากรายช่วงได้ ${Math.round(h)}`)}
    for(const[f,n]of[['up','ทางขึ้น'],['down','ทางลง']])if(r[f]!=null&&S.every(s=>s[f]!=null)){const v=S.reduce((a,s)=>a+s[f],0);if(Math.abs(v-r[f])>Math.max(.5,r[f]*.15))bad.push(`${n}รวม ${r[f]} ม. แต่บวกรายช่วงได้ ${v.toFixed(1)} ม. จะไม่ใช้ค่านี้วิเคราะห์`)}
  }
  if(r.steps&&r.cad&&r.sec){const c=r.steps/r.sec*60;Math.abs(c-r.cad)<=4?ok.push('รอบขา'):bad.push(`รอบขา ${r.cad} แต่คิดจากจำนวนก้าวได้ ${Math.round(c)}`)}
  if(r.steps&&r.stride&&r.km){const c=r.km*1e5/r.steps;Math.abs(c-r.stride)<=3?ok.push('ช่วงก้าว'):bad.push(`ช่วงก้าว ${r.stride} ซม. แต่คิดจากระยะได้ ${Math.round(c)} ซม.`)}
  if(r.type==='วิ่ง'&&kmh(r)&&(kmh(r)>25||kmh(r)<3))bad.push(`ความเร็วเฉลี่ย ${kmh(r).toFixed(1)} กม./ชม. ดูผิดปกติ ตรวจระยะและเวลา`);
  return{ok,bad};
}
function checkSleep(s){
  const ok=[],bad=[];
  if(s.deep!=null&&s.light!=null&&s.rem!=null&&s.min){const t=s.deep+s.light+s.rem;Math.abs(t-s.min)<=2?ok.push('ระยะการนอน'):bad.push(`เวลานอน ${hm(s.min)} แต่บวกระยะการนอนได้ ${hm(t)}`)}
  if(s.bed&&s.wake&&s.min){const m=t=>+t.slice(0,2)*60+ +t.slice(3),b=(m(s.wake)-m(s.bed)+1440)%1440;s.min<=b+2?ok.push('เวลาเข้านอนกับตื่น'):bad.push(`นอน ${hm(s.min)} แต่ช่วงเข้านอนถึงตื่นมีแค่ ${hm(b)}`)}
  return{ok,bad};
}

/* ความหนักจากชีพจรสำรอง */
function zone(hr,set){
  const a=+set.age,r=+set.rest;if(!hr||!(a>=15&&a<=100&&r>=30&&r<=110))return null;
  const max=Math.round(208-.7*a);if(max-r<20)return null;const pct=Math.round((hr-r)/(max-r)*100);
  return{max,pct,name:pct>=90?'เกือบสุดแรง':pct>=60?'หนัก':pct>=40?'ปานกลาง':'เบา'};
}
/* ถ้ายังไม่มีอายุหรือชีพจรขณะพัก ใช้ชนิดและความเร็วแทน */
function hard(r,set){const z=zone(r.hr,set);if(z)return z.pct>=60?2:z.pct>=40?1:0;if(r.type==='วิ่ง')return 2;if(r.type==='เดิน')return(kmh(r)||0)>=4?1:0;if(r.type==='ปั่นจักรยาน')return(kmh(r)||0)>=16?2:1;return 1}
function week(runs,set,now){
  const from=addDay(dk(now),-6),R=runs.filter(r=>r.date.slice(0,10)>=from&&r.date.slice(0,10)<=dk(now));
  const days=Array.from({length:7},(_,i)=>{const k=addDay(from,i),q=R.filter(r=>r.date.startsWith(k));return{k,min:q.reduce((a,r)=>a+r.sec/60,0)}});
  return{n:R.length,min:Math.round(R.reduce((a,r)=>a+r.sec/60,0)),eq:Math.round(R.reduce((a,r)=>a+r.sec/60*hard(r,set),0)),days,load:R.every(r=>r.rpe)&&R.length?R.reduce((a,r)=>a+Math.round(r.sec/60)*r.rpe,0):null};
}
/* ความเร็วต่อจังหวะหัวใจ ครึ่งแรกเทียบครึ่งหลัง ไม่นับช่วงแรกซึ่งเป็นอุ่นเครื่อง */
function drift(r){
  const F=(r.splits||[]).filter(s=>s.km>=.95&&s.hr&&s.sec).slice(1);if(F.length<4)return null;
  const n=Math.floor(F.length/2),e=A=>{const t=A.reduce((a,s)=>a+s.sec,0);return A.reduce((a,s)=>a+s.km,0)/t/(A.reduce((a,s)=>a+s.hr*s.sec,0)/t)};
  const a=e(F.slice(0,n)),b=e(F.slice(-n));return{pct:(a-b)/a*100,a:[2,1+n],b:[F.length-n+2,F.length+1]};
}
const ef=r=>r.hr&&r.km&&r.sec?r.km*1000/(r.sec/60)/r.hr:null;

function run(r,runs,set){
  const items=[],miss=[],d=drift(r),F=(r.splits||[]).filter(s=>s.km>=.95&&s.sec),z=zone(r.hr,set),isRun=r.type==='วิ่ง';
  let head='',tip='';
  const p=F.map(s=>s.sec/s.km),spread=p.length>2?Math.max(...p.slice(1))-Math.min(...p.slice(1)):null,steady=spread!=null&&spread<=25;
  if(d){const v=d.pct;items.push([v>=1?`ประสิทธิภาพลดลงราว ${v.toFixed(1)}%`:v<=-1?`ช่วงท้ายดีขึ้นราว ${(-v).toFixed(1)}%`:'ชีพจรกับความเร็วไปด้วยกันตลอดทาง',
      `เทียบ กม. ${d.a.join(' ถึง ')} กับ กม. ${d.b.join(' ถึง ')} จากความเร็วต่อหนึ่งจังหวะหัวใจ `+(v>5?'เกินเส้นอ้างอิง 5% ที่โค้ชใช้กับการวิ่งยาว อากาศร้อน ขาดน้ำ หรือเริ่มเร็วไปก็ทำให้ขึ้นได้':v>=3?'ใกล้เส้นอ้างอิง 5% ที่โค้ชใช้กับการวิ่งยาว อากาศร้อนหรือขาดน้ำก็ทำให้ขึ้นได้':'ต่ำกว่าเส้นอ้างอิง 5% ที่โค้ชใช้กับการวิ่งยาว')]);
    head=steady?(v>=3?'คุมจังหวะได้ดี แต่หัวใจทำงานหนักขึ้นช่วงท้าย':'คุมจังหวะได้ดี และหัวใจตามทันตลอดทาง'):v>=3?'ความเร็วแกว่ง และหัวใจทำงานหนักขึ้นช่วงท้าย':'ความเร็วแกว่งบ้าง แต่หัวใจยังตามทัน';
  }else{head=`${r.type} ${r.km} กม. ใน ${ms(r.sec)}`;miss.push(F.length?'หัวใจล้าช่วงท้ายไหม ต้องมีอย่างน้อย 5 กม. พร้อมชีพจรรายช่วง':'รายละเอียดรายกิโลเมตร ส่งรูปแท็บ "เซสชั่น" เพิ่มได้')}
  if(z)items.push([`ความหนักระดับ${z.name}`,`เฉลี่ยราว ${z.pct}% ของชีพจรสำรอง คิดจากชีพจรสูงสุดโดยประมาณ ${z.max} bpm`]);else if(r.hr)miss.push('ความหนักตามชีพจร ใส่อายุและชีพจรขณะพักในหน้าตั้งค่า');
  if(isRun&&F.length>2){const c=F.map(s=>s.cad).filter(Boolean);if(c.length>2){const lo=Math.min(...c),hi=Math.max(...c);items.push([hi-lo<=6?'รอบขานิ่งตลอดทาง':'รอบขาเปลี่ยนระหว่างทาง',`${lo} ถึง ${hi} ก้าวต่อนาที`+(r.left&&r.right?` ซ้ายขวา ${r.left} กับ ${r.right}`:'')])}}
  if(isRun&&p.length>=4){const q=p[0]-p[1],back=avg(p.slice(2,4))-p[1];if(q>=20&&back>=8){items.push(['กม. 2 เร่งเร็วไป',`เร็วขึ้นจาก กม. แรก ${Math.round(q)} วินาที แล้วต้องผ่อนลงใน กม. 3 และ 4`])}
    else if(avg(p.slice(-2))-avg(p.slice(0,2))>=15)items.push(['ช้าลงช่วงท้าย',`สอง กม. สุดท้ายช้ากว่าสอง กม. แรก ${Math.round(avg(p.slice(-2))-avg(p.slice(0,2)))} วินาทีต่อ กม.`])}
  if(r.rpe)items.push([`ภาระการซ้อม ${r.rpe*Math.round(r.sec/60)} หน่วย`,`ความเหนื่อย ${r.rpe} คูณ ${Math.round(r.sec/60)} นาที ใช้เทียบกับตัวเองในสัปดาห์อื่น`]);
  const prev=runs.filter(x=>x.id!==r.id&&x.type===r.type&&x.date<r.date&&x.km&&Math.abs(x.km-r.km)/r.km<=.25).sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(prev){const dp=prev.sec/prev.km-r.sec/r.km,E=ef(r)&&ef(prev)?(ef(r)/ef(prev)-1)*100:null;items.push([`เทียบกับวันที่ ${day(prev.date)}`,`เพซ${Math.abs(dp)<3?'ใกล้เคียงเดิม':dp>0?`เร็วขึ้น ${Math.round(dp)} วินาทีต่อ กม.`:`ช้าลง ${Math.round(-dp)} วินาทีต่อ กม.`}`+(E!=null?` ความเร็วต่อจังหวะหัวใจ${Math.abs(E)<2?'ใกล้เคียงเดิม':E>0?`ดีขึ้น ${E.toFixed(1)}%`:`ลดลง ${(-E).toFixed(1)}%`}`:'')])}
  else miss.push('แนวโน้ม เพราะยังไม่มีครั้งก่อนที่ระยะใกล้กัน');
  if(isRun&&r.km){const b=r.sec/r.km,lo=Math.round((b+6)/5)*5;
    tip=d&&d.pct>=3?`ระยะเท่าเดิม แต่เริ่มช้าลงและตรึงเพซ ${pace(lo)} ถึง ${pace(lo+10)} แล้วดูว่าชีพจรช่วงท้ายยังไต่ขึ้นไหม`:d?`เพิ่มระยะอีกราว ${Math.max(.5,Math.round(r.km*.1*2)/2)} กม. ที่เพซเดิม ถ้าไม่มีอาการเจ็บและพักพอ`:'ส่งรูปแท็บ "เซสชั่น" มาด้วย จะแนะนำเพซครั้งหน้าได้ตรงขึ้น'}
  return{head,items,miss,tip};
}

/* การนอน: รวมทุกช่วงที่ตื่นในวันเดียวกัน งีบจึงนับด้วย */
function sleepDays(sl){const o={};for(const s of sl)(o[s.date]||(o[s.date]=[])).push(s);return Object.keys(o).sort().map(k=>({k,min:o[k].reduce((a,s)=>a+(s.min||0),0),main:[...o[k]].sort((a,b)=>b.min-a.min)[0]}))}
const RG={hr:['ชีพจรขณะหลับ','bpm'],hrv:['HRV','มิลลิวินาที'],spo2:['ออกซิเจนในเลือด','%'],rr:['อัตราหายใจ','ครั้ง/นาที']};
function outOf(s){const o=[];for(const k in RG){const g=s.rg&&s.rg[k];if(g&&s[k]!=null)if(s[k]<g[0])o.push([k,-1]);else if(s[k]>g[1])o.push([k,1])}return o}
function sleep(s,sl,runs,set){
  const items=[],D=sleepDays(sl),t=(D.find(d=>d.k===s.date)||{min:s.min}).min,o=outOf(s),enough=t>=420;
  const has=s.rg&&Object.keys(s.rg).length;
  let head=(enough?'นอนพอ':t>=360?'นอนน้อยไปนิด':'นอนน้อย')+(!has?` รวม ${hm(t)} ชั่วโมง`:o.length?` และ${o.map(([k,d])=>RG[k][0]+(d>0?'สูง':'ต่ำ')).join(' ')}กว่าปกติของตัวเอง`:(enough?' และ':' แต่')+'ร่างกายอยู่ในช่วงปกติของตัวเอง');
  if(!enough)items.push(['ยังไม่ถึง 7 ชั่วโมง',`รวมทุกช่วงของวันนี้ได้ ${hm(t)} ผู้ใหญ่ส่วนใหญ่ควรนอน 7 ชั่วโมงขึ้นไป`]);
  if(s.light!=null&&s.min&&s.light/s.min>=.65)items.push([`หลับตื้น ${Math.round(s.light/s.min*100)}%`,'ค่อนข้างสูง แต่คืนเดียวยังสรุปไม่ได้ เพราะนาฬิกาแยกระยะการนอนได้ไม่แม่นเท่าเวลานอนรวม']);
  const L=D.filter(d=>d.k<=s.date).slice(-7);if(L.length>=3)items.push([`เฉลี่ย ${hm(avg(L.map(d=>d.min)))} ชั่วโมง`,`จาก ${L.length} วันล่าสุดที่มีข้อมูล ถึง 7 ชั่วโมง ${L.filter(d=>d.min>=420).length} วัน`]);
  const after=new Set(runs.map(r=>addDay(r.date,1))),A=sl.filter(x=>x.hr&&after.has(x.date)),B=sl.filter(x=>x.hr&&!after.has(x.date));
  if(A.length>=3&&B.length>=3){const h=avg(A.map(x=>x.hr))-avg(B.map(x=>x.hr));items.push(['คืนหลังออกกำลังกาย',`ชีพจรขณะหลับ${Math.abs(h)<1.5?'ใกล้เคียงคืนอื่น':h>0?`สูงกว่าคืนอื่น ${h.toFixed(0)} bpm`:`ต่ำกว่าคืนอื่น ${(-h).toFixed(0)} bpm`} จาก ${A.length} คืน เทียบ ${B.length} คืน`])}
  else items.push(['ผลของการออกกำลังกายต่อการนอน',`ต้องมีคืนหลังออกกำลังกาย 3 คืนและคืนอื่น 3 คืน ตอนนี้มี ${A.length} และ ${B.length}`]);
  return{head,items,total:t};
}

/* สรุปวันนี้ */
function today(db,now){
  const {runs,sleeps,set}=db,k=dk(now),R=[...runs].filter(r=>new Date(r.date)<=now).sort((a,b)=>b.date.localeCompare(a.date)),S=sleepDays(sleeps).filter(d=>d.k<=k),r=R[0],s=S[S.length-1];
  if(!r&&!s)return{head:'ส่งรูปแรกมาได้เลย',body:'แคปหน้ารายละเอียดการวิ่งหรือหน้าการนอนจากแอปนาฬิกา แล้วแตะ "ส่งรูป" ด้านล่าง ตัวเลขอ่านในเครื่องนี้ รูปไม่ถูกส่งออกไปไหน',lv:0};
  const night=set.night&&(db.shifts||[]).some(x=>x===k),fresh=s&&gap(s.k,k)===0,body=[];
  const left=r&&r.recov?new Date(r.date).getTime()+r.sec*1000+r.recov*36e5-now:null,rec=left!=null?left<=0:r?gap(r.date.slice(0,10),k)>=2:true;
  const low=fresh&&s.min<360,o=fresh?outOf(s.main):[],sign=o.some(([q,d])=>(q==='hr'&&d>0)||(q==='hrv'&&d<0));
  let head,lv;
  if(night||low||sign){lv=1;head='วันนี้พักหรือซ้อมเบาก่อน';
    if(night)body.push('เพิ่งลงเวรดึก');if(low)body.push(`นอนแค่ ${hm(s.min)} ชั่วโมง`);if(sign)body.push('ชีพจรหรือ HRV ขณะหลับอยู่นอกช่วงปกติของตัวเอง');
    body[body.length-1]+=' เดินหรือวิ่งเบาๆ เหมาะกว่าการซ้อมหนัก'}
  else if(!rec){lv=1;head='ยังอยู่ในช่วงฟื้นตัว';body.push(left!=null?`นาฬิกาประเมินว่าเหลืออีกราว ${Math.max(1,Math.round(left/36e5))} ชั่วโมง ถ้าจะขยับให้เลือกแบบเบา`:'เพิ่งออกกำลังกายไม่นาน ถ้าจะขยับให้เลือกแบบเบา')}
  else if(!fresh){lv=0;head=r?'พ้นช่วงฟื้นตัวแล้ว แต่ข้อมูลวันนี้ยังน้อย':'ข้อมูลวันนี้ยังน้อย';body.push((s?`การนอนล่าสุดที่มีคือ ${ago(s.k,now)}`:'ยังไม่มีข้อมูลการนอน')+' ถ้าจะออกกำลังกายให้เริ่มเบาๆ และดูความรู้สึกเป็นหลัก')}
  else{lv=2;head='พร้อมซ้อมได้ตามปกติ';body.push(`เมื่อคืนนอน ${hm(s.min)} ชั่วโมง และไม่มีค่าไหนนอกช่วงปกติของตัวเอง`)}
  return{head,body:body.join(' '),lv};
}
function spo2Note(v){return v<=90?'ต่ำมาก วัดซ้ำทันที ถ้ายังต่ำหรือหอบให้พบแพทย์':v<95?'วัดซ้ำตอนนั่งนิ่ง ถ้าต่ำซ้ำๆ ควรให้แพทย์ดู':''}

/* ข้อความสรุปสำหรับถาม AION ใช้เฉพาะตัวเลขที่คำนวณแล้ว */
function facts(db,now){
  const L=[],t=today(db,now),w=week(db.runs,db.set,now);L.push(`วันนี้ ${dk(now)} สรุป: ${t.head} ${t.body}`,`7 วันล่าสุดออกกำลังกาย ${w.min} นาที เทียบเท่าระดับปานกลาง ${w.eq} นาที (เกณฑ์ WHO 150 ถึง 300)`);
  for(const r of [...db.runs].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5)){const a=run(r,db.runs,db.set);L.push(`${r.type} ${r.date.replace('T',' ')} ระยะ ${r.km} กม. เวลา ${ms(r.sec)} เพซ ${pace(r.sec/r.km)}${r.hr?` ชีพจร ${r.hr}`:''}${r.rpe?` ความเหนื่อย ${r.rpe}/10`:''}`,...a.items.map(i=>`- ${i[0]}: ${i[1]}`))}
  for(const s of [...db.sleeps].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,7))L.push(`นอน ตื่นวันที่ ${s.date} ${hm(s.min)} ชม.${s.hr?` ชีพจรขณะหลับ ${s.hr}`:''}${s.hrv?` HRV ${s.hrv}`:''}${s.rg?` ช่วงปกติ ${Object.entries(s.rg).map(([k,g])=>k+' '+g.join('-')).join(', ')}`:''}`);
  return L.join('\n').slice(0,6000);
}
const api={check,checkSleep,zone,week,drift,run,sleep,sleepDays,today,facts,spo2Note,RG,dk,day,ago,ms,pace,hm,addDay,gap};
if(typeof module!=='undefined')module.exports=api;else root.AHCalc=api;
})(this);
