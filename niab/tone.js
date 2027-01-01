// The "โทน" page: ready-made looks as one live layer. Choosing another replaces it; its opacity is the strength.
ADJ.tone={n:'โทน',p:()=>({id:''}),f:[]};
const t_=p=>({kind:'tune',op:1,p:{...ADJ.tune.p(),...p}}),c_=(rgb,r,g,b)=>{const I=[[0,0],[255,255]];return{kind:'curves',op:1,p:{ch:'rgb',v:{rgb:rgb||I,r:r||I,g:g||I,b:b||I}}}},m_=o=>({kind:'mix',op:1,p:mixv(o)}),w_=(r,g,b)=>({kind:'bw',op:1,p:{r,g,b}});
const TONE=[
 ['clear','ผิวใส','p',[t_({br:14,sd:16,hi:-10,sa:-3,te:-4,ti:4,gl:10}),m_({o:[0,-10,12],y:[0,-10,6]})]],
 ['korea','เกาหลี','p',[t_({ex:13,co:-8,sd:14,sa:-8,ti:6,gl:10}),c_([[0,14],[128,135],[255,250]]),m_({o:[-4,-10,10],r:[0,-4,4]})]],
 ['peach','พีช','p',[t_({br:8,te:13,ti:10,vi:10}),c_([[0,8],[255,252]],0,0,[[0,14],[255,238]])]],
 ['cafe','คาเฟ่','p',[t_({te:20,co:6,sa:-12,sd:8}),c_([[0,18],[70,67],[190,187],[255,242]],0,0,[[0,8],[255,234]]),m_({g:[-20,-32,-6],b:[0,-28,-6]})]],
 ['japan','ญี่ปุ่น','p',[t_({ex:14,co:-12,sd:12,sa:-8,te:-6}),c_([[0,20],[128,137],[255,248]],0,[[0,4],[255,252]],[[0,16],[255,250]]),m_({g:[14,-12,10],b:[-12,-4,8]})]],
 ['pastel','พาสเทล','p',[t_({br:14,co:-18,sa:-8,ti:8,gl:16}),c_([[0,28],[128,140],[255,250]])]],
 ['mag','แมกกาซีน','p',[t_({co:22,cl:14,hi:-18,sa:-8,sh:12}),c_(0,[[0,0],[255,252]],0,[[0,8],[255,246]])]],
 ['sky','ฟ้าใส','v',[t_({cl:24,hi:-24,sd:14,vi:16,te:-6,sh:12}),m_({b:[0,22,-8],a:[0,20,0]})]],
 ['green','เขียวสด','v',[t_({cl:14,sd:18,hi:-12,vi:14}),m_({y:[24,10,-4],g:[6,24,-6]})]],
 ['gold','แสงทอง','v',[t_({te:38,ti:6,hi:-14,sd:14,gl:16}),m_({y:[-14,16,2],o:[0,12,4],b:[0,-14,-6]})]],
 ['teal','ส้มฟ้า','v',[t_({co:12,cl:10}),c_(0,[[0,0],[64,54],[192,203],[255,255]],[[0,4],[128,128],[255,250]],[[0,22],[64,74],[192,180],[255,232]]),m_({o:[0,10,0],g:[30,-18,-6]})]],
 ['mist','หมอกเช้า','v',[t_({co:-22,sa:-22,te:-10,br:6,gl:14}),c_([[0,34],[128,140],[255,246]])]],
 ['night','กลางคืน','v',[t_({ex:-14,co:18,te:-24,cl:12,vg:28}),c_(0,0,0,[[0,16],[255,255]])]],
 ['soft','ฟิล์มนุ่ม','f',[t_({sa:-12,vi:10,te:6,gr:16}),c_([[0,26],[70,73],[190,196],[255,240]])]],
 ['old','ฟิล์มเก่า','f',[t_({te:24,sa:-22,co:-6,vg:34,gr:36}),c_([[0,32],[128,132],[255,232]],[[0,8],[255,250]],0,[[0,16],[255,214]])]],
 ['greenf','ฟิล์มเขียว','f',[t_({sa:-10,co:6,gr:22}),c_([[0,18],[255,244]],[[0,0],[128,122],[255,248]],[[0,12],[128,133],[255,250]],[[0,14],[255,232]])]],
 ['cross','ฟิล์มจัด','f',[t_({co:16,vi:14,gr:14}),c_(0,[[0,0],[70,54],[190,208],[255,255]],[[0,0],[70,64],[190,200],[255,252]],[[0,34],[255,222]])]],
 ['bws','ขาวดำนุ่ม','b',[w_(50,40,10),t_({co:4,sd:14,gr:10}),c_([[0,18],[255,246]])]],
 ['bwh','ขาวดำเข้ม','b',[w_(46,44,10),t_({co:42,cl:26,gr:16})]],
 ['sepia','ซีเปีย','b',[w_(44,44,12),c_([[0,14],[255,246]],[[0,10],[128,142],[255,255]],[[0,4],[128,126],[255,244]],[[0,0],[128,100],[255,214]])]]];
const toneOf=l=>TONE.find(t=>t[0]===l.p.id),toneLocal=l=>toneOf(l)?.[3].some(s=>s.kind==='tune'&&tuneLocal(s.p)),tonePad=l=>(toneOf(l)?.[3]||[]).reduce((s,q)=>s+(q.kind==='tune'?tunePad(q.p):0),0);
// colour steps in a row become one cube; steps that depend on place run between them
function tonePlan(T){if(T.plan)return T.plan;const P=[];let run=[];const flush=()=>{if(run.length){const r=run;P.push({L:cubeOf(c=>{for(const s of r){if(s.kind==='tune')tuneRaw(c,s,0,0,1,null);else{const im=c.x.getImageData(0,0,c.width,c.height);adjustRaw(im.data,s,null);c.x.putImageData(im,0,0)}}})});run=[]}};for(const s of T[3]){if(s.kind!=='tune'){run.push(s);continue}const c={},q={};let h=false;for(const[n]of TUNE){const z=PLACE.includes(n);c[n]=z?0:s.p[n];q[n]=z?s.p[n]:0;if(z&&s.p[n])h=true}run.push({kind:'tune',op:1,p:c});if(h){flush();P.push({q:{op:1,p:q}})}}flush();return T.plan=P}
function toneSteps(c,T,x,y,k){for(const s of tonePlan(T)){if(s.q){tuneRaw(c,s.q,x,y,k,null);continue}const im=c.x.getImageData(0,0,c.width,c.height);cubeApply(im.data,s.L,null,1);c.x.putImageData(im,0,0)}}
function toneRun(a,l,x,y,k,m){const T=toneOf(l);if(!T)return;const c=dup(a);toneSteps(c,T,x,y,k);const A=a.x.getImageData(0,0,a.width,a.height),d=A.data,e=c.x.getImageData(0,0,a.width,a.height).data;for(let i=0;i<d.length;i+=4){const q=m?l.op*m[i+3]/255:l.op;for(let z=0;z<3;z++)d[i+z]+=(e[i+z]-d[i+z])*q}a.x.putImageData(A,0,0)}

// ---- the page
let tg='all',toneMemo={s:[],t:{}};
const toneLayer=()=>D.layers.findLast(l=>l.kind==='tone'&&!l.m);
function toneSet(id){if(busy)return;stopOp();let l=toneLayer();if(!id){if(!l)return;const i=D.layers.indexOf(l);D.layers.splice(i,1);if(D.act===l.id){D.act=D.layers[Math.max(0,i-1)].id;D.tgt='c'}return done('ไม่ใช้โทน')}
 const n=TONE.find(t=>t[0]===id)[1];if(l){l.p={id};l.vis=true;l.name='โทน '+n}else{const a=D.act,t=D.tgt,u=tuneLayer(),i=u?D.layers.indexOf(u):D.layers.length;addLayer({id:uid++,name:'โทน '+n,type:'adj',kind:'tone',p:{id},vis:true,op:.85,bl:'source-over',m:null},i);D.act=a;D.tgt=t}done('โทน '+n)}
// small previews of this picture, made from what lies under the tone layer
function toneThumbs(){const l=toneLayer(),u=tuneLayer(),i=l?D.layers.indexOf(l):u?D.layers.indexOf(u):D.layers.length,ls=D.layers.slice(0,i),s=[D.W,D.H,...ls.flatMap(l=>[l.c||l.p,l.m,l.x,l.y,l.op,l.vis,l.bl])];if(s.length!==toneMemo.s.length||s.some((v,j)=>v!==toneMemo.s[j])){const z=Math.min(D.W,D.H),k=132/z,b=comp(0,0,D.W,D.H,k,ls),q=mk(132,132),cx=(D.W-z)/2,cy=(D.H-z)*.38;q.x.fillStyle='#fff';q.x.fillRect(0,0,132,132);q.x.drawImage(b,-cx*k,-cy*k);toneMemo={s,t:{'':q},k,x:cx,y:cy}}return id=>{const M=toneMemo;if(!M.t[id]){const c=dup(M.t['']);toneSteps(c,TONE.find(t=>t[0]===id),M.x,M.y,M.k);M.t[id]=c}return M.t[id]}}
function toneUI(){const h=$('p-tone'),l=toneLayer(),now=l?.p.id||'',old=h.querySelector('.tones')?.scrollLeft||0,get=toneThumbs(),L=[['','ไม่ใช้'],...TONE.filter(t=>tg==='all'||t[2]===tg)],r=el('div',{className:'tones'}),wait=[];
 for(const[id,n]of L){const c=el('canvas',{width:132,height:132}),b=el('button',{onclick:()=>toneSet(id)},c,el('span',{textContent:n}));b.dataset.id=id;b.setAttribute('aria-pressed',id===now);r.append(b);if(toneMemo.t[id])c.getContext('2d').drawImage(get(id),0,0);else wait.push([id,c])}
 const o=el('output',{textContent:l?Math.round(l.op*100):'-'}),i=el('input',{type:'range',id:'tone-v',min:0,max:100,disabled:!l});i.value=l?Math.round(l.op*100):0;i.setAttribute('aria-label','ความแรงของโทน');i.oninput=()=>{const l=toneLayer();if(!l||busy)return;stopOp();l.op=i.value/100;o.textContent=i.value;quick();clearTimeout(toneUI.t);toneUI.t=setTimeout(()=>{if(D.layers.includes(l)){push('ความแรงโทน','to'+l.id);$('undo').disabled=hi<1}},350)};
 h.replaceChildren(el('div',{className:'tv tw'},el('b',{textContent:'ความแรง'}),i,o),seg([['all','ทั้งหมด'],['p','คน'],['v','วิว'],['f','ฟิล์ม'],['b','ขาวดำ']],tg,k=>{tg=k;h.querySelector('.tones').scrollLeft=0;toneUI()}),r);r.scrollLeft=old;
 const M=toneMemo;(function next(){if(!wait.length||!r.isConnected||toneMemo!==M)return;const[id,c]=wait.shift();c.getContext('2d').drawImage(get(id),0,0);setTimeout(next)})()}
