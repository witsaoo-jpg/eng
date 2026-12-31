/* AION Health: หน้าจอ การเก็บข้อมูล การอ่านรูป และการเชื่อม Mac mini */
'use strict';
const C=AHCalc,P=AHParse,$=i=>document.getElementById(i),app=$('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='aionhealth.v1',MKEY='aionhealth.mac',uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------- ข้อมูล ---------- */
const TOP={run:['การวิ่งล่าสุด','run'],sleep:['การนอน','sleep'],heart:['หัวใจ','heart'],steps:['ก้าว','teal'],weight:['น้ำหนัก','teal'],spo2:['ออกซิเจนในเลือด','teal'],week:['ออกกำลังกาย 7 วันล่าสุด','run'],mood:['อารมณ์','teal'],temp:['อุณหภูมิผิวหนัง','teal']};
const VIT={steps:['ก้าว','ก้าว'],heart:['ชีพจรล่าสุด','bpm'],weight:['น้ำหนัก','กก.'],spo2:['ออกซิเจนในเลือด','%'],mood:['อารมณ์',''],temp:['อุณหภูมิผิวหนัง','°C']};
const OFF=['temp'],fresh=()=>({runs:[],sleeps:[],vitals:[],shifts:[],del:{},set:{theme:'dark',glow:2,age:'',rest:'',night:false,order:Object.keys(TOP),off:[...OFF],u:0}});
/* กรองข้อมูลที่นำเข้า ให้เหลือเฉพาะช่องที่รู้จักและชนิดที่ถูก */
const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s)),isDT=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)&&!isNaN(Date.parse(s)),N=v=>typeof v==='number'&&isFinite(v)&&v>=0;
const pickN=(o,K)=>{const r={};for(const k of K)if(N(o[k]))r[k]=o[k];return r};
const RK=['km','sec','hr','cad','stride','steps','kcal','load','vo2','recov','up','down','power','gct','left','right','rpe'],SK=['min','deep','light','rem','wakes','hr','hrv','spo2','rr','score'];
function clean(d){
  const o=fresh();if(!d||typeof d!=='object')return o;const id=x=>typeof x.id==='string'&&/^[\w-]{1,40}$/.test(x.id)?x.id:uid(),A=k=>Array.isArray(d[k])?d[k].filter(x=>x&&typeof x==='object'):[];
  o.runs=A('runs').filter(r=>isDT(r.date)&&r.km>0&&r.sec>0).map(r=>({id:id(r),u:N(r.u)?r.u:0,date:r.date,type:['วิ่ง','เดิน','ปั่นจักรยาน','อื่นๆ'].includes(r.type)?r.type:'อื่นๆ',...pickN(r,RK),splits:(Array.isArray(r.splits)?r.splits:[]).filter(s=>s&&s.km>0&&s.sec>0).slice(0,200).map(s=>pickN(s,RK))}));
  o.sleeps=A('sleeps').filter(s=>isDay(s.date)&&s.min>0).map(s=>{const rg={};for(const k in C.RG){const g=s.rg&&s.rg[k];if(Array.isArray(g)&&N(g[0])&&N(g[1])&&g[0]<g[1])rg[k]=[g[0],g[1]]}return{id:id(s),u:N(s.u)?s.u:0,date:s.date,...pickN(s,SK),...(/^\d\d:\d\d$/.test(s.bed)?{bed:s.bed}:{}),...(/^\d\d:\d\d$/.test(s.wake)?{wake:s.wake}:{}),rg}});
  o.vitals=A('vitals').filter(v=>VIT[v.k]&&isDay(v.date)&&(N(v.v)||v.k==='mood'&&typeof v.v==='string')).map(v=>({id:id(v),u:N(v.u)?v.u:0,k:v.k,date:v.date,v:v.k==='mood'?String(v.v).slice(0,20):v.v}));
  o.shifts=(Array.isArray(d.shifts)?d.shifts:[]).filter(isDay);
  if(d.del&&typeof d.del==='object')for(const k in d.del)if(/^[\w-]{1,40}$/.test(k)&&N(d.del[k]))o.del[k]=d.del[k];
  const s=d.set||{},O=(Array.isArray(s.order)?s.order:[]).filter((k,i,a)=>TOP[k]&&a.indexOf(k)===i);
  o.set={theme:['dark','light','auto'].includes(s.theme)?s.theme:'dark',glow:[0,1,2].includes(s.glow)?s.glow:2,age:N(+s.age)&&+s.age<=120&&s.age!==''?+s.age||'':'',rest:N(+s.rest)&&+s.rest<=150&&s.rest!==''?+s.rest||'':'',night:!!s.night,order:[...O,...Object.keys(TOP).filter(k=>!O.includes(k))],off:Array.isArray(s.off)?s.off.filter(k=>TOP[k]):[...OFF],u:N(s.u)?s.u:0};
  return o;
}
let DB;try{DB=clean(JSON.parse(localStorage.getItem(KEY)))}catch{DB=fresh()}
let MAC={url:'https://aionhealth.oyadata.com',code:''};try{MAC={...MAC,...JSON.parse(localStorage.getItem(MKEY)||'{}')}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB));return true}catch{toast('บันทึกไม่ได้ พื้นที่ในเครื่องเต็มหรือถูกปิดไว้');return false}}
const ukey=(t,x)=>t==='runs'?x.date:t==='sleeps'?x.date+(x.bed||''):x.k+x.date;
function merge(a,b){
  const o=clean(b),del={...o.del};for(const k in a.del)del[k]=Math.max(del[k]||0,a.del[k]);
  for(const t of['runs','sleeps','vitals']){const m=new Map;for(const x of[...a[t],...o[t]]){const k=ukey(t,x),y=m.get(k);if(!y||x.u>y.u)m.set(k,x)}o[t]=[...m.values()].filter(x=>!(del[x.id]>=x.u))}
  o.del=del;if(a.shifts.length)o.shifts=a.shifts;if(a.set.u>=o.set.u)o.set=a.set;return o;
}
const setS=o=>{Object.assign(DB.set,o,{u:Date.now()});save();syncSoon()};

/* ---------- สถานะหน้าจอ ---------- */
const S={tab:'home',edit:false,run:null,slp:null,drafts:null,prog:null,skip:[],ans:'',ask:false,del:'',sync:''};
let tt;function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,3600)}
function look(){const s=DB.set,t=s.theme==='auto'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):s.theme;document.documentElement.dataset.t=t;document.documentElement.dataset.g=s.glow;document.querySelector('meta[name=theme-color]').content=t==='light'?'#EFF4F8':'#070C13'}
const byDate=a=>[...a].sort((x,y)=>y.date.localeCompare(x.date)||(y.bed||'').localeCompare(x.bed||''));
const latest=k=>byDate(DB.vitals.filter(v=>v.k===k))[0];
const go=(tab,o={})=>{Object.assign(S,{tab,edit:false,del:'',ans:''},o);draw();scrollTo(0,0)};

const GEAR='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle cx="15" cy="7" r="3"/><circle cx="9" cy="17" r="3"/></svg>';
const AR=d=>`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?'M4 12l6-6 6 6':'M4 8l6 6 6-6'}"/></svg>`;
const head=t=>`<div class="row"><b style="font-weight:600">${esc(t)}</b><button class="ico" data-a="tab" data-v="set" aria-label="ตั้งค่า">${GEAR}</button></div>`;
const items=a=>a.map(([h,t])=>`<div><h3>${esc(h)}</h3><p class="m">${esc(t)}</p></div>`).join('');
const seg=(a,cur,o)=>`<div class="seg">${o.map(([v,t])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${String(v)===String(cur)}">${t}</button>`).join('')}</div>`;

/* ---------- วันนี้ ---------- */
function tile(k){
  const now=new Date,[n,c]=TOP[k],g={run:'gr',sleep:'gs',heart:'gh',teal:'gt'}[c];let v='–',u='',note='ยังไม่มีข้อมูล',w=k==='run'||k==='week',act='tab',to='send',old='';
  if(k==='run'){const r=byDate(DB.runs)[0];if(r){v=r.km;u=`กม. ใน ${C.ms(r.sec)}`;note=`${r.type} ${C.ago(r.date,now)}${r.hr?` ชีพจร ${r.hr}`:''}`;to='run'}}
  else if(k==='sleep'){const d=C.sleepDays(DB.sleeps).pop();if(d){v=C.hm(d.min);u='ชม.';note=C.ago(d.k,now);to='sleep'}}
  else if(k==='week'){const x=C.week(DB.runs,DB.set,now);v=x.min;u='นาที';note=`เทียบเท่าระดับปานกลาง ${x.eq} นาที เป้าหมาย WHO 150 ขึ้นไป`;to=DB.runs.length?'run':'send'}
  else{const x=latest(k);if(x){v=typeof x.v==='number'?x.v.toLocaleString('en-US'):x.v;u=VIT[k][1];note=C.ago(x.date,now);if(C.gap(x.date,C.dk(now))>30)old=' ข้อมูลเก่า';if(k==='spo2')note+=(C.spo2Note(x.v)?' '+C.spo2Note(x.v):'');act='vit';to=k}else if(k==='heart')to='live'}
  return`<button class="tile ${g}${w?' w2':''}" data-a="${act}" data-v="${to}"><b class="${c}">${n}</b><span class="v" style="text-shadow:0 0 var(--g) var(--${c}T)">${esc(v)}${u?`<small>${esc(u)}</small>`:''}</span><span class="xs m">${esc(note+old)}</span></button>`;
}
function vHome(){
  const now=new Date,t=C.today(DB,now),s=DB.set,k=C.dk(now),D=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
  const body=S.edit?`<div class="card" style="padding:6px 14px 6px 18px">${s.order.map((x,i)=>{const on=!s.off.includes(x),n=TOP[x][0];return`<div class="li"><span class="n${on?'':' m'}">${n}</span><button class="ar" data-a="mv" data-v="${i}" data-d="-1" aria-label="เลื่อน${n}ขึ้น"${i?'':' disabled'}>${AR(-1)}</button><button class="ar" data-a="mv" data-v="${i}" data-d="1" aria-label="เลื่อน${n}ลง"${i<s.order.length-1?'':' disabled'}>${AR(1)}</button><button class="sw" data-a="off" data-v="${x}" aria-pressed="${on}">${on?'แสดง':'ซ่อน'}</button></div>`}).join('')}<button class="txt run" data-a="rst" style="width:100%;text-align:center;min-height:52px">กลับเป็นค่าเริ่มต้น</button></div>`
    :`<div class="grid">${s.order.filter(x=>!s.off.includes(x)).map(tile).join('')||'<p class="m w2">ซ่อนไว้ทุกหัวข้อ แตะ "ปรับหัวข้อ" เพื่อเลือก</p>'}</div>`;
  return head(`${D[now.getDay()]} ${C.day(k)} ${now.getFullYear()}`)+`<div style="display:flex;align-items:center;gap:18px"><div id="orb" class="l${t.lv}" aria-hidden="true"></div><h1 style="font-size:25px">${esc(t.head)}</h1></div><p class="m">${esc(t.body)}</p>`
    +(s.night?`<div class="row"><span>ลงเวรดึกวันนี้</span><button class="sw" data-a="shift" aria-pressed="${DB.shifts.includes(k)}">${DB.shifts.includes(k)?'ใช่':'ไม่'}</button></div>`:'')
    +`<div class="row"><h2>${S.edit?'เลือกและเรียงหัวข้อ':'สุขภาพของฉัน'}</h2><button class="pill" data-a="edit">${S.edit?'เสร็จ':'ปรับหัวข้อ'}</button></div>`+body;
}

/* ---------- การวิ่ง ---------- */
function line(F,get,fmt,col,label,inv){
  const v=F.map(get),lo=Math.min(...v),hi=Math.max(...v),n=F.length,W=334,step=(W-60)/Math.max(1,n-1),x=i=>30+i*step,y=a=>{const q=hi===lo?.5:(a-lo)/(hi-lo);return 30+(inv?q:1-q)*62},every=Math.ceil(n/8);
  return`<svg class="ch" viewBox="0 0 ${W} 124" role="img" aria-label="${label} ${v.map(fmt).join(' ')}"><polyline points="${v.map((a,i)=>x(i).toFixed(1)+','+y(a).toFixed(1)).join(' ')}" style="fill:none;stroke:var(--${col});stroke-width:3;stroke-linejoin:round;filter:drop-shadow(0 0 calc(var(--g)/3) var(--${col}G))"/>${v.map((a,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(a).toFixed(1)}" r="${n>12?3:5}" style="fill:var(--${col})"/>${i%every?'':`<text x="${x(i).toFixed(1)}" y="${(y(a)-13).toFixed(1)}">${fmt(a)}</text><text class="x" x="${x(i).toFixed(1)}" y="120">${i?'':'กม. '}${i+1}</text>`}`).join('')}</svg>`;
}
const delBtn=(t,x)=>`<button class="txt ${S.del===x.id?'heart':'m'}" data-a="del" data-t="${t}" data-v="${x.id}">${S.del===x.id?'แตะอีกครั้งเพื่อลบ':'ลบรายการนี้'}</button>`;
function vRun(){
  const R=byDate(DB.runs);if(!R.length)return head('การวิ่ง')+empty('ยังไม่มีการวิ่ง','แคปหน้า "รายละเอียด" และแท็บ "เซสชั่น" จากแอปนาฬิกา แล้วส่งพร้อมกันได้');
  const r=R.find(x=>x.id===S.run)||R[0],a=C.run(r,DB.runs,DB.set),F=(r.splits||[]).filter(s=>s.km>=.95&&s.sec),bad=C.check(r).bad;
  const st=[['ระยะ',r.km,'กม.'],['เวลา',C.ms(r.sec),''],['เพซ',C.pace(r.sec/r.km),'/กม.'],['ชีพจร',r.hr,'bpm'],['พลังงาน',r.kcal,'kcal'],['VO2Max',r.vo2,'']].filter(x=>x[1]!=null);
  return head(r.type)+`<div class="col tight"><p class="s m">${C.day(r.date)} ${r.date.slice(0,4)} เวลา ${r.date.slice(11)} น.</p><h1>${esc(a.head)}</h1></div>
  <div class="card" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 10px">${st.map(x=>`<div><div class="xs m">${x[0]}</div><div style="font-size:19px;font-weight:600">${esc(x[1])}<small class="xs m" style="font-weight:400"> ${x[2]}</small></div></div>`).join('')}</div>
  ${F.length>2?`<div class="card gr" style="padding:18px 12px">${F.every(s=>s.hr)?`<h3 class="run" style="padding:0 8px">ชีพจร (bpm)</h3>${line(F,s=>s.hr,x=>x,'run','ชีพจรรายกิโลเมตร')}`:''}<h3 class="teal" style="padding:10px 8px 0">เพซ (นาที/กม. ยิ่งสูงยิ่งเร็ว)</h3>${line(F,s=>s.sec/s.km,x=>C.ms(x),'teal','เพซรายกิโลเมตร',true)}</div>`:''}
  <div class="col">${items(a.items)}</div>
  ${a.tip?`<div class="card" style="background:var(--soft)"><h3 class="run">ครั้งหน้าลองแบบนี้</h3><p style="font-size:18px;font-weight:500">${esc(a.tip)}</p></div>`:''}
  ${a.miss.length?`<div><h3>ยังบอกไม่ได้</h3>${a.miss.map(m=>`<p class="m s">${esc(m)}</p>`).join('')}</div>`:''}
  ${bad.length?`<div><h3>ตัวเลขที่ไม่ตรงกันในรูป</h3>${bad.map(m=>`<p class="m s">${esc(m)}</p>`).join('')}</div>`:''}
  <div class="col tight"><h3>${r.rpe?'ความเหนื่อยที่ให้ไว้':'ให้คะแนนความเหนื่อย'}</h3>${rpe(r.rpe,'rpeS',r.id)}</div>
  ${ask()}
  <p class="xs m">เจ็บหน้าอก หอบผิดปกติ ใจสั่น หรือหน้ามืดระหว่างออกกำลังกาย ให้หยุดทันทีและพบแพทย์</p>
  <div class="row"><button class="txt teal" data-a="fix" data-t="run" data-v="${r.id}">แก้ตัวเลข</button>${delBtn('runs',r)}</div>
  ${R.length>1?`<div class="card" style="padding:6px 18px"><h3 style="padding:12px 0 4px">ทั้งหมด ${R.length} ครั้ง</h3>${R.slice(0,60).map(x=>`<button class="li" style="width:100%;text-align:left;font-weight:400" data-a="pr" data-v="${x.id}"${x.id===r.id?' aria-current="true"':''}><span class="n${x.id===r.id?' run':''}">${C.day(x.date)} ${x.type}</span><span>${x.km} กม.</span><span class="m" style="width:64px;text-align:right">${C.pace(x.sec/x.km)}</span></button>`).join('')}</div>`:''}`;
}
const rpe=(v,a,id)=>`<div class="rpe">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button data-a="${a}" data-v="${n}" data-i="${id}" aria-pressed="${v===n}">${n}</button>`).join('')}</div><div class="row xs m"><span>1 สบายมาก</span><span>10 สุดแรง</span></div>`;
const empty=(h,t)=>`<h1>${h}</h1><p class="m">${t}</p><button class="big" data-a="tab" data-v="send">ส่งรูป</button>`;
function ask(){
  if(!MAC.code)return`<div class="card"><h3>ถาม AION</h3><p class="m s">ต่อ Mac mini ในหน้าตั้งค่าก่อน จึงจะถามเป็นคำพูดได้ หรือคัดลอกสรุปตัวเลขไปถามที่อื่น</p><div class="row"><button class="txt teal" data-a="tab" data-v="set">ไปหน้าตั้งค่า</button><button class="txt teal" data-a="copy">คัดลอกสรุป</button></div></div>`;
  return`<form class="col tight" data-f="ask"><label class="lb" style="font-size:16px;font-weight:600;color:var(--ink)">ถาม AION<input class="box" name="q" maxlength="300" autocomplete="off" placeholder="เช่น ทำไมชีพจรขึ้นตอนท้าย"></label><button class="big t" style="margin-top:8px"${S.ask?' disabled':''}>${S.ask?'AION กำลังคิด':'ถาม'}</button>${S.ans?`<div class="card gt ans" style="margin-top:8px">${esc(S.ans)}</div>`:''}</form>`;
}

/* ---------- การนอน ---------- */
function vSleep(){
  const L=byDate(DB.sleeps);if(!L.length)return head('การนอน')+empty('ยังไม่มีการนอน','แคปหน้าการนอนหลับแบบ "วัน" จากแอปนาฬิกา เลื่อนยาวให้เห็นถึงอัตราการหายใจ');
  const s=L.find(x=>x.id===S.slp)||L[0],a=C.sleep(s,DB.sleeps,DB.runs,DB.set),st=[['หลับลึก (N3)','deep','#5560D8'],['หลับตื้น (N1/N2)','light','#A9B4F2'],['REM','rem','#FF9257']].filter(x=>s[x[1]]!=null);
  const rg=Object.keys(C.RG).filter(k=>s[k]!=null),end=L[0].date>C.dk(new Date)?L[0].date:C.dk(new Date),D=C.sleepDays(DB.sleeps),days=Array.from({length:7},(_,i)=>C.addDay(end,i-6)).map(k=>({k,min:(D.find(d=>d.k===k)||{min:0}).min})),mx=Math.max(540,...days.map(d=>d.min));
  return head('การนอน')+`<div class="col tight"><p class="s m">ตื่นวันที่ ${C.day(s.date)} ${s.date.slice(0,4)}</p><h1>${esc(a.head)}</h1></div>
  <div class="card gs col"><div class="v" style="font-size:44px;text-shadow:0 0 var(--g) var(--sleepT)">${Math.floor(s.min/60)}<small>ชม.</small> ${s.min%60}<small>นาที</small></div>
  ${s.bed||s.wake||s.wakes!=null?`<p class="s m">${s.bed&&s.wake?`${s.bed} ถึง ${s.wake} น. `:''}${s.wakes!=null?`ตื่น ${s.wakes} ครั้ง`:''}</p>`:''}
  ${st.length>1?`<div class="stg" aria-hidden="true">${st.map(x=>`<i style="flex:${s[x[1]]||.1};background:${x[2]}"></i>`).join('')}</div>${st.map(x=>`<div class="row s"><span style="display:flex;align-items:center;gap:8px"><i class="dot" style="background:${x[2]}"></i>${x[0]}</span><span><b style="font-weight:600">${C.hm(s[x[1]])}</b> <span class="m">${Math.round(s[x[1]]/s.min*100)}%</span></span></div>`).join('')}`:''}</div>
  ${rg.length?`<div class="card col"><h3>เทียบกับช่วงปกติของตัวเอง</h3>${rg.map(k=>{const g=s.rg&&s.rg[k],[n,u]=C.RG[k],x=g?Math.max(0,Math.min(100,(s[k]-g[0])/(g[1]-g[0])*100)):0,o=g&&(s[k]<g[0]||s[k]>g[1]);return`<div><div class="row s"><span>${n}</span><span><b style="font-weight:600;font-size:18px"${o?' class="run"':''}>${s[k]}</b> ${u}</span></div>${g?`<div style="display:flex;align-items:center;gap:12px;padding-top:4px" class="xs m"><span style="width:22px">${g[0]}</span><div class="track"><i style="left:${x}%${o?';background:var(--run)':''}"></i></div><span style="width:22px;text-align:right">${g[1]}</span></div>`:'<p class="xs m">ไม่มีช่วงปกติในรูป</p>'}</div>`}).join('')}</div>`:''}
  <div class="col">${items(a.items)}</div>
  <div class="card col"><h3>7 วันล่าสุด</h3><div class="bars">${days.map(d=>`<div><span>${d.min?C.hm(d.min):''}</span><i class="${d.min?'':'z'}" style="height:${d.min/mx*72}%"></i><span>${+d.k.slice(8)}</span></div>`).join('')}</div></div>
  ${ask()}<p class="xs m">อ่านจากนาฬิกา ไม่ใช่การวินิจฉัย นอนไม่หลับเรื้อรังหรือหยุดหายใจขณะหลับควรปรึกษาแพทย์</p>
  <div class="row"><button class="txt teal" data-a="fix" data-t="sleep" data-v="${s.id}">แก้ตัวเลข</button>${delBtn('sleeps',s)}</div>
  ${L.length>1?`<div class="card" style="padding:6px 18px"><h3 style="padding:12px 0 4px">ทั้งหมด ${L.length} รายการ</h3>${L.slice(0,60).map(x=>`<button class="li" style="width:100%;text-align:left;font-weight:400" data-a="ps" data-v="${x.id}"><span class="n${x.id===s.id?' sleep':''}">${C.day(x.date)}</span><span class="m">${x.bed||''}</span><span style="width:64px;text-align:right">${C.hm(x.min)}</span></button>`).join('')}</div>`:''}`;
}

/* ---------- ค่าอื่น ---------- */
function vVit(){
  const k=S.vit,L=byDate(DB.vitals.filter(v=>v.k===k)),[n,u]=VIT[k],nums=[...L].reverse().slice(-14);
  return head(n)+`<h1>${n}</h1>${k==='heart'?'<p class="m">ค่านี้คือชีพจรล่าสุดที่วัดได้ ไม่ใช่ชีพจรขณะพัก</p><button class="big" data-a="tab" data-v="live">ดูชีพจรสดจากนาฬิกา</button>':''}${k!=='mood'&&nums.length>2?`<div class="card gt" style="padding:18px 12px">${trend(nums)}</div>`:''}
  <div class="card" style="padding:4px 18px">${L.map(x=>`<div class="li"><span class="n">${C.day(x.date)} ${x.date.slice(0,4)}</span><b style="font-weight:600">${esc(x.v)} ${u}</b>${delBtn('vitals',x).replace('ลบรายการนี้','ลบ').replace('แตะอีกครั้งเพื่อลบ','ยืนยันลบ')}</div>`).join('')||'<p class="m" style="padding:14px 0">ยังไม่มีข้อมูล</p>'}</div><button class="pill" data-a="new" data-v="vitals">เพิ่มค่า</button>`;
}
function trend(A){const v=A.map(x=>x.v),lo=Math.min(...v),hi=Math.max(...v),n=v.length,x=i=>34+i*(266/(n-1)),y=a=>hi===lo?60:92-(a-lo)/(hi-lo)*62;return`<svg class="ch" viewBox="0 0 334 124" role="img" aria-label="แนวโน้ม ${v.join(' ')}"><polyline points="${v.map((a,i)=>x(i)+','+y(a)).join(' ')}" style="fill:none;stroke:var(--teal);stroke-width:3;stroke-linejoin:round"/>${v.map((a,i)=>`<circle cx="${x(i)}" cy="${y(a)}" r="4" style="fill:var(--teal)"/>${i===0||i===n-1?`<text x="${x(i)}" y="${y(a)-12}">${a}</text><text class="x" x="${x(i)}" y="120">${C.day(A[i].date)}</text>`:''}`).join('')}</svg>`}

/* ---------- ส่งรูปและตรวจค่า ---------- */
const FR=[['date','วันและเวลา','dt'],['type','ชนิด','ty'],['km','ระยะทาง (กม.)','n'],['sec','เวลา (นาที:วินาที)','ms'],['hr','ชีพจรเฉลี่ย (bpm)','n'],['cad','รอบขา (ก้าว/นาที)','n'],['stride','ช่วงก้าว (ซม.)','n'],['steps','จำนวนก้าว','n'],['kcal','พลังงาน (kcal)','n'],['load','ปริมาณการฝึก','n'],['vo2','VO2Max','n'],['recov','เวลาฟื้นตัว (ชม.)','n']];
const FS=[['date','ตื่นวันที่','d'],['min','เวลานอนรวม (ชม.:นาที)','hm'],['bed','เข้านอน','t'],['wake','ตื่น','t'],['deep','หลับลึก (ชม.:นาที)','hm'],['light','หลับตื้น (ชม.:นาที)','hm'],['rem','REM (ชม.:นาที)','hm'],['wakes','ตื่นกลางดึก (ครั้ง)','n'],['hr','ชีพจรขณะหลับ','n'],['hrv','HRV (มิลลิวินาที)','n'],['spo2','ออกซิเจน (%)','n'],['rr','หายใจ (ครั้ง/นาที)','n']];
const show=(v,t)=>v==null?'':t==='ms'?C.ms(v):t==='hm'?C.hm(v):v;
function read(s,t){s=s.trim();if(!s)return null;if(t==='n'){const v=parseFloat(s.replace(/,/g,''));return isFinite(v)&&v>=0?v:null}if(t==='ms'){const v=P.secs(s);return v??null}if(t==='hm'){const m=s.match(/^(\d{1,2})[:.](\d{1,2})$/);return m&&+m[2]<60?+m[1]*60+ +m[2]:null}if(t==='dt')return isDT(s.slice(0,16))?s.slice(0,16):null;if(t==='d')return isDay(s)?s:null;return s}
function field(d,i,[k,n,t]){const v=show(d[k],t),at=`data-in="${i}" data-k="${k}" data-ty="${t}"`;
  if(t==='ty')return`<label>${n}<select ${at}>${['วิ่ง','เดิน','ปั่นจักรยาน','อื่นๆ'].map(o=>`<option${o===v?' selected':''}>${o}</option>`).join('')}</select></label>`;
  return`<label${t==='dt'?' class="w2"':''}>${n}<input ${at} ${t==='dt'?'type="datetime-local"':t==='d'?'type="date"':t==='t'?'type="time"':`type="text" autocomplete="off" inputmode="${t==='n'?'decimal':'text'}"`} value="${esc(v)}"></label>`}
function chk(d){const c=d.kind==='run'?C.check(d.data):d.kind==='sleep'?C.checkSleep(d.data):{ok:[],bad:[]};return`${c.ok.length?`<div><h3 class="teal">ตรวจทานแล้วตรงกัน</h3><p class="s">${c.ok.join(' ')}</p></div>`:''}${c.bad.length?`<div><h3 class="run">ไม่ตรงกัน ดูอีกครั้ง</h3>${c.bad.map(b=>`<p class="s">${esc(b)}</p>`).join('')}</div>`:''}`}
const dup=d=>d.kind==='vitals'?null:DB[d.kind+'s'].find(x=>x.id!==d.id&&ukey(d.kind+'s',x)===ukey(d.kind+'s',d.data));
function vSend(){
  if(S.prog)return head('ส่งรูป')+`<h1>กำลังอ่านรูปที่ ${S.prog.i} จาก ${S.prog.n}</h1><p class="m">${S.prog.t}</p><div class="prog"><i style="width:${S.prog.p}%"></i></div>`;
  if(S.drafts)return head('ตรวจก่อนบันทึก')+`<div class="col tight"><h1>${S.fix?'แก้ตัวเลข':S.man?'กรอกข้อมูล':'อ่านได้แบบนี้ ถูกไหม'}</h1><p class="m">${S.man||S.fix?'ช่องไหนไม่มีข้อมูล เว้นว่างได้':'แตะตัวเลขเพื่อแก้ ช่องที่อ่านไม่ได้จะว่างไว้'}</p></div>${S.skip.map(t=>`<p class="s run">${esc(t)}</p>`).join('')}`
    +S.drafts.map((d,i)=>{const run=d.kind==='run',g=run?'gr':d.kind==='sleep'?'gs':'gt',t=run?'ออกกำลังกาย':d.kind==='sleep'?'การนอน':'ค่าสุขภาพ';
      const f=d.kind==='vitals'?d.data.map((v,j)=>`<div class="w2" style="display:grid;grid-template-columns:1fr 1fr;gap:20px"><label>${VIT[v.k][0]} ${VIT[v.k][1]&&v.k!=='steps'?`(${VIT[v.k][1]})`:''}<input type="text" inputmode="${v.k==='mood'?'text':'decimal'}" autocomplete="off" data-vt="${i}" data-j="${j}" data-k="v" value="${esc(v.v)}"></label><label>${v.guess?'<span class="run">อ่านวันที่ไม่ได้ ตรวจด้วย</span>':'วันที่'}<input type="date" data-vt="${i}" data-j="${j}" data-k="date" value="${v.date}"></label></div>`).join(''):(run?FR:FS).map(x=>field(d.data,i,x)).join('');
      const sp=run&&(d.data.splits||[]).length;
      return`<section class="col"><div class="row"><h2>${t}</h2><button class="txt m" data-a="dropD" data-v="${i}">${S.fix?'ยกเลิก':'ไม่เอารายการนี้'}</button></div><div class="card ${g}"><div class="f">${f}</div>${sp?`<p class="s m" style="padding-top:12px">มีข้อมูลรายช่วง ${sp} ช่วง</p>`:''}</div>${d.warn.map(w=>`<p class="s run">${esc(w)}</p>`).join('')}<div class="col" id="chk${i}">${chk(d)}</div>${dup(d)?'<p class="s run">มีรายการวันเวลานี้อยู่แล้ว ถ้าบันทึกจะแทนของเดิม</p>':''}${run?`<div class="col tight"><h3>รอบนี้เหนื่อยแค่ไหน (ไม่บังคับ)</h3>${rpe(d.data.rpe,'rpeD',i)}</div>`:''}</section>`}).join('')
    +(S.drafts.length?`<button class="big" data-a="saveD">บันทึกและวิเคราะห์</button>`:'')+`<button class="txt m" data-a="cancelD" style="text-align:center">ทิ้งทั้งหมด</button>`;
  return head('ส่งรูป')+`<div class="col tight"><h1>ส่งรูปจากแอปนาฬิกา</h1><p class="m">เลือกได้หลายรูปพร้อมกัน ตัวเลขอ่านในเครื่องนี้ รูปไม่ถูกส่งออกและไม่ถูกเก็บ</p></div><button class="big" data-a="pick">เลือกรูป</button>${S.skip.map(t=>`<p class="s run">${esc(t)}</p>`).join('')}
  <div class="card col"><h3>รูปที่อ่านได้ (HUAWEI Health ภาษาไทย)</h3>${[['วิ่ง','หน้า "รายละเอียด" และแท็บ "เซสชั่น" ส่งคู่กันจะวิเคราะห์ได้ละเอียด'],['การนอน','หน้า "การนอนหลับ" แบบวัน เลื่อนแคปยาวให้ครบ'],['หน้าแรก','ก้าว ชีพจร น้ำหนัก ออกซิเจน อุณหภูมิผิวหนัง']].map(x=>`<div><b style="font-weight:600">${x[0]}</b><p class="s m">${x[1]}</p></div>`).join('')}</div>
  <div class="col tight"><h3>กรอกเอง</h3><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:8px"><button class="pill" style="padding:0" data-a="new" data-v="run">วิ่ง</button><button class="pill" style="padding:0" data-a="new" data-v="sleep">การนอน</button><button class="pill" style="padding:0" data-a="new" data-v="vitals">ค่าอื่น</button></div></div>`;
}
let worker=null;
async function getWorker(){
  if(worker)return worker;
  if(!window.Tesseract)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='ocr/tesseract.min.js';s.onload=ok;s.onerror=()=>{s.remove();no(Error('load'))};document.head.append(s)});
  const u=f=>new URL(f,document.baseURI).href;
  worker=await Tesseract.createWorker(['tha','eng'],1,{workerPath:u('ocr/worker.min.js'),corePath:u('ocr/tesseract-core-simd-lstm.wasm.js'),langPath:u('ocr'),workerBlobURL:false,logger:m=>{if(S.prog&&m.status==='recognizing text'){S.prog.p=Math.round(m.progress*100);const b=app.querySelector('.prog i');if(b)b.style.width=S.prog.p+'%'}}});
  await worker.setParameters({tessedit_pageseg_mode:'11',preserve_interword_spaces:'1',user_defined_dpi:'300'});return worker;
}
async function toCanvas(f){
  const url=URL.createObjectURL(f);try{const i=new Image;i.src=url;await i.decode();
    const w=i.naturalWidth,h=i.naturalHeight,W=w>h?2576:1284,c=document.createElement('canvas');c.width=W;c.height=Math.min(9000,Math.round(h*W/w));const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(i,0,0,W,Math.round(h*W/w));
    const d=x.getImageData(0,0,c.width,c.height),q=d.data;let sum=0;for(let k=0;k<q.length;k+=4){const g=q[k]*.299+q[k+1]*.587+q[k+2]*.114;q[k]=q[k+1]=q[k+2]=g;sum+=g}
    if(sum/(q.length/4)<110)for(let k=0;k<q.length;k+=4)q[k]=q[k+1]=q[k+2]=255-q[k]; /* แอปต้นทางโหมดมืด */
    x.putImageData(d,0,0);return c}finally{URL.revokeObjectURL(url)}
}
async function readPics(files){
  files=[...files].slice(0,12);const got=[];S.skip=[];S.man=S.fix=false;S.tab='send';
  for(let i=0;i<files.length;i++){S.prog={i:i+1,n:files.length,p:0,t:worker?'อ่านตัวเลขในเครื่องนี้':'ครั้งแรกต้องโหลดตัวอ่านราว 8 MB ครั้งต่อไปจะเร็วขึ้น'};draw();
    try{const c=await toCanvas(files[i]),w=await getWorker(),r=await w.recognize(c,{},{text:true,blocks:true});
      const L=(r.data.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)).map(l=>({t:l.text.trim(),x:l.bbox.x0,y:l.bbox.y0,x1:l.bbox.x1,y1:l.bbox.y1,w:l.words.map(q=>({t:q.text,...q.bbox}))}));
      const d=P.parseImage(L,c.width);d&&(d.kind!=='vitals'||d.data.length)?got.push(d):S.skip.push(`รูปที่ ${i+1} ไม่ใช่หน้าที่รู้จัก ลองกรอกเอง`)}
    catch(e){console.error(e);S.skip.push(e.message==='load'?'โหลดตัวอ่านรูปไม่ได้ ต่อเน็ตแล้วลองใหม่':`เปิดหรืออ่านรูปที่ ${i+1} ไม่ได้`);if(e.message==='load')break}}
  S.prog=null;S.drafts=got.length?P.mergeDrafts(got):null;draw();scrollTo(0,0);
}
function saveDrafts(){
  const add={runs:[],sleeps:[],vitals:[]},u=Date.now();
  for(const d of S.drafts){
    if(d.kind==='vitals'){for(const v of d.data){if(v.v===''||v.v==null)continue;if(!isDay(v.date)||(v.k!=='mood'&&!N(v.v)))return toast(`ตรวจ${VIT[v.k][0]}อีกครั้ง`);const o=DB.vitals.find(x=>x.k===v.k&&x.date===v.date);add.vitals.push({id:o?o.id:uid(),u,k:v.k,v:v.v,date:v.date})}continue}
    const x=Object.fromEntries(Object.entries(d.data).filter(e=>e[1]!=null)),t=d.kind+'s';
    if(d.kind==='run'&&!(isDT(x.date)&&x.km>0&&x.sec>0))return toast('ต้องมีวันเวลา ระยะทาง และเวลา');
    if(d.kind==='sleep'&&!(isDay(x.date)&&x.min>0))return toast('ต้องมีวันที่ตื่นและเวลานอนรวม');
    if(x.date.slice(0,10)>C.dk(new Date))return toast('วันที่เป็นอนาคต ตรวจอีกครั้ง');
    const o=dup(d);add[t].push({...(d.id?{}:o),...x,id:d.id||(o?o.id:uid()),u})/* ส่งรูปซ้ำ คะแนนความเหนื่อยเดิมยังอยู่ */}
  if(!add.runs.length&&!add.sleeps.length&&!add.vitals.length)return toast('ยังไม่มีค่าให้บันทึก');
  for(const t in add)for(const x of add[t]){DB[t]=DB[t].filter(y=>y.id!==x.id&&ukey(t,y)!==ukey(t,x));DB[t].push(x);delete DB.del[x.id]}
  if(!save())return;syncSoon();S.drafts=null;S.skip=[];S.fix=S.man=false;toast('บันทึกแล้ว');
  add.runs.length?go('run',{run:byDate(add.runs)[0].id}):add.sleeps.length?go('sleep',{slp:byDate(add.sleeps)[0].id}):go('home');
}

/* ---------- ตั้งค่า ---------- */
function vSet(){
  const s=DB.set,r=byDate(DB.runs).find(x=>x.hr),z=r&&C.zone(r.hr,s),num=(k,n)=>`<label class="lb" style="gap:6px;font-size:15px">${n}<input class="box" inputmode="numeric" autocomplete="off" data-set="${k}" value="${esc(s[k])}" placeholder="ยังไม่ใส่"></label>`;
  return head('AION Health')+`<h1>ตั้งค่า</h1><div class="col tight" style="gap:10px"><h3>โหมดสี</h3>${seg('theme',s.theme,[['dark','มืด'],['light','สว่าง'],['auto','ตามเครื่อง']])}</div><div class="col tight" style="gap:10px"><h3>แสงเรือง</h3>${seg('glow',s.glow,[[0,'ปิด'],[1,'นุ่ม'],[2,'เต็ม']])}</div>
  <div class="card col"><h3>ข้อมูลสำหรับคำนวณ</h3><div class="grid">${num('age','อายุ (ปี)')}${num('rest','ชีพจรขณะพัก')}</div><p class="s m" id="zt">${zt()}</p><button class="txt teal" data-a="tab" data-v="live">วัดชีพจรขณะพักจากนาฬิกา</button></div>
  <div class="card" style="padding:4px 20px"><div class="li" style="padding:12px 0"><div class="n"><b style="font-weight:600">ทำงานเวรดึก</b><p class="xs m">เพิ่มปุ่ม "ลงเวรดึกวันนี้" ในหน้าแรก วันนั้นจะแนะนำให้พักหรือซ้อมเบา</p></div><button class="sw" data-a="night" aria-pressed="${s.night}">${s.night?'เปิด':'ปิด'}</button></div><button class="txt teal" style="min-height:56px" data-a="topics">ปรับหัวข้อหน้าแรก</button></div>
  <form class="card col" data-f="mac"><div><h3>Mac mini</h3><p class="s m">ใช้ถาม AION และสำรองข้อมูล ถ้าไม่ต่อ แอปยังใช้ได้ตามปกติ</p></div><label class="lb" style="gap:6px">ที่อยู่<input class="box" name="url" inputmode="url" autocomplete="off" value="${esc(MAC.url)}"></label><label class="lb" style="gap:6px">รหัสเข้าใช้<input class="box" name="code" type="password" autocomplete="off" value="${esc(MAC.code)}"></label><button class="big t">${MAC.code?'บันทึกและซิงก์':'ต่อ Mac mini'}</button>${S.sync?`<p class="s">${esc(S.sync)}</p>`:''}${MAC.code?'<button type="button" class="txt m" data-a="unmac">เลิกต่อ Mac mini</button>':''}</form>
  <div class="card col tight"><h3>ข้อมูลในเครื่องนี้</h3><p class="s m">ออกกำลังกาย ${DB.runs.length} การนอน ${DB.sleeps.length} ค่าอื่น ${DB.vitals.length} รายการ ถ้าล้างข้อมูลเบราว์เซอร์จะหายหมด ควรเก็บไฟล์สำรองไว้</p><div class="row"><button class="txt teal" data-a="exp">เก็บไฟล์สำรอง</button><button class="txt teal" data-a="imp">นำเข้าไฟล์</button></div><button class="txt ${S.del==='all'?'heart':'m'}" data-a="wipe">${S.del==='all'?'แตะอีกครั้งเพื่อลบข้อมูลทั้งหมดในเครื่องนี้':'ลบข้อมูลทั้งหมดในเครื่องนี้'}</button></div>
  <p class="xs m">AION Health ช่วยอ่านแนวโน้มจากนาฬิกา ไม่ใช่เครื่องมือแพทย์และไม่ใช้วินิจฉัย เกณฑ์ที่ใช้: กิจกรรมทางกาย WHO 2020, ภาระซ้อมแบบ session-RPE (Foster 2001), ชีพจรสูงสุดโดยประมาณ 208 ลบ 0.7 คูณอายุ (Tanaka 2001) ห้ามใส่ข้อมูลผู้ป่วย</p>
  ${location.pathname.includes('/eng/')?'<a href="../" class="teal" style="min-height:44px;display:flex;align-items:center;font-weight:600;text-decoration:none">กลับกรุงเก่า</a>':''}`;
}
function zt(){const r=byDate(DB.runs).find(x=>x.hr),z=C.zone(r?r.hr:120,DB.set);if(!z)return'ใส่ทั้งสองช่อง แล้วจะบอกความหนักของการออกกำลังกายได้';return`ชีพจรสูงสุดโดยประมาณ ${z.max} bpm`+(r?` ครั้งล่าสุดเฉลี่ยราว ${z.pct}% ของชีพจรสำรอง ระดับ${z.name}`:'')}

/* ---------- Mac mini ---------- */
const MERR={code:'รหัสไม่ถูก',locked:'ใส่รหัสผิดหลายครั้ง รอ 10 นาที',busy:'AION กำลังตอบเรื่องอื่นอยู่ ลองใหม่อีกสักครู่',model:'Mac mini ยังไม่มีโมเดล รัน install.sh อีกครั้ง',timeout:'ใช้เวลานานเกินไป ลองถามสั้นลง',ollama:'Ollama บน Mac mini ไม่ตอบ',origin:'เซิร์ฟเวอร์ยังไม่อนุญาตเว็บนี้ เพิ่มใน config.json'};
async function mac(path,method,body,ms=20000){
  const ac=new AbortController,t=setTimeout(()=>ac.abort(),ms);
  try{const r=await fetch(MAC.url.replace(/\/+$/,'')+path,{method,signal:ac.signal,headers:{'content-type':'application/json','x-aionhealth-code':MAC.code},body:body?JSON.stringify(body):undefined}),j=await r.json().catch(()=>({error:'ollama'}));
    if(j.error){const e=Error(MERR[j.error]||'Mac mini ตอบผิดปกติ');e.c=j.error;throw e}return j}
  catch(e){if(e.c)throw e;throw Error(e.name==='AbortError'?MERR.timeout:'ต่อ Mac mini ไม่ได้ ตรวจว่าเครื่องเปิดอยู่')}finally{clearTimeout(t)}
}
let sy=null,st;
function syncSoon(){if(!MAC.code)return;clearTimeout(st);st=setTimeout(()=>sync().catch(()=>{}),1500)}
function sync(){return sy=(sy||Promise.resolve()).catch(()=>{}).then(async()=>{for(let i=0;i<3;i++){const g=await mac('/data','GET');DB=merge(DB,g.data||fresh());save();try{await mac('/data','PUT',{rev:g.rev,data:DB});return}catch(e){if(e.c!=='rev')throw e}}throw Error('ซิงก์ไม่สำเร็จ ลองใหม่')})}

/* ---------- วาดและรับคำสั่ง ---------- */
function draw(){
  look();app.innerHTML=({home:vHome,run:vRun,sleep:vSleep,send:vSend,set:vSet,vit:vVit,live:()=>vLive()})[S.tab]();
  $('tab').firstChild.innerHTML=[['home','วันนี้'],['run','การวิ่ง'],['sleep','การนอน'],['send','ส่งรูป']].map(([k,n],i)=>`<button class="a${i}" data-a="tab" data-v="${k}"${S.tab===k?' aria-current="page"':''}>${n}</button>`).join('');
}
const blank={run:()=>({kind:'run',warn:[],data:{type:'วิ่ง',date:C.dk(new Date)+'T06:00'}}),sleep:()=>({kind:'sleep',warn:[],data:{date:C.dk(new Date)}}),vitals:()=>({kind:'vitals',warn:[],data:Object.keys(VIT).map(k=>({k,v:'',date:C.dk(new Date)}))})};
const ACT={
  tab:v=>{if(S.prog)return toast('รออ่านรูปให้เสร็จก่อน');go(v)},vit:v=>go('vit',{vit:v}),
  edit:()=>{S.edit=!S.edit;draw()},topics:()=>go('home',{edit:true}),
  mv:(v,b)=>{const o=[...DB.set.order],i=+v,j=i+ +b.dataset.d;[o[i],o[j]]=[o[j],o[i]];setS({order:o});draw();const q=app.querySelector(`[data-a=mv][data-v="${j}"][data-d="${b.dataset.d}"]:not(:disabled)`);if(q)q.focus()},
  off:v=>{const o=DB.set.off;setS({off:o.includes(v)?o.filter(x=>x!==v):[...o,v]});draw()},
  rst:()=>{setS({order:Object.keys(TOP),off:[...OFF]});draw()},
  shift:()=>{const k=C.dk(new Date);DB.shifts=DB.shifts.includes(k)?DB.shifts.filter(x=>x!==k):[...DB.shifts,k].slice(-90);save();draw()},
  theme:v=>{setS({theme:v});draw()},glow:v=>{setS({glow:+v});draw()},night:()=>{setS({night:!DB.set.night});draw()},
  pr:v=>go('run',{run:v}),ps:v=>go('sleep',{slp:v}),
  del:(v,b)=>{if(S.del!==v){S.del=v;return draw()}const t=b.dataset.t;DB[t]=DB[t].filter(x=>x.id!==v);DB.del[v]=Date.now();S.del='';save();syncSoon();toast('ลบแล้ว');draw()},
  fix:(v,b)=>{const k=b.dataset.t,x=DB[k+'s'].find(x=>x.id===v);go('send',{drafts:[{kind:k,id:v,warn:[],data:structuredClone(x)}],fix:true,man:false,skip:[]})},
  rpeS:(v,b)=>{const r=DB.runs.find(x=>x.id===b.dataset.i);r.rpe=r.rpe===+v?undefined:+v;r.u=Date.now();save();syncSoon();draw()},
  rpeD:(v,b)=>{const d=S.drafts[+b.dataset.i].data;d.rpe=d.rpe===+v?null:+v;draw()},
  pick:()=>$('pics').click(),new:v=>go('send',{drafts:[blank[v]()],man:true,fix:false,skip:[]}),
  dropD:v=>{S.drafts.splice(+v,1);if(!S.drafts.length)S.drafts=null;S.fix=false;draw()},cancelD:()=>{S.drafts=null;S.skip=[];S.fix=S.man=false;draw()},saveD:saveDrafts,
  copy:async()=>{try{await navigator.clipboard.writeText(C.facts(DB,new Date));toast('คัดลอกแล้ว ข้อความนี้มีข้อมูลสุขภาพ วางเฉพาะที่ไว้ใจ')}catch{toast('คัดลอกไม่ได้')}},
  exp:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'aionhealth',v:1,...DB})],{type:'application/json'}));a.download=`aionhealth-${C.dk(new Date)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},
  imp:()=>$('imp').click(),
  wipe:()=>{if(S.del!=='all'){S.del='all';return draw()}DB={...fresh(),set:DB.set};save();S.del='';toast('ลบแล้ว');draw()},
  unmac:()=>{MAC.code='';try{localStorage.setItem(MKEY,JSON.stringify(MAC))}catch{}S.sync='';draw()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&ACT[b.dataset.a])ACT[b.dataset.a](b.dataset.v,b)});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
  if(d.in!=null){const x=S.drafts[+d.in];x.data[d.k]=read(t.value,d.ty);$('chk'+d.in).innerHTML=chk(x)}
  else if(d.vt!=null){const v=S.drafts[+d.vt].data[+d.j];if(d.k==='date'){v.date=t.value}else v.v=v.k==='mood'?t.value.slice(0,20):t.value.trim()===''?'':read(t.value,'n')}
  else if(d.set){const n=parseInt(t.value,10);setS({[d.set]:n>0&&n<200?n:''});$('zt').textContent=zt()}});
document.addEventListener('submit',async e=>{const f=e.target.dataset.f;if(!f)return;e.preventDefault();
  if(f==='ask'){const q=e.target.q.value.trim();if(!q||S.ask)return;S.ask=true;S.ans='';const y=scrollY;draw();scrollTo(0,y);try{S.ans=(await mac('/ask','POST',{q,facts:C.facts(DB,new Date)},170000)).answer}catch(x){S.ans=x.message}S.ask=false;if(S.tab==='run'||S.tab==='sleep'){const y=scrollY;draw();scrollTo(0,y);const i=app.querySelector('[name=q]');if(i)i.value=q}}
  if(f==='mac'){let u;try{u=new URL(e.target.url.value.trim())}catch{return toast('ที่อยู่ไม่ถูก')}if(u.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(u.hostname))return toast('ต้องเป็น https');MAC={url:u.origin,code:e.target.code.value.trim()};if(!MAC.code)return toast('ใส่รหัสก่อน');
    S.sync='กำลังต่อ';draw();try{await sync();try{localStorage.setItem(MKEY,JSON.stringify(MAC))}catch{}S.sync='ซิงก์แล้ว '+new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'})}catch(x){S.sync=x.message}if(S.tab==='set')draw()}});
$('pics').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)readPics(f)};
$('imp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='aionhealth')throw 0;const n=DB.runs.length+DB.sleeps.length+DB.vitals.length;DB=merge(DB,j);if(!save())return;syncSoon();toast(`นำเข้าแล้ว เพิ่ม ${DB.runs.length+DB.sleeps.length+DB.vitals.length-n} รายการ`);go('home')}catch{toast('ไฟล์นี้ไม่ใช่ไฟล์สำรองของ AION Health')}};
matchMedia('(prefers-color-scheme: light)').addEventListener('change',look);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.tab==='home'&&!S.edit)draw()});
draw();if(MAC.code)sync().then(()=>{if(S.tab==='home'&&!S.edit)draw()}).catch(()=>{});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
