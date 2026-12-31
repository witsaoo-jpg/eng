/* ชีพจรสดผ่านบลูทูธ ใช้บริการมาตรฐาน Heart Rate (0x180D) ที่นาฬิกาส่งเมื่อเปิด "HR Data Broadcasts"
   ไม่เก็บค่ารายวินาที เก็บเฉพาะชีพจรขณะพักเมื่อผู้ใช้กดใช้ค่านี้ */
'use strict';
const LV={dev:null,ch:null,st:'off',msg:'',s:[],rest:0,res:null,lock:null,want:false,tm:0};
const REST_MS=300000;
function hrParse(v){const f=v.getUint8(0);if((f&6)===4)return null;const h=f&1?v.getUint16(1,true):v.getUint8(1);return h>=25&&h<=240?h:null} /* บิต 1-2: รองรับการตรวจสัมผัสแต่ไม่แนบผิว */
/* ชีพจรขณะพัก: ค่าเฉลี่ย 1 นาทีที่ต่ำที่สุด ข้อมูลต้องไม่ขาดช่วง */
function restOf(s,from,to){
  const A=s.filter(x=>x.t>=from&&x.t<=to);if(A.length<60)return null;let gapSum=0;for(let i=1;i<A.length;i++)gapSum+=Math.max(0,A[i].t-A[i-1].t-6000);if(gapSum>60000)return null;
  let best=null;for(let i=0,j=0,sum=0;i<A.length;i++){sum+=A[i].h;while(A[i].t-A[j].t>60000)sum-=A[j++].h;const n=i-j+1;if(A[i].t-from>=60000&&A[i].t-A[j].t>=50000&&n>=12&&(best==null||sum/n<best))best=sum/n}
  return best==null?null:Math.round(best);
}
const onHR=e=>{const h=hrParse(e.target.value);if(h==null)return;const t=Date.now();LV.s.push({t,h});while(LV.s.length&&t-LV.s[0].t>900000)LV.s.shift();
  if(LV.rest&&t-LV.rest>=REST_MS){LV.res=restOf(LV.s,LV.rest,t)??-1;LV.rest=0;if(navigator.vibrate)navigator.vibrate(300);if(S.tab==='live')return draw()}
  tick()};
async function wake(){try{LV.lock=await navigator.wakeLock.request('screen')}catch{}}
async function link(){
  const g=await LV.dev.gatt.connect(),c=await(await g.getPrimaryService('heart_rate')).getCharacteristic('heart_rate_measurement');
  if(LV.ch)LV.ch.removeEventListener('characteristicvaluechanged',onHR);LV.ch=c;c.addEventListener('characteristicvaluechanged',onHR);await c.startNotifications();
  if(!LV.want){g.disconnect();return}LV.st='on';LV.msg='';wake();
}
async function lost(){
  if(!LV.want)return;LV.st='wait';LV.msg='สัญญาณหลุด กำลังต่อใหม่';if(S.tab==='live')draw();
  for(let i=0;i<5&&LV.want;i++){await new Promise(r=>setTimeout(r,2000));if(!LV.want)return;try{await link();if(S.tab==='live')draw();return}catch{}}
  if(LV.want)stopLive('นาฬิกาหลุดการเชื่อมต่อ ตรวจว่าหน้าส่งชีพจรบนนาฬิกายังเปิดอยู่ แล้วต่อใหม่');
}
function stopLive(msg=''){LV.want=false;LV.rest=0;LV.st='off';LV.msg=msg;clearInterval(LV.tm);if(LV.lock){LV.lock.release().catch(()=>{});LV.lock=null}try{if(LV.dev)LV.dev.gatt.disconnect()}catch{}if(S.tab==='live')draw()}
async function startLive(){
  if(LV.st!=='off')return;let d;
  try{d=await navigator.bluetooth.requestDevice({filters:[{services:['heart_rate']},{namePrefix:'HUAWEI'}],optionalServices:['heart_rate']})}
  catch(e){LV.msg=e.name==='NotFoundError'?'ยังไม่ได้เลือกนาฬิกา ถ้าไม่เห็นชื่อ ตรวจว่าเปิดหน้าส่งชีพจรบนนาฬิกา และเปิดบลูทูธบนมือถือแล้ว':e.name==='SecurityError'?'เบราว์เซอร์ไม่อนุญาตบลูทูธในหน้านี้':'เปิดบลูทูธไม่ได้ ตรวจบลูทูธและสิทธิ์อุปกรณ์ใกล้เคียงของ Chrome';return draw()}
  if(LV.dev)LV.dev.removeEventListener('gattserverdisconnected',lost);
  LV.dev=d;d.addEventListener('gattserverdisconnected',lost);LV.want=true;LV.st='wait';LV.msg='กำลังต่อ '+(d.name||'นาฬิกา');LV.s=[];LV.res=null;LV.t0=Date.now();draw();
  try{await link();clearInterval(LV.tm);LV.tm=setInterval(tick,1000);draw()}
  catch(e){stopLive(e.name==='NotFoundError'?'ต่อได้แต่นาฬิกาไม่ได้ส่งชีพจร เปิด HR Data Broadcasts บนนาฬิกาก่อน แล้วต่อใหม่':'ต่อนาฬิกาไม่สำเร็จ เอามาใกล้มือถือแล้วลองใหม่')}
}
const zoneTxt=h=>{const z=C.zone(h,DB.set);return z?`ระดับ${z.name} ราว ${Math.max(0,z.pct)}% ของชีพจรสำรอง`:'ใส่อายุและชีพจรขณะพักในหน้าตั้งค่า จะบอกความหนักให้'};
function liveChart(){
  const now=Date.now(),A=LV.s.filter(x=>now-x.t<=300000);if(A.length<2)return'';const h=A.map(x=>x.h),lo=Math.min(...h)-4,hi=Math.max(...h)+4;let p='',b=0;
  for(const x of A){p+=(p&&x.t-b<=8000?'L':'M')+(334-(now-x.t)/300000*334).toFixed(1)+' '+(100-(x.h-lo)/(hi-lo)*92).toFixed(1);b=x.t}
  return`<path d="${p}" style="fill:none;stroke:var(--heart);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;filter:drop-shadow(0 0 calc(var(--g)/3) var(--heartG))"/>`;
}
function tick(){
  if(S.tab!=='live'||LV.st!=='on')return;const x=LV.s[LV.s.length-1],now=Date.now(),old=!x||now-x.t>8000,$t=(i,t)=>{const e=$(i);if(e&&e.textContent!==t)e.textContent=t};
  movePanel(livePanel(old?null:x.h));$t('lvZ',old?'ยังไม่ได้รับค่า ตรวจว่าใส่นาฬิกาแนบข้อมือ':zoneTxt(x.h));const c=$('lvC');if(c)c.innerHTML=liveChart();
  const h=LV.s.map(x=>x.h);if(h.length){$t('lvLo',String(Math.min(...h)));$t('lvAv',String(Math.round(h.reduce((a,b)=>a+b,0)/h.length)));$t('lvHi',String(Math.max(...h)))}
  if(LV.rest){const q=Math.min(REST_MS,now-LV.rest);$t('lvR','เหลือ '+C.ms((REST_MS-q)/1000)+' นาที');const b=$('lvB');if(b)b.style.width=q/REST_MS*100+'%'}
}
function livePanel(h){const z=h!=null?C.zone(h,DB.set):null,can=!!C.zone(120,DB.set),m=LV.t0?(Date.now()-LV.t0)/60000:0;return{hr:h,name:'ชีพจรสด',band:band(),L:{n:'หนัก (%)',c:'teal',lo:0,hi:110,step:10,px:4,up:true,fmt:x=>x,val:z?Math.max(0,z.pct):null,keep:can,v:z?String(Math.max(0,z.pct)):'–'},R:{n:'นาทีที่ต่อ',c:'run',lo:0,hi:240,step:5,px:9,up:true,fmt:x=>x,val:m,v:C.ms(m*60)}}}
function vLive(){
  const can='bluetooth'in navigator,on=LV.st==='on';setTimeout(tick);
  return head('ชีพจรสด')+modes('live')+(on?`${panel(livePanel(null))}<p class="m s" id="lvZ" style="text-align:center">รอค่าแรก</p>
  <div class="card" style="padding:18px 12px"><h3 class="heart" style="padding:0 8px 8px">5 นาทีล่าสุด</h3><svg class="ch" viewBox="0 0 334 108" id="lvC" role="img" aria-label="กราฟชีพจร 5 นาทีล่าสุด"></svg><div class="row" style="padding:10px 8px 0">${[['ต่ำสุด','lvLo'],['เฉลี่ย','lvAv'],['สูงสุด','lvHi']].map(x=>`<div><div class="xs m">${x[0]}</div><b style="font-weight:600;font-size:19px" id="${x[1]}">–</b></div>`).join('')}</div></div>
  <div class="card col"><div><h3>วัดชีพจรขณะพัก</h3><p class="s m">นั่งหรือนอนนิ่ง 5 นาที ไม่คุย ไม่ดื่มกาแฟหรือออกกำลังกายก่อนวัด ตอนเช้าหลังตื่นได้ค่าดีที่สุด</p></div>
  ${LV.rest?`<div class="prog"><i id="lvB" style="background:var(--heart)"></i></div><div class="row"><span id="lvR"></span><button class="txt m" data-a="restX">ยกเลิก</button></div>`
   :LV.res>0?`<div class="v">${LV.res}<small>bpm ค่าเฉลี่ย 1 นาทีที่ต่ำสุด</small></div><button class="big t" data-a="restOk">ใช้เป็นชีพจรขณะพัก</button><button class="txt m" data-a="rest0" style="text-align:center">วัดใหม่</button>`
   :`${LV.res===-1?'<p class="s run">สัญญาณขาดช่วง ยังสรุปไม่ได้ ลองใหม่โดยวางมือถือใกล้นาฬิกา</p>':''}<button class="big t" data-a="rest0">เริ่มวัด 5 นาที</button>`}</div>
  <button class="pill" data-a="liveX">หยุดเชื่อมต่อ</button>`
  :`<div class="col tight"><h1>ต่อนาฬิกาผ่านบลูทูธ</h1><p class="m">ดูชีพจรขณะซ้อม หรือวัดชีพจรขณะพัก ค่ารายวินาทีไม่ถูกบันทึก</p></div>${LV.msg?`<p class="run" role="status">${esc(LV.msg)}</p>`:''}
  <div class="card col"><h3>เปิดบนนาฬิกา Huawei ก่อน</h3><p>1. กดปุ่มเปิดรายการแอป ไปที่ ตั้งค่า</p><p>2. เลือก HR Data Broadcasts (ชื่อเมนูภาษาไทยจะพูดถึงการส่งหรือเผยแพร่ชีพจร)</p><p>3. แตะเครื่องหมายถูก แล้วเปิดหน้านั้นค้างไว้</p><p class="s m">ไม่มีเมนูนี้ แปลว่ารุ่นหรือเฟิร์มแวร์ยังไม่รองรับ นาฬิกาอาจหลุดจากแอป Huawei Health ชั่วคราวระหว่างส่งชีพจร</p></div>
  ${can?`<button class="big" data-a="live"${LV.st==='wait'?' disabled':''}>${LV.st==='wait'?'กำลังต่อ':'ต่อนาฬิกา'}</button>${LV.st==='wait'?'<button class="txt m" data-a="liveX" style="text-align:center">ยกเลิก</button>':''}`:'<div class="card"><h3>เบราว์เซอร์นี้ต่อบลูทูธไม่ได้</h3><p class="s m">เปิดหน้านี้ด้วย Chrome บนมือถือ Android ส่วน iPhone และเบราว์เซอร์ในแอปอื่นใช้ไม่ได้</p></div>'}`)
  +'<p class="xs m">ชีพจรจากข้อมืออาจคลาดเคลื่อนเมื่อขยับแรง เจ็บหน้าอก หอบ หรือหน้ามืด ให้หยุดทันทีและพบแพทย์</p>';
}
Object.assign(ACT,{live:startLive,liveX:()=>stopLive(),rest0:()=>{LV.res=null;LV.rest=Date.now();draw()},restX:()=>{LV.rest=0;draw()},restOk:()=>{setS({rest:LV.res});toast('บันทึกชีพจรขณะพัก '+LV.res+' bpm แล้ว');LV.res=null;go('set')}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&LV.st==='on')wake()});
