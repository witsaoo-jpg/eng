// จูนลำโพง: แกนคำนวณ (ไม่แตะหน้าจอ) ใช้ได้ทั้งในเบราว์เซอร์และ Node
(function(root){'use strict';
const F=Array.from({length:60},(_,i)=>1000*2**((i-34)/6)),NF=F.length;   // 1/6 ออกเทฟ 19.7 Hz ถึง 18 kHz
const MID=F.map(f=>f>=195&&f<=4100);                                     // Lm ของ EBU: ค่าเฉลี่ย 200 Hz ถึง 4 kHz
const db=p=>10*Math.log10(p),mean=a=>a.reduce((x,y)=>x+y,0)/(a.length||1),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const midnorm=v=>{const m=mean(v.filter((_,i)=>MID[i]));return v.map(x=>x-m)};
const rms=x=>{let s=0;for(const v of x)s+=v*v;return db(s/(x.length||1)+1e-12)};

/* ---------- วัด ---------- */
function fft(re,im){const n=re.length;
  for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  for(let L=2;L<=n;L<<=1){const a=-2*Math.PI/L,h=L>>1,c=new Float64Array(h),s=new Float64Array(h);
    for(let k=0;k<h;k++){c[k]=Math.cos(a*k);s[k]=Math.sin(a*k)}
    for(let i=0;i<n;i+=L)for(let k=0;k<h;k++){const p=i+k,q=p+h,x=re[q]*c[k]-im[q]*s[k],y=re[q]*s[k]+im[q]*c[k];re[q]=re[p]-x;im[q]=im[p]-y;re[p]+=x;im[p]+=y}}}
// พลังงานรายย่าน: FFT 32k ซ้อน 50% เฉลี่ยกำลังทุกเฟรม (แบบ RTA)
function bandsOf(x,sr){let N=32768;while(N>x.length&&N>4096)N>>=1;if(x.length<N)return null;
  const P=new Float64Array(N/2),w=Float64Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N));let c=0;
  for(let o=0;o+N<=x.length;o+=N/2){const r=new Float64Array(N),m=new Float64Array(N);for(let i=0;i<N;i++)r[i]=x[o+i]*w[i];fft(r,m);for(let i=1;i<N/2;i++)P[i]+=r[i]**2+m[i]**2;c++}
  const df=sr/N;
  return F.map(f=>{const a=f*2**(-1/12)/df,b=f*2**(1/12)/df;if(b>N/2)return 1e-20;let s=0;
    for(let k=Math.floor(a);k<=Math.ceil(b);k++){const lo=Math.max(a,k-.5),hi=Math.min(b,k+.5);if(hi>lo&&k<N/2)s+=P[k]*(hi-lo)}return s/c/N/N+1e-20})}
function analyse(sig,noise,sr,cal){
  const S=bandsOf(sig,sr),Z=noise&&noise.length>sr*.8?bandsOf(noise,sr):null;
  if(!S||sig.length<sr*4)throw Error('เสียงทดสอบสั้นเกินไป ต้องต่อเนื่องอย่างน้อย 5 วินาที');
  let clip=0;for(const v of sig)if(Math.abs(v)>.985)clip++;
  const ok=F.map((_,i)=>!Z||db(S[i]/Z[i])>6);
  let v=S.map((p,i)=>db(Z?Math.max(p-Z[i],p*.05):p));if(cal)v=v.map((x,i)=>x-cal[i]);
  return{v:midnorm(v).map(x=>+x.toFixed(2)),ok,clip:clip/sig.length>.0005,snr:Z?mean(S.map((p,i)=>db(p/Z[i])).filter((_,i)=>MID[i])):null,level:rms(sig)}}
// แยกช่วงเงียบกับช่วงเสียงทดสอบจากไฟล์อัด
function split(x,sr){const h=Math.round(sr/10),L=[];for(let o=0;o+h<=x.length;o+=h)L.push(rms(x.subarray(o,o+h)));
  const top=[...L].sort((a,b)=>a-b)[Math.floor(L.length*.8)];
  const run=t=>{let b=[0,0],s=-1;for(let i=0;i<=L.length;i++){if(i<L.length&&t(L[i])){if(s<0)s=i}else if(s>=0){if(i-s>b[1]-b[0])b=[s,i];s=-1}}return b};
  const a=run(l=>l>top-8),q=run(l=>l<top-12),cut=([s,e])=>x.subarray((s+2)*h,Math.max(s+2,e-2)*h);
  return{sig:cut(a),noise:q[1]-q[0]>=12?cut(q):null}}
// เฉลี่ยหลายตำแหน่งแบบกำลัง
const average=L=>midnorm(F.map((_,i)=>db(mean(L.map(v=>10**(v[i]/10)))))).map(x=>+x.toFixed(2));
function parseCal(t){const p=t.split(/\r?\n/).map(l=>l.trim().split(/[\s,;]+/).map(Number)).filter(a=>a.length>1&&a[0]>0&&isFinite(a[1])).map(a=>[a[0],a[1]]).sort((a,b)=>a[0]-b[0]);return p.length<5?null:F.map(f=>curve(p,f))}

/* ---------- เสียงเป้าหมาย ---------- */
const curve=(p,f)=>{if(f<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(f<=p[i][0]){const t=Math.log(f/p[i-1][0])/Math.log(p[i][0]/p[i-1][0]);return p[i-1][1]+t*(p[i][1]-p[i-1][1])}return p[p.length-1][1]};
const shelf=(f,f0,g,hi)=>{const A=10**(g/40),w=f/f0,k=Math.SQRT2*Math.sqrt(A)*w,m=(a,c)=>(a*w*w*-1+c)**2+k*k;return hi?db(A*A*m(A,1)/m(1,A)):db(A*A*m(1,A)/m(A,1))};
const TARGETS={
  bk:{n:'ฟังสบาย (B&K 1974)',f:f=>curve([[160,0],[20000,-6]],f)},
  harman:{n:'เบสอิ่ม (Harman 2013)',f:f=>shelf(f,105,6.6)+shelf(f,2500,-2.4,1)},
  ebu:{n:'ตรงแบบห้องส่ง (EBU/ITU)',f:f=>f<2000?0:-.5*Math.log2(f/2000)},
  vocal:{n:'เสียงพูดชัด (ปรับเอง)',f:f=>curve([[80,-2],[300,0],[1000,.5],[3000,2],[6000,.5],[16000,-1.5]],f)}};
const target=k=>midnorm(F.map((TARGETS[k]||TARGETS.bk).f));
// กรอบ EBU Tech 3276: ±3 dB ช่วง 50 Hz ถึง 2 kHz แล้วขอบล่างลาดลง 1 dB ต่อออกเทฟถึง 16 kHz
const mask=f=>[f<=2000?-3:-3-Math.log2(f/2000),3];
function ebu(v){const r=[];for(let i=8;i<=58;i+=2){const p=j=>10**(v[j]/10),l=db((p(i-1)/2+p(i)+p(i+1)/2)/2);r.push({f:F[i],l})}
  const m=mean(r.filter(b=>b.f>195&&b.f<4100).map(b=>b.l));for(const b of r){b.l-=m;const[a,c]=mask(b.f);b.ok=b.l>=a&&b.l<=c}return{bands:r,pass:r.filter(b=>b.ok).length,all:r.length}}

/* ---------- แบบจำลอง EQ ---------- */
const peak=(f0,Q,g)=>{const A=10**(g/40),w=2*Math.PI*f0/48000,al=Math.sin(w)/2/Q,c=Math.cos(w),b=[1+al*A,-2*c,1-al*A],a=[1+al/A,-2*c,1-al/A];
  const m=(k,x)=>{const r=k[0]+k[1]*Math.cos(x)+k[2]*Math.cos(2*x),i=k[1]*Math.sin(x)+k[2]*Math.sin(2*x);return r*r+i*i};
  return F.map(f=>{const x=2*Math.PI*f/48000;return db(m(b,x)/m(a,x))})};
const unit=new Map(),peak1=(f,Q)=>{const k=f+'/'+Q;if(!unit.has(k))unit.set(k,peak(f,Q,1));return unit.get(k)};
const SETS={5:[60,230,910,3600,14000],7:[60,150,400,1000,2400,6000,15000],10:[31,62,125,250,500,1000,2000,4000,8000,16000],15:[25,40,63,100,160,250,400,630,1000,1600,2500,4000,6300,10000,16000],31:[20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000]};
const KNOBS={sub:{n:'ระดับซับ',f:60,w:f=>1/(1+(f/120)**4)},bass:{n:'ทุ้ม (Bass)',f:160,w:f=>1/(1+(f/250)**2)},treb:{n:'แหลม (Treble)',f:9000,w:f=>1/(1+(3000/f)**2)}};
function qOf(fs,i){const o=[];if(i)o.push(Math.log2(fs[i]/fs[i-1]));if(i<fs.length-1)o.push(Math.log2(fs[i+1]/fs[i]));const b=clamp(mean(o)||1,.2,3);return 2**(b/2)/(2**b-1)}
const listOf=o=>{if(o.bands!=='c')return SETS[o.bands]||SETS[10];const l=[...new Set((String(o.cus).match(/\d+(\.\d+)?\s*k?/gi)||[]).map(s=>parseFloat(s)*(/k/i.test(s)?1000:1)))].filter(f=>f>=20&&f<=20000).sort((a,b)=>a-b).slice(0,31);return l.length>1?l:SETS[5]};
const keyOf=o=>o.mode+(o.mode==='geq'?':'+listOf(o).join():'');
// กำลังสองน้อยที่สุดแบบมีขอบเขต ปล่อยระดับรวมให้เลื่อนได้ จึงเลือกลดส่วนที่ล้นก่อนเร่งส่วนที่จม
function solve(B,c,w,lo,hi,lam){const n=B.length,g=Array(n).fill(0),W=mean(w)*NF||1,r=c.slice();
  for(let it=0;it<250;it++){let d=0;for(let i=0;i<NF;i++)d+=w[i]*r[i];d/=W;for(let i=0;i<NF;i++)r[i]-=d;
    for(let k=0;k<n;k++){let a=lam,b=0;for(let i=0;i<NF;i++){a+=w[i]*B[k][i]**2;b+=w[i]*B[k][i]*r[i]}const x=clamp((b+(a-lam)*g[k])/a,lo[k],hi[k]),dd=x-g[k];if(dd){g[k]=x;for(let i=0;i<NF;i++)r[i]-=dd*B[k][i]}}}
  return g}
// เกลี่ยละเอียดในย่านเบส และกว้างขึ้นเหนือ 300 Hz เพราะรอยหยักเล็กในย่านสูงเปลี่ยนตามตำแหน่งไมค์
const smooth=v=>v.map((x,i)=>{const R=F[i]<300?1:F[i]<1000?2:3;let s=0,w=0;for(let k=-R;k<=R;k++){const y=v[i+k];if(y===undefined)continue;const q=R+1-Math.abs(k);s+=y*q;w+=q}return s/w});
const SCHROEDER=300;
function plan(m,o){
  const M=smooth(m.v),T=target(o.tgt),same=m.applied&&m.applied.key===keyOf(o),ap=same?m.applied.resp:F.map(()=>0),base=M.map((x,i)=>x-ap[i]);
  // ย่านที่ลำโพงทำได้จริง ขยายออกจากเสียงกลางจนตกเกิน 10 dB หรือจมเสียงห้อง
  let a=F.findIndex(f=>f>=300),b=F.length-1-[...F].reverse().findIndex(f=>f<=3000);
  const rl=clamp(Math.max(...base.filter((_,i)=>F[i]>40&&F[i]<200)),-15,0);
  while(a>0&&base[a-1]>rl-10&&m.ok[a-1])a--;while(b<NF-1&&base[b+1]>-10&&m.ok[b+1])b++;
  const use=F.map((_,i)=>i>=a&&i<=b&&m.ok[i]),lo=base.findIndex((x,i)=>i>=a&&x>rl-6);
  const raw=m.v.map((x,i)=>(x*2+(m.v[i-1]??x)+(m.v[i+1]??x))/4);
  const dip=raw.map((x,i)=>{const s=[i-3,i-4,i+3,i+4].filter(j=>j>=a&&j<=b).map(j=>raw[j]);return use[i]&&s.length>2&&x<mean(s)-5});
  const wide=dip.map((_,i)=>dip[i]||dip[i-1]||dip[i+1]||dip[i-2]||dip[i+2]);
  const C=F.map((_,i)=>{const d=T[i]-M[i];return(wide[i]?Math.min(d,0):d)+ap[i]});
  const mb=+o.maxb,inR=f=>o.range!=='low'||f<=SCHROEDER*1.1,can=f=>inR(f)&&f>=F[lo]*.95&&f<=F[b]*1.15;
  const w=F.map((_,i)=>!use[i]?0:i<lo?.15:C[i]<-2?2:1),mix=(B,g)=>F.map((_,i)=>B.reduce((s,q,k)=>s+q[i]*g[k],0));
  // แรงเร่งที่ซ้อนกันรวมแล้วต้องไม่เกินที่ผู้ใช้กำหนด
  const capped=(B,L,H,lam,rd)=>{let g;for(let n=0;n<12;n++){g=solve(B,C,w,L,H,lam).map(rd);if(Math.max(...mix(B,g))<=mb+.5)break;H=H.map((h,k)=>g[k]>0?h*.75:h)}return g};
  let items=[],resp;
  if(o.mode==='peq'){const mid=mean(C.filter((_,i)=>use[i]&&MID[i]));let r=C.map(x=>x-mid);const sum=j=>items.reduce((s,t)=>s+t.p[j],0);
    for(let n=0;n<6;n++){let best=null;const e0=mean(r.map((x,i)=>w[i]*x*x));
      for(let i=a;i<=b;i++)if(Math.abs(r[i])>1.5&&inR(F[i]))for(const Q of[.7,1,1.4,2,3,5]){
        const g=clamp(Math.round(r[i]*2)/2,-12,mb);if(!g||Q>(F[i]<200?5:3)||g>0&&(Q>2||!can(F[i])))continue;
        const p=peak(F[i],Q,g);if(g>0&&p.some((x,j)=>x>.3&&x+sum(j)>mb+.3))continue;
        const e=mean(r.map((x,j)=>w[j]*(x-p[j])**2));if(!best||e<best.e)best={e,f:F[i],Q,g,p}}
      if(!best||best.e>e0*.96)break;items.push(best);r=r.map((x,j)=>x-best.p[j])}
    items.sort((x,y)=>x.f-y.f);resp=F.map((_,i)=>sum(i))}
  else if(o.mode==='k2'||o.mode==='k21'){const ks=o.mode==='k21'?['sub','bass','treb']:['bass','treb'],B=ks.map(k=>F.map(KNOBS[k].w)),z=ks.map(k=>inR(KNOBS[k].f)?1:0),
    g=capped(B,z.map(x=>-10*x),z.map(x=>mb*x),1.5,x=>Math.round(x*2)/2||0);items=ks.map((k,i)=>({n:KNOBS[k].n,f:KNOBS[k].f,g:g[i]}));resp=mix(B,g)}
  else{const fs=o.mode==='src'?SETS[10]:listOf(o),B=fs.map((f,i)=>peak1(f,qOf(fs,i))),g=capped(B,fs.map(f=>inR(f)?-12:0),fs.map(f=>can(f)?mb:0),.4,x=>Math.round(x)||0);
    items=fs.map((f,i)=>({f,g:g[i],Q:qOf(fs,i)}));resp=mix(B,g)}
  const pred=midnorm(M.map((x,i)=>x-ap[i]+resp[i])),err=v=>{const e=v.map((x,i)=>x-T[i]).filter((_,i)=>use[i]&&i>=lo),q=mean(e);return Math.sqrt(mean(e.map(x=>(x-q)**2)))};
  return{M,T,use,dip,items,resp,pred,a,b,lo,base,now:err(M),next:err(pred),pre:-Math.ceil(Math.max(0,...resp)-.05)||0}}
const graphicEQ=r=>{const mx=Math.max(0,...r);return'GraphicEQ: '+F.filter((_,i)=>i%2===0).map((f,i)=>`${Math.round(f)} ${(r[i*2]-mx).toFixed(1)}`).join('; ')};
// ต่างกันของข้างซ้ายกับขวา (ITU-R BS.1116 ให้ไม่เกิน 2 dB)
function mismatch(L,R){let m=0,at=0;const a=smooth(L),b=smooth(R);for(let i=0;i<NF;i++)if(F[i]>=100&&F[i]<=10000){const d=Math.abs(a[i]-b[i]);if(d>m){m=d;at=F[i]}}return{d:m,f:at}}

/* ---------- เสียงทดสอบ ---------- */
function pink(sr,sec,rnd=Math.random){const n=Math.round(sr*sec),x=new Float32Array(n);let a=0,b=0,c=0,d=0,e=0,f=0,g=0,m=0;
  for(let i=-20000;i<n;i++){const w=rnd()*2-1;a=.99886*a+w*.0555179;b=.99332*b+w*.0750759;c=.969*c+w*.153852;d=.8665*d+w*.3104856;e=.55*e+w*.5329522;f=-.7616*f-w*.016898;const v=a+b+c+d+e+f+g+w*.5362;g=w*.115926;if(i>=0){x[i]=v;m=Math.max(m,Math.abs(v))}}
  for(let i=0;i<n;i++)x[i]*=.7/m;return x}
function wav(ch='both',sec=40){const sr=44100,p=pink(sr,sec),z=sr*4,n=z+p.length,b=new DataView(new ArrayBuffer(44+n*4)),s=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));
  s(0,'RIFF');b.setUint32(4,36+n*4,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,2,true);b.setUint32(24,sr,true);b.setUint32(28,sr*4,true);b.setUint16(32,4,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,n*4,true);
  for(let i=0;i<p.length;i++){const v=p[i]*32767|0,o=44+(z+i)*4;if(ch!=='R')b.setInt16(o,v,true);if(ch!=='L')b.setInt16(o+2,v,true)}return b.buffer}

const api={F,NF,MID,db,mean,clamp,midnorm,rms,fft,bandsOf,analyse,split,average,parseCal,TARGETS,target,mask,ebu,peak,SETS,qOf,listOf,keyOf,smooth,plan,graphicEQ,mismatch,pink,wav,SCHROEDER};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Tuner=api;
})(typeof globalThis!=='undefined'?globalThis:this);
