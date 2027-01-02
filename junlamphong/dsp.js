// จูนลำโพง สตูดิโอ: สูตรฟิลเตอร์ พรีเซ็ต และรหัสแชร์ (ไม่แตะหน้าจอ)
(function(root){'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),db=p=>10*Math.log10(p);
const TYPES=['pk','ls','hs','hp','lp'],TNAME={pk:'ระฆัง',ls:'ยกฝั่งทุ้ม',hs:'ยกฝั่งแหลม',hp:'ตัดต่ำ',lp:'ตัดสูง'},WA={pk:'peaking',ls:'lowshelf',hs:'highshelf',hp:'highpass',lp:'lowpass'};
const G31=[20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000],GQ=4.318,MAXB=20;
const GRID=Array.from({length:121},(_,i)=>20*1000**(i/120));
// สูตรเดียวกับ BiquadFilterNode ของ Web Audio เส้นที่วาดจึงตรงกับเสียงที่ได้ยิน
function coef(t,f,q,g,sr){const w=2*Math.PI*Math.min(f,sr*.499)/sr,c=Math.cos(w),s=Math.sin(w),A=10**(g/40),al=s/2/q,as=s/2*Math.SQRT2,r=2*Math.sqrt(A)*as;
  if(t==='pk')return[[1+al*A,-2*c,1-al*A],[1+al/A,-2*c,1-al/A]];
  if(t==='ls')return[[A*(A+1-(A-1)*c+r),2*A*(A-1-(A+1)*c),A*(A+1-(A-1)*c-r)],[A+1+(A-1)*c+r,-2*(A-1+(A+1)*c),A+1+(A-1)*c-r]];
  if(t==='hs')return[[A*(A+1+(A-1)*c+r),-2*A*(A-1+(A+1)*c),A*(A+1+(A-1)*c-r)],[A+1-(A-1)*c+r,2*(A-1-(A+1)*c),A+1-(A-1)*c-r]];
  if(t==='hp')return[[(1+c)/2,-1-c,(1+c)/2],[1+al,-2*c,1-al]];
  return[[(1-c)/2,1-c,(1-c)/2],[1+al,-2*c,1-al]]}
function mag(t,f0,q,g,f,sr=48000){const[b,a]=coef(t,f0,q,g,sr),x=2*Math.PI*f/sr,m=k=>{const r=k[0]+k[1]*Math.cos(x)+k[2]*Math.cos(2*x),i=k[1]*Math.sin(x)+k[2]*Math.sin(2*x);return r*r+i*i};return db(Math.max(1e-12,m(b)/m(a)))}
const respOf=(p,fs=GRID,sr=48000)=>fs.map(f=>{let s=0;for(const b of p.bands)if(b.on)s+=mag(b.t,b.f,b.q,b.g,f,sr);p.geq.forEach((g,i)=>{if(g)s+=mag('pk',G31[i],GQ,g,f,sr)});return s});
// ลดก่อนเข้า EQ เท่าที่ EQ เร่งสูงสุด เพลงที่อัดมาเต็มจึงไม่แตก
const preamp=p=>p.auto?-Math.max(0,...respOf(p))||0:p.pre;
// ความดังที่เปลี่ยนไปเมื่อเล่นเสียงแบบ pink ใช้ชดเชยตอนฟังเทียบก่อนกับหลัง
const loud=p=>{const r=respOf(p).filter((_,i)=>GRID[i]>=60&&GRID[i]<=12000);return db(r.reduce((s,x)=>s+10**(x/10),0)/r.length)};
// DynamicsCompressor เพิ่มความดังให้เองตามสเปก Web Audio ต้องหักคืน
const makeup=(th,ratio)=>.6*(th-th/ratio);

const blank=()=>({n:'ตั้งเอง',auto:true,pre:0,bands:[],geq:Array(31).fill(0),fx:{vb:{on:false,f:90,a:5},ex:{on:false,a:3},li:{on:true,th:-3,rl:150}}});
const num=(x,a,b,d)=>{x=+x;return Number.isFinite(x)?clamp(x,a,b):d};
function norm(p){const z=blank();if(!p||typeof p!=='object')return z;const fx=p.fx||{},v=fx.vb||{},e=fx.ex||{},l=fx.li||{};
  return{n:String(p.n??z.n).replace(/[\u0000-\u001f]/g,'').slice(0,40)||z.n,auto:p.auto!==false,pre:num(p.pre,-24,6,0),
    bands:(Array.isArray(p.bands)?p.bands:[]).slice(0,MAXB).map(b=>({t:TYPES.includes(b?.t)?b.t:'pk',on:b?.on!==false,f:num(b?.f,20,20000,1000),g:num(b?.g,-15,15,0),q:num(b?.q,.3,10,1)})),
    geq:Array.from({length:31},(_,i)=>num(p.geq?.[i],-12,12,0)),
    fx:{vb:{on:!!v.on,f:num(v.f,50,200,90),a:num(v.a,0,10,5)},ex:{on:!!e.on,a:num(e.a,0,10,3)},li:{on:l.on!==false,th:num(l.th,-24,0,-3),rl:num(l.rl,30,1000,150)}}}}

/* รหัสแชร์: ไบต์อัดแน่น + เลขตรวจ แล้วเป็น base64url */
const crc=b=>{let c=0xffff;for(const x of b){c^=x<<8;for(let i=0;i<8;i++)c=c&0x8000?(c<<1^0x1021)&0xffff:c<<1&0xffff}return c};
const lg=(x,a,b,n)=>Math.round(Math.log(x/a)/Math.log(b/a)*n),xp=(k,a,b,n)=>a*(b/a)**(k/n),s8=x=>x&255,u8=x=>x>127?x-256:x;
function encode(p0){const p=norm(p0),o=[1,p.auto?1:0,s8(Math.round(p.pre*4)),p.bands.length];
  for(const b of p.bands){const f=lg(b.f,20,20000,65535);o.push(TYPES.indexOf(b.t)|(b.on?8:0),f>>8,f&255,s8(Math.round(b.g*8)),lg(b.q,.3,10,255))}
  const g=p.geq.map(x=>Math.round(x*2)),any=g.some(Boolean);o.push(any?1:0);if(any)o.push(...g.map(s8));
  const{vb,ex,li}=p.fx;o.push((vb.on?1:0)|(ex.on?2:0)|(li.on?4:0),Math.round(vb.f),Math.round(vb.a*10),Math.round(ex.a*10),Math.round(-li.th*10),Math.round(li.rl/5));
  o.push(...new TextEncoder().encode(p.n));const c=crc(o);o.push(c>>8,c&255);
  return'JL'+btoa(String.fromCharCode(...o)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decode(s){const m=String(s).match(/(?:#p=|^\s*|\s)(JL[\w-]{20,600})/);if(!m)return null;
  try{const b=[...atob(m[1].slice(2).replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0)),c=b.splice(-2);if(crc(b)!==(c[0]<<8|c[1])||b[0]!==1)return null;let i=4;const p={auto:!!(b[1]&1),pre:u8(b[2])/4,bands:[]};
    for(let k=0;k<b[3];k++,i+=5)p.bands.push({t:TYPES[b[i]&7],on:!!(b[i]&8),f:+xp(b[i+1]<<8|b[i+2],20,20000,65535).toPrecision(4),g:u8(b[i+3])/8,q:+xp(b[i+4],.3,10,255).toFixed(2)});
    if(b[i++]){p.geq=b.slice(i,i+31).map(x=>u8(x)/2);i+=31}const f=b[i];p.fx={vb:{on:!!(f&1),f:b[i+1],a:b[i+2]/10},ex:{on:!!(f&2),a:b[i+3]/10},li:{on:!!(f&4),th:-b[i+4]/10,rl:b[i+5]*5}};
    p.n=new TextDecoder().decode(new Uint8Array(b.slice(i+6)));return norm(p)}catch{return null}}
// ข้อความสำหรับโปรแกรมอื่น
const APO={pk:'PK',ls:'LSC',hs:'HSC',hp:'HPQ',lp:'LPQ'};
function apo(p){const L=p.bands.filter(b=>b.on).map(b=>[b.t,b.f,b.g,b.t==='ls'||b.t==='hs'?.707:b.q]);p.geq.forEach((g,i)=>g&&L.push(['pk',G31[i],g,GQ]));
  return[`Preamp: ${preamp(p).toFixed(1)} dB`,...L.map(([t,f,g,q],i)=>`Filter ${i+1}: ON ${APO[t]} Fc ${+f.toFixed(1)} Hz${t==='hp'||t==='lp'?'':` Gain ${g.toFixed(1)} dB`} Q ${q.toFixed(3)}`)].join('\n')}
function wavelet(p){const fs=GRID.filter((_,i)=>i%2===0),r=respOf(p,fs),m=Math.max(0,...r);return'GraphicEQ: '+fs.map((f,i)=>`${Math.round(f)} ${(r[i]-m).toFixed(1)}`).join('; ')}

const B=(t,f,g,q=1)=>({t,on:true,f,g,q});
const PRESETS=[{n:'เสียงเดิม'},
  {n:'เบสนุ่ม',bands:[B('ls',95,4),B('pk',260,-2,1)]},
  {n:'เสียงร้องชัด',bands:[B('pk',280,-2.5,1),B('pk',2800,3,.9),B('hs',9000,1)]},
  {n:'ฟังเบาตอนดึก',bands:[B('ls',110,5),B('hs',7000,3)]},
  {n:'ลำโพงเล็กให้มีเบส',bands:[B('hp',75,0,.7),B('pk',160,2,1)],fx:{vb:{on:true,f:110,a:6},ex:{on:false,a:3},li:{on:true,th:-4,rl:150}}},
  {n:'ลูกทุ่งกลางแจ้ง',bands:[B('hp',45,0,.7),B('pk',85,3.5,1.1),B('pk',400,-2,1),B('pk',3000,2.5,.9),B('hs',9000,2)],fx:{vb:{on:false,f:90,a:5},ex:{on:true,a:3},li:{on:true,th:-5,rl:120}}},
  {n:'เสียงพูด ประชุม',bands:[B('hp',110,0,.7),B('pk',300,-3,1),B('pk',2500,3,.8),B('lp',12000,0,.7)]}].map(norm);

// เพลงทดสอบสั้น ๆ สังเคราะห์เอง มีครบทั้งเบส กลาง แหลม และช่วงเงียบ
function demo(sr){const T=60/96,n=Math.round(sr*T*16),L=new Float32Array(n),R=new Float32Array(n);let sd=9;const rnd=()=>(sd=sd*16807%2147483647)/1073741823.5-1;
  const add=(t,len,fn,pan=0)=>{const a=Math.round(t*sr),m=Math.round(len*sr);for(let i=0;i<m;i++){const v=fn(i/sr),k=(a+i)%n;L[k]+=v*(1-Math.max(0,pan));R[k]+=v*(1+Math.min(0,pan))}},S=(f,t)=>Math.sin(2*Math.PI*f*t),hz=m=>440*2**((m-69)/12);
  const ch=[[45,[57,60,64]],[41,[57,60,65]],[48,[55,60,64]],[43,[55,59,62]]],mel=[76,null,74,72,null,72,69,null,67,null,72,74,76,null,74,null];
  for(let b=0;b<16;b++){const t=b*T,[ba,tr]=ch[b>>2];
    if(b%2===0)add(t,.34,x=>.62*Math.sin(2*Math.PI*(48*x+9*(1-Math.exp(-x*38))))*Math.exp(-x*11));else add(t,.2,x=>(.2*rnd()+.2*S(190,x))*Math.exp(-x*22));
    for(let h=0;h<2;h++)add(t+h*T/2,.06,()=>0);for(let h=0;h<2;h++){let pv=0;add(t+h*T/2,.07,x=>{const w=rnd(),y=w-pv;pv=w;return .1*y*Math.exp(-x*60)},h?.4:-.4)}
    for(const h of[0,.75])add(t+h*T,.3,x=>.26*(S(hz(ba),x)+.45*S(hz(ba)*2,x)+.2*S(hz(ba)*3,x))*Math.min(1,x*200)*Math.exp(-x*5));
    if(b%4===0)tr.forEach((m,i)=>add(t,T*4,x=>.05*(S(hz(m),x)+.5*S(hz(m)*2.003,x)+.25*S(hz(m)*3,x))*Math.min(1,x*6)*Math.min(1,(T*4-x)*8),(i-1)*.6));
    if(mel[b])add(t,.5,x=>.13*(S(hz(mel[b]),x)+.4*S(hz(mel[b])*2,x)+.25*S(hz(mel[b])*4,x))*Math.min(1,x*120)*Math.exp(-x*5),.2)}
  let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(L[i]),Math.abs(R[i]));for(let i=0;i<n;i++){L[i]*=.8/m;R[i]*=.8/m}return[L,R]}

const api={TYPES,TNAME,WA,G31,GQ,MAXB,GRID,coef,mag,respOf,preamp,loud,makeup,blank,norm,encode,decode,apo,wavelet,PRESETS,demo,clamp,db};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Dsp=api;
})(typeof globalThis!=='undefined'?globalThis:this);
