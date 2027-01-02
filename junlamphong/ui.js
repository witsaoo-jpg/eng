// จูนลำโพง: หน้าจอ ไมค์ และการเก็บข้อมูลในเครื่อง
{
const {F,NF,TARGETS,SETS,clamp,rms,midnorm}=Tuner,$=i=>document.getElementById(i),KEY='speaker-tuner-v1',html=document.documentElement;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),sg=(g,d=0)=>(g>0?'+':g<0?'−':'')+Math.abs(g).toFixed(d);
const hz=f=>f>=1000?+(f/1000).toFixed(f<10000?1:0)+' kHz':Math.round(f)+' Hz',sh=f=>f>=1000?+(f/1000).toFixed(1)+'k':String(Math.round(f));

/* ---------- ธีมและสีตามความถี่ ---------- */
const light=()=>html.dataset.theme?html.dataset.theme==='light':matchMedia('(prefers-color-scheme:light)').matches;
let pal=[];const readPal=()=>{const c=getComputedStyle(html);pal=[0,1,2,3].map(i=>c.getPropertyValue('--c'+i).trim()).map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)))};
const col=(f,a=1)=>{const t=clamp(Math.log(f/35)/Math.log(12000/35),0,1)*3,i=Math.min(2,Math.floor(t)),u=t-i;return`rgba(${pal[i].map((x,k)=>Math.round(x+(pal[i+1][k]-x)*u)).join()},${a})`};

/* ---------- ข้อมูล ---------- */
const dflt=()=>({mode:'k21',bands:'10',cus:'60, 230, 910, 3600, 14000',tgt:'bk',maxb:'3',range:'full'});
const mk=n=>({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:n,o:dflt(),ms:[],pend:null});
let S={cur:0,list:[mk('ลำโพงตัวที่ 1')]},cal=null,calName='';
const load=s=>{if(!s||!Array.isArray(s.list)||!s.list.length)return;for(const p of s.list){p.o={...dflt(),...p.o};p.o.tgt={flat:'ebu',warm:'bk',bass:'harman'}[p.o.tgt]||p.o.tgt;p.ms=p.ms||[]}S=s};
try{load(JSON.parse(localStorage.getItem(KEY)));const c=JSON.parse(localStorage.getItem(KEY+'-cal'));if(c&&c.v.length===NF){cal=c.v;calName=c.n}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}window.claude?.hot?.snapshot?.(()=>S)};
const sp=()=>S.list[S.cur]||S.list[S.cur=0];
const sample={v:midnorm(F.map(f=>-12*Math.log2(1+(62/f)**3)+6*Math.exp(-((Math.log2(f/125)/.55)**2))-4*Math.exp(-((Math.log2(f/1700)/.7)**2))+4.5*Math.exp(-((Math.log2(f/6300)/.45)**2))-2.5*Math.log2(1+(f/14000)**4)+.5*Math.sin(f*7))),ok:F.map(()=>true),sample:1};
const now=()=>sp().ms.at(-1)||sample;

/* ---------- วาด ---------- */
let R,prev,live=null;
function draw(){const el=$('chart'),W=el.clientWidth||340,H=el.clientHeight||280,l=32,r=6,t=10,bt=24,x=f=>l+(W-l-r)*Math.log(Math.max(f,20)/20)/Math.log(900),y=d=>t+(H-t-bt)*(12-clamp(d,-24,12))/36;
  const P=v=>v.map((d,i)=>(i?'L':'M')+x(F[i]).toFixed(1)+' '+y(d).toFixed(1)).join(''),line=(v,c,w,e='')=>`<path d="${P(v)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
  const glow=v=>light()?line(v,'url(#sp)',10,'opacity=".14"')+line(v,'url(#sp)',3.5):[22,18,14,10.5,7.5].map(w=>line(v,'url(#sp)',w,'opacity=".075"')).join('')+line(v,'url(#sp)',3.5);
  const stops=[0,1,2,3].map(i=>`<stop offset="${i/3}" stop-color="var(--c${i})"/>`).join('');
  let s=`<defs><linearGradient id="sp" gradientUnits="userSpaceOnUse" x1="${x(35)}" x2="${x(12000)}" y1="0" y2="0">${stops}</linearGradient></defs>`;
  const fs=F.filter(f=>f>=49&&f<=16100);s+=`<path d="M${fs.map(f=>x(f)+' '+y(3)).join('L')}L${[...fs].reverse().map(f=>x(f)+' '+y(Tuner.mask(f)[0])).join('L')}Z" fill="var(--up)"/>`;
  for(const d of[12,6,0,-6,-12,-18,-24])s+=`<path d="M${l} ${y(d)}H${W-r}" stroke="var(--line)"/><text x="${l-6}" y="${y(d)+4}" text-anchor="end" fill="var(--dim)" font-size="12">${sg(d)}</text>`;
  for(const f of W<520?[50,100,200,500,1000,2000,5000,10000]:[30,50,100,200,300,500,1000,2000,3000,5000,10000])s+=`<text x="${x(f)}" y="${H-5}" text-anchor="middle" fill="var(--dim)" font-size="12">${sh(f)}</text>`;
  if(live)s+=glow(live);else{
    const shade=(a,b)=>b>a?`<rect x="${a}" y="${t}" width="${b-a}" height="${H-t-bt}" fill="var(--bg)" opacity=".72"/>`:'';
    if(prev)s+=line(Tuner.smooth(prev.v),'var(--dim)',1.5,'opacity=".7"');s+=glow(R.M);if(R.a>0)s+=shade(l,x(F[R.a]));if(R.b<NF-1)s+=shade(x(F[R.b]),W-r);
    s+=line(R.T,'var(--dim)',2,'stroke-dasharray="2 7"')+line(R.pred.slice(0),'var(--ink)',2);
    if(R.a>0&&x(F[R.a])-l>92)s+=`<text x="${l+6}" y="${t+16}" fill="var(--dim)" font-size="13">ลำโพงลงไม่ถึง</text>`}
  el.innerHTML=s}
// วงแหวนสเปกตรัม: เบสอยู่ซ้ายล่าง ไล่ตามเข็มไปแหลม สะท้อนสองฝั่ง
const orb=$('orb');let lv=Array(NF).fill(0),raf=0;
function ring(v){const d=Math.min(2,devicePixelRatio||1),W=orb.clientWidth||330;if(orb.width!==Math.round(W*d)){orb.width=orb.height=Math.round(W*d)}const c=orb.getContext('2d'),m=W/2,r0=W*.255,r1=W*.475,L=light();
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,W);c.lineCap='round';c.lineWidth=Math.max(2.5,W*.0095);
  for(let i=0;i<NF;i++){const h=clamp(v[i],.03,1),a=Math.PI*(i+.5)/NF,c0=col(F[i]);
    for(const k of[1,-1]){const q=Math.PI/2+k*a,X=Math.cos(q),Y=Math.sin(q),b=r0+(r1-r0)*h;
      for(const[w,o]of L?[[2.6,.16],[1,1]]:[[5.4,.05],[4.2,.07],[3,.1],[2,.14],[1,1]]){c.globalAlpha=o;c.lineWidth=Math.max(2.5,W*.0095)*w;c.strokeStyle=c0;c.beginPath();c.moveTo(m+X*r0,m+Y*r0);c.lineTo(m+X*b,m+Y*b);c.stroke()}}}c.globalAlpha=1}
const rest=()=>R.M.map(x=>clamp((x+20)/34,0,1));
function idle(){if(!raf)ring(rest())}
function watch(an){const d=new Float32Array(an.frequencyBinCount),df=an.context.sampleRate/an.fftSize;cancelAnimationFrame(raf);let top=-60;const go=()=>{an.getFloatFrequencyData(d);let M=-200;const v=F.map(f=>{const a=f*.944/df,b=f*1.06/df;let s=0;if(b-a<1){s=10**(d[Math.round(f/df)]/10)*(b-a)}else for(let k=Math.ceil(a);k<=b&&k<d.length;k++)s+=10**(d[k]/10);const q=10*Math.log10(s+1e-12);M=Math.max(M,q);return q});top=Math.max(-75,M,top-.15);lv=lv.map((x,i)=>{const n=clamp((v[i]-top+42)/42,0,1);return n>x?x+(n-x)*.5:x+(n-x)*.14});ring(lv);raf=requestAnimationFrame(go)};go()}
const unwatch=()=>{cancelAnimationFrame(raf);raf=0;idle()};

const MODES=[['k21','2.1 มีปุ่มซับ'],['k2','ปุ่มทุ้ม–แหลม'],['geq','EQ หลายแบนด์'],['peq','บอร์ด DSP'],['src','ปรับอะไรไม่ได้เลย']];
$('modes').innerHTML=MODES.map(([k,n])=>`<label><input type="radio" name="mode" id="m-${k}" value="${k}">${n}</label>`).join('');
$('tgt').innerHTML=Object.entries(TARGETS).map(([k,t])=>`<option value="${k}">${esc(t.n)}</option>`).join('');
const zone=f=>f<60?'เบสลึก':f<150?'เบส':f<400?'เบสบวม เสียงอู้':f<2000?'เสียงกลาง เสียงร้อง':f<5000?'ความคมชัด':f<10000?'เสียงซิบ บาดหู':'ประกายแหลม';
const dial=(g,f)=>{const a=clamp(g/10,-1,1)*135,h=col(f),p=(d,r)=>{const t=(d-90)*Math.PI/180;return[70+r*Math.cos(t),70+r*Math.sin(t)].map(n=>n.toFixed(1)).join(' ')},arc=(w,o)=>g?`<path d="M${p(0,58)}A58 58 0 0 ${g>0?1:0} ${p(a,58)}" fill="none" stroke="${h}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`:'';
  return`<svg viewBox="0 0 140 140" aria-hidden="true"><path d="M${p(-135,58)}A58 58 0 1 1 ${p(135,58)}" fill="none" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>${arc(16,.18)}${arc(5,1)}<circle cx="70" cy="70" r="42" fill="var(--up)" stroke="var(--line)"/><path d="M${p(a,18)}L${p(a,35)}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></svg>`};
let text='';
function view(){readPal();const s=sp(),o=s.o,m=now();prev=s.ms.slice(0,-1).reverse().find(q=>(q.ch||'both')===(m.ch||'both'))||null;R=Tuner.plan(m,o);
  $('theme').setAttribute('aria-checked',!light());$('theme').setAttribute('aria-label',light()?'เปลี่ยนเป็นโหมดมืด':'เปลี่ยนเป็นโหมดสว่าง');document.querySelector('meta[name=theme-color]').content=light()?'#f2f5f4':'#08090b';
  $('spk').innerHTML=S.list.map((q,i)=>`<option value="${i}"${i===S.cur?' selected':''}>${esc(q.name)}</option>`).join('');$('undo').disabled=!s.ms.length;
  $('m-'+o.mode).checked=true;for(const k of['bands','tgt','maxb','range'])$(k).value=o[k];if(document.activeElement!==$('cus'))$('cus').value=o.cus;
  $('bandbox').hidden=o.mode!=='geq';$('cusbox').hidden=o.mode!=='geq'||o.bands!=='c';$('kprev').hidden=!prev;$('joinbox').hidden=!s.ms.length;
  const E=Tuner.ebu(m.v),P=prev&&Tuner.plan(prev,o);$('s1').textContent=`${E.pass}/${E.all}`;$('s2').textContent=R.now.toFixed(1)+' dB';
  $('s3').textContent=(P?P.now:R.next).toFixed(1)+' dB';$('s3n').textContent=P?'ครั้งก่อน':'คาดว่าหลังปรับ';
  $('demo').textContent=m.sample?'กราฟนี้เป็นข้อมูลตัวอย่าง วัดแล้วจะเป็นลำโพงของคุณ':`${s.name} วัดเมื่อ ${new Date(m.t).toLocaleString('th-TH',{dateStyle:'medium',timeStyle:'short'})}${m.pts?.length>1?` เฉลี่ย ${m.pts.length} จุด`:''}${m.ch==='L'?' ข้างซ้าย':m.ch==='R'?' ข้างขวา':''}`;
  const it=R.items,pre=R.pre;let h='',n='';
  if(o.mode==='k2'||o.mode==='k21'){h='<div class="knobs">'+it.map(t=>`<div>${dial(t.g,t.f)}${t.n}<b>${t.g?sg(t.g,1)+' dB':'ไว้กลาง'}</b></div>`).join('')+'</div>';n='นับจากปุ่มตั้งตรงกลาง ภาพสมมติว่าสุดปุ่มคือ 10 dB แต่ละรุ่นไม่เท่ากัน หมุนแล้ววัดซ้ำ';text=it.map(t=>t.n+': '+sg(t.g,1)+' dB').join('\n')}
  else if(o.mode==='peq'){h=it.length?'<div class="flt">'+it.map(t=>`<div style="--h:${col(t.f)}"><i></i><span>${hz(t.f)}</span><b>${sg(t.g,1)} dB</b><span>Q ${t.Q}</span></div>`).join('')+'</div>':'<p>ใกล้เป้าหมายแล้ว ไม่ต้องใส่ฟิลเตอร์เพิ่ม</p>';n='ฟิลเตอร์แบบ Peaking'+(pre?` และตั้ง pre-gain ${sg(pre)} dB กันเสียงแตก`:'');text=`Preamp: ${pre} dB\n`+it.map((t,i)=>`Filter ${i+1}: ON PK Fc ${Math.round(t.f)} Hz Gain ${t.g.toFixed(1)} dB Q ${t.Q.toFixed(2)}`).join('\n')}
  else if(o.mode==='src'){text=Tuner.graphicEQ(R.resp);h=`<pre>${text}</pre>`;n='ปรับที่เครื่องเปิดเพลงแทน: วางในแอป Wavelet (Android) หรือ Equalizer APO (Windows) ส่วน iPhone ใช้ช่องฟังเทียบด้านล่าง'}
  else{h='<div class="eq" tabindex="0" aria-label="ค่า EQ แต่ละแบนด์">'+it.map(t=>{const p=50-t.g/12*47;return`<div style="--h:${col(t.f)}"><b>${t.g?sg(t.g):'0'}</b><u><i style="top:${Math.min(50,p)}%;height:${Math.abs(p-50)}%"></i><s style="top:${p}%"></s></u><small>${sh(t.f)}</small></div>`}).join('')+'</div>';n='หน่วย dB'+(pre?` แล้วลดความดังรวมราว ${-pre} dB กันเสียงแตก`:'');text=it.map(t=>hz(t.f)+': '+sg(t.g)+' dB').join('\n')}
  $('out').innerHTML=h;$('rn').textContent=n;$('done').disabled=!!m.sample;
  $('dmsg').textContent=s.pend?'จำค่าที่ตั้งไว้แล้ว วัดซ้ำได้เลย':m.applied&&m.applied.key===Tuner.keyOf(o)?'ค่านี้รวมกับที่ตั้งครั้งก่อนแล้ว ตั้งทับได้เลย ไม่ต้องบวกเพิ่ม':'';
  const L=[];L.push(R.a===0?'เบสลงได้ลึกราว 20 Hz (ขึ้นกับไมค์ด้วย)':`เบสลงได้ราว ${hz(F[R.lo])} ต่ำกว่านั้นแอปไม่เร่งให้`);
  const D=R.M.map((x,i)=>x-R.T[i]),ex=[];for(let i=R.a+1;i<R.b;i++){const g=D.slice(Math.max(0,i-3),i+4);if(Math.abs(D[i])>=2.5&&(D[i]===Math.max(...g)||D[i]===Math.min(...g))&&F[i]>F[R.lo]*1.15)ex.push(i)}
  ex.sort((p,q)=>Math.abs(D[q])-Math.abs(D[p])).slice(0,4).sort((p,q)=>p-q).forEach(i=>L.push(`${D[i]>0?'ล้น':'จม'} ${Math.abs(D[i]).toFixed(0)} dB แถว ${hz(F[i])} (${zone(F[i])})`));if(!ex.length)L.push('ไม่มีย่านที่ล้นหรือจมชัดเจน');
  const dp=R.dip.findIndex(Boolean);if(dp>=0)L.push(`หลุมแคบแถว ${hz(F[dp])} `+(F[dp]<350?'ลองสลับขั้วสายซับหรือเลื่อนจุดตัดซับ แล้ววัดใหม่':'ลองเปลี่ยนตำแหน่งไมค์แล้ววัดใหม่'));
  const side=c=>s.ms.filter(q=>q.ch===c).at(-1),a=side('L'),b=side('R');if(a&&b){const q=Tuner.mismatch(a.v,b.v);L.push(q.d>2?`ซ้ายกับขวาต่างกัน ${q.d.toFixed(1)} dB แถว ${hz(q.f)} เกินเกณฑ์ ITU 2 dB ตรวจขั้วสายและดอก`:`ซ้ายกับขวาต่างกันไม่เกิน ${q.d.toFixed(1)} dB ผ่านเกณฑ์ ITU`)}
  if(m.clip)L.push('เสียงที่อัดแตก ลดความดังแล้ววัดใหม่');if(m.snr!=null&&m.snr<15)L.push('เสียงห้องดังเกินไป เร่งลำโพงหรือหาที่เงียบกว่านี้');
  if((o.mode==='k2'||o.mode==='k21')&&R.next>2.5)L.push('ปุ่มหมุนแก้ได้แค่กว้าง ๆ ถ้าอยากละเอียดกว่านี้ให้ปรับที่เครื่องเปิดเพลงหรือเพิ่มบอร์ด DSP');
  $('find').innerHTML=L.map(x=>`<li>${x}</li>`).join('');
  $('calx').hidden=!cal;if(cal)$('calmsg').textContent='ใช้ไฟล์คาลิเบรต '+calName;draw();idle();retune()}

/* ---------- เสียง ---------- */
let ctx,src,busy=null;const AC=()=>{ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume();return ctx};
function noise(on){if(src){try{src.stop()}catch{}src=null}if(on){const c=AC(),d=Tuner.pink(c.sampleRate,20),b=c.createBuffer(2,d.length,c.sampleRate),h=$('ch').value;if(h!=='R')b.copyToChannel(d,0);if(h!=='L')b.copyToChannel(d,1);src=c.createBufferSource();src.buffer=b;src.loop=true;const g=c.createGain(),an=c.createAnalyser();an.fftSize=8192;an.smoothingTimeConstant=.6;g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(1,c.currentTime+.6);src.connect(g).connect(c.destination);if(!busy){g.connect(an);watch(an)}src.start()}else if(!busy)unwatch();$('play').textContent=on?'หยุดเสียง':'เปิดเสียง'}
$('play').onclick=()=>noise(!src);$('ch').onchange=()=>{if(src)noise(true)};
const say=(t,bad)=>{$('msg').textContent=t;$('msg').classList.toggle('bad',!!bad)},face=(a,b)=>{$('mic').innerHTML=`${a}<small>${b}</small>`};
$('wav').onclick=async()=>{const h=$('ch').value,data=new Blob([Tuner.wav(h)],{type:'audio/wav'}),filename=`pink-noise${h==='both'?'':'-'+h}.wav`;
  try{const d=window.claude?.use?await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(r,8000,null))]):null;if(d)await d.save({filename,data});else if(!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}else throw 0;
    say('บันทึกแล้ว ไฟล์เงียบ 4 วินาที แล้วมีเสียงทดสอบ 40 วินาที')}catch{say('บันทึกไฟล์ในหน้าจอนี้ไม่ได้ เปิดเสียงทดสอบจากอีกเครื่องแทน',1)}};
function finish(r){const s=sp(),h=$('ch').value,last=s.ms.at(-1);if(r.level<-70){say('แทบไม่ได้ยินเสียง เร่งลำโพงหรือขยับไมค์ใกล้ขึ้น',1);return}
  if($('join').checked&&last&&!s.pend&&(last.ch||'both')===h){last.pts=[...(last.pts||[last.v]),r.v].slice(-9);last.v=Tuner.average(last.pts);last.ok=last.ok.map((x,i)=>x&&r.ok[i]);last.clip=last.clip||r.clip;last.t=Date.now();last.snr=r.snr??last.snr}
  else{s.ms.push({t:Date.now(),v:r.v,ok:r.ok,clip:r.clip,snr:r.snr,ch:h,applied:s.pend});if(s.ms.length>8)s.ms.splice(1,1);s.pend=null}
  save();view();say(r.clip?'วัดเสร็จ แต่เสียงแตก ลดความดังแล้ววัดใหม่':'วัดเสร็จแล้ว เลือกชนิดแอมป์ด้านล่าง',r.clip)}
$('mic').onclick=async()=>{if(busy){busy();view();say('ยกเลิกแล้ว');return}
  let st;const c=AC();try{if(!navigator.mediaDevices?.getUserMedia)throw 0;st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){say(e?.name==='NotFoundError'?'ไม่พบไมค์ในเครื่องนี้':window.claude?'ใช้ไมค์ตรงนี้ไม่ได้ ถ้าเพิ่งกดอนุญาตให้กดอีกครั้ง หรือเปิดหน้านี้ใน Chrome หรือ Safari':'ใช้ไมค์ไม่ได้ อนุญาตไมค์ในเบราว์เซอร์ และเปิดหน้านี้ผ่าน https',1);return}
  const self=$('self').checked,q=[],n=c.createMediaStreamSource(st),p=c.createScriptProcessor(4096,1,1),mute=c.createGain(),an=c.createAnalyser();noise(false);an.fftSize=8192;an.smoothingTimeConstant=.5;mute.gain.value=0;n.connect(an);n.connect(p).connect(mute).connect(c.destination);let cnt=0,quit=false,take=false;
  p.onaudioprocess=e=>{if(take){q.push(e.inputBuffer.getChannelData(0).slice());cnt+=4096}};let lock;try{lock=await navigator.wakeLock?.request('screen')}catch{}
  const end=()=>{quit=true;p.disconnect();n.disconnect();st.getTracks().forEach(t=>t.stop());lock?.release?.().catch(()=>{});live=null;if(self)noise(false);busy=null;unwatch();face('เริ่มวัด','ด้วยไมค์')};busy=end;watch(an);
  const flat=a=>{const x=new Float32Array(a.length*4096);a.forEach((b,i)=>x.set(b,i*4096));return x},wait=s=>new Promise(r=>setTimeout(r,s*1000));
  const grab=async(sec,show)=>{q.length=0;cnt=0;take=true;let k=0;while(cnt<sec*c.sampleRate&&!quit){await wait(.12);if(quit)break;face(Math.max(0,Math.ceil(sec-cnt/c.sampleRate)),'แตะเพื่อยกเลิก');if(show&&++k%5===0&&q.length>8){const b=Tuner.bandsOf(flat(q.slice(-9)),c.sampleRate);if(b){live=Tuner.smooth(midnorm(b.map(Tuner.db)));draw()}}}take=false;return flat(q)};
  try{say('กำลังฟังห้องเงียบ อย่าเพิ่งเปิดเสียง');const z=await grab(3);if(quit)return;
    if(self){noise(true);say('กำลังวัด ขยับไมค์ช้า ๆ เป็นวง');await wait(1.5)}
    else{say('เปิดเสียงทดสอบที่ลำโพงได้เลย');face('รอเสียง','แตะเพื่อยกเลิก');const ref=rms(z);let t=0,hit=false;while(!quit&&!hit&&t<60){q.length=0;take=true;await wait(.5);t+=.5;hit=q.length>0&&rms(flat(q))>ref+10}if(quit)return;if(!hit)throw Error('ไม่ได้ยินเสียงทดสอบ เร่งลำโพงแล้วลองใหม่');say('ได้ยินแล้ว ขยับไมค์ช้า ๆ เป็นวง');await wait(1)}
    const x=await grab(20,true);if(quit)return;end();finish(Tuner.analyse(x,z,c.sampleRate,cal))}catch(e){if(busy)end();view();say(e.message||'วัดไม่สำเร็จ ลองใหม่อีกครั้ง',1)}};
$('rec').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||busy)return;say('กำลังวิเคราะห์ไฟล์');try{const b=await AC().decodeAudioData(await f.arrayBuffer()),d=Tuner.split(b.getChannelData(0),b.sampleRate);finish(Tuner.analyse(d.sig,d.noise,b.sampleRate,cal))}catch(x){say(/[ก-๙]/.test(x.message)?x.message:'เปิดไฟล์นี้ไม่ได้ ลองบันทึกเป็น m4a, mp3 หรือ wav',1)}};
$('cal').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const c=Tuner.parseCal(await f.text());if(!c){$('calmsg').textContent='อ่านไฟล์ไม่ได้ ต้องมีความถี่กับ dB บรรทัดละคู่';return}cal=c;calName=f.name;try{localStorage.setItem(KEY+'-cal',JSON.stringify({v:cal,n:calName}))}catch{}view();say('ใช้ไฟล์คาลิเบรตกับการวัดครั้งต่อไป')};
$('calx').onclick=()=>{cal=null;$('calmsg').textContent='เลิกใช้ไฟล์คาลิเบรตแล้ว';try{localStorage.removeItem(KEY+'-cal')}catch{}view()};

/* ฟังเทียบ: EQ ที่ต้นทาง */
let chain=null,on=true,url;
function retune(){if(!chain)return;const p=Tuner.plan({...now(),applied:null},{...sp().o,mode:'src'}),mx=Math.max(0,...p.resp);chain.g.gain.value=10**(-mx/20);chain.f.forEach((b,i)=>{b.gain.value=on?p.items[i].g:0})}
$('song').onchange=e=>{const f=e.target.files[0];if(!f)return;const a=$('aud');if(url)URL.revokeObjectURL(url);a.src=url=URL.createObjectURL(f);a.hidden=false;const c=AC();
  if(!chain){const n=c.createMediaElementSource(a),g=c.createGain(),fs=SETS[10].map((x,i)=>{const b=c.createBiquadFilter();b.type='peaking';b.frequency.value=x;b.Q.value=Tuner.qOf(SETS[10],i);return b});[n,g,...fs,c.destination].reduce((p,q)=>(p.connect(q),q));chain={g,f:fs}}$('ab').disabled=false;retune();noise(false);a.play().catch(()=>{})};
$('aud').onplay=()=>AC();$('ab').onclick=()=>{on=!on;$('ab').textContent=on?'EQ เปิดอยู่':'EQ ปิดอยู่';$('ab').setAttribute('aria-pressed',on);retune()};

/* ---------- ปุ่ม ---------- */
$('theme').onclick=()=>{const t=light()?'dark':'light';html.dataset.theme=t;try{localStorage.setItem('junlamphong-theme',t)}catch{}};
const mo=new MutationObserver(()=>view());mo.observe(html,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:light)').addEventListener?.('change',()=>view());
$('modes').onchange=e=>{sp().o.mode=e.target.value;save();view()};for(const k of['bands','tgt','maxb','range'])$(k).onchange=e=>{sp().o[k]=e.target.value;save();view()};$('cus').oninput=e=>{sp().o.cus=e.target.value;save();view()};
$('spk').onchange=e=>{S.cur=+e.target.value;save();view()};
let naming='';const ask=m=>{naming=m;$('nameform').hidden=false;$('nm').value=m==='ren'?sp().name:'';$('nm').focus()};$('add').onclick=()=>ask('add');$('ren').onclick=()=>ask('ren');
$('nameform').onsubmit=e=>{e.preventDefault();const n=$('nm').value.trim();if(n){if(naming==='add'){S.list.push(mk(n));S.cur=S.list.length-1}else sp().name=n;save();view()}$('nameform').hidden=true};
const twice=(id,fn)=>{const b=$(id),t=b.textContent;let k=0;b.onclick=()=>{if(!k){b.textContent='กดอีกครั้งเพื่อลบ';k=setTimeout(()=>{k=0;b.textContent=t},3000);return}clearTimeout(k);k=0;b.textContent=t;fn();save();view()}};
twice('del',()=>{S.list.splice(S.cur,1);if(!S.list.length)S.list=[mk('ลำโพงตัวที่ 1')];S.cur=0});twice('undo',()=>{sp().ms.pop();sp().pend=null});
$('done').onclick=()=>{sp().pend={key:Tuner.keyOf(sp().o),resp:R.resp.map(x=>+x.toFixed(2))};$('join').checked=false;save();view();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});say('จำค่าที่ตั้งแล้ว วางไมค์ที่เดิมแล้วกดเริ่มวัด')};
$('copy').onclick=()=>navigator.clipboard.writeText(text).then(()=>$('dmsg').textContent='คัดลอกแล้ว',()=>$('dmsg').textContent='คัดลอกในหน้าจอนี้ไม่ได้');
$('test').onclick=async()=>{$('test').disabled=true;$('tests').innerHTML='';const o=await TunerTest.run((r,i,n)=>{const l=document.createElement('li');l.textContent=r.n+(r.d?` (${r.d})`:'')+(r.ok?'':' ไม่ผ่าน');if(!r.ok)l.className='no';$('tests').append(l);$('tsum').textContent=`กำลังตรวจ ${i}/${n}`});const k=o.filter(r=>r.ok).length;$('tsum').textContent=`ผ่าน ${k} จาก ${o.length} ข้อ`;$('test').disabled=false};
const ro=new ResizeObserver(()=>{if(R){draw();idle()}});ro.observe($('chart'));ro.observe(orb);
view();window.claude?.hot?.ready?.(d=>{if(d?.list){load(d);view()}});
if('serviceWorker'in navigator&&!window.claude&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
