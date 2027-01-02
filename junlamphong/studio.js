// จูนลำโพง: แท็บสตูดิโอ (เพลง EQ เอฟเฟกต์ พรีเซ็ต) และแท็บเครื่องมือ (RTA เสียงทดสอบ)
{
const {clamp,G31,GQ,TYPES,TNAME,WA}=Dsp,$=i=>document.getElementById(i),col=(f,a)=>JL.col(f,a),KEY='junlamphong-studio-v1';
const sg=(g,d=1)=>(g>0?'+':g<0?'−':'')+Math.abs(g).toFixed(d),hz=f=>f>=1000?+(f/1000).toFixed(f<10000?2:1)+' kHz':(f<100?+f.toFixed(1):Math.round(f))+' Hz',sh=f=>f>=1000?+(f/1000).toFixed(1)+'k':String(Math.round(f));
const press=(box,v)=>{for(const b of $(box).querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.v===String(v))},seg=(box,fn)=>$(box).addEventListener('click',e=>{const b=e.target.closest('button');if(b){press(box,b.dataset.v);fn(b.dataset.v)}});
const tell=(id,t,bad)=>{$(id).textContent=t;$(id).classList.toggle('bad',!!bad)};

/* ---------- แท็บ ---------- */
const VIEWS=['measure','studio','tools','about'];let view='measure';
function route(){const h=decodeURIComponent(location.hash);if(h.startsWith('#p=')){const p=Dsp.decode(h);try{history.replaceState(null,'','#studio')}catch{}show('studio');if(p){commit(p);tell('smsg',`โหลดพรีเซ็ต "${p.n}" แล้ว`)}else tell('smsg','ลิงก์พรีเซ็ตนี้ไม่สมบูรณ์ ขอลิงก์ใหม่จากคนส่ง',1);return}const v=h.slice(1);show(VIEWS.includes(v)?v:'measure')}
function show(v){if(v!=='tools'&&mic)micOff();view=v;for(const k of VIEWS)$('v-'+k).hidden=k!==v;for(const a of document.querySelectorAll('#nav a'))a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');scrollTo(0,0);if(v==='studio'){drawEq();tick()}if(v==='tools')tick()}
addEventListener('hashchange',route);

/* ---------- ปุ่มหมุน: ลากขึ้นลง หรือใช้ลูกศรบนคีย์บอร์ด ---------- */
function knob(box,o){const l=document.createElement('label');l.className='knob';l.innerHTML=`<svg viewBox="0 0 92 84" aria-hidden="true"></svg><input type="range" min="0" max="1000" step="1" aria-label="${o.n}"><b></b>${o.n}`;$(box).append(l);
  const s=l.children[0],r=l.children[1],t=l.children[2],to=v=>o.log?Math.log(v/o.a)/Math.log(o.b/o.a):(v-o.a)/(o.b-o.a),from=k=>{let v=o.log?o.a*(o.b/o.a)**k:o.a+k*(o.b-o.a);const st=typeof o.st==='function'?o.st(v):o.st;v=Math.round(v/st)*st;return clamp(+v.toFixed(3),o.a,o.b)};
  const P=(d,R)=>{const q=(d-90)*Math.PI/180;return(46+R*Math.cos(q)).toFixed(1)+' '+(44+R*Math.sin(q)).toFixed(1)};
  const paint=()=>{const v=o.get(),k=clamp(to(v),0,1),a=-135+k*270,z=o.zero===undefined?-135:-135+to(o.zero)*270,c=o.c?o.c():'var(--c2)',lo=Math.min(a,z),hi=Math.max(a,z),arc=(w,q)=>hi-lo>1?`<path d="M${P(lo,36)}A36 36 0 ${hi-lo>180?1:0} 1 ${P(hi,36)}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${q}" stroke-linecap="round"/>`:'';
    s.innerHTML=`<path d="M${P(-135,36)}A36 36 0 1 1 ${P(135,36)}" fill="none" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>${arc(12,.18)}${arc(4,1)}<circle cx="46" cy="44" r="25" fill="var(--up)" stroke="var(--line)"/><path d="M${P(a,11)}L${P(a,21)}" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`;t.textContent=o.f(v);r.value=Math.round(k*1000);r.setAttribute('aria-valuetext',o.f(v))};
  let d=null;s.addEventListener('pointerdown',e=>{e.preventDefault();r.focus({preventScroll:true});s.setPointerCapture(e.pointerId);d={y:e.clientY,x:e.clientX,k:to(o.get())}});s.addEventListener('pointermove',e=>{if(!d)return;o.set(from(clamp(d.k+(d.y-e.clientY+e.clientX-d.x)/190,0,1)));paint()});const up=()=>{if(d){d=null;o.done?.()}};s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
  s.addEventListener('dblclick',()=>{if(o.def!==undefined){o.set(o.def);paint();o.done?.()}});
  r.addEventListener('keydown',e=>{const k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:8,PageDown:-8}[e.key];if(!k)return;e.preventDefault();const v=o.get(),st=typeof o.st==='function'?o.st(v):o.st;let n=from(clamp(to(v)+k*.008,0,1));if(Math.abs(n-v)<st/2)n=clamp(+(v+Math.sign(k)*st).toFixed(3),o.a,o.b);o.set(n);paint();o.done?.()});
  r.addEventListener('input',()=>{o.set(from(r.value/1000));paint();o.done?.()});paint();return paint}

/* ---------- พรีเซ็ตปัจจุบันและการย้อนกลับ ---------- */
let P=Dsp.norm(Dsp.PRESETS[0]),saved=[],vol=-6,hist=[],hi=-1,sel=0,mode='p';
try{const s=JSON.parse(localStorage.getItem(KEY));if(s){P=Dsp.norm(s.p);saved=(s.saved||[]).map(Dsp.norm).slice(0,60);vol=clamp(+s.vol||0,-40,0)}}catch{}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify({p:P,saved,vol}))}catch{}};
const snap=()=>{const j=JSON.stringify(P);if(hist[hi]===j)return;hist=hist.slice(0,hi+1);hist.push(j);if(hist.length>80)hist.shift();hi=hist.length-1;store();$('un').disabled=hi<1;$('re').disabled=true};
function commit(p){if(p)P=Dsp.norm(p);sel=clamp(sel,0,Math.max(0,P.bands.length-1));snap();apply();paintAll()}
const step=d=>{hi=clamp(hi+d,0,hist.length-1);P=Dsp.norm(JSON.parse(hist[hi]));sel=clamp(sel,0,Math.max(0,P.bands.length-1));store();apply();paintAll();$('un').disabled=hi<1;$('re').disabled=hi>=hist.length-1};
$('un').onclick=()=>step(-1);$('re').onclick=()=>step(1);

/* ---------- สายสัญญาณ ---------- */
// เพลง > ลดระดับ > EQ > (เบสเสมือน + ความใส) > กันแตก > ความดังหลัก
let G=null,wet=true,muted=false;const gain=x=>10**(x/20);
const shaper=(c,fn)=>{const w=c.createWaveShaper(),a=new Float32Array(2049);for(let i=0;i<2049;i++)a[i]=fn(i/1024-1);w.curve=a;w.oversample='2x';return w};
// สร้างกราฟบน AudioContext จริงหรือ OfflineAudioContext (ใช้ตรวจระบบ)
function build(c){const g=()=>c.createGain(),bq=(t,f,q=.7071)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=t==='highpass'||t==='lowpass'?20*Math.log10(q):q;return b},chain=(...n)=>{n.reduce((a,b)=>(a.connect(b),b));return n};
  const o={c,in:g(),pre:g(),eq:g(),sum:g(),dry:g(),wet:g(),out:g(),bands:[],bq};o.in.connect(o.pre);o.in.connect(o.dry).connect(o.out);o.eq.connect(o.sum);
  o.vl=[bq('lowpass',90),bq('lowpass',90)];o.vh=[bq('highpass',90),bq('highpass',90)];o.vt=bq('lowpass',400);o.vg=g();o.vg.gain.value=0;o.vi=g();o.in.connect(o.vi);chain(o.vi,...o.vl,shaper(c,x=>1.1*Math.abs(x)+.5*Math.tanh(4*x)),...o.vh,o.vt,o.vg,o.sum);
  o.eh=bq('highpass',3500);o.ek=bq('highpass',5000);o.eg=g();o.eg.gain.value=0;chain(o.eq,o.eh,shaper(c,x=>Math.tanh(4*x)+.5*x*x),o.ek,o.eg,o.sum);
  o.comp=c.createDynamicsCompressor();o.comp.knee.value=0;o.comp.ratio.value=20;o.comp.attack.value=.002;o.cg=g();o.lon=g();o.loff=g();const cut=c.createWaveShaper(),k=new Float32Array(1025);for(let i=0;i<1025;i++)k[i]=clamp(i/512-1,-.985,.985);cut.curve=k;
  chain(o.sum,o.comp,o.cg,cut,o.lon,o.wet,o.out);chain(o.sum,o.loff,o.wet);o.key=null;return o}
function wire(o,p){const L=p.bands.filter(b=>b.on).map(b=>({t:b.t,f:b.f,g:b.g,q:b.q}));p.geq.forEach((g,i)=>{if(g)L.push({t:'pk',f:G31[i],g,q:GQ})});const key=L.map(b=>b.t).join();
  if(key!==o.key){o.pre.disconnect();o.bands.forEach(b=>b.disconnect());o.bands=L.map(b=>o.bq(WA[b.t],b.f,b.q));[o.pre,...o.bands,o.eq].reduce((a,b)=>(a.connect(b),b));o.key=key}
  const now=o.c.currentTime,set=(q,v)=>o.live?q.setTargetAtTime(v,now,.015):q.value=v;L.forEach((b,i)=>{const n=o.bands[i];set(n.frequency,b.f);set(n.gain,b.g);set(n.Q,b.t==='hp'||b.t==='lp'?20*Math.log10(b.q):b.q)});
  const pre=Dsp.preamp(p),{vb,ex,li}=p.fx;set(o.pre.gain,gain(pre));for(const n of[...o.vl,...o.vh])set(n.frequency,vb.f);set(o.vt.frequency,vb.f*4.5);set(o.vi.gain,gain(pre));set(o.vg.gain,vb.on?vb.a*.25:0);set(o.eg.gain,ex.on?ex.a*.022:0);
  o.comp.threshold.value=li.th;o.comp.release.value=li.rl/1000;set(o.cg.gain,gain(Dsp.makeup(li.th,20)));set(o.lon.gain,li.on?1:0);set(o.loff.gain,li.on?0:1);
  set(o.dry.gain,o.a?gain(pre+Dsp.loud(p)):0);set(o.wet.gain,o.a?0:1)}
function graph(){if(G)return G;const c=JL.AC();G=build(c);G.live=true;const m=G.master=c.createGain(),an=()=>{const a=c.createAnalyser();a.fftSize=16384;a.smoothingTimeConstant=0;return a},sp=c.createChannelSplitter(2);G.an=an();G.al=c.createAnalyser();G.ar=c.createAnalyser();G.al.fftSize=G.ar.fftSize=2048;
  G.out.channelCount=2;G.out.channelCountMode='explicit';G.out.connect(m).connect(c.destination);G.out.connect(G.an);G.out.connect(sp);sp.connect(G.al,0);sp.connect(G.ar,1);apply();volume();return G}
const apply=()=>{if(G){G.a=!wet;wire(G,P)}};
const volume=()=>{$('vol').value=vol;$('vol').style.setProperty('--v',(vol+40)/40*100+'%');$('voln').textContent=muted?'ปิดเสียง':sg(vol,0)+' dB';$('mute').setAttribute('aria-pressed',muted);$('mute').style.opacity=muted?.5:1;if(G)G.master.gain.setTargetAtTime(muted?0:gain(vol),G.c.currentTime,.02)};
$('vol').oninput=()=>{vol=+$('vol').value;muted=false;volume();store()};$('mute').onclick=()=>{muted=!muted;volume()};
seg('ab',v=>{wet=v==='b';apply()});

/* ---------- เพลง ---------- */
let list=[],at=-1,loop=null,playing=false,url;const au=new Audio();au.preload='auto';let node=null;
const ICON={play:'<svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'},face=()=>{$('pp').innerHTML=playing?ICON.pause:ICON.play;$('pp').setAttribute('aria-label',playing?'หยุดชั่วคราว':'เล่น')};
const mmss=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'–';
function halt(){if(loop){try{loop.stop()}catch{}loop=null}au.pause();playing=false;face()}
async function start(){if(JL.busy())return tell('smsg','กำลังวัดอยู่ วัดเสร็จแล้วค่อยเล่น',1);JL.stop();genStop();const g=graph();g.c.resume();
  if(at<0){const[l,r]=Dsp.demo(g.c.sampleRate),b=g.c.createBuffer(2,l.length,g.c.sampleRate);b.copyToChannel(l,0);b.copyToChannel(r,1);if(loop)try{loop.stop()}catch{}loop=g.c.createBufferSource();loop.buffer=b;loop.loop=true;loop.connect(g.in);loop.start()}
  else{if(!node){node=g.c.createMediaElementSource(au);node.connect(g.in)}try{await au.play()}catch{tell('smsg','เล่นไฟล์นี้ไม่ได้ ลองไฟล์ mp3, m4a หรือ wav',1);return}}playing=true;face();tick()}
function pick(i){halt();at=i;const f=list[i];if(url)URL.revokeObjectURL(url);au.src=url=URL.createObjectURL(f);$('title').textContent=f.name.replace(/\.\w+$/,'');$('next').hidden=list.length<2;$('seek').hidden=false;start()}
$('pp').onclick=()=>playing?halt():start();$('songs').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length){list=f;pick(0)}};$('next').onclick=()=>pick((at+1)%list.length);
au.onended=()=>list.length>1?pick((at+1)%list.length):halt();$('seek').oninput=()=>{if(at>=0&&au.duration)au.currentTime=$('seek').value/1000*au.duration};
au.ontimeupdate=()=>{if(au.duration){const k=au.currentTime/au.duration;$('seek').value=k*1000;$('seek').style.setProperty('--v',k*100+'%');$('time').textContent=mmss(au.currentTime)+' / '+mmss(au.duration)}};

/* ---------- กราฟ EQ ---------- */
const R=15,pad={l:30,r:8,t:10,b:22};let box={W:340,H:280};
const X=f=>pad.l+(box.W-pad.l-pad.r)*Math.log(f/20)/Math.log(1000),Y=d=>pad.t+(box.H-pad.t-pad.b)*(R-clamp(d,-R,R))/(2*R),iX=x=>clamp(20*1000**((x-pad.l)/(box.W-pad.l-pad.r)),20,20000),iY=y=>clamp(R-(y-pad.t)/(box.H-pad.t-pad.b)*2*R,-R,R);
function drawEq(){const el=$('eqs');if(!el.clientWidth)return;box={W:el.clientWidth,H:el.clientHeight};const{W,H}=box,r=Dsp.respOf(P),d=r.map((v,i)=>(i?'L':'M')+X(Dsp.GRID[i]).toFixed(1)+' '+Y(v).toFixed(1)).join('');
  let s=`<defs><linearGradient id="eg" gradientUnits="userSpaceOnUse" x1="${X(35)}" x2="${X(12000)}" y1="0" y2="0">${[0,1,2,3].map(i=>`<stop offset="${i/3}" stop-color="var(--c${i})"/>`).join('')}</linearGradient></defs>`;
  for(const g of[12,6,0,-6,-12])s+=`<path d="M${pad.l} ${Y(g)}H${W-pad.r}" stroke="var(--line)" ${g?'opacity=".7"':'stroke-width="1.5"'}/><text x="${pad.l-5}" y="${Y(g)+4}" text-anchor="end" font-size="12" fill="var(--dim)">${sg(g,0)}</text>`;
  for(const f of W<520?[50,100,200,500,1000,2000,5000,10000]:[30,50,100,200,300,500,1000,2000,3000,5000,10000])s+=`<text x="${X(f)}" y="${H-4}" text-anchor="middle" font-size="12" fill="var(--dim)">${sh(f)}</text>`;
  const op=wet?1:.3;s+=`<path d="${d}L${X(20000)} ${Y(0)}L${X(20)} ${Y(0)}Z" fill="url(#eg)" opacity="${.14*op}"/>`+(JL.light()?[9]:[18,13,8.5]).map(w=>`<path d="${d}" fill="none" stroke="url(#eg)" stroke-width="${w}" opacity="${.13*op}" stroke-linejoin="round"/>`).join('')+`<path d="${d}" fill="none" stroke="url(#eg)" stroke-width="3.5" stroke-linejoin="round" opacity="${op}"/>`;
  if(mode==='p')P.bands.forEach((b,i)=>{const c=col(b.f),y=Y(b.t==='hp'||b.t==='lp'?0:b.g),x=X(b.f),a=i===sel;s+=`<g role="slider" tabindex="0" data-i="${i}" aria-label="จุด ${i+1}" aria-valuemin="-15" aria-valuemax="15" aria-valuenow="${b.g.toFixed(1)}" aria-valuetext="${hz(b.f)} ${sg(b.g)} dB" opacity="${b.on?1:.45}"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/>${a?`<circle cx="${x}" cy="${y}" r="19" fill="${c}" opacity=".28"/>`:''}<circle cx="${x}" cy="${y}" r="12.5" fill="${a?'var(--btn)':'var(--pane)'}" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="${a?'var(--btnk)':'var(--ink)'}">${i+1}</text></g>`});
  else P.geq.forEach((g,i)=>{s+=`<rect x="${X(G31[i])-3.5}" y="${Y(g)-3.5}" width="7" height="7" rx="3.5" fill="var(--btn)" stroke="${col(G31[i])}" stroke-width="2"/>`});
  el.classList.toggle('draw',mode==='g');el.innerHTML=s}
let drag=null;const pos=e=>{const b=$('eqs').getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
$('eqs').addEventListener('pointerdown',e=>{const[x,y]=pos(e);if(mode==='g'){drag={g:1,x,y};$('eqs').setPointerCapture(e.pointerId);ink(x,y);return}const g=e.target.closest('g[data-i]');if(!g)return;e.preventDefault();sel=+g.dataset.i;const b=P.bands[sel];drag={dx:x-X(b.f),dy:y-Y(b.g)};$('eqs').setPointerCapture(e.pointerId);paintBand();drawEq()});
$('eqs').addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=pos(e);if(drag.g)return ink(x,y);const b=P.bands[sel];b.f=+iX(x-drag.dx).toPrecision(3);if(b.t!=='hp'&&b.t!=='lp')b.g=+(Math.round(iY(y-drag.dy)*2)/2);P.n=nm();apply();drawEq();paintBand()});
const drop=()=>{if(drag){drag=null;snap();paintPresets()}};$('eqs').addEventListener('pointerup',drop);$('eqs').addEventListener('pointercancel',drop);
function ink(x,y){const g0=drag.x,a=Math.min(g0,x),b=Math.max(g0,x);G31.forEach((f,i)=>{const q=X(f),half=(box.W-pad.l-pad.r)/60;if(q>=a-half&&q<=b+half){const t=Math.abs(x-g0)<1?1:clamp((q-g0)/(x-g0),0,1),v=iY(drag.y+(y-drag.y)*t);P.geq[i]=clamp(Math.abs(v)<.6?0:Math.round(v*2)/2,-12,12)}});drag.x=x;drag.y=y;P.n=nm();apply();drawEq()}
$('eqs').addEventListener('keydown',e=>{const g=e.target.closest('g[data-i]');if(!g)return;const b=P.bands[sel=+g.dataset.i],k=e.key;if(k==='ArrowUp')b.g=clamp(b.g+.5,-15,15);else if(k==='ArrowDown')b.g=clamp(b.g-.5,-15,15);else if(k==='ArrowRight')b.f=clamp(b.f*1.06,20,20000);else if(k==='ArrowLeft')b.f=clamp(b.f/1.06,20,20000);else return;e.preventDefault();P.n=nm();commit();$('eqs').querySelector(`[data-i="${sel}"]`)?.focus()});
$('eqs').addEventListener('dblclick',e=>{if(mode!=='p'||e.target.closest('g[data-i]'))return;const[x,y]=pos(e);addBand(iX(x),Math.round(iY(y)*2)/2)});
const nm=()=>P.n.endsWith('*')||P.n==='ตั้งเอง'?P.n:Dsp.PRESETS.some(p=>p.n===P.n)||saved.some(p=>p.n===P.n)?P.n.slice(0,39)+'*':P.n;
function addBand(f,g=0){if(P.bands.length>=Dsp.MAXB)return tell('smsg','ใส่ได้สูงสุด 20 จุด',1);P.bands.push({t:'pk',on:true,f:+f.toPrecision(3),g,q:1});sel=P.bands.length-1;P.n=nm();commit()}
$('bt').innerHTML=TYPES.map(t=>`<option value="${t}">${TNAME[t]}</option>`).join('');$('bt').onchange=()=>{const b=P.bands[sel];b.t=$('bt').value;P.n=nm();commit()};
$('bon').onclick=()=>{P.bands[sel].on=!P.bands[sel].on;P.n=nm();commit()};$('bdel').onclick=()=>{P.bands.splice(sel,1);P.n=nm();commit()};
const cur=()=>P.bands[sel]||{f:1000,g:0,q:1,t:'pk'},live=k=>({get:()=>cur()[k],set:v=>{if(P.bands[sel]){P.bands[sel][k]=v;P.n=nm();apply();drawEq();chips()}},done:()=>{snap();paintPresets()},c:()=>col(cur().f)});
const KB=[knob('bk',{n:'ความถี่',a:20,b:20000,log:1,st:v=>v<100?1:v<1000?5:v<5000?50:100,f:hz,...live('f')}),knob('bk',{n:'เพิ่ม/ลด',a:-15,b:15,st:.5,zero:0,def:0,f:v=>sg(v)+' dB',...live('g')}),knob('bk',{n:'ความแคบ (Q)',a:.3,b:10,log:1,st:.05,def:1,f:v=>v.toFixed(2),...live('q')})];
function chips(){$('chips').innerHTML=P.bands.map((b,i)=>`<button data-i="${i}" aria-pressed="${i===sel}" class="${b.on?'':'off'}" style="--h:${col(b.f)}">${i+1}</button>`).join('')+'<button data-i="+">เพิ่มจุด</button>'}
$('chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i==='+'){const u=[100,250,1000,3000,8000,60,500,5000,12000,160];return addBand(u.find(f=>!P.bands.some(x=>Math.abs(Math.log2(x.f/f))<.4))||1000)}sel=+b.dataset.i;drawEq();paintBand()};
function paintBand(){chips();const b=P.bands[sel];$('bandui').hidden=!b;if(!b)return;$('bt').value=b.t;$('bon').textContent=b.on?'ปิดจุดนี้':'เปิดจุดนี้';KB.forEach(f=>f());const k=$('bk').children;k[1].hidden=b.t==='hp'||b.t==='lp';k[2].hidden=b.t==='ls'||b.t==='hs'}
seg('eqm',v=>{mode=v;$('peqbox').hidden=v!=='p';$('geqbox').hidden=v!=='g';drawEq()});$('gz').onclick=()=>{P.geq.fill(0);P.n=nm();commit()};
$('flat').onclick=()=>{commit(Dsp.PRESETS[0]);tell('smsg','ล้างแล้ว กดย้อนกลับได้')};
$('pull').onclick=()=>{const m=JL.peq();if(!m)return tell('smsg','ยังไม่มีผลวัด ไปที่แท็บ "วัด" แล้ววัดลำโพงก่อน',1);const p=Dsp.norm({n:m.name,bands:m.items.map(b=>({...b,t:'pk'})),fx:P.fx});p.fx.vb.f=clamp(Math.round(m.lo*1.15),50,200);commit(p);tell('smsg',m.items.length?`ใส่ค่าของ "${m.name}" แล้ว คาดว่าเพี้ยนลดจาก ${m.now.toFixed(1)} เหลือ ${m.next.toFixed(1)} dB ถ้าตั้ง EQ ที่แอมป์ตามค่านี้ไปแล้วไม่ต้องใช้ซ้ำ`:`"${m.name}" ใกล้เป้าหมายแล้ว ไม่ต้องปรับเพิ่ม`)};

/* ---------- เอฟเฟกต์ ---------- */
const FX=[['vb','เบสเสมือน','ให้ลำโพงเล็กฟังเหมือนมีเบสลึก โดยสร้างเสียงคู่ที่ดอกเล่นไหว ไม่ฝืนดอก','var(--c0)',[{n:'ใต้ความถี่',k:'f',a:50,b:200,log:1,st:1,f:hz},{n:'ปริมาณ',k:'a',a:0,b:10,st:.5,f:v=>v.toFixed(1)}]],['ex','เติมความใส','เพิ่มประกายให้เพลงที่ฟังแล้วทึบ','var(--c3)',[{n:'ปริมาณ',k:'a',a:0,b:10,st:.5,f:v=>v.toFixed(1)}]],['li','กันเสียงแตก','กดยอดเสียงที่ดังเกินไว้ ช่วยถนอมดอก','var(--c1)',[{n:'เริ่มกดที่',k:'th',a:-24,b:0,st:.5,f:v=>sg(v)+' dB'},{n:'ปล่อยช้าเร็ว',k:'rl',a:30,b:1000,log:1,st:10,f:v=>Math.round(v)+' ms'}]]],KF=[];
for(const[k,n,d,c,ks]of FX){const e=document.createElement('div');e.className='fx';e.style.setProperty('--h',c);e.innerHTML=`<label class="hd"><span><b>${n}</b><span class="dim" style="display:block;line-height:1.45">${d}</span></span><input type="checkbox" class="sw" id="fx-${k}"></label><div class="kn" id="fk-${k}"></div>`;$('fxs').append(e);
  $('fx-'+k).onchange=x=>{P.fx[k].on=x.target.checked;P.n=nm();commit()};for(const o of ks)KF.push(knob('fk-'+k,{...o,c:()=>c,get:()=>P.fx[k][o.k],set:v=>{P.fx[k][o.k]=v;P.n=nm();apply()},done:()=>{snap();paintPresets()}}))}
function paintFx(){for(const[k]of FX){$('fx-'+k).checked=P.fx[k].on;$('fk-'+k).hidden=!P.fx[k].on}KF.forEach(f=>f())}

/* ---------- พรีเซ็ตและแชร์ ---------- */
function paintPresets(){const a=Dsp.PRESETS,i=a.findIndex(p=>p.n===P.n),j=saved.findIndex(p=>p.n===P.n),op=(v,n,s)=>`<option value="${v}"${s?' selected':''}>${JL.esc(n)}</option>`;
  $('ps').innerHTML=(i<0&&j<0?op('',P.n,1):'')+`<optgroup label="มีมาให้">${a.map((p,k)=>op('b'+k,p.n,k===i&&j<0)).join('')}</optgroup>`+(saved.length?`<optgroup label="ของฉัน">${saved.map((p,k)=>op('s'+k,p.n,k===j)).join('')}</optgroup>`:'');$('pdel').hidden=j<0;if(!$('share').hidden)paintShare()}
$('ps').onchange=()=>{const v=$('ps').value;if(v)commit(v[0]==='b'?Dsp.PRESETS[+v.slice(1)]:saved[+v.slice(1)])};
$('psave').onclick=()=>{$('pform').hidden=false;$('pn').value=P.n.replace(/\*$/,'');$('pn').focus()};
$('pform').onsubmit=e=>{e.preventDefault();let n=$('pn').value.trim();if(!n)return;if(Dsp.PRESETS.some(p=>p.n===n))n+=' (ของฉัน)';P.n=n.slice(0,40);const p=Dsp.norm(P),i=saved.findIndex(x=>x.n===P.n);i<0?saved.push(p):saved[i]=p;$('pform').hidden=true;commit();tell('smsg',`บันทึก "${P.n}" แล้ว`)};
$('pdel').onclick=()=>{const j=saved.findIndex(p=>p.n===P.n);if(j>=0){saved.splice(j,1);P.n='ตั้งเอง';commit();tell('smsg','ลบพรีเซ็ตแล้ว เสียงที่ตั้งไว้ยังอยู่')}};
const code=()=>Dsp.encode({...P,n:P.n.replace(/\*$/,'')}),host=()=>!window.claude&&/^https?:$/.test(location.protocol),link=()=>location.href.split('#')[0]+'#p='+code();
function paintShare(){const t=host()?link():code(),q=qrcode(0,'L');q.addData(t,'Byte');q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;$('qr').innerHTML=`<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="QR ของพรีเซ็ต" shape-rendering="crispEdges"><path d="${d}" fill="#000"/></svg>`;$('qn').textContent=host()?'ใช้กล้องมือถือสแกน พรีเซ็ตจะเปิดในแอปนี้ทันที':'สแกนแล้วคัดลอกรหัสมาวางในช่องด้านล่าง';$('clink').hidden=!host()}
$('pshare').onclick=()=>{$('share').hidden=!$('share').hidden;if(!$('share').hidden){paintShare();$('share').scrollIntoView({block:'center'})}};
const copy=(t,m)=>navigator.clipboard.writeText(t).then(()=>tell('smsg',m),()=>tell('smsg','คัดลอกในหน้าจอนี้ไม่ได้',1)),fxn=()=>P.fx.vb.on||P.fx.ex.on?' (ไม่รวมเอฟเฟกต์)':'';
$('clink').onclick=()=>copy(link(),'คัดลอกลิงก์แล้ว');$('ccode').onclick=()=>copy(code(),'คัดลอกรหัสแล้ว');$('cwave').onclick=()=>copy(Dsp.wavelet(P),'คัดลอกสำหรับ Wavelet แล้ว'+fxn());$('capo').onclick=()=>copy(Dsp.apo(P),'คัดลอกสำหรับ Equalizer APO แล้ว'+fxn());
$('pin').onsubmit=e=>{e.preventDefault();const p=Dsp.decode($('pcode').value);if(!p)return tell('smsg','รหัสไม่ถูกต้องหรือมาไม่ครบ ลองคัดลอกใหม่ทั้งบรรทัด',1);$('pcode').value='';commit(p);tell('smsg',`โหลดพรีเซ็ต "${p.n}" แล้ว`)};
function paintAll(){drawEq();paintBand();paintFx();paintPresets()}

/* ---------- RTA และมิเตอร์ ---------- */
const mkR=()=>({pw:[],pk:[],n:0,top:-30});
function bins(an,oct,S,tau,dt){const N=an.frequencyBinCount,buf=S.buf?.length===N?S.buf:S.buf=new Float32Array(N);an.getFloatFrequencyData(buf);const df=an.context.sampleRate/an.fftSize,cnt=oct*10;if(S.n!==cnt){S.n=cnt;S.pw=Array(cnt).fill(0);S.pk=Array(cnt).fill(-140)}const k=1-Math.exp(-dt/tau);S.fs=Array.from({length:cnt},(_,i)=>20*1000**((i+.5)/cnt));
  return S.fs.map((f,i)=>{const a=20*1000**(i/cnt)/df,b=20*1000**((i+1)/cnt)/df;let p=0;for(let q=Math.floor(a+.5);q<=Math.floor(b+.5)&&q<N;q++){const w=Math.min(b,q+.5)-Math.max(a,q-.5);if(w>0)p+=10**(buf[q]/10)*w}S.pw[i]+=(p-S.pw[i])*k;const d=10*Math.log10(S.pw[i]+1e-14)+4.3;S.pk[i]=Math.max(d,S.pk[i]-dt*9);return d})}
function bars(cv,v,S,lo,hi,o={}){const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}const c=cv.getContext('2d'),l=pad.l,w=W-pad.l-pad.r,h=H-pad.t-pad.b,n=v.length,bw=w/n,css=getComputedStyle(cv);c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
  if(o.axis){c.font='12px Anuphan,sans-serif';c.fillStyle=o.dim;c.strokeStyle=o.line;c.lineWidth=1;for(let g=Math.ceil(lo/12)*12;g<=hi;g+=12){const y=pad.t+h*(hi-g)/(hi-lo);c.beginPath();c.moveTo(l,y);c.lineTo(W-pad.r,y);c.stroke();c.textAlign='right';c.fillText('−'+Math.abs(g),l-4,y+4)}c.textAlign='center';for(const f of[50,100,200,500,1000,2000,5000,10000])c.fillText(sh(f),l+w*Math.log(f/20)/Math.log(1000),H-5)}
  const gap=Math.max(1,bw*.16),r=Math.min(4,(bw-gap)/2);for(let i=0;i<n;i++){const y=clamp((v[i]-lo)/(hi-lo),0,1)*h,pk=clamp((S.pk[i]-lo)/(hi-lo),0,1)*h,x=l+i*bw+gap/2;if(y>1){if(!JL.light()){c.fillStyle=col(S.fs[i],o.a*.16);c.fillRect(x-2,pad.t+h-y-3,bw-gap+4,y+3)}const g=c.createLinearGradient(0,pad.t+h-y,0,pad.t+h);g.addColorStop(0,col(S.fs[i],o.a));g.addColorStop(1,col(S.fs[i],o.a*.25));c.fillStyle=g;c.beginPath();c.roundRect(x,pad.t+h-y,bw-gap,y,[r,r,0,0]);c.fill()}if(pk>2){c.fillStyle=col(S.fs[i],Math.min(1,o.a*1.4));c.fillRect(x,pad.t+h-pk-1,bw-gap,2)}}}
const SR_=mkR(),TR=mkR();let raf=0,last=0,oct=3,tau=.5,hold=false,mic=null,tb=new Float32Array(2048),M={l:0,r:0,pl:-90,pr:-90,ms:0,pk:-90},txt=0;
const lev=an=>{an.getFloatTimeDomainData(tb);let s=0,p=0;for(const x of tb){s+=x*x;p=Math.max(p,Math.abs(x))}return[s/tb.length,20*Math.log10(p+1e-6)]};
function tick(){if(raf)return;last=performance.now();raf=requestAnimationFrame(loopF)}
function loopF(t){raf=0;const dt=clamp((t-last)/1000,.001,.2);last=t;const now=t-txt>220;if(now)txt=t;
  const sound=G&&(playing||gn),act=view==='studio'?G&&(playing||M.pk>-85):view==='tools'&&(mic||G||true);
  if(view==='studio'&&G){const v=bins(G.an,6,SR_,.14,dt);SR_.top=Math.max(Math.max(...v),SR_.top-dt*2,-60);bars($('spec'),v,SR_,SR_.top-52,SR_.top+6,{a:JL.light()?.3:.36});
    const[a,pa]=lev(G.al),[b,pb]=lev(G.ar),k=1-Math.exp(-dt/.3);M.l+=(a-M.l)*k;M.r+=(b-M.r)*k;M.pl=Math.max(pa,M.pl-dt*14);M.pr=Math.max(pb,M.pr-dt*14);M.pk=Math.max(pa,pb,M.pk-dt*8);const w=x=>clamp((x+60)/60,0,1)*100+'%',q=x=>10*Math.log10(x+1e-9);
    $('ml').style.setProperty('--l',w(q(M.l)));$('mr').style.setProperty('--l',w(q(M.r)));$('ml').style.setProperty('--p',w(M.pl));$('mr').style.setProperty('--p',w(M.pr));if(now){const rm=q((M.l+M.r)/2),on=M.pk>-80;$('tr').textContent=on?sg(rm):'–';$('tp').textContent=on?sg(M.pk):'–';$('tc').textContent=on?(M.pk-rm).toFixed(1)+' dB':'–'}}
  if(view==='tools'&&!hold){const cs=getComputedStyle(document.documentElement),o={a:JL.light()?.85:.95,axis:1,dim:cs.getPropertyValue('--dim'),line:cs.getPropertyValue('--line')},an=mic?mic.an:G?.tan;if(an){const v=bins(an,oct,TR,tau,dt);bars($('rta'),v,TR,-100,-12,o);if(now){const[s,p]=lev(an),i=v.indexOf(Math.max(...v)),on=v[i]>-95;$('rf').textContent=on?hz(tone(an)):'–';$('rr').textContent=on?sg(10*Math.log10(s+1e-12)):'–';$('rp').textContent=on?sg(p):'–'}}else bars($('rta'),[],TR,-100,-12,o)}
  if(act||sound)raf=requestAnimationFrame(loopF)}
// ความถี่เด่นแบบละเอียด: ยอดสูงสุดของ FFT แล้วประมาณด้วยพาราโบลา
function tone(an){const b=TR.buf,df=an.context.sampleRate/an.fftSize;let k=Math.ceil(20/df);for(let i=k;i<b.length-1&&i*df<18000;i++)if(b[i]>b[k])k=i;const a=b[k-1],c=b[k+1],d=a-2*b[k]+c;return(k+(d?clamp(.5*(a-c)/d,-.5,.5):0))*df}
seg('ro',v=>{oct=+v;if(!hold)tick()});seg('ra',v=>tau=+v);$('rhold').onclick=()=>{hold=!hold;$('rhold').setAttribute('aria-pressed',hold);$('rhold').textContent=hold?'ไปต่อ':'ค้างภาพ';tick()};
function micOff(){if(mic){mic.st.getTracks().forEach(t=>t.stop());mic.n.disconnect();mic=null}$('rmic').textContent='เปิดไมค์';$('rmsg').textContent='ปิดไมค์อยู่ กราฟแสดงเสียงที่เล่นในแอป ค่า dBFS เป็นระดับในเครื่อง ไม่ใช่ความดังจริงในห้อง'}
$('rmic').onclick=async()=>{if(mic)return micOff();if(JL.busy())return;const c=JL.AC();try{if(!navigator.mediaDevices?.getUserMedia)throw 0;const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),n=c.createMediaStreamSource(st),an=c.createAnalyser();an.fftSize=16384;an.smoothingTimeConstant=0;n.connect(an);mic={st,n,an};$('rmic').textContent='ปิดไมค์';$('rmsg').textContent='กำลังฟังจากไมค์ เสียงไม่ถูกบันทึกหรือส่งออก';if(view!=='tools')micOff();tick()}catch{$('rmsg').textContent=window.claude?'ใช้ไมค์ตรงนี้ไม่ได้ ถ้าเพิ่งกดอนุญาตให้กดอีกครั้ง หรือเปิดหน้านี้ใน Chrome หรือ Safari':'ใช้ไมค์ไม่ได้ อนุญาตไมค์ในเบราว์เซอร์ และเปิดหน้านี้ผ่าน https'}};

/* ---------- เสียงทดสอบ ---------- */
const GK=[['sine','เสียงเดี่ยว'],['pink','Pink'],['white','White'],['brown','Brown'],['band','1/3 ออกเทฟ'],['sweep','กวาด 20 Hz–20 kHz'],['rattle','หาตู้สั่น'],['phase','เช็กขั้ว']];
$('gk').innerHTML=GK.map(([k,n])=>`<label><input type="radio" name="gk" id="gk-${k}" value="${k}"${k==='sine'?' checked':''}>${n}</label>`).join('');
let gt='sine',gf=1000,gl=-30,gd=10,gc='B',inv=false,gn=null,held=0;
const KG=[knob('gkn',{n:'ความถี่',a:20,b:20000,log:1,st:v=>v<100?.5:v<1000?1:10,f:hz,c:()=>col(gf),get:()=>gf,set:v=>{gf=v;if(gn?.tune)gn.tune(v)}}),knob('gkn',{n:'ระดับ',a:-60,b:-12,st:1,def:-30,f:v=>sg(v,0)+' dBFS',get:()=>gl,set:v=>{gl=v;if(gn)gn.g.gain.setTargetAtTime(gn.k*gain(v),gn.c.currentTime,.03)}}),knob('gkn',{n:'นาน',a:3,b:63,st:1,f:v=>v>60?'ไม่หยุด':v+' วิ',get:()=>gd,set:v=>gd=v})];
const gShow=()=>{const k=$('gkn').children;k[0].hidden=!['sine','band'].includes(gt);k[2].hidden=['sweep','rattle'].includes(gt)};
$('gk').onchange=e=>{const was=!!gn;genStop();gt=e.target.value;gShow();tell('gmsg',gt==='phase'?'เปิดสองข้างพร้อมกัน แล้วกดกลับเฟสสลับไปมา':gt==='rattle'?'กวาดช้า ๆ 30 ถึง 300 Hz ใน 40 วินาที ได้ยินเสียงสั่นให้กดหยุด':'');if(was)genStart()};
const buf=(c,x)=>{let s=0;for(const v of x)s+=v*v;const b=c.createBuffer(1,x.length,c.sampleRate);b.copyToChannel(x,0);return[b,1/Math.sqrt(s/x.length)]},colored=(c,k)=>{const n=c.sampleRate*12;if(k==='pink')return buf(c,Tuner.pink(c.sampleRate,12));const x=new Float32Array(n);let y=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(k==='white')x[i]=w;else{y=.997*y+w*.06;x[i]=y}}return buf(c,x)};
function genRoute(){if(!gn)return;const{l,r}=gn;l.gain.value=gc==='R'?0:1;r.gain.value=(gc==='L'?0:1)*(inv?-1:1)}
function genStart(){if(JL.busy())return tell('gmsg','กำลังวัดลำโพงอยู่',1);halt();JL.stop();genStop();const g=graph(),c=g.c;c.resume();const now=c.currentTime+.03,o={c,g:c.createGain(),l:c.createGain(),r:c.createGain(),end:0};const mg=c.createChannelMerger(2);o.g.channelCount=1;o.g.channelCountMode='explicit';o.g.connect(o.l).connect(mg,0,0);o.g.connect(o.r).connect(mg,0,1);
  if(!g.tan){g.tan=c.createAnalyser();g.tan.fftSize=16384;g.tan.smoothingTimeConstant=0}mg.connect(g.tan);o.mg=mg;if($('gthru').checked)mg.connect(g.in);else mg.connect(g.master);
  const sweep=gt==='sweep'?[20,20000,20]:gt==='rattle'?[30,300,40]:null;
  if(gt==='sine'||sweep){const s=o.s=c.createOscillator();o.k=Math.SQRT2;if(sweep){const[a,b,d]=sweep;s.frequency.setValueAtTime(a,now);s.frequency.exponentialRampToValueAtTime(b,now+d);o.at=()=>a*(b/a)**clamp((c.currentTime-now)/d,0,1);o.end=d}else{s.frequency.value=gf;o.tune=v=>s.frequency.setTargetAtTime(v,c.currentTime,.02);o.at=()=>gf}s.connect(o.g);s.start(now)}
  else{const[b,k]=colored(c,gt==='band'||gt==='phase'?'pink':gt),s=o.s=c.createBufferSource();s.buffer=b;s.loop=true;o.k=k;if(gt==='band'){const q=[0,1].map(()=>{const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=gf;f.Q.value=3;return f});s.connect(q[0]).connect(q[1]).connect(o.g);o.k=k*3.6;o.tune=v=>q.forEach(f=>f.frequency.setTargetAtTime(v,c.currentTime,.02))}else if(gt==='phase'){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=300;s.connect(f).connect(o.g);o.k=k*1.5}else s.connect(o.g);s.start(now)}
  if(!o.end&&gd<=60)o.end=gd;o.g.gain.setValueAtTime(0,c.currentTime);o.g.gain.linearRampToValueAtTime(o.k*gain(gl),now+.25);gn=o;genRoute();$('gen').textContent='หยุด';const t0=now;
  o.iv=setInterval(()=>{const t=c.currentTime-t0;if(o.at&&(gt==='sweep'||gt==='rattle'))tell('gmsg','ตอนนี้ '+hz(o.at()));else if(o.end)tell('gmsg',`เหลือ ${Math.max(0,Math.ceil(o.end-t))} วินาที`);else tell('gmsg','เล่นต่อเนื่อง กดหยุดเมื่อพอ');if(o.end&&t>=o.end){genStop();tell('gmsg','จบแล้ว')}},150);tick()}
function genStop(user){const o=gn;if(!o)return;gn=null;clearInterval(o.iv);const t=o.c.currentTime;if(user&&o.at&&(gt==='sweep'||gt==='rattle')){held=o.at();gf=+held.toPrecision(3);KG[0]();tell('gmsg',`หยุดที่ราว ${hz(held)} เลือก "เสียงเดี่ยว" เพื่อเปิดค้างที่ความถี่นี้แล้วไล่หาจุดที่สั่น`)}else tell('gmsg','');o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,.02);setTimeout(()=>{try{o.s.stop()}catch{}o.mg.disconnect()},160);$('gen').textContent='เริ่ม'}
$('gen').onclick=()=>gn?genStop(true):genStart();seg('gc',v=>{gc=v;genRoute()});$('ginv').onclick=()=>{inv=!inv;$('ginv').setAttribute('aria-pressed',inv);$('ginv').textContent=inv?'เฟสกลับอยู่':'กลับเฟสข้างขวา';genRoute()};$('gthru').onchange=()=>{if(gn){genStop();genStart()}};

addEventListener('jl-quiet',()=>{halt();genStop();micOff()});addEventListener('jl-view',()=>{if(view==='studio')drawEq();paintBand();KG.forEach(f=>f())});
const so=new ResizeObserver(()=>drawEq());so.observe($('eqs'));
self.Studio={build,wire};gShow();volume();face();snap();paintAll();route();
}
