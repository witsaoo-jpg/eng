// ตรวจระบบ: รันในหน้าเว็บ (ปุ่มตรวจระบบ) หรือ node selftest.js
(function(root){'use strict';
const T=typeof module!=='undefined'&&module.exports?require('./core.js'):root.Tuner,{F,NF,db,mean}=T,SR=44100;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// กรองเสียงด้วย FFT ให้ได้ลำโพงจำลองที่รู้คำตอบ
function through(x,resp){const N=x.length,re=Float64Array.from(x),im=new Float64Array(N);T.fft(re,im);for(let k=0;k<N;k++){const f=Math.max(1,Math.min(k,N-k)*SR/N),g=10**(resp(f)/20);re[k]*=g;im[k]*=-g}T.fft(re,im);const y=new Float32Array(N);let p=0;for(let i=0;i<N;i++){y[i]=re[i]/N;p+=y[i]**2}const k=.1/Math.sqrt(p/N);return y.map(v=>v*k)}
const bell=(f,c,w,g)=>g*Math.exp(-((Math.log2(f/c)/w)**2)),hp=(f,c,n)=>-10*Math.log10(1+(c/f)**(2*n));
const box=f=>hp(f,70,4)+bell(f,125,.4,7)+bell(f,1800,.6,-5)+bell(f,6300,.4,5);
const P=2**20,src=()=>T.pink(SR,P/SR,rng(7)).subarray(0,P),hiss=(n,a,s)=>{const r=rng(s);return Float32Array.from({length:n},()=>(r()+r()+r()-1.5)*2*a)};
const M=(r,x)=>({v:T.midnorm(F.map(r)),ok:F.map(()=>true),...x}),O=x=>({mode:'geq',bands:'10',cus:'',tgt:'ebu',maxb:'3',range:'full',...x});
const gap=(v,r,a=50,b=16000)=>{const t=T.midnorm(F.map(r));return Math.max(...F.map((f,i)=>f>=a&&f<=b?Math.abs(v[i]-t[i]):0))};
const MODES=['k2','k21','geq','peq','src'];let S;const sig=()=>S??=through(src(),box);
const TESTS=[
['FFT จับความถี่และขนาดถูกต้อง',()=>{const n=4096,a=new Float64Array(n),b=new Float64Array(n);for(let i=0;i<n;i++)a[i]=Math.cos(2*Math.PI*100*i/n);T.fft(a,b);return[Math.abs(a[100]-n/2)<1e-6&&Math.hypot(a[99],b[99])<1e-6,'']}],
['Pink noise อ่านได้เรียบ ไม่เกิน 1 dB',()=>{const e=gap(T.analyse(src(),null,SR).v,()=>0);return[e<1,e.toFixed(2)+' dB']}],
['วัดลำโพงจำลองคลาดไม่เกิน 1 dB',()=>{const e=gap(T.analyse(sig(),null,SR).v,box);return[e<1,e.toFixed(2)+' dB']}],
['หักเสียงห้องออก คลาดไม่เกิน 1.5 dB',()=>{const z=hiss(P,.02,3),x=sig().map((v,i)=>v+z[i]),m=T.analyse(x,hiss(SR*3,.02,4),SR),e=Math.max(...F.map((f,i)=>m.ok[i]&&f>=60&&f<=12000?Math.abs(m.v[i]-T.midnorm(F.map(box))[i]):0));return[e<1.5&&m.snr>5,e.toFixed(2)+' dB']}],
['แยกช่วงเงียบกับเสียงทดสอบในไฟล์อัด',()=>{const x=new Float32Array(SR*3+P);x.set(hiss(SR*3,.0005,5));x.set(sig(),SR*3);const s=T.split(x,SR);return[s.noise&&s.noise.length>SR*2&&Math.abs(s.sig.length-P)<SR,(s.sig.length/SR).toFixed(1)+' วินาที']}],
['จับเสียงแตกได้',()=>{const x=sig().map(v=>Math.max(-1,Math.min(1,v*8)));return[T.analyse(x,null,SR).clip&&!T.analyse(sig(),null,SR).clip,'']}],
['ไฟล์คาลิเบรตไมค์ถูกหักออก',()=>{const c=T.parseCal('"Sens 1"\n20 -6\n100 0\n1000 0\n5000 0\n10000 3\n20000 3'),m=T.analyse(through(src(),f=>f<100?-6*Math.log(100/f)/Math.log(5):f>5000?3*Math.min(1,Math.log2(f/5000)):0),null,SR,c),e=gap(m.v,()=>0,60,16000);return[e<1,e.toFixed(2)+' dB']}],
['ฟิลเตอร์ Peaking ได้ gain ตรงตามสั่ง',()=>{const p=T.peak(1000,2,-6);return[Math.abs(p[34]+6)<.01&&Math.abs(p[5])<.1,p[34].toFixed(2)+' dB']}],
['เส้นเป้าหมายตรงตามแหล่งอ้างอิง',()=>{const h=T.TARGETS.harman.f,b=T.TARGETS.bk.f;return[Math.abs(h(20)-6.6)<.3&&Math.abs(h(15000)+2.4)<.3&&Math.abs(b(20000)+6)<.01&&b(100)===0,`${h(20).toFixed(1)} / ${b(20000).toFixed(1)}`]}],
['เกณฑ์ EBU: เสียงเรียบผ่านหมด เสียงโด่งไม่ผ่าน',()=>{const a=T.ebu(F.map(()=>0)),b=T.ebu(F.map(f=>bell(f,125,.5,7)));return[a.pass===26&&a.all===26&&b.pass<26&&b.pass>18,`${a.pass}/26 และ ${b.pass}/26`]}],
['เร่งรวมไม่เกินที่กำหนด ทุกโหมด ทุกเป้าหมาย',()=>{let w=-9;for(const mode of MODES)for(const tgt in T.TARGETS)for(const maxb of['0','3','6'])w=Math.max(w,Math.max(...T.plan(M(box),O({mode,tgt,maxb})).resp)-maxb);return[w<=.6,'เกินสุด '+w.toFixed(1)+' dB']}],
['ไม่เร่งเบสต่ำกว่าที่ลำโพงทำได้',()=>{const r=T.plan(M(f=>hp(f,120,4)),O({tgt:'harman',bands:'31',maxb:'6'})),x=r.items.filter(t=>t.f<100&&t.g>0);return[!x.length,'']}],
['ไม่เร่งหลุมแคบ',()=>{const r=T.plan(M(f=>bell(f,500,.16,-15)),O({bands:'31',maxb:'6'})),x=Math.max(...r.items.filter(t=>t.f>=400&&t.f<=630).map(t=>t.g));return[x<=1&&r.dip.some(Boolean),x+' dB']}],
['ตั้งตามแล้ววัดซ้ำ ดีขึ้นจริงและค่าไม่แกว่ง',()=>{const o=O(),a=T.plan(M(box),o),m={v:T.midnorm(T.midnorm(F.map(box)).map((x,i)=>x+a.resp[i])),ok:F.map(()=>true),applied:{key:T.keyOf(o),resp:a.resp}},b=T.plan(m,o);return[b.now<a.now*.6&&Math.max(...b.items.map((t,i)=>Math.abs(t.g-a.items[i].g)))<=2,`${a.now.toFixed(1)} เหลือ ${b.now.toFixed(1)} dB`]}],
['โหมดต่ำกว่า 300 Hz ไม่แตะเสียงกลางและแหลม',()=>{const x=MODES.map(mode=>T.plan(M(box),O({mode,range:'low'})).items.filter(t=>t.f>330&&t.g).length);return[x.every(n=>!n),'']}],
['ซับเบาไปแนะนำให้เพิ่ม ไม่เข้าใจว่าเบสลงไม่ถึง',()=>{const r=T.plan(M(f=>hp(f,35,4)-6/(1+(f/120)**4)),O({mode:'k21',maxb:'6'}));return[r.items[0].g+r.items[1].g>=3&&F[r.a]<50,'ซับ '+r.items[0].g+' ทุ้ม '+r.items[1].g]}],
['เฉลี่ยหลายจุดใกล้ความจริงกว่าจุดเดียว',()=>{const L=[0,1,2,3].map(k=>T.midnorm(F.map(f=>box(f)+4*Math.sin(Math.log2(f)*9+k*Math.PI/2)))),e=v=>{const t=T.midnorm(F.map(box));return Math.sqrt(mean(v.map((x,i)=>(x-t[i])**2)))};return[e(T.average(L))<e(L[0])*.5,`${e(L[0]).toFixed(1)} เหลือ ${e(T.average(L)).toFixed(1)} dB`]}],
['เทียบซ้ายกับขวาเจอย่านที่ต่าง',()=>{const a=F.map(()=>0),d=T.mismatch(a,F.map(f=>bell(f,2000,.7,5)));return[T.mismatch(a,a).d===0&&d.d>2&&Math.abs(Math.log2(d.f/2000))<.4,d.d.toFixed(1)+' dB']}],
['ค่าที่ส่งออกไป Wavelet ไม่เกิน 0 dB',()=>{const t=T.graphicEQ(T.plan(M(box),O({mode:'src',maxb:'6'})).resp),n=t.slice(11).split('; ').map(x=>+x.split(' ')[1]);return[n.length===30&&n.every(x=>x<=0),n.length+' จุด']}],
['ไฟล์ WAV ทดสอบถูกต้อง และแยกช่องได้',()=>{const b=new DataView(T.wav('L',1)),n=b.byteLength;let r=0,l=0;for(let i=44;i<n;i+=4){l=Math.max(l,Math.abs(b.getInt16(i,true)));r=Math.max(r,Math.abs(b.getInt16(i+2,true)))}return[b.getUint32(40,true)===n-44&&b.getUint32(24,true)===44100&&l>15000&&r===0,'']}]];
async function run(each){const out=[];for(const[n,f]of TESTS){let r;try{const[a,b]=f();r={n,ok:!!a,d:b}}catch(e){r={n,ok:false,d:e.message}}out.push(r);each&&each(r,out.length,TESTS.length);await new Promise(r=>setTimeout(r,0))}S=null;return out}
if(typeof module!=='undefined'&&module.exports){module.exports={run};if(require.main===module)run(r=>console.log((r.ok?'ผ่าน  ':'ไม่ผ่าน ')+r.n+(r.d?'  ['+r.d+']':''))).then(o=>{const k=o.filter(r=>r.ok).length;console.log(`\n${k}/${o.length}`);process.exit(k===o.length?0:1)})}
else root.TunerTest={run,count:TESTS.length};
})(typeof globalThis!=='undefined'?globalThis:this);
