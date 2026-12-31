/* ห้องนักบิน: หน้าปัดชีพจร แถบเลื่อนสองข้าง ไฟสถานะ และการเล่นซ้ำการวิ่ง */
'use strict';
const CK={mode:'day',lamp:'',rid:'',t:0,iv:0},CALM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const HX=107,clampHR=h=>Math.max(40,Math.min(200,h)),pol=(v,r)=>{const a=(150+(v-40)/160*240)*Math.PI/180;return(HX+r*Math.cos(a)).toFixed(1)+' '+(HX+r*Math.sin(a)).toFixed(1)};
const arc=(a,b,r)=>`M${pol(a,r)} A${r} ${r} 0 ${(b-a)/160*240>180?1:0} 1 ${pol(b,r)}`;
const TICKS=Array.from({length:33},(_,i)=>40+i*5).map(v=>`M${pol(v,97)} L${pol(v,v%20?91:85)}`).join(' ');

/* แถบเลื่อน: o={n ชื่อ,c สี,lo,hi,step,px,up ค่ามากอยู่บน,fmt,mark เส้นเป้าหมาย,val,v ข้อความ} */
const off=o=>o.val==null?0:-(o.up?o.hi-Math.max(o.lo,Math.min(o.hi,o.val)):Math.max(o.lo,Math.min(o.hi,o.val))-o.lo)*o.px;
function tape(o,id,left){
  let t='';if(o.val!=null||o.keep)for(let x=o.lo;x<=o.hi+1e-6;x+=o.step){const y=((o.up?o.hi-x:x-o.lo)*o.px).toFixed(1);t+=`<div class="tk${x===o.mark?' mk':''}" style="top:${y}px">${left?`<span>${o.fmt(x)}</span><i></i>`:`<i></i><span>${o.fmt(x)}</span>`}</div>`}
  return`<div class="tape ${left?'tl':'tr'}" style="--c:var(--${o.c});--cg:var(--${o.c}G)"><div class="mv" id="${id}m" style="transform:translateY(${off(o).toFixed(1)}px)">${t}</div><b id="${id}v">${esc(o.v)}</b></div>`;
}
function panel(p){
  const h=p.hr!=null?clampHR(p.hr):40,b=p.band;
  return`<section class="ckp" aria-label="หน้าปัด"><div class="ckh"><span class="${p.L.c}">${p.L.n}</span><span class="heart" id="ckN">${esc(p.name)}</span><span class="${p.R.c}">${p.R.n}</span></div><div class="ckb">${tape(p.L,'ckL',true)}
  <svg viewBox="0 0 214 214" role="img" aria-label="${p.hr!=null?`ชีพจร ${p.hr} ครั้งต่อนาที`:'ยังไม่มีค่าชีพจร'}" id="ckS"><path d="${arc(40,200,102)}" style="fill:none;stroke:var(--line);stroke-width:7"/><path id="ckA" class="mv" pathLength="160" d="${arc(40,200,102)}" style="fill:none;stroke:var(--heart);stroke-width:7;stroke-dasharray:${h-40} 400;filter:drop-shadow(0 0 calc(var(--g)/4) var(--heartG));opacity:${p.dim?.55:1}"/>
  ${b?`<path d="${arc(clampHR(b[0]),clampHR(b[1]),92)}" style="fill:none;stroke:var(--sleep);stroke-width:4"/>`:''}<path d="${TICKS}" style="fill:none;stroke:var(--mute);stroke-width:1.5"/>${[40,80,120,160,200].map(v=>{const[x,y]=pol(v,70).split(' ');return`<text class="dl" x="${x}" y="${+y+4.5}">${v}</text>`}).join('')}
  <g id="ckG" class="mv" style="transform:rotate(${150+(h-40)*1.5}deg);transform-origin:107px 107px;opacity:${p.hr==null?0:p.dim?.55:1}"><path d="M163 107 190 102 204 107 190 112Z" style="fill:var(--heart);filter:drop-shadow(0 0 calc(var(--g)/4) var(--heartG))"/></g>
  <text class="dn" x="107" y="119" id="ckH">${p.hr??'–'}</text><text class="dl" x="107" y="139" style="font-size:14px">bpm</text><circle id="ckD" cx="107" cy="164" r="${p.hr==null?0:8}" class="beat" style="fill:var(--heart);animation-duration:${(60/(p.hr||60)).toFixed(2)}s;opacity:${p.dim?.55:1}"/>${b?'<text class="dl" x="107" y="196" style="fill:var(--sleep)">แถบม่วง: ชีพจรตอนหลับ</text>':''}</svg>
  ${tape(p.R,'ckR',false)}</div></section>`;
}
const T$=(i,t)=>{const e=$(i);if(e&&e.textContent!==String(t))e.textContent=t};
function movePanel(p){
  const h=p.hr!=null?clampHR(p.hr):40;if(!$('ckH'))return;T$('ckH',p.hr??'–');T$('ckN',p.name);T$('ckLv',p.L.v);T$('ckRv',p.R.v);
  $('ckLm').style.transform=`translateY(${off(p.L).toFixed(1)}px)`;$('ckRm').style.transform=`translateY(${off(p.R).toFixed(1)}px)`;
  $('ckA').style.strokeDasharray=`${h-40} 400`;$('ckG').style.transform=`rotate(${150+(h-40)*1.5}deg)`;$('ckG').style.opacity=p.hr==null?0:1;$('ckD').setAttribute('r',p.hr==null?0:8);
  const d=(60/(p.hr||60)).toFixed(2)+'s';if($('ckD').style.animationDuration!==d)$('ckD').style.animationDuration=d;$('ckS').setAttribute('aria-label',p.hr!=null?`ชีพจร ${p.hr} ครั้งต่อนาที`:'ยังไม่มีค่าชีพจร');
}
const band=()=>{const s=byDate(DB.sleeps).find(x=>x.rg&&x.rg.hr);return s?s.rg.hr:null};
const modes=m=>`<div class="ckm">${[['day','วันนี้','teal'],['run','เล่นซ้ำการวิ่ง','run'],['live','ชีพจรสด','heart']].map(([k,n,c])=>`<button data-a="ckMode" data-v="${k}" aria-pressed="${m===k}" style="--c:var(--${c});--cg:var(--${c}G)">${n}</button>`).join('')}</div>`;
const orb=(lv,h,p,b='')=>`<div class="ckq"><div id="orb" class="l${lv}" aria-hidden="true"></div><div style="flex:1;min-width:0"><h1 id="ckQ">${esc(h)}</h1>${p?`<p class="m s" id="ckP">${esc(p)}</p>`:''}${b}</div></div>`;

/* ---------- วันนี้ ---------- */
function lampOf(k,now){
  const td=C.dk(now),none=(n,txt,to='send')=>({n,v:'ไม่มี',st:'ขาดข้อมูล',c:'off',txt,to}),D=C.sleepDays(DB.sleeps).pop(),s=byDate(DB.sleeps)[0],r=byDate(DB.runs)[0];
  const old=(d,o)=>C.gap(d,td)>1?{...o,c:'off',st:C.ago(d,now),txt:`${o.txt} ข้อมูลของวันที่ ${C.day(d)}`}:o;
  if(k==='sleep'){if(!D)return none('การนอน','ยังไม่มีการนอน ส่งรูปหน้าการนอนได้เลย');const ok=D.min>=420;return old(D.k,{n:'การนอน',v:C.hm(D.min),c:ok?'ok':'warn',st:ok?'ปกติ':'น้อยไป',txt:`นอนรวม ${C.hm(D.min)} ชั่วโมง ${ok?'ถึง':'ยังไม่ถึง'}เกณฑ์ 7 ชั่วโมง`,to:'sleep'})}
  if(k==='shr'||k==='hrv'){const q=k==='shr'?'hr':'hrv',n=k==='shr'?'ชีพจรหลับ':'HRV',x=byDate(DB.sleeps).find(x=>x[q]!=null);if(!x)return none(n,`ยังไม่มี${n} ส่งรูปหน้าการนอนที่เลื่อนยาวให้ครบ`);const g=x.rg&&x.rg[q],v=x[q],lo=g&&v<g[0],hi=g&&v>g[1],bad=q==='hr'?hi:lo;return old(x.date,{n,v:String(v),c:!g?'info':bad?'warn':'ok',st:!g?'ไม่มีช่วงเทียบ':hi?'สูงกว่าปกติ':lo?'ต่ำกว่าปกติ':'ปกติ',txt:`${n} ${v} ${q==='hr'?'bpm':'มิลลิวินาที'}`+(g?` ช่วงปกติของตัวเอง ${g[0]} ถึง ${g[1]}`:''),to:'sleep'})}
  if(k==='rec'){if(!r||!r.recov)return none('ฟื้นตัว','ยังไม่มีเวลาฟื้นตัวจากนาฬิกา ส่งรูปหน้ารายละเอียดการวิ่ง');const h=(new Date(r.date).getTime()+r.sec*1000+r.recov*36e5-now)/36e5;return h>0?{n:'ฟื้นตัว',v:Math.ceil(h)+' ชม.',c:'warn',st:'ยังพัก',txt:`นาฬิกาประเมินว่าเหลืออีกราว ${Math.ceil(h)} ชั่วโมงจากการวิ่งวันที่ ${C.day(r.date)}`,to:'run'}:{n:'ฟื้นตัว',v:'ครบแล้ว',c:'ok',st:'พร้อม',txt:`พ้นเวลาฟื้นตัว ${r.recov} ชั่วโมงที่นาฬิกาประเมินไว้แล้ว`,to:'run'}}
  if(k==='run'){if(!r)return none('วิ่งล่าสุด','ยังไม่มีการวิ่ง ส่งรูปหน้ารายละเอียดได้เลย');return{n:r.type==='วิ่ง'?'วิ่งล่าสุด':r.type+'ล่าสุด',v:r.km+' กม.',c:'info',st:C.ago(r.date,now),txt:C.run(r,DB.runs,DB.set).head,to:'run'}}
  if(k==='week'){const w=C.week(DB.runs,DB.set,now),ok=w.eq>=150;return{n:'7 วันล่าสุด',v:w.eq+' นาที',c:ok?'ok':'info',st:ok?'ถึงเป้า':`อีก ${150-w.eq}`,txt:`ออกกำลังกาย ${w.min} นาที เทียบเท่าระดับปานกลาง ${w.eq} นาที เป้าหมาย WHO 150 นาทีขึ้นไป`,to:DB.runs.length?'run':'send'}}
  const x=latest(k),[n,u]=VIT[k];if(!x)return none(TOP[k][0],`ยังไม่มี${n} ส่งรูปหน้าแรกของแอปนาฬิกา หรือกรอกเอง`);
  const v=typeof x.v==='number'?x.v.toLocaleString('en-US'):x.v,q=k==='spo2'?C.spo2Note(x.v):'';
  return{n:k==='spo2'?'ออกซิเจน':k==='temp'?'ผิวหนัง':TOP[k][0],v:v+(k==='spo2'?'%':k==='weight'?' กก.':k==='temp'?'°':''),c:q?'warn':k==='spo2'?'ok':C.gap(x.date,td)>30?'off':'info',st:q?'วัดซ้ำ':C.ago(x.date,now),txt:`${n} ${v} ${u} วันที่ ${C.day(x.date)}${q?' '+q:''}`,vit:k};
}
function dayPanel(now){
  const h=latest('heart'),D=C.sleepDays(DB.sleeps).pop(),w=C.week(DB.runs,DB.set,now);
  return{hr:h?Math.round(h.v):null,dim:true,name:h?`ชีพจรล่าสุด ${C.day(h.date)}`:'ยังไม่มีชีพจร',band:band(),L:{n:'นอน (ชม.)',c:'sleep',lo:0,hi:14,step:1,px:38,up:true,fmt:x=>x,mark:7,val:D?D.min/60:null,v:D?C.hm(D.min):'–'},R:{n:'นาที/7วัน',c:'run',lo:0,hi:600,step:25,px:1.4,up:true,fmt:x=>x,mark:150,val:w.eq,v:String(w.eq)}};
}
function vDay(){
  const now=new Date,t=C.today(DB,now),s=DB.set,k=C.dk(now),L=s.order.filter(x=>!s.off.includes(x)),sel=L.includes(CK.lamp)?lampOf(CK.lamp,now):null;
  return(sel?orb(t.lv,sel.n+' '+sel.v,sel.txt,`<button class="txt teal" data-a="${sel.vit?'vit':'tab'}" data-v="${sel.vit||sel.to}">${sel.to==='send'?'ส่งรูป':'เปิดดู'}</button>`):orb(t.lv,t.head,t.body))+panel(dayPanel(now))
  +(s.night?`<div class="row"><span>ลงเวรดึกวันนี้</span><button class="sw" data-a="shift" aria-pressed="${DB.shifts.includes(k)}">${DB.shifts.includes(k)?'ใช่':'ไม่'}</button></div>`:'')
  +`<div class="lamps">${L.map(x=>{const l=lampOf(x,now);return`<button class="lamp ${l.c}" data-a="lamp" data-v="${x}" aria-pressed="${CK.lamp===x}"><span class="ls"><i></i>${esc(l.st)}</span><b>${esc(l.v)}</b><span class="m">${esc(l.n)}</span></button>`}).join('')}</div>${L.length?'':'<p class="m">ซ่อนไฟสถานะไว้ทั้งหมด</p>'}<button class="pill" data-a="edit">ปรับหัวข้อ</button>`;
}

/* ---------- เล่นซ้ำการวิ่ง ---------- */
const playable=()=>byDate(DB.runs).filter(r=>(r.splits||[]).filter(s=>s.sec>0&&s.km>0).length>=2);
const cur=()=>{const R=playable();return R.find(r=>r.id===CK.rid)||R[0]};
const tot=r=>r.splits.reduce((a,s)=>a+s.sec,0);
const lbl=(r,i)=>{const s=r.splits[i];return s.km>=.95&&s.km<=1.05?'กม. '+(i+1):i===r.splits.length-1?'ท้าย':'ช่วง '+(i+1)};
function at(r,t){let i=0,a=0,km=0;while(i<r.splits.length-1&&t>=a+r.splits[i].sec){a+=r.splits[i].sec;km+=r.splits[i].km;i++}return{i,km:km+Math.min(1,(t-a)/r.splits[i].sec)*r.splits[i].km}}
function range(v,step,pad){const lo=Math.floor((Math.min(...v)-pad)/step)*step,hi=Math.ceil((Math.max(...v)+pad)/step)*step;return{lo,hi}}
function runPanel(r){
  const {i}=at(r,CK.t),s=r.splits[i],P=r.splits.map(x=>x.sec/x.km),Q=r.splits.map(x=>x.cad).filter(Boolean),pr=range(P,10,40),wide=pr.hi-pr.lo>240?30:10,p2=range(P,wide,40),q=Q.length?range(Q,2,8):{lo:0,hi:0};
  return{hr:s.hr??null,name:'ชีพจรเฉลี่ย '+lbl(r,i),band:band(),L:{n:'เพซ',c:'teal',...p2,step:wide,px:wide===10?3.2:1.1,fmt:C.ms,val:P[i],v:C.ms(P[i])},R:{n:'รอบขา',c:'run',...q,step:2,px:15,up:true,fmt:x=>x,val:s.cad??null,keep:Q.length>0,v:s.cad??'–'}};
}
function say(r){
  if(CK.t>=tot(r)){const a=C.run(r,DB.runs,DB.set);return[`จบ ${r.km} กม. ${a.head}`,a.tip]}
  const{i}=at(r,CK.t),s=r.splits[i],p=s.sec/s.km;if(!i)return[`${lbl(r,0)} เริ่มที่เพซ ${C.ms(p)}`+(s.hr?` ชีพจร ${s.hr}`:''),''];
  const b=r.splits[i-1],d=Math.round(b.sec/b.km-p),h=s.hr&&b.hr?s.hr-b.hr:null,A=Math.abs(d)<3?'เพซใกล้เดิม':d>0?`เร็วขึ้น ${d} วินาที`:`ช้าลง ${-d} วินาที`,B=h==null?'':h===0?`ชีพจรคงที่ ${s.hr}`:h>0?`ชีพจรขึ้นเป็น ${s.hr}`:`ชีพจรลงเหลือ ${s.hr}`;
  return[`${lbl(r,i)} ${A} ${d<=-3&&h>0?'แต่':''}${B}`.trim(),''];
}
function vPlay(){
  const R=playable(),r=cur();if(!r)return orb(0,'ยังไม่มีการวิ่งที่เล่นซ้ำได้','ต้องมีข้อมูลราย กม. ส่งรูปแท็บ "เซสชั่น" พร้อมหน้ารายละเอียดจากแอปนาฬิกา')+`<button class="big" data-a="tab" data-v="send">ส่งรูป</button>`;
  const T=tot(r),[a,b]=say(r),{km}=at(r,CK.t);CK.rid=r.id;
  return orb(0,a,b||' ')+panel(runPanel(r))+`<div class="col" style="gap:10px"><div style="display:flex;align-items:center;gap:14px"><button class="big" style="width:auto;min-width:92px;border-radius:12px;min-height:48px" data-a="ckPlay" id="ckB">${CK.iv?'หยุด':'เล่น'}</button><div class="row num" style="flex:1"><span><span id="ckK">${km.toFixed(2)}</span><small> กม.</small></span><span id="ckC">${C.ms(CK.t)}</span></div></div>
  <input type="range" id="ckT" min="0" max="${Math.round(T)}" value="${Math.round(CK.t)}" aria-label="เลื่อนดูช่วงการวิ่ง"><div class="chips">${r.splits.map((s,i)=>s.km<.2?'':`<button data-a="ckGo" data-v="${i}" aria-pressed="${at(r,CK.t).i===i}"><span class="m">${lbl(r,i)}</span>${C.ms(s.sec/s.km)}</button>`).join('')}</div>
  ${R.length>1?`<label class="lb">เลือกครั้งที่จะเล่น<select class="box" id="ckR0">${R.slice(0,60).map(x=>`<option value="${x.id}"${x.id===r.id?' selected':''}>${C.day(x.date)} ${x.type} ${x.km} กม.</option>`).join('')}</select></label>`:`<p class="xs m">${r.type} ${C.day(r.date)} เวลา ${r.date.slice(11)} น.</p>`}<p class="xs m">เล่นเร็ว ${Math.max(1,Math.round(T/37))} เท่า เข็มใช้ค่าเฉลี่ยของแต่ละช่วง ไม่ใช่ค่ารายวินาที</p></div><button class="pill" data-a="pr" data-v="${r.id}">ดูผลวิเคราะห์เต็ม</button>`;
}
function upPlay(){
  const r=cur();if(!r||!$('ckT'))return;const p=at(r,CK.t),[a,b]=say(r);movePanel(runPanel(r));T$('ckQ',a);T$('ckP',b||' ');T$('ckK',p.km.toFixed(2));T$('ckC',C.ms(CK.t));T$('ckB',CK.iv?'หยุด':'เล่น');$('ckT').value=CK.t;
  app.querySelectorAll('[data-a=ckGo]').forEach(x=>{const on=+x.dataset.v===p.i;if(String(on)!==x.getAttribute('aria-pressed')){x.setAttribute('aria-pressed',on);if(on&&CK.iv){const c=x.parentElement;c.scrollTo({left:x.offsetLeft-c.offsetLeft-c.clientWidth/2+x.offsetWidth/2,behavior:CALM()?'auto':'smooth'})}}});
}
function ckStop(){clearInterval(CK.iv);CK.iv=0}
function ckStart(){const r=cur();if(!r)return;ckStop();const T=tot(r);if(CK.t>=T)CK.t=0;let last=performance.now();CK.iv=setInterval(()=>{if(S.tab!=='home'||CK.mode!=='run')return ckStop();const n=performance.now();CK.t=Math.min(T,CK.t+Math.min(500,n-last)/1000*Math.max(1,T/37));last=n;if(CK.t>=T)ckStop();upPlay()},100);upPlay()}

function vHome(){
  const now=new Date,s=DB.set,D=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'],hd=head(`${D[now.getDay()]} ${C.day(C.dk(now))} ${now.getFullYear()}`);
  if(S.edit)return hd+`<div class="row"><h1 style="font-size:21px">เลือกและเรียงไฟสถานะ</h1><button class="pill" data-a="edit">เสร็จ</button></div><div class="card" style="padding:6px 14px 6px 18px">${s.order.map((x,i)=>{const on=!s.off.includes(x),n=TOP[x][0];return`<div class="li"><span class="n${on?'':' m'}">${n}</span><button class="ar" data-a="mv" data-v="${i}" data-d="-1" aria-label="เลื่อน${n}ขึ้น"${i?'':' disabled'}>${AR(-1)}</button><button class="ar" data-a="mv" data-v="${i}" data-d="1" aria-label="เลื่อน${n}ลง"${i<s.order.length-1?'':' disabled'}>${AR(1)}</button><button class="sw" data-a="off" data-v="${x}" aria-pressed="${on}">${on?'แสดง':'ซ่อน'}</button></div>`}).join('')}<button class="txt run" data-a="rst" style="width:100%;text-align:center;min-height:52px">กลับเป็นค่าเริ่มต้น</button></div>`;
  return hd+modes(CK.mode)+(CK.mode==='run'?vPlay():vDay());
}
Object.assign(ACT,{
  ckMode:v=>{ckStop();if(v==='live')return go('live');CK.mode=v;CK.lamp='';if(v==='run')CK.t=0;go('home');if(v==='run'&&cur()&&!CALM())setTimeout(()=>{if(S.tab==='home'&&CK.mode==='run'&&!CK.iv&&!CK.t)ckStart()},500)},
  lamp:v=>{CK.lamp=CK.lamp===v?'':v;draw();const b=app.querySelector(`[data-a=lamp][data-v="${v}"]`);if(b)b.focus({preventScroll:true});if(CK.lamp&&$('ckQ').getBoundingClientRect().top<0)$('ckQ').scrollIntoView({block:'center',behavior:CALM()?'auto':'smooth'})},
  ckPlay:()=>{CK.iv?(ckStop(),upPlay()):ckStart()},
  ckGo:v=>{ckStop();const r=cur();CK.t=r.splits.slice(0,+v).reduce((a,s)=>a+s.sec,0)+(+v?.5:0);upPlay()},
  replay:v=>{ckStop();CK.rid=v;CK.mode='run';CK.t=0;go('home');if(!CALM())setTimeout(()=>{if(S.tab==='home'&&CK.mode==='run'&&!CK.iv&&!CK.t)ckStart()},500)}
});
document.addEventListener('input',e=>{if(e.target.id==='ckT'){ckStop();CK.t=+e.target.value;upPlay()}else if(e.target.id==='ckR0'){ckStop();CK.rid=e.target.value;CK.t=0;draw()}});
